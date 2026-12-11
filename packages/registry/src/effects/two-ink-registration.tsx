"use client"

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface TwoInkRegistrationProps {
  colors?: string[]
  showMarks?: boolean
  size?: number
  duration?: number
  defaultOffsetX?: number
  defaultOffsetY?: number
  className?: string
}

const VIEW_WIDTH = 360
const VIEW_HEIGHT = 280
const MAX_OFFSET = 18

const MARK_POSITIONS = [
  { id: "tl", x: 24, y: 24 },
  { id: "tr", x: 336, y: 24 },
  { id: "bl", x: 24, y: 256 },
  { id: "br", x: 336, y: 256 },
] as const

function clampOffset(value: number) {
  if (!Number.isFinite(value)) return 0
  return Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, Math.round(value)))
}

function formatSigned(value: number) {
  if (value > 0) return `+${value}`
  return String(value)
}

function RegistrationMarks({
  ink,
  markSize,
  plate,
}: {
  ink: string
  markSize: number
  plate: "key" | "color"
}) {
  const radius = markSize * 0.45
  const arm = markSize * 0.9
  return (
    <g data-registration-marks={plate} stroke={ink} fill="none" strokeWidth="1.25">
      {MARK_POSITIONS.map((pos) => (
        <g key={`${plate}-${pos.id}`} transform={`translate(${pos.x} ${pos.y})`}>
          <circle cx="0" cy="0" r={radius} />
          <circle cx="0" cy="0" r="1.2" fill={ink} stroke="none" />
          <path d={`M${-arm} 0H${arm}M0 ${-arm}V${arm}`} />
        </g>
      ))}
    </g>
  )
}

