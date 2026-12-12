// @vitest-environment jsdom

import * as React from "react"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { RippleButton } from "./ripple-button"

function stubMatchMedia(reduced = false) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: reduced && query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
}

function mockButtonRect(button: HTMLElement) {
  vi.spyOn(button, "getBoundingClientRect").mockReturnValue({
    left: 40,
    top: 20,
    right: 200,
    bottom: 60,
    width: 160,
    height: 40,
    x: 40,
    y: 20,
    toJSON: () => ({}),
  })
}

beforeEach(() => {
  stubMatchMedia(false)
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("指针点击从局部按压点扩散并在结束后清理，波纹层在按钮内裁切", () => {
  vi.useFakeTimers()
  const onClick = vi.fn()
  const { container } = render(
    <RippleButton duration={400} onClick={onClick}>
      发送消息
    </RippleButton>,
  )
  const button = screen.getByRole("button", { name: "发送消息" })
  mockButtonRect(button)

  expect(button.className).toContain("overflow-hidden")
  const layer = container.querySelector("[data-ripple-layer]") as HTMLElement
  expect(layer.className).toContain("overflow-hidden")

  fireEvent.click(button, { clientX: 60, clientY: 32, detail: 1 })
  expect(onClick).toHaveBeenCalledTimes(1)

  const ripples = container.querySelectorAll("[data-ripple]")
  expect(ripples).toHaveLength(1)
  const wave = ripples[0] as HTMLElement
  expect(wave).toHaveAttribute("data-origin", "pointer")
  expect(wave.style.left).toBe("20px")
  expect(wave.style.top).toBe("12px")

  act(() => {
    vi.advanceTimersByTime(500)
  })
  expect(container.querySelectorAll("[data-ripple]")).toHaveLength(0)
})

test("程序化与键盘点击从中心扩散，保留原生表单提交能力", () => {
  vi.useFakeTimers()
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
  const { container } = render(
    <form onSubmit={onSubmit}>
      <RippleButton type="submit" duration={360}>
        提交表单
      </RippleButton>
    </form>,
  )
  const button = screen.getByRole("button", { name: "提交表单" })
  mockButtonRect(button)

  // 原生程序化 click（detail === 0）从中心扩散并触发表单提交
  act(() => {
    button.click()
  })
  expect(onSubmit).toHaveBeenCalledTimes(1)

  const wave = container.querySelector("[data-ripple]") as HTMLElement
  expect(wave).toBeInTheDocument()
  expect(wave).toHaveAttribute("data-origin", "center")
  expect(wave.style.left).toBe("50%")
  expect(wave.style.top).toBe("50%")

  act(() => {
    vi.advanceTimersByTime(450)
  })
  expect(container.querySelectorAll("[data-ripple]")).toHaveLength(0)
})

test("连续点击可并存多道波纹、受并发上限保护并全部清理", () => {
  vi.useFakeTimers()
  const { container } = render(<RippleButton duration={500}>快速连点</RippleButton>)
  const button = screen.getByRole("button", { name: "快速连点" })
  mockButtonRect(button)

  for (let index = 0; index < 10; index += 1) {
    fireEvent.click(button, { clientX: 50 + index * 10, clientY: 40, detail: 1 })
  }
  const waves = container.querySelectorAll("[data-ripple]")
  expect(waves.length).toBeGreaterThan(1)
  expect(waves.length).toBeLessThanOrEqual(8)

  act(() => {
    vi.advanceTimersByTime(600)
  })
  expect(container.querySelectorAll("[data-ripple]")).toHaveLength(0)
})

test("禁用与减弱动效下不生成波纹，减弱动效仍保留原生 click 与主题变量", () => {
  const onClick = vi.fn()
  const { container } = render(
    <RippleButton disabled onClick={onClick}>
      不可用
    </RippleButton>,
  )
  const disabledButton = screen.getByRole("button", { name: "不可用" })
  fireEvent.click(disabledButton, { clientX: 60, clientY: 30, detail: 1 })
  expect(onClick).not.toHaveBeenCalled()
  expect(container.querySelectorAll("[data-ripple]")).toHaveLength(0)

  cleanup()
  stubMatchMedia(true)

  const reducedClick = vi.fn()
  const reducedView = render(
    <RippleButton onClick={reducedClick} color="#38bdf8">
      减弱动效
    </RippleButton>,
  )
  const button = screen.getByRole("button", { name: "减弱动效" })
  expect(button).toHaveAttribute("data-motion", "reduced")
  expect(button.style.getPropertyValue("--ripple-color")).toBe("#38bdf8")

  fireEvent.click(button, { clientX: 60, clientY: 30, detail: 1 })
  expect(reducedClick).toHaveBeenCalledTimes(1)
  expect(reducedView.container.querySelectorAll("[data-ripple]")).toHaveLength(0)

  reducedView.rerender(<RippleButton>跟随主题</RippleButton>)
  expect(screen.getByRole("button", { name: "跟随主题" }).style.getPropertyValue("--ripple-color")).toBe("")
})
