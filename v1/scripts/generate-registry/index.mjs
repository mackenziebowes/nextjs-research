import fs from "fs";
import path from "path";
import {
  extractBlockInfo,
  findBlockFiles,
  generateRegistry,
  generatePostRenderer,
  generateTypes,
} from "./helpers";

const BLOCKS_DIR = path.join(process.cwd(), "components/experimental/elements");

async function main() {
  const files = findBlockFiles(BLOCKS_DIR);
  console.log("Found block files:", files);

  const blocks = {};
  const registryEntries = [];

  for (const file of files) {
    const relativePath = path.relative(BLOCKS_DIR, file);
    const parts = relativePath.split(path.sep);

    // Handle: elements/articles/unstyled.tsx
    // category = articles, name = unstyled
    const category = parts[0];
    const name = parts[1]?.replace(".tsx", "");

    if (!category || !name || name === "index") continue;

    const blockInfo = extractBlockInfo(file);
    console.log(`Extracted ${category}.${name}:`, blockInfo);

    if (!blocks[category]) {
      blocks[category] = {};
    }
    blocks[category][name] = blockInfo;
    registryEntries.push([
      `${category}.${name}`,
      { categoryName: category, blockName: name, ...blockInfo },
    ]);
  }

  // Generate types
  const typesContent = generateTypes(blocks);
  fs.writeFileSync(
    path.join(process.cwd(), "components/experimental/types.gen.ts"),
    typesContent,
  );
  console.log("Generated types.gen.ts");

  // Generate registry
  const registryContent = generateRegistry(blocks);
  fs.writeFileSync(
    path.join(process.cwd(), "components/experimental/builder/registry.gen.ts"),
    registryContent,
  );
  console.log("Generated registry.gen.ts");

  // Generate post renderer
  const rendererContent = generatePostRenderer(registryEntries);
  fs.writeFileSync(
    path.join(
      process.cwd(),
      "components/experimental/builder/PostRenderer.gen.tsx",
    ),
    rendererContent,
  );
  console.log("Generated PostRenderer.gen.tsx");
}

main().catch(console.error);