export function TwoInkRegistration({
  colors,
  showMarks = true,
  size = 12,
  duration = 180,
  defaultOffsetX = 6,
  defaultOffsetY = -4,
  className,
}: TwoInkRegistrationProps) {
  const reduced = usePrefersReducedMotion()
  const id = useId()
  const [offset, setOffset] = useState(() => ({
    x: clampOffset(defaultOffsetX),
    y: clampOffset(defaultOffsetY),
  }))
  const [showKeyPlate, setShowKeyPlate] = useState(true)
  const [showColorPlate, setShowColorPlate] = useState(true)
  const [dragging, setDragging] = useState(false)
  const dragOrigin = useRef<{ clientX: number; clientY: number; x: number; y: number } | null>(null)

  const keyInk = colors?.[0]?.trim() ? colors[0] : "var(--foreground)"
  const colorInk = colors?.[1]?.trim() ? colors[1] : "var(--primary)"
  const markSize = Math.max(8, Math.min(20, Number.isFinite(size) ? size : 12))
  const registered = offset.x === 0 && offset.y === 0
  const transitionMs = reduced || dragging ? "0ms" : `${Math.max(0, Math.round(duration))}ms`

  const onPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return
    event.preventDefault()
    setDragging(true)
    dragOrigin.current = {
      clientX: event.clientX,
      clientY: event.clientY,
      x: offset.x,
      y: offset.y,
    }
    if (typeof event.currentTarget.setPointerCapture === "function") {
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // jsdom 环境可能不支持指针捕获
      }
    }
    event.currentTarget.focus()
  }

  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const start = dragOrigin.current
    if (!start) return
    const rect = event.currentTarget.getBoundingClientRect()
    const scaleX = rect.width > 0 ? VIEW_WIDTH / rect.width : 1
    const scaleY = rect.height > 0 ? VIEW_HEIGHT / rect.height : 1
    const dx = (event.clientX - start.clientX) * scaleX
    const dy = (event.clientY - start.clientY) * scaleY
    setOffset({
      x: clampOffset(start.x + dx),
      y: clampOffset(start.y + dy),
    })
  }

  const onPointerUp = (event: PointerEvent<SVGSVGElement>) => {
    if (!dragOrigin.current) return
    dragOrigin.current = null
    setDragging(false)
    if (typeof event.currentTarget.releasePointerCapture === "function") {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId)
      } catch {
        // 忽略已释放的指针捕获
      }
    }
  }

  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    const step = event.shiftKey ? 4 : 1
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      setOffset((prev) => ({ ...prev, x: clampOffset(prev.x - step) }))
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      setOffset((prev) => ({ ...prev, x: clampOffset(prev.x + step) }))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setOffset((prev) => ({ ...prev, y: clampOffset(prev.y - step) }))
    } else if (event.key === "ArrowDown") {
      event.preventDefault()
      setOffset((prev) => ({ ...prev, y: clampOffset(prev.y + step) }))
    } else if (event.key === "0" || event.key === "Home" || event.key === "r" || event.key === "R") {
      event.preventDefault()
      setOffset({ x: 0, y: 0 })
    }
  }

  const statusSummary = registered
    ? "已对准 · 0, 0 px"
    : `偏移 X ${formatSigned(offset.x)} px · Y ${formatSigned(offset.y)} px`

  return (
    <section
      aria-label="双色套印对位"
      data-slot="two-ink-registration"
      data-offset-x={offset.x}
      data-offset-y={offset.y}
      data-registered={registered ? "true" : "false"}
      data-motion={reduced ? "reduced" : "normal"}
      className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">双色套印对位</h3>
        <output className="font-mono text-xs text-muted-foreground tabular-nums">
          {statusSummary}
        </output>
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="印版显隐" className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={showKeyPlate}
            onClick={() => setShowKeyPlate((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full border border-current/40"
              style={{ backgroundColor: keyInk }}
            />
            轮廓版
          </button>
          <button
            type="button"
            aria-pressed={showColorPlate}
            onClick={() => setShowColorPlate((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full border border-current/40"
              style={{ backgroundColor: colorInk }}
            />
            色块版
          </button>
        </div>

        <button
          type="button"
          disabled={registered}
          onClick={() => setOffset({ x: 0, y: 0 })}
          className="min-h-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-45 motion-reduce:transition-none"
        >
          归零对准
        </button>
      </div>

      <div className="rounded-xl border bg-muted/40 p-2 sm:p-3">
        <svg
          role="group"
          tabIndex={0}
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          aria-label={`双色植物海报对位舞台，${statusSummary}，轮廓版${showKeyPlate ? "显示" : "隐藏"}，色块版${showColorPlate ? "显示" : "隐藏"}`}
          aria-describedby={`${id}-help`}
          data-registration-stage=""
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="block w-full cursor-grab rounded-lg border border-border/80 bg-background touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:cursor-grabbing"
        >
          {/* 纸张底面细微裁切线 */}
          <rect x="46" y="28" width="268" height="224" rx="2" fill="none" stroke="var(--border)" strokeWidth="0.75" />

          {/* 第二版：色块实底版（随横纵偏移移动，模拟油墨叠色） */}
          <g
            data-plate="color"
            data-visible={showColorPlate ? "true" : "false"}
            data-offset-x={offset.x}
            data-offset-y={offset.y}
            className="mix-blend-multiply transition-[transform,opacity] ease-out dark:mix-blend-screen motion-reduce:transition-none"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px)`,
              opacity: showColorPlate ? 1 : 0,
              transitionDuration: transitionMs,
            }}
          >
            {/* 植物背后太阳圆实底 */}
            <circle cx="180" cy="112" r="54" fill={colorInk} fillOpacity="0.22" />

            {/* 三片植物大叶片实底色块（与轮廓版完全配准） */}
            <path
              d="M174 156C146 150 112 134 102 104C132 100 162 118 176 146Z"
              fill={colorInk}
              fillOpacity="0.82"
            />
            <path
              d="M180 144C160 116 158 78 180 54C202 78 200 116 180 144Z"
              fill={colorInk}
              fillOpacity="0.82"
            />
            <path
              d="M186 156C214 150 248 134 258 104C228 100 198 118 184 146Z"
              fill={colorInk}
              fillOpacity="0.82"
            />

            {/* 两侧花蕾与装饰圆果实底 */}
            <circle cx="136" cy="82" r="11" fill={colorInk} fillOpacity="0.82" />
            <circle cx="224" cy="82" r="11" fill={colorInk} fillOpacity="0.82" />
            <circle cx="118" cy="152" r="5.5" fill={colorInk} fillOpacity="0.72" />
            <circle cx="242" cy="152" r="5.5" fill={colorInk} fillOpacity="0.72" />

            {/* 陶土花盆实底 */}
            <rect x="136" y="164" width="88" height="14" rx="3" fill={colorInk} fillOpacity="0.84" />
            <path d="M144 178H216L208 220H152Z" fill={colorInk} fillOpacity="0.84" />

            {/* 底部装饰色带 */}
            <rect x="64" y="230" width="54" height="8" rx="1.5" fill={colorInk} fillOpacity="0.76" />

            {/* 色块版套准标记：偏移时与轮廓版标记明显错开，归零时完全重合 */}
            {showMarks ? <RegistrationMarks ink={colorInk} markSize={markSize} plate="color" /> : null}
          </g>

          {/* 第一版：轮廓线稿主版（固定在 0, 0 基准坐标） */}
          <g
            data-plate="key"
            data-visible={showKeyPlate ? "true" : "false"}
            className="transition-opacity ease-out motion-reduce:transition-none"
            style={{
              opacity: showKeyPlate ? 1 : 0,
              transitionDuration: transitionMs,
            }}
          >
            {/* 版心画框 */}
            <rect x="54" y="36" width="252" height="208" fill="none" stroke={keyInk} strokeWidth="1.6" />
            <rect x="59" y="41" width="242" height="198" fill="none" stroke={keyInk} strokeWidth="0.7" opacity="0.55" />

            {/* 背后太阳圆虚线轮廓 */}
            <circle cx="180" cy="112" r="54" fill="none" stroke={keyInk} strokeWidth="1.2" strokeDasharray="4 4" />

            {/* 主茎与枝条 */}
            <path
              d="M180 164V136M180 144L142 91M180 144L218 91"
              fill="none"
              stroke={keyInk}
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* 三片叶片外轮廓与清晰叶脉 */}
            <path
              d="M174 156C146 150 112 134 102 104C132 100 162 118 176 146Z"
              fill="none"
              stroke={keyInk}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M172 148Q138 130 108 108" fill="none" stroke={keyInk} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M150 135L146 121M132 124L129 112" fill="none" stroke={keyInk} strokeWidth="1.1" strokeLinecap="round" />

            <path
              d="M180 144C160 116 158 78 180 54C202 78 200 116 180 144Z"
              fill="none"
              stroke={keyInk}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M180 140V60" fill="none" stroke={keyInk} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M180 112L168 100M180 112L192 100M180 88L171 78M180 88L189 78" fill="none" stroke={keyInk} strokeWidth="1.1" strokeLinecap="round" />

            <path
              d="M186 156C214 150 248 134 258 104C228 100 198 118 184 146Z"
              fill="none"
              stroke={keyInk}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M188 148Q222 130 252 108" fill="none" stroke={keyInk} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M210 135L214 121M228 124L231 112" fill="none" stroke={keyInk} strokeWidth="1.1" strokeLinecap="round" />

            {/* 两侧花蕾轮廓与花蕊 */}
            <circle cx="136" cy="82" r="11" fill="none" stroke={keyInk} strokeWidth="2" />
            <circle cx="136" cy="82" r="3" fill={keyInk} />
            <circle cx="224" cy="82" r="11" fill="none" stroke={keyInk} strokeWidth="2" />
            <circle cx="224" cy="82" r="3" fill={keyInk} />
            <circle cx="118" cy="152" r="5.5" fill="none" stroke={keyInk} strokeWidth="1.5" />
            <circle cx="242" cy="152" r="5.5" fill="none" stroke={keyInk} strokeWidth="1.5" />

            {/* 花盆外轮廓与盆身刻纹 */}
            <rect x="136" y="164" width="88" height="14" rx="3" fill="none" stroke={keyInk} strokeWidth="2" />
            <path d="M144 178H216L208 220H152Z" fill="none" stroke={keyInk} strokeWidth="2" strokeLinejoin="round" />
            <path d="M148 194H212M150 207H210" stroke={keyInk} strokeWidth="1.1" opacity="0.8" />
            <path d="M164 194L172 207L180 194L188 207L196 194" fill="none" stroke={keyInk} strokeWidth="1.1" />

            {/* 版画底栏文字 */}
            <text x="128" y="237" fontSize="8.5" fontWeight="600" fill={keyInk} letterSpacing="1.4">
              PLATE 01 · BOTANICAL PRINT
            </text>

            {/* 轮廓版基准套准标记 */}
            {showMarks ? <RegistrationMarks ink={keyInk} markSize={markSize} plate="key" /> : null}
          </g>
        </svg>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <label className="flex items-center gap-3 text-sm">
          <span className="shrink-0">横向偏移</span>
          <input
            type="range"
            aria-label="横向偏移"
            min={-MAX_OFFSET}
            max={MAX_OFFSET}
            step={1}
            value={offset.x}
            aria-valuetext={`横向偏移 ${formatSigned(offset.x)} 像素`}
            onChange={(event) => {
              const nextX = event.currentTarget.valueAsNumber
              setOffset((prev) => ({ ...prev, x: nextX }))
            }}
            className="h-11 min-w-0 flex-1 accent-primary"
          />
          <span aria-hidden="true" className="w-12 text-right font-mono text-xs tabular-nums">
            {formatSigned(offset.x)} px
          </span>
        </label>
        <label className="flex items-center gap-3 text-sm">
          <span className="shrink-0">纵向偏移</span>
          <input
            type="range"
            aria-label="纵向偏移"
            min={-MAX_OFFSET}
            max={MAX_OFFSET}
            step={1}
            value={offset.y}
            aria-valuetext={`纵向偏移 ${formatSigned(offset.y)} 像素`}
            onChange={(event) => {
              const nextY = event.currentTarget.valueAsNumber
              setOffset((prev) => ({ ...prev, y: nextY }))
            }}
            className="h-11 min-w-0 flex-1 accent-primary"
          />
          <span aria-hidden="true" className="w-12 text-right font-mono text-xs tabular-nums">
            {formatSigned(offset.y)} px
          </span>
        </label>
      </div>

      <p id={`${id}-help`} className="mt-1 text-xs text-muted-foreground">
        拖动海报、调节滑杆或按方向键移动色块版，按 0 或点击「归零对准」重合四角套准标记。屏幕模拟油墨叠色，实际印色取决于油墨与纸张。
      </p>
    </section>
  )
}
