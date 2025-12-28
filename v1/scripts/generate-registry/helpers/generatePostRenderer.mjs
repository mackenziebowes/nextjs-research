const tabs = (count) => {
  return Array.from({ length: count }).join("\t");
};

export function generatePostRenderer(registryEntries) {
  const renderCases = registryEntries
    .map(([id, blockInfo]) => {
      const { categoryName, blockName } = blockInfo;
      return `${tabs(6)}case '${id}': {\n${tabs(7)}const Component = ${categoryName}.${blockName}.element;\n${tabs(7)}const payload = item.payload as z.infer<typeof ${categoryName}.${blockName}.schema>;\n${tabs(7)}return <Component key={item.blockId} {...payload} />;\n${tabs(6)}}`;
    })
    .join("\n");
  /*
  Holding this legacy code. Reason: importing individual elements from their source rather than through the map
  ...registryEntries.map(
    ([_, info]) =>
      `import { ${info.categoryName} } from '../elements/${info.categoryName}';`,
  ),
  */
  const imports = [
    `import { type PostContentItem } from '../types';`,
    `import { registry } from "./registry.gen"`,
  ];

  return `${imports.join("\n")}

export function PostRenderer({ content }: { content: PostContentItem[] }) {
  return (
    <div>
      {content.map((item) => {
        const block = registry.blocks.get(item.blockId);
        if (!block) {
          console.warn(\`Unknown block: \${item.blockId}\`);
          return null;
        }
        const Component = block.component;
        const payloadParse = block.schema.safeParse(item.payload);
        if (!payloadParse.success) {
          console.warn(\`Incorrect Payload: \${item.payload}\`);
          return null;
        }
        const payload = payloadParse.data;
        return <Component key={item.blockId} {...payload} />;
      })}
    </div>
  );
}`;
}

/*
Holding this legacy code. Reason: trying to use a map rather than switch idea.

export function PostRenderer({ content }: { content: PostContentItem[] }) {
  return (
    <div>
      {content.map((item) => {
        switch (item.blockId) {
${renderCases}
          default:
            console.warn(\`Unknown block: \${item.blockId}\`);
            return null;
        }
      })}
    </div>
  );
}`;
*/
/*

*/
