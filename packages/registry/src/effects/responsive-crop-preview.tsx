"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { FloristArtwork, SOURCE_HEIGHT, SOURCE_WIDTH } from "./responsive-crop-preview-artwork"

export type CropAspect = "16:9" | "1:1" | "9:16"

export interface ResponsiveCropPreviewProps {
  aspect?: CropAspect
  showGrid?: boolean
  duration?: number
  color?: string
  className?: string
}

export interface CropRect {
  x: number
  y: number
  width: number
  height: number
}

const MAX_PREVIEW_HEIGHT = 216

const FORMATS: readonly { id: CropAspect; label: string; ratio: number; note: string }[] = [
  { id: "16:9", label: "16:9 横幅", ratio: 16 / 9, note: "横幅封面" },
  { id: "1:1", label: "1:1 方图", ratio: 1, note: "方形卡片" },
  { id: "9:16", label: "9:16 竖图", ratio: 9 / 16, note: "竖屏海报" },
]

const FOCUS_PRESETS = [
  { label: "花店招牌", x: 24, y: 42 },
  { label: "街角路灯", x: 50, y: 50 },
  { label: "花艺橱窗", x: 78, y: 54 },
] as const

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function round2(value: number) {
  return Math.round(value * 100) / 100
}

function sameRect(a: CropRect, b: CropRect) {
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height
}

/** 按原图坐标系计算共享裁切矩形，靠边时自动限制在原图边界内以保证画面无空白。 */
export function computeCropRect(focalX: number, focalY: number, aspect: CropAspect): CropRect {
  const format = FORMATS.find((item) => item.id === aspect) ?? FORMATS[2]!
  const sourceRatio = SOURCE_WIDTH / SOURCE_HEIGHT
  const width = format.ratio >= sourceRatio ? SOURCE_WIDTH : SOURCE_HEIGHT * format.ratio
  const height = format.ratio >= sourceRatio ? SOURCE_WIDTH / format.ratio : SOURCE_HEIGHT
  const centerX = (clamp(focalX, 0, 100) / 100) * SOURCE_WIDTH
  const centerY = (clamp(focalY, 0, 100) / 100) * SOURCE_HEIGHT
  const x = clamp(centerX - width / 2, 0, SOURCE_WIDTH - width)
  const y = clamp(centerY - height / 2, 0, SOURCE_HEIGHT - height)
  return {
    x: round2(x),
    y: round2(y),
    width: round2(width),
    height: round2(height),
  }
}

/** 在原图坐标系内对两个合法裁切矩形插值，确保任意中间帧同样落在原图内且无空白。 */
export function interpolateCropRect(from: CropRect, to: CropRect, progress: number): CropRect {
  const t = clamp(progress, 0, 1)
  const width = clamp(from.width + (to.width - from.width) * t, 1, SOURCE_WIDTH)
  const height = clamp(from.height + (to.height - from.height) * t, 1, SOURCE_HEIGHT)
  const x = clamp(from.x + (to.x - from.x) * t, 0, SOURCE_WIDTH - width)
  const y = clamp(from.y + (to.y - from.y) * t, 0, SOURCE_HEIGHT - height)
  return {
    x: round2(x),
    y: round2(y),
    width: round2(width),
    height: round2(height),
  }
}

