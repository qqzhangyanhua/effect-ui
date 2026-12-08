"use client"

import { useId, useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface KnobExplodedViewProps {
  gap?: number
  showAxis?: boolean
  color?: string
  className?: string
}

const parts = ["盖帽", "刻度环", "轴套"]

export function KnobExplodedView({ gap = 54, showAxis = true, color, className }: KnobExplodedViewProps) {
  const [position, setPosition] = useState(0)
  const reduced = usePrefersReducedMotion()
  const step = reduced ? (position >= 50 ? 1 : 0) : position / 100
  const spacing = Math.max(0, Math.min(64, gap))
  const ring = Math.max(0, 2 * step - 1) * spacing
  const cap = Math.min(1, 2 * step) * spacing + ring
  const id = useId()
  const metal = `url(#${id}-metal)`
  const accent = color ?? "var(--primary, #7852ba)"
  const anchors = [[218, 159 - cap], [240, 197 - ring], [206, 232]]

  return (
    <section aria-label="旋钮装配图" className={`overflow-hidden rounded-xl border bg-card text-card-foreground ${className ?? ""}`}>
      <header className="flex items-baseline justify-between border-b px-5 py-4">
        <h3 className="font-semibold">精密旋钮</h3><span className="text-sm text-muted-foreground">三件式装配图</span>
      </header>
      <svg viewBox="0 0 370 270" role="img" aria-label="盖帽、刻度环与轴套的装配位置" className="block max-h-96 w-full">
        <defs>
          <linearGradient id={`${id}-metal`}>
            <stop stopColor="#596268" /><stop offset=".16" stopColor="#c6c8c1" /><stop offset=".38" stopColor="#f8f8ec" />
            <stop offset=".69" stopColor="#a2a9a5" /><stop offset=".91" stopColor="#4d555a" /><stop offset="1" stopColor="#979e9a" />
          </linearGradient>
          <pattern id={`${id}-grid`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle r=".8" cx="1" cy="1" fill="currentColor" opacity=".18" />
          </pattern>
        </defs>
        <rect width="370" height="270" fill={`url(#${id}-grid)`} />
        {showAxis && <path d="M150 8v251" stroke="currentColor" opacity=".28" strokeDasharray="4 5" />}
        <g stroke="#444d50" strokeWidth="1.1" strokeLinejoin="round">
          <path d="M91 217a59 16 0 0 0 118 0v13a59 16 0 0 1-118 0z" fill={metal} />
          <ellipse cx="150" cy="217" rx="59" ry="16" fill="#b5bdb5" />
          <path d="M130 183h40v32a20 6 0 0 1-40 0z" fill={metal} />
          <ellipse cx="150" cy="183" rx="20" ry="6" fill="#6d7778" />
          <ellipse cx="150" cy="183" rx="12" ry="3" fill="#293134" />
          <g transform={`translate(0 ${-ring})`}>
            <path d="M60 183h180v12a90 25 0 0 1-180 0z" fill={metal} />
            <ellipse cx="150" cy="183" rx="90" ry="25" fill="#d8dbd0" />
            <ellipse cx="150" cy="183" rx="36" ry="10" fill="#474e51" />
            {Array.from({ length: 32 }, (_, i) => {
              const a = i * Math.PI / 16
              return <line key={i} x1={(150 + 78 * Math.cos(a)).toFixed(2)} y1={(183 + 20 * Math.sin(a)).toFixed(2)}
                x2={(150 + 87 * Math.cos(a)).toFixed(2)} y2={(183 + 24 * Math.sin(a)).toFixed(2)} />
            })}
          </g>
          <g transform={`translate(0 ${-cap})`}>
            <path d="M81 153h138v25a69 21 0 0 1-138 0z" fill={metal} />
            {Array.from({ length: 25 }, (_, i) => {
              const a = Math.PI * (i + 1) / 26
              const x = 150 + 69 * Math.cos(a)
              const y = 154 + 21 * Math.sin(a)
              return <path key={i} d={`M${x.toFixed(2)} ${y.toFixed(2)}v21`} opacity=".35" />
            })}
            <ellipse cx="150" cy="153" rx="69" ry="21" fill="#e2e5dc" />
            <ellipse cx="150" cy="153" rx="60" ry="16" fill="none" opacity=".35" />
            <path d="m150 150 40-10" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>
        {anchors.map(([x, y], i) => {
          const labelY = 67 + i * 77
          return <g key={parts[i]} fill="currentColor">
            <path d={`M${x} ${y} L267 ${labelY}h12`} fill="none" stroke="currentColor" opacity=".55" />
            <circle cx={x} cy={y} r="2.5" fill={accent} />
            <text x="285" y={labelY + 4} fontSize="13">{parts[i]}</text>
          </g>
        })}
      </svg>
      <div className="flex items-center gap-4 border-t px-5 py-3 text-sm" style={{ accentColor: accent }}>
        {reduced ? [0, 100].map((value) => <button key={value} type="button" className="min-h-11 rounded-md border px-4"
          aria-pressed={step === value / 100} onClick={() => setPosition(value)}>{value ? "展开" : "合拢"}</button>) :
          <><label htmlFor={id}>拆解</label><input id={id} type="range" min="0" max="100" value={position}
            className="h-11 min-w-0 flex-1" onChange={(e) => setPosition(e.target.valueAsNumber)} />
          <output htmlFor={id} className="w-12 text-right font-mono">{position}%</output></>}
      </div>
    </section>
  )
}
