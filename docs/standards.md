# Engineering standards

## Product definition

Foundation is a creation-time, opinionated starter built on established upstream software. It is deliberately not a runtime dependency, custom framework, agent harness, package distribution service, central project controller, or automatic updater.

The first complete starter is a full-stack web application. Non-web projects reuse the general engineering instructions and appropriate native tooling, without inheriting irrelevant application dependencies. A generated project owns its implementation, data, configuration, deployments, and future upgrades. It must work independently of the template repository and any particular agent client. Foundation must dogfood the same standards in its own development.

The goal is fast delivery of useful, accessible, maintainable software under a limited time and compute budget. Prefer a small finished product to an extensive foundation or demonstration that never reaches a real working state. High engineering quality means demonstrable correctness, security, reliability, maintainability, extensibility, and migration safety; it is not a claim conferred by a template or a model.

## Selected technology stack

Use the following preferred choices for the web starter. Resolve exact compatible versions at implementation, pin them in normal manifests and the lockfile, and qualify the actual combination before declaring it ready. Prefer supported releases over blindly taking the newest version. Do not install unused capabilities in a new project.

| Area                         | Preferred upstream                   | Adoption                                                                                        |
| ---------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Monorepo                     | Turborepo + Bun workspaces           | Default repository layout and native task graph                                                 |
| Language                     | TypeScript                           | Strict type checking; domain types derived from their authoritative schemas where appropriate   |
| Package manager              | Bun                                  | One lockfile; frozen installation in CI                                                         |
| Frontend                     | React + Vite 8                       | Default web build and runtime targets supported by the selected framework                       |
| Full-stack framework         | TanStack Start, Router, Query        | Native routing, server functions and server-state management where needed                       |
| UI primitives and components | shadcn/ui with Base UI               | Shared component foundation and accessible interaction primitives                               |
| Styling and motion           | Tailwind CSS v4 + Motion             | Theme tokens; purposeful motion, used where it adds value                                       |
| HTTP API                     | Hono + Zod                           | Add when the product needs explicit HTTP endpoints; no competing router or validation layer     |
| Persistence                  | Drizzle ORM                          | Add when durable relational data is needed; use reviewed migrations                             |
| Authentication               | Better Auth                          | Add when accounts or sessions are needed; no handwritten authentication framework               |
| Lint                         | Oxc (Oxlint)                         | Native project-wide lint configuration                                                          |
| Formatting                   | Oxc (Oxfmt)                          | One canonical formatter                                                                         |
| Type checking                | Oxc (tsrs), subject to qualification | Preferred evaluation target; retain supported TypeScript checking until equivalence is verified |
| Unit and integration tests   | Vitest                               | Real behavior, isolated fixtures and focused regression tests                                   |
| Browser end-to-end tests     | Playwright                           | Actual user journeys and browser verification                                                   |
| Engineering method           | pstack                               | Host-managed native skills and applicable playbooks                                             |
| SDD                          | GitHub Spec Kit                      | Native and optional for material feature complexity                                             |
| Collaboration and CI         | GitHub Issues, PRs, Actions          | One engineering coordination surface; deterministic CI                                          |
| AI services                  | Magpie                               | External host-managed model, provider, client, MCP and Skills configuration                     |

Bun is the preferred package manager and local tool runner, not a reason to override a framework's supported build or production runtime. Cloudflare Workers use their own runtime. Use the native integrations and supported compatibility settings rather than creating a bridge.

### Upstream starting point

Use an official Turborepo starter or the maintained shadcn/ui TanStack Start monorepo scaffold. Inspect their current generated output before choosing one. The shadcn/ui monorepo CLI can create a TanStack Start app and shared UI workspace with Turborepo. Prefer that direct path if qualification confirms it meets the stack; otherwise use the official create-turbo baseline and native framework installation instructions. No custom generator.

