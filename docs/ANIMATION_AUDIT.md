# ANIMATION_AUDIT.md — The Curious Builder

> Audit produced per `Animation.md` §11 Phase 1 prior to the full architectural rework.
> Baseline commit audited: `6c76116` (`2026-12-29`).

---

## 1. Existing Implementation (Pre-Rework Baseline)

- **Libraries:** `gsap` (`ScrollTrigger`), `lenis` (global wheel smooth scrolling), CSS transitions/keyframes in `src/app/globals.css`.
- **Global wrappers:** `SmoothScrollProvider` (Lenis `lerp: 0.052`, `smoothWheel: true`), `RouteTransitionProvider` (600ms dual-curtain route blocker), `CursorRing` (trailing desktop cursor ring), `ToastProvider`, `Navigation` (5-theme morphing `backdrop-blur-xl` bar), `ChapterRail` (8 unlabeled right-edge ticks), `HomeMotionScope` / `CaseStudyMotionScope`.
- **ScrollTrigger inventory:** `31` total definitions — **`28` using `scrub:`**, only **`1` (`CountUpNumber`) using `once: true`**, `2` callback-only triggers.
- **Pinned tracks:** `AboutSection` (`h-[280vh]` horizontal sticky) + `SelectedWorksSection` (`h-[240vh]` horizontal sticky) = `520vh` (`4,680px`, 41.4% of desktop scroll height).

## 2. Missing Requirements (from `Animation.md` & `PRODUCT.md`)

1. **Selected Works entrance choreography (§3.4A–E):** Zero image/container/metadata/title reveal choreography on Vecta or Patawi; 4 GSAP selectors in `MotionProvider.tsx` (`glide-left|right`, `column-drift`, `shutter-dir`, `parallax-depth`) matched 0 DOM nodes.
2. **Skills sequential categories & animated dividers (§3.3B, D):** No staggered category entrances, no chunked sub-groups for the 12 Tier-1 items, no synchronized divider reveals.
3. **Experience chronological per-entry sequencing & mobile timeline (§3.5B, §6.3):** Mobile hid the vertical spine/dots completely (`hidden md:block`); entries animated as monolithic sideways slabs instead of marker → role/org → description.
4. **One-shot section entrances (§5.3):** Text, headings, skills, and timeline entries lacked `once: true`, reversing to `opacity: 0.20–0.49` when scrolling upward.
5. **Hero immediate usability & LCP compliance (§3.1, §4.1, §9.1):** Navigation stayed hidden for `1.4s–2.35s`; photo started `opacity: 0` and settled at `3.18s`.

## 3. Incorrect Implementations & Spec Violations

| Defect | Location | Spec Violated |
|---|---|---|
| Desktop `prefers-reduced-motion: reduce` permanently hides Patawi BrewSpace & About Stages 03–05 off-screen inside frozen `overflow-hidden` tracks | `AboutSection.tsx`, `SelectedWorksSection.tsx` | `Animation.md` §0.2, §8.1; `PRODUCT.md` Accessibility |
| Global `Lenis` wheel hijacking + `520vh` consecutive horizontal pinning | `SmoothScrollProvider.tsx`, `AboutSection.tsx`, `SelectedWorksSection.tsx` | `PRODUCT.md` Constraints; `Animation.md` §3.2, §5.1, §5.5 |
| Mobile/Tablet Selected Works hides `<h2 id="works-heading">` and omits all `<dl>` project metrics | `SelectedWorksSection.tsx` | `Animation.md` §6.3, §8.3; `PRODUCT.md` Parity |
| Hero SSR flash → complete disappearance at `~1.88s` → `3.18s` slow settle | `MotionProvider.tsx`, `HeroSection.tsx`, `globals.css` | `Animation.md` §3.1, §7.6, §9.1 |
| Prohibited/out-of-scope features: `CursorRing`, `LiveWibClock`, `.status-pulse`, `CircularStamp`, `.grain-overlay` (`feTurbulence`), `.interlude-ruler`, `CuriosityInterlude`, `ValuePillarsSection`, 5-theme `backdrop-blur-xl` navbar echoing Patawi espresso | `CursorRing.tsx`, `LiveWibClock.tsx`, `CircularStamp.tsx`, `CuriosityInterlude.tsx`, `ValuePillarsSection.tsx`, `Navigation.tsx`, `globals.css` | `PRODUCT.md` Out of Scope & Prohibited Patterns; `Animation.md` §1.2, §3.7, §4.1, §4.4, §12 |
| Artificial ~600ms full-screen blocking route curtain | `RouteTransitionProvider.tsx` | `Animation.md` §3.4F |
| Anchor navigation clips headings behind fixed navbar (`#expertise h2` at `y = -28.7px`) | `ExpertiseSection.tsx`, `AboutSection.tsx`, `Navigation.tsx` | UX & Accessibility |
| Unapproved public `"Audit note:"` / `"PRD"` / `"pending owner upload"` copy | `ExperienceSection.tsx`, `skills.ts`, `VectaArchitectureDiagram.tsx` | `PRODUCT.md` Positioning |

