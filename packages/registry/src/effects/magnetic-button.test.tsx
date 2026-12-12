// @vitest-environment jsdom

import * as React from "react"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { MagneticButton } from "./magnetic-button"

function stubMatchMedia(matcher: (query: string) => boolean = () => false) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: matcher(query),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
}

function mockButtonRect(button: HTMLElement) {
  vi.spyOn(button, "getBoundingClientRect").mockReturnValue({
    left: 100,
    top: 100,
    right: 220,
    bottom: 140,
    width: 120,
    height: 40,
    x: 100,
    y: 100,
    toJSON: () => ({}),
  })
}

beforeEach(() => {
  stubMatchMedia()
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("细指针靠近与悬停时表面小幅吸附，命中区不变，离开后回位", () => {
  const { container } = render(<MagneticButton intensity={0.6} reach={48}>立即预约</MagneticButton>)
  const button = screen.getByRole("button", { name: "立即预约" })
  mockButtonRect(button)

  const surface = container.querySelector("[data-magnetic-surface]") as HTMLElement
  expect(surface).toBeInTheDocument()
  expect(button).toHaveAttribute("data-magnetic", "idle")
  expect(button.style.transform).toBe("")

  // 细指针靠近右侧边缘外 24px（reach=48 之内）
  fireEvent.pointerMove(window, { clientX: 244, clientY: 120, pointerType: "mouse" })
  expect(button).toHaveAttribute("data-magnetic", "active")
  expect(Number.parseFloat(button.style.getPropertyValue("--magnetic-x"))).toBeGreaterThan(0)
  expect(surface.style.transform).toContain("translate3d(")
  // 原生 button 根节点不位移，命中区保持稳定
  expect(button.style.transform).toBe("")

  // 移到按钮右侧边缘内部，吸附幅度大于外部靠近时且受上限约束
  const approachX = Number.parseFloat(button.style.getPropertyValue("--magnetic-x"))
  fireEvent.pointerMove(window, { clientX: 215, clientY: 120, pointerType: "mouse" })
  const insideX = Number.parseFloat(button.style.getPropertyValue("--magnetic-x"))
  expect(insideX).toBeGreaterThan(approachX)
  expect(insideX).toBeLessThanOrEqual(8.4)

  // 移出感应区后弹回原点
  fireEvent.pointerMove(window, { clientX: 340, clientY: 120, pointerType: "mouse" })
  expect(button).toHaveAttribute("data-magnetic", "idle")
  expect(button.style.getPropertyValue("--magnetic-x")).toBe("0px")
  expect(button.style.getPropertyValue("--magnetic-y")).toBe("0px")
  expect(surface.style.transform).toBe("translate3d(0px, 0px, 0)")
})

test("触屏指针或仅粗指针设备不触发磁吸，仍保留原生点击语义", () => {
  const onClick = vi.fn()
  stubMatchMedia((query) => query.includes("pointer: coarse"))

  render(<MagneticButton onClick={onClick}>触控按钮</MagneticButton>)
  const button = screen.getByRole("button", { name: "触控按钮" })
  mockButtonRect(button)

  fireEvent.pointerMove(window, { clientX: 210, clientY: 120, pointerType: "touch" })
  expect(button).toHaveAttribute("data-magnetic", "idle")
  expect(button.style.getPropertyValue("--magnetic-x")).toBe("0px")

  fireEvent.pointerMove(window, { clientX: 210, clientY: 120 })
  expect(button).toHaveAttribute("data-magnetic", "idle")

  fireEvent.click(button)
  expect(onClick).toHaveBeenCalledTimes(1)
})

test("禁用状态下关闭吸附并保持原生 disabled 语义，恢复启用后不残留旧偏移", () => {
  const onClick = vi.fn()
  const { rerender } = render(<MagneticButton onClick={onClick}>提交申请</MagneticButton>)
  const button = screen.getByRole("button", { name: "提交申请" })
  mockButtonRect(button)

  fireEvent.pointerMove(window, { clientX: 210, clientY: 120, pointerType: "mouse" })
  expect(button).toHaveAttribute("data-magnetic", "active")

  rerender(
    <MagneticButton disabled onClick={onClick}>
      提交申请
    </MagneticButton>,
  )
  expect(button).toBeDisabled()
  expect(button).toHaveAttribute("data-magnetic", "idle")
  expect(button.style.getPropertyValue("--magnetic-x")).toBe("0px")

  fireEvent.pointerMove(window, { clientX: 210, clientY: 120, pointerType: "mouse" })
  expect(button).toHaveAttribute("data-magnetic", "idle")
  fireEvent.click(button)
  expect(onClick).not.toHaveBeenCalled()

  rerender(<MagneticButton onClick={onClick}>提交申请</MagneticButton>)
  expect(button).toHaveAttribute("data-magnetic", "idle")
  expect(button.style.getPropertyValue("--magnetic-x")).toBe("0px")
})

test("减弱动效时不产生磁吸位移，原生按钮聚焦、点击与表单提交正常", () => {
  stubMatchMedia((query) => query.includes("prefers-reduced-motion"))
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
  const ref = React.createRef<HTMLButtonElement>()

  const { container } = render(
    <form onSubmit={onSubmit}>
      <MagneticButton ref={ref} type="submit" color="#0f766e">
        保存设置
      </MagneticButton>
    </form>,
  )
  const button = screen.getByRole("button", { name: "保存设置" })
  mockButtonRect(button)

  expect(ref.current).toBe(button)
  expect(button).toHaveAttribute("data-motion", "reduced")
  expect(button.style.getPropertyValue("--magnetic-bg")).toBe("#0f766e")

  fireEvent.pointerMove(window, { clientX: 215, clientY: 120, pointerType: "mouse" })
  expect(button).toHaveAttribute("data-magnetic", "idle")
  expect(button.style.getPropertyValue("--magnetic-x")).toBe("0px")
  const surface = container.querySelector("[data-magnetic-surface]") as HTMLElement
  expect(surface.style.transition).toBe("none")

  button.focus()
  expect(button).toHaveFocus()
  fireEvent.click(button)
  expect(onSubmit).toHaveBeenCalledTimes(1)
})

test("支持 React 19 回调 ref cleanup、传统回调 ref(null) 与对象 ref，并在清理时同步清空内部测量 ref", () => {
  const rectSpyCalls = vi.fn()
  const cleanupA = vi.fn()
  const cleanupB = vi.fn()
  const callbackA = vi.fn((node: HTMLButtonElement | null) => {
    if (!node) return
    return () => {
      // cleanup 执行时内部 buttonRef 已同步清空，此时派发原生 pointermove 不再测量旧节点
      rectSpyCalls.mockClear()
      window.dispatchEvent(new Event("pointermove"))
      expect(rectSpyCalls).not.toHaveBeenCalled()
      cleanupA()
    }
  })
  const callbackB = vi.fn((node: HTMLButtonElement | null) => {
    if (!node) return
    return () => {
      rectSpyCalls.mockClear()
      window.dispatchEvent(new Event("pointermove"))
      expect(rectSpyCalls).not.toHaveBeenCalled()
      cleanupB()
    }
  })

  const view = render(<MagneticButton ref={callbackA}>Ref 按钮</MagneticButton>)
  const button = screen.getByRole("button", { name: "Ref 按钮" })
  vi.spyOn(button, "getBoundingClientRect").mockImplementation(() => {
    rectSpyCalls()
    return {
      left: 100,
      top: 100,
      right: 220,
      bottom: 140,
      width: 120,
      height: 40,
      x: 100,
      y: 100,
      toJSON: () => ({}),
    }
  })

  expect(callbackA).toHaveBeenCalledTimes(1)
  expect(callbackA).toHaveBeenCalledWith(button)
  expect(cleanupA).not.toHaveBeenCalled()

  // 替换回调 ref：旧 cleanup 被调用且不以 null 调用旧 callback；新 callback 收到节点且磁吸继续工作
  view.rerender(<MagneticButton ref={callbackB}>Ref 按钮</MagneticButton>)
  expect(cleanupA).toHaveBeenCalledTimes(1)
  expect(callbackA).toHaveBeenCalledTimes(1)
  expect(callbackB).toHaveBeenCalledTimes(1)
  expect(callbackB).toHaveBeenCalledWith(button)

  fireEvent.pointerMove(window, { clientX: 215, clientY: 120, pointerType: "mouse" })
  expect(rectSpyCalls).toHaveBeenCalled()
  expect(button).toHaveAttribute("data-magnetic", "active")

  // 卸载时调用当前回调 ref 的 cleanup，且不以 null 调用它
  view.unmount()
  expect(cleanupB).toHaveBeenCalledTimes(1)
  expect(callbackB).toHaveBeenCalledTimes(1)

  // 传统回调 ref（不返回 cleanup）：替换与卸载时均收到 null
  const legacyCallsA: Array<HTMLButtonElement | null> = []
  const legacyCallsB: Array<HTMLButtonElement | null> = []
  const legacyRefA = (node: HTMLButtonElement | null) => {
    legacyCallsA.push(node)
  }
  const legacyRefB = (node: HTMLButtonElement | null) => {
    legacyCallsB.push(node)
  }
  const legacyView = render(<MagneticButton ref={legacyRefA}>传统回调</MagneticButton>)
  const legacyButton = screen.getByRole("button", { name: "传统回调" })
  expect(legacyCallsA).toEqual([legacyButton])

  legacyView.rerender(<MagneticButton ref={legacyRefB}>传统回调</MagneticButton>)
  expect(legacyCallsA).toEqual([legacyButton, null])
  expect(legacyCallsB).toEqual([legacyButton])

  legacyView.unmount()
  expect(legacyCallsB).toEqual([legacyButton, null])

  // 对象 ref：挂载赋值、替换清空旧 ref 并赋新 ref、卸载清空
  const objRefA = React.createRef<HTMLButtonElement>()
  const objRefB = React.createRef<HTMLButtonElement>()
  const objView = render(<MagneticButton ref={objRefA}>对象 Ref</MagneticButton>)
  const objButton = screen.getByRole("button", { name: "对象 Ref" })
  expect(objRefA.current).toBe(objButton)

  objView.rerender(<MagneticButton ref={objRefB}>对象 Ref</MagneticButton>)
  expect(objRefA.current).toBeNull()
  expect(objRefB.current).toBe(objButton)

  objView.unmount()
  expect(objRefB.current).toBeNull()
})
