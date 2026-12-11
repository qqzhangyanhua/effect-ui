"use client"

import { useState } from "react"

export interface StereoPhaseScopeProps {
  color?: string
  angle?: number
  showMix?: boolean
  className?: string
}

const steps = 96

function wave(phase: number) {
  const phi = phase * Math.PI / 180
  return Array.from({ length: steps }, (_, i) => {
    const t = (i / (steps - 1)) * Math.PI * 2
    const left = Math.sin(t)
    const right = Math.sin(t + phi)
    return { left, right, mix: (left + right) / 2 }
  })
}

function xyKind(phase: number) {
  const wrapped = ((phase % 360) + 360) % 360
  if (wrapped <= 8 || wrapped >= 352) return "slash"
  if (Math.abs(wrapped - 180) <= 8) return "backslash"
  if (Math.abs(wrapped - 90) <= 8 || Math.abs(wrapped - 270) <= 8) return "circle"
  return "ellipse"
}

export function StereoPhaseScope({ color = "#6aa4c8", angle = 0, showMix = true, className }: StereoPhaseScopeProps) {
  const [held, setHeld] = useState<number | null>(null)
  const phase = held ?? angle
  const samples = wave(phase)
  const mixPeak = samples.reduce((max, item) => Math.max(max, Math.abs(item.mix)), 0)
  const xy = samples.map((item) => `${90 + item.left * 58},${104 - item.right * 58}`).join(" ")
  const mix = samples.map((item, i) => `${210 + i * 130 / (steps - 1)},${104 - item.mix * 52}`).join(" ")

  return (
    <section aria-label="双声道相位" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">双声道相位</h3>
        <output className="text-sm text-muted-foreground">相位 {Math.round(phase)}° · 单声道峰值 {mixPeak.toFixed(2)}</output>
      </div>
      <div className="mb-3 flex flex-wrap gap-1">
        {([0, 90, 180] as const).map((value) => (
          <button key={value} type="button" aria-pressed={Math.round(phase) === value} onClick={() => setHeld(value)}
            className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">{value}°</button>
        ))}
      </div>
      <svg role="img" data-phase={phase} data-mix-peak={mixPeak.toFixed(3)} data-xy={xyKind(phase)}
        aria-label={`相位差 ${Math.round(phase)} 度，单声道峰值 ${mixPeak.toFixed(2)}`}
        viewBox="0 0 360 210" className="block w-full rounded-xl bg-[#1c2228]">
        <rect x="24" y="38" width="132" height="132" fill="#14191e" stroke="#3d454c" />
        <path d="M90 38V170M24 104H156" stroke="#2a3238" />
        <polyline points={xy} fill="none" stroke={color} strokeWidth="1.6" />
        <text x="90" y="28" textAnchor="middle" fontSize="11" fill="#9aa3ab">XY</text>
        {showMix && (
          <g>
            <rect x="204" y="38" width="140" height="132" fill="#14191e" stroke="#3d454c" />
            <path d="M204 104H344" stroke="#2a3238" />
            <polyline points={mix} fill="none" stroke="#d4a24c" strokeWidth="1.6" />
            <text x="274" y="28" textAnchor="middle" fontSize="11" fill="#9aa3ab">单声道</text>
          </g>
        )}
      </svg>
      <label className="mt-3 flex items-center gap-3 text-sm">
        相位
        <input aria-label="相位差" type="range" min={0} max={180} value={phase}
          onChange={(event) => setHeld(event.currentTarget.valueAsNumber)} className="h-11 min-w-0 flex-1 accent-primary" />
        <span aria-hidden="true" className="w-10 text-right font-mono tabular-nums">{Math.round(phase)}°</span>
      </label>
    </section>
  )
}
