#!/usr/bin/env bun
import { writeFileSync } from "node:fs"
import { join } from "node:path"
import { readDocsInput, validateDocs } from "./docs/validate"

const docsRoot = join(import.meta.dirname, "..", "docs")

const write = process.argv.includes("--write")
const result = await validateDocs(readDocsInput(docsRoot), { checkIndexes: !write })

if (result.errors.length > 0) {
  console.error(`docs: ${result.errors.length} problem(s)`)
  for (const error of result.errors) console.error(`  - ${error}`)
  process.exit(1)
}
if (write) {
  writeFileSync(join(docsRoot, "index.md"), result.index)
  writeFileSync(join(docsRoot, "archive", "index.md"), result.archiveIndex)
}
console.log(write ? "docs: indexes regenerated" : "docs: ok")
