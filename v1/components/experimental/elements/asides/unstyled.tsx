import z from "zod";

const unstyledAsideSchema = z.object({
  children: z.any(),
});

type UnstyledAsideProps = z.infer<typeof unstyledAsideSchema>;

function UnstyledAside(props: UnstyledAsideProps) {
  return <aside>{props.children}</aside>;
}

const unstyled = {
  element: UnstyledAside,
  schema: unstyledAsideSchema,
};

export { unstyled };
