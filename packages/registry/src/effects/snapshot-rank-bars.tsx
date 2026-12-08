"use client"

import { useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface RankSnapshot {
  label: string
  entries: readonly { id: string; label: string; value: number }[]
}

export interface SnapshotRankBarsProps {
  snapshots?: readonly RankSnapshot[]
  title?: string
  duration?: number
  color?: string
  className?: string
}

const stock = [
  ["notebook", "笔记本", 840, 870], ["ruler", "黄铜尺", 760, 710],
  ["pencil", "铅笔组", 670, 780], ["ink", "瓶装墨水", 590, 990], ["clip", "票夹", 410, 520],
] as const

const months = ["四月", "五月"].map((label, month) => ({
  label, entries: stock.map(([id, name, april, may]) => ({ id, label: name, value: month ? may : april })),
}))

function orderSnapshots(snapshots: readonly RankSnapshot[]) {
  let previous = new Map<string, number>()
  return snapshots.map(({ entries }) => {
    const rows = [...entries].sort((a, b) => b.value - a.value ||
      (previous.get(a.id) ?? Infinity) - (previous.get(b.id) ?? Infinity))
    previous = new Map(rows.map((row, rank) => [row.id, rank]))
    return rows
  })
}

export function SnapshotRankBars({ snapshots = months, title = "文具销量", duration = 650, color, className }: SnapshotRankBarsProps) {
  const [selected, setSelected] = useState(0)
  const reduced = usePrefersReducedMotion()
  const index = Math.min(selected, snapshots.length - 1)
  const periods = orderSnapshots(snapshots)
  const rows = periods[index] ?? []
  const previous = new Map(periods[index - 1]?.map((row, rank) => [row.id, rank]))
  const max = Math.max(1, ...snapshots.flatMap(({ entries }) => entries.map((row) => row.value)))
  const transitionDuration = reduced ? "0ms" : `${duration}ms`
  const ink = color ?? "var(--primary, #7457a3)"

  return (
    <section aria-label={title} className={`rounded-xl border bg-card p-5 text-card-foreground sm:p-8 ${className ?? ""}`}>
      <h3 className="mb-4 text-2xl font-semibold">{title}</h3>
      <div className="mb-5 flex flex-wrap gap-1" role="group" aria-label="数据快照">
        {snapshots.map(({ label }, i) => <button type="button" key={label} aria-pressed={index === i}
          className="min-h-11 rounded-full border px-4 text-sm aria-pressed:bg-foreground aria-pressed:text-background"
          onClick={() => setSelected(i)}>{label}</button>)}
      </div>
      <ol className="relative" style={{ height: rows.length * 64 }}>
        {rows.map((row, rank) => {
          const prior = previous.get(row.id)
          const change = prior === undefined ? 0 : prior - rank
          const delta = change === 0 ? "持平" : `${change > 0 ? "升" : "降"} ${Math.abs(change)}`
          return <li key={row.id} className="absolute inset-x-0 top-0 flex h-16 items-center gap-3 transition-transform motion-reduce:transition-none"
            style={{ transform: `translateY(${rank * 64}px)`, transitionDuration }}>
            <span className="w-7 font-mono text-xl text-muted-foreground">{rank + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex justify-between gap-1 text-sm">
                <span className="font-semibold">{row.label}</span>
                <span className="tabular-nums">
                  {index > 0 && <small className="mr-2 text-muted-foreground">{prior === undefined ? "新增" : delta}</small>}
                  {row.value.toLocaleString("en-US")}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-sm bg-muted"><div className="h-full origin-left transition-transform motion-reduce:transition-none"
                style={{ backgroundColor: ink, transform: `scaleX(${Math.max(0, row.value) / max})`, transitionDuration }} /></div>
            </div>
          </li>
        })}
      </ol>
      {!rows.length && <p>此期暂无数据</p>}
    </section>
  )
}
