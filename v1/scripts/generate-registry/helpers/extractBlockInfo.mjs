import fs from "fs";

export function extractBlockInfo(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");

  // Extract the export name (like "unstyled")
  const exportMatch = content.match(/export\s+\{\s*(\w+)\s*\}/);
  const exportName = exportMatch ? exportMatch[1] : null;

  // Extract the schema variable name
  const schemaMatch = content.match(/const\s+(\w+)Schema\s*=/);
  const schemaName = schemaMatch ? schemaMatch[1] : null;

  // Extract component name
  const componentMatch = content.match(/function\s+(\w+)\s*\(/);
  const componentName = componentMatch ? componentMatch[1] : null;

  return { exportName, schemaName, componentName, content };
}
