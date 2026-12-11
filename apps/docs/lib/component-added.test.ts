import { expect, test } from "vitest"

import { visibleComponents } from "@effect-ui/registry/catalog"

import { componentAddedDates } from "./component-added-dates"
import { formatAddedDate, groupComponentsByAddedDate } from "./component-added"

test("每个可见组件都有 YYYY-MM-DD 新增日期", () => {
  const missing = visibleComponents.filter((item) => !/^\d{4}-\d{2}-\d{2}$/.test(componentAddedDates[item.name] ?? ""))
  expect(missing.map((item) => item.name), "运行 pnpm component-added").toEqual([])
})

test("按日期分组时新的在前，同一天保持原顺序", () => {
  const days = groupComponentsByAddedDate(
    [
      { name: "old-b", title: "Old B" },
      { name: "new-a", title: "New A" },
      { name: "old-a", title: "Old A" },
      { name: "missing", title: "Missing" },
    ],
    {
      "old-b": "2026-01-02",
      "old-a": "2026-01-02",
      "new-a": "2026-03-04",
    },
  )

  expect(days.map((day) => day.date)).toEqual(["2026-03-04", "2026-01-02"])
  expect(days[1]?.items.map((item) => item.name)).toEqual(["old-b", "old-a"])
  expect(formatAddedDate("2026-12-11")).toBe("2026年12月11日")
})
