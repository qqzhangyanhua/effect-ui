import type { ComponentMeta, PropDoc } from "./catalog"

const className: PropDoc = { name: "className", type: "string", description: "容器类名。" }

function ink(value: string, description: string): PropDoc {
  return { name: "color", type: "string", defaultValue: value, description, control: { kind: "color", value } }
}

const reducedMotion = { file: "hooks/use-prefers-reduced-motion.ts", type: "registry:hook", target: "hooks/use-prefers-reduced-motion.ts" }

export const batch97ShowcaseComponents: ComponentMeta[] = [
  {
    name: "dolly-zoom-stage", title: "Dolly Zoom Stage", batch: 97,
    description: "拖动机位，中心标牌保持同一高度，远处门框随滑动变焦放大或缩小。可一键切到远、近两端。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/dolly-zoom-stage.tsx", target: "components/ui/dolly-zoom-stage.tsx",
    props: [
      ink("#d4a24c", "中心标牌的颜色。"),
      { name: "showTiles", type: "boolean", defaultValue: "true", description: "在地面画出纵深分格。", control: { kind: "boolean", value: true } },
      { name: "showGuides", type: "boolean", defaultValue: "true", description: "用虚线标出标牌上下沿，便于核对高度。", control: { kind: "boolean", value: true } },
      className,
    ],
  },
  {
    name: "euclidean-rhythm-rings", title: "Euclidean Rhythm Rings", batch: 97,
    description: "两条 16 步节奏环共用播放头。调节击打数和内圈偏移，观察重合次数。默认同为 4 击且重合 4 次。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/euclidean-rhythm-rings.tsx", target: "components/ui/euclidean-rhythm-rings.tsx",
    files: [
      { file: "effects/euclidean-rhythm-rings.tsx", type: "registry:ui", target: "components/ui/euclidean-rhythm-rings.tsx" },
      reducedMotion,
    ],
    props: [
      ink("#d26a4a", "外圈击打点的颜色。"),
      { name: "interval", type: "number", defaultValue: "240", description: "播放时每步间隔（毫秒）。", control: { kind: "range", min: 80, max: 480, step: 20, value: 240 } },
      { name: "size", type: "number", defaultValue: "7", description: "击打点半径（像素）。", control: { kind: "range", min: 5, max: 12, step: 1, value: 7 } },
      className,
    ],
  },
  {
    name: "onion-skin-scrub", title: "Onion Skin Scrub", batch: 97,
    description: "逐帧查看弹跳球。当前帧实色，前后帧以不同线型叠影。触地帧可同时读出压扁和位移。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/onion-skin-scrub.tsx", target: "components/ui/onion-skin-scrub.tsx",
    props: [
      ink("#e08a3c", "当前帧球体的颜色。"),
      { name: "showOnion", type: "boolean", defaultValue: "true", description: "叠画前一帧和后一帧的轮廓。", control: { kind: "boolean", value: true } },
      { name: "size", type: "number", defaultValue: "18", description: "球体基准半径（像素）。", control: { kind: "range", min: 12, max: 26, step: 1, value: 18 } },
      className,
    ],
  },
]
