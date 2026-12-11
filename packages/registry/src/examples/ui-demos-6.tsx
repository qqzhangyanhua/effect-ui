"use client"

import { LatticeLoader } from "../ui/lattice-loader"
import { PulseHeart } from "../ui/pulse-heart"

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
