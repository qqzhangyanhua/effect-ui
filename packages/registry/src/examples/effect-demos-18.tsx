"use client"

import { useState } from "react"

import { FireworksShow } from "../effects/fireworks-show"
import { ImageTubeScroll } from "../effects/image-tube-scroll"
import { ParticleHourglass } from "../effects/particle-hourglass"
import { WobbleLineCursor } from "../effects/wobble-line-cursor"
import { DepthFogGallery } from "../sections/depth-fog-gallery"
import { PlanCompareTable } from "../sections/plan-compare-table"
import { TelescopeZoomScroll } from "../sections/telescope-zoom-scroll"

export function ImageTubeScrollDemo({
  radius = 1.35,
  speed,
  intensity,
}: {
  radius?: number
  speed?: number
  intensity?: number
} = {}) {
  return <ImageTubeScroll className="w-full" radius={radius} speed={speed} intensity={intensity} />
}

export function DepthFogGalleryDemo() {
  return <DepthFogGallery className="w-full" />
}

export function FireworksShowDemo({ colors, auto, intensity }: { colors?: string[]; auto?: boolean; intensity?: number } = {}) {
  return <FireworksShow className="w-full" colors={colors} auto={auto} intensity={intensity} />
}

export function WobbleLineCursorDemo({
  lines = 5,
  speed,
  intensity,
  color,
}: {
  lines?: number
  speed?: number
  intensity?: number
  color?: string
} = {}) {
  return <WobbleLineCursor className="w-full" lines={lines} speed={speed} intensity={intensity} color={color} />
}
export function TelescopeZoomScrollDemo() {
  return <TelescopeZoomScroll className="w-full" />
}

export function ParticleHourglassDemo({
  count,
  colors,
  speed,
  size,
  gap,
}: {
  count?: number
  colors?: string[]
  speed?: number
  size?: number
  gap?: number
} = {}) {
  const [progress, setProgress] = useState(0.35)
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-3 text-sm">
        进度
        <input aria-label="沙漏进度" type="range" min={0} max={1} step={0.01} value={progress} onChange={(event) => setProgress(Number(event.target.value))} />
      </label>
      <ParticleHourglass progress={progress} count={count} colors={colors} speed={speed} size={size} gap={gap} />
    </div>
  )
}

export function PlanCompareTableDemo() {
  return <PlanCompareTable className="w-full" />
}
