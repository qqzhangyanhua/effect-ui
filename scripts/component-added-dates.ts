import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

import { visibleComponents } from "../packages/registry/src/catalog.ts"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const outFile = path.join(root, "apps/docs/lib/component-added-dates.ts")

/** 从 `git log --reverse --pretty=format:%cI --name-status` 的输出里取出每个路径第一次出现的日期。 */
export function parseAddedDates(log: string): Map<string, string> {
  const dates = new Map<string, string>()
  let date = ""
  for (const line of log.split("\n")) {
    if (line.length === 0) continue
    if (/^\d{4}-\d{2}-\d{2}T/.test(line)) {
      date = line.slice(0, 10)
      continue
    }
    if (date.length === 0) continue
    const renamed = /^R\d+\t(.+)\t(.+)$/.exec(line)
    if (renamed) {
      const from = renamed[1]
      const to = renamed[2]
      if (!to || dates.has(to)) continue
      dates.set(to, (from ? dates.get(from) : undefined) ?? date)
      continue
    }
    const copied = /^C\d+\t(.+)\t(.+)$/.exec(line)
    const added = copied ?? /^A\t(.+)$/.exec(line)
    const file = copied ? copied[2] : added?.[1]
    if (file && !dates.has(file)) dates.set(file, date)
  }
  return dates
}

function addedDatesByPath(): Map<string, string> {
  const log = execFileSync(
    "git",
    ["log", "--reverse", "--pretty=format:%cI", "--name-status", "--", "packages/registry/src"],
    { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  )
  return parseAddedDates(log)
}

function writeAddedDates() {
  const byPath = addedDatesByPath()
  const missing: string[] = []
  const entries: [string, string][] = []
  for (const item of visibleComponents) {
    const file = `packages/registry/src/${item.file}`
    const added = byPath.get(file)
    if (!added) {
      missing.push(`${item.name} (${file})`)
      continue
    }
    entries.push([item.name, added])
  }
  if (missing.length > 0) {
    console.error(`找不到这些组件的新增日期：\n${missing.join("\n")}`)
    process.exit(1)
  }
  entries.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
  const body = entries.map(([name, added]) => `  ${JSON.stringify(name)}: ${JSON.stringify(added)},`).join("\n")
  const source = `/** 组件源码第一次进入仓库的日期（YYYY-MM-DD）。运行 pnpm component-added 重新生成。 */\nexport const componentAddedDates: Readonly<Record<string, string>> = {\n${body}\n}\n`
  fs.writeFileSync(outFile, source)
  console.log(`Wrote ${entries.length} component added dates`)
}

const entry = process.argv[1]
if (entry && import.meta.url === pathToFileURL(path.resolve(entry)).href) {
  writeAddedDates()
}
