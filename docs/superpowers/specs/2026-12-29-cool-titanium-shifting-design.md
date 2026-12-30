# The Curious Builder — Cool Titanium Architectural Monochrome & Shifting Motion Design Spec

**Date:** 2026-12-29  
**Owner:** Nathaniel Christian Susanto  
**Project:** `d:\Project\Porto` (Next.js 16 static export, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis)  
**Status:** Ready for user review & approval before implementation

---

## 1. Intent & Why

The previous iteration (*Full Immersive SOTD × 7 Bridges*) fixed technical stability but still failed four core aesthetic and experiential goals visible in live review:

1. **Broken / "Patah" Section Seams:** Placing a static multi-stop CSS gradient div (`About` `#eef0ec` → `CuriosityInterlude` muddy gray-green → `Vecta` `#091c1a`) and `rounded-t-[28px]` sheet overlaps created visible horizontal glue-lines rather than a natural, continuous space.
2. **Plastic Card Feel & Sliced Stacking:** White rounded SaaS-style cards on light silver (`STAGE 01–05` with green top strips) looked generic and sliced outgoing headings (e.g. *"Build"* cut in half behind *"Grow"*).
3. **Missing Patawi Dwell Buffer:** The horizontal exhibition slid from `0 → 100%` with zero hold at the end, immediately unpinning and scrolling away the instant Patawi arrived.
4. **Under-Choreographed Enter / Exit & Shifting:** Standard `once: true` `y: 20px` fades felt static and flat—sections neither entered with distinct eased choreography nor gracefully receded/shifted out as the user moved to the next chapter.

**Goal:** Rebuild the visual surface and scroll-motion engine into a **Cool Titanium Grey Architectural Monochrome** portfolio powered by a **Unified Living Canvas**, **3-plane Z-depth**, **smooth eased Enter → Reading → Exit choreography**, **lateral/depth shifting parts**, a **Pinned About `01–05` Depth-Shift Stage**, and a **3-Phase Buffered Vecta ↔ Patawi Exhibition**.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Cool Titanium Monochrome Identity:** Pure Black (`#08090a`), layered Matte Graphite (`#111316`–`#262b33`), Cool Titanium Silver (`#c8cdd4`), and Chalk White (`#f5f5f3`) harmonizing with the brutalist concrete Hero plate and monochrome Patawi coffee packaging.
- **Zero Seam Lines:** One persistent `fixed` **Living Canvas** smoothly interpolates ambient background tone and 2 drifting radial light pools across the entire scroll journey.
- **Unmistakable Enter & Exit Lifecycle:** Every major section band enters smoothly with eased curves (`expo.out` / `power3.out`), stays **100% crisp (`opacity: 1`)** in the center reading zone, and gracefully recedes into depth (`power2.inOut`) as it leaves the top of the viewport—reversing cleanly on upward scroll.
- **Modern Shifting Parts:** Counter-shifting split columns, depth-swapping philosophy plates, horizontal multi-plane parallax in Selected Works, sliding interactive indicators, and staggered 3-speed parallax columns in Beyond Code.
- **Generous Vecta & Patawi Buffers:** Patawi holds pinned for ~34% of the horizontal track (~85–100vh of scroll dwell) with subtle depth-of-field gallery drift before releasing smoothly.

### Non-Goals
- No WebGL / Three.js heavy canvas bundles (pure GPU-composited CSS + GSAP ScrollTrigger keeps bundle lean and 60fps).
- No invented content, screenshots, fake metrics, or out-of-scope widgets (all copy stays strictly factual per `PRD.md` and `PRODUCT.md`).

### Anti-Goals (Failure Conditions)
- No light-mode white rounded SaaS cards, muddy static gradient dividers, or `28px` rounded bottom-sheet section wrappers.
- No sliced/overlapping unreadable card text.
- No elements permanently stuck dimmed (`opacity < 1`) while inside the viewport reading sweet-spot or after scrolling back up.
- No desktop `prefers-reduced-motion` trap hiding pinned slides (`About 01–05` and `Patawi` must remain 100% readable in a clean vertical layout under reduced motion and on mobile).

