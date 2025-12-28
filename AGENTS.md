# AGENTS.md - CMS Research Project

## Project Overview

This is a research project exploring content management systems (CMS) architectures. The project contains multiple experimental implementations and research notes focused on dynamic component-based CMS systems.

## Project Structure

```
cms-research/
├── v1/                    # Next.js prototype (default starting point)
│   ├── app/              # Next.js app router
│   ├── public/           # Static assets
│   ├── .next/            # Next.js build artifacts
│   ├── package.json      # Dependencies and scripts
│   ├── tsconfig.json     # TypeScript configuration
│   ├── next.config.ts    # Next.js configuration
│   └── eslint.config.mjs # ESLint configuration
├── experiments/          # Research experiments and hypotheses
│   ├── README.md         # Purpose of experiments folder
│   └── 1-dynamic-component-dictionary.md # Component dictionary concept
├── notes/               # Additional research notes
├── logs/                # Log files
└── flake.nix           # Nix development environment
```

## Development Environment

### Using Nix (Recommended)
The project includes a Nix flake for reproducible development environments:

```bash
# Enter the development shell
nix develop

# Or if using direnv
direnv allow
```

The Nix environment includes:
- Node.js 20
- TypeScript
- TypeScript Language Server

### Manual Setup
```bash
cd v1
npm install
```

## Essential Commands

### Development
```bash
# Start development server (from v1/ directory)
cd v1 && npm run dev
# Opens on http://localhost:3000

# Build for production
cd v1 && npm run build

# Start production server
cd v1 && npm start

# Lint code
cd v1 && npm run lint
```

### General Project Commands
```bash
# Install dependencies for any directory
npm install

# Run tests (when implemented)
npm test
```

## Technology Stack

### Core Technologies
- **Next.js 16.1.1** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Styling (v4 experimental version)

### Development Tools
- **ESLint 9** - Code linting with Next.js config
- **Bun** - Alternative package manager (lockfile present)

## Code Patterns and Conventions

### Project Structure
- **App Router**: Uses Next.js 13+ app router structure (`app/` directory)
- **TypeScript**: Strict mode enabled with path aliases (`@/*` → `.//*`)
- **Component Organization**: Components follow standard React patterns in `app/` directory

### Styling
- **Tailwind CSS v4**: Uses experimental v4 with `@import "tailwindcss"` syntax
- **CSS Variables**: Theme variables defined in `globals.css`
- **Dark Mode**: Automatic dark mode support via `prefers-color-scheme`

### Type Safety
- **Strict TypeScript**: All strict compiler options enabled
- **Path Aliases**: `@/*` maps to project root
- **React 19**: Uses React 19 patterns with `Readonly` props

## Research Focus

The project explores a dynamic component-based CMS architecture with the following key concepts:

### Dynamic Component Dictionary (from experiments/1-dynamic-component-dictionary.md)
- **Blocks**: Client-side UI components with interfaces and payloads
- **JSON Storage**: Posts stored as JSON with `content` array of block IDs and payloads
- **Dynamic Rendering**: Map-based rendering system that matches block IDs to components
- **Type Safety Challenge**: Managing complex union types for dynamic content

### Current Experiment Status
- **Complexity Concerns**: Type safety and contracts become challenging with dynamic systems
- **Proposed Solution**: Vite plugin for code generation to reduce repetitive code
- **Generated Components**: Dynamic payload/block matchers, post builders, validators

## Important Notes

### Development Context
- This is a **research project** focused on CMS architecture exploration
- Multiple experimental implementations may exist
- The `experiments/` folder contains working hypotheses, not finalized solutions
- Code quality follows research standards rather than production standards

### Gotchas
- **Tailwind CSS v4**: Using experimental version - syntax may differ from v3
- **Nix Environment**: Development environment is containerized via Nix flakes
- **Multi-root Project**: Main code is in `v1/` directory, not root
- **Bun**: Alternative package manager - use `npm` if bun is not available

### File Locations
- **Main Application**: `v1/` directory contains the primary Next.js implementation
- **Research Notes**: `experiments/` contains architectural hypotheses
- **Configuration**: Root contains Nix configuration for development environment

## Testing and Quality

### Current Status
- No formal test suite currently implemented
- ESLint configured for code quality
- TypeScript strict mode for type safety

### Running Quality Checks
```bash
# Lint code
cd v1 && npm run lint

# Type check (via TypeScript compiler)
cd v1 && npx tsc --noEmit
```

## Next Steps for Agents

1. **Explore Experiments**: Read `experiments/1-dynamic-component-dictionary.md` to understand research goals
2. **Start with v1**: Use `v1/` directory for immediate development work
3. **Check Notes**: Review `notes/` directory for additional context
4. **Use Nix**: Leverage the provided Nix environment for consistent development

## Additional Resources

- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev
- Tailwind CSS v4: https://tailwindcss.com/docs/v4-beta
- Nix Flakes: https://nixos.wiki/wiki/Flakes