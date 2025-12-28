export function generateTypes(blocks) {
  const imports = ['import z from "zod";'];
  const zodUnionTypes = [];

  for (const [category, categoryBlocks] of Object.entries(blocks)) {
    imports.push(`import { ${category} } from "./elements/${category}";`);

    for (const [_, blockInfo] of Object.entries(categoryBlocks)) {
      const exportName = blockInfo.exportName;
      zodUnionTypes.push(`${category}.${exportName}.schema`);
    }
  }

  const payloadUnion = zodUnionTypes.join(",\n    ");

  return `${imports.join("\n")}

const unionSchema = z.union([${payloadUnion}]);

const postContentItemSchema = z.object({
  blockId: z.string(),
  payload: unionSchema
});

export const postSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  content: z.array(postContentItemSchema),
});

export type RendererUnionSchema = z.infer<typeof unionSchema>;
export type PostContentItem = z.infer<typeof postContentItemSchema>;
export type Post = z.infer<typeof postSchema>;`;
}
