# Effect UI Batch 97 特效候选调研

**建议先做滑动变焦、双轨节拍环和逐帧叠影。** 三项分别展示镜头里的空间变化、两个节奏的重合，以及动画相邻帧的动作差。双声道相位和地图投影变形可作为备选。

查重基于 `685d4b1` 的 312 个注册条目，并纳入 Batch 96 计划开发的纸盒折叠、光源遮挡和水位等高线。下表按可见差异、使用场景和首版成本排序。成本为调研估算。[组件目录](../../packages/registry/src/catalog.ts) · [Batch 96 调研](effect-opportunities-batch96.md)

| 优先级 | 候选 | 首版范围 |
| --- | --- | --- |
| 1 · 优先 | 滑动变焦 `dolly-zoom-stage` | 中。一个固定走廊、一个主体、一个进度滑杆 |
| 2 · 优先 | 双轨节拍环 `euclidean-rhythm-rings` | 中。共享 16 步的两个节奏、偏移和逐拍播放 |
| 3 · 优先 | 逐帧叠影 `onion-skin-scrub` | 低。预绘姿态、相邻帧叠图与帧步进 |
| 4 · 备选 | 双声道相位 `stereo-phase-scope` | 低。同频等幅波形、XY 曲线和单声道合并读数 |
| 5 · 备选 | 地图投影变形 `projection-distortion-morph` | 中。两种投影、固定经纬网和地表小圆 |

## 1. 滑动变焦

