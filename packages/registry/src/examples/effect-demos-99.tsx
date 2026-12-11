"use client"

import { DollyZoomStage, type DollyZoomStageProps } from "../effects/dolly-zoom-stage"
import { EuclideanRhythmRings, type EuclideanRhythmRingsProps } from "../effects/euclidean-rhythm-rings"
import { OnionSkinScrub, type OnionSkinScrubProps } from "../effects/onion-skin-scrub"

export function DollyZoomStageDemo({ color, showTiles, showGuides }: DollyZoomStageProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <DollyZoomStage color={color} showTiles={showTiles} showGuides={showGuides} />
    </div>
  )
}

export function EuclideanRhythmRingsDemo({ color, interval, size }: EuclideanRhythmRingsProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <EuclideanRhythmRings color={color} interval={interval} size={size} />
    </div>
  )
}

export function OnionSkinScrubDemo({ color, showOnion, size }: OnionSkinScrubProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <OnionSkinScrub color={color} showOnion={showOnion} size={size} />
    </div>
  )
}
