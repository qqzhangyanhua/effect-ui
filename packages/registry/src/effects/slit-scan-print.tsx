"use client"

import { useEffect, useRef, useState } from "react"
import { useAnimationActive } from "@/hooks/use-animation-active"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface SlitScanPrintProps {
  duration?: number
  bands?: number
  color?: string
  className?: string
}

const width = 192
const height = 216
const paper = "#f5edda"
const secondary = "#263c46"

// Each filled ribbon has the same vertical thickness in the source and the time slice.
function ribbons(bands: number, phase: number, finished: boolean) {
  const spacing = height / bands
  return Array.from({ length: bands + 6 }, (_, row) => {
    const edge = Array.from({ length: width / 4 + 1 }, (_, i) => {
      const u = finished ? 0.5 : i * 4 / width
      const t = (finished ? i * 4 / (width - 1) : phase) * 2 * Math.PI
      const y = (row - 3) * spacing + 20 * Math.sin(4 * u + t * 1.5 + row * .2)
        + 13 * Math.sin(7 * u - t * 2.5 + row * .34)
      return [i * 4, y] as const
    })
    return [...edge, ...edge.reverse().map(([x, y]) => [x, y + spacing * .64] as const)]
  })
}

function printFrame(ctx: CanvasRenderingContext2D, bands: number, phase: number, ink: string) {
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, width, height)
  ribbons(bands, phase, false).forEach((points, row) => {
    ctx.beginPath()
    for (const [x, y] of points) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = row % 4 === 0 ? secondary : ink
    ctx.fill()
  })
}

function Still({ finished, bands }: { finished: boolean; bands: number }) {
  return <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} className="block w-full" style={{ background: paper }}>
    {ribbons(bands, 0, finished).map((pts, i) => <polygon key={i} points={pts.map(([x, y]) => `${x},${y.toFixed(2)}`).join(" ")}
      fill={i % 4 === 0 ? secondary : "currentColor"} />)}
  </svg>
}

function Scanner({ bands, duration, reduced }: { bands: number; duration: number; reduced: boolean }) {
  const surface = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLCanvasElement>(null)
  const output = useRef<HTMLCanvasElement>(null)
  const cursor = useRef(0)
  const active = useAnimationActive(surface)
  const [available, setAvailable] = useState(false)
  const [paused, setPaused] = useState(false)
  const [run, setRun] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const src = input.current
    const dst = output.current
    if (reduced || !src || !dst || !("IntersectionObserver" in window)) return
    const source = src.getContext("2d")
    const target = dst.getContext("2d")
    if (!source || !target) return
    const ink = getComputedStyle(src).color
    if (cursor.current === 0) {
      printFrame(source, bands, 0, ink)
      target.fillStyle = paper
      target.fillRect(0, 0, width, height)
    }
    let handle = requestAnimationFrame(() => setAvailable(true))
    if (!active || paused || done) return () => cancelAnimationFrame(handle)
    const first = cursor.current
    let start: number | undefined
    function advance(now: number) {
      if (!src || !source || !target) return
      setAvailable(true)
      start ??= now
      const until = Math.min(width, first + 1 + Math.floor((now - start) / duration * width))
      while (cursor.current < until) {
        const column = cursor.current++
        printFrame(source, bands, column / (width - 1), ink)
        target.drawImage(src, width / 2, 0, 1, height, column, 0, 1, height)
      }
      if (until === width) setDone(true)
      else handle = requestAnimationFrame(advance)
    }
    cancelAnimationFrame(handle)
    handle = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(handle)
  }, [active, bands, duration, paused, reduced, done, run])

  return <div ref={surface}>
    <div className="grid grid-cols-2 gap-2 sm:gap-4">
      {[false, true].map((finished) => <figure key={String(finished)}>
        <div className="relative overflow-hidden rounded-sm">
          <Still finished={finished} bands={bands} />
          {!reduced && <canvas ref={finished ? output : input} width={width} height={height} aria-hidden="true"
            className="absolute inset-0 w-full" style={{ visibility: available ? "visible" : "hidden" }} />}
          {!finished && <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white shadow-[0_0_0_1px_#263c46]" />}
        </div>
        <figcaption className="mt-2 text-xs text-muted-foreground">{finished ? "时间切片 →" : "运动原图 · 中线采样"}</figcaption>
      </figure>)}
    </div>
    {!reduced && available && <div className="mt-4 flex items-center gap-3 text-sm text-card-foreground">
      <button type="button" className="min-h-11 rounded-md border px-4" disabled={done}
        onClick={() => setPaused(!paused)}>{done ? "扫描完成" : paused ? "继续" : "暂停"}</button>
      <button type="button" className="min-h-11 rounded-md border px-4" onClick={() => {
        cursor.current = 0
        setDone(false)
        setPaused(false)
        setRun((previous) => previous + 1)
      }}>重播</button>
    </div>}
  </div>

}

export function SlitScanPrint({ bands = 14, duration = 4800, color, className }: SlitScanPrintProps) {
  const reduced = usePrefersReducedMotion()
  return <section aria-label="狭缝扫描海报" className={`rounded-xl border bg-card p-5 sm:p-7 ${className ?? ""}`}>
    <h3 className="mb-4 text-xl font-semibold text-card-foreground">狭缝扫描</h3>
    <div style={{ color: color ?? "var(--primary, #8053b4)" }}>
      <Scanner key={`${bands}:${color}:${reduced}`} bands={Math.max(4, Math.min(28, Math.round(bands)))}
        duration={Math.max(250, duration)} reduced={reduced} />
    </div>
  </section>
}
