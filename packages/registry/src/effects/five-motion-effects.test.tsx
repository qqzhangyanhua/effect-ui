// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { KnobExplodedView } from "./knob-exploded-view"
import { WordClockCaption } from "./word-clock-caption"
import { sampleLesson } from "./word-clock-caption/sample"
import { SnapshotRankBars } from "./snapshot-rank-bars"
import { SlitScanPrint } from "./slit-scan-print"
import { PinnedClothPrint } from "./pinned-cloth-print"
import { advanceMesh, cloth, createMesh, stage } from "./pinned-cloth-print/mesh"

let active = true
let reduced = false
vi.mock("@/hooks/use-animation-active", () => ({ useAnimationActive: () => active }))
vi.mock("@/hooks/use-prefers-reduced-motion", () => ({ usePrefersReducedMotion: () => reduced }))

beforeEach(() => {
  reduced = false
  active = true
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

test("拆解前半程只移盖帽，后半程抬起刻度环；回到原位时标签仍指向零件", () => {
  const { container } = render(<KnobExplodedView />)
  const positions = () => [...container.querySelectorAll("g[transform]")].map((g) => g.getAttribute("transform"))
  const anchors = () => [...container.querySelectorAll('circle[r="2.5"]')].map((c) => c.getAttribute("cy"))
  const original = [positions(), anchors()]
  const slider = screen.getByRole("slider")
  fireEvent.change(slider, { target: { value: "50" } })
  expect(positions()).toEqual(["translate(0 0)", "translate(0 -54)"])
  expect(anchors()).toEqual(["105", "197", "232"])
  fireEvent.change(slider, { target: { value: "100" } })
  expect(positions()).toEqual(["translate(0 -54)", "translate(0 -108)"])
  fireEvent.change(slider, { target: { value: "0" } })
  expect([positions(), anchors()]).toEqual(original)
})

test("减弱动效用两个静态装配位置", () => {
  reduced = true
  render(<KnobExplodedView />)
  expect(screen.queryByRole("slider")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: "展开" }))
  expect(screen.getByRole("button", { name: "展开" })).toHaveAttribute("aria-pressed", "true")
  for (const label of ["轴套", "刻度环", "盖帽"]) expect(screen.getByText(label)).toBeInTheDocument()
})

test("内置 WAV 的词界覆盖声音，各词间隔是 PCM 静音", () => {
  const data = Buffer.from(sampleLesson.src.split(",")[1]!, "base64")
  expect(data.toString("ascii", 0, 4)).toBe("RIFF")
  expect(data.toString("ascii", 8, 12)).toBe("WAVE")
  const rate = data.readUInt32LE(24)
  expect(data.readUInt16LE(34)).toBe(8)
  const pcm = data.subarray(44)
  let previousEnd = 0
  for (const { start, end } of sampleLesson.words) {
    const first = Math.round(start * rate), last = Math.round(end * rate)
    expect(pcm.subarray(previousEnd, first).every((v) => v === 128)).toBe(true)
    expect(pcm.subarray(first, last).filter((v) => Math.abs(v - 128) > 3).length).toBeGreaterThan(rate / 30)
    previousEnd = last
  }
  expect(pcm.subarray(previousEnd).every((v) => v === 128)).toBe(true)
})

test("字幕由实际时间定位，暂停、速率变化与反向跳播均可在词内停住", () => {
  const { container, rerender } = render(<WordClockCaption />)
  const audio = container.querySelector("audio")!
  function locate(i: number, fraction: number, event: string) {
    const word = sampleLesson.words[i]!
    audio.currentTime = word.start + (word.end - word.start) * fraction
    fireEvent(audio, new Event(event))
    const current = container.querySelector('[aria-current="time"]')!
    expect(current.textContent?.trim()).toBe(word.text)
    const fill = current.querySelector<HTMLElement>("[aria-hidden]")!
    expect(parseFloat(fill.style.width)).toBeCloseTo(fraction * 100)
  }
  locate(3, .6, "pause")
  audio.playbackRate = 2
  locate(3, .6, "ratechange")
  locate(0, .2, "seeked")
  reduced = true
  rerender(<WordClockCaption />)
  expect(screen.getByText(sampleLesson.words[0]!.text)).toHaveStyle({ textDecorationLine: "underline" })
  expect(container.querySelector('[aria-current="time"] [aria-hidden]')).toBeNull()
  rerender(<WordClockCaption track={{ src: "/speech.wav", transcript: "完整的静态句子" }} />)
  expect(screen.getByText("完整的静态句子")).toBeVisible()
})

