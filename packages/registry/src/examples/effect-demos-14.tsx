"use client"

import { BeamsCollision } from "../effects/beams-collision"
import { ShuffleGridHero } from "../effects/shuffle-grid-hero"
import { VortexBackground } from "../effects/vortex-background"

export function VortexBackgroundDemo({
  count = 96,
  speed = 1,
  color,
  intensity = 0.32,
}: {
  count?: number
  speed?: number
  color?: string
  intensity?: number
} = {}) {
  return <VortexBackground className="w-full" count={count} speed={speed} color={color} intensity={intensity} />
}

export function BeamsCollisionDemo({
  count = 6,
  speed = 1,
  color = "#cffafe",
  intensity = 1,
}: {
  count?: number
  speed?: number
  color?: string
  intensity?: number
} = {}) {
  return <BeamsCollision className="w-full" count={count} speed={speed} color={color} intensity={intensity} />
}

export function ShuffleGridHeroDemo({ interval = 1800 }: { interval?: number } = {}) {
  return <ShuffleGridHero className="w-full" interval={interval} />
}
