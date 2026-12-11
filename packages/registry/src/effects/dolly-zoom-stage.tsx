"use client"

import { useState } from "react"

export interface DollyZoomStageProps {
  color?: string
  showTiles?: boolean
  showGuides?: boolean
  className?: string
}

const subjectZ = 100
const doorZ = 188
const camFar = 8
const camNear = 74

function camZ(progress: number) {
  return camFar + (camNear - camFar) * progress / 100
}

function scaleAt(z: number, progress: number) {
  return (subjectZ - camZ(progress)) / (z - camZ(progress))
}

export function DollyZoomStage({ color = "#d4a24c", showTiles = true, showGuides = true, className }: DollyZoomStageProps) {
  const [progress, setProgress] = useState(0)
  const doorScale = scaleAt(doorZ, progress)
  const doorW = 220 * doorScale
  const doorH = 268 * doorScale
  const doorX = 180 - doorW / 2
  const doorY = 90 - doorH * 0.42
  const doorBottom = doorY + doorH
  const signH = 48

  return (
    <section aria-label="滑动变焦" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">滑动变焦</h3>
        <div className="flex gap-1">
          {([{ label: "远", value: 0 }, { label: "近", value: 100 }] as const).map((item) => (
            <button key={item.label} type="button" aria-pressed={progress === item.value} onClick={() => setProgress(item.value)}
              className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">{item.label}</button>
          ))}
        </div>
      </div>
      <svg role="img" data-sign-height={signH} data-door-width={doorW.toFixed(2)}
        aria-label={`走廊标牌高度固定，机位 ${progress}%`} viewBox="0 0 360 210"
        className="block w-full rounded-xl">
        <rect width="360" height="210" fill="#d8cfc2" />
        <polygon points={`8,8 352,8 ${doorX + doorW},${doorY} ${doorX},${doorY}`} fill="#cfc3b3" />
        <polygon points={`8,8 ${doorX},${doorY} ${doorX},${doorBottom} 8,202`} fill="#b7a894" />
        <polygon points={`352,8 352,202 ${doorX + doorW},${doorBottom} ${doorX + doorW},${doorY}`} fill="#a89884" />
        <polygon points={`8,202 352,202 ${doorX + doorW},${doorBottom} ${doorX},${doorBottom}`} fill="#7d6b56" />
        {showTiles && Array.from({ length: 6 }, (_, i) => {
          const t = (i + 1) / 7
          const y = 202 + (doorBottom - 202) * t
          const left = 8 + (doorX - 8) * t
          const right = 352 + (doorX + doorW - 352) * t
          return <path key={i} d={`M${left} ${y}H${right}`} stroke="#c4b49a" strokeWidth=".8" />
        })}
        <rect x={doorX} y={doorY} width={doorW} height={doorH} fill="#6d5a48" stroke="#4a3d32" strokeWidth="1.2" />
        <rect x={doorX + doorW * .18} y={doorY + doorH * .12} width={doorW * .28} height={doorH * .42} fill="#8aa4b8" />
        <rect x={doorX + doorW * .54} y={doorY + doorH * .12} width={doorW * .28} height={doorH * .42} fill="#7f98ab" />
        <rect x={doorX + doorW * .18} y={doorY + doorH * .62} width={doorW * .64} height={doorH * .26} fill="#5b4a3b" />
        {showGuides && <g stroke={color} strokeDasharray="4 3" strokeWidth="1">
          <path d={`M18 ${118 - signH / 2}H342`} />
          <path d={`M18 ${118 + signH / 2}H342`} />
        </g>}
        <path d="M180 202V142" stroke="#4a3d32" strokeWidth="3" />
        <g transform="translate(180 118)">
          <rect x="-36" y={-signH / 2} width="72" height={signH} rx="3" fill={color} stroke="#4a3d32" strokeWidth="1.2" />
          <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill="#2c241c">出口</text>
        </g>
      </svg>
      <label className="mt-3 flex items-center gap-3 text-sm">
        机位
        <input aria-label="机位" type="range" min={0} max={100} value={progress} aria-valuetext={`机位 ${progress}%`}
          onChange={(event) => setProgress(event.currentTarget.valueAsNumber)} className="h-11 min-w-0 flex-1 accent-primary" />
        <span aria-hidden="true" className="w-10 text-right font-mono tabular-nums">{progress}%</span>
      </label>
    </section>
  )
}
