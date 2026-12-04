import { describe, expect, it } from "vitest"
import { getQuickStartStep, quickStartSteps } from "./quick-start"

describe("quick start commands", () => {
  it("provides one command for each supported stage", () => {
    expect(quickStartSteps.map((step) => step.id)).toEqual([
      "install",
      "develop",
      "verify",
    ])
    expect(new Set(quickStartSteps.map((step) => step.id)).size).toBe(
      quickStartSteps.length,
    )
  })

  it("returns the command and description for a selected stage", () => {
    expect(getQuickStartStep("verify")).toMatchObject({
      command: "bun run verify",
      description: expect.stringContaining("browser checks"),
    })
  })
})
