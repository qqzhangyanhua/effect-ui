"use client"

import { useEffect, useRef, useState } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { sampleLesson } from "./word-clock-caption/sample"

export interface CaptionTrack {
  src: string
  transcript: string
  words?: readonly { text: string; start: number; end: number }[]
}

export interface WordClockCaptionProps {
  track?: CaptionTrack
  title?: string
  color?: string
  fontSize?: number
  className?: string
}

export function WordClockCaption({ track = sampleLesson, title = "听读练习", color, fontSize = 38, className }: WordClockCaptionProps) {
  const player = useRef<HTMLAudioElement>(null)
  const [time, setTime] = useState(0)
  const [failed, setFailed] = useState(false)
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    const audio = player.current
    if (!audio) return
    let frame = 0
    const read = () => setTime(audio.currentTime)
    const tick = () => {
      read()
      frame = requestAnimationFrame(tick)
    }
    const synchronize = () => {
      cancelAnimationFrame(frame)
      read()
      if (!audio.paused && !audio.ended && !audio.seeking && !reduced) frame = requestAnimationFrame(tick)
    }
    const events = ["play", "playing", "pause", "ended", "seeking", "seeked", "ratechange", "loadedmetadata", "emptied"]
    events.forEach((event) => audio.addEventListener(event, synchronize))
    audio.addEventListener("timeupdate", read)
    synchronize()
    return () => {
      events.forEach((event) => audio.removeEventListener(event, synchronize))
      audio.removeEventListener("timeupdate", read)
      cancelAnimationFrame(frame)
    }
  }, [track.src, reduced])
  const ink = color ?? "var(--primary, #7554ac)"

  return (
    <section aria-label={title} className={`rounded-xl border bg-card p-5 text-card-foreground sm:p-8 ${className ?? ""}`}>
      <h3 className="border-b pb-4 text-sm font-semibold">{title}</h3>
      {track.words?.length ? <p className="my-9 flex flex-wrap gap-x-2 gap-y-3 leading-tight" style={{ fontSize }}>
        {track.words.map(({ text, start, end }, index) => {
          const active = time >= start && time < end
          const progress = active ? (time - start) / (end - start) : 0
          return <span key={index} aria-current={active ? "time" : undefined} className="relative isolate rounded-sm px-1">
            {active && !reduced && <span aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 rounded-sm opacity-35"
              style={{ width: `${progress * 100}%`, backgroundColor: ink }} />}
            <span style={{ textDecorationLine: active ? "underline" : undefined, textDecorationColor: ink, textUnderlineOffset: ".16em" }}>{text}</span>
            {" "}
          </span>
        })}
      </p> : <p className="my-9" style={{ fontSize }}>{track.transcript}</p>}
      <audio ref={player} src={track.src} controls preload="metadata" aria-label={title}
        className="w-full" onLoadStart={() => setFailed(false)} onError={() => setFailed(true)} />
      {failed && <p role="status" className="mt-2 text-sm">音频无法播放，可阅读上方文字。</p>}
    </section>
  )
}
