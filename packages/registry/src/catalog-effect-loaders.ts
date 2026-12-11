import type { ComponentMeta, PropDoc } from "./catalog"
import { batch99LoadersComponents } from "./catalog-batch99"
const ui11: PropDoc[] = [
  {
    name: "className",
    type: "string",
    description: "额外 Tailwind 类名，与主题变量兼容。",
  },
]

export const effectLoadersComponents: ComponentMeta[] = [
  {
      name: "intro-preloader",
      batch: 11,
      title: "Intro Preloader",
      description: "灵感来自 Linear，原创实现。0 到 100 计数后幕布错开揭开，每个会话只自动播放一次。",
      layer: "effect",
      effectCategory: "loaders",
      source: "original",
      type: "registry:ui",
      file: "effects/intro-preloader.tsx",
      target: "components/ui/intro-preloader.tsx",
      props: [
        { name: "children", type: "ReactNode", description: "揭开后的内容。" },
        {
          name: "interval",
          type: "number",
          description: "计数步进间隔（毫秒）。32 与不传相同，每步仍加 4。",
          control: { kind: "range", value: 32, min: 8, max: 64, step: 1 },
        },
        {
          name: "duration",
          type: "number",
          description: "幕布揭开毫秒。700 与不传相同。",
          control: { kind: "range", value: 700, min: 280, max: 1400, step: 10 },
        },
        {
          name: "delay",
          type: "number",
          description: "相邻幕布错开毫秒。70 与不传相同。",
          control: { kind: "range", value: 70, min: 0, max: 200, step: 5 },
        },
        {
          name: "count",
          type: "number",
          description: "幕布条数。5 与不传相同。",
          control: { kind: "range", value: 5, min: 2, max: 8, step: 1 },
        },
        {
          name: "color",
          type: "string",
          description: "幕布颜色。不传则仍是 zinc-950。",
          control: { kind: "color" },
        },
        ...ui11,
      ],
      presets: [
        { name: "intro-preloader-slow", label: "慢", values: { interval: 56, duration: 1200, delay: 120, count: 5 } },
        { name: "intro-preloader-default", label: "默认", values: { interval: 32, duration: 700, delay: 70, count: 5 } },
        { name: "intro-preloader-fast", label: "快", values: { interval: 16, duration: 360, delay: 20, count: 3 } },
      ],
    },
  {
      name: "tiled-swirl-loader",
      batch: 20,
      title: "Tiled Swirl Loader",
      description: "灵感来自 Codrops Tiled Swirl，原创实现。方块沿螺旋起伏，循环播放。",
      layer: "effect",
      effectCategory: "loaders",
      source: "original",
      type: "registry:ui",
      file: "effects/tiled-swirl-loader.tsx",
      target: "components/ui/tiled-swirl-loader.tsx",
      props: [
        {
          name: "size",
          type: "number",
          defaultValue: "168",
          description: "边长，像素。168 与不传相同。",
          control: { kind: "range", value: 168, min: 84, max: 336, step: 4 },
        },
        {
          name: "color",
          type: "string",
          defaultValue: "#38bdf8",
          description: "方块颜色。#38bdf8 与不传相同。",
          control: { kind: "color", value: "#38bdf8" },
        },
        {
          name: "speed",
          type: "number",
          defaultValue: "1",
          description: "旋转快慢。1 与不传相同。",
          control: { kind: "range", value: 1, min: 0.25, max: 2.5, step: 0.1 },
        },
        ...ui11,
      ],
    },
  ...batch99LoadersComponents,
]

