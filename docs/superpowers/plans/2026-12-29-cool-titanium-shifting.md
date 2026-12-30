# Cool Titanium Architectural Monochrome & Shifting Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform *The Curious Builder* portfolio into a unified Cool Titanium Grey architectural monochrome system with a scroll-interpolated Living Canvas, 3-zone smooth Enter/Reading/Exit shifting choreography, a pinned `About 01–05` depth-shift stage, and a 3-phase buffered `Vecta ↔ Patawi` horizontal exhibition.

**Architecture:** A single fixed `LivingCanvas` component owns the continuous monochrome room tone, ambient drifting radial spotlights, subtle film grain, and outer structural margin rails behind transparent sections—eliminating every seam line. `HomeMotionScope` drives GPU-composited 3-zone Enter/Reading/Exit timelines per `[data-shift-band]` alongside two desktop pinned stages (`AboutSection` `340vh` depth-shift plates and `SelectedWorksSection` `340vh` 3-phase Vecta-hold / horizontal-shift / Patawi-dwell exhibition), both paired with full-parity vertical fallbacks for mobile and `prefers-reduced-motion`.

**Tech Stack:** Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS v4, GSAP 3 + ScrollTrigger, Lenis, Lucide React.

**Spec:** `docs/superpowers/specs/2026-12-29-cool-titanium-shifting-design.md`

## Global Constraints

- Static export build (`npx.cmd tsc --noEmit` and `npm.cmd run build`) must succeed with `0` errors across all 5 routes (`/`, `/projects/vecta/`, `/projects/patawi-brewspace/`, `/icon.svg`, `/404.html`).
- Palette strictly locked to Cool Titanium Architectural Monochrome: `--mono-void: #060708`, `--mono-obsidian: #08090a`, `--mono-charcoal: #111316`, `--mono-graphite: #171a1f`, `--mono-titanium-dark: #23272f`, `--mono-steel: #9299a3`, `--mono-silver: #c8cdd4`, `--mono-chalk: #f5f5f3`.
- Minimum WCAG AA contrast: body/muted text >= `4.5:1` (`#9299a3` on `#111316` is `6.2:1`), large display text >= `3.0:1`, dark CTA text `#08090a` on `#f5f5f3`.
- All factual copy, metrics, repositories, and real imagery stay verbatim from `src/content/*` and `public/images/*`—zero fabricated screenshots, claims, or placeholder labels.
- Mobile (`390×844`) and `prefers-reduced-motion: reduce` must have `0` horizontal overflow, `>= 44×44px` tap targets, and `100%` readable content (including all 5 About stages and both Vecta & Patawi).
- Only GPU-composited properties (`transform`, `opacity`) animated on scroll; no permanent dimmed state in the reading zone or on scroll-up.

## Review Focus

- **Scroll-up & fast-fling recovery:** Rapidly scrolling to the bottom and flinging back to Hero must leave every `[data-shift-band]` at `opacity: 1` when centered in the viewport, never trapped at the `0.14` exit value. Verified in Task 7 browser QA.
- **Last-section bottom visibility:** `#certifications` and `#contact` near the bottom of the document must never trigger a premature exit fade when the user reaches max scroll (`scrollY === maxScroll`). Pinned in Task 5 (`data-no-exit` guard) and verified in Task 7.
- **Patawi dwell buffer & anchor jump precision:** Scrolling through `#works` must keep Patawi parked (`xPercent === -50`) across the final `34%` (`0.66–1.00`) of the track, and clicking `01 Vecta` / `02 Patawi` or `#works` in Navigation must land cleanly inside the settled window without navbar overlap. Pinned in Task 3 and verified in Task 7.
- **About `01–05` stage switching & reduced-motion parity:** Desktop scroll and clicking rail buttons `01`–`05` must show exactly one crisp, unclipped stage at a time with zero sliced headings; under `prefers-reduced-motion: reduce` and `<1024px`, all 5 stages render stacked vertically at full opacity. Pinned in Task 3 and verified in Task 7.
- **Case study dark-monochrome readability & anchor navigation:** `/projects/vecta/` and `/projects/patawi-brewspace/` must have consistent dark-titanium styling (no white background jump), working `CaseStudyNav` active states, and uncropped `object-top` Patawi bag imagery. Pinned in Task 6 and verified in Task 7.

