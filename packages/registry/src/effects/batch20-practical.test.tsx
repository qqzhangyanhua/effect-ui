// @vitest-environment jsdom

import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom/vitest"

import { HyperspaceText } from "./hyperspace-text"
import { LenticularCard } from "./lenticular-card"
import { IntegrationsDirectory } from "../sections/integrations-directory"
import { StatusPage } from "../templates/status-page"

vi.mock("@number-flow/react", () => ({
  default: ({ value }: { value: number }) => <span>{value}</span>,
}))

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

vi.stubGlobal("IntersectionObserver", ObserverStub)
vi.stubGlobal("ResizeObserver", ObserverStub)

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false
    },
  }),
})

afterEach(() => {
  cleanup()
})

test("光栅卡按倾斜角显示当前画面", () => {
  render(<LenticularCard />)
  expect(screen.getByRole("button", { name: "光栅卡，当前 海湾" })).toBeInTheDocument()
})

test("超空间文字按钮切到下一段", async () => {
  const user = userEvent.setup()
  render(<HyperspaceText />)
  expect(screen.getByText("把句子拆成光")).toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: "下一段" }))
  expect(screen.getByText("再把它拼回来")).toBeInTheDocument()
})

test("状态页汇总横幅、折线和公告", () => {
  render(<StatusPage />)
  expect(screen.getByText("所有系统运行正常")).toBeInTheDocument()
  expect(screen.getByRole("img", { name: "响应时间折线" })).toBeInTheDocument()
  expect(screen.getByText("接口响应变慢")).toBeInTheDocument()
  expect(screen.getByText("重大故障")).toBeInTheDocument()
})

test("集成目录按分类筛选并展开更多", async () => {
  const user = userEvent.setup()
  render(<IntegrationsDirectory />)
  expect(screen.queryByText("灰杯子")).not.toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: "查看更多" }))
  expect(screen.getByText("灰杯子")).toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: "沟通" }))
  expect(screen.getByText("夜航邮件")).toBeInTheDocument()
  expect(screen.queryByText("北窗表单")).not.toBeInTheDocument()
})
