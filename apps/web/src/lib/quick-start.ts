export const quickStartSteps = [
  {
    id: "install",
    label: "Install",
    command: "bun install",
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
    description: "Run formatting, lint, types, tests, build, and browser checks.",
  },
] as const

export type QuickStartId = (typeof quickStartSteps)[number]["id"]

export function getQuickStartStep(id: QuickStartId) {
  return quickStartSteps.find((step) => step.id === id)
}