Follow the generated, conventional structure. Deployable applications belong in `apps/`; genuinely shared packages belong in `packages/`. Use upstream names and scripts. Keep one application until another is needed. Add shared packages only when they have a real consumer. Keep Turbo task inputs, outputs, dependencies, and caching explicit; never cache a deployment or other externally state-changing task as though it were a deterministic build. Do not require paid remote caching.

Prefer a single supported framework boundary: TanStack Start owns application routing and server functions; Hono owns explicit API routes when required. Keep shared business logic in ordinary domain modules. Do not duplicate API behavior across both interfaces merely for architectural symmetry. Introduce no extra server, empty package, compatibility layer, or service without a demonstrated requirement.

### Version and compatibility policy

Vite 8 and Tailwind CSS v4 are preferred major versions, not permission to ignore peer dependencies or runtime compatibility. Qualify React, TanStack, UI, Cloudflare and build-tool versions together using the actual app and a frozen lockfile. Use documented upstream APIs and a small reproducible setup.

As of 2026-12-04, Oxc documents `tsrs` as targeting TypeScript 7.1 beta. Evaluate its supported compiler behavior, diagnostics, strict-mode settings, project references, and framework-generated types against the authoritative supported TypeScript checker. Until it passes project-specific compatibility and regression tests, use the supported TypeScript checker as the required gate. Do not retain duplicate checkers indefinitely or weaken type checking.

## UI/UX and design system

All web projects start from the same component and interaction foundation, not an identical brand.

- Use shadcn/ui and Base UI primitives through their documented component APIs. Keep shared components in the native UI workspace, use semantic design tokens for color, typography, spacing, radius, and states, and avoid scattered hardcoded visual values. Product-specific branding, layout, voice, content, and visual identity remain free to evolve.
- Design around real user tasks, information hierarchy, familiar interaction patterns, responsive layouts, clear labels, visible focus and accessible semantics. Use accessible primitives instead of rebuilding dialogs, menus, forms, and complex input behavior from scratch.
- Aim for WCAG 2.2 AA on applicable user interfaces. Verify keyboard operation, focus management, accessible names, contrast, touch targets, zoom, and reduced-motion preferences. Automated accessibility checks assist, but do not establish complete conformance.
- Include loading, empty, success, validation, error, disabled, retry, destructive confirmation, and recovery states wherever relevant. Do not replace honest status with attractive placeholder data. Use Motion only to communicate useful transitions and feedback; respect reduced motion.
- Review the actual rendered product on representative desktop and mobile viewports. Test its main workflows with Playwright. Review design quality separately from functional correctness; both matter. For important design decisions, compare concrete alternatives or prototypes before locking in a visual direction.

## Cloudflare deployment defaults

For suitable web applications and small web tools, prefer the native Cloudflare stack. Use the maintained Cloudflare Vite integration and Wrangler where the framework supports them. Start with the minimum required capabilities; the following are not mandatory dependencies.

| Requirement                            | Preferred capability                         |
| -------------------------------------- | -------------------------------------------- |
| Hosting and server execution           | Workers, with static assets when appropriate |
| Relational persistence                 | D1 + Drizzle                                 |
| Cache and suitable key-value workloads | KV                                           |
| Background work                        | Queues                                       |
| Object storage                         | R2                                           |
| Transactional email or inbound routing | Cloudflare Email Service                     |

Choose storage according to its consistency and transaction semantics. Never use an eventually consistent cache as authoritative state for correctness-sensitive data. Use documented binding types, local development fixtures, schema migrations, explicit failure handling, and native deployment configuration. Do not build a custom cloud abstraction simply to make every service look alike; keep application domain logic portable by isolating actual IO.

Verify current quotas, limits, runtime compatibility, security and pricing before enabling services. Email Sending is currently beta; as of 2026-11-24, Workers Free supports sending to verified destinations, while arbitrary recipients require Workers Paid. Use safe development recipients or fixtures. No paid upgrades, resource creation, real email delivery, DNS changes, or deployment without the required authorization.

