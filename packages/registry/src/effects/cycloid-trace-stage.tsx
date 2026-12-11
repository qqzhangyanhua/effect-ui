"use client"

import { useState } from "react"

export interface CycloidTraceStageProps {
  color?: string
  size?: number
  showWheel?: boolean
  className?: string
}

function point(radius: number, theta: number) {
  return {
    x: radius * (theta - Math.sin(theta)),
    y: radius * (1 - Math.cos(theta)),
  }
}

export function CycloidTraceStage({ color = "#d26a4a", size = 28, showWheel = true, className }: CycloidTraceStageProps) {
  const [progress, setProgress] = useState(0)
  const theta = progress / 100 * Math.PI * 2
  const radius = size
  const originX = 18 + radius
  const ground = 168
  const current = point(radius, theta)
  const centerX = originX + radius * theta
  const centerY = ground - radius
  const tipX = originX + current.x
  const tipY = ground - current.y
  const trail = Array.from({ length: 41 }, (_, i) => {
    const at = theta * i / 40
    const p = point(radius, at)
    return `${originX + p.x},${ground - p.y}`
  }).join(" ")

  return (
    <section aria-label="摆线轨迹" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">摆线轨迹</h3>
        <output className="text-sm text-muted-foreground">转角 {Math.round(progress / 100 * 360)}° · 高度 {current.y.toFixed(1)}</output>
      </div>
      <div className="mb-3 flex flex-wrap gap-1">
        {([{ label: "起点", value: 0 }, { label: "顶点", value: 50 }, { label: "终点", value: 100 }] as const).map((item) => (
          <button key={item.label} type="button" aria-pressed={progress === item.value} onClick={() => setProgress(item.value)}
            className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">{item.label}</button>
        ))}
      </div>
      <svg role="img" data-height={current.y.toFixed(2)} data-travel={current.x.toFixed(2)} data-radius={radius}
        aria-label={`滚动 ${Math.round(progress / 100 * 360)} 度，描点高度 ${current.y.toFixed(1)}`}
        viewBox="0 0 360 210" className="block w-full rounded-xl bg-[#ece6da]">
        <path d={`M16 ${ground}H344`} stroke="#8c7b66" strokeWidth="2" />
        <polyline points={trail} fill="none" stroke={color} strokeWidth="2" />
        {showWheel && (
          <g>
            <circle cx={centerX} cy={centerY} r={radius} fill="#f7f1e6" stroke="#4a3d32" strokeWidth="1.4" />
            <path d={`M${centerX} ${centerY}L${tipX} ${tipY}`} stroke="#4a3d32" strokeWidth="1.4" />
            <circle cx={centerX} cy={centerY} r="3" fill="#4a3d32" />
          </g>
        )}
        <circle cx={tipX} cy={tipY} r="5" fill={color} stroke="#4a3d32" strokeWidth="1.2" />
      </svg>
      <label className="mt-3 flex items-center gap-3 text-sm">
        滚动
        <input aria-label="滚动进度" type="range" min={0} max={100} value={progress}
          onChange={(event) => setProgress(event.currentTarget.valueAsNumber)} className="h-11 min-w-0 flex-1 accent-primary" />
      </label>
    </section>
  )
}
