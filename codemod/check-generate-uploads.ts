/**
 * Check that generate() handles every file input that create() accepts.
 *
 * generate() is written by hand and create() is generated, so a new file field can
 * reach create() without generate() uploading it. The local path then goes to the API.
 *
 * This looks for each file field name in the body of generate(). It does not prove
 * that the field is uploaded.
 *
 * Usage: npx ts-node codemod/check-generate-uploads.ts
 */
import { Node, Project, SyntaxKind, Type } from "ts-morph";

const FILE_FIELD = /(Path|Paths|^newFace)$/;

// Collect dotted paths of file fields, following unions, arrays and objects.
function fileFields(type: Type, at: Node, prefix = ""): string[] {
  if (type.isUnion()) {
    return type.getUnionTypes().flatMap((t) => fileFields(t, at, prefix));
  }
  if (type.isArray()) {
    return fileFields(type.getArrayElementTypeOrThrow(), at, prefix);
  }
  if (!type.isObject()) {
    return [];
  }
  return type.getProperties().flatMap((prop) => {
    const name = prop.getName();
    return FILE_FIELD.test(name)
      ? [prefix + name]
      : fileFields(prop.getTypeAtLocation(at), at, `${prefix}${name}.`);
  });
}

const project = new Project({ tsConfigFilePath: "tsconfig.json" });
const problems: string[] = [];
let checked = 0;

for (const file of project.getSourceFiles(
  "src/resources/v1/*/resource-client.ts",
)) {
  for (const cls of file.getClasses()) {
    const generate = cls.getMethod("generate");
    const request = cls.getMethod("create")?.getParameter("request");
    if (!generate || !request) {
      continue;
    }
    checked += 1;
    const used = new Set(
      generate
        .getDescendantsOfKind(SyntaxKind.Identifier)
        .map((id) => id.getText()),
    );
    for (const field of new Set(fileFields(request.getType(), request))) {
      if (!used.has(field.split(".").pop()!)) {
        problems.push(`${cls.getName()}.generate(): ${field}`);
      }
    }
  }
}

if (!checked) {
  console.error("No generate() methods found");
  process.exit(1);
}
if (problems.length) {
  console.error("generate() does not upload these file inputs:");
  console.error(problems.map((problem) => `  - ${problem}`).join("\n"));
  process.exit(1);
}
console.log(`All file inputs are handled in ${checked} generate() methods`);
