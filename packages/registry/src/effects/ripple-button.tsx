"use client"

import * as React from "react"
import { motion } from "motion/react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/cn"

export interface RippleButtonProps extends React.ComponentProps<"button"> {
  /** 波纹扩散时长（毫秒）。 */
  duration?: number
  /** 波纹起始不透明度（0 到 1）。 */
  intensity?: number
  /** 波纹扩散半径倍率。 */
  scale?: number
  /** 波纹颜色。不传时跟随按钮当前文字色。 */
  color?: string
}

interface RippleWave {
  id: number
  x: string
  y: string
  diameter: number
  origin: "pointer" | "center"
}

const MAX_CONCURRENT_RIPPLES = 8
const FALLBACK_DIAMETER = 160

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

export function RippleButton({
  className,
  style,
  children,
  disabled,
  duration = 560,
  intensity = 0.35,
  scale = 1,
  color,
  onClick,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = React.useState<RippleWave[]>([])
  const nextIdRef = React.useRef(0)
  const timersRef = React.useRef<Map<number, number>>(new Map())
  const reduced = usePrefersReducedMotion()

  const safeDuration = Number.isFinite(duration) ? clamp(Math.round(duration), 0, 2400) : 560
  const safeIntensity = clamp(intensity, 0, 1)
  const safeScale = clamp(scale, 0.5, 2)
  const canRipple = !disabled && !reduced && safeDuration > 0 && safeIntensity > 0

  const [prevCanRipple, setPrevCanRipple] = React.useState(canRipple)
  if (prevCanRipple !== canRipple) {
    setPrevCanRipple(canRipple)
    if (!canRipple) setRipples([])
  }

  const clearRippleTimer = React.useCallback((id: number) => {
    const timer = timersRef.current.get(id)
    if (timer === undefined) return
    window.clearTimeout(timer)
    timersRef.current.delete(id)
  }, [])

  const removeRipple = React.useCallback(
    (id: number) => {
      clearRippleTimer(id)
      setRipples((current) => {
        if (!current.some((item) => item.id === id)) return current
        return current.filter((item) => item.id !== id)
      })
    },
    [clearRippleTimer],
  )

  React.useEffect(() => {
    const timers = timersRef.current
    if (!canRipple) {
      for (const timer of timers.values()) window.clearTimeout(timer)
      timers.clear()
    }
    return () => {
      for (const timer of timers.values()) window.clearTimeout(timer)
      timers.clear()
    }
  }, [canRipple])

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (!canRipple) return

    const rect = event.currentTarget.getBoundingClientRect()
    const hasRect = rect.width > 0 && rect.height > 0
    const hasLocalPointer =
      event.detail > 0 ||
      (hasRect &&
        (event.clientX !== 0 || event.clientY !== 0) &&
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom)

    let x = "50%"
    let y = "50%"
    let diameter = Math.round(FALLBACK_DIAMETER * safeScale)
    let origin: "pointer" | "center" = "center"

    if (hasLocalPointer && hasRect) {
      const localX = clamp(event.clientX - rect.left, 0, rect.width)
      const localY = clamp(event.clientY - rect.top, 0, rect.height)
      const maxDx = Math.max(localX, rect.width - localX)
      const maxDy = Math.max(localY, rect.height - localY)
      x = `${Math.round(localX * 10) / 10}px`
      y = `${Math.round(localY * 10) / 10}px`
      diameter = Math.max(1, Math.ceil(Math.hypot(maxDx, maxDy) * 2 * safeScale))
      origin = "pointer"
    } else if (hasRect) {
      diameter = Math.max(1, Math.ceil(Math.hypot(rect.width, rect.height) * safeScale))
    }

    const id = ++nextIdRef.current
    const wave: RippleWave = { id, x, y, diameter, origin }

    setRipples((current) => {
      const next = [...current, wave]
      if (next.length <= MAX_CONCURRENT_RIPPLES) return next
      const dropped = next.slice(0, next.length - MAX_CONCURRENT_RIPPLES)
      for (const item of dropped) clearRippleTimer(item.id)
      return next.slice(next.length - MAX_CONCURRENT_RIPPLES)
    })

    const timer = window.setTimeout(() => {
      removeRipple(id)
    }, safeDuration + 60)
    timersRef.current.set(id, timer)
  }

  const activeRipples = reduced || disabled ? [] : ripples
  const rootStyle = {
    ...style,
    ...(color ? { "--ripple-color": color } : {}),
  } as React.CSSProperties

  return (
    <button
      disabled={disabled}
      data-slot="ripple-button"
      data-motion={reduced ? "reduced" : "normal"}
      onClick={handleClick}
      style={rootStyle}
      className={cn(
        "relative isolate inline-flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-5 text-sm font-medium whitespace-nowrap text-primary-foreground shadow-xs select-none outline-none",
        "transition-[filter,background-color] duration-150 hover:brightness-105 active:brightness-95",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        "motion-reduce:transition-none",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-ripple-layer=""
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        {activeRipples.map((ripple) => (
          <motion.span
            key={ripple.id}
            data-ripple=""
            data-origin={ripple.origin}
            initial={{ scale: 0, opacity: safeIntensity }}
            animate={{ scale: 1, opacity: 0 }}
            transition={{ duration: safeDuration / 1000, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => removeRipple(ripple.id)}
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.diameter,
              height: ripple.diameter,
              marginLeft: -ripple.diameter / 2,
              marginTop: -ripple.diameter / 2,
              backgroundColor: "var(--ripple-color, currentColor)",
            }}
            className="pointer-events-none absolute rounded-full will-change-transform motion-reduce:hidden"
          />
        ))}
      </span>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  )
}