---

### Task 1: Cool Titanium Monochrome Token System, Living Canvas & Shared Chrome

**Files:**
- Modify: `src/app/globals.css`
- Create: `src/components/ui/LivingCanvas.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/icon.svg`
- Modify: `src/components/ui/BrandMark.tsx`
- Modify: `src/components/ui/SpotlightCard.tsx`
- Modify: `src/components/ui/CursorRing.tsx`
- Modify: `src/components/ui/CircularStamp.tsx`
- Modify: `src/components/ui/CopyEmailButton.tsx`
- Modify: `src/components/ui/RouteTransitionProvider.tsx`
- Modify: `src/components/layout/Navigation.tsx`
- Modify: `src/components/layout/Footer.tsx`

**Interfaces:**
- Produces `LivingCanvas(): JSX.Element` in `src/components/ui/LivingCanvas.tsx` — fixed `z-0` ambient backdrop exposing continuous scroll-linked monochrome room wash + 2 drifting radial titanium spotlights + architectural micro-grain + subtle `1440px` margin rails.
- Produces CSS utility classes in `src/app/globals.css`: `.panel-titanium`, `.panel-recessed`, `.bevel-titanium`, `.spotlight-titanium`, `.hairline-rule` and CSS variables `--mono-void`, `--mono-obsidian`, `--mono-charcoal`, `--mono-graphite`, `--mono-titanium-dark`, `--mono-steel`, `--mono-silver`, `--mono-chalk`, `--radius-panel`, `--radius-control`.
- Produces `SpotlightCard({ children, tone?: "titanium" | "elevated", className?, as?, cursorLabel? })` in `src/components/ui/SpotlightCard.tsx`.
- Produces `BrandMark({ size?: number, className?: string })` in `src/components/ui/BrandMark.tsx`.

- [ ] **Step 1: Replace legacy basalt/silver/teal/espresso CSS tokens and bridge classes in `src/app/globals.css`**

Define the Cool Titanium Monochrome `:root` tokens, `@theme inline` tokens, `.panel-titanium`, `.panel-recessed`, `.bevel-titanium`, `.spotlight-titanium`, `.plate-sheen`, `.route-curtain-*` (monochrome `#c8cdd4` accent + `#08090a` primary), `.timeline-dot` (Chalk White active dot + titanium halo), and reduced-motion rules. Remove `.sheet-rise-silver`, `.sheet-rise-dark`, `.bridge-silver-to-vecta`, `.bridge-silver-to-stone`, `.nocturnal-certs`, and `.surface-silver*` seam classes.

- [ ] **Step 2: Create `LivingCanvas` in `src/components/ui/LivingCanvas.tsx`**

Implement a `"use client"` fixed backdrop (`pointer-events-none fixed inset-0 z-0 overflow-hidden`) that uses a single rAF-throttled scroll listener (or GSAP ScrollTrigger `onUpdate` when `prefers-reduced-motion: no-preference`) to smoothly interpolate the canvas RGB wash across chapter waypoints (`#08090a` Hero → `#0c0e11` About → `#090d11` Vecta → `#101011` Patawi → `#0c0e11` Expertise → `#090a0c` Experience → `#07080a` Beyond Code → `#060708` Contact) and smoothly translate 2 radial spotlight layers (`transform: translate3d(...)`) plus subtle SVG fractal-noise grain (`opacity: 0.032`) and faint `1440px` architectural side rails. Mount `<LivingCanvas />` inside `src/app/layout.tsx` behind `<main className="relative z-10 flex-1">`.

- [ ] **Step 3: Unify `BrandMark`, `icon.svg`, `SpotlightCard`, `CursorRing`, `CircularStamp`, `CopyEmailButton`, and `RouteTransitionProvider` to Cool Titanium Monochrome**

Update each component to use `#08090a` / `#111316` / `#c8cdd4` / `#f5f5f3` tokens, removing all green `#8ad4bc`, `#1c5e4e`, and espresso `#f3cba5` color leftovers. Keep `CursorRing`'s two-`useEffect` pattern intact and preserve `CopyEmailButton`'s clipboard fallback + toast check.

