import type { ComponentType } from "react"

import * as effectDemos from "./effect-demos"
import * as effectDemos2 from "./effect-demos-2"

import * as effectDemos6 from "./effect-demos-6"
import * as effectDemos7 from "./effect-demos-7"
import * as effectDemos8 from "./effect-demos-8"
import * as effectDemos9 from "./effect-demos-9"
import * as effectDemos10 from "./effect-demos-10"
import * as effectDemos11 from "./effect-demos-11"
import * as effectDemos13 from "./effect-demos-13"
import * as effectDemos14 from "./effect-demos-14"
import * as effectDemos15 from "./effect-demos-15"
import * as effectDemos16 from "./effect-demos-16"
import * as effectDemos17 from "./effect-demos-17"
import * as effectDemos18 from "./effect-demos-18"
import * as effectDemos19 from "./effect-demos-19"
import * as effectDemos21 from "./effect-demos-21"
import * as effectDemos22 from "./effect-demos-22"

import * as effectDemos37 from "./effect-demos-37"

import * as effectDemos48 from "./effect-demos-48"
import * as effectDemos49 from "./effect-demos-49"
import * as effectDemos50 from "./effect-demos-50"
import * as effectDemos51 from "./effect-demos-51"
import * as effectDemos52 from "./effect-demos-52"

import * as effectDemos64 from "./effect-demos-64"
import * as effectDemos65 from "./effect-demos-65"
import * as effectDemos66 from "./effect-demos-66"
import * as effectDemos67 from "./effect-demos-67"
import * as effectDemos68 from "./effect-demos-68"
import * as effectDemos69 from "./effect-demos-69"
import * as effectDemos70 from "./effect-demos-70"
import * as effectDemos71 from "./effect-demos-71"
import * as effectDemos72 from "./effect-demos-72"
import * as effectDemos73 from "./effect-demos-73"
import * as effectDemos74 from "./effect-demos-74"
import * as effectDemos75 from "./effect-demos-75"
import * as effectDemos76 from "./effect-demos-76"
import * as effectDemos77 from "./effect-demos-77"
import * as effectDemos78 from "./effect-demos-78"
import * as effectDemos79 from "./effect-demos-79"
import * as effectDemos80 from "./effect-demos-80"
import * as effectDemos81 from "./effect-demos-81"
import * as effectDemos82 from "./effect-demos-82"
import * as effectDemos83 from "./effect-demos-83"
import * as effectDemos84 from "./effect-demos-84"
import * as effectDemos85 from "./effect-demos-85"
import * as effectDemos86 from "./effect-demos-86"
import * as effectDemos87 from "./effect-demos-87"
import * as effectDemos88 from "./effect-demos-88"
import * as effectDemos89 from "./effect-demos-89"
import * as effectDemos90 from "./effect-demos-90"
import * as effectDemos91 from "./effect-demos-91"
import * as effectDemos92 from "./effect-demos-92"
import * as effectDemos93 from "./effect-demos-93"
import * as effectDemos94 from "./effect-demos-94"
import * as effectDemos96 from "./effect-demos-96"
import * as effectDemos95 from "./effect-demos-95"
import * as effectDemos97 from "./effect-demos-97"
import * as effectDemos98 from "./effect-demos-98"
import * as effectDemos99 from "./effect-demos-99"
import * as effectDemos100 from "./effect-demos-100"
import * as effectDemos101 from "./effect-demos-101"
import * as effectDemos103 from "./effect-demos-103"

import * as uiDemos6 from "./ui-demos-6"

