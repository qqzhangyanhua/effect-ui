import type { ComponentMeta, PropDoc } from "./catalog"

const color: PropDoc = { name: "color", type: "string", description: "强调色，默认跟随主题。", control: { kind: "color" } }
const className: PropDoc = { name: "className", type: "string", description: "容器类名。" }
const reducedMotion = { file: "hooks/use-prefers-reduced-motion.ts", type: "registry:hook", target: "hooks/use-prefers-reduced-motion.ts" }

export const batch95ShowcaseComponents: ComponentMeta[] = [
  {
    name: "easing-track-compare", title: "Easing Track Compare", batch: 95,
    description: "在同一时钟比较三种 CSS 缓动的位移。可播放、暂停和拖动时间进度，减弱动效时保留手动采样。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/easing-track-compare.tsx", target: "components/ui/easing-track-compare.tsx",
    files: [
      { file: "effects/easing-track-compare.tsx", type: "registry:ui", target: "components/ui/easing-track-compare.tsx" },
      reducedMotion,
      { file: "hooks/use-animation-active.ts", type: "registry:hook", target: "hooks/use-animation-active.ts" },
    ],
    props: [
      { name: "duration", type: "number", defaultValue: "1800", description: "一次播放时长（毫秒）。", control: { kind: "range", value: 1800, min: 800, max: 3600, step: 100 } },
      { name: "size", type: "number", defaultValue: "14", description: "轨道标记直径（像素）。", control: { kind: "range", value: 14, min: 8, max: 24, step: 2 } },
      color, className,
    ],
  },
  {
    name: "moire-screen-print", title: "Moire Screen Print", batch: 95,
    description: "旋转上层线栅，观察两层规则细线叠出的宽条纹。可隐藏上层检查单层图案，减弱动效时直接切换角度。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/moire-screen-print.tsx", target: "components/ui/moire-screen-print.tsx",
    files: [
      { file: "effects/moire-screen-print.tsx", type: "registry:ui", target: "components/ui/moire-screen-print.tsx" },
      reducedMotion,
    ],
    props: [
      { name: "gap", type: "number", defaultValue: "11", description: "单层线栅的周期（像素）。", control: { kind: "range", value: 11, min: 6, max: 22, step: 1 } },
      { name: "duration", type: "number", defaultValue: "180", description: "上层旋转和显隐的过渡时长（毫秒）。", control: { kind: "range", value: 180, min: 80, max: 360, step: 20 } },
      color, className,
    ],
  },
]
