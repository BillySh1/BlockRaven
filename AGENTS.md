<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Block Raven MVP

## Project context

Block Raven is a wallet-address risk profiling product. The MVP accepts one EVM
address and returns structured business data containing identities, Evidence,
Signals, and an overall Assessment for the report UI.

The MVP uses one server-side Agent. It can query the project's static data and
approved provider APIs through Tools. The UI is English-only.

## Work with the existing project

- Before proposing or making changes, inspect the current directory tree and read
  the relevant existing files.
- Treat the current repository as the source of truth for filenames, locations,
  module style, and naming. Do not assume that a previously discussed example
  directory already exists.
- Prefer extending the current structure over creating parallel folders that serve
  the same purpose.
- Do not reorganize files merely to match a suggested architecture. Explain and
  confirm meaningful structural refactors first.
- Preserve user changes and keep edits scoped to the current request.

## Architecture principles

- API Routes are transport boundaries: validate requests, invoke the relevant
  workflow, and return validated JSON. Keep substantial business logic outside
  route handlers where practical.
- The runtime Agent handles orchestration and decides when to call registered
  Tools. It must not access capabilities that were not explicitly registered.
- Tools are thin Agent-facing wrappers around ordinary business functions. Keep
  input descriptions and runtime schemas clear, and avoid duplicating core logic
  inside `execute`.
- Business functions for database access, providers, identity resolution, and risk
  calculation should remain reusable without the Agent. Follow the repository's
  current naming, such as `actions` or another existing business module, unless a
  refactor is explicitly requested.
- A future MCP layer should wrap the same reusable business functions; it should
  not be required by the web MVP.

## Domain invariants

- `Evidence` is an auditable fact from a named source.
- `Signal` is a rule-derived interpretation of one or more Evidence items.
- `Assessment` is the overall, versioned result for an address.
- Preserve source provenance and retrieval time for Evidence.
- The LLM may collect, compare, organize, and explain Evidence, but it must not
  invent Evidence.
- Risk score and level must be produced by deterministic, versioned business rules,
  never directly decided or modified by the LLM.
- Validate Tool inputs and final Assessment output at runtime.
- Represent missing or conflicting data as uncertainty rather than a confident
  conclusion.

## MVP boundaries

- Keep the Agent and Tool set small and focused on address assessment.
- Do not add MCP, RAG, multi-agent orchestration, BYOK, community submissions, or
  real-time on-chain queries unless the user explicitly expands the scope.
- Store structured source data in the normal database. Introduce RAG only when the
  product needs semantic retrieval over natural-language reports.
- The frontend renders the Assessment deterministically from JSON; do not add a
  separate frontend visualization Agent for the MVP.

## Project conventions

- Keep secrets and provider credentials server-side. Never log them.
- Use `import "server-only"` when a module must fail if imported into client code.
- Normalize provider-specific responses before exposing them to Agent Tools or the
  final Assessment.
- All authored styles use Less. Component classes are global and page styles stay
  separated. Do not edit generated CSS directly.
- Before finishing code changes, run `npm run lint` and the smallest relevant test
  or build check.
