import z from "zod";

const postContentItemSchema = z.object({
  blockId: z.string(),
  payload: z.any(),
});

export const postSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  content: z.array(postContentItemSchema),
});

export type PostContentItem = z.infer<typeof postContentItemSchema>;
export type Post = z.infer<typeof postSchema>;
