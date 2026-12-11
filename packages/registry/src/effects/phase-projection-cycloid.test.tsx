// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, expect, test } from "vitest"
import { CycloidTraceStage } from "./cycloid-trace-stage"
import { ProjectionDistortionMorph } from "./projection-distortion-morph"
import { StereoPhaseScope } from "./stereo-phase-scope"

afterEach(cleanup)

test("相位 0° 单声道峰值接近 1，90° 接近 0.71，180° 接近 0", () => {
  render(<StereoPhaseScope />)
  const stage = screen.getByRole("img")
  expect(stage).toHaveAttribute("data-xy", "slash")
  expect(Number(stage.getAttribute("data-mix-peak"))).toBeCloseTo(1, 2)
  fireEvent.click(screen.getByRole("button", { name: "90°" }))
  expect(stage).toHaveAttribute("data-xy", "circle")
  expect(Number(stage.getAttribute("data-mix-peak"))).toBeCloseTo(Math.SQRT1_2, 2)
  fireEvent.click(screen.getByRole("button", { name: "180°" }))
  expect(stage).toHaveAttribute("data-xy", "backslash")
  expect(Number(stage.getAttribute("data-mix-peak"))).toBeCloseTo(0, 2)
})

test("墨卡托高纬小圆约为赤道的 4 倍，等面积端接近 1", () => {
  render(<ProjectionDistortionMorph />)
  const stage = screen.getByRole("img")
  expect(Number(stage.getAttribute("data-area-ratio"))).toBeGreaterThan(3.2)
  expect(Number(stage.getAttribute("data-area-ratio"))).toBeLessThan(4.8)
  fireEvent.click(screen.getByRole("button", { name: "等面积" }))
  expect(Number(stage.getAttribute("data-area-ratio"))).toBeGreaterThan(0.75)
  expect(Number(stage.getAttribute("data-area-ratio"))).toBeLessThan(1.25)
})

test("摆线顶点高度为两倍半径，起点和终点贴地，终点走完一周", () => {
  render(<CycloidTraceStage />)
  const stage = screen.getByRole("img")
  const radius = Number(stage.getAttribute("data-radius"))
  expect(Number(stage.getAttribute("data-height"))).toBeCloseTo(0, 2)
  fireEvent.click(screen.getByRole("button", { name: "顶点" }))
  expect(Number(stage.getAttribute("data-height"))).toBeCloseTo(2 * radius, 2)
  fireEvent.click(screen.getByRole("button", { name: "终点" }))
  expect(Number(stage.getAttribute("data-height"))).toBeCloseTo(0, 2)
  expect(Number(stage.getAttribute("data-travel"))).toBeCloseTo(2 * Math.PI * radius, 1)
})
