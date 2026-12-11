// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { computeCropRect, interpolateCropRect, ResponsiveCropPreview } from "./responsive-crop-preview"
import { SOURCE_HEIGHT, SOURCE_WIDTH } from "./responsive-crop-preview-artwork"

let reduced = false
vi.mock("@/hooks/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: () => reduced,
}))

beforeEach(() => {
  reduced = false
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function stubRaf() {
  const frames = new Map<number, FrameRequestCallback>()
  let nextId = 0
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    const id = ++nextId
    frames.set(id, cb)
    return id
  })
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    frames.delete(id)
  })
  return {
    frames,
    step(time: number) {
      const pending = [...frames.values()]
      frames.clear()
      act(() => {
        pending.forEach((cb) => cb(time))
      })
    },
  }
}

function readSvgRect(frame: Element) {
  return {
    x: Number(frame.getAttribute("x")),
    y: Number(frame.getAttribute("y")),
    width: Number(frame.getAttribute("width")),
    height: Number(frame.getAttribute("height")),
  }
}

function readViewBox(svg: Element) {
  const [x, y, width, height] = (svg.getAttribute("viewBox") ?? "").split(/\s+/).map(Number)
  return { x, y, width, height }
}

function readAspectRatio(el: HTMLElement) {
  const parts = el.style.aspectRatio.split("/").map((part) => Number(part.trim()))
  if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1]) && parts[1] > 0) {
    return parts[0] / parts[1]
  }
  return Number(el.style.aspectRatio)
}

function expectInsideSource(rect: { x: number; y: number; width: number; height: number }) {
  expect(rect.x).toBeGreaterThanOrEqual(0)
  expect(rect.y).toBeGreaterThanOrEqual(0)
  expect(rect.x + rect.width).toBeLessThanOrEqual(SOURCE_WIDTH + 0.01)
  expect(rect.y + rect.height).toBeLessThanOrEqual(SOURCE_HEIGHT + 0.01)
}

