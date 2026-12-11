import type { ComponentMeta, PropDoc } from "./catalog"

const className: PropDoc = { name: "className", type: "string", description: "容器类名。" }
const color: PropDoc = { name: "color", type: "string", description: "强调色。不传时跟随主题。", control: { kind: "color" } }
const reducedMotion = {
  file: "hooks/use-prefers-reduced-motion.ts",
  type: "registry:hook",
  target: "hooks/use-prefers-reduced-motion.ts",
}

export const batch99ShowcaseComponents: ComponentMeta[] = [
  {
    name: "responsive-crop-preview",
    title: "Responsive Crop Preview",
    batch: 99,
    description: "用同一张街边花店插图演示 16:9、1:1 和 9:16 裁切。原图取景框与结果预览共用原图裁切矩形，焦点靠边时自动限制在图内。",
    layer: "effect",
    effectCategory: "showcase",
    source: "original",
    type: "registry:ui",
    file: "effects/responsive-crop-preview.tsx",
    target: "components/ui/responsive-crop-preview.tsx",
    files: [
      { file: "effects/responsive-crop-preview.tsx", type: "registry:ui", target: "components/ui/responsive-crop-preview.tsx" },
      { file: "effects/responsive-crop-preview-artwork.tsx", type: "registry:ui", target: "components/ui/responsive-crop-preview-artwork.tsx" },
      reducedMotion,
    ],
    props: [
      {
        name: "aspect",
        type: '"16:9" | "1:1" | "9:16"',
        defaultValue: '"9:16"',
        description: "目标画幅比例。",
        control: { kind: "select", value: "9:16", options: ["16:9", "1:1", "9:16"] },
      },
      {
        name: "showGrid",
        type: "boolean",
        defaultValue: "true",
        description: "在原图取景框内显示三分构图辅助线。",
        control: { kind: "boolean", value: true },
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "220",
        description: "画幅与焦点预设切换时的过渡时长（毫秒）。",
        control: { kind: "range", value: 220, min: 80, max: 480, step: 20 },
      },
      color,
      className,
    ],
  },
  {
    name: "two-ink-registration",
    title: "Two Ink Registration",
    batch: 99,
    description: "把双色植物海报拆成轮廓版和色块版，四角带套准标记。可单版显隐、拖动或滑杆偏移并一键归零对准。",
    layer: "effect",
    effectCategory: "showcase",
    source: "original",
    type: "registry:ui",
    file: "effects/two-ink-registration.tsx",
    target: "components/ui/two-ink-registration.tsx",
    files: [
      { file: "effects/two-ink-registration.tsx", type: "registry:ui", target: "components/ui/two-ink-registration.tsx" },
      reducedMotion,
    ],
    props: [
      {
        name: "colors",
        type: "string[]",
        description: "轮廓版与色块版的油墨颜色。不传时跟随主题。",
        control: { kind: "colors", value: ["#1f3b5c", "#e06d3b"], follow: true },
      },
      {
        name: "showMarks",
        type: "boolean",
        defaultValue: "true",
        description: "在海报四角显示两组十字套准标记。",
        control: { kind: "boolean", value: true },
      },
      {
        name: "size",
        type: "number",
        defaultValue: "12",
        description: "套准标记基准尺寸（像素）。",
        control: { kind: "range", value: 12, min: 8, max: 18, step: 1 },
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "180",
        description: "印版移位与显隐切换的过渡时长（毫秒）。",
        control: { kind: "range", value: 180, min: 60, max: 360, step: 20 },
      },
      {
        name: "defaultOffsetX",
        type: "number",
        defaultValue: "6",
        description: "色块版初始横向偏移（像素）。",
      },
      {
        name: "defaultOffsetY",
        type: "number",
        defaultValue: "-4",
        description: "色块版初始纵向偏移（像素）。",
      },
      className,
    ],
  },
]

export const batch99LoadersComponents: ComponentMeta[] = [
  {
    name: "progress-track-handoff",
    title: "Progress Track Handoff",
    batch: 99,
    description: "同一进度轨道依次承担准备中、已知实际进度和完成状态。准备中省略原生 progress 的 value，收到首个有效值时直接反映实际比例。",
    layer: "effect",
    effectCategory: "loaders",
    source: "original",
    type: "registry:ui",
    file: "effects/progress-track-handoff.tsx",
    target: "components/ui/progress-track-handoff.tsx",
    files: [
      { file: "effects/progress-track-handoff.tsx", type: "registry:ui", target: "components/ui/progress-track-handoff.tsx" },
      reducedMotion,
    ],
    props: [
      {
        name: "status",
        type: '"preparing" | "progress" | "complete"',
        defaultValue: '"preparing"',
        description: "当前阶段，完全由调用方驱动。",
        control: { kind: "select", value: "preparing", options: ["preparing", "progress", "complete"], group: "交互" },
      },
      {
        name: "value",
        type: "number",
        description: "已知完成数量。仅在 status 为 progress 时生效，允许为 0。",
        control: { kind: "range", value: 40, min: 0, max: 100, step: 5, group: "交互" },
      },
      {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "总量上限。",
      },
      {
        name: "unit",
        type: "string",
        defaultValue: '"页"',
        description: "进度数量单位。",
      },
      {
        name: "preparingLabel",
        type: "string",
        defaultValue: '"正在准备"',
        description: "准备中状态文字。",
      },
      {
        name: "progressLabel",
        type: "string",
        defaultValue: '"已生成"',
        description: "已知进度阶段的前缀文字。",
      },
      {
        name: "completeLabel",
        type: "string",
        defaultValue: '"报告已生成"',
        description: "完成状态文字。",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "240",
        description: "已知进度更新时的填充过渡时长（毫秒）。首次从准备中接力时直接落位。",
        control: { kind: "range", value: 240, min: 80, max: 600, step: 20 },
      },
      {
        name: "size",
        type: "number",
        defaultValue: "10",
        description: "轨道高度（像素）。",
        control: { kind: "range", value: 10, min: 6, max: 18, step: 2 },
      },
      color,
      className,
    ],
  },
]