## Delivery workflow and local execution

Use a staged workflow when the work is substantial enough to benefit from it; do not turn it into mandatory ceremony for every change.

1. Clarify the desired outcome and observable acceptance.
2. Create a quick prototype to answer the main product question. For a UI feature, use a runnable or self-contained HTML prototype to make visual hierarchy, interactions, and responsive behavior reviewable before production implementation. For non-visual work, use an executable spike or concrete examples instead.
3. Implement the first working pass. Keep it focused on behavior; avoid routine comments and premature unit-test scaffolding. Run existing relevant regression tests to detect breakage. Add a regression test earlier when it is needed to reproduce a defect or protect a risky boundary.
4. Exercise integration behavior and the actual user journey. Obtain real user feedback for important user-facing work where practical; distinguish actual user testing from agent-only checks.
5. Harden the code: remove prototype residue, simplify and consolidate, improve naming and structure, add focused unit tests for new logic and edge cases, and document only non-obvious reasons and invariants.
6. Re-run regression, unit, integration, type, lint, build, and browser checks relevant to the change; inspect the final diff and complete proportionate manual/independent review. Then open a focused PR.

Small fixes and low-risk maintenance use one direct implementation-and-verification pass. The staged sequence does not permit untested new behavior to merge: the final hardening and verification pass must cover the behavior being delivered.

Agents should spend reasoning on exploration, diagnosis, design, and review, while the local terminal performs deterministic work. Run repository-native checks, generators, type checks, lint, tests, builds, browser automation, and artifact inspection locally first. Use GitHub Actions as a fallback for unavailable local environments, secrets, hosted-runner-specific checks, required OS matrices, or final remote status—not as the default development loop or a substitute for local verification. Keep output concise and evidence-based.

### Code exploration tools

Use each tool for the job it is designed to do:

- `fd` or native file listing discovers paths.
- `rg` searches literal text, comments, strings, and configuration.
- `ast-grep outline` (CLI 0.51 or later) maps local syntax structure, imports, exports, declarations, direct members, and source locations before large source reads.
- `ast-grep run/scan` performs syntax-aware matching and mechanical codemods. Preview rewrites without `--update-all`, inspect the diff, then apply and verify.

Ast-grep is an optional local developer tool, not a project runtime dependency or MCP service. Its outline does not resolve cross-file references, infer types, follow re-export chains, or construct call graphs. Use compiler, LSP, and focused search tools for semantic questions. If ast-grep is not installed, do not silently install it; use the existing search tools.

## Quality and acceptance

A working starter must demonstrate its claims before being used as the default foundation.

- A fresh checkout can install using the declared pinned toolchain and frozen lockfile, run development mode, build, lint, format-check, type-check, and test using the documented native commands. Turborepo coordinates tasks; no custom verification engine or AI-dependent CI gate.
- The built application serves a real usable vertical slice, with accessible responsive UI and meaningful loading/error states. Vitest covers relevant behavior and edge cases; Playwright exercises the real browser journey, including a relevant failure/recovery path. Optional authentication, persistence, or cloud capabilities are verified only when actually included; never claim unimplemented features.
- Dependencies, licenses, secrets, authorization, external input validation, error handling, migrations and recovery receive risk-proportionate checks. Apply deterministic security checks and independent review where appropriate. No fake success, weakened assertions, silent failure, or untested production fallbacks.
- A new consumer can start from the template, rename/configure its project, and run the same supported checks without requiring the template checkout, shared private services, credentials, or a specific AI client. Each consumer may change the implementation later without depending on a template updater.
- Foundation itself uses the same tools, conventional structure, interaction rules, and verification standards. Improve it based on observed friction and real proof, not speculative framework features.
- Evaluate model robustness with bounded, comparable tasks on the real starter and objective checks when existing entitlements allow. Lower-capability or lower-cost models should benefit from clear structure, upstream documentation, strict types, deterministic checks, and small work units. This is a design goal, not a guarantee of any model's competence. Never claim model-independent delivery without observed evidence.

