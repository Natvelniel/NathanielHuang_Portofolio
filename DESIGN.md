# Design System — The Curious Builder (Cool Titanium Architectural Monochrome)

## 1. Visual Identity & Creative Direction
- **Persona:** Nathaniel Christian Susanto — *The Curious Builder* (Information Systems, UKDW Yogyakarta, Data Analytics concentration).
- **Aesthetic:** **Cool Titanium Grey Architectural Monochrome** — pure precision obsidian, layered matte graphite, cool titanium silver, and crisp chalk white harmonizing directly with the brutalist concrete Hero plate and monochrome Patawi coffee packaging photography.
- **Anti-Plastic Discipline:** Zero bright white rounded SaaS cards, zero muddy static gradient dividers between sections, and zero chunky `28px` sheet overlaps. All spatial separation comes from tonal steps, `1px` architectural hairlines, specular top bevels (`.bevel-titanium`), drifting ambient light, and 3-plane Z-depth.

## 2. Color Tokens (`src/app/globals.css`)
- **Void:** `#060708` (`--mono-void`) — deepest nocturnal closing room
- **Obsidian:** `#08090a` (`--mono-obsidian`) — primary canvas base
- **Matte Charcoal:** `#111316` (`--mono-charcoal`) — recessed panels & metadata strips
- **Raised Graphite:** `#171a1f` (`--mono-graphite`) — elevated interactive panels (`.panel-titanium`)
- **Brushed Titanium Dark:** `#23272f` (`--mono-titanium-dark`) — hover / structural framing
- **Muted Steel:** `#9299a3` (`--mono-steel`) — body/secondary copy (`>= 6.2:1` on charcoal, WCAG AA+)
- **Cool Titanium Silver:** `#c8cdd4` (`--mono-silver`) — signature editorial accent (italic serif accents, rules, cursor ring, progress spine)
- **Chalk White:** `#f5f5f3` (`--mono-chalk`) — primary headlines & high-contrast CTA fills (`#08090a` ink)

## 3. Living Canvas & 3-Plane Depth
- **Plane 0 (`src/components/ui/LivingCanvas.tsx`):** Single `fixed inset-0 z-0` atmospheric layer interpolating room temperature continuously across the scroll (`#08090a` Hero → `#0c0e11` About → `#090d11` Vecta Cold Steel-Black → `#101011` Patawi Gallery Charcoal → `#0c0e11` Expertise → `#090a0c` Experience → `#07080a` Beyond Code → `#060708` Contact), accompanied by 2 drifting radial titanium spotlights, ultra-subtle architectural micro-grain (`opacity: 0.032`), and faint `1440px` margin rails.
- **Plane 1 (Midground Panels):** `.panel-titanium` and `.panel-recessed` with `rounded-[10px]`, `1px` hairline borders, top specular bevels, and mouse-tracked `SpotlightCard` titanium glow.
- **Plane 2 (Foreground & Parallax):** Crisp typography, opposing parallax `ambient-word` watermarks, and 3-speed staggered parallax columns in Beyond Code.

## 4. Typography
- **Display & UI:** `Schibsted Grotesk` (400–800), tight negative display tracking (`-0.038em` hero, `-0.03em` chapters).
- **Editorial Italic Accent:** `Instrument Serif` (400 italic, `.serif-soul`) paired in Cool Titanium `#c8cdd4` for expressive contrast.
- **Technical Metadata:** `JetBrains Mono` (`tabular-nums`) for stage numbers, dates, versions, and repository paths.

## 5. Motion & Shifting Choreography (`src/lib/motion.ts`, `src/components/ui/MotionProvider.tsx`)
- **Unified 3-Segment Enter → Reading Hold → Exit (`[data-shift-band]`):**
  - `0.00–0.22` **Enter (`power3.out`):** Recessed depth glide (`y: +40px → 0`, `scale: 0.972 → 1`, `opacity: 0 → 1`) + lateral counter-shift (`[data-shift-left]` / `[data-shift-right]`, `x: ±24px → 0`).
  - `0.22–0.86` **Reading Hold:** Locked at exact `opacity: 1, y: 0, scale: 1` (ensuring anchor jumps land at 100% crisp clarity).
  - `0.86–1.00` **Exit (`power2.inOut`, skipped when `data-no-exit="true"`):** Graceful top-edge recession (`y: -26px`, `scale: 0.972`, `opacity: 0.14`) that reverses seamlessly on upward scroll.
- **Pinned Stage 1 — About Philosophy (`01–05`, `340vh`):** Clickable vertical progress rail + single focused architectural plate transitioning via cross-depth shift (zero sliced headings; full vertical fallback on mobile & `prefers-reduced-motion`).
- **Pinned Stage 2 — Selected Works (`Vecta ↔ Patawi`, `340vh`):**
  - `0.00–0.18`: Vecta hold & settle buffer.
  - `0.18–0.66`: Smooth horizontal shift (`xPercent: 0 → -50`, `power1.inOut`) + opposing watermark parallax.
  - `0.66–1.00`: Dedicated Patawi dwell buffer (`~85–100vh`) with subtle staggered vertical depth drift across the 3 packaging plates before releasing to Expertise.
- **Hero Opening:** Synchronous `useLayoutEffect` darkroom shutter veil (`~1.55s`, zero FOUC-vanish) + 3D pointer tilt + counter-shift exit.
- **Reduced Motion & Mobile:** Full vertical parity, `0` horizontal overflow, `>= 44×44px` tap targets, and `CursorRing` strictly desktop fine-pointer only.
