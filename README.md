# Experimenting with NextJS Ideas

This repo is basically just a history of trying to come up with interesting things to do with NextJS.

You can see a list of histories in the experiments folder.


## Dynamic Component Registry

For this commit, in the v1 folder, we have a single... success, I suppose.

The basic idea is:

"There should be a way to declare code that matches arbitrarily complex front end components to unique IDs, thereby joining the `components` folder to the `database`, enabling complex WYSIWYG authoring."

For details of getting this idea working, there is an LLM Generated (GLM 4.7) work log here: logs/2025-28-12.md

-----

Here's some key excerpts:

### What Works

- Adding new blocks: Create component, run `npm run codegen`
- Type safety: No `any` anywhere in the stack
- Runtime safety: Invalid payloads log warnings instead of crashing
- Linting: All ESLint rules pass
- Code organization: Helpers are modular and testable

### Remaining Challenges Identified

1. **Component authoring**: Writing a new block requires:
   - Zod schema definition
   - Props type inference
   - Component implementation
   - Export object with `element` and `schema`
   - Category index update

   This is repetitive and error-prone - a good candidate for block scaffolding codegen.

### Next Steps

The conversation was pivoting toward:
- Block scaffolding tooling: `npm run create-block --category <name> --type <name>`
- Automating boilerplate generation for new components

This completes the tooling ecosystem: scaffolding + registry generation = low-friction block development.

-----

## Reflection

I have the intuition, alone, that the code inside v1 *right now* could be valuable as a package for many projects.

There's some difficulty in detecting these value thresholds.
According to the Unix Philosophy, this clearly passes: we have *one* entry point, `v1/scripts/generate-registry/index.mjs`, that solves *one* problem, creating a dynamic component registry.
Actually - it's a bit eager. It not only *creates* the registry, (v1/components/experimental/builder/registry.gen.ts) but *consumes* it as well (v1/components/experimental/builder/PostRenderer.gen.tsx).

However, thinking about using this personally and sharing it with others, I'm yet unhappy - evidenced by the focus on **Remaining Challenges** and **Next Steps** in the write up.
There's always more work.