## Upstream references

These are starting points for implementation, not substitute evidence for an integrated build.

- [Turborepo: create-turbo](https://turborepo.dev/docs/reference/create-turbo)
- [Turborepo: installation](https://turborepo.dev/docs/getting-started/installation)
- [shadcn/ui: monorepos](https://ui.shadcn.com/docs/monorepo)
- [shadcn/ui: TanStack Start](https://ui.shadcn.com/docs/installation/tanstack)
- [Base UI](https://base-ui.com/)
- [TanStack Start](https://tanstack.com/start)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Motion](https://motion.dev/)
- [Hono](https://hono.dev/)
- [Zod](https://zod.dev/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Better Auth](https://www.better-auth.com/)
- [Oxc type checker](https://oxc.rs/docs/guide/usage/typechecker)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)
- [Cloudflare: TanStack Start](https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/)
- [Cloudflare: Email Service](https://developers.cloudflare.com/email-service/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [pstack](https://github.com/cursor/plugins/tree/main/pstack)
- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [Magpie](https://github.com/yetone/magpie)

## Current starter implementation

The initial application is based on the official shadcn/ui CLI TanStack Start monorepo scaffold, using the Base UI component base and the Nova visual preset. The scaffold is upstream-generated; Foundation does not maintain a custom generator. The repository currently contains one web app and one shared UI package. It intentionally does not preinstall a database, authentication system, standalone Hono service, or Cloudflare bindings without a product requirement.

The first UI demonstrates the shared design tokens, accessible Base UI components, responsive layout, reduced-motion-aware transitions, quick-start interaction, and local-first workflow. It is an example route to replace when a consumer defines its own product, not a mandated brand or application layout.

The current tested package set is pinned in the workspace manifests and Bun lockfile. The implementation baseline includes Bun 1.4.5, Turborepo 2.11.13, React 19.3.1, TypeScript 6.0.3, TanStack Start 1.170.0, TanStack Router 1.170.46, Vite 8.4.1, Tailwind CSS 4.3.5, Base UI 1.9.0, Motion 14.14.0, Oxlint 1.96.0, Oxfmt 0.81.0, Vitest 5.1.2, Playwright 1.65.2, and axe-core Playwright 4.14.1. These are a qualified initial set, not permission to update dependencies without compatibility checks.

Type checking currently uses the supported TypeScript compiler. Oxc tsrs remains an evaluation target only: do not replace the authoritative checker until its TypeScript version compatibility, framework-generated types, diagnostics, and strict-mode behavior are verified against this workspace. Do not claim tsrs is active in the starter until then.

The browser verification suite uses the official Playwright Chromium browser. A clean machine may need the documented operating-system browser libraries in addition to the browser download. Keep those system dependencies outside the repository; do not vendor a browser or add a project-specific runtime shim.

The repository is not yet a GitHub Template Repository. Enable that designation only after a clean-clone install, complete local verification, desktop/mobile browser checks, automated accessibility checks, and independent review have passed on the exact committed revision.

### Browser verification contract

The Playwright suite starts Vite's production preview after the Turborepo build dependency completes. It must not silently reuse a development server or an unrelated process. Keep the browser journey assertions tied to observable behavior: navigation, keyboard-operable tabs, clipboard success and failure recovery, responsive overflow, and automated accessibility checks at desktop and mobile viewports. Automated axe results are a useful regression gate, not a substitute for manual accessibility review.

### Dependency license review

Keep third-party notices for direct application and browser-build dependencies in `THIRD-PARTY-NOTICES.md` and serve the corresponding license texts with the built application when their code, fonts, or generated CSS are redistributed. Use `bun pm licenses --prod` to inspect the full installed production dependency inventory, including transitive packages. Recheck licenses when the lockfile changes; a direct-dependency notice is not a substitute for reviewing the complete installed tree.
