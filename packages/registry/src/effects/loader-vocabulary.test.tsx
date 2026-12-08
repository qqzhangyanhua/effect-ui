// @vitest-environment jsdom

import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { act, cleanup, render } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

import { IntroPreloader } from "./intro-preloader"
import { ParticleHourglass } from "./particle-hourglass"
import { Spinner } from "./spinner"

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

class SilentObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

function styleOf(node: Element | null) {
  return node?.getAttribute("style") ?? ""
}

function markup(node: Element) {
  return node.outerHTML.replace(/ id="[^"]*"/g, "")
}

beforeEach(() => {
  installMatchMedia(false)
  vi.stubGlobal("IntersectionObserver", SilentObserver)
  vi.stubGlobal("ResizeObserver", SilentObserver)
  window.sessionStorage.clear()
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

test("起始值与不传的标记相同", () => {
  const spinner = render(<Spinner />)
  const spinnerSame = render(<Spinner size={28} duration={1000} />)
  expect(markup(spinnerSame.container)).toBe(markup(spinner.container))

      
      
      
  const intro = render(<IntroPreloader />)
  const introSame = render(<IntroPreloader interval={32} duration={700} delay={70} count={5} />)
  expect(markup(introSame.container)).toBe(markup(intro.container))

  const sand = render(<ParticleHourglass />)
  const sandSame = render(
    <ParticleHourglass count={80} colors={["#e7d7b1", "#f6d48a"]} speed={1} size={224} gap={8} />,
  )
  expect(markup(sandSame.container)).toBe(markup(sand.container))
})

test("新 prop 写进 class 或 style", () => {
  const spinner = render(<Spinner duration={400} color="#112233" size={40} />)
  const spinnerNode = spinner.container.querySelector("[data-slot='spinner']")
  expect(spinnerNode).not.toHaveClass("border-t-primary")
  expect(spinnerNode).toHaveClass("motion-reduce:animate-pulse")
  expect(styleOf(spinnerNode)).toContain("400ms")
  expect(styleOf(spinnerNode)).toContain("40px")
  expect(styleOf(spinnerNode)).toContain("rgb(17, 34, 51)")

                
                      
                  
  const intro = render(<IntroPreloader duration={400} delay={20} count={3} color="#112233" />)
  const panels = intro.container.querySelectorAll(".h-full.flex-1")
  expect(panels).toHaveLength(3)
  expect(panels[0]).not.toHaveClass("bg-zinc-950")
  expect(styleOf(panels[0] ?? null)).toContain("transform 400ms 0ms ease")
  expect(styleOf(panels[1] ?? null)).toContain("transform 400ms 20ms ease")
  expect(styleOf(panels[0] ?? null)).toContain("rgb(17, 34, 51)")

  const sand = render(<ParticleHourglass size={180} count={24} speed={1.6} gap={4} colors={["#111111", "#222222"]} />)
  const frame = sand.container.querySelector("[data-slot='particle-hourglass']")
  expect(frame).not.toHaveClass("w-56")
  expect(styleOf(frame)).toContain("180px")
  expect(sand.container.querySelector("canvas")).toBeInTheDocument()
})

test("计数间隔会改变开场进度", () => {
  vi.useFakeTimers()
  const slow = render(<IntroPreloader interval={200} />)
  act(() => {
    vi.advanceTimersByTime(200)
  })
  expect(slow.container.textContent).toContain("004")
  cleanup()
  window.sessionStorage.clear()
  const step = render(<IntroPreloader interval={32} />)
  act(() => {
    vi.advanceTimersByTime(200)
  })
  expect(step.container.textContent).toContain("024")
})

test("减弱动效时停掉连续和入场动画", () => {
  installMatchMedia(true)

  const intro = render(<IntroPreloader duration={400} count={3} />)
  expect(intro.getByRole("button", { name: "再播一次" })).toBeInTheDocument()
  expect(intro.container.querySelectorAll(".h-full.flex-1")).toHaveLength(0)

  const sand = render(<ParticleHourglass progress={0.5} size={180} />)
  const frame = sand.container.querySelector("[data-slot='particle-hourglass']")
  expect(sand.container.querySelector("canvas")).not.toBeInTheDocument()
  expect(frame).not.toHaveClass("w-56")
  expect(styleOf(frame)).toContain("180px")
  expect(sand.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50")
  expect(sand.container.textContent).toContain("进度 50%")
})
