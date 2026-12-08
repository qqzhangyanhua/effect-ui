// @vitest-environment jsdom

import { afterEach, expect, test } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom/vitest"

import { GanttTimeline } from "../sections/gantt-timeline"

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

test("甘特图可以切换周视图", async () => {
  const user = userEvent.setup()
  render(<GanttTimeline />)
  expect(screen.getAllByText("北窗").length).toBeGreaterThan(0)
  await user.click(screen.getByRole("button", { name: "周" }))
  expect(screen.getByRole("button", { name: "周" })).toHaveAttribute("aria-pressed", "true")
})
