# 按钮特效调研

**这 10 种效果都能找到公开参考。Batch 101 实现前，调研工作区的 299 个注册条目中没有对应的独立按钮。** 其他分组有可以参考的现成动效，Git 历史里也有几种已移除的按钮实现。[按钮目录](../../packages/registry/src/catalog-effect-buttons.ts) · [安装目录](../../registry.json)

## 实现前的覆盖情况与公开参考

| 效果 | effect-ui 实现前的情况 | 一手参考 |
| --- | --- | --- |
| Magnetic Button 磁吸跟随 | **近似。** `magnet-pocket-catch` 让拖动的筹码被固定口袋吸附。目标效果是指针进入按钮附近后拉动按钮本体，离开时回位。[本库实现](../../packages/registry/src/effects/magnet-pocket-catch.tsx) | [Codrops 磁吸按钮演示](https://tympanus.net/Development/MagneticButtons/) · [演示源码](https://github.com/codrops/MagneticButtons) |
| Liquid Button 液态变形 | **近似。** `liquid-glass-tabbar` 的选中指示条和液滴会粘连。按钮版可让按钮表面的液滴在悬停时融合、拉伸并复原。[本库实现](../../packages/registry/src/ui/liquid-glass-tabbar.tsx) | [WebberUI Gooey Button 演示](https://webberui.com/docs/gooey-button) |
| Shimmer Button 流光扫过 | **近似。** `glare-hover` 悬停时让斜向光带扫过容器，可以包住按钮。`glowing-edge` 提供沿边流光。[面扫实现](../../packages/registry/src/effects/glare-hover.tsx) · [沿边实现](../../packages/registry/src/effects/glowing-edge.tsx) | [UI Beats 面扫示例](https://uibeats.com/docs/button/shimmer-button) · [Magic UI 沿边示例](https://magicui.design/docs/components/shimmer-button) |
| Electric Button 电流边框 | **缺口。** `glowing-edge` 是平滑渐变绕边，`lightning` 是背景闪电。按钮轮廓上持续变化的跳动电弧可以单独补齐。[渐变边框实现](../../packages/registry/src/effects/glowing-edge.tsx) · [闪电背景实现](../../packages/registry/src/effects/lightning.tsx) | [React Bits Electric Border 演示](https://reactbits.dev/animations/electric-border) |
| Particle Button 点击粒子爆炸 | **近似。** `pulse-heart` 点亮爱心时有径向爆散颗粒，交互绑定点赞。通用版可用于任意按钮文案或图标。[本库实现](../../packages/registry/src/ui/pulse-heart.tsx) | [UI Beats 按钮中心彩屑](https://uibeats.com/docs/button/confetti-button) · [React Bits 点击位置火花](https://reactbits.dev/animations/click-spark) |
| Gravity Button 重力反馈 | **近似。** `press-squash-tile` 按下时压扁并加深阴影，松手有一次过冲。这里把 Gravity 定义为按压下沉、松手后带阻尼回位的重量感。UI Motion Lab 的同名演示使用指针磁吸。[本库实现](../../packages/registry/src/effects/press-squash-tile.tsx) · [同名演示](https://uimotionlab.dev/playground?slug=magnetic-cta) | [Josh W. Comeau 立体按压演示](https://www.joshwcomeau.com/animation/3d-button/) · [Motionmart 阻尼回弹示例](https://motionmart.store/p/coil) |
| Glass Button 液态玻璃 | **近似。** `glass-refract-hero` 会折射自带的渐变或图片，`liquid-glass-tabbar` 提供磨砂和粘连。独立按钮版的判定点是边缘能折射背后的图案，按压时玻璃表面随之变化。[折射实现](../../packages/registry/src/effects/glass-refract-hero.tsx) · [页签实现](../../packages/registry/src/ui/liquid-glass-tabbar.tsx) | [Liquid Glass React 按钮样例](https://github.com/rdev/liquid-glass-react#button-example) · [Website Glass 按钮](https://websiteglass.com/docs) |
| Morph Button 动态形态转换 | **近似。** `morph-mega-menu` 共享面板会在触发项间移动、变形。按钮版可让同一个按钮随处理状态连续改变宽度、圆角和内容。[本库实现](../../packages/registry/src/effects/morph-mega-menu.tsx) | [Codrops 按钮形态变化演示](https://tympanus.net/codrops/2015/11/24/shazam-like-morphing-button-effect/) · [SmoothUI 异步状态点阵变形](https://smoothui.dev/docs/components/dot-morph-button) |
| Ripple Button 水波纹扩散 | **近似。** `press-snap-beacon` 已能从两个内置按钮的触点扩环，环在外层绘制。`ripple-refract-surface` 是图片水波折射。独立按钮版以触点为圆心，在按钮轮廓内扩散并淡出。[按压环实现](../../packages/registry/src/effects/press-snap-beacon.tsx) · [水面实现](../../packages/registry/src/effects/ripple-refract-surface.tsx) | [UI Beats 触点扩散演示](https://uibeats.com/playground/button/ripple-button) · [Material Ink Ripple](https://github.com/material-components/material-components-web/blob/master/packages/mdc-ripple/README.md) |
| Portal Button 空间传送门 | **缺口。** `vortex-background` 有向心漩涡，`curtain-route-transition` 有内容切换。按钮版可以点按展开旋涡，吸入符号，随后显露目的状态。[漩涡实现](../../packages/registry/src/effects/vortex-background.tsx) · [切换实现](../../packages/registry/src/effects/curtain-route-transition.tsx) | [FreeCsStyles Space Portal 演示](https://freecsstyles.com/design/space-portal-button) |

## 历史实现

- `7d58a52` 移除了通用磁吸包装 `magnetic`、面扫 `shimmer-button`、触点扩散 `ripple-button`、点击爆散 `particle-button`、异步变形 `async-morph-button` 和立体下压 `press-depth`。当时的 `MagneticDemo` 用 `magnetic` 包住普通按钮，已经演示过同一磁吸动作。同批移除的 `liquid-gradient-button` 实现的是流动配色。[旧磁吸按钮演示源码](https://github.com/qqzhangyanhua/effect-ui/blob/a2f2ed2d241a159454aaf21ff73d7dd726da1045/packages/registry/src/examples/effect-demos-21.tsx#L35-L53)
- `f0fca0d` 移除了 `electric-border` 和 `click-spark` 两个通用效果，`251de23` 移除了原创 `gooey-button` 和 `jelly-button`，`65065ad` 移除了通用 `liquid-glass`。[电流与火花](https://github.com/qqzhangyanhua/effect-ui/commit/f0fca0d) · [液滴与果冻](https://github.com/qqzhangyanhua/effect-ui/commit/251de23) · [液态玻璃](https://github.com/qqzhangyanhua/effect-ui/commit/65065ad)

## 新增优先级

1. **首批做 Magnetic、Ripple、Shimmer。** 三项分别解决指针悬停、按压确认和主操作引导。磁吸首版限制位移并保留稳定点击区域，水波从指针位置或键盘触发时的中心扩开，流光可把现有面扫收成按钮级 API。
2. **次批做 Liquid、Particle、Morph。** 分别演示液滴融合、一次点击爆散和异步提交状态变形。粒子与水波各有清晰的视觉反馈，适合按场景选用。
3. **再评估 Electric、Glass、Gravity、Portal。** 电流适合强调边缘，玻璃需验证背景折射与降级效果，重力需在现有压扁回弹之外做出明显的下沉感，传送门先选定要揭示的目标状态。

Aceternity UI 和 React Bits 的案例只作视觉参考。新增实现遵循本库的来源记录规则。[项目授权规则](../dangerous-areas.md#licensing-and-attribution)
