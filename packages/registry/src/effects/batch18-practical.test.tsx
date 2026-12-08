// @vitest-environment jsdom

import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom/vitest"

import { PlanCompareTable } from "../sections/plan-compare-table"

vi.mock("@number-flow/react", () => ({
  default: ({ value }: { value: number }) => <span>{value}</span>,
}))

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false
    },
  }),
})

afterEach(() => {
  cleanup()
})

test("只看差异会藏起完全相同的行", async () => {
  const user = userEvent.setup()
  render(<PlanCompareTable />)
  expect(screen.getByRole("row", { name: /评论/ })).toBeInTheDocument()
  await user.click(screen.getByRole("checkbox", { name: "只看差异" }))
  expect(screen.queryByRole("row", { name: /评论/ })).not.toBeInTheDocument()
  expect(screen.getByRole("row", { name: /席位/ })).toBeInTheDocument()
})
