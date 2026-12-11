"use client"

import { useId, useState } from "react"

export interface ContourLevelSweepProps {
  color?: string
  showContours?: boolean
  showSummits?: boolean
  className?: string
}

// Survey rings of a fictional ridge. The 50 m pass lies between the 40 and 60 m rings.
const terrain = [
  { height: 20, fill: "#ece1ab", rings: [
    "M28 124C21 98 36 69 63 56S110 22 148 40C171 52 184 71 206 65S248 39 277 53S335 90 334 120S309 163 276 169S234 172 207 159S167 151 144 163S96 185 67 168S34 147 28 124Z",
  ] },
  { height: 40, fill: "#d6d191", rings: [
    "M47 121C39 98 55 77 76 66S112 42 138 54S166 88 184 89S211 83 229 73S261 59 280 72S317 98 316 119S291 149 271 154S235 156 214 142S182 127 160 141S109 166 85 155S53 139 47 121Z",
  ] },
  { height: 60, fill: "#b7be82", rings: [
    "M62 116C57 96 75 80 91 70S120 59 137 71S157 92 161 106S153 129 138 137S108 152 91 145S66 133 62 116Z",
    "M202 109C205 94 221 88 237 80S268 76 282 87S302 106 299 121S277 142 259 145S232 139 219 132S200 120 202 109Z",
  ] },
  { height: 80, fill: "#97a774", rings: [
    "M76 113C73 99 87 84 101 77S127 73 136 85S151 103 146 115S126 132 113 136S81 128 76 113Z",
    "M217 108C223 96 234 94 245 88S268 88 278 98S290 117 281 125S259 136 247 131S213 122 217 108Z",
  ] },
  { height: 100, fill: "#80926c", rings: [
    "M88 109C89 95 104 84 115 84S133 95 135 106S124 122 113 126S87 120 88 109Z",
    "M230 109C232 101 246 95 255 96S274 103 274 112S262 124 252 123S229 118 230 109Z",
  ] },
  { height: 120, fill: "#687e64", rings: [
    "M101 104C103 96 113 90 119 95S129 108 121 114S99 116 101 104Z",
    "M243 108C246 102 254 101 259 105S264 114 257 117S239 115 243 108Z",
  ] },
] as const
const minWater = terrain[0].height
const maxWater = terrain[4].height

export function ContourLevelSweep({ color = "#83b5bc", showContours = true, showSummits = true, className }: ContourLevelSweepProps) {
  const [index, setIndex] = useState(1)
  const id = useId()
  const shore = terrain[index]!
  const condition = shore.rings.length === 1 ? "鞍部露出 · 一片陆地" : "鞍部淹没 · 两座岛屿"

  return (
    <section aria-label="水位等高线" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">水位等高线</h3>
        <span className="text-sm text-muted-foreground">{condition}</span>
      </div>
      <svg role="img" aria-label={`双峰地形，水位 ${shore.height} 米，${condition}`} viewBox="0 0 360 210" className="block w-full rounded-xl">
        <defs>
          <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M3 9h3m6 0h1" fill="none" stroke="#f8faf1" strokeWidth=".8" />
          </pattern>
        </defs>
        <rect width="360" height="210" fill={color} />
        <rect width="360" height="210" fill={`url(#${id})`} />
        {terrain.slice(index).map((band) => <g key={band.height} data-elevation={band.height}>
          {band.rings.map((d) => <path key={d} d={d} fill={showContours ? band.fill : shore.fill}
            stroke={band === shore ? "#385b59" : showContours ? "#6b7757" : "none"} strokeWidth={band === shore ? 1.8 : .8} />)}
        </g>)}
        {showSummits && <g fill="#fcf6de" stroke="#344a42" strokeWidth=".8">
          <path d="m108 109 5-9 5 9z M247 113l5-9 5 9z" />
        </g>}
        <g transform="translate(181 111)" fill="#334f4b">
          <circle r="2.5" stroke="#faf3d8" strokeWidth="1" />
          <text y="12" fontSize="8" fontWeight="600" textAnchor="middle">鞍部 50 m</text>
        </g>
      </svg>
      <label className="mt-3 flex items-center gap-3 text-sm">
        水位
        <input type="range" aria-label="水位" min={minWater} max={maxWater} step={20}
          value={shore.height} aria-valuetext={`${shore.height} 米，${condition}`}
          onChange={(event) => setIndex((event.currentTarget.valueAsNumber - minWater) / 20)}
          className="h-11 min-w-0 flex-1 accent-primary" />
        <span aria-hidden="true" className="w-12 text-right font-mono tabular-nums">{shore.height} m</span>
      </label>
    </section>
  )
}