test("普通动效切换比例时，中间每一帧的原稿取景框、预览 viewBox 与容器比例严格同源且无空白", () => {
  const raf = stubRaf()
  const { container } = render(<ResponsiveCropPreview aspect="9:16" duration={200} />)
  const frame = container.querySelector("[data-crop-frame]")!
  const preview = container.querySelector("[data-crop-preview]")!
  const previewFrame = container.querySelector("[data-crop-preview-frame]") as HTMLElement

  const startRect = computeCropRect(24, 46, "9:16")
  const endRect = computeCropRect(24, 46, "16:9")
  expect(readSvgRect(frame)).toEqual(startRect)
  expect(readViewBox(preview)).toEqual(startRect)

  // 从 9:16 切换到 16:9，启动单条时间轴
  fireEvent.click(screen.getByRole("button", { name: "16:9 横幅" }))
  expect(raf.frames.size).toBe(1)

  // t=0（起始采样帧）-> t=50ms（中间帧 1）-> t=100ms（中间帧 2）
  raf.step(0)
  for (const stamp of [50, 100]) {
    raf.step(stamp)
    const frameRect = readSvgRect(frame)
    const previewRect = readViewBox(preview)
    // 确认处于真实中间帧，未直接跳到终点也未停在起点
    expect(frameRect.width).toBeGreaterThan(startRect.width)
    expect(frameRect.width).toBeLessThan(endRect.width)
    // 关键验收：中间帧原稿取景框与预览 SVG viewBox 坐标逐项一致
    expect(previewRect).toEqual(frameRect)
    // 预览容器宽高比与当前帧裁切矩形完全一致，且宽度用 min(100%, ...) 保证小屏不溢出无空白
    expect(readAspectRatio(previewFrame)).toBeCloseTo(frameRect.width / frameRect.height, 4)
    expect(previewFrame.style.width).toMatch(/^min\(100%, /)
    expectInsideSource(frameRect)
  }

  // t=200ms 到达终帧，停止请求动画帧
  raf.step(200)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(endRect)
  expect(readViewBox(preview)).toEqual(endRect)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(16 / 9, 4)

  // 再切到 1:1 并验证中间帧与终帧同样同步
  fireEvent.click(screen.getByRole("button", { name: "1:1 方图" }))
  raf.step(300)
  raf.step(360)
  const midSquare = readSvgRect(frame)
  expect(readViewBox(preview)).toEqual(midSquare)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(midSquare.width / midSquare.height, 4)
  expectInsideSource(midSquare)

  raf.step(500)
  const squareTarget = computeCropRect(24, 46, "1:1")
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(squareTarget)
  expect(readViewBox(preview)).toEqual(squareTarget)
})

test("调节滑杆与边界焦点时即时同步更新，靠边裁切框严格限制在原图内", () => {
  const raf = stubRaf()
  const { container } = render(<ResponsiveCropPreview aspect="9:16" />)
  const frame = container.querySelector("[data-crop-frame]")!
  const preview = container.querySelector("[data-crop-preview]")!
  const sliderX = screen.getByRole("slider", { name: "横向焦点" })
  const sliderY = screen.getByRole("slider", { name: "纵向焦点" })

  // 滑杆拖动即时更新，不排队动画帧
  fireEvent.change(sliderX, { target: { value: "0" } })
  expect(raf.frames.size).toBe(0)
  const leftCrop = readSvgRect(frame)
  expect(readViewBox(preview)).toEqual(leftCrop)
  expect(leftCrop.x).toBe(0)
  expectInsideSource(leftCrop)

  fireEvent.change(sliderX, { target: { value: "100" } })
  expect(raf.frames.size).toBe(0)
  const rightCrop = readSvgRect(frame)
  expect(readViewBox(preview)).toEqual(rightCrop)
  expect(rightCrop.x).toBeGreaterThan(leftCrop.x)
  expect(rightCrop.x + rightCrop.width).toBeCloseTo(SOURCE_WIDTH, 2)

  // 切到 16:9 完成后校验上下边缘钳制
  fireEvent.click(screen.getByRole("button", { name: "16:9 横幅" }))
  raf.step(0)
  raf.step(220)
  fireEvent.change(sliderY, { target: { value: "0" } })
  expect(readSvgRect(frame).y).toBe(0)
  expect(readViewBox(preview)).toEqual(readSvgRect(frame))

  fireEvent.change(sliderY, { target: { value: "100" } })
  const bottomCrop = readSvgRect(frame)
  expect(readViewBox(preview)).toEqual(bottomCrop)
  expect(bottomCrop.y + bottomCrop.height).toBeCloseTo(SOURCE_HEIGHT, 2)

  // 纯数学函数极限边界校验
  const extreme = computeCropRect(120, -20, "1:1")
  expectInsideSource(extreme)
  expectInsideSource(interpolateCropRect(leftCrop, bottomCrop, 0.5))
})

test("支持触屏拖动即时更新、键盘方向键以及减弱动效时零动画帧直达目标", () => {
  const raf = stubRaf()
  reduced = true
  const { container } = render(<ResponsiveCropPreview aspect="9:16" showGrid={false} />)
  const stage = container.querySelector("[data-source-stage]") as HTMLElement
  const frame = container.querySelector("[data-crop-frame]")!
  const preview = container.querySelector("[data-crop-preview]")!

  expect(container.querySelector("[data-crop-grid]")).toBeNull()

  // 减弱动效下切换画幅直接到位，不注册 requestAnimationFrame
  fireEvent.click(screen.getByRole("button", { name: "1:1 方图" }))
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(computeCropRect(24, 46, "1:1"))
  expect(readViewBox(preview)).toEqual(readSvgRect(frame))

  // 键盘方向键、Home 和 End 直接更新（切回 9:16 观察水平步进，并在 1:1 同样校验）
  fireEvent.click(screen.getByRole("button", { name: "9:16 竖图" }))
  const beforeX = readSvgRect(frame).x
  fireEvent.keyDown(stage, { key: "ArrowRight", shiftKey: true })
  expect(readSvgRect(frame).x).toBeGreaterThan(beforeX)
  expect(readViewBox(preview)).toEqual(readSvgRect(frame))

  fireEvent.keyDown(stage, { key: "Home" })
  expect(readSvgRect(frame).x).toBe(0)
  fireEvent.keyDown(stage, { key: "End" })
  expect(readSvgRect(frame).x + readSvgRect(frame).width).toBeCloseTo(SOURCE_WIDTH, 2)

  // 触屏指针拖动即时更新且不依赖悬停
  vi.spyOn(stage, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    right: 400,
    bottom: 300,
    width: 400,
    height: 300,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  })
  fireEvent.pointerDown(stage, { pointerType: "touch", isPrimary: true, clientX: 80, clientY: 150 })
  expect(screen.getByRole("slider", { name: "横向焦点" })).toHaveValue("20")
  expect(readViewBox(preview)).toEqual(readSvgRect(frame))
  fireEvent.pointerMove(stage, { pointerType: "touch", isPrimary: true, clientX: 320, clientY: 150 })
  expect(screen.getByRole("slider", { name: "横向焦点" })).toHaveValue("80")
  expect(readViewBox(preview)).toEqual(readSvgRect(frame))
  fireEvent.pointerUp(stage, { pointerType: "touch", isPrimary: true })
  expect(raf.frames.size).toBe(0)
})

