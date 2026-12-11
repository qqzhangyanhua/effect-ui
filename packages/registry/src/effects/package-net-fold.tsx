"use client"

import { useState, type CSSProperties, type ReactNode } from "react"

export interface PackageNetFoldProps {
  color?: string
  showCreases?: boolean
  showLabels?: boolean
  className?: string
}

// The four edge midpoints are print registration points on every square.
// Turning either tile keeps both ribbons aligned across a shared edge.
function CartonPrint({ face, color, labels, tint }: {
  face: string
  color: string
  labels: boolean
  tint: number
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
      <rect width="100" height="100" fill="#f3dec0" />
      <path d="M0 50 A50 50 0 0 0 50 0 M50 100 A50 50 0 0 1 100 50"
        fill="none" stroke={color} strokeWidth="30" />
      <path d="M0 50 A50 50 0 0 0 50 0 M50 100 A50 50 0 0 1 100 50"
        fill="none" stroke="#f3dec0" strokeWidth="3" />
      {labels && <text x="50" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#302b26">{face}</text>}
      <rect width="100" height="100" fill="#302b26" opacity={tint} />
      <rect x=".4" y=".4" width="99.2" height="99.2" fill="none" stroke="#604638" strokeWidth=".8" />
    </svg>
  )
}

function Hinge({ style, crease, children, animated }: {
  style: CSSProperties
  crease: string
  children: ReactNode
  animated: boolean
}) {
  return (
    <div className={`absolute h-full w-full transform-3d ${animated ? "transition-transform duration-500 ease-in-out motion-reduce:transition-none" : ""}`}
      style={style}>
      {children}
      {crease && <i className={`pointer-events-none absolute border-dashed border-[#543929] ${crease}`} />}
    </div>
  )
}

function foldAngle(progress: number, start: number, end: number) {
  return 90 * Math.max(0, Math.min(1, (progress - start) / (end - start)))
}

export function PackageNetFold({ color = "#be542f", showCreases = true, showLabels = true, className }: PackageNetFoldProps) {
  const [progress, setProgress] = useState(0)
  const [animated, setAnimated] = useState(false)
  const walls = foldAngle(progress, 0, 66)
  const ends = foldAngle(progress, 18, 82)
  const lid = foldAngle(progress, 56, 100)
  const print = (face: string, tint: number) => <CartonPrint face={face} color={color} labels={showLabels} tint={tint} />
  const crease = (edge: string) => showCreases ? edge : ""
  const move = (value: number, transition: boolean) => {
    setAnimated(transition)
    setProgress(value)
  }

  return (
    <section aria-label="包装刀模折叠" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">包装刀模折叠</h3>
        <div className="flex gap-1">
          {(["展开", "合拢"] as const).map((label, index) => (
            <button key={label} type="button" aria-pressed={progress === index * 100} onClick={() => move(index * 100, true)}
              className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background">{label}</button>
          ))}
        </div>
      </div>
      <div role="img" aria-label={`六面纸盒，折叠 ${progress}%`} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e9e5dc]"
        style={{ backgroundImage: "radial-gradient(#bdb5a9 .7px, transparent .9px)", backgroundSize: "12px 12px" }}>
        <div className={`absolute left-1/2 top-1/2 aspect-square w-1/5 transform-3d ${animated ? "transition-transform duration-500 motion-reduce:transition-none" : ""}`}
          style={{ transform: `translate(-50%, ${-90 - (walls - lid) * .55}%) scale(${1 + lid / 450}) rotateX(42deg) rotateZ(-24deg)` }}>
          {print("顶面", 0)}
          <Hinge animated={animated} crease={crease("inset-y-0 right-0 border-r")} style={{ left: "-100%", transformOrigin: "right center", transform: `rotateY(${-walls}deg)` }}>
            {print("左侧", .10)}
          </Hinge>
          <Hinge animated={animated} crease={crease("inset-y-0 left-0 border-l")} style={{ left: "100%", transformOrigin: "left center", transform: `rotateY(${walls}deg)` }}>
            {print("右侧", .13)}
          </Hinge>
          <Hinge animated={animated} crease={crease("inset-x-0 top-0 border-t")} style={{ top: "100%", transformOrigin: "center top", transform: `rotateX(${-ends}deg)` }}>
            {print("正面", .05)}
            <Hinge animated={animated} crease={crease("inset-x-0 top-0 border-t")} style={{ top: "100%", transformOrigin: "center top", transform: `rotateX(${-lid}deg)` }}>
              {print("底面", .15)}
            </Hinge>
          </Hinge>
          <Hinge animated={animated} crease={crease("inset-x-0 bottom-0 border-b")} style={{ top: "-100%", transformOrigin: "center bottom", transform: `rotateX(${ends}deg)` }}>
            {print("背面", .08)}
          </Hinge>
        </div>
      </div>
      <label className="mt-3 flex items-center gap-3 text-sm">
        折叠进度
        <input aria-label="折叠进度" type="range" min={0} max={100} value={progress} aria-valuetext={`${progress}%`}
          onChange={(event) => move(event.currentTarget.valueAsNumber, false)} className="h-11 min-w-0 flex-1 accent-primary" />
        <span aria-hidden="true" className="w-10 text-right font-mono tabular-nums">{progress}%</span>
      </label>
    </section>
  )
}