export function ResponsiveCropPreview({
  aspect = "9:16",
  showGrid = true,
  duration = 220,
  color,
  className,
}: ResponsiveCropPreviewProps) {
  const reduced = usePrefersReducedMotion()
  const id = useId()
  const [seenAspect, setSeenAspect] = useState<CropAspect>(aspect)
  const [format, setFormat] = useState<CropAspect>(aspect)
  const [focal, setFocal] = useState({ x: 24, y: 46 })
  const [dragging, setDragging] = useState(false)
  const [displayCrop, setDisplayCrop] = useState<CropRect>(() => computeCropRect(24, 46, aspect))
  const displayRef = useRef<CropRect>(displayCrop)

  const currentFormat = seenAspect !== aspect ? aspect : format
  if (seenAspect !== aspect) {
    setSeenAspect(aspect)
    setFormat(aspect)
  }

  const accent = color ?? "var(--primary)"
  const targetCrop = computeCropRect(focal.x, focal.y, currentFormat)
  const activeFormat = FORMATS.find((item) => item.id === currentFormat) ?? FORMATS[2]!
  const instantMode = reduced || dragging || duration <= 0
  if (instantMode && !sameRect(displayCrop, targetCrop)) {
    setDisplayCrop(targetCrop)
  }
  const activeCrop = instantMode ? targetCrop : displayCrop

  // 保持 ref 与已提交的可渲染裁切矩形一致，避免退出即时模式后状态回退到旧帧。
  useEffect(() => {
    displayRef.current = {
      x: activeCrop.x,
      y: activeCrop.y,
      width: activeCrop.width,
      height: activeCrop.height,
    }
  }, [activeCrop.x, activeCrop.y, activeCrop.width, activeCrop.height])

  // 单条矩形插值时间轴：原稿取景框与结果预览 SVG viewBox 每帧共用同一 activeCrop。
  useEffect(() => {
    const target: CropRect = {
      x: targetCrop.x,
      y: targetCrop.y,
      width: targetCrop.width,
      height: targetCrop.height,
    }
    if (instantMode) {
      displayRef.current = target
      return
    }
    const from = displayRef.current
    if (sameRect(from, target)) return

    let frame = 0
    let start: number | null = null
    const span = Math.max(1, Math.round(duration))

    const tick = (stamp: number) => {
      if (start === null) start = stamp
      const raw = clamp((stamp - start) / span, 0, 1)
      const eased = 1 - (1 - raw) ** 3
      const next = raw >= 1 ? target : interpolateCropRect(from, target, eased)
      displayRef.current = next
      setDisplayCrop(next)
      if (raw < 1) {
        frame = window.requestAnimationFrame(tick)
      }
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [targetCrop.x, targetCrop.y, targetCrop.width, targetCrop.height, instantMode, duration])

  const commitInstantFocal = (nextFocal: { x: number; y: number }) => {
    const nextCrop = computeCropRect(nextFocal.x, nextFocal.y, format)
    displayRef.current = nextCrop
    setFocal(nextFocal)
    setDisplayCrop(nextCrop)
  }

  const selectFormat = (nextFormat: CropAspect) => {
    setFormat(nextFormat)
    if (instantMode) {
      const nextCrop = computeCropRect(focal.x, focal.y, nextFormat)
      displayRef.current = nextCrop
      setDisplayCrop(nextCrop)
    }
  }

  const selectFocal = (nextFocal: { x: number; y: number }) => {
    setFocal(nextFocal)
    if (instantMode) {
      const nextCrop = computeCropRect(nextFocal.x, nextFocal.y, format)
      displayRef.current = nextCrop
      setDisplayCrop(nextCrop)
    }
  }

  const updateFocalFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    if (bounds.width <= 0 || bounds.height <= 0) return
    const nextX = Math.round(clamp(((event.clientX - bounds.left) / bounds.width) * 100, 0, 100))
    const nextY = Math.round(clamp(((event.clientY - bounds.top) / bounds.height) * 100, 0, 100))
    commitInstantFocal({ x: nextX, y: nextY })
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return
    event.preventDefault()
    setDragging(true)
    if (typeof event.currentTarget.setPointerCapture === "function") {
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // jsdom 可能不支持指针捕获
      }
    }
    event.currentTarget.focus()
    updateFocalFromPointer(event)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    updateFocalFromPointer(event)
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setDragging(false)
    if (typeof event.currentTarget.releasePointerCapture === "function") {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId)
      } catch {
        // 忽略已释放的指针捕获
      }
    }
  }

  const onStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4
    const nextByKey: Record<string, { x: number; y: number }> = {
      ArrowLeft: { x: clamp(focal.x - step, 0, 100), y: focal.y },
      ArrowRight: { x: clamp(focal.x + step, 0, 100), y: focal.y },
      ArrowUp: { x: focal.x, y: clamp(focal.y - step, 0, 100) },
      ArrowDown: { x: focal.x, y: clamp(focal.y + step, 0, 100) },
      Home: { x: 0, y: 50 },
      End: { x: 100, y: 50 },
      "0": { x: 50, y: 50 },
    }
    const next = nextByKey[event.key]
    if (!next) return
    event.preventDefault()
    selectFocal(next)
  }

  const activeViewBox = `${activeCrop.x} ${activeCrop.y} ${activeCrop.width} ${activeCrop.height}`
  const activeRatio = activeCrop.width / activeCrop.height
  const focalSvgX = (focal.x / 100) * SOURCE_WIDTH
  const focalSvgY = (focal.y / 100) * SOURCE_HEIGHT
  const badgeX = Math.min(SOURCE_WIDTH - 48, activeCrop.x + 8)
  const badgeY = Math.min(SOURCE_HEIGHT - 24, activeCrop.y + 8)

  return (
    <section
      aria-label="响应式裁切预览"
      data-slot="responsive-crop-preview"
      data-aspect={format}
      data-motion={reduced ? "reduced" : "normal"}
      className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">响应式裁切</h3>
        <output className="font-mono text-xs text-muted-foreground tabular-nums">
          {format} · 焦点 {focal.x}%, {focal.y}% · 裁切 {Math.round(activeCrop.x)},{Math.round(activeCrop.y)} (
          {Math.round(activeCrop.width)}×{Math.round(activeCrop.height)})
        </output>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="目标画幅" className="flex flex-wrap gap-1.5">
          {FORMATS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={format === item.id}
              onClick={() => selectFormat(item.id)}
              className="min-h-11 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background motion-reduce:transition-none"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="构图焦点预设" className="flex flex-wrap gap-1.5">
          {FOCUS_PRESETS.map((preset) => {
            const active = focal.x === preset.x && focal.y === preset.y
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() => selectFocal({ x: preset.x, y: preset.y })}
                className="min-h-11 rounded-full border border-dashed px-3 text-xs font-medium text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-solid aria-pressed:border-primary aria-pressed:text-foreground motion-reduce:transition-none"
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-center">
        {/* 原稿与共享裁切取景框（直接由同一 activeCrop 绘制） */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>原稿（4:3 · 拖动或方向键调焦点）</span>
            <span className="font-mono tabular-nums">
              {SOURCE_WIDTH}×{SOURCE_HEIGHT}
            </span>
          </div>
          <div
            role="group"
            tabIndex={0}
            aria-label={`原稿焦点取景区域，当前画幅 ${format}，焦点 ${focal.x}% ${focal.y}%`}
            aria-describedby={`${id}-hint`}
            data-source-stage=""
            onKeyDown={onStageKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative aspect-[4/3] w-full cursor-crosshair overflow-hidden rounded-xl border bg-muted touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <svg viewBox={`0 0 ${SOURCE_WIDTH} ${SOURCE_HEIGHT}`} className="block h-full w-full select-none">
              <defs>
                <mask id={`${id}-crop-mask`}>
                  <rect width={SOURCE_WIDTH} height={SOURCE_HEIGHT} fill="white" />
                  <rect
                    x={activeCrop.x}
                    y={activeCrop.y}
                    width={activeCrop.width}
                    height={activeCrop.height}
                    fill="black"
                  />
                </mask>
              </defs>

              <FloristArtwork accent={accent} idPrefix={`${id}-src`} />

              <rect
                width={SOURCE_WIDTH}
                height={SOURCE_HEIGHT}
                fill="rgba(15, 23, 30, 0.48)"
                mask={`url(#${id}-crop-mask)`}
              />

              {showGrid ? (
                <g aria-hidden="true" data-crop-grid="" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1">
                  <line x1={activeCrop.x + activeCrop.width / 3} y1={activeCrop.y} x2={activeCrop.x + activeCrop.width / 3} y2={activeCrop.y + activeCrop.height} />
                  <line x1={activeCrop.x + (activeCrop.width * 2) / 3} y1={activeCrop.y} x2={activeCrop.x + (activeCrop.width * 2) / 3} y2={activeCrop.y + activeCrop.height} />
                  <line x1={activeCrop.x} y1={activeCrop.y + activeCrop.height / 3} x2={activeCrop.x + activeCrop.width} y2={activeCrop.y + activeCrop.height / 3} />
                  <line x1={activeCrop.x} y1={activeCrop.y + (activeCrop.height * 2) / 3} x2={activeCrop.x + activeCrop.width} y2={activeCrop.y + (activeCrop.height * 2) / 3} />
                </g>
              ) : null}

              <rect
                data-crop-frame=""
                data-crop-x={activeCrop.x}
                data-crop-y={activeCrop.y}
                data-crop-width={activeCrop.width}
                data-crop-height={activeCrop.height}
                x={activeCrop.x}
                y={activeCrop.y}
                width={activeCrop.width}
                height={activeCrop.height}
                fill="none"
                stroke={accent}
                strokeWidth="3"
              />

              <g aria-hidden="true">
                <rect x={badgeX} y={badgeY} width="40" height="18" rx="4" fill={accent} />
                <text
                  x={badgeX + 20}
                  y={badgeY + 12.5}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  {format}
                </text>
              </g>

              <g aria-hidden="true" data-focal-marker="" transform={`translate(${focalSvgX} ${focalSvgY})`}>
                <circle r="9" fill={accent} stroke="#ffffff" strokeWidth="2.5" />
                <circle r="2.2" fill="#ffffff" />
              </g>
            </svg>
          </div>
        </div>

        {/* 裁切结果预览：SVG viewBox 与容器宽高比同帧读取同一 activeCrop */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>结果预览（{activeFormat.note}）</span>
            <span className="font-mono tabular-nums">{format}</span>
          </div>
          <div className="grid min-h-56 place-items-center rounded-xl border bg-muted/40 p-3">
            <div
              data-crop-preview-frame=""
              className="overflow-hidden rounded-lg border border-foreground/20 bg-background shadow-sm"
              style={{
                width: `min(100%, ${(MAX_PREVIEW_HEIGHT * activeRatio).toFixed(2)}px)`,
                aspectRatio: `${activeCrop.width} / ${activeCrop.height}`,
              }}
            >
              <svg
                role="img"
                aria-label={`${format} 裁切预览，原图裁切区 x=${Math.round(activeCrop.x)} y=${Math.round(activeCrop.y)} 宽=${Math.round(activeCrop.width)} 高=${Math.round(activeCrop.height)}`}
                data-crop-preview=""
                data-crop-x={activeCrop.x}
                data-crop-y={activeCrop.y}
                data-crop-width={activeCrop.width}
                data-crop-height={activeCrop.height}
                viewBox={activeViewBox}
                preserveAspectRatio="xMidYMid meet"
                className="block h-full w-full select-none"
              >
                <FloristArtwork accent={accent} idPrefix={`${id}-preview`} />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <label className="flex items-center gap-3 text-sm">
          <span className="shrink-0">横向焦点</span>
          <input
            type="range"
            aria-label="横向焦点"
            min={0}
            max={100}
            step={1}
            value={focal.x}
            aria-valuetext={`横向 ${focal.x}%`}
            onChange={(event) => {
              const nextX = event.currentTarget.valueAsNumber
              commitInstantFocal({ x: nextX, y: focal.y })
            }}
            className="h-11 min-w-0 flex-1 accent-primary"
          />
          <span aria-hidden="true" className="w-10 text-right font-mono text-xs tabular-nums">
            {focal.x}%
          </span>
        </label>
        <label className="flex items-center gap-3 text-sm">
          <span className="shrink-0">纵向焦点</span>
          <input
            type="range"
            aria-label="纵向焦点"
            min={0}
            max={100}
            step={1}
            value={focal.y}
            aria-valuetext={`纵向 ${focal.y}%`}
            onChange={(event) => {
              const nextY = event.currentTarget.valueAsNumber
              commitInstantFocal({ x: focal.x, y: nextY })
            }}
            className="h-11 min-w-0 flex-1 accent-primary"
          />
          <span aria-hidden="true" className="w-10 text-right font-mono text-xs tabular-nums">
            {focal.y}%
          </span>
        </label>
      </div>
      <p id={`${id}-hint`} className="mt-1 text-xs text-muted-foreground">
        在原稿上点按、拖动或用方向键移动焦点；靠近边缘时取景框自动停在画面内。
      </p>
    </section>
  )
}
