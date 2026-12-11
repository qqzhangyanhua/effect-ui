import type { ComponentMeta, PropDoc } from "./catalog"

const className: PropDoc = { name: "className", type: "string", description: "容器类名。" }

function ink(value: string, description: string): PropDoc {
  return { name: "color", type: "string", defaultValue: value, description, control: { kind: "color", value } }
}

export const batch96ShowcaseComponents: ComponentMeta[] = [
  {
    name: "package-net-fold", title: "Package Net Fold", batch: 96,
    description: "拖动滑杆，观察印有连续色带的六个纸面依次绕折痕转动。可一键展开和合拢。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/package-net-fold.tsx", target: "components/ui/package-net-fold.tsx",
    props: [
      ink("#be542f", "跨面印花的油墨颜色。"),
      { name: "showCreases", type: "boolean", defaultValue: "true", description: "用虚线标出五条折痕。", control: { kind: "boolean", value: true } },
      { name: "showLabels", type: "boolean", defaultValue: "true", description: "在每个纸面印上面名。", control: { kind: "boolean", value: true } },
      className,
    ],
  },
  {
    name: "occlusion-light-stage", title: "Occlusion Light Stage", batch: 96,
    description: "在俯视纸剧场中拖动点光源，观察固定墙体投下的阴影与墙后显露的印花。支持方向键和三个预设灯位。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/occlusion-light-stage.tsx", target: "components/ui/occlusion-light-stage.tsx",
    props: [
      ink("#efbc68", "照亮区域的地板颜色。"),
      { name: "showPrint", type: "boolean", defaultValue: "true", description: "显示地板的圆环与折线印花。", control: { kind: "boolean", value: true } },
      { name: "keyStep", type: "number", defaultValue: "6", description: "方向键单次移动的图内距离。", control: { kind: "range", min: 2, max: 12, step: 1, value: 6, group: "交互" } },
      className,
    ],
  },
  {
    name: "contour-level-sweep", title: "Contour Level Sweep", batch: 96,
    description: "调节虚构双峰地形的水位，在鞍部淹没前后比较一片陆地和两座岛屿的岸线。",
    layer: "effect", effectCategory: "showcase", source: "original", type: "registry:ui",
    file: "effects/contour-level-sweep.tsx", target: "components/ui/contour-level-sweep.tsx",
    props: [
      ink("#83b5bc", "水面的颜色。"),
      { name: "showContours", type: "boolean", defaultValue: "true", description: "在岸线以内绘制分层等高线。", control: { kind: "boolean", value: true } },
      { name: "showSummits", type: "boolean", defaultValue: "true", description: "以三角标出两个山顶。", control: { kind: "boolean", value: true } },
      className,
    ],
  },
]