## 4. Technical Conflicts & Performance Issues

- **Competing transforms (§7.2):** `ExpertiseSection` `<li data-skill-sweep className="skill-row">` mixed GSAP `x` scrub with CSS `:hover { transform: translateX(4px) }`; `ExplorationSection` quote mixed ScrollTrigger `opacity`/`letterSpacing` with tab-switch `gsap.fromTo`; Hero CTA mixed `introTl` with `[data-magnetic]`.
- **Competing scroll listeners:** Clicking `/#hash` links fired both `RouteTransitionProvider`'s `scrollIntoView` and `SmoothScrollProvider`'s `lenis.scrollTo`.
- **Layout-thrashing animations (§2.4, §9.2):** Animated `letterSpacing`, `max-width`, `height`, `top`, `padding-left`, `width`, `filter: brightness/blur`, `backgroundColor`; dual per-frame `getBoundingClientRect()` scroll loops (`Navigation` + `ChapterRail`); per-frame React `setState` in `ScrollTrigger.onUpdate`.
- **Asset/typography hygiene:** `hero-concrete.jpg` unoptimized at `644 KB`; `og-cover.png` missing provenance metadata; 14–18 touch targets `< 44px`; `11.5px` tiny text across 8–11 nodes; `HeroSection.tsx:145` `4.4:1` contrast.

## 5. Recommended Corrections (Execution Plan)

1. Remove `lenis`, `SmoothScrollProvider`, `CursorRing`, `LiveWibClock`, `CircularStamp`, `CornerMarks`, `SpotlightCard`, `RollingText`, `ChapterRail`, `CuriosityInterlude`, `ValuePillarsSection`, `.grain-overlay`, and the blocking route curtain.
2. Create `src/lib/motion.ts` with centralized `Animation.md` §2.1–2.3 timing, easing, and distance tokens.
3. Rebuild `MotionProvider.tsx` around clean `once: true` ScrollTrigger choreography with zero competing transforms, zero dead selectors, and proper `prefers-reduced-motion` immediate visibility.
4. Rebuild Hero (`1.0–1.3s` calm non-FOUC entrance, immediate nav, GitHub/LinkedIn access, optimized focal plate without 3D tilt) and Navigation (calm 2-polarity bar, `IntersectionObserver` scroll-spy, `scroll-mt-24` on all anchors).
5. Rebuild all 6 homepage sections with distinct `Animation.md` motion identities (`About` non-pinned editorial reveal, `Selected Works` alternating vertical cinematic reveals with unified mobile/desktop markup & `1.02` hover cap, `Expertise` 4-chunked Tier-1 + sequential categories/dividers + click-only filter, `Experience` desktop+mobile vertical spine + sequenced entries, `Exploration` open calm 3-theme editorial flow, `Certifications` + quiet restrained `Contact`).
6. Update `/projects/vecta` & `/projects/patawi-brewspace` (group `CaseStudyNav` into 3 clear headings, remove draft notes, unify theme).
7. Re-run full verification (`tsc`, `next build`, `impeccable detect` on source + live desktop/mobile URLs, `embed-prompt --scan`, and browser runtime QA) and update Section 6 below with final status.

