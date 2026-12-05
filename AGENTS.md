# Repository guidance

This repository is an upstream-generated TanStack Start and Turborepo web starter. Keep its implementation close to the documented upstream conventions and avoid creating a custom project generator.

- Use Bun workspaces and the committed lockfile. Do not introduce a second package manager.
- Follow TanStack Start, Base UI, shadcn/ui, Tailwind CSS, and Turborepo APIs and generated structure.
- Keep the default starter small. Add persistence, authentication, APIs, and cloud bindings only when the starter itself needs them.
- Keep deployable applications in `apps/` and genuinely shared UI in `packages/`.
- Use `bun run verify:fast` while editing, `bun run verify:affected` after a coherent change, and `bun run verify` on the review-ready candidate. Run `bun run test:e2e` for material UI/user-journey changes or explicit acceptance. Use rumdl for Markdown formatting and lint; Oxfmt and Oxlint retain their existing roles for source files.
- Maintained documentation lives in `docs/`. Read `docs/index.md` first, then only the active documents relevant to the task. Do not read `docs/archive/` unless supersession or decision history matters. Keep the owning document and its embedded Mermaid diagrams current when product behavior, data or API contracts, or architecture boundaries change, and run `bun run docs:index` after adding or moving a document.
- Keep third-party license notices current when application or browser-build dependencies change.

The optional [Foundation Skills](https://github.com/hughzadora/foundation-skills) repository provides reusable personal engineering preferences and brainstorming/grilling workflows. It is not required to install, run, or modify this starter.
