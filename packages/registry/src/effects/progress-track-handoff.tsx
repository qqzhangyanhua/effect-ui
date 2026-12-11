"use client"

import { useId, useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export type ProgressHandoffStatus = "preparing" | "progress" | "complete"

export interface ProgressTrackHandoffProps {
  status?: ProgressHandoffStatus
  value?: number
  max?: number
  unit?: string
  preparingLabel?: string
  progressLabel?: string
  completeLabel?: string
  duration?: number
  size?: number
  color?: string
  className?: string
}

const SWEEP_STYLE = `
@keyframes progress-track-handoff-sweep {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(310%); }
}
`

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function ProgressTrackHandoff({
  status = "preparing",
  value,
  max = 100,
  unit = "页",
  preparingLabel = "正在准备",
  progressLabel = "已生成",
  completeLabel = "报告已生成",
  duration = 240,
  size = 10,
  color,
  className,
}: ProgressTrackHandoffProps) {
  const reduced = usePrefersReducedMotion()
  const id = useId()

  const safeMax = Number.isFinite(max) && max > 0 ? max : 100
  const hasKnownValue = typeof value === "number" && Number.isFinite(value)
  const effectiveStatus: ProgressHandoffStatus =
    status === "complete" ? "complete" : status === "progress" && hasKnownValue ? "progress" : "preparing"

  const knownValue =
    effectiveStatus === "complete"
      ? safeMax
      : effectiveStatus === "progress"
        ? clamp(value as number, 0, safeMax)
        : undefined

  // 从不确定准备态收到首个有效值时直接落位到真实比例，避免用游移色块插值冒充已完成量。
  const [prevStatus, setPrevStatus] = useState<ProgressHandoffStatus>(effectiveStatus)
  const [prevValue, setPrevValue] = useState<number | undefined>(knownValue)
  const [directHandoff, setDirectHandoff] = useState(false)

  if (prevStatus !== effectiveStatus) {
    setDirectHandoff(prevStatus === "preparing" && effectiveStatus === "progress")
    setPrevStatus(effectiveStatus)
    setPrevValue(knownValue)
  } else if (prevValue !== knownValue) {
    setDirectHandoff(false)
    setPrevValue(knownValue)
  }

  const ratio = knownValue === undefined ? 0 : knownValue / safeMax
  const percent = Math.round(ratio * 100)
  const trackHeight = Math.max(6, Math.round(size))
  const accent = color ?? "var(--primary)"
  const fillTransitionMs =
    reduced || directHandoff ? "0ms" : `${Math.max(0, Math.round(duration))}ms`

  const formattedKnown =
    knownValue === undefined ? "" : Number.isInteger(knownValue) ? String(knownValue) : knownValue.toFixed(1)
  const formattedMax = Number.isInteger(safeMax) ? String(safeMax) : safeMax.toFixed(1)

  const statusText =
    effectiveStatus === "complete"
      ? completeLabel
      : effectiveStatus === "progress"
        ? `${progressLabel} ${formattedKnown} / ${formattedMax} ${unit}`.trim()
        : preparingLabel

  const readoutText =
    effectiveStatus === "complete"
      ? "100%"
      : effectiveStatus === "progress"
        ? `${percent}%`
        : null

  return (
    <section
      aria-label="同轨进度接力"
      data-slot="progress-track-handoff"
      data-state={effectiveStatus}
      data-indeterminate={effectiveStatus === "preparing" ? "true" : "false"}
      data-handoff={directHandoff ? "direct" : "steady"}
      data-motion={reduced ? "reduced" : "normal"}
      className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}
    >
      <style>{SWEEP_STYLE}</style>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex size-5 items-center justify-center rounded-full border text-xs font-semibold"
            style={
              effectiveStatus === "complete"
                ? { backgroundColor: accent, borderColor: accent, color: "var(--primary-foreground)" }
                : { borderColor: accent, color: accent }
            }
          >
            {effectiveStatus === "complete" ? (
              <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2.2 6.3L4.8 8.8L9.8 3.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <span
                className="size-2 rounded-full"
                style={{
                  backgroundColor: accent,
                  opacity: effectiveStatus === "preparing" ? 0.55 : 1,
                }}
              />
            )}
          </span>
          <output id={`${id}-status`} aria-live="polite" className="text-sm font-medium text-foreground">
            {statusText}
          </output>
        </div>

        {readoutText !== null ? (
          <span
            data-progress-readout=""
            className="font-mono text-xs font-medium text-foreground tabular-nums"
          >
            {readoutText}
          </span>
        ) : null}
      </div>

      {/* 同一轨道容器：三种状态始终占据同一位置和尺寸 */}
      <div
        data-track=""
        className="relative w-full overflow-hidden rounded-full border border-border/80 bg-muted"
        style={{ height: `${trackHeight}px` }}
      >
        {/* 原生 <progress>：准备中省略 value，已知进度（含 0）和完成状态传入真实 value */}
        <progress
          aria-labelledby={`${id}-status`}
          max={safeMax}
          value={knownValue}
          className="sr-only"
        />

        {effectiveStatus === "preparing" ? (
          reduced ? (
            <div
              aria-hidden="true"
              data-preparing-static=""
              className="absolute inset-0 motion-reduce:animate-none"
              style={{
                backgroundImage: `repeating-linear-gradient(135deg, color-mix(in oklch, ${accent} 32%, transparent) 0 10px, transparent 10px 20px)`,
              }}
            />
          ) : (
            <div
              aria-hidden="true"
              data-preparing-sweep=""
              className="absolute inset-y-0 left-0 w-1/3 rounded-full motion-reduce:animate-none"
              style={{
                background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                opacity: 0.72,
                animation: "progress-track-handoff-sweep 1.35s ease-in-out infinite",
              }}
            />
          )
        ) : (
          <div
            aria-hidden="true"
            data-progress-fill=""
            className="h-full rounded-full transition-[width] ease-out motion-reduce:transition-none"
            style={{
              width: `${ratio * 100}%`,
              backgroundColor: accent,
              transitionDuration: fillTransitionMs,
            }}
          />
        )}
      </div>
    </section>
  )
}
