import { expect, test } from "vitest"

import { effectCategoryNames } from "./catalog-layer"
import {
  components,
  effectCategoryLabels,
  getCatalogGroups,
  getComponent,
} from "./catalog"

function expectSectionOrder(keys: readonly string[], order: readonly string[]) {
  const ranks = keys.map((key) => order.indexOf(key))
  expect(ranks.every((rank) => rank >= 0)).toBe(true)
  expect([...ranks]).toEqual([...ranks].sort((a, b) => a - b))
}

test("目录按特效、区块、模板和钩子分组", () => {
  const groups = getCatalogGroups()
  const keys = groups.map((group) => group.key)

  expect(keys).toEqual([
    "effects",
    "sections",
    "templates",
    "hooks-libs",
  ])
  expect(keys).not.toContain("components")
  expect(keys).not.toContain("button")
  expect(keys).not.toContain("checkbox")
  expect(keys).not.toContain("radio")
  expect(keys).not.toContain("input")
  expect(keys).not.toContain("select")

  const effects = groups.find((group) => group.key === "effects")
  const effectSectionKeys = effects?.sections.map((section) => section.key) ?? []
  expectSectionOrder(effectSectionKeys, [...effectCategoryNames, "ungrouped"])
  expect(effectSectionKeys).toContain("text")
  for (const section of effects?.sections ?? []) {
    const label = section.key === "ungrouped" ? "未分组" : effectCategoryLabels[section.key as keyof typeof effectCategoryLabels]
    expect(section.label).toBe(label)
    for (const item of section.items) {
      const declared = item.effectCategory
      const expected = declared && (effectCategoryNames as readonly string[]).includes(declared) ? declared : "ungrouped"
      expect(section.key).toBe(expected)
    }
  }
  expect(groups.find((group) => group.key === "sections")?.sections).toEqual([])
  expect(groups.find((group) => group.key === "sections")?.label).toBe("区块")
  expect(groups.find((group) => group.key === "templates")?.sections).toEqual([])
  expect(groups.find((group) => group.key === "templates")?.label).toBe("模板")
  expect(groups.find((group) => group.key === "hooks-libs")?.sections.map((section) => section.key)).toEqual(["hook", "lib"])
  expect(groups.find((group) => group.key === "hooks-libs")?.sections.map((section) => section.label)).toEqual(["Hook", "Lib"])

  expect(groups.find((group) => group.key === "topics")).toBeUndefined()

  const listed = new Set(groups.flatMap((group) => group.items.map((item) => item.name)))
  for (const item of components) expect(listed.has(item.name)).toBe(true)
})

test("分组不改写组件 Layer", () => {
  expect(getComponent("text-rotate")).toMatchObject({ layer: "effect", effectCategory: "text" })
  expect(getComponent("pulse-heart")).toMatchObject({ layer: "effect", effectCategory: "micro" })
})
