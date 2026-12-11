"use client"

import { EasingTrackCompare } from "../effects/easing-track-compare"
import { MoireScreenPrint } from "../effects/moire-screen-print"

export function EasingTrackCompareDemo({
  duration = 1800,
  size = 14,
  color,
}: {
  duration?: number
  size?: number
  color?: string
} = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <EasingTrackCompare duration={duration} size={size} color={color} />
    </div>
  )
}

export function MoireScreenPrintDemo({
  gap = 11,
  duration = 180,
  color,
}: {
  gap?: number
  duration?: number
  color?: string
} = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <MoireScreenPrint gap={gap} duration={duration} color={color} />
    </div>
  )
}
