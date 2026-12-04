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
    command: "bun run setup:browser && bun run verify",
    description:
      "Install Chromium, then run formatting, lint, types, tests, build, and browser checks.",
  },
] as const

export type QuickStartId = (typeof quickStartSteps)[number]["id"]
