# The Curious Builder

Personal portfolio website for **Nathaniel Christian Susanto** — Information Systems student (Data Analytics concentration) at Universitas Kristen Duta Wacana (UKDW), Yogyakarta.

## Stack

- **Next.js 16** (App Router, static export `output: "export"`, `trailingSlash: true`)
- **React 19** + **TypeScript 5**
- **Tailwind CSS v4**
- **GSAP + ScrollTrigger** (`prefers-reduced-motion` aware)
- **Lucide React**

## Commands (Windows PowerShell)

Use `npm.cmd` if PowerShell execution policy blocks `npm.ps1`:

```powershell
npm.cmd install
npm.cmd run dev        # local dev server
npx.cmd tsc --noEmit   # strict TypeScript check
npm.cmd run build      # static production build -> ./out
```

## Routes

- `/` — Homepage (Hero, About & Exploration, Selected Works, Expertise, Experience & Leadership, Beyond Code, Certifications, Contact, Footer)
- `/projects/vecta/` — Vecta case study
- `/projects/patawi-brewspace/` — Patawi BrewSpace case study
- `/404.html` — Custom editorial 404 page

## Key Documentation

- [PRD.md](./PRD.md) — Product requirements & integrity rules
- [CONTENT_VERIFICATION.md](./CONTENT_VERIFICATION.md) — Verified facts, source discrepancies & open owner items
- [PRODUCT.md](./PRODUCT.md) — Durable product context
- [DESIGN.md](./DESIGN.md) — Built visual system tokens & motion specification
- [docs/design-foundation.md](./docs/design-foundation.md) — Phase 3 design foundation specification
