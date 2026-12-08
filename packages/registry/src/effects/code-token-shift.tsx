"use client"

import { useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export interface CodeToken {
  id: string
  text: string
  highlight?: boolean
}

export interface CodeFrame {
  label: string
  lines: readonly (readonly CodeToken[])[]
}

export interface CodeTokenShiftProps {
  frames?: readonly CodeFrame[]
  duration?: number
  fontSize?: number
  color?: string
  className?: string
}

const start = { id: "assign", text: "const tags = ", highlight: true }
const items = { id: "input", text: "items" }
const filter = { id: "filter", text: ".filter(ok)", highlight: true }
const map = { id: "map", text: ".map(toTag)", highlight: true }
const indent = { id: "indent", text: "  " }

const example: readonly CodeFrame[] = [
  { label: "连续调用", lines: [[start, items], [indent, filter, map]] },
  {
    label: "拆成多行",
    lines: [[start, items], [indent, filter], [{ ...indent, id: "indent-2" }, map]],
  },
  {
    label: "加入排序",
    lines: [[start, items], [indent, filter], [{ ...indent, id: "indent-2" }, map],
      [{ ...indent, id: "indent-3" }, { id: "sort", text: ".sort(byName)", highlight: true }]],
  },
]

function positionTokens(frame: CodeFrame) {
  return new Map(frame.lines.flatMap((line, row) => {
    let column = 0
    return line.map((token) => {
      const placement = { ...token, row, column }
      column += token.text.length
      return [token.id, placement] as const
    })
  }))
}

export function CodeTokenShift({ frames = example, duration = 560, fontSize = 15, color, className }: CodeTokenShiftProps) {
  const [selection, setSelection] = useState({ current: 0, previous: 0 })
  const reduced = usePrefersReducedMotion()
  const index = Math.min(selection.current, frames.length - 1)
  const frame = frames[index]
  const places = frames.map(positionTokens)
  const current = places[index]
  if (!frame || !current) return null

  const all = new Map(places.flatMap((positions) => [...positions]))
  const previous = places[selection.previous]
  const text = frame.lines.map((line) => line.map((token) => token.text).join("")).join("\n")
  const lineWidth = Math.max(1, ...frames.flatMap(({ lines }) => lines.map((line) =>
    line.reduce((width, token) => width + token.text.length, 0))))
  const lineCount = Math.max(1, ...frames.map(({ lines }) => lines.length))

  return (
    <section aria-label="代码词元换位" className={`rounded-2xl border bg-card p-4 text-card-foreground sm:p-6 ${className ?? ""}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold tracking-tight">代码词元换位</h3>
        <div role="group" aria-label="代码步骤" className="flex flex-wrap gap-1">
          {frames.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={index === i}
              onClick={() => setSelection({ current: i, previous: index })}
              className="min-h-11 rounded-full border px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-foreground aria-pressed:text-background">
              {label}
            </button>
          ))}
        </div>
      </div>
      <pre className="sr-only"><code>{text}</code></pre>
      <div role="region" aria-label="代码预览" tabIndex={0}
        className="overflow-x-auto rounded-xl border bg-muted/45 p-4 focus-visible:outline-2 focus-visible:outline-ring sm:p-5">
        <div aria-hidden="true" className="relative font-mono leading-[1.7] whitespace-pre"
          style={{ fontSize, fontVariantLigatures: "none", minWidth: `${lineWidth}ch`, height: `${lineCount * 1.7}em` }}>
          {Array.from(all, ([id, fallback]) => {
            const placement = current.get(id)
            const token = placement ?? previous?.get(id) ?? fallback
            return (
              <span key={id} data-code-token={id}
                className="absolute top-0 left-0 transition-[transform,opacity] ease-out motion-reduce:transition-none"
                style={{
                  transform: `translate(${token.column}ch, ${token.row * 1.7}em)`,
                  color: token.highlight ? color ?? "var(--primary)" : undefined,
                  opacity: placement ? 1 : 0,
                  transitionDuration: reduced ? "0ms" : `${duration}ms`,
                }}>
                {token.text}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
