"use client"

import { CardTossStack } from "../effects/card-toss-stack"

export function CardTossStackDemo({
  color,
  size = 280,
  duration = 700,
}: {
  color?: string
  size?: number
  duration?: number
} = {}) {
  return (
    <div className="flex min-h-80 items-center justify-center px-6 py-10">
      <CardTossStack color={color} duration={duration} size={size} />
    </div>
  )
}