- [ ] **Step 4: Unify `Navigation.tsx` and `Footer.tsx` to smoked-glass Cool Titanium Monochrome**

Simplify `Navigation` to a single cohesive architectural monochrome floating bar (`bg-[#0c0e11]/84 backdrop-blur-xl border border-[rgba(200,205,212,0.14)] bevel-titanium rounded-[12px]`) with Chalk White active pill (`#f5f5f3` bg, `#08090a` text), Cool Titanium progress bar (`#c8cdd4`), accurate `03 Vecta` / `03 Patawi` chapter detection updated for the `0.66` Patawi threshold (crossing mid-transition at `0.48`), and `>= 44px` mobile menu targets. Update `Footer` to transparent over `LivingCanvas` with hairline top divider and titanium hover states.

- [ ] **Step 5: Verify TypeScript compilation**

Run: `npx.cmd tsc --noEmit`
Expected: `0` errors.

---

### Task 2: Hero Section & Transparent Kinetic Interlude

**Files:**
- Modify: `src/components/sections/HeroSection.tsx`
- Modify: `src/components/sections/CuriosityInterlude.tsx`

**Interfaces:**
- Consumes CSS classes `.panel-titanium`, `.bevel-titanium`, `.plate-sheen`, `.btn-press`, `.editorial-sweep`.
- Preserves GSAP hook attributes in `HeroSection`: `[data-hero-stage]`, `[data-hero-copy]`, `[data-hero-line]`, `[data-hero-rule]`, `[data-hero-info]`, `[data-hero-cta]`, `[data-hero-tilt]`, `[data-hero-plate]`, `[data-hero-plate-img]`, `[data-hero-veil]`, `[data-hero-sheen]`, `[data-hero-rail]`, `[data-magnetic]`.
- Preserves GSAP hook attributes in `CuriosityInterlude`: `[data-interlude-top]`, `[data-interlude-bottom]`.

- [ ] **Step 1: Refactor `HeroSection.tsx` to transparent Cool Titanium Monochrome**

Remove `.hero-atmosphere` opaque background so Hero sits directly on `LivingCanvas`. Style `"Nature."` italic serif in Cool Titanium `#c8cdd4`, rule in `#c8cdd4/70`, primary CTA in Chalk White `#f5f5f3` (`text-[#08090a]`, hover `#c8cdd4`), concrete monolith plate in `rounded-[10px] border-[rgba(200,205,212,0.18)] bevel-titanium`, shutter veil in `#08090a` with `border-t border-[#c8cdd4]/55`, and add `data-hero-copy` wrapper around the left column so `HomeMotionScope` can counter-shift text vs monolith on Hero exit.

- [ ] **Step 2: Refactor `CuriosityInterlude.tsx` to seamless transparent typographic bridge**

Remove `.bridge-silver-to-vecta` solid gradient block completely! Render the two opposing typographic rails directly over `LivingCanvas` in Chalk White (`#f5f5f3`) and Cool Titanium italic serif (`#c8cdd4`) with subtle hairline delimiters (`rgba(200,205,212,0.12)` top/bottom fade or clean open space) so zero horizontal seam exists between `About` and `Selected Works`.

- [ ] **Step 3: Verify TypeScript compilation**

Run: `npx.cmd tsc --noEmit`
Expected: `0` errors.

---

### Task 3: Pinned `About 01–05` Depth-Shift Stage & 3-Phase Buffered `Selected Works` Exhibition

**Files:**
- Modify: `src/components/sections/AboutSection.tsx`
- Modify: `src/components/sections/SelectedWorksSection.tsx`
- Modify: `src/components/projects/VectaArchitectureDiagram.tsx`
- Modify: `src/components/projects/PatawiGalleryStage.tsx`

