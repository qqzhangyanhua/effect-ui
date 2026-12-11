"use client"

import { CycloidTraceStage, type CycloidTraceStageProps } from "../effects/cycloid-trace-stage"
import { ProjectionDistortionMorph, type ProjectionDistortionMorphProps } from "../effects/projection-distortion-morph"
import { StereoPhaseScope, type StereoPhaseScopeProps } from "../effects/stereo-phase-scope"

export function StereoPhaseScopeDemo({ color, angle, showMix }: StereoPhaseScopeProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <StereoPhaseScope color={color} angle={angle} showMix={showMix} />
    </div>
  )
}

export function ProjectionDistortionMorphDemo({ color, showGrid, showCircles }: ProjectionDistortionMorphProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <ProjectionDistortionMorph color={color} showGrid={showGrid} showCircles={showCircles} />
    </div>
  )
}

export function CycloidTraceStageDemo({ color, size, showWheel }: CycloidTraceStageProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <CycloidTraceStage color={color} size={size} showWheel={showWheel} />
    </div>
  )
}
