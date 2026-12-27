import { Client, Environment } from "magic-hour";

describe("tests client.v1.faceSwapPhoto.create", () => {
  test.concurrent(
    "POST /v1/face-swap-photo | testId: success_all_params | Success test with response schema validation. Expects status code 200",
    async () => {
      const client = new Client({
        token: "API_TOKEN",
        environment: Environment.MockServer,
      });
      // Get both raw response for status and parsed response for data
      const [rawResponse, response] = await Promise.all([
        client.v1.faceSwapPhoto
          .create({
            assets: {
              faceMappings: [
                {
                  newFace: "api-assets/id/1234.png",
                  originalFace: "api-assets/id/0-0.png",
                },
              ],
              faceSwapMode: "all-faces",
              sourceFilePath: "api-assets/id/1234.png",
              targetFilePath: "api-assets/id/1234.png",
            },
            name: "My Face Swap image",
            resolution: "640px",
          })
          .asResponse(),
        client.v1.faceSwapPhoto.create({
          assets: {
            faceMappings: [
              {
                newFace: "api-assets/id/1234.png",
                originalFace: "api-assets/id/0-0.png",
              },
            ],
            faceSwapMode: "all-faces",
            sourceFilePath: "api-assets/id/1234.png",
            targetFilePath: "api-assets/id/1234.png",
          },
          name: "My Face Swap image",
          resolution: "640px",
        }),
      ]);
      expect(rawResponse.status).toBe(200); // Exact status code match
      // Response body automatically validated by Zod schema during deserialization
      expect(response).toBeDefined();
    },
  );
});
