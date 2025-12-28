import { registry } from "./registry.gen";
import type { PostContentItem } from "../types";

export function PostRenderer({ content }: { content: PostContentItem[] }) {
  return (
    <div>
      {content.map((item) => {
        const block = registry.getBlock(item.blockId);
        if (!block) {
          console.warn(`Unknown block: ${item.blockId}`);
          return null;
        }

        const Component = block.component;
        return <Component key={item.blockId} {...item.payload} />;
      })}
    </div>
  );
}

export { registry };
