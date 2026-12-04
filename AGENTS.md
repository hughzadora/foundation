# Agent instructions

Read [docs/standards.md](docs/standards.md) for the selected stack and quality criteria. Apply these instructions to Foundation itself and to projects created from it. The project's own product requirements remain authoritative.

## Interaction and authority

- Communicate with the owner in Simplified Chinese. Write code, identifiers, comments, project documentation, GitHub issues, PRs, and commits in English unless requested otherwise.
- Start from the desired outcome and acceptance criteria. Resolve routine technical questions through investigation, experiments, and established tools; do not hand engineering work back to the owner.
- For consequential design choices, use the host's native structured question tool (such as `AskUserQuestion` where available). Give concise alternatives, their consequences, a recommendation, and a free-form option when supported. Do not present numbered grilling questionnaires that require manually typing answers. For simple confirmations, explain the action and impact briefly in Chinese. If a native question tool is unavailable, ask one essential question directly; do not simulate a form. Reuse prior decisions.
- Use native approval controls for protected actions. Development authorization does not authorize purchases, plan upgrades, additional credits, destructive operations, production deployment, release, or external publication. Respect the owner's existing permissions and budget. Continue safe independent work when a protected action is blocked.
- Keep reports concise and evidence-based: outcome, actual checks, limitations, and the next responsible action. GitHub carries engineering context, not the owner.

## Engineering method

- Use Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack) as the engineering methodology for non-trivial work. Use its native entry point and relevant playbooks in the supported host. Read the actual upstream skill before applying it. Keep pstack, agent configuration, model routing, credentials, MCP, and Skills managed by Magpie or the host, not this repository.
- Prefer a minimal, testable design: understand the domain and existing code, challenge assumptions, model states and types, subtract before adding, use deep modules with narrow interfaces, validate external inputs at boundaries, isolate concurrent writers, make state-changing operations idempotent, and test the real behavior. Fix root causes, not symptoms.
- Encode recurring, objectively checkable lessons in existing tool configuration, types, tests, lint rules, or CI. Remove redundant prose once the structural rule covers it. Use a short instruction for judgment that cannot be encoded reliably. Do not create a custom enforcement engine.
- Use Spec Kit only when material complexity justifies specifications. Use the native workflow, not a parallel SDD system. Small fixes need a concise issue or task, focused tests, and a review proportionate to their risk.
- Keep development model-independent. Do not assume a particular client, proprietary hook, model slug, or reviewer provider. Do not hardcode costly model selection. When an upstream workflow requires unavailable host features, disclose the missing capability and use the supported equivalent; never pretend it executed.
- Prefer actual independent review from a fresh agent for consequential changes, with a clear scope and real diff. Resolve findings on their merits. An unavailable AI reviewer is not a code failure; deterministic safety and correctness checks remain mandatory.

## Industrial-first implementation

- Follow documented industry conventions and established terminology, filenames, package boundaries, APIs, and upstream examples. Do not invent names, architectures, abstraction layers, wrappers, validators, or adapters when established solutions meet the need.
- Before implementing unfamiliar or substantial functionality, investigate maintained open-source implementations and their official documentation. Compare compatibility, licenses, maintenance activity, security advisories, known issues, dependencies, operational cost, and fit. Reuse mature libraries or proven designs when appropriate; preserve attribution and license obligations. Never copy incompatible, abandoned, or unverified source. Keep only the short rationale needed for a consequential choice.
- Do not hardcode credentials, environment-specific values, identities, deployment URLs, business records, fabricated runtime results, or data solely to pass a test. Use typed configuration, environment variables, upstream bindings, real domain logic, and fixtures confined to tests or explicitly labeled demos. Legitimate domain constants and protocol invariants belong in one clearly named source of truth; do not create configuration or abstraction for its own sake.
- No patch-and-pray development, silent fallbacks that conceal failures, duplicated implementations, placeholder production paths, or test-specific behavior in production code. Do not bypass type errors, lint rules, authorization, validation, test assertions, or failing checks to claim success.
- Favor simple typed modules, one authoritative state owner, explicit error handling, maintained dependencies, safe migrations, and recovery. Migrate callers before deleting obsolete internal APIs. Preserve external contracts and user data when applicable. Avoid speculative extensibility and one-caller glue.
- Use the project's declared package manager, lockfile, scripts, runtime, and CI. Pin tested versions through normal package management. Do not introduce paid services, additional frameworks, or custom build tooling without demonstrated need and authorization where required.

## Efficient product delivery

For substantial user-facing work, use this practical sequence:

