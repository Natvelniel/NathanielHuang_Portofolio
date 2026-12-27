# DESIGN.md — The Curious Builder

> Built visual system record for **The Curious Builder** (`d:\Project\Porto`), Option 1: **Screening Room & Silver Monograph** (Full Cinematic Monograph + Liquid Smooth Scroll edition).

## Polarity & Atmosphere Rhythm

- **Hero Screening Room (`.hero-atmosphere`)** — Basalt `#101312` with soft radial verdigris/silver ambient light and a 4-beat `gsap.timeline` opening (veil lift, headline mask rise + serif tracking bloom, rule/identity/CTAs, chrome + ticks); Hero recedes gently on scroll (`scale: 0.91`, `yPercent: 12`, `opacity: 0.35`) as the elevated silver `About` sheet slides over it (`.sheet-elevated`).
- **Cool Silver Rag Paper (`#eef0ec`)** — About & Exploration (word-by-word illumination essay + desktop sticky `280vh` horizontal `01 Curious → 05 Grow` story with paper monolith active cards, vertical fallback `< 1024px`), Expertise (interactive project cross-highlight), Certifications, Case Study deep-dives.
- **Opposing Two-Row Interlude (`CuriosityInterlude`)** — Basalt band with counter-moving velocity-skewed typographic rails continuously scrubbed on scroll.
- **Selected Works Horizontal Exhibition** — Desktop sticky `240vh` horizontal track (`w-[200vw]`, `xPercent: -50`) with bold continuous scrubbed background shift from deep botanical slate-teal **`#091c1a` (`Vecta`)** to roasted espresso **`#2c1810` (`Patawi BrewSpace`, `#f3cba5` crema accent)**, per-slide ambient typography, `object-cover object-top` packaging showcase, and clean stacked fallback `< 1024px`.
- **Stone Silver (`#e1e5df`)** — Experience & Leadership timeline with scrubbed spine, active milestone dots, and sweeping hover rows.
- **Beyond Code & Contact** — Basalt `#101312` with ambient drifting typography, aperture entry, WAI-ARIA tabs, and magnetic closing CTA.

## Typography

- **Display & Body:** `Schibsted Grotesk` (`400`–`800`).
- **Literary Soul Accent (`.serif-soul`):** `Instrument Serif` (`400`, italic) — reserved sparingly for poetic keywords and reflective questions.
- **Technical Metadata Only:** `JetBrains Mono` (`400`, `500`) — indices, release tags (`v0.5.2`), certificate IDs (`GGLM26090251`), source paths.

## Motion & Interaction Engine

- **Unified Geometry Tokens:** `--radius-frame: 14px` for monograph panels, reading stages, media plates, and floating navbar; `--radius-control: 9px` for primary CTAs, filters, tabs, and verification controls; pills reserved strictly for small chips/theme tags.
- **Section Depth & Seam Layering:** Elevated silver sheets (`.sheet-elevated`, `.sheet-seam-light`), tonal inset separator (`.sheet-seam-tonal` separating `Expertise` from `Experience`), dark ambient lighting (`.dark-atmosphere-left` / `.dark-atmosphere-right` + `.sheet-seam-dark`), and `.interlude-bridge` transitioning basalt `#101312` smoothly toward `#091c1a`.
- **Brand Mark:** Bespoke geometric `N` + keystone spark (`BrandMark.tsx`, matched 1:1 with `src/app/icon.svg`).
- **Smooth Scroll:** `lenis` (`lerp: 0.052`, `smoothWheel: true`, `syncTouch: false`) synchronized to `gsap.ticker` + `ScrollTrigger.update` in `SmoothScrollProvider`, exposing `scrollToY()` so horizontal stage/project jump buttons move cleanly with Lenis in both directions. Disabled under `prefers-reduced-motion: reduce`.
- **Adaptive Floating Navigation:** Deterministic `getBoundingClientRect()` scroll-spy + theme-matched frosted bar (`light` `#f6f7f3`, `teal` `#0a211e` Vecta, `espresso` `#2c1810` Patawi, `dark` `#101312`), sliding active indicator pill, live chapter badge, fused reading progress rail, and full-height numbered mobile drawer.
- **3-Speed Depth:** Ambient drifting words (`Layer 0`), opposing `[data-column-drift]` columns + Patawi counter-parallax + Hero pointer tilt/sheen (`Layer 1`), crisp interactive foreground (`Layer 2`).
- **Text & Data Choreography:** Split-line masked headings (`[data-split-line]`), word-by-word scrubbed reading illumination (`[data-read-illuminate]`), verified `CountUpNumber` metrics (`23`, `917`, `238`, `6`, `14`, `3`, `26`).
- **Tactile Hover Craft:** Magnetic buttons (`[data-magnetic]`, fine-pointer desktop only), dual-text `RollingText` links, `Expertise` filter + hover cross-highlighting (`Vecta` / `Patawi BrewSpace`), sweeping `Experience` row highlight, `ChapterRail` minimal ticks with hover/focus-only tooltips.
- **Route Transitions:** Dual-layer verdigris + basalt curtain wipe (`RouteTransitionProvider`) integrated with `lenis.scrollTo(0, { immediate: true })`.

## Asset Provenance

All shipping rasters in `public/images/` carry embedded provenance metadata (`impeccable embed-prompt --scan`: 5/5 clean).
