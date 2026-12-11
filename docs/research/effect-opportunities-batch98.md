# Effect UI Batch 98 特效候选调研

**建议先做双声道相位、地图投影变形和摆线轨迹。** 前两项来自第 97 批备选，第三项展示滚动圆如何画出一条摆线。三项都能用 SVG 和滑杆完成。

查重基于 `88fd5b0` 的 318 个注册条目，并纳入 Batch 97 已入库的滑动变焦、双轨节拍环和逐帧叠影。[组件目录](../../packages/registry/src/catalog.ts) · [Batch 97 调研](effect-opportunities-batch97.md)

| 优先级 | 候选 | 首版范围 |
| --- | --- | --- |
| 1 · 优先 | 双声道相位 `stereo-phase-scope` | 低。同频等幅正弦、XY 曲线和单声道合并读数 |
| 2 · 优先 | 投影变形 `projection-distortion-morph` | 中。墨卡托与正弦等面积、经纬网和两个地表小圆 |
| 3 · 优先 | 摆线轨迹 `cycloid-trace-stage` | 低。滚动圆、轮缘一点和一条拱形轨迹 |
| 4 · 备选 | 马吕斯定律 `malus-polarizer-pair` | 低。两片偏振片和透射亮度 |
| 5 · 备选 | 方波谐波 `fourier-square-build` | 低。逐项加上奇次谐波逼近方波 |

## 1. 双声道相位

适合混音说明和电子实验。调节两条合成正弦波的相位差，XY 图从正斜线变成圆，再变成负斜线。旁边的等增益单声道混合波形同步收缩，到 180° 时拉平成零。Rohde & Schwarz 演示了相位差对利萨如图形的影响，iZotope 说明了左右声道相位与单声道抵消的关系。[示波器相位演示](https://www.youtube.com/watch?v=p3qvsSAwmu4&t=226s) · [iZotope 声场说明](https://s3.amazonaws.com/izotopedownloads/docs/insight200/en/sound-field/index.html)

`audio-spectrum` 绘制频带能量，`stem-fader-mix` 改变各轨幅度，`phase-illum-scrub` 是月相照度。此项固定两个声道的振幅和频率，只改变相对相位。首版纯 SVG、无声，提供 0°、90°、180° 三个预设与滑杆。验收同时看 XY 图形和合并波形，两个视图应使用同一组采样值。[音频频谱](../../packages/registry/src/effects/audio-spectrum.tsx) · [月相照度](../../packages/registry/src/effects/phase-illum-scrub.tsx)

## 2. 投影变形

适合地图阅读、地理教程和数据专题。用经纬网和两个地表小圆，在球面墨卡托与正弦等面积投影之间切换。高纬小圆在墨卡托端显得更大，在等面积端与赤道小圆面积接近，形状仍可变化。Jason Davies 分别提供了交互投影切换与变形示意。[投影切换](https://www.jasondavies.com/maps/transition/) · [小圆变形演示](https://www.jasondavies.com/maps/tissot/)

`globe-sphere` 旋转球面，`keystone-corner-drag` 拖动平面四角改变透视。此项让同一组地理采样点在两个平面投影之间对应移动。首版用 SVG、经纬网以及同半径的小圆，截掉极区。验收看 60° 纬度与赤道的小圆在球面墨卡托端面积约为 4:1，正弦投影端约为 1:1。[地球组件](../../packages/registry/src/effects/globe-sphere.tsx) · [四角透视](../../packages/registry/src/effects/keystone-corner-drag.tsx) · [PROJ 墨卡托](https://proj.org/en/stable/operations/projections/merc.html) · [PROJ 正弦投影](https://proj.org/en/stable/operations/projections/sinu.html)

## 3. 摆线轨迹

适合机械运动和轨迹几何入门。一个圆沿直线滚动，轮缘上的一点从贴地开始升起，在最高点再落下，留下一条拱形摆线。圆心跳过的距离等于滚过的弧长。MathWorld 给出参数方程，滚动圆演示可对照轮心、接触点和描点三者的关系。[MathWorld 摆线](https://mathworld.wolfram.com/Cycloid.html)

`easing-track-compare` 比较缓动位置，`onion-skin-scrub` 叠看相邻帧。这里由同一个滚角同时决定轮心、轮缘点和已画出的轨迹。首版用 SVG 和滑杆，提供起点、顶点、终点。验收看顶点高度等于两倍半径，起点和终点贴地，终点水平位移等于一周弧长。[缓动轨道](../../packages/registry/src/effects/easing-track-compare.tsx) · [逐帧叠影](../../packages/registry/src/effects/onion-skin-scrub.tsx)

## 4. 马吕斯定律

两片偏振片相对转动时，透射亮度按 \(\cos^2\theta\) 变化，正交时接近全黑。适合光学实验页。与 `occlusion-light-stage` 的墙体遮挡不同，这里没有障碍几何，只有偏振角。

## 5. 方波谐波

从基波开始逐项加入奇次正弦，波形逐步逼近方波，吉布斯振铃仍留在跳变处。适合傅里叶入门。与 `audio-spectrum` 的频带能量条不同，这里合成的是时域波形。

首版用原创采样、经纬网和滚动圆。始终由用户操作滑杆或预设，不自动播放。外部链接用于参考运动或原理。[项目的素材与许可约定](../dangerous-areas.md#licensing-and-attribution)
