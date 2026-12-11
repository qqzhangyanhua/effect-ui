"use client"

import { IridescentEdgeCard } from "../effects/iridescent-edge-card"
import { ScratchLineField } from "../effects/scratch-line-field"
import { ScrubFogClear } from "../effects/scrub-fog-clear"

export function ScratchLineFieldDemo({
  threshold = 0.45,
  brush = 28,
  pace = 1,
}: {
  threshold?: number
  brush?: number
  pace?: number
} = {}) {
  return (
    <div className="w-full max-w-md px-6 py-10">
      <ScratchLineField threshold={threshold} brush={brush} pace={pace} />
    </div>
  )
}

export function ScrubFogClearDemo({
  blur = 12,
  threshold = 0.4,
  brush = 36,
}: {
  blur?: number
  threshold?: number
  brush?: number
} = {}) {
  return (
    <div className="w-full max-w-md px-6 py-10">
      <ScrubFogClear blur={blur} threshold={threshold} brush={brush} />
    </div>
  )
}

export function IridescentEdgeCardDemo({
  intensity = 0.75,
  pace = 1,
  thickness = 3,
}: {
  intensity?: number
  pace?: number
  thickness?: number
} = {}) {
  return (
    <div className="w-full max-w-sm px-6 py-10">
      <IridescentEdgeCard intensity={intensity} pace={pace} thickness={thickness} />
    </div>
  )
}
