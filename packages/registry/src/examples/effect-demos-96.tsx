"use client"

import { KnobExplodedView } from "../effects/knob-exploded-view"
import { WordClockCaption } from "../effects/word-clock-caption"
import { SnapshotRankBars } from "../effects/snapshot-rank-bars"
import { SlitScanPrint } from "../effects/slit-scan-print"
import { PinnedClothPrint } from "../effects/pinned-cloth-print"

export function KnobExplodedViewDemo({
  gap = 54,
  showAxis = true,
  color,
}: {
  gap?: number
  showAxis?: boolean
  color?: string
} = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-12">
      <KnobExplodedView gap={gap} showAxis={showAxis} color={color} />
    </div>
  )
}

export function WordClockCaptionDemo({
  title = "听读练习",
  fontSize = 38,
  color,
}: {
  title?: string
  fontSize?: number
  color?: string
} = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-12">
      <WordClockCaption title={title} fontSize={fontSize} color={color} />
    </div>
  )
}

export function SnapshotRankBarsDemo({
  title = "文具销量",
  duration = 650,
  color,
}: {
  title?: string
  duration?: number
  color?: string
} = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-12">
      <SnapshotRankBars title={title} duration={duration} color={color} />
    </div>
  )
}

export function SlitScanPrintDemo({
  bands = 14,
  duration = 4800,
  color,
}: {
  bands?: number
  duration?: number
  color?: string
} = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-12">
      <SlitScanPrint bands={bands} duration={duration} color={color} />
    </div>
  )
}

export function PinnedClothPrintDemo({
  threadSpacing = 3,
  lift = 0.7,
  color,
}: {
  threadSpacing?: number
  lift?: number
  color?: string
} = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-12">
      <PinnedClothPrint threadSpacing={threadSpacing} lift={lift} color={color} />
    </div>
  )
}
