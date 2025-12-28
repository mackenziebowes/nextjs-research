import fs from "fs";
import path from "path";

export function findBlockFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      findBlockFiles(fullPath, files);
    } else if (entry.name === "unstyled.tsx" || entry.name === "index.tsx") {
      files.push(fullPath);
    }
  }

  return files;
}
