// @vitest-environment jsdom

import * as React from "react"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { ShimmerButton } from "./shimmer-button"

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

beforeEach(() => {
  stubMatchMedia(false)
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test("默认周期扫光，悬停和键盘聚焦会触发短扫光并自动清理", () => {
  vi.useFakeTimers()
  const { container, rerender } = render(<ShimmerButton>立即升级</ShimmerButton>)
  const button = screen.getByRole("button", { name: "立即升级" })

  expect(button.className).toContain("focus-visible:ring-2")
  expect(container.querySelector("[data-shimmer-ambient]")).toBeInTheDocument()
  expect(container.querySelector("[data-shimmer-flash]")).not.toBeInTheDocument()

  // 关闭循环后静止不扫光，仅靠悬停或键盘聚焦触发短扫光
  rerender(<ShimmerButton loop={false}>立即升级</ShimmerButton>)
  expect(container.querySelector("[data-shimmer-ambient]")).not.toBeInTheDocument()

  // 触屏 pointerEnter 不触发悬停短扫光
  fireEvent.pointerEnter(button, { pointerType: "touch" })
  expect(container.querySelector("[data-shimmer-flash]")).not.toBeInTheDocument()

  // 鼠标悬停触发短扫光，并在结束后清理
  fireEvent.pointerEnter(button, { pointerType: "mouse" })
  expect(container.querySelector("[data-shimmer-flash]")).toBeInTheDocument()
  act(() => {
    vi.advanceTimersByTime(900)
  })
  expect(container.querySelector("[data-shimmer-flash]")).not.toBeInTheDocument()

  // 键盘聚焦触发短扫光
  fireEvent.focus(button)
  expect(container.querySelector("[data-shimmer-flash]")).toBeInTheDocument()
  act(() => {
    vi.advanceTimersByTime(900)
  })
  expect(container.querySelector("[data-shimmer-flash]")).not.toBeInTheDocument()
})

test("禁用状态下停止所有扫光并阻止点击", () => {
  const onClick = vi.fn()
  const { container } = render(
    <ShimmerButton disabled onClick={onClick}>
      暂停操作
    </ShimmerButton>,
  )
  const button = screen.getByRole("button", { name: "暂停操作" })

  expect(button).toBeDisabled()
  expect(button).toHaveAttribute("data-shimmer", "idle")
  expect(container.querySelector("[data-shimmer-ambient]")).not.toBeInTheDocument()

  fireEvent.pointerEnter(button, { pointerType: "mouse" })
  fireEvent.focus(button)
  expect(container.querySelector("[data-shimmer-flash]")).not.toBeInTheDocument()

  fireEvent.click(button)
  expect(onClick).not.toHaveBeenCalled()
})

test("减弱动效下不扫动，保留可见焦点、点击与表单提交能力", () => {
  stubMatchMedia(true)
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
  const { container } = render(
    <form onSubmit={onSubmit}>
      <ShimmerButton type="submit" color="#fef08a">
        确认发布
      </ShimmerButton>
    </form>,
  )
  const button = screen.getByRole("button", { name: "确认发布" })

  expect(button).toHaveAttribute("data-motion", "reduced")
  expect(button).toHaveAttribute("data-shimmer", "idle")
  expect(button.style.getPropertyValue("--shimmer-color")).toBe("#fef08a")
  expect(container.querySelector("[data-shimmer-ambient]")).not.toBeInTheDocument()

  fireEvent.pointerEnter(button, { pointerType: "mouse" })
  fireEvent.focus(button)
  expect(container.querySelector("[data-shimmer-flash]")).not.toBeInTheDocument()

  button.focus()
  expect(button).toHaveFocus()
  fireEvent.click(button)
  expect(onSubmit).toHaveBeenCalledTimes(1)
})
