import z from "zod";

const unstyledArticleSchema = z.object({
  children: z.any(),
});

type UnstyledArticleProps = z.infer<typeof unstyledArticleSchema>;

function UnstyledArticle(props: UnstyledArticleProps) {
  return <article>{props.children}</article>;
}

const unstyled = {
  element: UnstyledArticle,
  schema: unstyledArticleSchema,
};

export { unstyled };