**Interfaces:**
- Consumes `useSmoothScroll()` from `src/components/ui/SmoothScrollProvider.tsx` (`scrollToY`), `SpotlightCard`, `RollingText`, `CountUpNumber`, `TransitionLink`.
- Exposes GSAP hooks on `AboutSection`: `[data-shift-band]`, `[data-shift-left]`, `[data-shift-right]`, `[data-reveal-rule]` on the top editorial essay band; self-contained desktop `ScrollTrigger` inside `AboutSection` for the `340vh` pinned `01–05` Depth-Shift Stage.
- Exposes self-contained desktop `ScrollTrigger` inside `SelectedWorksSection` for the `340vh` 3-phase horizontal timeline (`0.00–0.18` Vecta hold, `0.18–0.66` horizontal shift `xPercent: 0 → -50`, `0.66–1.00` Patawi dwell buffer with `[data-patawi-drift]` micro-parallax).

- [ ] **Step 1: Rebuild `AboutSection.tsx` — Counter-Shift Essay + Pinned `01–05` Depth-Shift Stage**

Convert `AboutSection` to `"use client"` with transparent background over `LivingCanvas`:
1. **Top Editorial Essay Band (`data-shift-band`):** Left column (`data-shift-left`) holds `"About & Exploration"` (`#f5f5f3` + `#c8cdd4` serif), animated rule, degree/university, and recessed titanium metadata plate (`.panel-recessed`); right column (`data-shift-right`) holds the factual essay paragraphs.
2. **Desktop Pinned Philosophy Stage (`hidden lg:block motion-reduce:hidden relative h-[340vh]`):**
   - `sticky top-0 h-[100svh] flex items-center`: Left 4 columns show fixed heading (`"How curiosity turns into working systems."`) + clickable vertical `01–05` progress rail (`jumpToStage(index)` via Lenis `scrollToY`).
   - Right 8 columns render a single crisp architectural frame (`relative h-[380px]`) containing all 5 stages absolutely positioned at `inset-0`. A scrubbed GSAP timeline (`start: "top top"`, `end: "bottom bottom"`, `scrub: 0.7`) sequences each stage cleanly: active stage rests centered at `opacity: 1, y: 0, scale: 1` for a full dwell window, then exits upward/back (`y: -36, scale: 0.94, opacity: 0`, `power2.inOut`) as the next stage enters from depth (`y: 44 → 0, scale: 0.96 → 1, opacity: 0 → 1`). Zero overlapping/sliced text!
3. **Mobile & Reduced-Motion Vertical Fallback (`lg:hidden motion-reduce:block`):** Clean vertical list of all 5 `.panel-titanium` plates at full opacity with zero clipping.

- [ ] **Step 2: Restyle `VectaArchitectureDiagram.tsx` and `PatawiGalleryStage.tsx` in Cool Titanium Monochrome**

- `VectaArchitectureDiagram`: `.panel-titanium` (`#111316` with `#181c22` active module, `border-[rgba(200,205,212,0.16)]`), glowing Chalk White active dot (`#f5f5f3`, `shadow-[0_0_12px_rgba(245,245,243,0.65)]`), Cool Titanium monospace paths (`#c8cdd4`).
- `PatawiGalleryStage`: Monochrome gallery frames (`#131518`, `rounded-[10px]`, `object-cover object-top` uncropped bags), active plate bordered `#c8cdd4` + `.bevel-titanium` at `opacity-100 scale-100`, neighbors recessed (`opacity-50 scale-[0.96]`), adding `data-patawi-card` hooks for subtle depth drift during the Patawi dwell buffer.

- [ ] **Step 3: Upgrade `SelectedWorksSection.tsx` to 3-Phase Buffered Exhibition (`340vh`)**

Remove solid `#2c1810` / `#091c1a` section backgrounds (let `LivingCanvas` carry the Cold Steel-Black `#090d11` → Gallery Charcoal `#101011` room shift seamlessly, keeping only a subtle inner radial ambient accent per slide!). Update the desktop GSAP timeline inside `h-[340vh]`:
- **`0.00 → 0.18` (Vecta Hold & Settle):** Track stays parked at `xPercent: 0`; Vecta left copy + diagram settle smoothly (`y: 14 → 0`, subtle scale `0.985 → 1`).
- **`0.18 → 0.66` (Horizontal Shift):** `track` slides `xPercent: 0 → -50` (`ease: "power1.inOut"`), opposing ambient word parallax (`VECTA` / `PATAWI`), and `activeProject` switches cleanly at `progress >= 0.44`.
- **`0.66 → 1.00` (Patawi Dwell Buffer — ~100vh hold!):** `track` stays **locked at `xPercent: -50`** while Patawi's 3 coffee plates (`[data-patawi-card]`) glide gently along subtle opposing Y offsets (`-8px / 0 / +8px` → `+6px / -4px / -6px`) and a soft top spotlight shifts across the stage before cleanly unpinning at `1.00`.
- Update `jumpToProject("vecta")` to target `progress = 0.09` and `jumpToProject("patawi")` to target `progress = 0.80`.
- Update the mobile & `motion-reduce` vertical fallback to sit cleanly on the transparent `LivingCanvas` in Cool Titanium Monochrome with a crisp hairline divider between Vecta and Patawi.

