import { expect, test } from "vitest"

import { parseAddedDates } from "./component-added-dates"

test("重命名沿用原文件的新增日期，复制和再次新增用各自第一次出现的日期", () => {
  const dates = parseAddedDates(`2026-01-02T10:00:00+08:00
A	packages/registry/src/effects/a.tsx

2026-03-04T10:00:00+08:00
R100	packages/registry/src/effects/a.tsx	packages/registry/src/ui/a.tsx
C100	packages/registry/src/ui/a.tsx	packages/registry/src/ui/b.tsx
A	packages/registry/src/effects/c.tsx

2026-05-06T10:00:00+08:00
A	packages/registry/src/effects/c.tsx
`)

  expect(dates.get("packages/registry/src/ui/a.tsx")).toBe("2026-01-02")
  expect(dates.get("packages/registry/src/ui/b.tsx")).toBe("2026-03-04")
  expect(dates.get("packages/registry/src/effects/c.tsx")).toBe("2026-03-04")
})
