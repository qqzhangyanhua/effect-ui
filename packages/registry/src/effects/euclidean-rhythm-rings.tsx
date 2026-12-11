"use client"

import { useEffect, useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface EuclideanRhythmRingsProps {
  color?: string
  interval?: number
  size?: number
  className?: string
}

const steps = 16
const cx = 180
const cy = 104
const outerR = 82
const innerR = 52

function distribute(hits: number) {
  const count = Math.max(0, Math.min(steps, Math.round(hits)))
  const cells = Array.from({ length: steps }, () => false)
  if (count === 0) return cells
  for (let i = 0; i < count; i++) cells[Math.round((i * steps) / count) % steps] = true
  return cells
}

function rotate(cells: boolean[], shift: number) {
  const offset = ((Math.round(shift) % steps) + steps) % steps
  return cells.map((_, i) => cells[(i - offset + steps) % steps]!)
}

function polar(radius: number, index: number) {
  const angle = (index / steps) * Math.PI * 2 - Math.PI / 2
  return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius }
}

export function EuclideanRhythmRings({ color = "#d26a4a", interval = 240, size = 7, className }: EuclideanRhythmRingsProps) {
  const reduced = usePrefersReducedMotion()
  const [outerHits, setOuterHits] = useState(4)
  const [innerHits, setInnerHits] = useState(4)
  const [offset, setOffset] = useState(0)
  const [beat, setBeat] = useState(0)
  const [playing, setPlaying] = useState(false)
  const outer = distribute(outerHits)
  const inner = rotate(distribute(innerHits), offset)
  const together = outer.filter((hit, i) => hit && inner[i]).length
  const marker = Math.max(4, size)
  const canPlay = playing && !reduced

  useEffect(() => {
    if (!canPlay) return
    let last: number | undefined
    let wait = 0
    let frame = 0
    const tick = (stamp: number) => {
      if (last !== undefined) {
        wait += stamp - last
        const span = Math.max(1, interval)
        while (wait >= span) {
          wait -= span
          setBeat((value) => (value + 1) % steps)
        }
      }
      last = stamp
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [canPlay, interval])

  return (
    <section aria-label="双轨节拍环" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">双轨节拍环</h3>
        <output className="text-sm text-muted-foreground">第 {beat + 1} 步 · 重合 {together} 次</output>
      </div>
      <svg viewBox="0 0 360 210" role="img" aria-label={`外圈 ${outerHits} 击，内圈 ${innerHits} 击，偏移 ${offset}，重合 ${together} 次`}
        className="block w-full rounded-xl bg-[#1f2428]">
        <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="#3d454c" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="#3d454c" strokeWidth="2" />
        {Array.from({ length: steps }, (_, i) => {
          const a = polar(outerR, i)
          const b = polar(innerR, i)
          return <g key={i}>
            <circle cx={a.x} cy={a.y} r={outer[i] ? marker : 2.2} fill={outer[i] ? color : "#6b7380"}
              opacity={i === beat ? 1 : .55} />
            <circle cx={b.x} cy={b.y} r={inner[i] ? marker - 1 : 2} fill={inner[i] ? "#7eb3c9" : "#6b7380"}
              opacity={i === beat ? 1 : .55} />
          </g>
        })}
        <line x1={cx} y1={cy} x2={polar(outerR + 10, beat).x} y2={polar(outerR + 10, beat).y}
          stroke="#f4efe6" strokeWidth="1.6" />
        <circle cx={cx} cy={cy} r="15" fill="#2c3338" stroke="#f4efe6" strokeWidth="1.2" />
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#f4efe6">{together}</text>
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setBeat((value) => (value + 1) % steps)}
          className="min-h-11 rounded-full border px-4 text-sm">逐拍</button>
        {!reduced && <button type="button" aria-pressed={playing} onClick={() => setPlaying((value) => !value)}
          className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">
          {playing ? "暂停" : "播放"}
        </button>}
      </div>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        <label className="flex items-center gap-2 text-sm">
          外圈
          <input aria-label="外圈击打" type="range" min={1} max={8} value={outerHits}
            onChange={(event) => setOuterHits(event.currentTarget.valueAsNumber)} className="h-11 min-w-0 flex-1 accent-primary" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          内圈
          <input aria-label="内圈击打" type="range" min={1} max={8} value={innerHits}
            onChange={(event) => setInnerHits(event.currentTarget.valueAsNumber)} className="h-11 min-w-0 flex-1 accent-primary" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          偏移
          <input aria-label="内圈偏移" type="range" min={0} max={15} value={offset}
            onChange={(event) => { setPlaying(false); setOffset(event.currentTarget.valueAsNumber) }}
            className="h-11 min-w-0 flex-1 accent-primary" />
        </label>
      </div>
    </section>
  )
}
