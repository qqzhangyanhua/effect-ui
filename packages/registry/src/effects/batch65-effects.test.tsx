// @vitest-environment jsdom

import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

import { getComponent } from "../catalog"
import { IridescentEdgeCard } from "./iridescent-edge-card"
import { ScratchLineField } from "./scratch-line-field"
import { ScrubFogClear } from "./scrub-fog-clear"

function installMedia(options: { reduced?: boolean; coarse?: boolean } = {}) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches:
      (options.reduced === true && query.includes("prefers-reduced-motion")) ||
      (options.coarse === true && query.includes("pointer: coarse")),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false
    },
    onchange: null,
  }))
}

function start(name: string, prop: string) {
  const entry = getComponent(name)
  const found = entry?.props.find((item) => item.name === prop)
  if (!found?.control || !("value" in found.control)) throw new Error(`${name}.${prop}`)
  return found.control.value
}

function box(width: number, height: number): DOMRect {
  return {
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: width,
    bottom: height,
    width,
    height,
    toJSON() {
      return {}
    },
  } as DOMRect
}

beforeEach(() => {
  installMedia()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("三个控件的起始值等于组件默认", () => {
  expect(start("scratch-line-field", "threshold")).toBe(0.45)
  expect(start("scratch-line-field", "brush")).toBe(28)
  expect(start("scratch-line-field", "pace")).toBe(1)
  expect(start("scrub-fog-clear", "blur")).toBe(12)
  expect(start("scrub-fog-clear", "threshold")).toBe(0.4)
  expect(start("scrub-fog-clear", "brush")).toBe(36)
  expect(start("iridescent-edge-card", "intensity")).toBe(0.75)
  expect(start("iridescent-edge-card", "pace")).toBe(1)
  expect(start("iridescent-edge-card", "thickness")).toBe(3)
})

test("刮开超过阈值只揭开一次，没超过则保持覆盖", () => {
  installMedia()
  const onReveal = vi.fn()
  const view = render(<ScratchLineField threshold={0.2} brush={64} onReveal={onReveal} />)
  const root = view.container.querySelector("[data-slot='scratch-line-field']")
  expect(root).toHaveAttribute("data-layer", "foil")
  expect(root?.querySelector("[data-fog]")).toBeNull()
  expect(root).toHaveAttribute("data-state", "covered")
  fireEvent.pointerDown(root as Element, { button: 0, pointerId: 1, clientX: 160, clientY: 90 })
  fireEvent.pointerUp(root as Element, { pointerId: 1, clientX: 160, clientY: 90 })
  expect(onReveal).toHaveBeenCalledTimes(1)
  expect(root).toHaveAttribute("data-state", "revealed")
  fireEvent.pointerDown(root as Element, { button: 0, pointerId: 2, clientX: 40, clientY: 40 })
  fireEvent.keyDown(root as Element, { key: "Enter" })
  expect(onReveal).toHaveBeenCalledTimes(1)
  cleanup()
  installMedia()
  const quiet = vi.fn()
  const held = render(<ScratchLineField threshold={0.9} brush={16} onReveal={quiet} />)
  const covered = held.container.querySelector("[data-slot='scratch-line-field']")
  fireEvent.pointerDown(covered as Element, { button: 0, pointerId: 3, clientX: 20, clientY: 20 })
  fireEvent.pointerUp(covered as Element, { pointerId: 3, clientX: 24, clientY: 20 })
  expect(quiet).not.toHaveBeenCalled()
  expect(covered).toHaveAttribute("data-state", "scratching")
  expect(Number(covered?.getAttribute("data-progress"))).toBeLessThan(0.9)
})

test("减弱动效时刮开改为 Reveal，且只触发一次", () => {
  installMedia({ reduced: true })
  const onReveal = vi.fn()
  render(<ScratchLineField onReveal={onReveal} pace={1.2} />)
  const root = document.querySelector("[data-slot='scratch-line-field']")
  expect(root).toHaveAttribute("data-motion", "off")
  expect(root).toHaveAttribute("data-pace", "1.2")
  expect(root?.querySelector("[data-foil]")).toBeNull()
  const reveal = screen.getByRole("button", { name: "Reveal" })
  fireEvent.click(reveal)
  expect(onReveal).toHaveBeenCalledTimes(1)
  expect(root).toHaveAttribute("data-state", "revealed")
  expect(screen.queryByRole("button", { name: "Reveal" })).not.toBeInTheDocument()
})

test("清雾超过阈值只清除一次，并且不是刮开箔", () => {
  installMedia()
  const onClear = vi.fn()
  const view = render(<ScrubFogClear threshold={0.2} brush={64} blur={10} onClear={onClear} />)
  const root = view.container.querySelector("[data-slot='scrub-fog-clear']")
  expect(root).toHaveAttribute("data-layer", "fog")
  expect(root).toHaveAttribute("data-fog", "on")
  expect(root).toHaveAttribute("data-blur", "10")
  expect(root?.querySelector("[data-foil]")).toBeNull()
  expect(screen.getByText("Scrub to begin")).toBeInTheDocument()
  fireEvent.pointerDown(root as Element, { button: 0, pointerId: 7, clientX: 160, clientY: 90 })
  fireEvent.pointerUp(root as Element, { pointerId: 7, clientX: 160, clientY: 90 })
  expect(onClear).toHaveBeenCalledTimes(1)
  expect(root).toHaveAttribute("data-state", "clear")
  expect(root).toHaveAttribute("data-fog", "off")
  fireEvent.keyDown(root as Element, { key: "Enter" })
  fireEvent.pointerDown(root as Element, { button: 0, pointerId: 8, clientX: 30, clientY: 30 })
  expect(onClear).toHaveBeenCalledTimes(1)
  cleanup()
  installMedia()
  const quiet = vi.fn()
  const held = render(<ScrubFogClear threshold={0.9} brush={16} onClear={quiet} />)
  const fogged = held.container.querySelector("[data-slot='scrub-fog-clear']")
  fireEvent.pointerDown(fogged as Element, { button: 0, pointerId: 9, clientX: 12, clientY: 12 })
  fireEvent.pointerUp(fogged as Element, { pointerId: 9, clientX: 16, clientY: 12 })
  expect(quiet).not.toHaveBeenCalled()
  expect(fogged).toHaveAttribute("data-state", "scrubbing")
  expect(fogged).toHaveAttribute("data-fog", "on")
})

test("减弱动效时没有雾，Clear 只触发一次", () => {
  installMedia({ reduced: true })
  const onClear = vi.fn()
  render(<ScrubFogClear onClear={onClear} blur={18} />)
  const root = document.querySelector("[data-slot='scrub-fog-clear']")
  expect(root).toHaveAttribute("data-motion", "off")
  expect(root).toHaveAttribute("data-fog", "off")
  expect(root).toHaveAttribute("data-blur", "18")
  expect(root?.querySelector("[data-fog]")).toBeNull()
  expect(screen.queryByText("Scrub to begin")).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole("button", { name: "Clear" }))
  expect(onClear).toHaveBeenCalledTimes(1)
  expect(root).toHaveAttribute("data-state", "clear")
  expect(screen.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument()
  fireEvent.keyDown(root as Element, { key: " " })
  expect(onClear).toHaveBeenCalledTimes(1)
})

test("虹彩边跟随指针，离开后停住且不抛错", () => {
  installMedia()
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(box(240, 160))
  render(<IridescentEdgeCard />)
  const card = screen.getByRole("group", { name: "虹彩边卡片" })
  expect(card).toHaveAttribute("data-intensity", "0.75")
  expect(card).toHaveAttribute("data-thickness", "3")
  expect(card).toHaveAttribute("data-edge", "live")
  expect(card).toHaveAttribute("data-content", "still")
  expect(card.querySelector("[data-edge-ring]")).toBeTruthy()
  fireEvent.pointerMove(card, { pointerType: "mouse", clientX: 220, clientY: 30 })
  expect(card).toHaveAttribute("data-state", "tracking")
  const angle = card.getAttribute("data-angle")
  fireEvent.pointerLeave(card)
  expect(card).toHaveAttribute("data-state", "resting")
  expect(card).toHaveAttribute("data-angle", angle)
  fireEvent.pointerLeave(card)
  expect(card).toHaveAttribute("data-state", "resting")
})

test("减弱动效和粗指针下虹彩边不跟随，聚焦仍有反馈", () => {
  installMedia({ reduced: true })
  render(<IridescentEdgeCard intensity={0.4} thickness={5} pace={1.2} />)
  const card = screen.getByRole("group", { name: "虹彩边卡片" })
  expect(card).toHaveAttribute("data-motion", "off")
  expect(card).toHaveAttribute("data-edge", "static")
  expect(card).toHaveAttribute("data-thickness", "5")
  fireEvent.pointerMove(card, { pointerType: "mouse", clientX: 10, clientY: 10 })
  fireEvent.pointerLeave(card)
  expect(card).toHaveAttribute("data-state", "idle")
  fireEvent.focus(card)
  expect(card).toHaveAttribute("data-state", "focus")
  expect(card.className).toContain("focus-visible:ring-2")
  expect(card.querySelector("[data-edge-ring]")?.className).not.toContain("animate-spin")
  cleanup()
  installMedia({ coarse: true })
  render(<IridescentEdgeCard />)
  const coarse = screen.getByRole("group", { name: "虹彩边卡片" })
  expect(coarse).toHaveAttribute("data-edge", "static")
  expect(() => {
    fireEvent.pointerMove(coarse, { pointerType: "touch", clientX: 4, clientY: 4 })
    fireEvent.pointerLeave(coarse)
    fireEvent.pointerCancel(coarse)
  }).not.toThrow()
  expect(coarse).toHaveAttribute("data-state", "idle")
})
