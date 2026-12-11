// @vitest-environment jsdom

import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

import { HeroInlineMascot } from "./hero-inline-mascot"
import { HeroOrbitNodes } from "./hero-orbit-nodes"
import { HeroSwirlAvatars } from "./hero-swirl-avatars"
import { FooterDotMatrixWordmark } from "./footer-dot-matrix-wordmark"
import { SectionStatsBlob } from "./section-stats-blob"
import { CtaRibbonSwoosh } from "./cta-ribbon-swoosh"

beforeEach(() => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false
    },
  }))
  document.elementFromPoint = () => null
  HTMLElement.prototype.hasPointerCapture = () => false
  HTMLElement.prototype.setPointerCapture = () => {}
  HTMLElement.prototype.releasePointerCapture = () => {}
  HTMLElement.prototype.scrollIntoView = () => {}
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    },
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("inline mascot sits between the words", () => {
  render(<HeroInlineMascot />)
  expect(screen.getByRole("heading")).toHaveTextContent("让标题")
  expect(screen.getByRole("heading")).toHaveTextContent("自己眨眼")
})

test("orbit nodes lists the first station", () => {
  render(<HeroOrbitNodes />)
  expect(screen.getByRole("heading", { name: "虚线椭圆轨道，每颗光球都连回中心" })).toBeInTheDocument()
  expect(screen.getByText("采集")).toBeInTheDocument()
})

test("swirl avatars shows a person", () => {
  render(<HeroSwirlAvatars />)
  expect(screen.getByRole("heading", { name: "漩涡底上漂着还在线的人" })).toBeInTheDocument()
  expect(screen.getByText("林夏")).toBeInTheDocument()
})

test("dot matrix wordmark names the word", () => {
  render(<FooterDotMatrixWordmark />)
  expect(screen.getByRole("img", { name: "FIELD" })).toBeInTheDocument()
  expect(screen.getByText("指针靠近时圆点散开，靠拢时又融成字。")).toBeInTheDocument()
})

test("blob stats show the weekly number", () => {
  render(<SectionStatsBlob />)
  expect(screen.getByText("12k")).toBeInTheDocument()
  expect(screen.getByText("周活跃")).toBeInTheDocument()
})

test("ribbon swoosh shows the action title", () => {
  render(<CtaRibbonSwoosh />)
  expect(screen.getByRole("heading", { name: "一条色带扫进行动面板" })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "继续" })).toBeInTheDocument()
})
