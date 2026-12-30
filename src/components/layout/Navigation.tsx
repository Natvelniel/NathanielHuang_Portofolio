"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";
import { RollingText } from "@/components/ui/RollingText";
import { BrandMark } from "@/components/ui/BrandMark";

const navItems = [
  { id: "about", label: "About", href: "/#about", num: "02" },
  { id: "works", label: "Works", href: "/#works", num: "03" },
  { id: "expertise", label: "Expertise", href: "/#expertise", num: "04" },
  { id: "experience", label: "Experience", href: "/#experience", num: "05" },
  { id: "contact", label: "Contact", href: "/#contact", num: "08" },
] as const;

const chapterMeta: Record<string, { num: string; label: string }> = {
  top: { num: "01", label: "Opening" },
  about: { num: "02", label: "About" },
  works: { num: "03", label: "Works" },
  expertise: { num: "04", label: "Expertise" },
  experience: { num: "05", label: "Experience" },
  exploration: { num: "06", label: "Beyond Code" },
  certifications: { num: "07", label: "Credentials" },
  contact: { num: "08", label: "Contact" },
};

const navIdSet = new Set<string>(navItems.map((i) => i.id));

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProject = pathname.startsWith("/projects/");

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const [worksSubLabel, setWorksSubLabel] = useState<"Vecta" | "Patawi">("Vecta");
  const [menuOpen, setMenuOpen] = useState(false);

  const progressRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const prevSectionRef = useRef("top");
  const prevSubRef = useRef<"Vecta" | "Patawi">("Vecta");
  const prevScrolledRef = useRef(false);

  const [pillStyle, setPillStyle] = useState({
    x: 0,
    scaleX: 0,
    visible: false,
  });

  const activeNavId = !isHome
    ? isProject
      ? "works"
      : ""
    : navIdSet.has(activeSection)
      ? activeSection
      : "";

  const updatePill = useCallback(() => {
    const container = navContainerRef.current;
    const activeEl = activeNavId ? linkRefs.current[activeNavId] : null;
    if (!container || !activeEl) {
      setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const cRect = container.getBoundingClientRect();
    const aRect = activeEl.getBoundingClientRect();
    setPillStyle({
      x: aRect.left - cRect.left,
      scaleX: cRect.width > 0 ? aRect.width / cRect.width : 0,
      visible: true,
    });
  }, [activeNavId]);

  useEffect(() => {
    updatePill();
    window.addEventListener("resize", updatePill, { passive: true });
    return () => window.removeEventListener("resize", updatePill);
  }, [updatePill, scrolled]);

  useEffect(() => {
    const ids = Object.keys(chapterMeta);
    let rafId = 0;

    function updateScroll() {
      const y = window.scrollY;
      const nextScrolled = y > 48;
      if (nextScrolled !== prevScrolledRef.current) {
        prevScrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (isHome) {
        const probeY = Math.min(window.innerHeight * 0.34, 300);
        let matched = "top";
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) matched = id;
          if (rect.top <= probeY && rect.bottom >= probeY) {
            matched = id;
            break;
          }
        }
        if (matched !== prevSectionRef.current) {
          prevSectionRef.current = matched;
          setActiveSection(matched);
        }

        if (matched === "works") {
          const worksEl = document.getElementById("works");
          if (worksEl) {
            const rect = worksEl.getBoundingClientRect();
            const scrollable = Math.max(1, rect.height - window.innerHeight);
            const prog = Math.min(1, Math.max(0, -rect.top / scrollable));
            const nextSub: "Vecta" | "Patawi" = prog >= 0.46 ? "Patawi" : "Vecta";
            if (nextSub !== prevSubRef.current) {
              prevSubRef.current = nextSub;
              setWorksSubLabel(nextSub);
            }
          }
        }
      } else if (prevSectionRef.current !== "works") {
        prevSectionRef.current = "works";
        setActiveSection("works");
      }

      rafId = 0;
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    }

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const currentChapter = chapterMeta[activeSection] ?? chapterMeta.top;
  const chapterDisplay = !isHome
    ? pathname.includes("patawi")
      ? "Patawi"
      : pathname.includes("vecta")
        ? "Vecta"
        : "Case Study"
    : activeSection === "works"
      ? worksSubLabel
      : currentChapter.label;

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-[top,padding] duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled && !menuOpen ? "top-3 px-3 sm:px-6" : "top-0 px-0"
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden transition-[max-width,height,border-radius,background-color,box-shadow] duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled && !menuOpen
            ? "max-w-[1120px] h-[60px] rounded-[14px] nav-glass text-[#f5f5f3]"
            : menuOpen
              ? "max-w-[1440px] h-[72px] rounded-none bg-[#08090a] text-[#f5f5f3] border-b border-[oklch(1_0_0/0.1)]"
              : "max-w-[1440px] h-[72px] rounded-none bg-transparent text-[#f5f5f3] border-b border-transparent"
        }`}
      >
        <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-7">
          <div className="flex items-center gap-3.5 min-w-0">
            <TransitionLink
              href="/"
              transitionLabel="The Curious Builder"
              className="group btn-press inline-flex min-h-[44px] items-center gap-2.5 text-[14px] sm:text-[15px] font-semibold tracking-[-0.015em] text-[#f5f5f3] whitespace-nowrap"
            >
              <BrandMark
                size={26}
                className="transition-transform duration-[300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:-rotate-3"
              />
              <RollingText label={profile.brand} accentClass="text-[#c8cdd4]" />
            </TransitionLink>

            {scrolled && !menuOpen && (
              <span
                aria-hidden="true"
                className="hidden lg:inline-flex items-center gap-2 border-l border-[rgba(200,205,212,0.16)] pl-3.5 font-mono text-[12px] tabular-nums text-[#c8cdd4]"
              >
                <span>{currentChapter.num}</span>
                <span className="font-sans text-[12px] font-medium text-[#9299a3]">
                  {chapterDisplay}
                </span>
              </span>
            )}
          </div>

          {/* Desktop nav with GPU transform-only Chalk White pill */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center">
            <div
              ref={navContainerRef}
              className={`relative flex items-center gap-0.5 rounded-[10px] p-1 transition-colors duration-[280ms] ${
                scrolled
                  ? "bg-[oklch(1_0_0/0.045)]"
                  : "bg-transparent"
              }`}
            >
              {/* Concentric inner pill: outer 10px - 4px padding = 6px */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-1 bottom-1 origin-left rounded-[6px] bg-[#f5f5f3] transition-[transform,opacity] duration-[300ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${pillStyle.x}px) scaleX(${pillStyle.scaleX})`,
                  opacity: pillStyle.visible ? 1 : 0,
                }}
              />

              {navItems.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <TransitionLink
                    key={item.id}
                    href={item.href}
                    transitionLabel="The Curious Builder"
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 inline-flex min-h-[38px] items-center rounded-[7px] px-3.5 text-[13.5px] font-medium transition-colors duration-[200ms] ${
                      isActive
                        ? "text-[#08090a]"
                        : "text-[#9299a3] hover:text-[#f5f5f3]"
                    }`}
                  >
                    <span
                      ref={(el) => {
                        const anchor = el?.closest("a") as HTMLAnchorElement | null;
                        if (anchor) linkRefs.current[item.id] = anchor;
                      }}
                    >
                      <RollingText
                        label={item.label}
                        accentClass={isActive ? "text-[#08090a]" : "text-[#f5f5f3]"}
                      />
                    </span>
                  </TransitionLink>
                );
              })}
            </div>
          </nav>

          {/* Mobile menu button (>= 44x44px) */}
          <button
            type="button"
            className="btn-press inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] text-[#f5f5f3] hover:bg-[rgba(200,205,212,0.08)]"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="icon-swap-slot h-5 w-5" aria-hidden="true">
              <Menu
                className={`h-5 w-5 icon-swap-layer ${
                  menuOpen ? "icon-swap-inactive" : "icon-swap-active"
                }`}
              />
              <X
                className={`h-5 w-5 icon-swap-layer ${
                  menuOpen ? "icon-swap-active" : "icon-swap-inactive"
                }`}
              />
            </span>
          </button>
        </div>

        {/* Reading progress titanium hairline clipped inside bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-transparent"
        >
          <div
            ref={progressRef}
            className="h-full origin-left bg-[#c8cdd4]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="drawer-enter md:hidden min-h-[calc(100svh-72px)] overflow-y-auto overscroll-contain bg-[#08090a] px-6 py-10 flex flex-col justify-between"
        >
          <ul className="border-t border-[rgba(200,205,212,0.14)]">
            {navItems.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <li key={item.id}>
                  <TransitionLink
                    href={item.href}
                    transitionLabel="The Curious Builder"
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex min-h-[60px] items-center justify-between border-b border-[rgba(200,205,212,0.12)] px-1 text-2xl font-bold tracking-[-0.02em] transition-colors duration-[180ms] ${
                      isActive
                        ? "text-[#f5f5f3]"
                        : "text-[#9299a3] hover:text-[#f5f5f3]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[12px] font-medium tabular-nums text-[#c8cdd4]">
                      {item.num}
                    </span>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>

          <div className="space-y-4 pt-8 border-t border-[rgba(200,205,212,0.12)]">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#c8cdd4] break-all"
            >
              {profile.email}
            </a>
            <div className="flex items-center gap-6 text-sm text-[#9299a3]">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[#f5f5f3]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[#f5f5f3]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
