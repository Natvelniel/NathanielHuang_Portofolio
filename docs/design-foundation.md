# Design Foundation — The Curious Builder

> **Phase 3 Deliverable** (PRD Section 16 & Phase 3)
> **Approved Direction:** **Option 1 — Screening Room & Silver Monograph** (Dual-Polarity Museum Cinema Editorial)
> **Last updated:** 2026-12-27

---

## 1. Visual World & Polarity System

Alternating matte basalt screening rooms with cool silver rag-paper essay plates, anchored by one restrained verdigris accent.

- Rejects dark-navy/cobalt developer templates and neon/cyberpunk tropes.
- Rejects warm cream + serif + terracotta so **Patawi BrewSpace**'s own roastery identity pops like a framed exhibition print against dark basalt.
- Every section has a deliberate compositional rhythm (never repeating the same 2-column or bento grid twice in a row).

### Color Tokens (`src/app/globals.css`)

| Token | Value | Role | Verified Contrast |
|---|---|---|---|
| `--surface-basalt` | `#101312` | Primary dark screening room (Hero, Selected Works, Beyond Code, Contact) | Base |
| `--surface-basalt-elevated` | `#171C1A` | Subtle dark panel/frame lift & interactive surface | Base |
| `--ink-on-dark` | `#EEF0EC` | Primary display & body ink on basalt | **16.2:1** on `#101312` (AAA) |
| `--ink-on-dark-muted` | `#B2B8B3` | Secondary metadata / captions on basalt | **9.4:1** on `#101312` (AAA) |
| `--ink-on-dark-subtle` | `#8F9891` | Tertiary index labels on basalt | **6.1:1** on `#101312` (AA+) |
| `--accent-on-dark` | `#8AD4BC` | Active chapter markers, inline highlights, focus rings on basalt | **11.1:1** on `#101312` (AAA) |
| `--rule-on-dark` | `rgba(238, 240, 236, 0.14)` | Crisp editorial hairlines on basalt | Structural |
| `--surface-silver` | `#EEF0EC` | Primary light essay plate (About, Expertise, Certifications, Footer transition) | Base |
| `--surface-silver-muted` | `#E1E5DF` | Secondary tonal band (Experience & Leadership) | Base |
| `--ink-on-light` | `#101312` | Primary display & body ink on silver paper | **16.2:1** on `#EEF0EC` (AAA) |
| `--ink-on-light-muted` | `#444C47` | Secondary prose & metadata on silver paper | **7.9:1** on `#EEF0EC` (AAA) |
| `--accent-on-light` | `#1C5E4E` | Active chapter markers, underlines, badges, focus rings on silver | **6.7:1** on `#EEF0EC` (AA+) |
| `--rule-on-light` | `rgba(16, 19, 18, 0.16)` | Crisp editorial hairlines on silver paper | Structural |

*(Every text/background pair exceeds WCAG 2.2 AA `4.5:1`; primary prose exceeds AAA `7:1`.)*

---

## 2. Typography Tokens

Maximum **two** font families, loaded cleanly via `next/font/google` (zero layout shift, self-hosted automatically by Next.js build):

1. **Primary Display & Body:** **`Schibsted Grotesk`** (weights `400`, `500`, `600`, `700`, `800`) — tight-tracked Scandinavian museum-monograph neo-grotesk with crisp readability across desktop and mobile.
2. **Sparse Index / Technical Metadata:** **`JetBrains Mono`** (weights `400`, `500`) — used **only** for short numeric indices (`01`, `02`), verified release tags (`v0.5.2`, `24 JP`, `ID`), and repository metadata. Never used for prose or paragraphs.

### Fluid Type Scale

| Token | Size (`clamp`) | Line Height | Tracking | Usage |
|---|---|---|---|---|
| `--text-hero` | `clamp(3.25rem, 8.2vw, 7.25rem)` | `0.90` | `-0.045em` | Hero monumental headline |
| `--text-closing` | `clamp(2.75rem, 7vw, 6.25rem)` | `0.92` | `-0.04em` | Contact closing statement |
| `--text-chapter` | `clamp(2.1rem, 4.4vw, 3.75rem)` | `0.98` | `-0.035em` | Section headings |
| `--text-project` | `clamp(2.25rem, 5vw, 4.5rem)` | `0.95` | `-0.035em` | Selected project titles |
| `--text-lead` | `clamp(1.125rem, 1.8vw, 1.45rem)` | `1.5` | `-0.01em` | Lead statements & thesis |
| `--text-body` | `1rem` (`16px`) | `1.65` | `0` | Essay & case study body (max `65ch`) |
| `--text-meta` | `0.8125rem` (`13px`) | `1.45` | `0.06em` | Section indices, captions, metadata |
| `--text-micro` | `0.75rem` (`12px`) | `1.3` | `0.12em` | Hard minimum size; uppercase chapter rails |

