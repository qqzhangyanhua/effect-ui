// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { TwoInkRegistration } from "./two-ink-registration"

let reduced = false
vi.mock("@/hooks/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: () => reduced,
}))

beforeEach(() => {
  reduced = false
})

afterEach(cleanup)

test("默认偏移时色块版与套准标记错位，点击归零后两组标记完全重合", () => {
  const { container } = render(<TwoInkRegistration />)
  const root = container.querySelector("[data-slot='two-ink-registration']")!
  const colorPlate = container.querySelector("[data-plate='color']") as SVGGElement
  const keyMarks = container.querySelector("[data-registration-marks='key']")!
  const colorMarks = container.querySelector("[data-registration-marks='color']")!

  expect(root).toHaveAttribute("data-registered", "false")
  expect(colorPlate).toHaveStyle({ transform: "translate(6px, -4px)" })
  expect(keyMarks.querySelectorAll("circle")).toHaveLength(8)
  expect(colorMarks.querySelectorAll("circle")).toHaveLength(8)

  const resetButton = screen.getByRole("button", { name: "归零对准" })
  expect(resetButton).toBeEnabled()
  fireEvent.click(resetButton)

  expect(root).toHaveAttribute("data-registered", "true")
  expect(root).toHaveAttribute("data-offset-x", "0")
  expect(root).toHaveAttribute("data-offset-y", "0")
  expect(colorPlate).toHaveStyle({ transform: "translate(0px, 0px)" })
  expect(screen.getByRole("status")).toHaveTextContent("已对准")
  expect(resetButton).toBeDisabled()
})

test("支持单版显隐切换和横纵偏移滑杆调节", () => {
  const { container } = render(<TwoInkRegistration />)
  const keyPlate = container.querySelector("[data-plate='key']") as SVGGElement
  const colorPlate = container.querySelector("[data-plate='color']") as SVGGElement

  fireEvent.click(screen.getByRole("button", { name: "轮廓版" }))
  expect(keyPlate).toHaveAttribute("data-visible", "false")
  expect(keyPlate).toHaveStyle({ opacity: "0" })
  expect(colorPlate).toHaveAttribute("data-visible", "true")

  fireEvent.click(screen.getByRole("button", { name: "色块版" }))
  expect(colorPlate).toHaveAttribute("data-visible", "false")
  expect(colorPlate).toHaveStyle({ opacity: "0" })

  fireEvent.click(screen.getByRole("button", { name: "轮廓版" }))
  fireEvent.click(screen.getByRole("button", { name: "色块版" }))
  expect(keyPlate).toHaveAttribute("data-visible", "true")
  expect(colorPlate).toHaveAttribute("data-visible", "true")

  fireEvent.change(screen.getByRole("slider", { name: "横向偏移" }), { target: { value: "-8" } })
  fireEvent.change(screen.getByRole("slider", { name: "纵向偏移" }), { target: { value: "10" } })
  expect(colorPlate).toHaveStyle({ transform: "translate(-8px, 10px)" })
  expect(screen.getByRole("status")).toHaveTextContent("偏移 X -8 px · Y +10 px")
})

test("支持键盘方向键微调、触屏拖拽和减弱动效即时更新", () => {
  reduced = true
  const { container } = render(<TwoInkRegistration defaultOffsetX={2} defaultOffsetY={-2} />)
  const stage = container.querySelector("[data-registration-stage]") as unknown as SVGSVGElement
  const colorPlate = container.querySelector("[data-plate='color']") as SVGGElement

  expect(colorPlate).toHaveStyle({ transitionDuration: "0ms" })

  // 键盘微调与按 0 归零
  fireEvent.keyDown(stage, { key: "ArrowRight" })
  fireEvent.keyDown(stage, { key: "ArrowDown", shiftKey: true })
  expect(colorPlate).toHaveStyle({ transform: "translate(3px, 2px)" })

  fireEvent.keyDown(stage, { key: "0" })
  expect(colorPlate).toHaveStyle({ transform: "translate(0px, 0px)" })

  // 触屏拖拽偏移
  vi.spyOn(stage, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    right: 360,
    bottom: 280,
    width: 360,
    height: 280,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  })
  fireEvent.pointerDown(stage, { pointerType: "touch", isPrimary: true, clientX: 100, clientY: 100 })
  fireEvent.pointerMove(stage, { pointerType: "touch", isPrimary: true, clientX: 108, clientY: 94 })
  fireEvent.pointerUp(stage, { pointerType: "touch", isPrimary: true })
  expect(colorPlate).toHaveStyle({ transform: "translate(8px, -6px)" })
})
