// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, expect, test } from "vitest"
import { DollyZoomStage } from "./dolly-zoom-stage"
import { EuclideanRhythmRings } from "./euclidean-rhythm-rings"
import { OnionSkinScrub } from "./onion-skin-scrub"

function stubMedia(reduced: boolean) {
  window.matchMedia = (query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
    addListener: () => {},
    removeListener: () => {},
  }) as MediaQueryList
}

stubMedia(false)

afterEach(cleanup)

test("机位从远到近时标牌高度不变，门框变窄", () => {
  render(<DollyZoomStage />)
  const stage = screen.getByRole("img")
  expect(stage).toHaveAttribute("data-sign-height", "48")
  const far = Number(stage.getAttribute("data-door-width"))
  fireEvent.click(screen.getByRole("button", { name: "近" }))
  expect(stage).toHaveAttribute("data-sign-height", "48")
  expect(Number(stage.getAttribute("data-door-width"))).toBeLessThan(far)
  fireEvent.click(screen.getByRole("button", { name: "远" }))
  expect(Number(stage.getAttribute("data-door-width"))).toBe(far)
})

test("两条 4 击节奏初始重合 4 次，内圈偏移 1 步后为 0", () => {
  render(<EuclideanRhythmRings />)
  expect(screen.getByRole("status")).toHaveTextContent("重合 4 次")
  fireEvent.change(screen.getByRole("slider", { name: "内圈偏移" }), { target: { value: "1" } })
  expect(screen.getByRole("status")).toHaveTextContent("重合 0 次")
  fireEvent.click(screen.getByRole("button", { name: "逐拍" }))
  expect(screen.getByRole("status")).toHaveTextContent("第 2 步")
})

test("减弱动效时保留逐拍，隐藏播放", () => {
  stubMedia(true)
  render(<EuclideanRhythmRings />)
  expect(screen.getByRole("button", { name: "逐拍" })).toBeInTheDocument()
  expect(screen.queryByRole("button", { name: "播放" })).not.toBeInTheDocument()
})

test("触地帧同时叠出前后轮廓，关掉叠影后只剩当前帧", () => {
  const { container } = render(<OnionSkinScrub />)
  const skins = () => container.querySelectorAll("[data-skin]")
  expect(skins()).toHaveLength(2)
  fireEvent.click(screen.getByRole("button", { name: "下一帧" }))
  fireEvent.click(screen.getByRole("button", { name: "下一帧" }))
  expect(screen.getByRole("img")).toHaveAccessibleName(/触地/)
  expect(skins()).toHaveLength(3)
  fireEvent.click(screen.getByRole("button", { name: "叠影" }))
  expect(skins()).toHaveLength(1)
})
