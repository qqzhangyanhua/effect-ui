// @vitest-environment jsdom

import { afterEach, beforeAll, expect, test } from "vitest"
import { cleanup, fireEvent, render, within } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

import { LatticeLoader } from "./lattice-loader"
import { PulseHeart } from "./pulse-heart"

function installMatchMedia(reduce = false) {
  window.matchMedia = (query: string) =>
    ({
      matches: reduce && query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
      addListener: () => {},
      removeListener: () => {},
    }) as unknown as MediaQueryList
}

function markup(node: Element) {
  return node.outerHTML
    .replace(/ id="[^"]*"/g, "")
    .replace(/ aria-controls="[^"]*"/g, "")
    .replace(/ for="[^"]*"/g, "")
    .replace(/ name="[^"]*"/g, "")
}

beforeAll(() => {
  Element.prototype.setPointerCapture = () => {}
  Element.prototype.releasePointerCapture = () => {}
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub
})

afterEach(() => {
  cleanup()
})

test("canonical props match the previous render", () => {
  installMatchMedia(false)
  const pairs = [
    [render(<PulseHeart />), render(<PulseHeart duration={350} scale={1} />)],
    [render(<LatticeLoader />), render(<LatticeLoader size={6} gap={6} />)],
  ] as const
  for (const [omit, start] of pairs) {
    expect(markup(start.container)).toBe(markup(omit.container))
  }
})

test("new props change the painted result", () => {
  installMatchMedia(false)

  const lattice = render(<LatticeLoader rows={1} cols={1} size={10} gap={12} />)
  const grid = within(lattice.container).getByRole("status")
  expect(grid.className).not.toContain("gap-1.5")
  expect(grid).toHaveStyle({ gap: "12px" })
  const dot = grid.querySelector("span")
  expect(dot).not.toHaveClass("size-1.5")
  expect(dot).toHaveStyle({ width: "10px", height: "10px" })

  const heart = render(<PulseHeart duration={200} scale={1.6} />)
  fireEvent.click(within(heart.container).getByRole("button"))
})

test("reduced motion keeps the fallback", () => {
  installMatchMedia(true)
  const lattice = render(<LatticeLoader size={10} />)
  const status = within(lattice.container).getByRole("status")
  expect(status).toHaveAttribute("data-reduced", "true")
  expect(status.querySelector("span")).not.toHaveClass("animate-pulse")
  expect(status.querySelector("span")?.getAttribute("style") ?? "").not.toContain("animation")
})

