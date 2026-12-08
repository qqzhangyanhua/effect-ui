import type { ComponentMeta, PropDoc } from "./catalog"
import { batch64MicroComponents } from "./catalog-batch64"
import { batch65MicroComponents } from "./catalog-batch65"
import { batch66MicroComponents } from "./catalog-batch66"
import { batch67MicroComponents } from "./catalog-batch67"
import { batch68MicroComponents } from "./catalog-batch68"
import { batch69MicroComponents } from "./catalog-batch69"
import { batch70MicroComponents } from "./catalog-batch70"
import { batch71MicroComponents } from "./catalog-batch71"
import { batch72MicroComponents } from "./catalog-batch72"
import { batch73MicroComponents } from "./catalog-batch73"
import { batch74MicroComponents } from "./catalog-batch74"
import { batch75MicroComponents } from "./catalog-batch75"
import { batch92MicroComponents } from "./catalog-batch92"

/** Effect，微交互。 */
const className: PropDoc = {
  name: "className",
  type: "string",
  description: "额外 Tailwind 类名，与主题变量兼容。",
}
const disabled: PropDoc = {
  name: "disabled",
  type: "boolean",
  description: "禁用交互。",
}
const ui13: PropDoc[] = [
  {
    name: "className",
    type: "string",
    description: "额外 Tailwind 类名，与主题变量兼容。",
  },
]
const ui36: PropDoc[] = [{ name: "className", type: "string", description: "额外 Tailwind 类名，与主题变量兼容。" }]

