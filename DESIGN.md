# DESIGN.md — The Curious Builder

> Built visual system record for **The Curious Builder** (`d:\Project\Porto`), Option 1: **Screening Room & Silver Monograph**.

## Polarity & Surface Rhythm

Dual-polarity alternating chapters separate atmospheric focal showcases from quiet reading plates:

- **Basalt Screening Room (`#101312`, elevated `#171c1a`)** — Hero, Selected Works, Beyond Code, Contact, Footer.
- **Cool Silver Rag Paper (`#eef0ec`)** — About & Exploration, Expertise, Certifications, Case Study deep-dives.
- **Stone Silver (`#e1e5df`)** — Experience & Leadership timeline and informational notices inside light chapters.

## Color Tokens (`src/app/globals.css`)

| CSS Variable | Hex / Value | Usage |
|---|---|---|
| `--surface-basalt` | `#101312` | Primary dark chapter surface |
| `--surface-basalt-elevated` | `#171c1a` | Architecture frame & hover lift |
| `--ink-on-dark` | `#eef0ec` | Primary text on basalt (`16.2:1`) |
| `--ink-on-dark-muted` | `#b2b8b3` | Secondary prose on basalt (`9.4:1`) |
| `--ink-on-dark-subtle` | `#8f9891` | Tertiary labels on basalt (`6.1:1`) |
| `--accent-on-dark` | `#8ad4bc` | Active step, links, focus ring on basalt (`11.1:1`) |
| `--rule-on-dark` | `rgba(238, 240, 236, 0.14)` | Hairlines on basalt |
| `--surface-silver` | `#eef0ec` | Primary light essay surface |
| `--surface-silver-muted` | `#e1e5df` | Secondary light tonal band |
| `--ink-on-light` | `#101312` | Primary text on silver (`16.2:1`) |
| `--ink-on-light-muted` | `#444c47` | Secondary prose on silver (`7.9:1`) |
| `--accent-on-light` | `#1c5e4e` | Active marks, links, focus ring on silver (`6.7:1`) |
| `--rule-on-light` | `rgba(16, 19, 18, 0.16)` | Hairlines on silver |

## Typography

Loaded via `next/font/google` in `src/app/layout.tsx`:

- **Display & Body:** `Schibsted Grotesk` (`400`, `500`, `600`, `700`, `800`), tracking `-0.04em` max on display, balanced headings, `65ch` prose measure.
- **Technical Metadata Only:** `JetBrains Mono` (`400`, `500`) — strictly for indices (`01`–`05`), release tags (`v0.5.2`), certificate IDs (`GGLM26090251`), and source file paths.

## Motion Grammar

- Engine: `gsap` + `ScrollTrigger` scoped inside `gsap.matchMedia()` in `src/components/ui/MotionProvider.tsx` (`HomeMotionScope` and `CaseStudyMotionScope`).
- Route Transitions: Dual-layer verdigris + basalt curtain wipe (`RouteTransitionProvider` + `TransitionLink`) on navigation between `/`, `/projects/vecta/`, and `/projects/patawi-brewspace/` with instant scroll reset to `y = 0`.
- Live Scroll Feedback: GPU `scaleX` reading-progress rail under the fixed header, scrubbed Hero plate parallax depth, counter-directional parallax on the Patawi BrewSpace packaging trio, and scrubbed vertical timeline spine with active milestone dots.
- Choreographed Reveals: Masked kinetic headline line slides (`yPercent: 108 → 0`), shutter `clip-path` image wipes, left-to-right hairline draws (`scaleX`), sequential Vecta architecture node reveals, and staggered children lists. Non-hero scroll triggers fire via `onEnter` so direct jumps and static captures keep content visible.
- Interactive Micro-Interactions: `0.96` exact tactile press scale (`.btn-press`), sweeping underlines, expertise row nudge/wipe, animated mobile drawer + icon cross-fade, animated Copy/Copied icon swap, and GSAP blur/translate cross-fade on *Beyond Code* tabs.
- `prefers-reduced-motion: reduce` disables parallax, clip-path wipes, scrubbed spines, and curtain travel, falling back to concise opacity transitions.

## Asset Provenance

All shipping rasters in `public/images/` carry embedded provenance metadata (`impeccable embed-prompt --scan`: 5/5 clean):

- `editorial/hero-concrete.jpg` — Generated monochrome brutalist concrete light-and-shadow plate (pure editorial framing).
- `vecta/app-icon.png` — Official app icon from `Natvelniel/Vecta`.
- `patawi/fijne-dag.jpg`, `patawi/mazzel-dragger.jpg`, `patawi/robusta.jpg` — Verified product line packaging photography from `Natvelniel/PatawiBrewspace`.
