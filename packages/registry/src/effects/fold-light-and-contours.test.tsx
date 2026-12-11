// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, expect, test } from "vitest"
import { PackageNetFold } from "./package-net-fold"
import { OcclusionLightStage } from "./occlusion-light-stage"
import { ContourLevelSweep } from "./contour-level-sweep"

afterEach(cleanup)

test("纸盒底面挂在正面折痕上，滑杆分阶段折起五个活动面", () => {
  const { container } = render(<PackageNetFold />)
  expect(container.querySelectorAll("svg")).toHaveLength(6)
  const panel = (label: string) => screen.getByText(label).closest("svg")!.parentElement!
  const bottom = panel("底面")
  const front = panel("正面")
  expect(bottom.parentElement).toBe(front)
  expect(bottom).toHaveStyle({ transformOrigin: "center top", top: "100%" })
  fireEvent.change(screen.getByRole("slider"), { target: { value: "50" } })
  expect(panel("右侧").style.transform).toBe(`rotateY(${90 * (50 / 66)}deg)`)
  expect(front).toHaveStyle({ transform: "rotateX(-45deg)" })
  expect(bottom).toHaveStyle({ transform: "rotateX(0deg)" })
  fireEvent.click(screen.getByRole("button", { name: "合拢" }))
  expect(front).toHaveStyle({ transform: "rotateX(-90deg)" })
  expect(bottom).toHaveStyle({ transform: "rotateX(-90deg)" })
  fireEvent.click(screen.getByRole("button", { name: "展开" }))
  expect(screen.getByRole("slider")).toHaveValue("0")
})

function insidePolygon(points: string, x: number, y: number) {
  const vertices = points.split(" ").map((p) => p.split(",").map(Number))
  let inside = false
  for (const [i, [ax, ay]] of vertices.entries()) {
    const [bx, by] = vertices[(i + 1) % vertices.length]
    if ((ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay)) inside = !inside
  }
  return inside
}

test("墙角两侧分别阻挡和透光，绕到另一侧后原阴影显露", () => {
  const { container } = render(<OcclusionLightStage />)
  const lit = (x: number, y: number) => insidePolygon(container.querySelector("mask polygon")!.getAttribute("points")!, x, y)
  expect(lit(170, 80)).toBe(false)
  expect(lit(122, 78)).toBe(false)
  // The ray through the upper left wall corner (116, 38) reaches x=142 at y=17.
  expect(lit(142, 16)).toBe(true)
  expect(lit(142, 18)).toBe(false)
  fireEvent.click(screen.getByRole("button", { name: "过墙角" }))
  expect(lit(170, 80)).toBe(true)
  expect(lit(122, 78)).toBe(false)
})

test("方向键控制同一盏灯，灯不能落在障碍物内", () => {
  render(<OcclusionLightStage keyStep={6} />)
  const stage = screen.getByRole("group", { name: "移动灯位" })
  for (let i = 0; i < 10; i++) fireEvent.keyDown(stage, { key: "ArrowRight" })
  expect(screen.getByRole("status")).toHaveTextContent("灯位 112, 80")
  fireEvent.keyDown(stage, { key: "ArrowUp" })
  expect(screen.getByRole("status")).toHaveTextContent("灯位 112, 74")
})

test("跨越鞍部时岸线从单一闭环变成双环，降低水位可还原两峰之间的陆地", () => {
  const { container } = render(<ContourLevelSweep />)
  const slider = screen.getByRole("slider")
  const rings = () => container.querySelector("[data-elevation]")!.querySelectorAll("path")
  expect(rings()).toHaveLength(1)
  const original = rings()[0].getAttribute("d")
  fireEvent.change(slider, { target: { value: "60" } })
  expect(rings()).toHaveLength(2)
  expect(screen.getByRole("img")).toHaveAccessibleName(/水位 60 米，鞍部淹没/)
  fireEvent.change(slider, { target: { value: "40" } })
  expect(rings()[0]).toHaveAttribute("d", original)
  expect(slider).toHaveAttribute("aria-valuetext", "40 米，鞍部露出 · 一片陆地")
})
