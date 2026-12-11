"use client"

import { PackageNetFold, type PackageNetFoldProps } from "../effects/package-net-fold"
import { OcclusionLightStage, type OcclusionLightStageProps } from "../effects/occlusion-light-stage"
import { ContourLevelSweep, type ContourLevelSweepProps } from "../effects/contour-level-sweep"

export function PackageNetFoldDemo({ color, showCreases, showLabels }: PackageNetFoldProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <PackageNetFold color={color} showCreases={showCreases} showLabels={showLabels} />
    </div>
  )
}

export function OcclusionLightStageDemo({ color, showPrint, keyStep }: OcclusionLightStageProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <OcclusionLightStage color={color} showPrint={showPrint} keyStep={keyStep} />
    </div>
  )
}

export function ContourLevelSweepDemo({ color, showContours, showSummits }: ContourLevelSweepProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <ContourLevelSweep color={color} showContours={showContours} showSummits={showSummits} />
    </div>
  )
}