test("动画中途开启再关闭减弱动效后，取景框和预览保持目标画幅且不回退到旧帧", () => {
  const raf = stubRaf()
  const { container, rerender } = render(<ResponsiveCropPreview aspect="9:16" duration={200} />)
  const frame = container.querySelector("[data-crop-frame]")!
  const preview = container.querySelector("[data-crop-preview]")!
  const previewFrame = container.querySelector("[data-crop-preview-frame]") as HTMLElement

  const startRect = computeCropRect(24, 46, "9:16")
  const wideRect = computeCropRect(24, 46, "16:9")
  const squareRect = computeCropRect(24, 46, "1:1")

  fireEvent.click(screen.getByRole("button", { name: "16:9 横幅" }))
  expect(raf.frames.size).toBe(1)

  raf.step(0)
  raf.step(50)
  const midRect = readSvgRect(frame)
  expect(midRect.width).toBeGreaterThan(startRect.width)
  expect(midRect.width).toBeLessThan(wideRect.width)
  expect(readViewBox(preview)).toEqual(midRect)

  // 50ms 时开启减弱动效，取消旧动画并立即跳到 16:9 目标
  reduced = true
  rerender(<ResponsiveCropPreview aspect="9:16" duration={200} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(wideRect)
  expect(readViewBox(preview)).toEqual(wideRect)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(16 / 9, 4)

  // 关闭减弱动效后，displayCrop 与 displayRef 已同步到目标，继续显示 16:9 且不重播旧帧
  reduced = false
  rerender(<ResponsiveCropPreview aspect="9:16" duration={200} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(wideRect)
  expect(readViewBox(preview)).toEqual(wideRect)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(16 / 9, 4)

  // 后续继续切换画幅时，动画起点仍是 16:9 目标而非旧中间帧
  fireEvent.click(screen.getByRole("button", { name: "1:1 方图" }))
  expect(raf.frames.size).toBe(1)
  raf.step(100)
  expect(readSvgRect(frame)).toEqual(wideRect)
  expect(readViewBox(preview)).toEqual(wideRect)
  raf.step(300)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(squareRect)
  expect(readViewBox(preview)).toEqual(squareRect)
})

test("减弱动效期间改变外部 aspect 或 duration 从 0 恢复后，仍保持新目标画幅", () => {
  const raf = stubRaf()
  reduced = true
  const { container, rerender } = render(<ResponsiveCropPreview aspect="9:16" duration={200} />)
  const frame = container.querySelector("[data-crop-frame]")!
  const preview = container.querySelector("[data-crop-preview]")!
  const previewFrame = container.querySelector("[data-crop-preview-frame]") as HTMLElement

  const portraitRect = computeCropRect(24, 46, "9:16")
  const wideRect = computeCropRect(24, 46, "16:9")
  const squareRect = computeCropRect(24, 46, "1:1")

  // 复现二：减弱动效期间外部 aspect prop 改变，关闭减弱动效后应继续显示新目标
  rerender(<ResponsiveCropPreview aspect="16:9" duration={200} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(wideRect)
  expect(readViewBox(preview)).toEqual(wideRect)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(16 / 9, 4)

  reduced = false
  rerender(<ResponsiveCropPreview aspect="16:9" duration={200} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(wideRect)
  expect(readViewBox(preview)).toEqual(wideRect)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(16 / 9, 4)

  // duration 路径一：动画中途切 duration=0 跳到目标，再恢复 duration=200
  fireEvent.click(screen.getByRole("button", { name: "1:1 方图" }))
  raf.step(0)
  raf.step(50)
  const midRect = readSvgRect(frame)
  expect(midRect.width).toBeLessThan(wideRect.width)
  expect(midRect.width).toBeGreaterThan(squareRect.width)

  rerender(<ResponsiveCropPreview aspect="16:9" duration={0} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(squareRect)
  expect(readViewBox(preview)).toEqual(squareRect)

  rerender(<ResponsiveCropPreview aspect="16:9" duration={200} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(squareRect)
  expect(readViewBox(preview)).toEqual(squareRect)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(1, 4)

  // duration 路径二：duration=0 期间外部 aspect 改变，再恢复 duration=200
  rerender(<ResponsiveCropPreview aspect="9:16" duration={0} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(portraitRect)
  expect(readViewBox(preview)).toEqual(portraitRect)

  rerender(<ResponsiveCropPreview aspect="9:16" duration={200} />)
  expect(raf.frames.size).toBe(0)
  expect(readSvgRect(frame)).toEqual(portraitRect)
  expect(readViewBox(preview)).toEqual(portraitRect)
  expect(readAspectRatio(previewFrame)).toBeCloseTo(9 / 16, 4)
})
