"use client"

import * as React from "react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { cn } from "@/lib/cn"

export interface MagneticButtonProps extends React.ComponentProps<"button"> {
  /** 磁吸位移强度（0 到 1）。 */
  intensity?: number
  /** 细指针靠近时开始产生吸附的外部感应距离（像素）。 */
  reach?: number
  /** 吸附跟随与离开回弹的速度倍率。 */
  speed?: number
  /** 按钮表面背景色。不传时跟随主题 primary token。 */
  color?: string
}

interface Offset {
  x: number
  y: number
  active: boolean
}

const REST_OFFSET: Offset = { x: 0, y: 0, active: false }
const MAX_BASE_SHIFT = 14
const CONTENT_PARALLAX = 1.12

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function roundTenth(value: number) {
  return Math.round(value * 10) / 10
}

function isCoarseOnlyPointer() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false
  return window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(pointer: fine)").matches
}

function isFinePointerEvent(pointerType?: string) {
  if (pointerType === "touch") return false
  if (pointerType === "mouse" || pointerType === "pen") return true
  return !isCoarseOnlyPointer()
}

function computeMagneticOffset(
  rect: DOMRect,
  clientX: number,
  clientY: number,
  reach: number,
  maxShift: number,
): Offset {
  if (rect.width <= 0 || rect.height <= 0 || maxShift <= 0) return REST_OFFSET

  const outsideX = Math.max(rect.left - clientX, 0, clientX - rect.right)
  const outsideY = Math.max(rect.top - clientY, 0, clientY - rect.bottom)
  const outsideDist = Math.hypot(outsideX, outsideY)
  if (outsideDist > reach) return REST_OFFSET

  const falloff = outsideDist === 0 ? 1 : reach > 0 ? 1 - outsideDist / reach : 0
  if (falloff <= 0) return REST_OFFSET

  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  const nx = clamp((clientX - centerX) / (rect.width / 2), -1, 1)
  const ny = clamp((clientY - centerY) / (rect.height / 2), -1, 1)

  let x = nx * maxShift * falloff
  let y = ny * maxShift * falloff
  const magnitude = Math.hypot(x, y)
  if (magnitude > maxShift && magnitude > 0) {
    const ratio = maxShift / magnitude
    x *= ratio
    y *= ratio
  }

  return { x: roundTenth(x), y: roundTenth(y), active: true }
}

function attachRef<T>(ref: React.Ref<T> | undefined, node: T): (() => void) | undefined {
  if (typeof ref === "function") {
    const cleanup = ref(node)
    return () => {
      if (typeof cleanup === "function") {
        cleanup()
      } else {
        ref(null)
      }
    }
  }
  if (ref && typeof ref === "object") {
    ref.current = node
    return () => {
      ref.current = null
    }
  }
  return undefined
}

