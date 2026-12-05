#!/usr/bin/env bun
import { writeFileSync } from "node:fs"
import { join } from "node:path"
import { readDocsInput, validateDocs } from "./docs/validate"

const docsRoot = join(import.meta.dirname, "..", "docs")

if (process.argv.includes("--write")) {
  const first = validateDocs(readDocsInput(docsRoot))
  writeFileSync(join(docsRoot, "index.md"), first.index)
  writeFileSync(join(docsRoot, "archive", "index.md"), first.archiveIndex)
}

const result = validateDocs(readDocsInput(docsRoot))

if (result.errors.length > 0) {
  console.error(`docs: ${result.errors.length} problem(s)`)
  for (const error of result.errors) console.error(`  - ${error}`)
  process.exit(1)
}
console.log(process.argv.includes("--write") ? "docs: indexes regenerated" : "docs: ok")
