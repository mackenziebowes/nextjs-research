import z from "zod";
import { asides } from "./elements/asides";
import { articles } from "./elements/articles";

const unionSchema = z.union([asides.unstyled.schema,
    articles.unstyled.schema]);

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
export type Post = z.infer<typeof postSchema>;