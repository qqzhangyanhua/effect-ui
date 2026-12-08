"use client"

import { useEffect, useId, useRef, useState, type MouseEvent, type PointerEvent } from "react"
import { useAnimationActive } from "@/hooks/use-animation-active"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { advanceMesh, cloth, createMesh, drawMesh, project, stage, type Grip } from "./pinned-cloth-print/mesh"

export interface PinnedClothPrintProps {
  color?: string
  threadSpacing?: number
  lift?: number
  className?: string
}

interface FabricControls {
  pull: (side: number, x: number, y: number) => void
  release: () => void
}

function Fabric({ color, threadSpacing, lift }: Required<Pick<PinnedClothPrintProps, "threadSpacing" | "lift">> & { color?: string }) {
  const pattern = useId()
  const surface = useRef<HTMLDivElement>(null)
  const artwork = useRef<SVGSVGElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const handles = useRef<(HTMLButtonElement | null)[]>([])
  const engine = useRef<FabricControls | null>(null)
  const drag = useRef<{ id: number; side: number; dx: number; dy: number } | null>(null)
  const active = useAnimationActive(surface)
  const reduced = usePrefersReducedMotion()
  const [ready, setReady] = useState(false)
  const [held, setHeld] = useState<number | null>(null)

  useEffect(() => {
    const art = artwork.current
    const layer = canvas.current
    if (!art || !layer || reduced || !active) return
    const ctx = layer.getContext("2d")
    if (!ctx) return
    const mesh = createMesh()
    const image = new Image()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    layer.width = stage.width * dpr
    layer.height = stage.height * dpr
    let grip: Grip | null = null
    let frame = 0
    let last = 0
    let carry = 0
    function placeHandles() {
      mesh.corners.forEach((corner, side) => {
        const button = handles.current[side]
        if (!button) return
        const point = project(mesh.points[corner]!)
        button.style.left = `${point.x / stage.width * 100}%`
        button.style.top = `${point.y / stage.height * 100}%`
      })
    }
    function flat() {
      if (!art || !layer) return
      layer.style.visibility = "hidden"
      art.style.visibility = "visible"
      handles.current.forEach((handle, side) => {
        if (!handle) return
        handle.style.left = `${(cloth.x + side * cloth.width) / stage.width * 100}%`
        handle.style.top = `${(cloth.y + cloth.height) / stage.height * 100}%`
      })
    }
    function tick(now: number) {
      if (!ctx || !art || !layer) return
      carry += last ? Math.min(48, now - last) : 1000 / 60
      last = now
      let displacement = Infinity
      while (carry >= 1000 / 60) {
        displacement = advanceMesh(mesh, grip)
        carry -= 1000 / 60
      }
      if (!grip && displacement < .24) {
        frame = 0
        last = carry = 0
        flat()
        return
      }
      drawMesh(ctx, mesh, image, dpr)
      art.style.visibility = "hidden"
      layer.style.visibility = "visible"
      placeHandles()
      frame = requestAnimationFrame(tick)
    }
    image.onload = () => {
      engine.current = {
        pull(side, x, y) {
          const index = mesh.corners[side]!
          const ox = cloth.x + side * cloth.width
          const oy = cloth.y + cloth.height
          x = Math.max(18, Math.min(stage.width - 18, x))
          y = Math.max(cloth.y + 22, Math.min(stage.height - 18, y))
          grip = { index, x, y, z: Math.min(100, Math.hypot(x - ox, y - oy) * lift) }
          if (!frame) frame = requestAnimationFrame(tick)
        },
        release() { grip = null },
      }
      setReady(true)
    }
    const clone = art.cloneNode(true) as SVGSVGElement
    clone.setAttribute("color", getComputedStyle(art).color)
    clone.removeAttribute("style")
    clone.setAttribute("width", String(cloth.width * 2))
    clone.setAttribute("height", String(cloth.height * 2))
    image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone))
    function release() {
      drag.current = null
      grip = null
      setHeld(null)
    }
    window.addEventListener("blur", release)
    return () => {
      window.removeEventListener("blur", release)
      cancelAnimationFrame(frame)
      image.onload = null
      engine.current = null
      release()
      setReady(false)
      flat()
    }
  }, [active, reduced, color, lift, threadSpacing])

  function coordinates(event: PointerEvent<HTMLButtonElement>) {
    const box = surface.current!.getBoundingClientRect()
    return { x: (event.clientX - box.left) / box.width * stage.width, y: (event.clientY - box.top) / box.height * stage.height }
  }
  function beginDrag(event: PointerEvent<HTMLButtonElement>) {
    const side = Number(event.currentTarget.dataset.side)
    if (drag.current || event.button !== 0) return
    const point = coordinates(event)
    const box = event.currentTarget.getBoundingClientRect()
    const area = surface.current!.getBoundingClientRect()
    const dx = (box.left + box.width / 2 - event.clientX) / area.width * stage.width
    const dy = (box.top + box.height / 2 - event.clientY) / area.height * stage.height
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { id: event.pointerId, side, dx, dy }
    setHeld(side)
    engine.current?.pull(side, point.x + dx, point.y + dy)
  }
  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const grip = drag.current
    if (!grip || event.pointerId !== grip.id) return
    const point = coordinates(event)
    engine.current?.pull(grip.side, point.x + grip.dx, point.y + grip.dy)
  }
  function toggleLift(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail !== 0 || drag.current) return
    const side = Number(event.currentTarget.dataset.side)
    if (held === side) {
      engine.current?.release()
      setHeld(null)
      return
    }
    engine.current?.pull(side, side ? 202 : 158, 177)
    setHeld(side)
  }
  function blurGrip() {
    if (drag.current) return
    engine.current?.release()
    setHeld(null)
  }
  function releasePointer(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id !== event.pointerId) return
    drag.current = null
    engine.current?.release()
    setHeld(null)
  }

  return <>
    <div ref={surface} className="relative mx-auto w-full max-w-[480px]" style={{ aspectRatio: `${stage.width}/${stage.height}`, color: color ?? "var(--primary, #6352af)" }}>
      <svg viewBox={`0 0 ${stage.width} ${stage.height}`} className="absolute inset-0 h-full w-full"
        role="img" aria-label="两上角固定的经纬织纹海报，印有同心圆与 WEFT 字样">
        <svg ref={artwork} x={cloth.x} y={cloth.y} width={cloth.width} height={cloth.height} viewBox="0 0 218 260">
          <defs><pattern id={pattern} patternUnits="userSpaceOnUse" width={threadSpacing} height={threadSpacing}>
            <path d={`M0 0h${threadSpacing} M0 0v${threadSpacing}`} stroke="#19221e" opacity=".18" strokeWidth=".55" />
            <path d={`M0 1h${threadSpacing}`} stroke="white" opacity=".34" strokeWidth=".6" />
          </pattern></defs>
          <rect width="218" height="260" fill="#efe2c2" />
          <g fill="none" stroke="currentColor" strokeWidth="8">
            {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="63" cy="72" rx={14 + i * 15} ry={10 + i * 11} transform="rotate(-28 63 72)" />)}
          </g>
          <rect y="170" width="218" height="90" fill="#efe2c2" />
          <path fill="currentColor" d="M10 184h9l5 42 6-29h7l6 29 5-42h9l-9 62H38l-5-29-5 29H18z
            M64 184h36v9H74v17h22v9H74v18h26v9H64z M111 184h38v9h-28v19h24v9h-24v25h-10z
            M157 184h51v9h-20v53h-11v-53h-20z" />
          <rect width="218" height="260" fill={`url(#${pattern})`} />
        </svg>
      </svg>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" style={{ visibility: "hidden" }} />
      {[0, 1].map((side) => <span key={side} aria-hidden="true" className="absolute size-2 -translate-1/2 rounded-full border border-black/40 bg-stone-400 shadow"
        style={{ left: `${(cloth.x + side * cloth.width) / stage.width * 100}%`, top: `${cloth.y / stage.height * 100}%` }} />)}
      {ready && active && !reduced && [0, 1].map((side) => <button key={side} type="button"
        ref={(node) => { handles.current[side] = node }} aria-label={side ? "拎起右下角" : "拎起左下角"} aria-pressed={held === side}
        className="absolute flex size-11 -translate-1/2 touch-none items-center justify-center rounded-full cursor-grab active:cursor-grabbing"
        style={{ left: `${(cloth.x + side * cloth.width) / stage.width * 100}%`, top: `${(cloth.y + cloth.height) / stage.height * 100}%` }}
        data-side={side} onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={releasePointer} onPointerCancel={releasePointer} onLostPointerCapture={releasePointer}
        onClick={toggleLift} onBlur={blurGrip}>
        <span aria-hidden="true" className="size-3 rounded-full border-2 border-stone-800 bg-amber-100 shadow" />
      </button>)}
    </div>
    <p className="border-t px-5 py-3 text-center text-sm text-muted-foreground">
      {ready && active && !reduced ? "拖动任一下角，松手回落。键盘可按 Enter 拎起或放下。" : "平面织纹 · 上方两角固定"}
    </p>
  </>
}

export function PinnedClothPrint({ color, threadSpacing = 3, lift = .7, className }: PinnedClothPrintProps) {
  return <section aria-label="布面海报" className={`rounded-xl border bg-card text-card-foreground ${className ?? ""}`}>
    <Fabric color={color} lift={lift} threadSpacing={Math.max(1, threadSpacing)} />
  </section>
}