---

## 3. Global Constraints

- **Framework & Build:** Next.js 16 (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`), React 19, TypeScript strict (`npx.cmd tsc --noEmit` + `npm.cmd run build` must pass with 0 errors).
- **Accessibility & Contrast (WCAG AA+):**
  - Body/muted ink `#969da6` / `#8f969f` on `#08090a` and `#111316` >= `6.0:1`.
  - Cool Titanium accent `#c8cdd4` on `#08090a` >= `12.5:1`; Chalk White `#f5f5f3` >= `18:1`.
  - Primary CTA dark ink `#08090a` on Chalk White `#f5f5f3` >= `18:1`.
  - All interactive controls >= `44×44px` touch target on mobile; visible `2px` focus rings (`#c8cdd4`).
- **Performance:** Only GPU-composited properties (`transform`, `opacity`, CSS custom properties for ambient glow) animated on scroll; `0` horizontal overflow on `1440×900` and `390×844`; `0` console errors.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables all GSAP scrub/pin/exit transforms, swaps pinned stages to full-parity vertical fallbacks, and keeps all content immediately visible at `opacity: 1`.

---

## 4. Approaches Considered

| Approach | Description | Trade-off | Verdict |
|---|---|---|---|
| **Opsi 1 — Free-Flow Living Canvas** | Global morphing canvas + free-flow enter/exit everywhere; only Works pinned. | Fastest scroll, but `About 01–05` lacks a signature shifting centerpiece. | Not selected |
| **Opsi 2 — Full Pinned Chapter Cinema** | Pin almost every major section (Hero, About, Works, Expertise, Beyond Code) into full-screen swaps. | Maximum film-like drama, but excessively long scroll and fatiguing on text-heavy sections (`Expertise`, `Experience`). | Not selected |
| **Opsi 3 — Unified Living Canvas + 2 Anchored Pinned Stages + Multi-Plane Shifting** | Global living monochrome canvas + smooth Enter/Reading/Exit & lateral shifting on regular sections + 2 signature pinned stages (`About 01–05` Depth-Shift Stage & `Works` 3-Phase Buffered Exhibition). | Balanced pacing: signature cinematic pauses where story & work matter most, fluid shifting everywhere else. | **Selected** |

---

## 5. Cool Titanium Grey Material & Token System

### 5.1 Tonal Scale (`src/app/globals.css`)
| Token | Hex / Value | Role |
|---|---|---|
| `--mono-void` | `#060708` | Deepest recessed well / final nocturnal act |
| `--mono-obsidian` | `#08090a` | Primary base canvas |
| `--mono-charcoal` | `#111316` | Architectural surface / card base |
| `--mono-graphite` | `#171a1f` | Elevated panel / active interactive block |
| `--mono-titanium-dark` | `#23272f` | Raised hover / recessed border frame |
| `--mono-steel` | `#9299a3` | Secondary/body ink (`>= 6.2:1` on charcoal) |
| `--mono-silver` | `#c8cdd4` | Cool Titanium Grey signature accent (italic serif, rules, active markers) |
| `--mono-chalk` | `#f5f5f3` | Primary headline ink & primary CTA surface |
| `--border-hairline` | `rgba(200, 205, 212, 0.11)` | Architectural card & divider stroke |
| `--border-hairline-strong` | `rgba(200, 205, 212, 0.26)` | Active/focused hairline stroke |
| `--bevel-titanium` | `inset 0 1px 0 rgba(245, 245, 243, 0.15), 0 24px 60px -28px rgba(0, 0, 0, 0.85)` | Top specular metallic edge + deep ambient cast shadow |
| `--radius-panel` | `10px` | Sharp precision panel radius (replaces chunky `14px`/`28px`) |
| `--radius-control` | `8px` | Crisp interactive button/pill radius |

### 5.2 Architectural Depth & 3 Z-Planes
- **Plane 0 — Living Canvas (`src/components/ui/LivingCanvas.tsx`, `fixed inset-0 z-0 pointer-events-none`):**
  - Continuously interpolates base wash across scroll chapters (`#08090a` Hero → `#0c0e11` About → `#090d11` Vecta Cold Steel-Black → `#101011` Patawi Gallery Charcoal → `#0c0e11` Expertise → `#090a0c` Experience → `#07080a` Beyond Code → `#060708` Contact).
  - Drives **2 drifting radial light pools** (subtle titanium spotlight `rgba(200, 205, 212, 0.08)` & secondary cool steel glow `rgba(128, 146, 168, 0.06)`) whose positions glide smoothly with scroll progress—eliminating flat dead blacks.
  - Ultra-subtle architectural film grain (`opacity: 0.032`) + faint vertical structural margin rails (`max-w-[1440px]`, `rgba(200, 205, 212, 0.045)`).
- **Plane 1 — Midground Framing (`z-10`, `1.0×` speed):** Matte charcoal/graphite architectural panels (`.panel-titanium`) with `1px` specular bevel, recessed inset metadata strips, and mouse-tracked titanium `SpotlightCard` radial sheen.
- **Plane 2 — Foreground Motion & Watermarks (`0.35×` background watermarks, `1.10×` foreground accent plates):** Subtle opposing parallax between giant `ambient-word` typography (`rgba(200, 205, 212, 0.032)`) and crisp foreground content.

---

## 6. Motion & Shifting Choreography Blueprint

### 6.1 The 3-Zone Enter → Reading → Exit Engine (`src/components/ui/MotionProvider.tsx`)
To give every section unmistakable **"muncul" & "hilang"** with smooth easing curves while keeping the reading area 100% crisp and completely free of tween collisions on any screen height:

- Each cohesive visual band (`[data-shift-band]`) runs **one unified scrubbed 3-segment GSAP timeline** (`trigger: band`, `start: "top 96%"`, `end: "bottom 4%"`, `scrub: 0.75`):
  1. **Segment 1 — Enter (`0.00 → 0.26`, `ease: "power3.out"`):** Band glides smoothly from recessed depth (`opacity: 0, y: +40px, scale: 0.972`) into exact resting alignment (`opacity: 1, y: 0, scale: 1`), while optional `[data-shift-left]` / `[data-shift-right]` children converge laterally (`x: ±24px → 0`).
  2. **Segment 2 — Reading Sweet-Spot (`0.26 → 0.74`, pure hold):** Zero motion; band rests locked at **`opacity: 1, x: 0, y: 0, scale: 1`** across the entire center reading viewport.
  3. **Segment 3 — Exit (`0.74 → 1.00`, `ease: "power2.inOut"`, omitted when `data-no-exit="true"`):** As the band approaches the top edge, it smoothly recedes into depth (`opacity: 0.14, y: -30px, scale: 0.972`). Because it is a single continuous scrubbed timeline, **scrolling back up instantaneously reverses every frame smoothly back to `100%` crisp** with zero overlapping tweens.
- **Scoped to Sub-Bands (`[data-shift-band]`):** Applied to cohesive visual bands (heading block, card grid, individual timeline rows) rather than giant tall `<section>` wrappers so no tall section ever fades out while its bottom half is being read.

### 6.2 Section-by-Section Choreography

| # | Section | Enter Choreography | Active / Shifting Behavior | Exit Choreography |
|---|---|---|---|---|
| **01** | **Hero (`#top`)** | Synchronous `useLayoutEffect` darkroom opening (`~1.55s`): titanium-edged shutter veil lifts off concrete plate (`expo.out`), masked headline rises (`yPercent: 110 → 0`), hairline draws left→right, info & CTAs stagger in. Zero FOUC-vanish. | 3D pointer tilt (`±4.5°`) + raking silver sheen on Hero concrete monolith; magnetic primary CTA; bottom philosophy rail (`01 Curious → 05 Grow`). | Scrubbed counter-shift: copy column drifts subtly up & fades (`y: -36, opacity: 0.18`), while concrete plate recedes (`scale: 0.92, yPercent: 10`). |
| **02A** | **About Essay (`#about`)** | Counter-shift split: left heading + metadata card glides from `x: -24`, right essay paragraphs glide from `x: +24`, converging cleanly. | Clean hairline specs table + SpotlightCard titanium hover sheen. | Essay band softly scales/recedes (`0.972`, `opacity: 0.14`) as the pinned philosophy stage locks in. |
| **02B** | **About Philosophy `01–05` (Pinned Depth-Shift Stage)** | Desktop (`>=1024px`, `motion-safe`): `h-[340vh]` outer track with `sticky top-0 h-[100svh]` stage. | **No sliced stacked cards!** Left column holds fixed title + clickable `01–05` vertical progress rail (auto-highlights active step, clicks smooth-scroll via Lenis). Right column displays **1 focused architectural plate** at a time: each stage gets a clean dwell band, then transitions via **Cross-Depth Shift** (outgoing stage shifts `y: -38, scale: 0.94, opacity: 0` while incoming stage glides in from `y: +44, scale: 0.96, opacity: 0 → 1` with `power2.inOut`). Mobile / `reduced-motion`: clean vertical architectural cards. | Stage smoothly releases into the seamless kinetic interlude. |
| **—** | **Curiosity Interlude** | Transparent over Living Canvas (ZERO solid box / ZERO gradient seam!). | Two opposing typographic rails (`Chalk White` + `Cool Titanium` italic serif) scrub horizontally with velocity-reactive `skewX`. | Glides organically straight into Vecta's Cold Steel-Black room. |
| **03** | **Selected Works (`#works`) — 3-Phase Buffered Exhibition** | Desktop (`>=1024px`, `motion-safe`): `h-[340vh]` outer track (`+110vh` vs prior `230vh`!) with `sticky top-0 h-[100svh]`. Top switcher (`01 Vecta` — progress bar — `02 Patawi`) + Lenis jump buttons. | **3 Explicit Phases:**<br>• **`0.00–0.18` Vecta Hold/Enter:** Vecta settles at `xPercent: 0`; internal text & architecture diagram do a subtle depth lock-in.<br>• **`0.18–0.66` Horizontal Shift:** Track glides `xPercent: 0 → -50` (`power1.inOut`) with opposing parallax on background watermarks (`VECTA`/`PATAWI`), while Living Canvas shifts `#090d11 → #101011` and navbar chapter updates `03 Vecta → 03 Patawi`.<br>• **`0.66–1.00` Patawi Dwell Buffer (~100vh!):** Track stays **100% locked at `xPercent: -50`** while Patawi's 3 coffee plates perform a calm staggered depth-drift (`y: ±10px`) and spotlight sweep—giving visitors plenty of scroll breathing room to read & inspect Patawi before unpinning! `jumpToProject("vecta")` targets `0.09`, `jumpToProject("patawi")` targets `0.80`. Mobile / `reduced-motion`: full-parity vertical fallback on transparent Living Canvas. | After `1.00`, Patawi smoothly releases upward as Expertise enters from depth. |
| **04** | **Expertise (`#expertise`)** | Heading & filter tray counter-shift in (`x: ±20`); Tier 1 & Tier 2/3 recessed titanium panels enter per-band with `1px` animated hairlines drawing across (`scaleX: 0 → 1`). | Clickable project filter (`All Evidence` / `Vecta` / `Patawi BrewSpace`) slides a GPU titanium indicator pill and shifts matching skills slightly forward (`translateX(5px)`, Chalk White highlight) while non-matching smoothly recede (`opacity: 0.26`). | Band-by-band soft depth exit. |
| **05** | **Experience (`#experience`)** | Vertical Cool Titanium spine grows with scroll (`scaleY: 0 → 1`); milestone dots ignite bright Chalk White + subtle titanium halo. | Each chronological row enters with lateral counter-shift (period/role from left, description from right) and rests crisp in reading zone. | Top rows softly recede as user enters Beyond Code. |
| **06** | **Beyond Code (`#exploration`)** | Heading mask-reveal + 3 editorial titanium columns enter cleanly. | **3-Speed Staggered Depth Parallax:** Desktop scrub offsets columns slightly (`col 0: +18→-18px`, `col 1: 0`, `col 2: -18→+18px`) creating tangible physical Z-layering; hover elevates border to `--border-hairline-strong` + spotlight glow. | Columns softly recede into Certifications. |
| **07** | **Certifications & Contact (`#certifications`, `#contact`)** | Band-level quiet depth rise (`y: 36 → 0, scale: 0.975 → 1, opacity: 0 → 1`, `power3.out`). | Cool Titanium `CircularStamp` rotates smoothly in viewport; `SpotlightCard` aside; magnetic Chalk White email CTA + `CopyEmailButton` toast. | Clean stable ending at footer (no premature fade-out at page bottom!). |

---

## 7. Supporting Chrome & Case Study Pages

- **Navigation (`src/components/layout/Navigation.tsx`):** Unified smoked-glass architectural monochrome bar (`bg-[#0c0e11]/84 backdrop-blur-xl border border-[rgba(200,205,212,0.14)] bevel-titanium rounded-[12px]`) across all sections and routes—no jarring dark↔white bar flips. Active nav pill uses crisp Chalk White `#f5f5f3` with `#08090a` ink; bottom `2px` scroll progress bar in Cool Titanium `#c8cdd4`; dynamic chapter badge (`01 Opening` … `03 Vecta` / `03 Patawi` … `08 Contact`).
- **BrandMark (`src/components/ui/BrandMark.tsx`) & Favicon (`src/app/icon.svg`):** Unified Cool Titanium monochrome monogram (`#111316` frame, `#f5f5f3` `N` glyph, `#c8cdd4` titanium square).
- **CursorRing (`src/components/ui/CursorRing.tsx`):** Cool Titanium ring (`border-[#c8cdd4]`), `#08090a/90` backdrop-blur fill on labelled interactive targets (`STUDY`, `EXPLORE`, `INSPECT`, `VIEW`, `OPEN`, `EMAIL`), Chalk White monospace label.
- **Vecta & Patawi Interactive Showcases:**
  - `VectaArchitectureDiagram.tsx`: Matte charcoal `#111316` container with `#181c22` active module, glowing Chalk/Titanium dot (`#f5f5f3` + `rgba(200,205,212,0.55)` halo), `1px` hairline dividers.
  - `PatawiGalleryStage.tsx`: Monochrome gallery pedestals (`#141619`) with `object-cover object-top` uncropped bags, active plate in sharp focus (`opacity: 1, scale: 1`, `#c8cdd4` hairline + bevel), neighboring bags recessed (`opacity: 0.52, scale: 0.96`).
- **Case Studies (`/projects/vecta/` & `/projects/patawi-brewspace/`):** Full Cool Titanium Architectural Monochrome (`#08090a` opening header → seamless `#0b0d10` body with `#111316` recessed cards, `CaseStudyNav` updated for dark monochrome contrast, high-contrast status pills, zero abrupt white sheet jumps).

---

## 8. Builder Discretion

The implementer may fine-tune exact pixel offsets (`±6px`), scrub smoothing (`0.7–1.0`), and radial spotlight opacity (`0.05–0.11`) during live browser verification so 60fps fluidity, contrast compliance, and visual balance feel optimal on both `1440×900` and `390×844`.