1. Clarify the user outcome and observable acceptance.
2. Build the smallest quick prototype that can answer the important product question.
3. For UI work, present a runnable or self-contained HTML visual prototype showing layout, hierarchy, interactions, and responsive states before production implementation. For non-visual work, use a small executable spike or concrete input/output examples instead of an irrelevant HTML mockup.
4. Implement the working behavior in a focused first pass. Avoid routine comments and premature unit-test scaffolding at this stage; run the existing relevant regression tests to detect breakage. If a defect needs a regression test to reproduce or constrain a risky change, add it immediately rather than waiting.
5. Run integration tests and exercise the actual user journey. Seek real user feedback for meaningful user-facing changes; never claim user testing when only an agent exercised the flow.
6. Harden and simplify the implementation: remove prototype and diagnostic residue, reduce duplication, improve naming and structure, add focused unit tests for new logic and edge cases, and add comments only for non-obvious rationale or invariants.
7. Re-run relevant regression, unit, integration, type, lint, build, and browser checks; inspect the final diff and obtain proportionate independent/manual review.
8. Open a focused PR with evidence and known limitations.

Small fixes, straightforward maintenance, and low-risk changes use one direct implementation-and-verification pass. Do not force the full sequence onto them. The staged workflow is not permission to merge untested new behavior: required tests and final verification must exist before the PR is considered complete.

## Local terminal first

- Spend model context on understanding, exploration, problem framing, design choices, diagnosis, and semantic review. Delegate deterministic and repeatable work to the local terminal: repository inventory, structural search, code generation, formatting, lint, type checking, tests, builds, browser automation, and artifact inspection. Do not manually reproduce a command's deterministic result in prose.
- Run the repository's own commands locally first and fix local failures. GitHub Actions is a fallback when local execution is unavailable, a check depends on GitHub credentials/secrets or hosted runner behavior, an OS matrix is required, or the final remote status is authoritative. A green remote run does not excuse skipping available local checks.
- Use the appropriate search layer: `fd` or file listing for paths, `rg` for literal text, and `ast-grep` (`>=0.51`) for syntax-aware structure and codemods when installed. Use `ast-grep outline` to map unfamiliar source directories or large files before opening implementation ranges; use `ast-grep run/scan` for AST queries. Outline is local syntax only, not a type resolver or call graph; follow with LSP/compiler/typechecker or targeted search when semantics matter.
- Before a codemod writes files, run it without `--update-all`, inspect the complete diff, then apply only the intended change. Re-run the relevant tests and type checks. Do not add a resident AST MCP server or make ast-grep a runtime dependency merely to use its local CLI. If the CLI is unavailable, use existing tools and do not auto-install it.
- Prefer concise command output and structured reports. Do not create temporary one-off scripts when an established CLI or repository script already performs the task.

## Product quality and verification

- Treat UI/UX as a product requirement, not final decoration. Follow the design standards in the linked document. Verify rendered interactions, accessibility, and failure states; screenshots and visual polish alone are not proof of working software.
- Reproduce defects and establish a useful baseline before changing code. Deliver small, independently verifiable units. Tests cover observable behavior, invalid input, relevant edge cases, and regression risks; never alter tests merely to make an incorrect change pass.
- Run scoped checks while developing and the applicable declared checks before delivery. Verify the built or installed artifact and important user journeys in realistic isolated environments. Do not mutate unrelated host configuration, production data, or other workspaces. Report failed, blocked, skipped, and unmeasured checks accurately.
- When tests or contracts change, explain what boundary changed and why the new test still proves the intended behavior or implements an explicitly accepted change. Do not trade away quality to improve a line count, benchmark, score, or completion percentage.

## GitHub and Git

- GitHub Issues and PRs are the engineering collaboration surface. Put task intent, acceptance criteria, decisions, status, blockers, and evidence in the relevant issue or PR. Link canonical repository documentation instead of duplicating it. Local and remote agents must be able to continue from GitHub and Git without the owner copying prompts.
- Use native GitHub issue state, dependencies, PRs, reviews, and Actions. Avoid a custom task database, issue mirror, scheduler, review gate dependent on an AI provider, or mandatory paperwork for trivial changes.
- Keep one writer per branch/worktree. Use task-scoped branches and worktrees only when isolation is useful. Inspect staged changes, make small coherent conventional commits, preserve unrelated edits, and remove merged clean task-owned worktrees/branches using safe native Git operations. Never force-clean, force-push, or discard unknown work.
- Push issue-scoped branches and open PRs within the approved workflow and permissions. Protected integration, publication, and production changes remain separately authorized. Repository files are durable standards; GitHub tracks work; chat is not the authoritative project record.
