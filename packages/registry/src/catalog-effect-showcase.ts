import { batch94ShowcaseComponents } from "./catalog-batch94"
import { batch95ShowcaseComponents } from "./catalog-batch95"
import { batch96ShowcaseComponents } from "./catalog-batch96"
import { batch97ShowcaseComponents } from "./catalog-batch97"
import { batch98ShowcaseComponents } from "./catalog-batch98"
import { batch99ShowcaseComponents } from "./catalog-batch99"
import type { ComponentMeta, PropDoc } from "./catalog"
import { batch64ShowcaseComponents } from "./catalog-batch64"
import { batch66ShowcaseComponents } from "./catalog-batch66"
import { batch67ShowcaseComponents } from "./catalog-batch67"
import { batch68ShowcaseComponents } from "./catalog-batch68"
import { batch69ShowcaseComponents } from "./catalog-batch69"
import { batch70ShowcaseComponents } from "./catalog-batch70"
import { batch71ShowcaseComponents } from "./catalog-batch71"
import { batch72ShowcaseComponents } from "./catalog-batch72"
import { batch73ShowcaseComponents } from "./catalog-batch73"
import { batch74ShowcaseComponents } from "./catalog-batch74"
import { batch75ShowcaseComponents } from "./catalog-batch75"
import { batch76ShowcaseComponents } from "./catalog-batch76"
import { batch77ShowcaseComponents } from "./catalog-batch77"
import { batch78ShowcaseComponents } from "./catalog-batch78"
import { batch79ShowcaseComponents } from "./catalog-batch79"
import { batch80ShowcaseComponents } from "./catalog-batch80"
import { batch81ShowcaseComponents } from "./catalog-batch81"
import { batch82ShowcaseComponents } from "./catalog-batch82"
import { batch83ShowcaseComponents } from "./catalog-batch83"
import { batch84ShowcaseComponents } from "./catalog-batch84"
import { batch85ShowcaseComponents } from "./catalog-batch85"
import { batch86ShowcaseComponents } from "./catalog-batch86"
import { batch87ShowcaseComponents } from "./catalog-batch87"
import { batch88ShowcaseComponents } from "./catalog-batch88"
import { batch89ShowcaseComponents } from "./catalog-batch89"
import { reactBitsCredit } from "./catalog-sources"

/** Effect，展示 / 列表。 */
const ui4: PropDoc[] = [
  {
    name: "className",
    type: "string",
    description: "额外 Tailwind 类名，与主题变量兼容。",
  },
]
const ui38: PropDoc[] = [{ name: "className", type: "string", description: "额外 Tailwind 类名，与主题变量兼容。" }]

