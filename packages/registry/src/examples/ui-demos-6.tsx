"use client"

import { LatticeLoader } from "../ui/lattice-loader"
import { PulseHeart } from "../ui/pulse-heart"
import { WarmTooltip } from "../ui/warm-tooltip"

export function PulseHeartDemo({
  size = 28,
  color = "#e11d48",
  burst = 8,
  duration,
  scale,
}: {
  size?: number
  color?: string
  burst?: number
  duration?: number
  scale?: number
} = {}) {
  return (
    <div className="flex items-center justify-center p-10">
      <PulseHeart size={size} color={color} burst={burst} duration={duration} scale={scale} />
    </div>
  )
}

export function LatticeLoaderDemo({
  rows = 4,
  cols = 4,
  speed = 1,
  color = "#2563eb",
  size,
  gap,
}: {
  rows?: number
  cols?: number
  speed?: number
  color?: string
  size?: number
  gap?: number
} = {}) {
  return (
    <div className="flex items-center justify-center p-10">
      <LatticeLoader rows={rows} cols={cols} speed={speed} color={color} size={size} gap={gap} />
    </div>
  )
}

export function WarmTooltipDemo({
  delay = 200,
  side = "top",
  glow = true,
  intensity,
}: {
  delay?: number
  side?: "top" | "right" | "bottom" | "left"
  glow?: boolean
  intensity?: number
} = {}) {
  return (
    <div className="flex items-center justify-center p-16">
      <WarmTooltip content="软光提示" delay={delay} side={side} glow={glow} intensity={intensity}>
        <button type="button" className="rounded-md border px-3 py-1.5 text-sm">
          悬停查看
        </button>
      </WarmTooltip>
    </div>
  )
}
