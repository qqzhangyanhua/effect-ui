import type { AuditExemption } from "./audit-coverage"

/** 由 scripts/generate-audit-exemptions.ts 生成。手改后要重新跑脚本核对。 */
export const auditExemptions: readonly AuditExemption[] = [
  { name: "card-beam-scanner", gaps: ["控件不足"], reason: "已发布的可调项只有标题。" },
  { name: "curved-loop", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "floating-navbar", gaps: ["控件不足"], reason: "已发布的可调项只有收起时长和收起距离倍率，不够 3 个 Control。" },
  { name: "flowing-menu", gaps: ["控件不足"], reason: "已发布的可调项只有滑入时长和跑马灯倍率。菜单项是列表。" },
  { name: "glass-card", gaps: ["控件不足"], reason: "已发布的可调项只有叠色倍率和模糊像素。卡片内容是节点。" },
  { name: "hyperspace-text", gaps: ["控件不足"], reason: "已发布的可调项只有依次重组的句子，是列表。" },
  { name: "infinite-canvas-gallery", gaps: ["控件不足"], reason: "已发布的可调项只有间距和尺寸，画布条目是结构。" },
  { name: "keyhole-scroll-reveal", gaps: ["控件不足"], reason: "已发布的可调项只有滚动时间点，是列表。" },
  { name: "lenticular-card", gaps: ["控件不足"], reason: "已发布的可调项只有画面列表。" },
  { name: "loom-threads-marquee", gaps: ["控件不足"], reason: "已发布的可调项只有速度。" },
  { name: "perspective-card", gaps: ["控件不足"], reason: "已发布的可调项只有横向倾斜和浮起距离，内容是节点。" },
  { name: "repetition-image-hover", gaps: ["控件不足"], reason: "已发布的可调项只有画面文字和回声层数，不够 3 个 Control。" },
  { name: "rubber-band-drag", gaps: ["控件不足"], reason: "只有 className，没有已发布的可调 prop。" },
  { name: "scroll-image-sequence", gaps: ["控件不足"], reason: "已发布的可调项只有帧进度倍率和画面不透明度，不够 3 个 Control。帧图片是列表。" },
  { name: "sticky-grid-scroll", gaps: ["控件不足"], reason: "已发布的可调项只有位移强度和滚动曲线倍率，不够 3 个 Control。" },
  { name: "text-generate", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "text-pressure", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "text-rotate", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "true-focus", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "use-click-outside", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "use-controllable-state", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "use-measure", gaps: ["缺测试"], reason: "落地前已有缺口" },
  { name: "view-transition-gallery", gaps: ["控件不足"], reason: "已发布的可调项只有缩略图间距和高度，不够 3 个 Control。画廊条目是列表。" },
]