export function MagneticButton({
  ref,
  className,
  style,
  children,
  disabled,
  intensity = 0.6,
  reach = 48,
  speed = 1,
  color,
  onPointerLeave,
  ...props
}: MagneticButtonProps) {
  const buttonRef = React.useRef<HTMLButtonElement | null>(null)
  const offsetRef = React.useRef<Offset>(REST_OFFSET)
  const [offset, setOffset] = React.useState<Offset>(REST_OFFSET)
  const reduced = usePrefersReducedMotion()

  const gain = clamp(intensity, 0, 1)
  const safeReach = clamp(reach, 0, 120)
  const rate = Number.isFinite(speed) && speed > 0 ? clamp(speed, 0.25, 2.5) : 1
  const maxShift = MAX_BASE_SHIFT * gain
  const interactive = !disabled && !reduced && maxShift > 0

  const [prevInteractive, setPrevInteractive] = React.useState(interactive)
  if (prevInteractive !== interactive) {
    setPrevInteractive(interactive)
    if (!interactive) setOffset(REST_OFFSET)
  }

  const commitOffset = React.useCallback((next: Offset) => {
    const prev = offsetRef.current
    if (prev.x === next.x && prev.y === next.y && prev.active === next.active) return
    offsetRef.current = next
    setOffset(next)
  }, [])

  React.useEffect(() => {
    if (!interactive) {
      offsetRef.current = REST_OFFSET
      return
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!isFinePointerEvent(event.pointerType)) {
        commitOffset(REST_OFFSET)
        return
      }
      const node = buttonRef.current
      if (!node) return
      const next = computeMagneticOffset(
        node.getBoundingClientRect(),
        event.clientX,
        event.clientY,
        safeReach,
        maxShift,
      )
      commitOffset(next)
    }

    const reset = () => commitOffset(REST_OFFSET)

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("blur", reset)
    document.documentElement.addEventListener("pointerleave", reset)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("blur", reset)
      document.documentElement.removeEventListener("pointerleave", reset)
    }
  }, [interactive, safeReach, maxShift, commitOffset])

  const handlePointerLeave = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(event)
    if (!interactive) return

    const node = buttonRef.current
    const hasNearbyPointer =
      node !== null &&
      event.relatedTarget !== null &&
      isFinePointerEvent(event.pointerType) &&
      (event.clientX !== 0 || event.clientY !== 0)

    if (hasNearbyPointer) {
      commitOffset(
        computeMagneticOffset(
          node.getBoundingClientRect(),
          event.clientX,
          event.clientY,
          safeReach,
          maxShift,
        ),
      )
      return
    }

    commitOffset(REST_OFFSET)
  }

  const active = interactive && offset.active
  const dx = active ? offset.x : 0
  const dy = active ? offset.y : 0
  const contentX = roundTenth(dx * CONTENT_PARALLAX)
  const contentY = roundTenth(dy * CONTENT_PARALLAX)

  const followMs = Math.round(115 / rate)
  const returnMs = Math.round(420 / rate)
  const transition = reduced
    ? "none"
    : active
      ? `transform ${followMs}ms cubic-bezier(0.22, 1, 0.36, 1)`
      : `transform ${returnMs}ms cubic-bezier(0.34, 1.56, 0.64, 1)`

  const rootStyle = {
    ...style,
    ...(color ? { "--magnetic-bg": color } : {}),
    "--magnetic-x": `${dx}px`,
    "--magnetic-y": `${dy}px`,
  } as React.CSSProperties

  const setButtonRef = React.useCallback(
    (node: HTMLButtonElement | null) => {
      buttonRef.current = node
      if (!node) return
      const cleanupRef = attachRef(ref, node)
      return () => {
        buttonRef.current = null
        cleanupRef?.()
      }
    },
    [ref],
  )

  return (
    <button
      ref={setButtonRef}
      disabled={disabled}
      data-slot="magnetic-button"
      data-magnetic={active ? "active" : "idle"}
      data-motion={reduced ? "reduced" : "normal"}
      onPointerLeave={handlePointerLeave}
      style={rootStyle}
      className={cn(
        "group relative inline-flex h-10 cursor-pointer items-center justify-center rounded-lg px-5 text-sm font-medium whitespace-nowrap text-primary-foreground select-none outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-magnetic-surface=""
        style={{
          transform: reduced ? undefined : `translate3d(${dx}px, ${dy}px, 0)`,
          transition,
        }}
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] bg-[var(--magnetic-bg,var(--primary))] shadow-xs will-change-transform",
          "group-hover:brightness-105 group-active:scale-[0.98]",
          "motion-reduce:transform-none motion-reduce:transition-none motion-reduce:group-active:scale-100",
        )}
      />
      <span
        data-magnetic-content=""
        style={{
          transform: reduced ? undefined : `translate3d(${contentX}px, ${contentY}px, 0)`,
          transition,
        }}
        className={cn(
          "relative z-10 inline-flex items-center justify-center gap-2 will-change-transform",
          "group-active:scale-[0.98]",
          "motion-reduce:transform-none motion-reduce:transition-none motion-reduce:group-active:scale-100",
        )}
      >
        {children}
      </span>
    </button>
  )
}