*(No readable text below `12px`.)*

---

## 3. Homepage Section Architecture & Polarity Rhythm (`/`)

| # | Section | Surface | Motion Intensity | Composition Pattern (Zero Repetition) |
|---|---|---|---|---|
| Nav | Fixed minimal bar | Adaptive (`transparent` → frosted-less solid tint with 1px hairline) | Low | Brand wordmark left, 5 concise links + mobile drawer right. Solid tonal inversion on active link. |
| 01 | **Hero** | Basalt `#101312` | **High** | Full-bleed `min-h-[100svh]` asymmetrical split: left monumental headline *"Curious by Nature."* + name + tagline + CTA (`Explore My Work →` & `Contact`); right vertical monochrome concrete light-and-shadow gallery plate. Bottom numbered rail (`01 CURIOUS` – `05 GROW`). |
| 02 | **About & Exploration** | Silver `#EEF0EC` | **Medium** | Editorial 4/8 split: sticky left index + chapter heading (`02 / About & Exploration`); right wide offset essay paragraphs (`62ch`) + concise `CURIOUS → EXPLORE → UNDERSTAND → BUILD → GROW` principle strip separated by hairlines. |
| 03 | **Selected Works** | Basalt `#101312` | **High** | Two distinct full-width asymmetrical plates (NOT identical side-by-side cards!): **Vecta** (wide architecture & verified telemetry/capability showcase + honest note awaiting UI screenshots) and **Patawi BrewSpace** (real live capture & product packaging photography framed cleanly like gallery prints, warm cream popping off dark basalt). |
| 04 | **Expertise** | Silver `#EEF0EC` | **Low–Medium** | Clean 3-row typographic ledger (`Used in Projects` / `Familiar` / `Currently Exploring`) separated by horizontal rules — zero percentages, zero progress bars, zero colorful pills. Interactive subtle row highlight & evidence links. |
| 05 | **Experience & Leadership** | Stone Silver `#E1E5DF` | **Medium** | Chronological editorial timeline with progressive vertical accent rule. Clearly tags role type (`Operational Leadership` vs `Oversight / Steering Committee` vs `Event & MC` vs `Member Role`) so responsibility is never inflated. |
| 06 | **Beyond Code** | Basalt `#101312` | **Medium** | Quiet spacious 3-chapter intellectual index (*AI & Intelligent Systems*, *Human & Society*, *Philosophy*) with interactive tab/accordion/expand disclosure on click/keyboard and an explicit disclaimer framing these as personal interests, not formal qualifications. |
| 07 | **Certifications** | Silver `#EEF0EC` | **Low** | Minimal archival ledger rows (secondary to projects): *Foundational C# with Microsoft* (verified link) & *Gemini Academy for Higher Education* (ID `GGLM26090251`, `24 JP`, Jakarta Sep 11, 2026). |
| 08 | **Contact** | Basalt `#101312` | **Low** | Monumental closing statement, direct verified email (`nathanielchristian1109@gmail.com` with click-to-copy feedback), GitHub, LinkedIn. |
| Foot | **Footer** | Basalt `#101312` (top 1px rule) | None | *The Curious Builder*, *Nathaniel Christian Susanto*, GitHub, LinkedIn, Email, Copyright `© 2026`. Zero fake clock/status/location widgets. |

---

## 4. Case Study Routes (`/projects/vecta` & `/projects/patawi-brewspace`)

- Alternating basalt opening header + silver deep-dive reading bands (`sticky` compact section index on desktop; clean stacked flow on mobile).
- **Vecta (`/projects/vecta`):** All 11 PRD subsections — Overview, Problem Context, Product Goals, Core Features (with honest **Implemented / Optional / Partially Shipped / Prepared** badges!), Technical Architecture (clean custom SVG/HTML flow diagram of real crates & data path — verified from source!), Technology Stack, Development Process, Challenges & Decisions (including honest doc-vs-code observations and Windows/Android/iOS release reality), Current Implementation Status, Repository & Release links, plus explicit transparent banner noting where owner-supplied desktop/Android screenshots will drop in cleanly.
- **Patawi BrewSpace (`/projects/patawi-brewspace`):** Overview, Product Context, Application Features (catalog, search, filter, grind guide, cart, shipping quote, QRIS adapter, order tracking, profile/favorites, B2B membership, admin console — accurately distinguishing verified live vs auth-gated/unsubmitted flows), Development Contribution, Verified Technical Implementation (Next.js 16, React 19, Supabase/PostgreSQL RLS, Midtrans Core API QRIS, Vitest, Playwright), Challenges & Decisions (single-route SPA tradeoffs, local-only geofence vs copy mismatch, adapter pattern fail-closed staging/prod), real product imagery & live screenshot showcase, Live App & Repo links, Next/Previous project link.

