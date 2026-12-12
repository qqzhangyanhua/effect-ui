"use client"

import * as React from "react"
import { motion } from "motion/react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/cn"

export interface ShimmerButtonProps extends React.ComponentProps<"button"> {
  /** 扫光周期时长（毫秒）。 */
  duration?: number
  /** 斜光不透明度强度（0 到 1）。 */
  intensity?: number
  /** 光带倾斜角度（度）。 */
  angle?: number
  /** 静止时是否持续周期性扫光。 */
  loop?: boolean
  /** 斜光颜色。不传时跟随按钮前景 token。 */
  color?: string
}

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

export function ShimmerButton({
  className,
  style,
  children,
  disabled,
  duration = 2200,
  intensity = 0.45,
  angle = 20,
  loop = true,
  color,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onPointerEnter,
  onFocus,
  onBlur,
  ...props
}: ShimmerButtonProps) {
  const reduced = usePrefersReducedMotion()
  const pointerDownRef = React.useRef(false)
  const flashTimerRef = React.useRef<number | undefined>(undefined)
  const nextFlashIdRef = React.useRef(0)
  const [flashId, setFlashId] = React.useState<number | null>(null)

  const safeDuration = Number.isFinite(duration) ? clamp(Math.round(duration), 400, 6000) : 2200
  const safeIntensity = clamp(intensity, 0, 1)
  const safeAngle = clamp(angle, 0, 45)
  const canAnimate = !disabled && !reduced && safeIntensity > 0

  const [prevCanAnimate, setPrevCanAnimate] = React.useState(canAnimate)
  if (prevCanAnimate !== canAnimate) {
    setPrevCanAnimate(canAnimate)
    if (!canAnimate) setFlashId(null)
  }

  const shortDurationMs = Math.round(clamp(safeDuration * 0.34, 360, 760))
  const ambientSweepSec = clamp((safeDuration / 1000) * 0.48, 0.45, 1.5)
  const ambientPauseSec = Math.max(0.25, safeDuration / 1000 - ambientSweepSec)

  const clearFlashTimer = React.useCallback(() => {
    if (flashTimerRef.current === undefined) return
    window.clearTimeout(flashTimerRef.current)
    flashTimerRef.current = undefined
  }, [])

  React.useEffect(() => {
    if (!canAnimate) clearFlashTimer()
    return clearFlashTimer
  }, [canAnimate, clearFlashTimer])

  const triggerShortSweep = React.useCallback(() => {
    if (!canAnimate) return
    clearFlashTimer()
    const id = ++nextFlashIdRef.current
    setFlashId(id)
    flashTimerRef.current = window.setTimeout(() => {
      flashTimerRef.current = undefined
      setFlashId((current) => (current === id ? null : current))
    }, shortDurationMs + 60)
  }, [canAnimate, clearFlashTimer, shortDurationMs])

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    pointerDownRef.current = true
    onPointerDown?.(event)
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    pointerDownRef.current = false
    onPointerUp?.(event)
  }

  const handlePointerCancel = (event: React.PointerEvent<HTMLButtonElement>) => {
    pointerDownRef.current = false
    onPointerCancel?.(event)
  }

  const handlePointerEnter = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerEnter?.(event)
    if (event.pointerType === "touch") return
    triggerShortSweep()
  }

  const handleFocus = (event: React.FocusEvent<HTMLButtonElement>) => {
    onFocus?.(event)
    const fromPointer = pointerDownRef.current
    pointerDownRef.current = false
    if (fromPointer) return
    triggerShortSweep()
  }

  const handleBlur = (event: React.FocusEvent<HTMLButtonElement>) => {
    pointerDownRef.current = false
    onBlur?.(event)
  }

  const activeFlashId = canAnimate ? flashId : null
  const showAmbient = canAnimate && loop
  const beamGradient =
    "linear-gradient(90deg, transparent 0%, var(--shimmer-color, var(--primary-foreground)) 50%, transparent 100%)"
  const flashOpacity = Math.min(1, safeIntensity * 1.25)

  const rootStyle = {
    ...style,
    ...(color ? { "--shimmer-color": color } : {}),
  } as React.CSSProperties

  return (
    <button
      disabled={disabled}
      data-slot="shimmer-button"
      data-shimmer={showAmbient || activeFlashId !== null ? "active" : "idle"}
      data-motion={reduced ? "reduced" : "normal"}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onPointerEnter={handlePointerEnter}
      onFocus={handleFocus}
      onBlur={handleBlur}
      style={rootStyle}
      className={cn(
        "relative isolate inline-flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-5 text-sm font-medium whitespace-nowrap text-primary-foreground shadow-xs select-none outline-none",
        "transition-[transform,filter,background-color] duration-150 hover:brightness-105 active:scale-[0.98]",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        "motion-reduce:transition-none motion-reduce:active:scale-100",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-shimmer-layer=""
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] motion-reduce:hidden"
      >
        {showAmbient ? (
          <motion.span
            key={`ambient-${safeDuration}-${safeAngle}`}
            data-shimmer-ambient=""
            initial={{ x: "-220%", skewX: -safeAngle, opacity: safeIntensity }}
            animate={{ x: "360%", skewX: -safeAngle, opacity: safeIntensity }}
            transition={{
              duration: ambientSweepSec,
              repeat: Infinity,
              repeatDelay: ambientPauseSec,
              ease: "easeInOut",
            }}
            style={{ backgroundImage: beamGradient }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[44%] will-change-transform motion-reduce:hidden"
          />
        ) : null}
        {activeFlashId !== null ? (
          <motion.span
            key={`flash-${activeFlashId}`}
            data-shimmer-flash=""
            initial={{ x: "-220%", skewX: -safeAngle, opacity: flashOpacity }}
            animate={{ x: "360%", skewX: -safeAngle, opacity: [flashOpacity, flashOpacity, 0] }}
            transition={{
              duration: shortDurationMs / 1000,
              ease: [0.22, 1, 0.36, 1],
            }}
            onAnimationComplete={() => {
              clearFlashTimer()
              setFlashId((current) => (current === activeFlashId ? null : current))
            }}
            style={{ backgroundImage: beamGradient }}
            className="pointer-events-none absolute inset-y-0 left-0 w-[44%] will-change-transform motion-reduce:hidden"
          />
        ) : null}
      </span>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  )
}