适合摄影教程、影片专题和空间作品集。拖动镜头位置时，画面中心的标牌始终同大，远处的门框和地砖却一起放大或缩小。Adobe 介绍了移动机位和反向调节变焦如何保持主体的画面尺寸，Alex Strinka 的示例可选择主体后拖动距离观察这个结果。[Adobe 滑动变焦说明](https://www.adobe.com/in/creativecloud/video/production/cinematography/camera-shots-and-angles/dolly-zoom-shot.html) · [滑动变焦交互演示](https://alex.strinka.net/blog/dolly-zoom.html)

`depth-parallax-photo` 让照片的不同深度跟随指针错位，`folio-drift-plane` 让装饰面在固定正文后面平移。新效果需要远近各层按同一次镜头位移重新投影，同时保持主体的投影尺寸。首版用 SVG 绘制自制走廊和带文字的中心标牌。始终由用户操作滑杆，减弱动效时提供可静态选择的起止对照。验收核对标牌高度一致，并能在窄屏辨认后景的变化。[照片深度视差](../../packages/registry/src/effects/depth-parallax-photo.tsx) · [固定正文与背景漂移](../../packages/registry/src/effects/folio-drift-plane.tsx)

## 2. 双轨节拍环

适合节奏教学、音乐工具介绍。两个环共享一圈 16 步的播放头。改变某轨的击打数，击打点在该轨上重新均匀分布。两轨使用同样的节奏时，将内环偏移一格即可观察原先重合的击打点如何错开。Toussaint 的论文展示了用欧几里得算法生成节奏，Ableton 的 Euclidean 工具可分别移动每个声部。[Toussaint 节奏论文](https://cgm.cs.mcgill.ca/~godfried/publications/banff.pdf) · [Ableton Euclidean 工具](https://www.ableton.com/en/manual/midi-tools/#euclidean) · [浏览器节拍演示](https://www.boog.ie/tools/euclidean-sequencer)

`orbital-action-ring` 用圆环选择动作，`stem-fader-mix` 用推子控制音轨增益。这里改变的是两轨触发的位置，视觉重点是同拍时同时亮起的两个点。首版用 SVG、次数及偏移控件，默认静止无声，支持逐拍和显式播放。若加入音色，用两种自行合成的短音，用户主动开启。减弱动效时保留逐拍和当前步数字。验收用两条每圈 4 次的等间隔节奏，初始重合 4 次，内环偏移 1 步后为 0 次。[圆环动作](../../packages/registry/src/effects/orbital-action-ring.tsx) · [音轨推子](../../packages/registry/src/effects/stem-fader-mix.tsx)

## 3. 逐帧叠影

适合动效文档、分镜讲解和动画教学。以一只原创弹跳球为例，当前帧用实色，前后各一帧用不同线型叠在同一画面。选中触地帧后，球体的压扁与前后位置可以一起观察。Adobe Animate 的说明展示了同时叠看多帧、调节前后帧范围和使用轮廓的方式。[Adobe Animate 逐帧与洋葱皮说明](https://helpx.adobe.com/animate/desktop/animation/frame-by-frame-animation.html)

`filmstrip-frame-pick` 可选中胶片上的一帧，`ghost-trail-text` 根据滚动速度生成装饰性残影。这里的每条轮廓都来自一个明确的相邻帧，暂停时也能用来读动作。首版预绘少量 SVG 姿态，支持逐帧前进、后退和关掉叠影。首尾缺少邻帧时相应轮廓省略。减弱动效时保留静态选帧与叠图。验收看触地帧切换后，前后轮廓及帧编号是否同步。[胶片选帧](../../packages/registry/src/effects/filmstrip-frame-pick.tsx) · [文字拖尾](../../packages/registry/src/effects/ghost-trail-text.tsx)

## 4. 双声道相位

适合混音说明和电子实验。调节两条合成正弦波的相位差，XY 图从正斜线变成圆，再变成负斜线。旁边的等增益单声道混合波形同步收缩，到 180° 时拉平成零。Rohde & Schwarz 演示了相位差对利萨如图形的影响，iZotope 说明了左右声道相位与单声道抵消的关系。[示波器相位演示](https://www.youtube.com/watch?v=p3qvsSAwmu4&t=226s) · [iZotope 声场说明](https://s3.amazonaws.com/izotopedownloads/docs/insight200/en/sound-field/index.html)

`audio-spectrum` 绘制频带能量，`stem-fader-mix` 改变各轨幅度。此项固定两个声道的振幅和频率，只改变相对相位。首版纯 SVG、无声，提供 0°、90°、180° 三个预设与滑杆。验收同时看 XY 图形和合并波形，两个视图应使用同一组采样值。[音频频谱](../../packages/registry/src/effects/audio-spectrum.tsx) · [音轨推子](../../packages/registry/src/effects/stem-fader-mix.tsx)

## 5. 地图投影变形

适合地图阅读、地理教程和数据专题。用经纬网和几个地表小圆，切换球面墨卡托与正弦等面积投影。高纬小圆在墨卡托端显得更大，在等面积端与赤道小圆面积接近，形状仍可变化。Jason Davies 分别提供了交互投影切换与变形示意。[投影切换](https://www.jasondavies.com/maps/transition/) · [小圆变形演示](https://www.jasondavies.com/maps/tissot/)

`globe-sphere` 旋转球面，`keystone-corner-drag` 拖动平面四角改变透视。此项让同一组地理采样点在两个平面投影之间对应移动。首版可用 SVG、两张对齐比例的经纬网以及同半径的小圆，截掉极区。中间画面标作过渡，读数对比取自两端。验收看 60° 纬度与赤道的小圆在球面墨卡托端面积约为 4:1，正弦投影端约为 1:1。[地球组件](../../packages/registry/src/effects/globe-sphere.tsx) · [四角透视](../../packages/registry/src/effects/keystone-corner-drag.tsx) · [PROJ 墨卡托](https://proj.org/en/stable/operations/projections/merc.html) · [PROJ 正弦投影](https://proj.org/en/stable/operations/projections/sinu.html)

首版用原创几何、姿态和节奏数据。先检查键盘、触屏和减弱动效下的静态可读性，再验证连续播放。外部链接用于参考运动或原理。[项目的素材与许可约定](../dangerous-areas.md#licensing-and-attribution)
