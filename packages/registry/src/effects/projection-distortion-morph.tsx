"use client"

import { useState } from "react"

export interface ProjectionDistortionMorphProps {
  color?: string
  showGrid?: boolean
  showCircles?: boolean
  className?: string
}

type Pt = { x: number; y: number }

function mercator(lon: number, lat: number): Pt {
  return { x: lon, y: Math.log(Math.tan(Math.PI / 4 + lat / 2)) }
}

function sinusoidal(lon: number, lat: number): Pt {
  return { x: lon * Math.cos(lat), y: lat }
}

function dest(lon: number, lat: number, az: number, dist: number) {
  const sinLat = Math.sin(lat)
  const cosLat = Math.cos(lat)
  const sinD = Math.sin(dist)
  const cosD = Math.cos(dist)
  const lat2 = Math.asin(sinLat * cosD + cosLat * sinD * Math.cos(az))
  const lon2 = lon + Math.atan2(Math.sin(az) * sinD * cosLat, cosD - sinLat * Math.sin(lat2))
  return { lon: lon2, lat: lat2 }
}

function ring(lon: number, lat: number, radius: number, count: number) {
  return Array.from({ length: count }, (_, i) => dest(lon, lat, (i / count) * Math.PI * 2, radius))
}

function area(points: Pt[]) {
  let sum = 0
  for (let i = 0; i < points.length; i++) {
    const a = points[i]!
    const b = points[(i + 1) % points.length]!
    sum += a.x * b.y - b.x * a.y
  }
  return Math.abs(sum) / 2
}

function lerp(a: Pt, b: Pt, t: number): Pt {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}

function fit(point: Pt, box: { minX: number; maxX: number; minY: number; maxY: number }): Pt {
  const s = Math.min(312 / (box.maxX - box.minX), 150 / (box.maxY - box.minY))
  return {
    x: 180 + (point.x - (box.minX + box.maxX) / 2) * s,
    y: 100 - (point.y - (box.minY + box.maxY) / 2) * s,
  }
}

function bounds(points: Pt[]) {
  return {
    minX: Math.min(...points.map((p) => p.x)),
    maxX: Math.max(...points.map((p) => p.x)),
    minY: Math.min(...points.map((p) => p.y)),
    maxY: Math.max(...points.map((p) => p.y)),
  }
}

function projectLine(lons: number[], lats: number[], project: (lon: number, lat: number) => Pt) {
  return lons.map((lon, i) => project(lon, lats[i]!))
}

const meridians = [-Math.PI, -Math.PI * 2 / 3, -Math.PI / 3, 0, Math.PI / 3, Math.PI * 2 / 3, Math.PI]
const parallels = [-Math.PI / 3, -Math.PI / 6, 0, Math.PI / 6, Math.PI / 3]
const latSamples = Array.from({ length: 17 }, (_, i) => -Math.PI / 3 + i * Math.PI / 24)
const lonSamples = Array.from({ length: 25 }, (_, i) => -Math.PI + i * Math.PI / 12)
const eqRing = ring(0, 0, 8 * Math.PI / 180, 24)
const highRing = ring(0, Math.PI / 3, 8 * Math.PI / 180, 24)

function mapped(project: (lon: number, lat: number) => Pt) {
  const mesh = [
    ...meridians.flatMap((lon) => latSamples.map((lat) => project(lon, lat))),
    ...parallels.flatMap((lat) => lonSamples.map((lon) => project(lon, lat))),
  ]
  const box = bounds(mesh)
  const place = (lon: number, lat: number) => fit(project(lon, lat), box)
  return {
    meridians: meridians.map((lon) => projectLine(latSamples.map(() => lon), latSamples, place)),
    parallels: parallels.map((lat) => projectLine(lonSamples, lonSamples.map(() => lat), place)),
    eq: eqRing.map((p) => place(p.lon, p.lat)),
    high: highRing.map((p) => place(p.lon, p.lat)),
    eqArea: area(eqRing.map((p) => project(p.lon, p.lat))),
    highArea: area(highRing.map((p) => project(p.lon, p.lat))),
  }
}

const mercatorMap = mapped(mercator)
const sineMap = mapped(sinusoidal)

function blendLine(a: Pt[], b: Pt[], t: number) {
  return a.map((point, i) => lerp(point, b[i]!, t))
}

function poly(points: Pt[]) {
  return points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ")
}

export function ProjectionDistortionMorph({ color = "#d4a24c", showGrid = true, showCircles = true, className }: ProjectionDistortionMorphProps) {
  const [progress, setProgress] = useState(0)
  const t = progress / 100
  const eq = blendLine(mercatorMap.eq, sineMap.eq, t)
  const high = blendLine(mercatorMap.high, sineMap.high, t)
  const eqArea = mercatorMap.eqArea + (sineMap.eqArea - mercatorMap.eqArea) * t
  const highArea = mercatorMap.highArea + (sineMap.highArea - mercatorMap.highArea) * t
  const ratio = highArea / eqArea

  return (
    <section aria-label="投影变形" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">投影变形</h3>
        <output className="text-sm text-muted-foreground">60° / 赤道面积 {ratio.toFixed(2)}</output>
      </div>
      <div className="mb-3 flex flex-wrap gap-1">
        <button type="button" aria-pressed={progress === 0} onClick={() => setProgress(0)}
          className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">墨卡托</button>
        <button type="button" aria-pressed={progress === 100} onClick={() => setProgress(100)}
          className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">等面积</button>
      </div>
      <svg role="img" data-progress={progress} data-area-ratio={ratio.toFixed(3)}
        aria-label={`投影进度 ${progress}%，高纬与赤道小圆面积比 ${ratio.toFixed(2)}`}
        viewBox="0 0 360 210" className="block w-full rounded-xl bg-[#d9e2d4]">
        <rect width="360" height="210" fill="#cfd8c8" />
        {showGrid && meridians.map((_, i) => (
          <polyline key={`m${i}`} points={poly(blendLine(mercatorMap.meridians[i]!, sineMap.meridians[i]!, t))}
            fill="none" stroke="#7f8b78" strokeWidth=".8" />
        ))}
        {showGrid && parallels.map((_, i) => (
          <polyline key={`p${i}`} points={poly(blendLine(mercatorMap.parallels[i]!, sineMap.parallels[i]!, t))}
            fill="none" stroke="#7f8b78" strokeWidth=".8" />
        ))}
        {showCircles && <polygon points={poly(eq)} fill="#6f8f9a66" stroke="#4a6a74" strokeWidth="1.2" />}
        {showCircles && <polygon points={poly(high)} fill={`${color}66`} stroke={color} strokeWidth="1.2" />}
        <text x="180" y="198" textAnchor="middle" fontSize="11" fill="#3d4540">赤道小圆与 60° 小圆</text>
      </svg>
      <label className="mt-3 flex items-center gap-3 text-sm">
        投影
        <input aria-label="投影" type="range" min={0} max={100} value={progress}
          onChange={(event) => setProgress(event.currentTarget.valueAsNumber)} className="h-11 min-w-0 flex-1 accent-primary" />
      </label>
    </section>
  )
}