---

## 6. Final Status (Completed & Verified — `2026-12-29`)

All 6 phases of `Animation.md` §11 and the acceptance criteria in §12 have been implemented and verified live across Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`), and both case-study routes (`/projects/vecta/`, `/projects/patawi-brewspace/`).

### Summary of Completed Corrections
- **Global Motion Foundation:** Added centralized tokens in `src/lib/motion.ts` (§2.1–2.5). Removed `lenis` (`package.json` cleaned), `SmoothScrollProvider`, `CursorRing`, `LiveWibClock`, `CircularStamp`, `CornerMarks`, `SpotlightCard`, `RollingText`, `ChapterRail`, `CuriosityInterlude`, `ValuePillarsSection`, `.grain-overlay`, `.interlude-ruler`, and the 600ms blocking route curtain.
- **Native Vertical Scrolling & Reduced-Motion Safety:** Removed both `280vh`/`240vh` horizontal pinned tracks (fixing the desktop `prefers-reduced-motion: reduce` blackout of Patawi & About 03–05 permanently). Total desktop page height dropped `24.4%` (`13,023px → 9,849px`).
- **One-Shot Section Choreography (`once: true`):** Replaced 28 scrubbed text/card triggers with distinct per-section `once: true` reveals (`Hero` ~1.1s zero-FOUC entrance with immediate Navbar/LCP paint, `About` editorial revelation + stepped ledger, `Selected Works` alternating directional reveals + unified mobile/desktop heading & metrics + `1.02` hover cap, `Expertise` 4-chunked Tier 1 + animated dividers + click-only filter with `.skill-inner` hover isolation, `Experience` desktop+mobile vertical spine & sequenced entries, `Exploration` open 3-theme calm atmospheric layout, `Certifications` & `Contact` quiet restrained closure).
- **Navigation & Copy Hygiene:** Constant-height `68px` 2-polarity bar (`IntersectionObserver` scroll-spy, GPU `translateX`/`scaleX` underline, zero false active mapping, `scroll-mt-20` on all anchors so headings land cleanly at `y = 224–241px`). Removed all internal `"Audit note:"`, `"PRD"`, and `"pending owner upload"` copy from public UI. Added direct GitHub & LinkedIn links in Hero. Grouped `CaseStudyNav` under 3 headings (Vecta) and 2 headings (Patawi).
- **Assets & Touch Hygiene:** Optimized `public/images/editorial/hero-concrete.jpg` (`644 KB → 155 KB`), embedded provenance on all 6 rasters (`impeccable embed-prompt --scan`: `6/6 clean`), and raised all mobile interactive targets to `>= 44px` (`0` violations).

### Verification Results
- `npx.cmd tsc --noEmit` & `npm.cmd run build`: `0` errors, all 5 static routes built cleanly.
- `impeccable detect --json` (source + live `1440×900` + live `390×844`): **`0` quality/contrast/typography/layout defects** (down from `69` desktop / `61` mobile; only 1 intentional editorial italic serif accent on Hero `"Nature."`).
- Live Browser QA (`1440×900`, `768×1024`, `390×844`, `/projects/vecta/`, `/projects/patawi-brewspace/`): `0` JS console errors, `0` horizontal overflow, `0` scroll-up opacity regressions, `0` sub-44px mobile tap targets, `0` clipped anchor headings.

### Unimplemented / Owner-Dependent Items
- **Real Vecta UI screenshots (`Animation.md` §3.4C):** No real desktop/Android UI screenshots exist in `Natvelniel/Vecta`; intentionally not fabricated per `PRD.md` hard factual rules (verified architecture schematic + icon remain in place until supplied by the owner).
- **`metadataBase` production domain:** Intentionally left unset until the owner confirms the final production domain URL.
- **Runtime `emulateMedia({ reducedMotion: "reduce" })`:** Unsupported by the built-in browser sandbox API; verified statically via CSS `@media (prefers-reduced-motion: reduce)` and `gsap.matchMedia()` ensuring all content renders natively in vertical flow without JS.

