import fs from "node:fs"
import path from "node:path"

import { expect, test } from "vitest"

import { visibleComponents } from "@effect-ui/registry/catalog"

import { dependencyUsage } from "./source-usage"

const registrySrc = path.join(process.cwd(), "packages/registry/src")

test("hook 和 lib 进入文档静态路径", () => {
  const names = visibleComponents.map((item) => item.name)
  expect(names).toContain("use-prefers-reduced-motion")
  expect(names).toContain("use-animation-active")
  expect(names).toContain("cn")
  expect(names).toContain("text-style")
})

test("无参 hook 的用法是导入并调用", () => {
  const source = fs.readFileSync(path.join(registrySrc, "hooks/use-prefers-reduced-motion.ts"), "utf8")
  expect(dependencyUsage("usePrefersReducedMotion", "hooks/use-prefers-reduced-motion.ts", source)).toBe(
    `import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"\n\nconst value = usePrefersReducedMotion()\n`,
  )
})

test("文档页没解析出导出名时，仍从源码补上", () => {
  const source = fs.readFileSync(path.join(registrySrc, "hooks/use-prefers-reduced-motion.ts"), "utf8")
  expect(dependencyUsage("", "hooks/use-prefers-reduced-motion.ts", source)).toBe(
    `import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"\n\nconst value = usePrefersReducedMotion()\n`,
  )
})

test("有参数的 lib 只给出导入", () => {
  const source = fs.readFileSync(path.join(registrySrc, "lib/cn.ts"), "utf8")
  expect(dependencyUsage("cn", "lib/cn.ts", source)).toBe(`import { cn } from "@/lib/cn"\n`)
})
