# Effect UI Batch 96 特效候选调研

**建议先做包装刀模折叠、光源遮挡剧场和水位等高线。** 三个演示分别让用户看见平面如何围成立体、障碍物如何改变光照边界，以及水位如何把一片陆地分成两个岛。首版可以用 HTML/CSS 和 SVG 完成。

以 `685d4b1` 为查重基线，加载 catalog 得到 312 个注册条目，其中 274 个是特效。Batch 94 的装配展开、逐词字幕、排名换位、狭缝扫描和布面拖拽均已入库。Batch 95 已入库代码词元换位、缓动对比和莫尔纹。本轮按可见交互差异、适用场景和首版成本排序，成本尚未通过原型验证。[组件目录](../../packages/registry/src/catalog.ts) · [Batch 94](../../packages/registry/src/catalog-batch94.ts) · [Batch 95](../../packages/registry/src/catalog-batch95.ts)

| 优先级 | 候选 | 首版成本 |
| --- | --- | --- |
| 1 · 优先 | 包装刀模折叠 `package-net-fold` | 中。六个折面共用接缝，需检查中间角度和背面遮挡 |
| 2 · 优先 | 光源遮挡剧场 `occlusion-light-stage` | 中。单个点光源、固定墙体与 SVG 照亮区域 |
| 3 · 优先 | 水位等高线 `contour-level-sweep` | 中。一张合成地形、有限水位和预生成路径 |
| 4 · 原型验证 | 水底焦散 `water-caustic-surface` | 高。水纹聚光、静帧和触屏渲染开销 |
| 5 · 备选 | 内容感知缩图 `seam-carve-reveal` | 中。预计算步进图，验证哪些题材缩小后仍保留主体 |

## 1. 包装刀模折叠

适合包装设计作品集、印刷工艺介绍和立体几何教学。拖动滑杆把自绘彩盒的六个面依次立起，观察一条跨面的印刷色带如何对齐。GeoGebra 的交互例子展示了滑杆驱动立方体展开图折叠，Pacdora 的产品页面展示了同一刀模上的平面设计和 3D 包装预览。[GeoGebra 立方体展开图](https://www.geogebra.org/m/sac5cytc) · [Pacdora 包装结构预览](https://www.pacdora.com/tools/ai-structural-packaging-design)

`knob-exploded-view` 沿轴平移零件，`page-curl-turn` 弯曲单页。包装折叠的关键是每个平面绕自己的折痕转动，相邻边全程相连。首版用固定盒型、CSS 3D 和原生滑杆，保留展开和合拢两个快捷位置。验收看半折处是否出现断缝、背面是否穿过正面，以及缩小画幅后能否读出折叠顺序。[旋钮装配展开](../../packages/registry/src/effects/knob-exploded-view.tsx) · [卷页](../../packages/registry/src/effects/page-curl-turn.tsx)

## 2. 光源遮挡剧场

适合展览导览、交互插画和空间设计说明。拖一盏灯穿过俯视纸剧场，墙角和柱子在地面投下硬边阴影，墙后的印花随灯移动逐渐显露。Nicky Case 和 Red Blob Games 的交互演示都展示了点的位置、障碍边缘与可见范围的关系。[Sight & Light](https://ncase.me/sight-and-light/) · [Red Blob Games 2D Visibility](https://www.redblobgames.com/articles/visibility/)

`light-rays` 已有从选定位置发散的光束，`spotlight-focus-blur` 已有跟随指针的清晰区域。新效果由墙体几何决定光照边界，灯和同一块地面的距离相近时，墙角依然可以改变那块地面是否被照亮。首版用固定障碍和一个 SVG 遮罩，拖灯、方向键和预设灯位都可操作。验收看灯绕过墙角时，光照是否贴着端点变化、是否漏到墙背。[发散光束](../../packages/registry/src/effects/light-rays.tsx) · [聚光阅读](../../packages/registry/src/effects/spotlight-focus-blur.tsx)

## 3. 水位等高线

适合地形图入门、户外内容和标量场演示。用两座虚构山峰和中间的鞍部绘制俯视地形。调高水位淹过鞍部时，同一片陆地分成两个岛。Bondringo 的地图工具可用水位滑杆观察岸线，Observable 的例子展示了如何根据二维网格的阈值生成轮廓。[交互水位示例](https://bondringo.com/navigation/tools/) · [Observable 等值轮廓示例](https://d3js.org/d3-contour/contour)

`ridge-profile-scrub` 沿一条路线读取侧视海拔，此处改变的是整张地图的阈值与陆地边界。首版预生成几档关键水位的 SVG，拖动滑杆时同步更新水位数值和轮廓。验收看鞍部前后两档是否清楚呈现连通状态变化。[山脊海拔剖面](../../packages/registry/src/effects/ridge-profile-scrub.tsx)

## 4. 水底焦散

适合水族、泳池和滨水主题的视觉背景。点击水面上方的示意点，波纹扫过池底，亮纹沿着固定瓷砖聚合和分开。Evan Wallace 的在线演示同时展示了水面扰动与池底焦散，NVIDIA 的章节解释了弯曲水面如何把光集中到接收面。[WebGL Water](https://madebyevan.com/webgl-water/) · [GPU Gems 水底焦散](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-2-rendering-water-caustics)

`ripple-refract-surface` 通过改动采样位置让整张底图产生波动。原型应保留底图上的砖缝位置，让移动的亮纹落到砖面上。先用固定视角和低分辨率光照层验证聚光是否清楚，离开视口暂停，减弱动效时显示静帧。原型需测触屏渲染开销再判断能否作为背景使用。[水波折射](../../packages/registry/src/effects/ripple-refract-surface.tsx)

## 5. 内容感知缩图

适合图像工具的功能介绍。拖窄画框，观察标出的低能量像素路径逐步移除，背景局部收缩，主体在示例中仍保留完整轮廓。原论文定义了逐条移除像素路径的缩放方法，JS Image Carver 提供可操作的浏览器示例。[MERL 原论文](https://shadow.merl.com/publications/TR2007-087) · [JS Image Carver](https://trekhleb.dev/projects/js-image-carver/)

`before-after-wipe` 移动两层图之间的分界线，`slit-scan-print` 从各时刻抽取一列。这个演示改变的是单幅图的像素布局。首版用一张自绘插画、预计算的横向缩窄步骤和原生滑杆。验收看用户能否逐步追踪被移除的路径。留作备选的原因是图像结构影响结果，首版只验证所选样图。[图像擦除对比](../../packages/registry/src/effects/before-after-wipe.tsx) · [狭缝扫描](../../packages/registry/src/effects/slit-scan-print.tsx)

首批三项均可用自绘素材和合成数据原创实现。减弱动效时让控件直接更新当前画面。引用的演示供观察交互和视觉现象。[项目的素材与许可约定](../dangerous-areas.md#licensing-and-attribution)
