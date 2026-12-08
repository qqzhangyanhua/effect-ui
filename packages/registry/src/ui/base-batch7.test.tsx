// @vitest-environment jsdom

import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom/vitest"

import { HeroScrollZoom } from "../sections/hero-scroll-zoom"
import { SectionHorizontalScroll } from "../sections/section-horizontal-scroll"
import { ShuffleGridHero } from "../effects/shuffle-grid-hero"
import { ResourceSearchHero } from "../effects/resource-search-hero"

beforeEach(() => {
  window.localStorage.clear()
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false
    },
  }))
  document.elementFromPoint = () => null
  HTMLElement.prototype.hasPointerCapture = () => false
  HTMLElement.prototype.setPointerCapture = () => {}
  HTMLElement.prototype.releasePointerCapture = () => {}
  HTMLElement.prototype.scrollIntoView = () => {}
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    },
  )
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  vi.unstubAllGlobals()
})


test("hero scroll zoom shows the default title", () => {
  render(<HeroScrollZoom />)
  expect(screen.getByText("全屏画面收成圆角窗口")).toBeInTheDocument()
})

test("horizontal scroll shows the three chapters", () => {
  render(<SectionHorizontalScroll />)
  expect(screen.getByRole("heading", { name: "起势" })).toBeInTheDocument()
  expect(screen.getByText("先把画面撑满一屏。")).toBeInTheDocument()
  expect(screen.getByRole("heading", { name: "收束" })).toBeInTheDocument()
})

test("shuffle grid hero shows the title and first tile", () => {
  render(<ShuffleGridHero />)
  expect(screen.getByRole("heading", { name: "版面自己换位" })).toBeInTheDocument()
  expect(screen.getByText("01")).toBeInTheDocument()
  expect(screen.getByText("08")).toBeInTheDocument()
})

test("resource search hero filters cards by the query", async () => {
  const user = userEvent.setup()
  render(<ResourceSearchHero />)
  expect(screen.getByRole("heading", { name: "找一个主题" })).toBeInTheDocument()
  expect(screen.getByRole("heading", { name: "信号墙" })).toBeInTheDocument()
  await user.type(screen.getByRole("textbox", { name: "搜索主题" }), "透镜")
  expect(screen.getByRole("heading", { name: "方形透镜" })).toBeInTheDocument()
  expect(screen.queryByRole("heading", { name: "信号墙" })).not.toBeInTheDocument()
})
