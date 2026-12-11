"use client"

import { useState } from "react"

export interface OnionSkinScrubProps {
  color?: string
  showOnion?: boolean
  size?: number
  className?: string
}

const poses = [
  { label: "顶点", x: 180, y: 46, rx: 18, ry: 18 },
  { label: "下落", x: 180, y: 86, rx: 18, ry: 18 },
  { label: "触地", x: 180, y: 132, rx: 26, ry: 11 },
  { label: "起跳", x: 180, y: 88, rx: 13, ry: 23 },
  { label: "上升", x: 180, y: 60, rx: 16, ry: 20 },
  { label: "顶点", x: 180, y: 46, rx: 18, ry: 18 },
] as const

export function OnionSkinScrub({ color = "#e08a3c", showOnion = true, size = 18, className }: OnionSkinScrubProps) {
  const [index, setIndex] = useState(0)
  const [overlay, setOverlay] = useState(true)
  const onion = showOnion && overlay
  const pose = poses[index]!
  const scale = size / 18
  const ghost = (at: number, kind: "prev" | "next") => {
    const frame = poses[at]
    if (!onion || !frame) return null
    return (
      <ellipse data-skin={kind} cx={frame.x} cy={frame.y} rx={frame.rx * scale} ry={frame.ry * scale}
        fill="none" stroke={kind === "prev" ? "#6f8f9a" : "#c45c6a"} strokeWidth="1.8"
        strokeDasharray={kind === "prev" ? "5 3" : "2 3"} />
    )
  }

  return (
    <section aria-label="逐帧叠影" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">逐帧叠影</h3>
        <button type="button" aria-pressed={onion} onClick={() => setOverlay((value) => !value)}
          className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">叠影</button>
      </div>
      <svg role="img" data-frame={index} aria-label={`第 ${index + 1} 帧，${pose.label}${onion ? "，前后叠影" : ""}`}
        viewBox="0 0 360 210" className="block w-full rounded-xl bg-[#ece6da]">
        <rect x="24" y="154" width="312" height="18" rx="3" fill="#b7a78d" />
        <path d="M24 154h312" stroke="#8c7b66" />
        {ghost(index - 1, "prev")}
        {ghost(index + 1, "next")}
        <ellipse data-skin="current" cx={pose.x} cy={pose.y} rx={pose.rx * scale} ry={pose.ry * scale}
          fill={color} stroke="#4a3d32" strokeWidth="1.4" />
        <text x="180" y="192" textAnchor="middle" fontSize="12" fill="#4a3d32">{index + 1} / {poses.length} · {pose.label}</text>
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}
          className="min-h-11 rounded-full border px-4 text-sm disabled:opacity-40">上一帧</button>
        <button type="button" disabled={index === poses.length - 1} onClick={() => setIndex((value) => value + 1)}
          className="min-h-11 rounded-full border px-4 text-sm disabled:opacity-40">下一帧</button>
        <label className="flex min-w-40 flex-1 items-center gap-3 text-sm">
          帧
          <input aria-label="当前帧" type="range" min={0} max={poses.length - 1} value={index}
            onChange={(event) => setIndex(event.currentTarget.valueAsNumber)} className="h-11 min-w-0 flex-1 accent-primary" />
        </label>
      </div>
    </section>
  )
}
