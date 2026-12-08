"use client"

import { FolderStack } from "../effects/folder-stack"

export function FolderStackDemo({
  color,
  size = 176,
  duration = 480,
}: {
  color?: string
  size?: number
  duration?: number
} = {}) {
  return (
    <div className="flex min-h-80 items-center justify-center overflow-hidden px-6 py-10">
      <FolderStack color={color} duration={duration} size={size} />
    </div>
  )
}