- [ ] **Step 4: Verify TypeScript compilation**

Run: `npx.cmd tsc --noEmit`
Expected: `0` errors.

---

### Task 4: Expertise, Experience, Beyond Code, Certifications & Contact Sections

**Files:**
- Modify: `src/components/sections/ExpertiseSection.tsx`
- Modify: `src/components/sections/ExperienceSection.tsx`
- Modify: `src/components/sections/ExplorationSection.tsx`
- Modify: `src/components/sections/CertificationsSection.tsx`
- Modify: `src/components/sections/ContactSection.tsx`

**Interfaces:**
- Consumes `SpotlightCard`, `RollingText`, `CopyEmailButton`, `CircularStamp`, and `.panel-titanium` / `.panel-recessed` / `.bevel-titanium` classes.
- Exposes standardized shift hooks for `HomeMotionScope`: `[data-shift-band]`, `[data-shift-left]`, `[data-shift-right]`, `[data-no-exit]` (on bottom-of-page bands in `#certifications` and `#contact`), `[data-skill-divider]`, `[data-experience-spine]`, `[data-timeline-entry]`, `[data-timeline-dot]`, `[data-explore-col]`.

- [ ] **Step 1: Refactor `ExpertiseSection.tsx` to Cool Titanium Monochrome with Shifting Filter Feedback**

Remove outer `bg-[#2c1810]`, `.sheet-rise-silver`, and `.bridge-silver-to-stone`. Wrap heading+filter tray in `data-shift-band` (`data-shift-left` / `data-shift-right`), Tier 1 `.panel-titanium` in `data-shift-band`, and Tiers 2 & 3 `.panel-recessed` grid in `data-shift-band`. Update filter active button to Chalk White (`bg-[#f5f5f3] text-[#08090a]`) with Cool Titanium sliding underline (`#c8cdd4`). When filtered, matching skills smoothly shift right (`translate-x-1 text-[#f5f5f3]`) while unmatched recede cleanly (`opacity-25`).

- [ ] **Step 2: Refactor `ExperienceSection.tsx` to Cool Titanium Monochrome with Lateral Shift Entries**

Remove `.surface-silver-muted`. Keep transparent over `LivingCanvas`. Style spine track in `rgba(200,205,212,0.14)`, active scrubbed `[data-experience-spine]` in `#c8cdd4`, milestone dots in `#0a0b0d` fill with `#c8cdd4` border (igniting Chalk White on active). Wrap header in `data-shift-band` and each chronological `<li>` in `data-shift-band` with period/role as `data-shift-left` and description as `data-shift-right`. Update authority badges to crisp monochrome architectural tones.

- [ ] **Step 3: Refactor `ExplorationSection.tsx` ("Beyond Code") to 3-Speed Parallax Titanium Columns**

Remove outer `bg-[#e1e5df]` and `.sheet-rise-dark`. Render heading in `data-shift-band` (`Beyond` `#f5f5f3` + `Code` `#c8cdd4` serif) and 3 matte `.panel-titanium` cards inside a `data-shift-band` grid where each column carries `data-explore-col="0" | "1" | "2"` for desktop staggered 3-speed vertical parallax depth. Style theme chips with `border-[rgba(200,205,212,0.22)] bg-[rgba(200,205,212,0.06)] text-[#c8cdd4]`.

- [ ] **Step 4: Refactor `CertificationsSection.tsx` and `ContactSection.tsx` to Nocturnal Titanium Gallery**

