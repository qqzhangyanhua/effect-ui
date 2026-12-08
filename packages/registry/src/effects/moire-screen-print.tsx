"use client"

import { useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface MoireScreenPrintProps {
  gap?: number
  duration?: number
  color?: string
  className?: string
}

export function MoireScreenPrint({ gap = 11, duration = 180, color, className }: MoireScreenPrintProps) {
  const [angle, setAngle] = useState(6)
  const [overlay, setOverlay] = useState(true)
  const reduced = usePrefersReducedMotion()
  const ink = color ?? "var(--primary)"
  const spacing = Math.max(4, gap)
  const grating = {
    backgroundImage: `linear-gradient(90deg, ${ink} 42%, transparent 42%)`,
    backgroundSize: `${spacing}px 100%`,
    backgroundPosition: "center",
  }

  return (
    <section aria-label="莫尔纹叠印"
      className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold tracking-tight">莫尔纹叠印</h3>
        <button type="button" aria-pressed={overlay} onClick={() => setOverlay(!overlay)}
          className="min-h-11 rounded-full border px-4 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-foreground aria-pressed:text-background">
          叠加第二层
        </button>
      </div>
      <div className="relative isolate grid min-h-64 place-items-center overflow-hidden rounded-xl border bg-muted/45 p-4 sm:p-6">
        <div role="img" aria-label={overlay ? `两层线栅，相对角度 ${angle} 度` : "单层平行线栅"}
          className="relative aspect-square w-full max-w-72 overflow-hidden rounded-full border border-foreground/20 bg-background">
          <div aria-hidden="true" className="absolute inset-0" style={{ ...grating, opacity: 0.52 }} />
          <div aria-hidden="true" data-moire-overlay
            className="absolute -inset-1/2 transition-[transform,opacity] ease-out motion-reduce:transition-none"
            style={{
              ...grating,
              transform: `rotate(${angle}deg)`,
              opacity: overlay ? 0.52 : 0,
              transitionDuration: reduced ? "0ms" : `${duration}ms`,
            }} />
        </div>
      </div>
      <label className="mt-4 flex items-center gap-4 text-sm">
        <span className="shrink-0">网版角度</span>
        <input type="range" min={0} max={30} step={1} value={angle} aria-valuetext={`${angle} 度`} disabled={!overlay}
          onChange={(event) => setAngle(event.currentTarget.valueAsNumber)}
          className="h-11 min-w-0 flex-1 accent-primary disabled:opacity-40" />
        <span aria-hidden="true" className="w-9 text-right font-mono text-xs tabular-nums">{angle}°</span>
      </label>
    </section>
  )
}
