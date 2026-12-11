"use client"

import { useId, useState, type KeyboardEvent, type PointerEvent } from "react"

export interface OcclusionLightStageProps {
  color?: string
  showPrint?: boolean
  keyStep?: number
  className?: string
}

type Point = { x: number; y: number }
type Rect = Point & { width: number; height: number }

const stage = { x: 0, y: 0, width: 360, height: 210 }
const walls: Rect[] = [
  { x: 116, y: 38, width: 13, height: 91 },
  { x: 209, y: 119, width: 75, height: 12 },
  { x: 241, y: 49, width: 23, height: 23 },
]
const presets = [
  { label: "西侧", x: 64, y: 80 },
  { label: "过墙角", x: 151, y: 145 },
  { label: "东侧", x: 311, y: 70 },
] as const
const corners = (rect: Rect) => [
  { x: rect.x, y: rect.y }, { x: rect.x + rect.width, y: rect.y },
  { x: rect.x + rect.width, y: rect.y + rect.height }, { x: rect.x, y: rect.y + rect.height },
]
const edges = [stage, ...walls].flatMap((rect) => {
  const points = corners(rect)
  return points.map((a, i) => ({ a, b: points[(i + 1) % points.length]! }))
})

// Cast just to either side of each corner so a silhouette can extend to the next wall.
function visibilityPolygon(light: Point) {
  const angles = edges.flatMap(({ a }) => {
    const angle = Math.atan2(a.y - light.y, a.x - light.x)
    return [angle - 0.00001, angle, angle + 0.00001]
  })
  return angles.sort((a, b) => a - b).map((angle) => {
    const dx = Math.cos(angle)
    const dy = Math.sin(angle)
    let nearest = Infinity
    for (const { a, b } of edges) {
      const vertical = a.x === b.x
      const direction = vertical ? dx : dy
      if (Math.abs(direction) < 1e-10) continue
      const distance = (vertical ? a.x - light.x : a.y - light.y) / direction
      const cross = vertical ? light.y + dy * distance : light.x + dx * distance
      const start = vertical ? a.y : a.x
      const end = vertical ? b.y : b.x
      if (distance >= 0 && cross >= Math.min(start, end) - 1e-8 && cross <= Math.max(start, end) + 1e-8) {
        nearest = Math.min(nearest, distance)
      }
    }
    return `${(light.x + dx * nearest).toFixed(3)},${(light.y + dy * nearest).toFixed(3)}`
  }).join(" ")
}

export function OcclusionLightStage({ color = "#efbc68", showPrint = true, keyStep = 6, className }: OcclusionLightStageProps) {
  const [light, setLight] = useState<Point>(presets[0])
  const id = useId()
  const place = (x: number, y: number) => {
    const next = { x: Math.max(4, Math.min(stage.width - 4, Math.round(x))), y: Math.max(4, Math.min(stage.height - 4, Math.round(y))) }
    if (walls.some((w) => next.x >= w.x - 1 && next.x <= w.x + w.width + 1 && next.y >= w.y - 1 && next.y <= w.y + w.height + 1)) return
    setLight(next)
  }
  const drag = (event: PointerEvent<SVGSVGElement>) => {
    const matrix = event.currentTarget.getScreenCTM()
    if (!matrix) return
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    place(point.x, point.y)
  }
  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    const step = Math.max(1, Math.round(keyStep))
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    const delta = moves[event.key]
    if (!delta) return
    event.preventDefault()
    place(light.x + delta[0], light.y + delta[1])
  }

  return (
    <section aria-label="光源遮挡剧场" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <h3 className="mb-3 text-xl font-semibold tracking-tight">光源遮挡剧场</h3>
      <svg viewBox="0 0 360 210" role="group" aria-label="移动灯位" aria-describedby={`${id}-help ${id}-position`} tabIndex={0}
        className="block w-full touch-none cursor-crosshair rounded-xl bg-[#293337] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        onKeyDown={onKeyDown} onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          event.currentTarget.focus()
          drag(event)
        }}
        onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) drag(event) }}>
        <defs>
          <mask id={`${id}-light`} maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="210">
            <polygon points={visibilityPolygon(light)} fill="white" />
          </mask>
          <pattern id={`${id}-tiles`} patternUnits="userSpaceOnUse" width="18" height="18">
            <path d="M0 18V0H18" stroke="#473f38" strokeWidth=".65" fill="none" />
          </pattern>
        </defs>
        <g mask={`url(#${id}-light)`}>
          <rect width="360" height="210" fill={color} />
          <rect width="360" height="210" fill={`url(#${id}-tiles)`} />
          {showPrint && <g fill="none" stroke="#884f38" strokeWidth="3">
            {[30, 22, 14, 6].map((r) => <circle key={r} cx="177" cy="80" r={r} />)}
            {[0, 9, 18, 27, 36].map((offset) => <path key={offset} transform={`translate(${offset},0)`} d="M144 180l17-29 17 29" />)}
          </g>}
        </g>
        {walls.map((w) => <g key={w.x}>
          <rect {...w} fill="#454340" stroke="#24282a" strokeWidth="1" />
          <path d={`M${w.x + 2} ${w.y + w.height - 2}V${w.y + 2}h${w.width - 4}`} stroke="#b3afa3" fill="none" />
        </g>)}
        <g transform={`translate(${light.x} ${light.y})`}>
          <circle r="8" fill="#fff4ce" stroke="#3a3734" strokeWidth="2" />
          <circle r="3" fill="#e48830" />
        </g>
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        {presets.map((p) => <button key={p.label} type="button" onClick={() => setLight(p)} aria-pressed={p.x === light.x && p.y === light.y}
          className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">{p.label}</button>)}
      </div>
      <p id={`${id}-help`} className="mt-2 text-sm text-muted-foreground">拖动灯，或聚焦画面后按方向键移动。</p>
      <output id={`${id}-position`} className="sr-only">灯位 {light.x}, {light.y}</output>
    </section>
  )
}