Remove `.nocturnal-certs` and `.nocturnal-contact` opaque fills so both breathe directly over `LivingCanvas` (`#060708` Void Obsidian). Mark `#certifications` and `#contact` bands with `data-shift-band` AND `data-no-exit="true"` on the final Contact band (and Certifications bottom card) so max-scroll at the page bottom NEVER fades them out. Style primary email CTA in Chalk White `#f5f5f3` (`text-[#08090a]`), secondary buttons and badges in Cool Titanium `#c8cdd4`, keeping all verified certificate links and IDs intact.

- [ ] **Step 5: Verify TypeScript compilation**

Run: `npx.cmd tsc --noEmit`
Expected: `0` errors.

---

### Task 5: 3-Zone Enter / Reading / Exit & Multi-Plane Shifting Motion Engine

**Files:**
- Modify: `src/lib/motion.ts`
- Modify: `src/components/ui/MotionProvider.tsx`

**Interfaces:**
- Produces updated timing/easing/scroll-zone constants in `src/lib/motion.ts` (`SHIFT_ZONES`, `MOTION_EASE`, `MOTION_DISTANCE`).
- Updates `HomeMotionScope` and `CaseStudyMotionScope` in `src/components/ui/MotionProvider.tsx` consuming all hooks placed in Tasks 2–4.

- [ ] **Step 1: Add 3-Zone Scroll Constants to `src/lib/motion.ts`**

Add `SHIFT_ZONES` defining exact unified timeline bounds: `start: "top 96%"`, `end: "bottom 4%"`, `enterDuration: 0.26`, `holdDuration: 0.48`, `exitDuration: 0.26`, `scrub: 0.75`. Keep `MOTION_EASE` (`dramatic: "expo.out"`, `editorial: "power3.out"`, `section: "power2.inOut"`, `ambient: "sine.inOut"`).

- [ ] **Step 2: Upgrade `HomeMotionScope` in `src/components/ui/MotionProvider.tsx`**

Implement inside `gsap.matchMedia()` (`desktop`, `mobile`, `finePointer`, gated strictly by `prefers-reduced-motion: no-preference`):
1. **Hero Synchronous Opening (`~1.55s`):** Keep `useIsomorphicLayoutEffect` pre-paint shutter veil + masked lines + hairline + stagger CTAs (zero FOUC-vanish) + 3D tilt & magnetic buttons. Add scrubbed **Hero Counter-Shift Exit** (`#top`, `start: "top top"`, `end: "bottom top"`, `scrub: 0.9`) shifting `[data-hero-copy]` (`y: -38, opacity: 0.16`) against `[data-hero-plate]` (`scale: 0.92, yPercent: 10, opacity: 0.45`).
2. **Unified 3-Segment Band Timeline (`[data-shift-band]`):**
   - For every `[data-shift-band]`, create **one continuous scrubbed timeline** (`trigger: band`, `start: "top 96%"`, `end: "bottom 4%"`, `scrub: 0.75`) so Enter and Exit can never collide on short viewports:
     - `0.00 → 0.26` (**Enter**, `power3.out`): `band` animates from `{ opacity: 0, y: 40 * distScale, scale: 0.972 }` to `{ opacity: 1, y: 0, scale: 1 }`; desktop `[data-shift-left]` / `[data-shift-right]` converge laterally from `x: ±24` → `0`.
     - `0.26 → 0.74` (**Reading Hold**): explicit zero-change hold at `opacity: 1, y: 0, scale: 1`.
     - `0.74 → 1.00` (**Exit**, `power2.inOut`, skipped when `band.dataset.noExit === "true"`): `band` recedes cleanly to `{ opacity: 0.14, y: -30 * distScale, scale: 0.972 }`—automatically reversing smoothly to `1.0` on upward scroll.
3. **Supporting Spatial Animations:** Keep `[data-ambient-word]` parallax, opposing `[data-interlude-top]` / `[data-interlude-bottom]` velocity-skew rails, `[data-skill-divider]` left-to-right draw, `[data-experience-spine]` progressive growth + `[data-timeline-dot]` activation, and add desktop 3-speed vertical parallax on `[data-explore-col]` (`+18→-18px`, `0`, `-18→+18px`).
4. **Update `CaseStudyMotionScope`** to match the smooth eased entrance curves without dimming on scroll-up.

