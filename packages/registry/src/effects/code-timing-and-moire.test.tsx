// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { EasingTrackCompare } from "./easing-track-compare"
import { MoireScreenPrint } from "./moire-screen-print"

let reduced = false
let active = true
vi.mock("@/hooks/use-prefers-reduced-motion", () => ({ usePrefersReducedMotion: () => reduced }))
vi.mock("@/hooks/use-animation-active", () => ({ useAnimationActive: () => active }))

beforeEach(() => {
  reduced = false
  active = true
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("减弱动效时缓动轨道仍可比较同一时刻", () => {
  reduced = true
  const { container } = render(<EasingTrackCompare />)
  expect(screen.queryByRole("button", { name: "播放" })).toBeNull()
  fireEvent.change(screen.getByRole("slider", { name: "时间进度" }), { target: { value: "50" } })
  expect(screen.getByRole("slider", { name: "时间进度" })).toHaveValue("50")
  const positions = [...container.querySelectorAll<HTMLElement>("[data-easing-marker]")].map((node) =>
    Number.parseFloat(node.style.left))
  expect(positions[0]).toBeCloseTo(31.54, 1)
  expect(positions[1]).toBe(50)
  expect(positions[2]).toBeCloseTo(68.46, 1)
})

test("三条轨道随统一时钟播放，离屏和手动暂停均保留原进度", () => {
  const timers = new Map<number, FrameRequestCallback>()
  let nextFrame = 0
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    timers.set(++nextFrame, callback)
    return nextFrame
  })
  vi.stubGlobal("cancelAnimationFrame", (frame: number) => timers.delete(frame))
  const tick = (time: number) => {
    const pending = [...timers.values()]
    timers.clear()
    act(() => pending.forEach((callback) => callback(time)))
  }
  const { rerender } = render(<EasingTrackCompare duration={1000} />)
  const slider = screen.getByRole("slider")
  fireEvent.click(screen.getByRole("button", { name: "播放" }))
  tick(0)
  tick(250)
  expect(slider).toHaveValue("25")
  active = false
  rerender(<EasingTrackCompare duration={1000} />)
  expect(timers.size).toBe(0)
  active = true
  rerender(<EasingTrackCompare duration={1000} />)
  tick(3000)
  tick(3250)
  expect(slider).toHaveValue("50")
  fireEvent.click(screen.getByRole("button", { name: "暂停" }))
  expect(timers.size).toBe(0)
  expect(slider).toHaveValue("50")
  fireEvent.click(screen.getByRole("button", { name: "继续" }))
  tick(4000)
  tick(4500)
  expect(slider).toHaveValue("100")
  fireEvent.click(screen.getByRole("button", { name: "重播" }))
  expect(slider).toHaveValue("0")
})

test("旋转只改变上层网版，关闭叠印时可对照固定的单层", () => {
  reduced = true
  const { container } = render(<MoireScreenPrint />)
  const top = container.querySelector("[data-moire-overlay]")
  expect(top).toHaveStyle({ transform: "rotate(6deg)", transitionDuration: "0ms" })
  fireEvent.change(screen.getByRole("slider", { name: "网版角度" }), { target: { value: "12" } })
  expect(screen.getByRole("slider", { name: "网版角度" })).toHaveAttribute("aria-valuetext", "12 度")
  expect(top).toHaveStyle({ transform: "rotate(12deg)" })
  fireEvent.click(screen.getByRole("button", { name: "叠加第二层" }))
  expect(top).toHaveStyle({ opacity: "0" })
  expect(screen.getByRole("slider")).toBeDisabled()
  expect(screen.getByRole("img", { name: "单层平行线栅" })).toBeInTheDocument()
  fireEvent.click(screen.getByRole("button", { name: "叠加第二层" }))
  expect(screen.getByRole("slider")).toHaveValue("12")
})
