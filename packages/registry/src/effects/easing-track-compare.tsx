"use client"

import { useEffect, useRef, useState } from "react"
import { useAnimationActive } from "@/hooks/use-animation-active"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface EasingTrackCompareProps {
  duration?: number
  size?: number
  color?: string
  className?: string
}

function cubicCoordinate(t: number, first: number, second: number) {
  const remaining = 1 - t
  return 3 * remaining ** 2 * t * first + 3 * remaining * t ** 2 * second + t ** 3
}

function easeIn(progress: number) {
  if (progress === 0 || progress === 1) return progress
  let low = 0
  let high = 1
  for (let step = 0; step < 12; step++) {
    const middle = (low + high) / 2
    if (cubicCoordinate(middle, 0.42, 1) < progress) low = middle
    else high = middle
  }
  return cubicCoordinate((low + high) / 2, 0, 1)
}

const lanes = [
  { name: "ease-in", label: "先慢后快", position: easeIn },
  { name: "linear", label: "匀速", position: (p: number) => p },
  { name: "ease-out", label: "先快后慢", position: (p: number) => 1 - easeIn(1 - p) },
]

export function EasingTrackCompare({ duration = 1800, size = 14, color, className }: EasingTrackCompareProps) {
  const section = useRef<HTMLElement>(null)
  const position = useRef(0)
  const [progress, setProgress] = useState(0)
  const [playing, setPlaying] = useState(false)
  const active = useAnimationActive(section)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!playing || !active || reduced) return
    let last: number | undefined
    let frame: number
    const tick = (stamp: number) => {
      if (last !== undefined) {
        position.current = Math.min(1, position.current + (stamp - last) / Math.max(1, duration))
        setProgress(position.current)
      }
      last = stamp
      if (position.current === 1) setPlaying(false)
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, duration, playing, reduced])

  function seek(value: number) {
    setPlaying(false)
    position.current = value
    setProgress(value)
  }

  function toggle() {
    if (!playing && position.current === 1) seek(0)
    setPlaying(!playing)
  }

  const percent = Math.round(progress * 100)
  const ink = color ?? "var(--primary)"

  return (
    <section ref={section} aria-label="缓动轨道对比"
      className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">缓动轨道对比</h3>
        <span className="font-mono text-xs text-muted-foreground">{duration} ms</span>
      </div>
      <ul className="divide-y rounded-xl border bg-muted/30 px-4">
        {lanes.map(({ name, label, position: project }) => {
          const offset = project(progress) * 100
          return (
            <li key={name} className="grid grid-cols-[4.25rem_minmax(0,1fr)_2.25rem] items-center gap-3 py-4 sm:grid-cols-[5rem_minmax(0,1fr)_2.75rem]">
              <div>
                <span className="block font-mono text-xs">{name}</span>
                <span className="block text-xs text-muted-foreground">{label}</span>
              </div>
              <div aria-hidden="true" className="relative mx-2 h-5">
                <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
                <div className="absolute top-0 bottom-0 left-1/2 border-l border-dashed border-muted-foreground/40" />
                <div className="absolute top-1/2 left-0 h-1 origin-left -translate-y-1/2 rounded-full"
                  style={{ backgroundColor: ink, width: `${offset}%`, opacity: 0.35 }} />
                <div data-easing-marker={name} className="absolute top-1/2 -translate-1/2 rounded-full ring-2 ring-card"
                  style={{ left: `${offset}%`, width: size, height: size, backgroundColor: ink }} />
              </div>
              <span className="text-right font-mono text-xs tabular-nums">{Math.round(offset)}%</span>
            </li>
          )
        })}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!reduced && <button type="button" onClick={toggle}
          className="min-h-11 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring">
          {playing ? "暂停" : progress === 1 ? "重播" : progress > 0 ? "继续" : "播放"}
        </button>}
        <label className="flex min-w-40 flex-1 items-center gap-3 text-sm">
          <span className="shrink-0">时间进度</span>
          <input type="range" min={0} max={100} value={percent} onChange={(event) => seek(event.currentTarget.valueAsNumber / 100)}
            className="h-11 min-w-0 flex-1 accent-primary" />
          <span aria-hidden="true" className="w-10 text-right font-mono text-xs tabular-nums">{percent}%</span>
        </label>
      </div>
    </section>
  )
}