- [ ] **Step 3: Verify TypeScript compilation**

Run: `npx.cmd tsc --noEmit`
Expected: `0` errors.

---

### Task 6: Case Study Pages & Design System Documentation Sync

**Files:**
- Modify: `src/app/projects/vecta/page.tsx`
- Modify: `src/app/projects/patawi-brewspace/page.tsx`
- Modify: `src/components/projects/CaseStudyNav.tsx`
- Modify: `DESIGN.md`

**Interfaces:**
- Consumes `LivingCanvas` (already mounted in `RootLayout`), `CaseStudyMotionScope`, `VectaArchitectureDiagram`, `.panel-titanium`, `.panel-recessed`, `.bevel-titanium`.

- [ ] **Step 1: Unify `CaseStudyNav.tsx`, `vecta/page.tsx`, and `patawi-brewspace/page.tsx` to Cool Titanium Monochrome**

Remove the bright silver `#eef0ec` sheet jump and legacy green/espresso colors from both case study pages and `CaseStudyNav`. Render both pages transparently over `LivingCanvas` using matte `#111316` / `#171a1f` panels, `1px` titanium hairlines, high-contrast Chalk White (`#f5f5f3`) and Steel (`#9299a3`) typography, monochrome status badges (`Implemented` = `#f5f5f3` bg / `#08090a` text; secondary statuses = hairline titanium pills), and uncropped `object-cover object-top` Patawi gallery imagery.

- [ ] **Step 2: Update `DESIGN.md` to document the Cool Titanium Architectural Monochrome & Shifting Motion system**

Document the 5-step obsidian-to-chalk palette, `LivingCanvas` architecture, 3-plane Z-depth, 3-zone Enter/Reading/Exit motion engine, and both pinned stages (`About 01–05` & `Works` 3-phase buffer).

- [ ] **Step 3: Run full typecheck & static production build**

Run: `npx.cmd tsc --noEmit; npm.cmd run build`
Expected: `0` TypeScript errors, `0` build errors, static export generated cleanly in `d:\Project\Porto\out`.

---

### Task 7: End-to-End Automated & Live Browser Verification

**Files:**
- Verify live output at `http://127.0.0.1:4173/` (serving `d:\Project\Porto\out`)

- [ ] **Step 1: Run `impeccable detect` static & live checks**

Run static source scan (`src/app`, `src/components`) and live URL audit (`http://127.0.0.1:4173/`) for contrast, overflow, tiny text, and visual anti-patterns. Fix any real findings before proceeding.

- [ ] **Step 2: Run full live Browser QA on Desktop (`1440×900`) and Mobile (`390×844`)**

Verify via the browser subagent against `http://127.0.0.1:4173/`, `/projects/vecta/`, and `/projects/patawi-brewspace/`:
1. `0` console errors, `0` horizontal overflow on desktop & mobile.
2. Hero opens cleanly (`~1.55s`, zero FOUC-vanish) and counter-shifts smoothly on scroll exit.
3. Seamless Cool Titanium Living Canvas across every chapter—zero horizontal gradient seam lines, zero white plastic cards.
4. `About 01–05` Pinned Depth-Shift Stage cycles cleanly `01 → 05` with zero sliced text, clickable rail jumps accurately, and mobile/`reduced-motion` renders all 5 cards vertically.
5. `Selected Works` 3-Phase Exhibition holds Vecta (`0–18%`), glides horizontally (`18–66%`), and holds Patawi locked (`xPercent: -50`) across the entire `66–100%` buffer before releasing smoothly.
6. Scroll-up & fast-fling test: scrolling to bottom (`Contact` stays `opacity: 1`!) and flinging back up restores every `[data-shift-band]` cleanly to `opacity: 1` in the reading sweet-spot.
7. Both case studies render cleanly in Cool Titanium Monochrome with HTTP 200, uncropped Patawi bags, and working grouped navigation.

- [ ] **Step 3: Report results and await user approval before any Git push**

Present preview URL (`http://127.0.0.1:4173/`), verification evidence, and ask user whether to tune anything or commit & push to `origin/main`.