---

## 5. Motion System Specification

- **Default scroll:** Native vertical scrolling (`scroll-behavior: smooth` on anchor clicks only; **zero** Lenis/wheel hijacking).
- **Timing & Easing Tokens:**
  - `--ease-editorial`: `cubic-bezier(0.22, 1, 0.36, 1)` (confident deceleration, zero bounce)
  - `--dur-fast`: `180ms` (micro-interactions, active state inversions, underline wipes)
  - `--dur-med`: `420ms` (disclosures, drawer transitions, image hover shifts)
  - `--dur-reveal`: `750ms` (section reveals, hero clip-path masks)
- **GSAP + ScrollTrigger (wrapped in `gsap.context()` per component for strict cleanup!):**
  - **Hero (High):** Immediate readable first paint (never delayed behind a preloader!), staggered subtle upward reveal on headline words + clip-path inset settle on the right-hand concrete plate (`<= 850ms` total).
  - **About & Exploration (Medium):** Subtle ScrollTrigger reveal on offset paragraphs + gentle horizontal progression on the `CURIOUS → GROW` rail.
  - **Selected Works (High):** Image/plate subtle scroll parallax scale (`1.06 → 1.0`) inside overflow-hidden frames + editorial wipe reveal on project titles.
  - **Expertise (Low–Medium):** Subtle hairline draw/opacity reveal, crisp hover inversion.
  - **Experience (Medium):** Progressive vertical accent spine `scaleY` tied to ScrollTrigger `scrub: 0.4` + item reveals.
  - **Beyond Code (Medium):** Smooth accessible expand/collapse state transition for topic details.
  - **Contact (Low):** Calm opacity/translate settle on closing statement.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - `gsap.matchMedia()` disables all parallax, clip-mask motion, and scrubbed spine animations; every element stays at `opacity: 1; transform: none`.

---

## 6. Component Inventory & File Architecture

```text
src/
  app/
    layout.tsx                      # Fonts (Schibsted Grotesk, JetBrains Mono), metadata, skip link
    globals.css                     # Tailwind v4 + exact CSS custom property tokens
    page.tsx                        # Homepage assembling sections 01–08
    not-found.tsx                   # Custom editorial 404
    projects/
      vecta/page.tsx                # Vecta case study
      patawi-brewspace/page.tsx     # Patawi BrewSpace case study
  content/
    profile.ts                      # Identity, academic info, contacts, social links
    projects.ts                     # Verified Vecta & Patawi facts, features, status matrices, decisions
    skills.ts                       # 3 honest expertise tiers with evidence links
    experience.ts                   # Experience entries clearly tagged by authority level
    exploration.ts                  # Beyond Code topics (AI, Human & Society, Philosophy)
    certifications.ts               # Verified Microsoft C# & Gemini Academy credentials
  components/
    layout/
      Navigation.tsx                # Sticky minimal header + accessible mobile drawer + active observer
      Footer.tsx                    # Minimal editorial footer
    sections/
      HeroSection.tsx
      AboutSection.tsx
      SelectedWorksSection.tsx
      ExpertiseSection.tsx
      ExperienceSection.tsx
      ExplorationSection.tsx
      CertificationsSection.tsx
      ContactSection.tsx
    projects/
      VectaArchitectureDiagram.tsx  # Clean semantic flow of verified crates/layers
      CaseStudyNav.tsx              # Sticky compact section index + back/next links
    ui/
      CopyEmailButton.tsx           # Click-to-copy email with live region announcement
      MotionProvider.tsx            # Scoped GSAP matchMedia/ScrollTrigger lifecycle wrapper
```

---

## 7. Responsive Rules

- **Desktop (`1440px`, `1280px`):** Full asymmetrical editorial spans, monumental headline scale, sticky left column in About & case study indices.
- **Tablet (`1024px`, `768px`):** Rebalanced splits (avoid narrow prose columns), hero concrete plate moves gracefully to a balanced ratio or crisp horizontal band below `900px`, single-line nav collapses cleanly at `< 860px`.
- **Mobile (`390px`, `375px`):** Vertical storytelling, zero horizontal overflow (`overflow-x: clip`), `>= 44×44px` touch targets, no hover-only content, readable `16px` body copy, simplified motion (no heavy parallax).
