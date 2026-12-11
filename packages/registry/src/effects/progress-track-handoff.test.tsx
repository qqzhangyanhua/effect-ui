// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { ProgressTrackHandoffDemo } from "../examples/effect-demos-101"
import { ProgressTrackHandoff } from "./progress-track-handoff"

let reduced = false
vi.mock("@/hooks/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: () => reduced,
}))

beforeEach(() => {
  reduced = false
})

afterEach(cleanup)

test("准备中省略原生 progress 的 value，不输出冗余说明，且与已知零值明确可区分", () => {
  const { container, rerender } = render(<ProgressTrackHandoff status="preparing" />)
  const progress = screen.getByRole("progressbar") as HTMLProgressElement
  const track = container.querySelector("[data-track]")!

  expect(progress.tagName).toBe("PROGRESS")
  expect(progress.hasAttribute("value")).toBe(false)
  expect(screen.getByRole("status")).toHaveTextContent("正在准备")
  expect(container.querySelector("[data-progress-readout]")).toBeNull()
  expect(container.querySelector("[data-phase-badge]")).toBeNull()
  expect(container.querySelector("[data-preparing-sweep]")).toBeInTheDocument()

  // 切到已知零值：同一轨道、带 value="0"、读数清晰为 0%
  rerender(<ProgressTrackHandoff status="progress" value={0} max={100} />)
  expect(container.querySelector("[data-track]")).toBe(track)
  expect(progress.hasAttribute("value")).toBe(true)
  expect(progress.getAttribute("value")).toBe("0")
  expect(screen.getByRole("status")).toHaveTextContent("已生成 0 / 100 页")
  expect(container.querySelector("[data-progress-readout]")).toHaveTextContent("0%")
  expect(container.querySelector("[data-preparing-sweep]")).toBeNull()
})

test("从准备中收到首个有效值直接落位真实比例，后续更新过渡，完成态仅由调用方驱动", () => {
  const { container, rerender } = render(<ProgressTrackHandoff status="preparing" duration={240} />)
  const section = container.querySelector("[data-slot='progress-track-handoff']")!
  const track = container.querySelector("[data-track]")!

  // 从准备中直接拿到首个有效值 40/100：0ms 直接落位到 40%
  rerender(<ProgressTrackHandoff status="progress" value={40} max={100} duration={240} />)
  const fill = container.querySelector("[data-progress-fill]") as HTMLElement
  expect(container.querySelector("[data-track]")).toBe(track)
  expect(section).toHaveAttribute("data-handoff", "direct")
  expect(fill).toHaveStyle({ width: "40%", transitionDuration: "0ms" })
  expect(screen.getByRole("status")).toHaveTextContent("已生成 40 / 100 页")

  // 同一进度阶段内继续增长：启用平滑过渡
  rerender(<ProgressTrackHandoff status="progress" value={80} max={100} duration={240} />)
  expect(section).toHaveAttribute("data-handoff", "steady")
  expect(fill).toHaveStyle({ width: "80%", transitionDuration: "240ms" })

  // 数值达到 100 但调用方仍传 progress 时，组件不擅自进入完成状态
  rerender(<ProgressTrackHandoff status="progress" value={100} max={100} duration={240} />)
  expect(section).toHaveAttribute("data-state", "progress")
  expect(screen.getByRole("status")).toHaveTextContent("已生成 100 / 100 页")
  expect(screen.getByRole("status")).not.toHaveTextContent("报告已生成")

  // 调用方显式传入 complete 后才进入完成状态
  rerender(<ProgressTrackHandoff status="complete" value={100} max={100} duration={240} />)
  expect(section).toHaveAttribute("data-state", "complete")
  expect(screen.getByRole("status")).toHaveTextContent("报告已生成")
  expect(container.querySelector("[data-progress-readout]")).toHaveTextContent("100%")
})

test("减弱动效时保留静态准备提示和真实读数", () => {
  reduced = true
  const { container, rerender } = render(<ProgressTrackHandoff status="preparing" />)
  expect(container.querySelector("[data-preparing-static]")).toBeInTheDocument()
  expect(container.querySelector("[data-preparing-sweep]")).toBeNull()
  expect(screen.getByRole("status")).toHaveTextContent("正在准备")

  rerender(<ProgressTrackHandoff status="progress" value={40} max={100} duration={240} />)
  rerender(<ProgressTrackHandoff status="progress" value={75} max={100} duration={240} />)
  expect(container.querySelector("[data-progress-fill]")).toHaveStyle({
    width: "75%",
    transitionDuration: "0ms",
  })
  expect(screen.getByRole("status")).toHaveTextContent("已生成 75 / 100 页")
})

test("演示界面可手动切换准备中、已知零值、进行中与完成状态", () => {
  render(<ProgressTrackHandoffDemo />)
  const progress = screen.getByRole("progressbar")
  expect(progress.hasAttribute("value")).toBe(false)

  fireEvent.click(screen.getByRole("button", { name: "已知 0 / 100" }))
  expect(progress).toHaveAttribute("value", "0")
  expect(screen.getByRole("status")).toHaveTextContent("已生成 0 / 100 页")

  fireEvent.click(screen.getByRole("button", { name: "40 / 100 页" }))
  expect(progress).toHaveAttribute("value", "40")

  fireEvent.click(screen.getByRole("button", { name: "报告已生成" }))
  expect(screen.getByRole("status")).toHaveTextContent("报告已生成")
})
