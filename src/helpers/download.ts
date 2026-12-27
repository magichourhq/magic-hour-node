import { types } from "magic-hour";
import * as fs from "fs";
import * as path from "path";
import { randomUUID } from "crypto";
import { getLogger } from "magic-hour/logger";
import { DownloadError } from "magic-hour/helpers/download-error";

/**
 * Download files from the given download URLs
 */
export async function downloadFiles(
  downloads: (
    | types.V1ImageProjectsGetResponseDownloadsItem
    | types.V1VideoProjectsGetResponseDownloadsItem
  )[],
  downloadDirectory?: string,
): Promise<string[]> {
  const downloadedPaths: string[] = [];
  const downloadErrors: DownloadError["downloadErrors"] = [];
  const nextSuffixByFilename = new Map<string, number>();

  // Use current working directory if no download directory specified
  const baseDir = downloadDirectory || process.cwd();

  let stagingDir: string;
  try {
    if (!fs.existsSync(baseDir)) {
      fs.mkdirSync(baseDir, { recursive: true });
    }
    if (downloads.length === 0) return [];
    // Unlike mkdtemp, mkdir also works in folders with long Windows paths.
    stagingDir = path.resolve(baseDir, `.magic-hour-${randomUUID()}`);
    fs.mkdirSync(stagingDir, { mode: 0o700 });
  } catch (error) {
    throw new DownloadError(
      [],
      [
        {
          stage: "directory",
          message: error instanceof Error ? error.message : String(error),
        },
      ],
    );
  }

  getLogger().debug(`Downloading outputs to ${baseDir}`);

  try {
    for (const [index, download] of downloads.entries()) {
      const { url } = download;
      const stagedPath = path.join(stagingDir, String(index));
      getLogger().debug(`Downloading output from ${url}`);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          await response.body?.cancel();
          throw new Error(
            `Failed to download from ${url}: ${response.statusText}`,
          );
        }
        await writeBody(response.body, stagedPath);
        const filePath = await publishDownload(
          stagedPath,
          url,
          baseDir,
          nextSuffixByFilename,
        );
        getLogger().debug(`Downloaded output to ${filePath}`);
        downloadedPaths.push(filePath);
      } catch (error) {
        downloadErrors.push({
          stage: "file",
          url,
          message: error instanceof Error ? error.message : String(error),
        });
        getLogger().error(`Error downloading file from ${url}: ${error}`);
      } finally {
        // Release disk space between files. Batch cleanup removes any leftovers.
        await fs.promises.rm(stagedPath, { force: true }).catch(() => {});
      }
    }
  } finally {
    await fs.promises
      .rm(stagingDir, { recursive: true, force: true })
      .catch((error) =>
        getLogger().warn(
          `Could not remove temporary download directory ${stagingDir}: ${error}`,
        ),
      );
  }

  if (downloadErrors.length > 0) {
    throw new DownloadError(downloadedPaths, downloadErrors);
  }

  return downloadedPaths;
}

async function writeBody(
  body: Response["body"],
  stagedPath: string,
): Promise<void> {
  const reader = body?.getReader();
  let fd: number | undefined;
  try {
    fd = fs.openSync(stagedPath, "wx");
    if (!reader) return;
    // Drain the response immediately. Older Node fetch parsers can crash
    // if the socket closes while waiting for an asynchronous file write.
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      fs.writeFileSync(fd, value);
    }
  } catch (error) {
    await reader?.cancel().catch(() => {});
    throw error;
  } finally {
    reader?.releaseLock();
    if (fd !== undefined) fs.closeSync(fd);
  }
}

async function publishDownload(
  stagedPath: string,
  url: string,
  baseDir: string,
  nextSuffixByFilename: Map<string, number>,
): Promise<string> {
  const urlPath = new URL(url).pathname;
  const filename = path.basename(urlPath) || `download_${Date.now()}`;
  const { name, ext } = path.parse(filename);
  let suffix = nextSuffixByFilename.get(filename) ?? 0;
  while (true) {
    const filePath = path.join(
      baseDir,
      suffix === 0 ? filename : `${name}_${suffix}${ext}`,
    );
    try {
      // Publish exclusively after the response completes, including on
      // filesystems that do not support hard links. Windows reports EISDIR
      // for a hard link on FAT32 and exFAT drives.
      await fs.promises.link(stagedPath, filePath).catch((error) => {
        if (
          ![
            "EISDIR",
            "EPERM",
            "ENOTSUP",
            "EOPNOTSUPP",
            "ENOSYS",
            "EXDEV",
          ].includes(error.code)
        ) {
          throw error;
        }
        return fs.promises.copyFile(
          stagedPath,
          filePath,
          fs.constants.COPYFILE_EXCL,
        );
      });
      nextSuffixByFilename.set(filename, suffix + 1);
      return filePath;
    } catch (error) {
      if (
        typeof error !== "object" ||
        error === null ||
        !("code" in error) ||
        error.code !== "EEXIST"
      ) {
        throw error;
      }
      suffix++;
      // Skip occupied names only after a collision. Let the next exclusive
      // publish yield to the event loop after at most 32 metadata probes.
      for (let probe = 0; probe < 32; probe++) {
        const candidate = path.join(baseDir, `${name}_${suffix}${ext}`);
        try {
          if (!fs.lstatSync(candidate, { throwIfNoEntry: false })) {
            break;
          }
        } catch {
          break;
        }
        suffix++;
      }
    }
  }
}