export const effectShowcaseComponents: ComponentMeta[] = [
  {
      name: "globe-sphere",
      batch: 2,
      title: "Globe Sphere",
      description: "CSS 3D 点阵球体。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/globe-sphere.tsx",
      target: "components/ui/globe-sphere.tsx",
      props: [
        { name: "dots", type: "number", defaultValue: "48", description: "点数。", control: { kind: "range", value: 48, min: 12, max: 96, step: 2 } },
        { name: "duration", type: "number", description: "自转一周（毫秒）。16000 与不传相同，仍是 16 秒。", control: { kind: "range", value: 16000, min: 6400, max: 32000, step: 200 } },
        { name: "size", type: "number", description: "球体边长（像素）。192 与不传相同，仍是 size-48。", control: { kind: "range", value: 192, min: 96, max: 320, step: 8 } },
        { name: "color", type: "string", description: "点的颜色。不传则跟随主题。", control: { kind: "color" } },
      ],
      presets: [
        { name: "globe-sphere-sparse", label: "疏", values: { dots: 24, duration: 24000, size: 144 } },
        { name: "globe-sphere-default", label: "默认", values: { dots: 48, duration: 16000, size: 192 } },
        { name: "globe-sphere-dense", label: "密", values: { dots: 80, duration: 10000, size: 240 } },
      ],
    },
  {
      name: "infinite-canvas-gallery",
      batch: 11,
      title: "Infinite Canvas Gallery",
      description: "灵感来自无限画布，原创实现。四个方向可拖动的无限平铺网格，带惯性。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/infinite-canvas-gallery.tsx",
      target: "components/ui/infinite-canvas-gallery.tsx",
      props: [
        { name: "tiles", type: "CanvasTile[]", description: "平铺的色块。" },
        { name: "gap", type: "number", description: "格子步长（像素）。168 与不传相同。", control: { kind: "range", value: 168, min: 80, max: 280, step: 4 } },
        { name: "size", type: "number", description: "色块边长（像素）。160 与不传相同，仍是 size-40。", control: { kind: "range", value: 160, min: 80, max: 240, step: 4 } },
        ...ui4,
      ],
      presets: [
        { name: "infinite-canvas-gallery-tight", label: "紧", values: { gap: 120, size: 120 } },
        { name: "infinite-canvas-gallery-default", label: "默认", values: { gap: 168, size: 160 } },
        { name: "infinite-canvas-gallery-loose", label: "疏", values: { gap: 220, size: 200 } },
      ],
    },
  {
      name: "dome-gallery",
      batch: 13,
      title: "Dome Gallery",
      description: `${reactBitsCredit}色块贴在球面内侧，拖动旋转 360°，点击放大。`,
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/dome-gallery.tsx",
      target: "components/ui/dome-gallery.tsx",
      props: [
        { name: "count", type: "number", description: "球面色块数。20 与不传相同。", control: { kind: "range", value: 20, min: 8, max: 32, step: 1 } },
        { name: "speed", type: "number", description: "自转倍率。1 与不传相同。", control: { kind: "range", value: 1, min: 0.25, max: 2.5, step: 0.1 } },
        { name: "size", type: "number", description: "色块离球心的距离（像素）。168 与不传相同。", control: { kind: "range", value: 168, min: 80, max: 280, step: 4 } },
        ...ui4,
      ],
      presets: [
        { name: "dome-gallery-small", label: "小", values: { count: 12, speed: 0.6, size: 120 } },
        { name: "dome-gallery-default", label: "默认", values: { count: 20, speed: 1, size: 168 } },
        { name: "dome-gallery-large", label: "大", values: { count: 28, speed: 1.6, size: 220 } },
      ],
    },
  {
      name: "loom-threads-marquee",
      batch: 16,
      title: "Loom Threads Marquee",
      description: "灵感来自 Codrops，原创实现。滚动的色块可以拆成彩色丝线，再织回画面。WebGL 按需加载。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/loom-threads-marquee.tsx",
      target: "components/ui/loom-threads-marquee.tsx",
      props: [
        { name: "speed", type: "number", description: "拆丝和流动的倍率。1 与不传相同。", control: { kind: "range", value: 1, min: 0.25, max: 2.5, step: 0.1 } },
        ...ui4,
      ],
      presets: [
        { name: "loom-threads-marquee-slow", label: "慢", values: { speed: 0.6 } },
        { name: "loom-threads-marquee-default", label: "默认", values: { speed: 1 } },
        { name: "loom-threads-marquee-fast", label: "快", values: { speed: 1.8 } },
      ],
    },
  {
      name: "thumbnail-flow-path",
      batch: 16,
      title: "Thumbnail Flow Path",
      description: "灵感来自 Codrops，原创实现。缩略图沿 S 形 offset-path 飞过，然后落进网格。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/thumbnail-flow-path.tsx",
      target: "components/ui/thumbnail-flow-path.tsx",
      props: [
        { name: "duration", type: "number", description: "飞行毫秒。1350 与不传相同，仍是 1.35 秒。", control: { kind: "range", value: 1350, min: 540, max: 2700, step: 10 } },
        { name: "delay", type: "number", description: "相邻缩略图的错开（毫秒）。120 与不传相同，仍是 0.12 秒。", control: { kind: "range", value: 120, min: 0, max: 300, step: 10 } },
        { name: "size", type: "number", description: "飞行时边长（像素）。64 与不传相同，仍是 size-16。", control: { kind: "range", value: 64, min: 32, max: 96, step: 4 } },
        { name: "gap", type: "number", description: "落进网格后的间距（像素）。12 与不传相同，仍是 gap-3。", control: { kind: "range", value: 12, min: 0, max: 24, step: 1 } },
        ...ui4,
      ],
      presets: [
        { name: "thumbnail-flow-path-slow", label: "慢", values: { duration: 2000, delay: 180, size: 48, gap: 16 } },
        { name: "thumbnail-flow-path-default", label: "默认", values: { duration: 1350, delay: 120, size: 64, gap: 12 } },
        { name: "thumbnail-flow-path-fast", label: "快", values: { duration: 800, delay: 40, size: 80, gap: 8 } },
      ],
    },
  {
      name: "proximity-scale-grid",
      batch: 17,
      title: "Proximity Scale Grid",
      description: "灵感来自 Codrops Proximity Scale Grid，原创实现。圆点、方块或加号网格，距离用 smoothstep 放大变色，带惯性，停稳后不再请求动画帧。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/proximity-scale-grid.tsx",
      target: "components/ui/proximity-scale-grid.tsx",
      props: [
        { name: "count", type: "number", description: "横向格子数。18 与不传相同。", control: { kind: "range", value: 18, min: 8, max: 28, step: 1 } },
        { name: "size", type: "number", description: "圆点半径（像素）。3.2 与不传相同。", control: { kind: "range", value: 3.2, min: 1, max: 8, step: 0.2 } },
        { name: "speed", type: "number", description: "跟随倍率。1 与不传相同，每帧仍靠近 0.18。", control: { kind: "range", value: 1, min: 0.25, max: 2.5, step: 0.1 } },
        { name: "intensity", type: "number", description: "影响半径倍率。1 与不传相同。", control: { kind: "range", value: 1, min: 0, max: 1, step: 0.05 } },
        { name: "color", type: "string", description: "格子颜色。不传则按距离变色。", control: { kind: "color" } },
        ...ui4,
      ],
      presets: [
        { name: "proximity-scale-grid-sparse", label: "疏", values: { count: 10, size: 2, speed: 0.6, intensity: 0.5 } },
        { name: "proximity-scale-grid-default", label: "默认", values: { count: 18, size: 3.2, speed: 1, intensity: 1 } },
        { name: "proximity-scale-grid-dense", label: "密", values: { count: 26, size: 5, speed: 1.6, intensity: 1 } },
      ],
    },
  {
      name: "fireworks-show",
      batch: 18,
      title: "Fireworks Show",
      description: "灵感来自 Codrops Fireworks 2026，原创实现。点击或自动发射，带拖尾、爆炸、重力和闪烁。离开视口会暂停。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/fireworks-show.tsx",
      target: "components/ui/fireworks-show.tsx",
      props: [
        { name: "colors", type: "string[]", description: "烟花颜色。不传时仍是这五色。", control: { kind: "colors", value: ["#fde68a", "#fb7185", "#7dd3fc", "#c4b5fd", "#86efac"] } },
        { name: "auto", type: "boolean", defaultValue: "true", description: "是否自动发射。", control: { kind: "boolean", value: true } },
        { name: "intensity", type: "number", defaultValue: "1", description: "粒子数量和发射频率。1 与不传相同。", control: { kind: "range", value: 1, min: 0, max: 1, step: 0.05 } },
        ...ui4,
      ],
      presets: [
        { name: "fireworks-show-calm", label: "疏", values: { intensity: 0.4, auto: true } },
        { name: "fireworks-show-default", label: "默认", values: { intensity: 1, auto: true } },
        { name: "fireworks-show-manual", label: "手动", values: { intensity: 1, auto: false } },
      ],
    },
  {
      name: "liquid-morph-slideshow",
      batch: 19,
      title: "Liquid Morph Slideshow",
      description: "灵感来自 Codrops Liquid Morphology Slideshow，原创实现。切换时旧图像液体一样流进新图。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/liquid-morph-slideshow.tsx",
      target: "components/ui/liquid-morph-slideshow.tsx",
      props: [
        { name: "images", type: "string[]", description: "幻灯图片。省略时用内置色块。" },
        { name: "interval", type: "number", defaultValue: "3200", description: "自动切换间隔，毫秒。", control: { kind: "range", value: 3200, min: 1280, max: 6400, step: 40 } },
        { name: "intensity", type: "number", defaultValue: "0.45", description: "噪声位移强度。0.45 与不传相同。", control: { kind: "range", value: 0.45, min: 0, max: 1, step: 0.05 } },
        { name: "speed", type: "number", description: "液体流速倍率。1 与不传相同。", control: { kind: "range", value: 1, min: 0.25, max: 2.5, step: 0.1 } },
        ...ui4,
      ],
      presets: [
        { name: "liquid-morph-slideshow-slow", label: "慢", values: { interval: 4800, intensity: 0.2, speed: 0.6 } },
        { name: "liquid-morph-slideshow-default", label: "默认", values: { interval: 3200, intensity: 0.45, speed: 1 } },
        { name: "liquid-morph-slideshow-fast", label: "快", values: { interval: 1600, intensity: 0.8, speed: 1.6 } },
      ],
    },
  {
      name: "audio-spectrum",
      batch: 19,
      title: "Audio Spectrum",
      description: "实时频谱。可用示例音、麦克风或 audio 地址，在条形、环形和波形之间切换。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/audio-spectrum.tsx",
      target: "components/ui/audio-spectrum.tsx",
      props: [
        { name: "src", type: "string", description: "可选音频地址。" },
        { name: "mode", type: '"bars" | "circle" | "wave"', defaultValue: "bars", description: "可视化形状。", control: { kind: "select", value: "bars", options: ["bars", "circle", "wave"] } },
        { name: "size", type: "number", description: "环形半径（像素）。48 与不传相同。条形和波形不受影响。", control: { kind: "range", value: 48, min: 24, max: 96, step: 2 } },
        { name: "color", type: "string", description: "频谱颜色。不传则按音量变色。", control: { kind: "color" } },
        ...ui4,
      ],
      presets: [
        { name: "audio-spectrum-bars", label: "条形", values: { mode: "bars", size: 48 } },
        { name: "audio-spectrum-circle", label: "环形", values: { mode: "circle", size: 64 } },
        { name: "audio-spectrum-wave", label: "波形", values: { mode: "wave", size: 48 } },
      ],
    },
  {
      name: "logo-marquee",
      batch: 63,
      title: "Logo Marquee",
      description: "原创。一组标志横向无缝循环。悬停可以暂停，聚焦也暂停，所以不靠悬停才读得到名字。这不是 logos-carousel 的分组轮换。减弱动效只排成静止的一行，不再复制轨道。离开视口时暂停。",
      layer: "effect",
      effectCategory: "showcase",
      source: "original",
      type: "registry:ui",
      file: "effects/logo-marquee.tsx",
      target: "components/ui/logo-marquee.tsx",
      props: [
        { name: "logos", type: "{ id: string; name: string }[]", description: "标志。省略时用六个虚构名字。" },
        { name: "speed", type: "number", defaultValue: "1", description: "滚动速度倍数。", control: { kind: "range", value: 1, min: 0.25, max: 2.5, step: 0.1 } },
        { name: "gap", type: "number", defaultValue: "32", description: "标志间距，单位像素。", control: { kind: "range", value: 32, min: 0, max: 96, step: 4 } },
        { name: "direction", type: '"left" | "right"', defaultValue: '"left"', description: "循环方向。", control: { kind: "select", value: "left", options: ["left", "right"] } },
        { name: "pauseOnHover", type: "boolean", defaultValue: "true", description: "指针悬停时暂停。聚焦时始终暂停。", control: { kind: "boolean", value: true, group: "交互" } },
        { name: "paused", type: "boolean", defaultValue: "false", description: "为真时停住，不管指针在不在上面。" },
        ...ui38,
      ],
    },
  ...batch64ShowcaseComponents,
  ...batch66ShowcaseComponents,
  ...batch67ShowcaseComponents,
  ...batch68ShowcaseComponents,
  ...batch69ShowcaseComponents,
  ...batch70ShowcaseComponents,
  ...batch71ShowcaseComponents,
  ...batch72ShowcaseComponents,
  ...batch73ShowcaseComponents,
  ...batch74ShowcaseComponents,
  ...batch75ShowcaseComponents,
  ...batch76ShowcaseComponents,
  ...batch77ShowcaseComponents,
  ...batch78ShowcaseComponents,
  ...batch79ShowcaseComponents,
  ...batch80ShowcaseComponents,
  ...batch81ShowcaseComponents,
  ...batch82ShowcaseComponents,
  ...batch83ShowcaseComponents,
  ...batch84ShowcaseComponents,
  ...batch85ShowcaseComponents,
  ...batch86ShowcaseComponents,
  ...batch87ShowcaseComponents,
  ...batch88ShowcaseComponents,
  ...batch89ShowcaseComponents,
  ...batch94ShowcaseComponents,
  ...batch95ShowcaseComponents,
  ...batch96ShowcaseComponents,
  ...batch97ShowcaseComponents,
  ...batch98ShowcaseComponents,
  ...batch99ShowcaseComponents,
]