const demoMap: Record<string, ComponentType> = {
  "aurora-background": effectDemos.AuroraBackgroundDemo,
  "cursor-follow": effectDemos21.CursorFollowDemo,
  "glass-card": effectDemos.GlassCardDemo,
  "text-rotate": effectDemos2.TextRotateDemo,
  "noise-gradient": effectDemos2.NoiseGradientDemo,
  "globe-sphere": effectDemos2.GlobeSphereDemo,
  "cursor-trail": effectDemos21.CursorTrailDemo,
  "perspective-card": effectDemos2.PerspectiveCardDemo,
  "floating-navbar": effectDemos2.FloatingNavbarDemo,
  "lamp-heading": effectDemos6.LampHeadingDemo,
  "tracing-beam": effectDemos6.TracingBeamDemo,
  "container-scroll-3d": effectDemos6.ContainerScroll3DDemo,
  "glowing-edge": effectDemos6.GlowingEdgeDemo,
  "scroll-image-sequence": effectDemos6.ScrollImageSequenceDemo,
  "pixel-transition": effectDemos6.PixelTransitionDemo,
  "evervault-card": effectDemos7.EvervaultCardDemo,
  "letter-glitch-wall": effectDemos7.LetterGlitchWallDemo,
  "target-cursor": effectDemos7.TargetCursorDemo,
  lightning: effectDemos7.LightningDemo,
  iridescence: effectDemos7.IridescenceDemo,
  silk: effectDemos7.SilkDemo,
  "hero-shader": effectDemos8.HeroShaderDemo,
  "hero-product-mockup": effectDemos8.HeroProductMockupDemo,
  "hero-kinetic-text": effectDemos8.HeroKineticTextDemo,
  "hero-ai-prompt": effectDemos8.HeroAiPromptDemo,
  "hero-parallax-wall": effectDemos8.HeroParallaxWallDemo,
  "footer-giant-wordmark": effectDemos8.FooterGiantWordmarkDemo,
  "apple-cards-carousel": effectDemos9.AppleCardsCarouselDemo,
  "agency-template": effectDemos9.AgencyTemplateDemo,
  "hero-inline-mascot": effectDemos10.HeroInlineMascotDemo,
  "hero-orbit-nodes": effectDemos10.HeroOrbitNodesDemo,
  "hero-swirl-avatars": effectDemos10.HeroSwirlAvatarsDemo,
  "footer-dot-matrix-wordmark": effectDemos10.FooterDotMatrixWordmarkDemo,
  "section-stats-blob": effectDemos10.SectionStatsBlobDemo,
  "cta-ribbon-swoosh": effectDemos10.CtaRibbonSwooshDemo,
  "view-transition-gallery": effectDemos11.ViewTransitionGalleryDemo,
  "scroll-timeline-reveal": effectDemos11.ScrollTimelineRevealDemo,
  "hero-scroll-zoom": effectDemos11.HeroScrollZoomDemo,
  "section-horizontal-scroll": effectDemos11.SectionHorizontalScrollDemo,
  "intro-preloader": effectDemos11.IntroPreloaderDemo,
  "keycap-3d": effectDemos11.Keycap3DDemo,
  "infinite-canvas-gallery": effectDemos11.InfiniteCanvasGalleryDemo,
  "liquid-glass-tabbar": effectDemos11.LiquidGlassTabbarDemo,
  "dither-gradient": effectDemos11.DitherGradientDemo,
  "pulse-heart": uiDemos6.PulseHeartDemo,
  "lattice-loader": uiDemos6.LatticeLoaderDemo,
  "text-pressure": effectDemos13.TextPressureDemo,
  "true-focus": effectDemos13.TrueFocusDemo,
  "split-flap-text": effectDemos13.SplitFlapTextDemo,
  "curved-loop": effectDemos13.CurvedLoopDemo,
  "fuzzy-text": effectDemos13.FuzzyTextDemo,
  "sticker-peel": effectDemos13.StickerPeelDemo,
  "glare-hover": effectDemos13.GlareHoverDemo,
  "card-swap": effectDemos13.CardSwapDemo,
  "flowing-menu": effectDemos13.FlowingMenuDemo,
  "dome-gallery": effectDemos13.DomeGalleryDemo,
  "light-rays": effectDemos13.LightRaysDemo,
  "hyperspeed": effectDemos13.HyperspeedDemo,
  "vortex-background": effectDemos14.VortexBackgroundDemo,
  "beams-collision": effectDemos14.BeamsCollisionDemo,
  "shuffle-grid-hero": effectDemos14.ShuffleGridHeroDemo,
  "ghost-trail-text": effectDemos15.GhostTrailTextDemo,
  "gravity-image-trail": effectDemos15.GravityImageTrailDemo,
  "sticky-grid-scroll": effectDemos15.StickyGridScrollDemo,
  "svg-mask-scroll-transition": effectDemos15.SvgMaskScrollTransitionDemo,
  "macbook-scroll": effectDemos15.MacbookScrollDemo,
  "text-generate": effectDemos15.TextGenerateDemo,
  "resource-search-hero": effectDemos15.ResourceSearchHeroDemo,
  "loom-threads-marquee": effectDemos16.LoomThreadsMarqueeDemo,
  "hologram-card": effectDemos16.HologramCardDemo,
  "scroll-3d-image-rotate": effectDemos16.Scroll3dImageRotateDemo,
  "thumbnail-flow-path": effectDemos16.ThumbnailFlowPathDemo,
  "sea-waves-background": effectDemos16.SeaWavesBackgroundDemo,
  "galaxy-spiral": effectDemos17.GalaxySpiralDemo,
  "proximity-scale-grid": effectDemos17.ProximityScaleGridDemo,
  "polaroid-scroll-stack": effectDemos17.PolaroidScrollStackDemo,
  "scroll-svg-graph": effectDemos17.ScrollSvgGraphDemo,
  "petal-dissolve-text": effectDemos17.PetalDissolveTextDemo,
  "data-tunnel": effectDemos17.DataTunnelDemo,
  "image-tube-scroll": effectDemos18.ImageTubeScrollDemo,
  "depth-fog-gallery": effectDemos18.DepthFogGalleryDemo,
  "fireworks-show": effectDemos18.FireworksShowDemo,
  "wobble-line-cursor": effectDemos18.WobbleLineCursorDemo,
  "telescope-zoom-scroll": effectDemos18.TelescopeZoomScrollDemo,
  "plan-compare-table": effectDemos18.PlanCompareTableDemo,
  "liquid-morph-slideshow": effectDemos19.LiquidMorphSlideshowDemo,
  "wavefield-neon": effectDemos19.WavefieldNeonDemo,
  "text-3d-scroll": effectDemos19.Text3dScrollDemo,
  "audio-spectrum": effectDemos19.AudioSpectrumDemo,
  "gantt-timeline": effectDemos19.GanttTimelineDemo,
  "lenticular-card": effectDemos22.LenticularCardDemo,
  "card-beam-scanner": effectDemos22.CardBeamScannerDemo,
  "repetition-image-hover": effectDemos22.RepetitionImageHoverDemo,
  "hyperspace-text": effectDemos22.HyperspaceTextDemo,
  "tiled-swirl-loader": effectDemos22.TiledSwirlLoaderDemo,
  "keyhole-scroll-reveal": effectDemos22.KeyholeScrollRevealDemo,
  "rubber-band-drag": effectDemos22.RubberBandDragDemo,
  "status-page": effectDemos22.StatusPageDemo,
  "integrations-directory": effectDemos22.IntegrationsDirectoryDemo,
  "folder-float": effectDemos37.FolderFloatDemo,
  "card-toss-stack": effectDemos48.CardTossStackDemo,
  "tag-jar": effectDemos49.TagJarDemo,
  "coin-jar": effectDemos49.CoinJarDemo,
  "ball-pit": effectDemos49.BallPitDemo,
  "lanyard-badge": effectDemos50.LanyardBadgeDemo,
  "spring-drawer": effectDemos50.SpringDrawerDemo,
  "folder-stack": effectDemos51.FolderStackDemo,
  "reaction-tray": effectDemos52.ReactionTrayDemo,
  "hover-lift-glow": effectDemos64.HoverLiftGlowDemo,
  "flip-reveal-card": effectDemos64.FlipRevealCardDemo,
  "hover-overlay-reveal": effectDemos64.HoverOverlayRevealDemo,
  "pointer-tilt-glare": effectDemos64.PointerTiltGlareDemo,
  "scroll-parallax-layers": effectDemos65.ScrollParallaxLayersDemo,
  "logo-marquee": effectDemos65.LogoMarqueeDemo,
  "entrance-presets": effectDemos65.EntrancePresetsDemo,
  "space-jump-hero": effectDemos66.SpaceJumpHeroDemo,
  "scroll-split-reveal": effectDemos66.ScrollSplitRevealDemo,
  "slice-shift-text": effectDemos66.SliceShiftTextDemo,
  "radial-hotspot-labels": effectDemos66.RadialHotspotLabelsDemo,
  "spotlight-focus-blur": effectDemos66.SpotlightFocusBlurDemo,
  "scratch-line-field": effectDemos67.ScratchLineFieldDemo,
  "scrub-fog-clear": effectDemos67.ScrubFogClearDemo,
  "iridescent-edge-card": effectDemos67.IridescentEdgeCardDemo,
  "sticky-stack-cards": effectDemos68.StickyStackCardsDemo,
  "glass-feature-trio": effectDemos68.GlassFeatureTrioDemo,
  "hex-zone-hotspots": effectDemos68.HexZoneHotspotsDemo,
  "orbital-action-ring": effectDemos68.OrbitalActionRingDemo,
  "bento-asymmetric-grid": effectDemos69.BentoAsymmetricGridDemo,
  "case-study-carousel": effectDemos69.CaseStudyCarouselDemo,
  "hold-fill-commit": effectDemos69.HoldFillCommitDemo,
  "drag-lock-escape": effectDemos69.DragLockEscapeDemo,
  "before-after-wipe": effectDemos69.BeforeAfterWipeDemo,
  "kinetic-scramble-text": effectDemos69.KineticScrambleTextDemo,
  "blob-zoom-lens": effectDemos70.BlobZoomLensDemo,
  "year-snap-rail": effectDemos70.YearSnapRailDemo,
  "ruler-tick-scrub": effectDemos70.RulerTickScrubDemo,
  "peek-fan-stack": effectDemos70.PeekFanStackDemo,
  "barrel-value-wheel": effectDemos70.BarrelValueWheelDemo,
  "ink-stroke-draw": effectDemos70.InkStrokeDrawDemo,
  "strip-step-expand": effectDemos71.StripStepExpandDemo,
  "tab-media-swap": effectDemos71.TabMediaSwapDemo,
  "seed-slot-drop": effectDemos71.SeedSlotDropDemo,
  "oscillation-arc-dial": effectDemos71.OscillationArcDialDemo,
  "puzzle-slide-fit": effectDemos71.PuzzleSlideFitDemo,
  "scatter-photo-drag": effectDemos71.ScatterPhotoDragDemo,
  "mosaic-tile-flip": effectDemos72.MosaicTileFlipDemo,
  "pixel-stream-morph": effectDemos72.PixelStreamMorphDemo,
  "slide-rail-confirm": effectDemos72.SlideRailConfirmDemo,
  "finish-swatch-morph": effectDemos72.FinishSwatchMorphDemo,
  "undo-countdown-ring": effectDemos72.UndoCountdownRingDemo,
  "amount-fit-type": effectDemos72.AmountFitTypeDemo,
  "solar-orbit-scrub": effectDemos73.SolarOrbitScrubDemo,
  "live-stage-capsule": effectDemos73.LiveStageCapsuleDemo,
  "strength-segment-fill": effectDemos73.StrengthSegmentFillDemo,
  "clay-digit-morph": effectDemos73.ClayDigitMorphDemo,
  "curve-focus-rail": effectDemos73.CurveFocusRailDemo,
  "title-year-list": effectDemos74.TitleYearListDemo,
  "logo-focus-dim": effectDemos74.LogoFocusDimDemo,
  "drag-token-gate": effectDemos74.DragTokenGateDemo,
  "frost-dot-reveal": effectDemos74.FrostDotRevealDemo,
  "blur-rep-count": effectDemos74.BlurRepCountDemo,
  "filmstrip-frame-pick": effectDemos75.FilmstripFramePickDemo,
  "knurl-scrub-dial": effectDemos75.KnurlScrubDialDemo,
  "arc-film-carousel": effectDemos75.ArcFilmCarouselDemo,
  "vinyl-clip-window": effectDemos75.VinylClipWindowDemo,
  "depth-blur-line": effectDemos75.DepthBlurLineDemo,
  "horizon-sun-scrub": effectDemos76.HorizonSunScrubDemo,
  "breath-expand-ring": effectDemos76.BreathExpandRingDemo,
  "presence-name-cursors": effectDemos76.PresenceNameCursorsDemo,
  "eyedrop-loupe-pick": effectDemos76.EyedropLoupePickDemo,
  "masonry-density-live": effectDemos76.MasonryDensityLiveDemo,
  "wind-streak-scrub": effectDemos77.WindStreakScrubDemo,
  "hex-trail-claim": effectDemos77.HexTrailClaimDemo,
  "fan-deck-pick": effectDemos77.FanDeckPickDemo,
  "gauge-sentiment-sweep": effectDemos77.GaugeSentimentSweepDemo,
  "phase-illum-scrub": effectDemos78.PhaseIllumScrubDemo,
  "sleep-arc-range": effectDemos78.SleepArcRangeDemo,
  "stage-lane-flow": effectDemos78.StageLaneFlowDemo,
  "stem-fader-mix": effectDemos78.StemFaderMixDemo,
  "balance-plane-puck": effectDemos78.BalancePlanePuckDemo,
  "tide-curve-scrub": effectDemos78.TideCurveScrubDemo,
  "route-path-scrub": effectDemos79.RoutePathScrubDemo,
  "skew-axis-warp": effectDemos79.SkewAxisWarpDemo,
  "wave-clip-window": effectDemos79.WaveClipWindowDemo,
  "charge-target-ring": effectDemos79.ChargeTargetRingDemo,
  "keystone-corner-drag": effectDemos79.KeystoneCornerDragDemo,
  "bearing-compass-turn": effectDemos79.BearingCompassTurnDemo,
  "pin-cluster-burst": effectDemos80.PinClusterBurstDemo,
  "cabin-seat-pick": effectDemos80.CabinSeatPickDemo,
  "floor-unit-glow": effectDemos80.FloorUnitGlowDemo,
  "curb-spot-walk": effectDemos80.CurbSpotWalkDemo,
  "orbit-frame-spin": effectDemos80.OrbitFrameSpinDemo,
  "speed-notch-rail": effectDemos80.SpeedNotchRailDemo,
  "digit-slot-gate": effectDemos81.DigitSlotGateDemo,
  "spine-node-march": effectDemos81.SpineNodeMarchDemo,
  "chip-fold-badge": effectDemos81.ChipFoldBadgeDemo,
  "mood-word-ring": effectDemos81.MoodWordRingDemo,
  "glyph-block-swap": effectDemos81.GlyphBlockSwapDemo,
  "particle-veil-caption": effectDemos81.ParticleVeilCaptionDemo,
  "trim-handle-span": effectDemos82.TrimHandleSpanDemo,
  "wave-pin-anchor": effectDemos82.WavePinAnchorDemo,
  "hotspot-pulse-map": effectDemos82.HotspotPulseMapDemo,
  "dot-scale-matrix": effectDemos82.DotScaleMatrixDemo,
  "interlock-streak-glow": effectDemos82.InterlockStreakGlowDemo,
  "chapter-dash-seek": effectDemos82.ChapterDashSeekDemo,
  "rail-pin-annotate": effectDemos83.RailPinAnnotateDemo,
  "pane-blend-compare": effectDemos83.PaneBlendCompareDemo,
  "layer-peel-sheet": effectDemos83.LayerPeelSheetDemo,
  "funnel-drop-stage": effectDemos83.FunnelDropStageDemo,
  "status-rail-hop": effectDemos83.StatusRailHopDemo,
  "node-link-pulse": effectDemos83.NodeLinkPulseDemo,
  "margin-note-pop": effectDemos84.MarginNotePopDemo,
  "verdict-lane-slide": effectDemos84.VerdictLaneSlideDemo,
  "cite-handle-mark": effectDemos84.CiteHandleMarkDemo,
  "hunk-delta-bar": effectDemos84.HunkDeltaBarDemo,
  "signoff-bead-path": effectDemos84.SignoffBeadPathDemo,
  "quiet-nudge-pill": effectDemos84.QuietNudgePillDemo,
  "press-squash-tile": effectDemos85.PressSquashTileDemo,
  "tether-yank-return": effectDemos85.TetherYankReturnDemo,
  "magnet-pocket-catch": effectDemos85.MagnetPocketCatchDemo,
  "shard-veil-clear": effectDemos85.ShardVeilClearDemo,
  "inertia-notch-coast": effectDemos85.InertiaNotchCoastDemo,
  "latch-thumb-spring": effectDemos85.LatchThumbSpringDemo,
  "stanza-rise-enter": effectDemos86.StanzaRiseEnterDemo,
  "folio-drift-plane": effectDemos86.FolioDriftPlaneDemo,
  "margin-ink-progress": effectDemos86.MarginInkProgressDemo,
  "verse-cascade-reveal": effectDemos86.VerseCascadeRevealDemo,
  "ledge-chapter-chip": effectDemos86.LedgeChapterChipDemo,
  "margin-bookmark-notch": effectDemos86.MarginBookmarkNotchDemo,
  "aisle-crossfade-route": effectDemos87.AisleCrossfadeRouteDemo,
  "apron-slide-sheet": effectDemos87.ApronSlideSheetDemo,
  "welcome-offer-stage": effectDemos87.WelcomeOfferStageDemo,
  "haze-ambient-veil": effectDemos87.HazeAmbientVeilDemo,
  "sill-gleam-pass": effectDemos87.SillGleamPassDemo,
  "scrim-clean-dismiss": effectDemos87.ScrimCleanDismissDemo,
  "nib-crumb-fade": effectDemos88.NibCrumbFadeDemo,
  "press-snap-beacon": effectDemos88.PressSnapBeaconDemo,
  "nest-soft-halo": effectDemos88.NestSoftHaloDemo,
  "echo-focus-twin": effectDemos88.EchoFocusTwinDemo,
  "scrub-ghost-whisk": effectDemos88.ScrubGhostWhiskDemo,
  "brim-flick-ink": effectDemos88.BrimFlickInkDemo,
  "tick-pip-confirm": effectDemos89.TickPipConfirmDemo,
  "chime-check-bloom": effectDemos89.ChimeCheckBloomDemo,
  "buzz-rim-flash": effectDemos89.BuzzRimFlashDemo,
  "latch-gate-click": effectDemos89.LatchGateClickDemo,
  "whoosh-dart-send": effectDemos89.WhooshDartSendDemo,
  "mute-cone-morph": effectDemos89.MuteConeMorphDemo,
  "caret-welcome-ring": effectDemos90.CaretWelcomeRingDemo,
  "float-label-settle": effectDemos90.FloatLabelSettleDemo,
  "inline-alert-rail": effectDemos90.InlineAlertRailDemo,
  "otp-cell-cascade": effectDemos90.OtpCellCascadeDemo,
  "meter-rule-ticks": effectDemos90.MeterRuleTicksDemo,
  "submit-check-flare": effectDemos90.SubmitCheckFlareDemo,
  "grip-lift-rise": effectDemos91.GripLiftRiseDemo,
  "slot-gap-shim": effectDemos91.SlotGapShimDemo,
  "lane-insert-beam": effectDemos91.LaneInsertBeamDemo,
  "rim-reject-wobble": effectDemos91.RimRejectWobbleDemo,
  "snap-home-cancel": effectDemos91.SnapHomeCancelDemo,
  "dock-settle-pop": effectDemos91.DockSettlePopDemo,
  "theme-reveal-toggle": effectDemos95.ThemeRevealToggleDemo,
  "curtain-route-transition": effectDemos95.CurtainRouteTransitionDemo,
  "morph-mega-menu": effectDemos95.MorphMegaMenuDemo,
  "glass-refract-hero": effectDemos94.GlassRefractHeroDemo,
  "fluted-glass-pane": effectDemos93.FlutedGlassPaneDemo,
  "liquid-metal-mark": effectDemos93.LiquidMetalMarkDemo,
  "ripple-refract-surface": effectDemos92.RippleRefractSurfaceDemo,
  "reaction-diffusion-field": effectDemos92.ReactionDiffusionFieldDemo,
  "depth-parallax-photo": effectDemos93.DepthParallaxPhotoDemo,
  "velocity-bend-gallery": effectDemos93.VelocityBendGalleryDemo,
  "voice-orb": effectDemos94.VoiceOrbDemo,
  "knob-exploded-view": effectDemos96.KnobExplodedViewDemo,
  "word-clock-caption": effectDemos96.WordClockCaptionDemo,
  "snapshot-rank-bars": effectDemos96.SnapshotRankBarsDemo,
  "slit-scan-print": effectDemos96.SlitScanPrintDemo,
  "pinned-cloth-print": effectDemos96.PinnedClothPrintDemo,
  "easing-track-compare": effectDemos97.EasingTrackCompareDemo,
  "moire-screen-print": effectDemos97.MoireScreenPrintDemo,
  "package-net-fold": effectDemos98.PackageNetFoldDemo,
  "occlusion-light-stage": effectDemos98.OcclusionLightStageDemo,
  "contour-level-sweep": effectDemos98.ContourLevelSweepDemo,
  "dolly-zoom-stage": effectDemos99.DollyZoomStageDemo,
  "euclidean-rhythm-rings": effectDemos99.EuclideanRhythmRingsDemo,
  "onion-skin-scrub": effectDemos99.OnionSkinScrubDemo,
  "stereo-phase-scope": effectDemos100.StereoPhaseScopeDemo,
  "projection-distortion-morph": effectDemos100.ProjectionDistortionMorphDemo,
  "cycloid-trace-stage": effectDemos100.CycloidTraceStageDemo,
  "responsive-crop-preview": effectDemos101.ResponsiveCropPreviewDemo,
  "progress-track-handoff": effectDemos101.ProgressTrackHandoffDemo,
  "two-ink-registration": effectDemos101.TwoInkRegistrationDemo,
  "magnetic-button": effectDemos103.MagneticButtonDemo,
  "ripple-button": effectDemos103.RippleButtonDemo,
  "shimmer-button": effectDemos103.ShimmerButtonDemo,
  "ascii-halftone-filter": effectDemos93.AsciiHalftoneFilterDemo,
}

export const demoNames: readonly string[] = Object.keys(demoMap)

export function getDemo(name: string): ComponentType | undefined {
  return demoMap[name]
}