export const effectMicroComponents: ComponentMeta[] = [
  {
      name: "pulse-heart",
      batch: 12,
      title: "Pulse Heart",
      description: "点赞时心跳并散出一圈粒子，可用 active 受控。灵感来自 React Bits，原创实现，未打开源码。",
      layer: "effect",
      effectCategory: "micro",
      source: "original",
      type: "registry:ui",
      file: "ui/pulse-heart.tsx",
      target: "components/ui/pulse-heart.tsx",
      props: [
        { name: "active", type: "boolean", description: "受控是否已喜欢。" },
        { name: "defaultActive", type: "boolean", defaultValue: "false", description: "非受控初始值。" },
        { name: "onActiveChange", type: "(active: boolean) => void", description: "切换回调。" },
        {
          name: "size",
          type: "number",
          defaultValue: "28",
          description: "心形边长（像素）。",
          control: { kind: "range", value: 28, min: 16, max: 64, step: 2 },
        },
        {
          name: "color",
          type: "string",
          description: "心形颜色。缺省用 currentColor。",
          control: { kind: "color", value: "#e11d48" },
        },
        {
          name: "burst",
          type: "number",
          defaultValue: "8",
          description: "激活时的粒子数量。",
          control: { kind: "range", value: 8, min: 0, max: 16, step: 1 },
        },
        {
          name: "duration",
          type: "number",
          description: "心跳时长（毫秒）。350 与不传相同。",
          control: { kind: "range", value: 350, min: 140, max: 700, step: 10 },
        },
        {
          name: "scale",
          type: "number",
          description: "心跳放大倍率。1 与不传相同。",
          control: { kind: "range", value: 1, min: 0.5, max: 2, step: 0.1 },
        },
        disabled,
        className,
        { name: "ref", type: "React.Ref<HTMLButtonElement>", description: "心形按钮的 ref。" },
      ],
      presets: [
        { name: "pulse-heart-small", label: "小", values: { size: 20, burst: 4, duration: 240, scale: 0.6 } },
        { name: "pulse-heart-default", label: "默认", values: { size: 28, burst: 8, duration: 350, scale: 1 } },
        { name: "pulse-heart-large", label: "大", values: { size: 48, burst: 14, duration: 560, scale: 1.6 } },
      ],
    },
  {
      name: "lattice-loader",
      batch: 12,
      title: "Lattice Loader",
      description: "点阵按行列做波浪。减弱动效时停在静止点阵。灵感来自 React Bits，原创实现，未打开源码。",
      layer: "effect",
      effectCategory: "micro",
      source: "original",
      type: "registry:ui",
      file: "ui/lattice-loader.tsx",
      target: "components/ui/lattice-loader.tsx",
      props: [
        {
          name: "rows",
          type: "number",
          defaultValue: "4",
          description: "行数。",
          control: { kind: "range", value: 4, min: 2, max: 8, step: 1 },
        },
        {
          name: "cols",
          type: "number",
          defaultValue: "4",
          description: "列数。",
          control: { kind: "range", value: 4, min: 2, max: 8, step: 1 },
        },
        {
          name: "speed",
          type: "number",
          defaultValue: "1",
          description: "波浪速度。",
          control: { kind: "range", value: 1, min: 0.4, max: 3, step: 0.1 },
        },
        {
          name: "color",
          type: "string",
          description: "点的颜色。缺省用 currentColor。",
          control: { kind: "color", value: "#2563eb" },
        },
        {
          name: "size",
          type: "number",
          description: "点的边长（像素）。6 与不传相同。",
          control: { kind: "range", value: 6, min: 2, max: 12, step: 1 },
        },
        {
          name: "gap",
          type: "number",
          description: "点间距（像素）。6 与不传相同。",
          control: { kind: "range", value: 6, min: 0, max: 16, step: 1 },
        },
        className,
        { name: "ref", type: "React.Ref<HTMLDivElement>", description: "点阵根节点的 ref。" },
      ],
      presets: [
        { name: "lattice-loader-sparse", label: "疏", values: { rows: 3, cols: 3, size: 4, gap: 10, speed: 0.6 } },
        { name: "lattice-loader-default", label: "默认", values: { rows: 4, cols: 4, size: 6, gap: 6, speed: 1 } },
        { name: "lattice-loader-dense", label: "密", values: { rows: 6, cols: 6, size: 8, gap: 2, speed: 1.8 } },
      ],
    },
  {
      name: "warm-tooltip",
      batch: 12,
      title: "Warm Tooltip",
      description: "包住 tooltip，从触发器淡入，并可带一圈柔光。灵感来自 React Bits，原创实现，未打开源码。",
      layer: "effect",
      effectCategory: "micro",
      source: "original",
      type: "registry:ui",
      file: "ui/warm-tooltip.tsx",
      target: "components/ui/warm-tooltip.tsx",
      props: [
        { name: "content", type: "ReactNode", description: "提示内容。" },
        { name: "children", type: "ReactElement", description: "触发器。会作为 TooltipTrigger 的子元素。" },
        {
          name: "delay",
          type: "number",
          defaultValue: "200",
          description: "出现延迟（毫秒）。减弱动效时为 0。",
          control: { kind: "range", value: 200, min: 0, max: 800, step: 50 },
        },
        {
          name: "side",
          type: '"top" | "right" | "bottom" | "left"',
          defaultValue: '"top"',
          description: "相对触发器的位置。",
          control: { kind: "select", value: "top", options: ["top", "right", "bottom", "left"] },
        },
        {
          name: "glow",
          type: "boolean",
          defaultValue: "false",
          description: "是否带柔光。减弱动效时关闭。",
          control: { kind: "boolean", value: true },
        },
        { name: "intensity", type: "number", description: "柔光强度。1 与不传相同。没有柔光时不起作用。", control: { kind: "range", value: 1, min: 0, max: 1, step: 0.05 } },
        className,
        { name: "ref", type: "React.Ref<HTMLDivElement>", description: "提示内容节点的 ref。" },
      ],
      presets: [
        { name: "warm-tooltip-plain", label: "无光", values: { glow: false, delay: 200, intensity: 1 } },
        { name: "warm-tooltip-default", label: "默认", values: { glow: true, delay: 200, intensity: 1, side: "top" } },
        { name: "warm-tooltip-dim", label: "弱光", values: { glow: true, intensity: 0.45 } },
      ],
    },
  {
      name: "rubber-band-drag",
      batch: 20,
      title: "Rubber Band Drag",
      description: "灵感来自 Liam Egan Rubber banding，原创实现。节点被橡皮筋连到锚点，松开后弹簧阻尼回弹。",
      layer: "effect",
      effectCategory: "micro",
      source: "original",
      type: "registry:ui",
      file: "effects/rubber-band-drag.tsx",
      target: "components/ui/rubber-band-drag.tsx",
      props: ui13,
    },
  {
      name: "reaction-tray",
      batch: 50,
      title: "Reaction Tray",
      description:
        "原创实现。选一个表情后它先弹起，再落回自己的计数。回车、空格或指针都可以选。减弱动效时不弹出，计数立刻加一。没有新增依赖，也不使用 matter-js。",
      layer: "effect",
      effectCategory: "micro",
      source: "original",
      type: "registry:ui",
      file: "effects/reaction-tray.tsx",
      target: "components/ui/reaction-tray.tsx",
      props: [
        {
          name: "reactions",
          type: "{ id: string; emoji: string; label: string; count: number }[]",
          description: "可选回应。省略时用赞、欢呼和灵感。",
        },
        { name: "onReact", type: "(id: string, count: number) => void", description: "计数落地后调用，带上新的数量。" },
        { name: "color", type: "string", defaultValue: "var(--primary)", description: "按钮描边和计数底色。不传则跟随主题。", control: { kind: "color" } },
        {
          name: "size",
          type: "number",
          defaultValue: "64",
          description: "回应按钮的最小宽度，像素。",
          control: { kind: "range", value: 64, min: 48, max: 96, step: 2 },
        },
        {
          name: "duration",
          type: "number",
          defaultValue: "480",
          description: "表情弹出再落回计数的毫秒数。",
          control: { kind: "range", value: 480, min: 192, max: 960, step: 16 },
        },
        ...ui36,
      ],
    },
  ...batch64MicroComponents,
  ...batch65MicroComponents,
  ...batch66MicroComponents,
  ...batch67MicroComponents,
  ...batch68MicroComponents,
  ...batch69MicroComponents,
  ...batch70MicroComponents,
  ...batch71MicroComponents,
  ...batch72MicroComponents,
  ...batch73MicroComponents,
  ...batch74MicroComponents,
  ...batch75MicroComponents,
  ...batch92MicroComponents,
]

