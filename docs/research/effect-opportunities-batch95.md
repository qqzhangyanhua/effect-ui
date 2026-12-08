# effect-ui Batch 95 原创动效调研

**首批建议做代码词元换位、同步缓动对比和可旋转莫尔纹。** 三项分别演示代码结构变化、相同时间下的位移差、两层规则纹样叠出的新条纹。首版采用自编示例与 HTML/CSS。色彩插值对比和可编辑切向箭头留作后续候选。

以 `ea9daa6` 为查重基线，核对目录和相关组件源码。Batch 94 已入库旋钮装配展开、排名换位、狭缝扫描、布面拖拽和逐词字幕五项。下表成本为调研时的相对估计。[组件目录](../../packages/registry/src/catalog.ts) · [Batch 94 目录](../../packages/registry/src/catalog-batch94.ts)

| 优先级 | 候选 | 首版成本 |
| --- | --- | --- |
| 优先 | 代码词元换位 | 中。为示例词元标识并处理跨行位移 |
| 优先 | 同步缓动对比 | 低。共享一条时间轴和三个缓动函数 |
| 优先 | 可旋转莫尔纹 | 低。两层重复线阵和一个角度控件 |
| 备选 | 色彩插值对比 | 低。共享端点色和混合比例 |
| 备选 | 可编辑切向箭头 | 中。曲线路径、方向取样和控制点交互 |

## 1. 代码词元换位

适合文档教程、代码重构讲解和技术演示。用自编的三步 JavaScript 例子，先展示连续的过滤和映射调用，再拆成多行并添加排序。同一组词元跨行移动，新增的排序调用在第四行显现。Code Hike 的演示可点 **Switch code** 观察 Scala 与 Python 之间的词元迁移。Shiki 的官方文档还展示了可预编译的词元步骤。[Code Hike 词元切换演示](https://codehike.org/docs/code/token-transitions) · [Shiki Magic Move 文档](https://shiki.style/packages/magic-move)

`text-generate` 按单词入场，`word-clock-caption` 在词的原位置按媒体时间填色，`snapshot-rank-bars` 按稳定标识换位整条记录。这里的可见变化发生在代码行内部和行之间，同一行的不同词元可以去不同位置。首版用自编短代码和作者标记的稳定词元标识，重复符号各有自己的标识。通过步骤按钮切换，窄屏可在代码区域内滚动。减弱动效时立即显示完整的新代码，步骤按钮和代码区域保留键盘访问。[文字入场](../../packages/registry/src/effects/text-generate.tsx) · [逐词字幕](../../packages/registry/src/effects/word-clock-caption.tsx) · [排名换位](../../packages/registry/src/effects/snapshot-rank-bars.tsx)

## 2. 同步缓动对比

适合动画文档和设计系统评审。三个同样的标记从同一条起点线出发，在同一时刻抵达同一条终点线，中途位置分别由 `linear`、`ease-in` 和 `ease-out` 决定。时间滑杆停在 50% 时，读者能同时看到三种位置及其百分比。Easings.net 可预览各条曲线的运动，CSS Easing 规范定义了输入进度与输出进度，Chrome DevTools 也提供动画重播和时间轴定位。[Easings.net 曲线演示](https://easings.net/) · [W3C CSS Easing](https://www.w3.org/TR/css-easing-1/) · [Chrome DevTools 动画面板](https://developer.chrome.com/docs/devtools/css/animations/)

`scroll-svg-graph` 用滚动进度推进一条图线，`stage-lane-flow` 用重复的划线位移表示泳道流动。此处固定路程和时长，把唯一变化留给缓动函数。首版默认停在起点，提供触屏和键盘可用的进度滑杆，以及播放、暂停和重播。减弱动效时保留拖到任一时刻的静态对比，停用自动推进。[滚动图线](../../packages/registry/src/effects/scroll-svg-graph.tsx) · [泳道流动](../../packages/registry/src/effects/stage-lane-flow.tsx)

## 3. 可旋转莫尔纹

适合印刷工艺说明、光学演示和创意作品集。两个透明线阵以小角度叠放，转动上层几度可以看到画幅中出现比原线距宽得多的条纹，条纹方向和间距随角度改变。Moiré Exploré 可选择图层后按住 Shift 拖动，触屏则用两指旋转。EPFL 的印刷实验包用两层不同线距的透明片复现此现象。[Moiré Exploré 在线演示](https://sonusario.github.io/moire_explore/) · [EPFL 透明片实验](https://lspwww.epfl.ch/publications/books/moire/kithl.html)

`ascii-halftone-filter` 将单张图像的亮度映射到字符或印刷网点，`lenticular-card` 交错显示多张图像，`slit-scan-print` 把不同时刻的像素拼成新图。本项的宽条纹由两层细线的相对角度实时产生。首版用 CSS 重复线阵和原生角度滑杆。可以隐藏上层，观察单层线阵。触屏可拨滑杆，减弱动效时直接显示新角度。首版重点是在小屏上也看得出宽条纹。[亮度网点](../../packages/registry/src/effects/ascii-halftone-filter.tsx) · [交错光栅卡片](../../packages/registry/src/effects/lenticular-card.tsx) · [狭缝扫描](../../packages/registry/src/effects/slit-scan-print.tsx)

## 4. 色彩插值对比

适合调色板和主题色文档。选定同一对端点色，拖动一个比例滑杆，让 sRGB、线性 sRGB 和 Oklab 三条色带同时显示各自的取样色。先用黑白端点观察中点的明度差，再用自编彩色端点观察中段色相。Gradient.style 可切换插值色彩空间观察差异，CSS Color 规范定义了指定空间和比例的混色。[Gradient.style 交互编辑器](https://gradient.style/) · [W3C `color-mix()`](https://www.w3.org/TR/css-color-5/#color-mix) · [W3C 插值色彩空间](https://www.w3.org/TR/css-color-4/#interpolation-space)

`color-step-rail` 选择预先生成的离散色阶，`pane-blend-compare` 拖动遮罩边界来比较两层内容。这里改变的是同一比例下真正计算出来的颜色。首版使用两组固定端点、原生滑杆和 CSS 混色，配上空间名和比例。减弱动效时直接更新色样，仍可逐点比较。[离散色阶](../../packages/registry/src/effects/color-step-rail.tsx) · [双层遮罩对照](../../packages/registry/src/effects/pane-blend-compare.tsx)

## 5. 可编辑切向箭头

适合路线编辑、矢量教程和图解。把箭头固定在一段三次贝塞尔曲线的某个弧长位置，拖动一个控制点，箭头随曲线一起移位并始终指向该点的切线方向。再拖进度滑杆，让箭头走过弯道，观察它的朝向。Pomax 的曲线演示可看控制点、切线和法线，CSS Motion Path 草案定义了沿路径的距离与自动转向。[Pomax 切线交互图](https://pomax.github.io/bezierinfo/#pointvectors) · [W3C 路径转向](https://www.w3.org/TR/motion-1/#offset-rotate-property)

`route-path-scrub` 已能在预设路线移动圆点，`thumbnail-flow-path` 的缩略图沿固定 S 形路径移动并保持朝向。只有把控制点编辑和实时切向作为主交互，才值得新增。首版固定起终点，只露出一个可拖动控制点，配方向键可操作的坐标输入和原生进度滑杆。减弱动效时保留手动选点、静态箭头和方向读数。[路线进度](../../packages/registry/src/effects/route-path-scrub.tsx) · [缩略图路径](../../packages/registry/src/effects/thumbnail-flow-path.tsx)