test("换期保持同一 DOM 与全期刻度，反超后报告名次变化", () => {
  render(<SnapshotRankBars />)
  const row = screen.getByText("瓶装墨水").closest("li")!
  expect(screen.getAllByRole("listitem")[3]).toBe(row)
  expect(row.querySelector(".origin-left")).toHaveStyle({ transform: `scaleX(${590 / 990})` })
  fireEvent.click(screen.getByRole("button", { name: "五月" }))
  expect(screen.getAllByRole("listitem")[0]).toBe(row)
  expect(within(row).getByText("升 3")).toBeVisible()
  expect(row.querySelector(".origin-left")).toHaveStyle({ transform: "scaleX(1)" })
})

test("并列沿用前一期顺序，静态模式即时换位", () => {
  reduced = true
  const a = { id: "a", label: "A", value: 1 }
  const b = { id: "b", label: "B", value: 2 }
  render(<SnapshotRankBars snapshots={[{ label: "一", entries: [a, b] }, { label: "二", entries: [a, { ...b, value: 1 }] }]} />)
  fireEvent.click(screen.getByRole("button", { name: "二" }))
  expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("B")
  expect(screen.getAllByRole("listitem")[0]).toHaveStyle({ transitionDuration: "0ms" })
})

test("逐列采样实际源画布，暂停和离屏保留列号，重播从零开始，写满即停", () => {
  vi.stubGlobal("IntersectionObserver", class {})
  const frames = new Map<number, FrameRequestCallback>()
  let serial = 0
  vi.stubGlobal("requestAnimationFrame", (fn: FrameRequestCallback) => { frames.set(++serial, fn); return serial })
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id))
  const drawImage = vi.fn()
  const ctx = { fillRect: vi.fn(), beginPath: vi.fn(), lineTo: vi.fn(), closePath: vi.fn(), fill: vi.fn(), drawImage }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => ctx as unknown as CanvasRenderingContext2D)
  function tick(time: number) {
    const batch = [...frames.values()]
    frames.clear()
    act(() => batch.forEach((cb) => cb(time)))
  }
  const { container, rerender } = render(<SlitScanPrint duration={1000} />)
  const source = container.querySelector("canvas")
  tick(0)
  tick(100)
  expect(drawImage.mock.calls[0]).toEqual([source, 96, 0, 1, 216, 0, 0, 1, 216])
  expect(drawImage.mock.calls.at(-1)?.[5]).toBe(19)
  fireEvent.click(screen.getByRole("button", { name: "暂停" }))
  tick(600)
  expect(drawImage).toHaveBeenCalledTimes(20)
  fireEvent.click(screen.getByRole("button", { name: "继续" }))
  tick(700)
  expect(drawImage.mock.calls.at(-1)?.[5]).toBe(20)
  active = false
  rerender(<SlitScanPrint duration={1000} />)
  tick(2000)
  expect(drawImage).toHaveBeenCalledTimes(21)
  active = true
  rerender(<SlitScanPrint duration={1000} />)
  tick(2100)
  expect(drawImage.mock.calls.at(-1)?.[5]).toBe(21)
  fireEvent.click(screen.getByRole("button", { name: "重播" }))
  tick(2200)
  expect(drawImage.mock.calls.at(-1)?.[5]).toBe(0)
  tick(3200)
  expect(drawImage.mock.calls.at(-1)?.[5]).toBe(191)
  expect(screen.getByRole("button", { name: "扫描完成" })).toBeDisabled()
})

test("无 Canvas 时保留两张扫描图和完整织纹，减弱动效时不请求图形上下文", () => {
  vi.stubGlobal("IntersectionObserver", class {})
  const context = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
  const view = render(<><SlitScanPrint /><PinnedClothPrint /></>)
  expect(context).toHaveBeenCalled()
  expect(view.container.querySelectorAll("figure polygon").length).toBeGreaterThan(10)
  expect(screen.getByText("平面织纹 · 上方两角固定")).toBeVisible()
  expect(screen.queryAllByRole("button")).toHaveLength(0)
  cleanup()
  context.mockClear()
  reduced = true
  render(<><SlitScanPrint /><PinnedClothPrint /></>)
  expect(context).not.toHaveBeenCalled()
})

test("拎左角时上方两个锚点固定，形变传给邻点，释放后回落收敛", () => {
  const mesh = createMesh()
  const before = mesh.points.map((p) => ({ ...p }))
  const index = mesh.corners[0]
  const grip = { index, x: stage.width / 2, y: stage.height / 2, z: 77 }
  for (let i = 0; i < 50; i++) advanceMesh(mesh, grip)
  const pinned = before.map((p, i) => p.v === 0 && (p.u === 0 || p.u === cloth.width) ? i : -1).filter((i) => i >= 0)
  expect(pinned).toHaveLength(2)
  pinned.forEach((i) => expect(mesh.points[i]).toEqual(before[i]))
  expect(mesh.points[index + 1]!.z).toBeGreaterThan(5)
  expect(mesh.points[index]!.z).toBe(77)
  let displacement = Infinity
  for (let i = 0; i < 220; i++) displacement = advanceMesh(mesh, null)
  expect(displacement).toBeLessThan(.24)
})
