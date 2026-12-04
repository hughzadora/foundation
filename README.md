# Foundation

An opinionated, upstream-first starter for building production-quality software with AI-assisted engineering.

Foundation is a creation-time project baseline, not an application framework, agent harness, project management platform, or ongoing dependency. A project inherits its standards and working starter at creation, then develops independently.

The first complete starter targets full-stack web applications. Other projects reuse the general engineering principles and their own appropriate tooling without inheriting an irrelevant web stack. Foundation itself dogfoods the same standards offered to downstream projects.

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

The verification command runs formatting, lint, type checking, unit tests, a production build, and Chromium browser tests against the production preview (not the development server). Browser coverage includes keyboard navigation, clipboard success and failure recovery, mobile overflow, and automated WCAG 2.2 A/AA checks on desktop and mobile. Playwright requires its supported browser and operating-system libraries. If the browser cannot launch because system libraries are missing, use the official Playwright OS dependency instructions for your platform; no custom browser runtime is included.

## Workspace

```text
apps/
  web/                 TanStack Start application and browser tests
packages/
  ui/                  Shared shadcn/ui components and design tokens
AGENTS.md              Engineering and agent interaction standards
docs/standards.md      Technology, design, and quality standards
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
- Local-first agent instructions and a responsive example application

Hono, Zod, TanStack Query, Drizzle, Better Auth, and Cloudflare services are documented options, not preinstalled obligations. Add them only when a product requirement needs them.

## Project independence

A project created from Foundation owns its code, configuration, data, infrastructure, and lifecycle. It does not need this repository, a Foundation service, Magpie, or a specific agent client at runtime. Use the upstream project directly when creating a new starter, then adapt the result to the product.

## Status

The initial implementation passed a fresh-clone install, the complete `bun run verify` suite, and `bun audit` on commit `b0e6b60`. Two independent read-only review sessions identified gaps in licensing, onboarding, browser verification, reduced-motion support, semantic tokens, clipboard recovery, and Tabs orientation. The current branch contains remediation; it is being revalidated from a clean clone. Follow-up review of the remediation remains outstanding. This repository is not yet a GitHub Template Repository.

## Standards

- [AGENTS.md](AGENTS.md) — interaction, engineering, and collaboration rules.
- [Engineering standards](docs/standards.md) — technology choices, design system, implementation requirements, and acceptance criteria.
- [Third-party notices](THIRD-PARTY-NOTICES.md) — application and browser-build license inventory and bundled notice files.

## License

[MIT](LICENSE).
