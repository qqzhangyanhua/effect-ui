"use client"

import { useState } from "react"
import {
  ProgressTrackHandoff,
  type ProgressHandoffStatus,
  type ProgressTrackHandoffProps,
} from "../effects/progress-track-handoff"
import {
  ResponsiveCropPreview,
  type ResponsiveCropPreviewProps,
} from "../effects/responsive-crop-preview"
import {
  TwoInkRegistration,
  type TwoInkRegistrationProps,
} from "../effects/two-ink-registration"

export function ResponsiveCropPreviewDemo({
  aspect = "9:16",
  showGrid = true,
  duration = 220,
  color,
}: ResponsiveCropPreviewProps = {}) {
  return (
    <div className="w-full max-w-2xl px-4 py-10">
      <ResponsiveCropPreview
        aspect={aspect}
        showGrid={showGrid}
        duration={duration}
        color={color}
      />
    </div>
  )
}

const HANDOFF_STAGES: readonly {
  id: string
  label: string
  status: ProgressHandoffStatus
  value?: number
}[] = [
  { id: "preparing", label: "正在准备", status: "preparing", value: undefined },
  { id: "zero", label: "已知 0 / 100", status: "progress", value: 0 },
  { id: "mid", label: "40 / 100 页", status: "progress", value: 40 },
  { id: "near", label: "80 / 100 页", status: "progress", value: 80 },
  { id: "complete", label: "报告已生成", status: "complete", value: 100 },
]

export function ProgressTrackHandoffDemo({
  status = "preparing",
  value = 40,
  duration = 240,
  size = 10,
  color,
}: ProgressTrackHandoffProps = {}) {
  const controlKey = `${status}:${value}`
  const [seenKey, setSeenKey] = useState(controlKey)
  const [override, setOverride] = useState<{
    status: ProgressHandoffStatus
    value?: number
  } | null>(null)

  if (seenKey !== controlKey) {
    setSeenKey(controlKey)
    setOverride(null)
  }

  const activeStatus = override ? override.status : status
  const activeValue = override
    ? override.value
    : status === "progress"
      ? value
      : undefined

  return (
    <div className="w-full max-w-xl space-y-3 px-4 py-10">
      <ProgressTrackHandoff
        status={activeStatus}
        value={activeValue}
        duration={duration}
        size={size}
        color={color}
      />
      <div className="rounded-xl border bg-muted/35 p-3">
        <p className="mb-2 text-xs text-muted-foreground">
          演示控制（正式组件由调用方驱动；准备中省略原生 value，收到首个有效值直接落位）
        </p>
        <div className="flex flex-wrap gap-1.5">
          {HANDOFF_STAGES.map((stage) => {
            const selected =
              activeStatus === stage.status &&
              (stage.status !== "progress" || activeValue === stage.value)
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  setOverride({ status: stage.status, value: stage.value })
                }
                className="min-h-11 rounded-full border bg-card px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background motion-reduce:transition-none"
              >
                {stage.label}
              </button>
            )
          })}
        </div>
        {activeStatus === "progress" ? (
          <label className="mt-2.5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="shrink-0">推进页数</span>
            <input
              type="range"
              aria-label="演示已生成页数"
              min={0}
              max={100}
              step={1}
              value={activeValue ?? 0}
              onChange={(event) =>
                setOverride({
                  status: "progress",
                  value: event.currentTarget.valueAsNumber,
                })
              }
              className="h-11 min-w-0 flex-1 accent-primary"
            />
            <span
              aria-hidden="true"
              className="w-12 text-right font-mono tabular-nums"
            >
              {activeValue ?? 0} / 100
            </span>
          </label>
        ) : null}
      </div>
    </div>
  )
}

export function TwoInkRegistrationDemo({
  colors,
  showMarks = true,
  size = 12,
  duration = 180,
}: TwoInkRegistrationProps = {}) {
  return (
    <div className="w-full max-w-xl px-4 py-10">
      <TwoInkRegistration
        colors={colors}
        showMarks={showMarks}
        size={size}
        duration={duration}
      />
    </div>
  )
}
