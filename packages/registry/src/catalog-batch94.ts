import type { ComponentMeta, PropDoc } from "./catalog"

const className: PropDoc = { name: "className", type: "string", description: "容器类名。" }
const color: PropDoc = { name: "color", type: "string", description: "强调色，默认取主题 primary。", control: { kind: "color" } }
const reducedMotion = {
  file: "hooks/use-prefers-reduced-motion.ts", type: "registry:hook", target: "hooks/use-prefers-reduced-motion.ts",
}
const animationActive = {
  file: "hooks/use-animation-active.ts", type: "registry:hook", target: "hooks/use-animation-active.ts",
}

export const batch94ShowcaseComponents: ComponentMeta[] = [
  {
    name: "knob-exploded-view", title: "Knob Exploded View", batch: 94,
    description: "沿装配轴依次移开盖帽和刻度环，观察自绘旋钮的三件式结构。减弱动效时可选择合拢和展开两个静态位置。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/knob-exploded-view.tsx", target: "components/ui/knob-exploded-view.tsx",
    files: [
      { file: "effects/knob-exploded-view.tsx", type: "registry:ui", target: "components/ui/knob-exploded-view.tsx" },
      reducedMotion,
    ],
    props: [
      { name: "gap", type: "number", defaultValue: "54", description: "完全拆解时相邻两层的额外间距，单位为图内像素。", control: { kind: "range", value: 54, min: 24, max: 64, step: 2 } },
      { name: "showAxis", type: "boolean", defaultValue: "true", description: "标记装配轴。", control: { kind: "boolean", value: true } },
      color, className,
    ],
  },
  {
    name: "snapshot-rank-bars", title: "Snapshot Rank Bars", batch: 94,
    description: "以稳定标识在销量快照间移动同一条形。条形共用刻度，并列沿用前期顺序，减弱动效时直接更新名次。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/snapshot-rank-bars.tsx", target: "components/ui/snapshot-rank-bars.tsx",
    files: [
      { file: "effects/snapshot-rank-bars.tsx", type: "registry:ui", target: "components/ui/snapshot-rank-bars.tsx" },
      reducedMotion,
    ],
    props: [
      { name: "snapshots", type: "readonly RankSnapshot[]", description: "按时间排序的快照。每期含唯一 label 和 entries，每行含稳定 id、label 和非负 value。" },
      { name: "title", type: "string", defaultValue: "文具销量", description: "图表标题。", control: { kind: "text", value: "文具销量", group: "文字" } },
      { name: "duration", type: "number", defaultValue: "650", description: "换位时长（毫秒）。", control: { kind: "range", value: 650, min: 150, max: 1200, step: 50 } },
      color, className,
    ],
  },
  {
    name: "slit-scan-print", title: "Slit Scan Print", batch: 94,
    description: "从运动原图正中取一列像素，将各个时刻并排印成海报。支持暂停、继续和重播，静态模式显示原图、采样线与成品。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/slit-scan-print.tsx", target: "components/ui/slit-scan-print.tsx",
    files: [
      { file: "effects/slit-scan-print.tsx", type: "registry:ui", target: "components/ui/slit-scan-print.tsx" },
      reducedMotion, animationActive,
    ],
    props: [
      { name: "bands", type: "number", defaultValue: "14", description: "印刷图案的条纹密度。", control: { kind: "range", value: 14, min: 6, max: 24, step: 1 } },
      { name: "duration", type: "number", defaultValue: "4800", description: "一次扫描时长（毫秒）。", control: { kind: "range", value: 4800, min: 1200, max: 9600, step: 200 } },
      color, className,
    ],
  },
  {
    name: "pinned-cloth-print", title: "Pinned Cloth Print", batch: 94,
    description: "拖住布面下角，使整幅印花与织纹随网格起皱。两个上角固定，释放后布面自然回落。减弱动效时保留平面印花。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/pinned-cloth-print.tsx", target: "components/ui/pinned-cloth-print.tsx",
    files: [
      { file: "effects/pinned-cloth-print.tsx", type: "registry:ui", target: "components/ui/pinned-cloth-print.tsx" },
      { file: "effects/pinned-cloth-print/mesh.ts", type: "registry:file", target: "components/ui/pinned-cloth-print/mesh.ts" },
      reducedMotion, animationActive,
    ],
    props: [
      { name: "threadSpacing", type: "number", defaultValue: "3", description: "原始织纹的线距。", control: { kind: "range", value: 3, min: 2, max: 7, step: 1 } },
      { name: "lift", type: "number", defaultValue: "0.7", description: "拖动距离转化为出平面深度的比例。", control: { kind: "range", value: 0.7, min: 0.3, max: 1.2, step: 0.1, group: "交互" } },
      color, className,
    ],
  },
]

export const batch94TextComponents: ComponentMeta[] = [
  {
    name: "word-clock-caption", title: "Word Clock Caption", batch: 94,
    description: "从媒体播放时钟计算词内填充，暂停、倍速和跳播始终随音频定位。附离线可播放的原创英语短句及词级时间戳。",
    layer: "effect", effectCategory: "text", source: "original", type: "registry:ui",
    file: "effects/word-clock-caption.tsx", target: "components/ui/word-clock-caption.tsx",
    files: [
      { file: "effects/word-clock-caption.tsx", type: "registry:ui", target: "components/ui/word-clock-caption.tsx" },
      { file: "effects/word-clock-caption/sample.ts", type: "registry:file", target: "components/ui/word-clock-caption/sample.ts" },
      reducedMotion,
    ],
    props: [
      { name: "track", type: "CaptionTrack", description: "音频 src、完整 transcript 和可选词级 words（text、start、end，时间单位为秒）。省略 words 时显示整句。" },
      { name: "title", type: "string", defaultValue: "听读练习", description: "片段标题。", control: { kind: "text", value: "听读练习", group: "文字" } },
      { name: "fontSize", type: "number", defaultValue: "38", description: "字幕字号（像素）。", control: { kind: "range", value: 38, min: 20, max: 56, step: 2 } },
      color, className,
    ],
  },
]
