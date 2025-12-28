# Dynamic Component Dictionary

I have the intuition that we can create a CMS with a structure like this:

1) The `postBuilder` features include the idea of `blocks`
2) `blocks` are client side UI items that have interfaces, `payloads`
3) We can store posts to disk (postgresql, sqlite, graphql, whatever) as JSON
4) We can parse and process the JSON, one key of which, `content`, is an array of tuples containing `blockIds` and `payloads`
5) We can run a map on `content`, passing each tuple to a component that runs a `switch` and returns the payload to the correct `block` by matching blockIds.
6) This way, we can put arbitrary UI into posts to create a richer reading experience.

## The Experiment

Just looking at this from here, I smell a very stinky complexity demon.

There's no clear place to put a central contract between what options are available to the post builder, the db, and that dynamic switcher.

If we *do* centralize that contract, we're going to have a complete fuckmess of a union type on that `content` idea's children.

This idea gets us to somewhere awesome (rich hypermedia! Yippee!) but it takes us somewhere hellish first.

The exploration for this idea is to explore making the type safety and contracts less hellish by reducing repetitive code.

## First idea

Some kind of vite plugin that:
1) Scans some designated folder by name
2) Pulls components and interfaces
3) Runs codegen upon them to
3.1) Create the dynamic payload <> block matcher
3.2) Create the post builder
3.3) Create validators on `in` routes (storing complex content)
3.4) Create validators on `out` routes (fetching complex content)
