import { generateRegistryEntry } from "./generateRegistryEntry.mjs";

export function generateRegistry(blocks) {
  const imports = [`import { z } from 'zod';`];
  const entries = [];
  const unionTypes = [];
  const schemaUnion = [];

  for (const [category, categoryBlocks] of Object.entries(blocks)) {
    // Import the category object (e.g., 'asides', 'articles')
    imports.push(`import { ${category} } from '../elements/${category}';`);

    for (const [name, blockInfo] of Object.entries(categoryBlocks)) {
      const exportName = blockInfo.exportName;
      entries.push(
        generateRegistryEntry(category, name, blockInfo, exportName),
      );
      unionTypes.push(`z.infer<typeof ${category}.${exportName}.schema>`);
      schemaUnion.push(`typeof ${category}.${exportName}.schema`);
    }
  }

  const blockPropsUnion = unionTypes.join("\n  | ");
  const schemaPropsUnion = schemaUnion.join("\n | ");

  return `${imports.join("\n")}

export type PayloadUnion = ${blockPropsUnion};

export type SchemaUnion = ${schemaPropsUnion};

export type ComponentTypeUnion = React.ComponentType<PayloadUnion>;


export type BlockDefinition = {
  id: string;
  category: string;
  name: string;
  component: ComponentTypeUnion;
  schema: SchemaUnion;
};

export type BlockMap = Map<string, BlockDefinition>;

export type Registry = {
  blocks: BlockMap;
  getBlock: (id: string) => BlockDefinition | undefined;
  listBlocks: () => BlockDefinition[];
};

const blocks: BlockMap = new Map();
${entries.map(({ label, object }) => `blocks.set(${label}, ${object});`).join("\n")}

export const registry: Registry = {
  blocks,
  getBlock: (id) => blocks.get(id),
  listBlocks: () => Array.from(blocks.values()),
};`;
}
