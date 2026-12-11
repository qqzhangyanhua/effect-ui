import type { ComponentMeta, PropDoc } from "./catalog"

/** 第 59 批调研，catalog batch 65。三个原创交互，灵感来自 Mobbin，没有移植头。 */
const className: PropDoc = {
  name: "className",
  type: "string",
  description: "额外 Tailwind 类名，与主题变量兼容。",
}

export const batch65MicroComponents: ComponentMeta[] = [
  {
    name: "scratch-line-field",
    batch: 65,
    title: "Scratch Line Field",
    description:
      "原创。上层是不透明箔，指针路径把它擦掉。刮开面积达到 threshold 后剩余箔收起，并调用 onReveal 一次。Enter 或空格可以直接揭开。这不是点击翻转，也不是清雾。减弱动效时不刮擦，用 Reveal 按钮一次揭开。离开视口后没有持续动画帧。",
    layer: "effect",
    effectCategory: "micro",
    source: "original",
    type: "registry:ui",
    file: "effects/scratch-line-field.tsx",
    target: "components/ui/scratch-line-field.tsx",
    presets: [
      { name: "light", label: "轻刮", values: { threshold: 0.3, brush: 48, pace: 0.7 } },
      { name: "default", label: "默认", values: { threshold: 0.45, brush: 28, pace: 1 } },
      { name: "heavy", label: "厚箔", values: { threshold: 0.7, brush: 16, pace: 1.5 } },
    ],
    props: [
      { name: "threshold", type: "number", defaultValue: "0.45", description: "揭开所需的刮开面积比例。", control: { kind: "range", value: 0.45, min: 0.2, max: 0.8, step: 0.05, group: "交互" } },
      { name: "brush", type: "number", defaultValue: "28", description: "笔刷半径，单位像素。", control: { kind: "range", value: 28, min: 12, max: 72, step: 2, group: "交互" } },
      { name: "pace", type: "number", defaultValue: "1", description: "揭开时箔层淡出的速度倍数。", control: { kind: "range", value: 1, min: 0.4, max: 2, step: 0.1, group: "动画" } },
      { name: "children", type: "ReactNode", description: "箔层下面的内容。省略时用一张占位纸条。" },
      { name: "onReveal", type: "() => void", description: "达到阈值或用键盘揭开时调用一次。" },
      className,
    ],
  },
]

export const batch65PageComponents: ComponentMeta[] = [
  {
    name: "scrub-fog-clear",
    batch: 65,
    title: "Scrub Fog Clear",
    description:
      "原创。内容上面盖着一层模糊的雾。指针擦过的路径把雾清掉，清开比例达到 threshold 后整层淡出，并调用 onClear 一次。Enter 可以直接清除。这是清雾，不是刮开不透明箔，也不是聚光把一句话读清楚。减弱动效时没有模糊，用 Clear 按钮一次完成。触屏沿路径擦除。",
    layer: "effect",
    effectCategory: "page",
    source: "original",
    type: "registry:ui",
    file: "effects/scrub-fog-clear.tsx",
    target: "components/ui/scrub-fog-clear.tsx",
    presets: [
      { name: "mist", label: "薄雾", values: { blur: 6, threshold: 0.28, brush: 52 } },
      { name: "default", label: "默认", values: { blur: 12, threshold: 0.4, brush: 36 } },
      { name: "thick", label: "浓雾", values: { blur: 20, threshold: 0.7, brush: 20 } },
    ],
    props: [
      { name: "blur", type: "number", defaultValue: "12", description: "雾的模糊半径，单位像素。", control: { kind: "range", value: 12, min: 0, max: 24, step: 1, group: "外观" } },
      { name: "threshold", type: "number", defaultValue: "0.4", description: "整层揭开所需的清雾面积比例。", control: { kind: "range", value: 0.4, min: 0.2, max: 0.8, step: 0.05, group: "交互" } },
      { name: "brush", type: "number", defaultValue: "36", description: "清雾笔刷半径，单位像素。", control: { kind: "range", value: 36, min: 16, max: 80, step: 2, group: "交互" } },
      { name: "children", type: "ReactNode", description: "雾下面的内容。省略时用一句开场。" },
      { name: "onClear", type: "() => void", description: "达到阈值或用键盘清除时调用一次。" },
      className,
    ],
  },
]

export const batch65CardsComponents: ComponentMeta[] = [
  {
    name: "iridescent-edge-card",
    batch: 65,
    title: "Iridescent Edge Card",
    description:
      "原创。圆角卡片的描边用色相环跟着指针角度走，卡面内容保持不动。离开后停在最后的角度。键盘聚焦时描边缓慢自转，作为不依赖悬停的反馈。粗指针和减弱动效改成静止虹彩，不再跟随指针。这不是整卡全息，也不是一道单色光沿着边跑。",
    layer: "effect",
    effectCategory: "cards",
    source: "original",
    type: "registry:ui",
    file: "effects/iridescent-edge-card.tsx",
    target: "components/ui/iridescent-edge-card.tsx",
    presets: [
      { name: "quiet", label: "淡", values: { intensity: 0.25, pace: 0.6, thickness: 2 } },
      { name: "default", label: "默认", values: { intensity: 0.75, pace: 1, thickness: 3 } },
      { name: "vivid", label: "浓", values: { intensity: 1, pace: 1.6, thickness: 6 } },
    ],
    props: [
      { name: "intensity", type: "number", defaultValue: "0.75", description: "描边的彩度。", control: { kind: "range", value: 0.75, min: 0, max: 1, step: 0.05 } },
      { name: "pace", type: "number", defaultValue: "1", description: "角度跟上指针的速度倍数。", control: { kind: "range", value: 1, min: 0.4, max: 2, step: 0.1, group: "动画" } },
      { name: "thickness", type: "number", defaultValue: "3", description: "描边厚度，单位像素。", control: { kind: "range", value: 3, min: 1, max: 8, step: 1, group: "外观" } },
      { name: "children", type: "ReactNode", description: "卡面内容。省略时用一句说明。" },
      className,
    ],
  },
]
