import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardHeader } from "@workspace/ui/components/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import { quickStartSteps, type QuickStartId } from "../lib/quick-start"

export function QuickStart() {
  const [copyState, setCopyState] = useState<{
    id: QuickStartId
    status: "copied" | "unavailable"
  } | null>(null)

  async function copyCommand(id: QuickStartId, command: string) {
    if (!navigator.clipboard?.writeText) {
      setCopyState({ id, status: "unavailable" })
      return
    }

    try {
      await navigator.clipboard.writeText(command)
      setCopyState({ id, status: "copied" })
    } catch {
      setCopyState({ id, status: "unavailable" })
    }
  }

  return (
    <Card className="border-border bg-card shadow-foreground/5 gap-0 rounded-xl shadow-xl">
      <CardHeader className="flex flex-row items-start justify-between gap-4 px-5 pt-5 pb-3">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold tracking-tight">Start in your terminal</h3>
          <p className="text-muted-foreground text-xs leading-relaxed">
            The workspace stays familiar. The tools do the repetitive work.
          </p>
        </div>
        <Badge className="shrink-0 text-[0.65rem]" variant="outline">
          Bun workspace
        </Badge>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <Tabs defaultValue="install">
          <TabsList
            activateOnFocus
            aria-label="Quick start steps"
            className="bg-muted text-muted-foreground w-full justify-start gap-1"
          >
            {quickStartSteps.map((step) => (
              <TabsTrigger
                className="text-foreground text-xs"
                key={step.id}
                value={step.id}
              >
                {step.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {quickStartSteps.map((step) => (
            <TabsContent key={step.id} value={step.id}>
              <div className="pt-3">
                <p className="text-muted-foreground text-xs">{step.description}</p>
                <div className="border-terminal-border bg-terminal text-terminal-foreground mt-2 flex min-h-12 items-center justify-between gap-4 rounded-lg border py-1 pr-2 pl-4">
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span className="text-terminal-accent" aria-hidden="true">
                      $
                    </span>
                    <input
                      aria-label={`${step.label} command`}
                      className="text-terminal-foreground focus-visible:outline-terminal-accent min-w-0 flex-1 border-0 bg-transparent p-0 font-mono text-xs shadow-none focus-visible:outline-2 focus-visible:outline-offset-2"
                      onFocus={(event) => event.currentTarget.select()}
                      readOnly
                      spellCheck={false}
                      value={step.command}
                    />
                  </div>
                  <Button
                    aria-label={`Copy ${step.label.toLowerCase()} command`}
                    className="text-terminal-foreground hover:bg-terminal-hover hover:text-terminal-foreground shrink-0"
                    onClick={() => void copyCommand(step.id, step.command)}
                    size="icon-sm"
                    variant="ghost"
                  >
                    {copyState?.id === step.id && copyState.status === "copied" ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <Copy aria-hidden="true" />
                    )}
                  </Button>
                </div>
                <p
                  aria-live="polite"
                  className="text-muted-foreground mt-2 min-h-4 text-xs"
                >
                  {copyState?.id === step.id && copyState.status === "copied"
                    ? "Command copied."
                    : copyState?.id === step.id && copyState.status === "unavailable"
                      ? "Clipboard access is unavailable. Select the command to copy it."
                      : "Run from the repository root."}
                </p>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
