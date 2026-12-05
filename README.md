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

## GitHub workflow

Use the GitHub Issue as the task record. The repository provides feature, bug, and engineering-task forms for GitHub's issue chooser and a pull request template. In the terminal, supply the issue title and Markdown body directly; do not rely on `gh issue create` to render YAML forms. No GitHub Projects board, Projects token scope, or desktop app is needed.

Run the examples from a checkout of your repository. Set `repo` to its `OWNER/REPO`, `issue` to the actual issue number, `base` to the intended target branch, and `branch` to a task branch name. For a new issue, set `title` to the issue title and `issue_body` to the path to its Markdown body.

```sh
gh issue list -R "$repo"
gh label list -R "$repo"
gh api --paginate "repos/$repo/milestones?state=open" --jq '.[] | {number, title}'
gh issue create -R "$repo" --title "$title" --body-file "$issue_body"
gh issue view "$issue" -R "$repo" --json url,state,labels,milestone
```

Write the problem, scope, and acceptance criteria in the issue body. Use `--label` and `--milestone` with `gh issue create`, or `gh issue edit --add-label` and `--milestone` for an existing issue. The feature and bug forms use `enhancement` and `bug`; the task form does not require a label. If either standard label is missing in a consumer repository, an authorized maintainer can create the missing label with `gh label create enhancement -R "$repo"` or `gh label create bug -R "$repo"`. Use existing area and priority labels only where the project already uses them.

Check for an existing linked branch with `gh issue develop "$issue" -R "$repo" --list`. To resume an existing task in the same repository, set `branch` to the listed branch name, run `git fetch origin`, then `git switch "$branch"` (or `git switch --track "origin/$branch"` if it does not exist locally). If no task branch exists, create one before implementing the change:

```sh
gh issue develop "$issue" -R "$repo" --base "$base" --name "$branch" --checkout
gh issue develop "$issue" -R "$repo" --list
```

In either case, run `git status --short --branch` and verify you are on the linked branch before editing.

Stage only the task's files and commit with an issue reference such as `Refs #7`. After local verification, push the branch and open a PR using a body file populated from `.github/pull_request_template.md`. Replace the placeholder with a closing reference such as `Closes #7`, one per issue, or use `Closes OWNER/REPO#7` for an issue in another repository. GitHub processes closing keywords in the PR body when it targets the default branch; for other targets, document the expected follow-up instead of assuming the issue will close.

```sh
git push -u origin "$branch"
gh pr create -R "$repo" --base "$base" --head "$branch" --title "$pr_title" --body-file "$pr_body"
gh pr view "$pr" -R "$repo" --json baseRefName,headRefOid,closingIssuesReferences,statusCheckRollup,state,mergeCommit
```

Set `pr` to the URL printed by `gh pr create`. Verify that `headRefOid` matches the tested commit and the closing reference points to the originating issue. Inspect required checks with `gh pr checks "$pr" -R "$repo" --required`; no reported checks is not a pass. After an authorized merge, confirm the PR is `MERGED`, record the merge SHA, and recheck the issue state with `gh issue view`. Keep decisions, evidence, and blockers in the issue.

For metadata that has no suitable high-level `gh` command, use the documented endpoint with `gh api` and verify the result with a fresh read. For example, the Issues REST endpoint accepts a repository-local milestone number with `gh api --method PATCH "repos/$repo/issues/$issue" -F "milestone=$milestone_number"`; prefer `gh issue edit --milestone` when it is available. Foundation disables the repository Projects feature. A consumer repository administrator may choose to do the same with `gh repo edit "$repo" --enable-projects=false` and verify it with `gh api "repos/$repo" --jq .has_projects`. Using this template does not silently change consumer repository settings.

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
