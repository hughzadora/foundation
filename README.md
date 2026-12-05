# Foundation

An upstream-first web starter built on the official TanStack Start and Turborepo ecosystem.

Foundation is a project template, not an application framework, agent harness, project management platform, or ongoing dependency. A project starts from its working web scaffold, then develops independently.

The starter targets full-stack web applications. Other project types should use their own appropriate native tooling rather than inherit an irrelevant web stack. Personal engineering preferences are maintained separately in Foundation Skills.

## Quick start

Requirements: Bun 1.4.5 and Node.js 22.12 or later.

```sh
bun install --frozen-lockfile
bun run setup:browser
bun run dev
```

Run the complete local verification suite:

```sh
bun run verify
```

The verification command runs formatting, lint, type checking, workspace architecture and unused-code checks, unit tests, a production build, and Chromium browser tests against the production preview (not the development server). Browser coverage includes keyboard navigation, clipboard success and failure recovery, mobile overflow, and automated WCAG 2.2 A/AA checks on desktop and mobile. Playwright requires its supported browser and operating-system libraries. If the browser cannot launch because system libraries are missing, use the official Playwright OS dependency instructions for your platform; no custom browser runtime is included.

Run the workspace architecture and unused-code checks independently when needed:

```sh
bun run check:architecture
bun run check:unused
```

The architecture check enforces the current `apps/` → `packages/` dependency direction, rejects circular dependencies, and checks that imports resolve. Render a dependency graph with dependency-cruiser's native reporters when needed, for example `bunx depcruise --output-type mermaid --include-only '^apps/|^packages/' apps packages`. Knip checks unused source files, internal exports, and dependencies. Package exports are treated as public API by default; Knip can optionally report unused export subpaths when that policy is useful for a workspace. The shared UI workspace keeps shadcn's `./hooks/*` export mapping so generated hooks have a supported import path; Knip reports a configuration hint for this mapping until the first hook file is generated. Both tools use static analysis, so dynamically loaded modules and runtime-generated references may need an explicitly justified configuration update.

## Template version

The root `package.json` is the authoritative Foundation template version; workspace package versions describe those packages independently. The current template version and its change history are recorded in `CHANGELOG.md`. SemVer uses these rules:

- **Major:** an incompatible scaffold, workspace, or supported toolchain change that requires consumer migration.
- **Minor:** a backward-compatible scaffold capability or supported tool added to new projects created from the template.
- **Patch:** backward-compatible fixes to the scaffold, its defaults, or its documentation.

Version tags use annotated Git tags (`v<version>`) on the exact verified `main` commit after the change is merged. Version tags are immutable; rollback references use separate names and never move a published version tag. GitHub Releases, npm publication, deployment, and automated release pipelines are not part of this policy. Identify a checkout with `git describe --tags --exact-match` when it is tagged, or read the root `package.json` and compare the checkout with the corresponding changelog entry.

## Workspace

```text
apps/
  web/                 TanStack Start application and browser tests
packages/
  ui/                  Shared shadcn/ui components and design tokens
AGENTS.md              Repository-specific contribution guidance
turbo.json             Turborepo task graph
```

The web scaffold was created with the official shadcn/ui CLI using its TanStack Start monorepo template and Base UI primitives. Foundation does not maintain a custom project generator.

## Included by default

- Bun workspaces and Turborepo
- React, TypeScript, Vite 8, TanStack Start and Router
- shadcn/ui with Base UI, Tailwind CSS v4, Motion, and Geist
- Oxlint, Oxfmt, TypeScript checking, Vitest, Playwright, and axe-core accessibility checks
- A shared UI package with accessible button, badge, card, and tabs components
- Third-party license notices for application and browser-build dependencies
- Minimal repository guidance and a responsive example application

Hono, Zod, TanStack Query, Drizzle, Better Auth, and Cloudflare services are not preinstalled obligations. Add them only when a product requirement needs them and qualify the current upstream integration.

## Project independence

A project created from Foundation owns its code, configuration, data, infrastructure, and lifecycle. It does not need this repository, a Foundation service, Magpie, or a specific agent client at runtime. Use the upstream project directly when creating a new starter, then adapt the result to the product.

## Status

The runnable web starter has passed a fresh-clone install, the complete `bun run verify` suite, and `bun audit`. The repository is prepared for use as a GitHub Template Repository.

## Companion skills

Personal engineering preferences and reusable ideation workflows are maintained separately in [Foundation Skills](https://github.com/hughzadora/foundation-skills). Install only the skills you want with the standard Skills CLI:

```sh
npx skills add hughzadora/foundation-skills --skill foundation
npx skills add hughzadora/foundation-skills --skill brainstorming --skill grilling
```

These skills are optional. The starter works independently without an agent client, a Skills installation, or a Foundation service.

## Notices

- [Third-party notices](THIRD-PARTY-NOTICES.md) — application and browser-build license inventory and bundled notice files.

## License

[MIT](LICENSE).
