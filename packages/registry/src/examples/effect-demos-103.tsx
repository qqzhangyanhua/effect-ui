"use client"

import { useState } from "react"

import { MagneticButton, type MagneticButtonProps } from "../effects/magnetic-button"
import { RippleButton, type RippleButtonProps } from "../effects/ripple-button"
import { ShimmerButton, type ShimmerButtonProps } from "../effects/shimmer-button"

export function MagneticButtonDemo({
  intensity = 0.6,
  reach = 48,
  speed = 1,
  color,
}: MagneticButtonProps = {}) {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center gap-3 px-12 py-14">
      <MagneticButton
        type="button"
        intensity={intensity}
        reach={reach}
        speed={speed}
        color={color}
        onClick={() => setCount((current) => current + 1)}
      >
        预约演示
      </MagneticButton>
      <output className="text-xs text-muted-foreground tabular-nums">
        {count > 0 ? `已点击 ${count} 次` : "细指针靠近按钮边缘观察吸附"}
      </output>
    </div>
  )
}

export function RippleButtonDemo({
  duration = 560,
  intensity = 0.35,
  scale = 1,
  color,
}: RippleButtonProps = {}) {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center gap-3 px-8 py-12">
      <RippleButton
        type="button"
        duration={duration}
        intensity={intensity}
        scale={scale}
        color={color}
        onClick={() => setCount((current) => current + 1)}
      >
        确认提交
      </RippleButton>
      <output className="text-xs text-muted-foreground tabular-nums">
        {count > 0 ? `已触发 ${count} 次波纹` : "点击任意位置或用键盘 Enter 触发"}
      </output>
    </div>
  )
}

export function ShimmerButtonDemo({
  duration = 2200,
  intensity = 0.45,
  angle = 20,
  loop = true,
  color,
}: ShimmerButtonProps = {}) {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center gap-3 px-8 py-12">
      <ShimmerButton
        type="button"
        duration={duration}
        intensity={intensity}
        angle={angle}
        loop={loop}
        color={color}
        onClick={() => setCount((current) => current + 1)}
      >
        立即体验
      </ShimmerButton>
      <output className="text-xs text-muted-foreground tabular-nums">
        {count > 0 ? `已点击 ${count} 次` : "悬停或 Tab 聚焦触发短扫光"}
      </output>
    </div>
  )
}
