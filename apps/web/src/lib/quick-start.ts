export const quickStartSteps = [
  {
    id: "install",
    label: "Install",
    command: "bun install --frozen-lockfile",
    description: "Install the pinned workspace dependencies.",
  },
  {
    id: "develop",
    label: "Develop",
    command: "bun run dev",
    description: "Start the web application locally.",
  },
  {
    id: "verify",
    label: "Verify",
    command: "bun run verify",
    description:
      "Run formatting, lint, types, tests, security audit, and production build. Run bun run test:e2e separately for browser checks.",
  },
] as const

export type QuickStartId = (typeof quickStartSteps)[number]["id"]
