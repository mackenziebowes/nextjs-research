import { type PostContentItem } from '../types';
import { registry } from "./registry.gen"

export function PostRenderer({ content }: { content: PostContentItem[] }) {
  return (
    <div>
      {content.map((item) => {
        const block = registry.blocks.get(item.blockId);
        if (!block) {
          console.warn(`Unknown block: ${item.blockId}`);
          return null;
        }
        const Component = block.component;
        const payloadParse = block.schema.safeParse(item.payload);
        if (!payloadParse.success) {
          console.warn(`Incorrect Payload: ${item.payload}`);
          return null;
        }
        const payload = payloadParse.data;
        return <Component key={item.blockId} {...payload} />;
      })}
    </div>
  );
}