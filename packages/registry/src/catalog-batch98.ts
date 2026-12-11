import type { ComponentMeta, PropDoc } from "./catalog"

const className: PropDoc = { name: "className", type: "string", description: "容器类名。" }

function ink(value: string, description: string): PropDoc {
  return { name: "color", type: "string", defaultValue: value, description, control: { kind: "color", value } }
}

export const batch98ShowcaseComponents: ComponentMeta[] = [
  {
    name: "stereo-phase-scope", title: "Stereo Phase Scope", batch: 98,
    description: "调节两条同频正弦的相位差。XY 图从正斜线变成圆再变成负斜线，单声道混合在 180° 拉平。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/stereo-phase-scope.tsx", target: "components/ui/stereo-phase-scope.tsx",
    props: [
      ink("#6aa4c8", "XY 曲线的颜色。"),
      { name: "angle", type: "number", defaultValue: "0", description: "右声道相对左声道的相位差（度）。", control: { kind: "range", min: 0, max: 180, step: 5, value: 0 } },
      { name: "showMix", type: "boolean", defaultValue: "true", description: "在右侧画出等增益单声道混合波形。", control: { kind: "boolean", value: true } },
      className,
    ],
  },
  {
    name: "projection-distortion-morph", title: "Projection Distortion Morph", batch: 98,
    description: "在球面墨卡托和正弦等面积投影之间切换。比较赤道与 60° 两个同半径小圆的面积。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/projection-distortion-morph.tsx", target: "components/ui/projection-distortion-morph.tsx",
    props: [
      ink("#d4a24c", "高纬小圆的颜色。"),
      { name: "showGrid", type: "boolean", defaultValue: "true", description: "画出经纬网。", control: { kind: "boolean", value: true } },
      { name: "showCircles", type: "boolean", defaultValue: "true", description: "画出赤道和 60° 的地表小圆。", control: { kind: "boolean", value: true } },
      className,
    ],
  },
  {
    name: "cycloid-trace-stage", title: "Cycloid Trace Stage", batch: 98,
    description: "圆沿直线滚动，轮缘一点画出摆线。顶点高度是直径，终点水平位移等于一周弧长。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/cycloid-trace-stage.tsx", target: "components/ui/cycloid-trace-stage.tsx",
    props: [
      ink("#d26a4a", "轨迹和描点的颜色。"),
      { name: "size", type: "number", defaultValue: "28", description: "滚动圆半径（像素）。", control: { kind: "range", min: 20, max: 40, step: 1, value: 28 } },
      { name: "showWheel", type: "boolean", defaultValue: "true", description: "画出滚动圆和半径。", control: { kind: "boolean", value: true } },
      className,
    ],
  },
]
