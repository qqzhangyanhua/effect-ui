"use client"

import { ReactionTray } from "../effects/reaction-tray"

export function ReactionTrayDemo({
  color,
  size = 64,
  duration = 480,
}: {
  color?: string
  size?: number
  duration?: number
} = {}) {
  return (
    <div className="flex min-h-64 items-center justify-center px-6 py-10">
      <ReactionTray color={color} duration={duration} size={size} />
    </div>
  )
}
