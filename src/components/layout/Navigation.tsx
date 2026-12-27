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
];

type BarTheme = "hero" | "light" | "dark" | "teal" | "espresso";

const chapterMeta: Record<string, { num: string; label: string; dark: boolean }> = {
  top: { num: "01", label: "Opening", dark: true },
  about: { num: "02", label: "About", dark: false },
  works: { num: "03", label: "Works", dark: true },
  expertise: { num: "04", label: "Expertise", dark: false },
  experience: { num: "05", label: "Experience", dark: false },
  exploration: { num: "06", label: "Beyond Code", dark: true },
  certifications: { num: "07", label: "Credentials", dark: false },
  contact: { num: "08", label: "Contact", dark: true },
};

const themeBarClasses: Record<Exclude<BarTheme, "hero">, string> = {
  light:
    "max-w-[1080px] h-[56px] rounded-[14px] bg-[#f6f7f3]/92 text-[#101312] backdrop-blur-xl border border-[rgba(16,19,18,0.12)] shadow-[0_10px_30px_-16px_rgba(16,19,18,0.18)]",
  dark:
    "max-w-[1080px] h-[56px] rounded-[14px] bg-[#101312]/96 text-[#eef0ec] backdrop-blur-xl border border-[rgba(238,240,236,0.14)] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.55)]",
  teal:
    "max-w-[1080px] h-[56px] rounded-[14px] bg-[#0a211e]/94 text-[#eef0ec] backdrop-blur-xl border border-[rgba(138,212,188,0.22)] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.52)]",
  espresso:
    "max-w-[1080px] h-[56px] rounded-[14px] bg-[#2c1810]/95 text-[#eef0ec] backdrop-blur-xl border border-[rgba(243,203,165,0.24)] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.55)]",
};

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProject = pathname.startsWith("/projects/");

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const [worksSubTheme, setWorksSubTheme] = useState<"teal" | "espresso">("teal");
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  // Active nav highlight key (maps sub-chapters cleanly to parent nav items)
  const activeNavId = !isHome
    ? isProject
      ? "works"
      : ""
    : activeSection === "exploration"
      ? "experience"
      : activeSection === "certifications"
        ? "contact"
        : activeSection === "top"
          ? ""
          : activeSection;

  const currentTheme: BarTheme = (() => {
    if (!scrolled || menuOpen) return "hero";
    if (!isHome) return "dark";
    if (activeSection === "works") return worksSubTheme;
    return chapterMeta[activeSection]?.dark === false ? "light" : "dark";
  })();

  const isLightBar = currentTheme === "light";
  const isEspresso = currentTheme === "espresso";
  const brandVariant =
    currentTheme === "light"
      ? "light"
      : currentTheme === "teal"
        ? "teal"
        : currentTheme === "espresso"
          ? "espresso"
          : "dark";

  const accentTextClass = isLightBar
    ? "text-[#1c5e4e]"
    : isEspresso
      ? "text-[#f3cba5]"
      : "text-[#8ad4bc]";

  const accentBgClass = isLightBar
    ? "bg-[#1c5e4e]"
    : isEspresso
      ? "bg-[#f3cba5]"
      : "bg-[#8ad4bc]";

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
      left: aRect.left - cRect.left,
      width: aRect.width,
      visible: true,
    });
  }, [activeNavId]);

  useEffect(() => {
    updatePill();
    window.addEventListener("resize", updatePill, { passive: true });
    return () => window.removeEventListener("resize", updatePill);
  }, [updatePill, scrolled, currentTheme]);

  // Deterministic getBoundingClientRect() scroll-spy (immune to tall 280vh sticky tracks)
  useEffect(() => {
    const ids = Object.keys(chapterMeta);
    let rafId = 0;

    function updateScroll() {
      const y = window.scrollY;
      setScrolled(y > 48);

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
          if (rect.top <= probeY) {
            matched = id;
          }
          if (rect.top <= probeY && rect.bottom >= probeY) {
            matched = id;
            break;
          }
        }
        setActiveSection(matched);

        if (matched === "works") {
          const worksEl = document.getElementById("works");
          if (worksEl) {
            const rect = worksEl.getBoundingClientRect();
            const scrollable = Math.max(1, rect.height - window.innerHeight);
            const prog = Math.min(1, Math.max(0, -rect.top / scrollable));
            setWorksSubTheme(prog >= 0.48 ? "espresso" : "teal");
          }
        }
      } else {
        setActiveSection("works");
      }

      rafId = 0;
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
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
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const currentChapter = chapterMeta[activeSection] ?? chapterMeta.top;

  return (
    <header
      data-nav-bar
      className={`fixed left-0 right-0 z-50 transition-[top,padding] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled && !menuOpen ? "top-3 px-3 sm:px-6" : "top-0 px-0"
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden transition-[max-width,height,border-radius,background-color,border-color,box-shadow,color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          currentTheme !== "hero"
            ? themeBarClasses[currentTheme]
            : menuOpen
              ? "max-w-[1440px] h-[72px] rounded-none bg-[#101312] text-[#eef0ec] border-b border-[rgba(238,240,236,0.14)]"
              : "max-w-[1440px] h-[72px] rounded-none bg-transparent text-[#eef0ec] border-b border-transparent"
        }`}
      >
        <div className="flex h-full items-center justify-between px-4 sm:px-5 lg:px-6">
          {/* Custom monogram brand mark + compact live chapter context */}
          <div className="flex items-center gap-3.5 min-w-0">
            <TransitionLink
              href="/"
              transitionLabel="The Curious Builder"
              className={`group btn-press inline-flex min-h-[40px] items-center gap-2.5 text-[14px] sm:text-[15px] font-semibold tracking-[-0.015em] whitespace-nowrap ${
                isLightBar ? "text-[#101312]" : "text-[#eef0ec]"
              }`}
            >
              <BrandMark
                size={26}
                variant={brandVariant}
                className="transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:-rotate-3"
              />
              <RollingText label={profile.brand} accentClass={accentTextClass} />
            </TransitionLink>

            {isHome && scrolled && !menuOpen && (
              <span
                aria-hidden="true"
                className={`hidden lg:inline-flex items-center gap-2 border-l pl-3.5 font-mono text-[11.5px] tabular-nums transition-colors duration-[260ms] ${
                  isLightBar
                    ? "border-[rgba(16,19,18,0.14)] text-[#1c5e4e]"
                    : isEspresso
                      ? "border-[rgba(243,203,165,0.2)] text-[#f3cba5]"
                      : "border-[rgba(238,240,236,0.16)] text-[#8ad4bc]"
                }`}
              >
                <span>{currentChapter.num}</span>
                <span className="font-sans text-[12px] font-medium tracking-[0.01em] opacity-85">
                  {activeSection === "works"
                    ? worksSubTheme === "espresso"
                      ? "Patawi"
                      : "Vecta"
                    : currentChapter.label}
                </span>
              </span>
            )}
          </div>

          {/* Desktop nav with recessed subtle tray & smooth sliding pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center"
          >
            <div
              ref={navContainerRef}
              className={`relative flex items-center gap-0.5 rounded-[10px] p-1 transition-colors duration-[300ms] ${
                currentTheme === "hero"
                  ? "bg-transparent"
                  : isLightBar
                    ? "bg-[rgba(16,19,18,0.045)]"
                    : isEspresso
                      ? "bg-[rgba(243,203,165,0.08)]"
                      : "bg-[rgba(238,240,236,0.06)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 top-1 bottom-1 rounded-[7px] transition-[transform,width,opacity,background-color] duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isLightBar
                    ? "bg-[#101312]"
                    : isEspresso
                      ? "bg-[#f3cba5]"
                      : "bg-[#eef0ec]"
                }`}
                style={{
                  transform: `translateX(${pillStyle.left}px)`,
                  width: `${pillStyle.width}px`,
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
                    className={`relative z-10 inline-flex min-h-[34px] items-center rounded-[7px] px-3.5 text-[13px] font-medium transition-colors duration-[220ms] ${
                      isActive
                        ? isLightBar
                          ? "text-[#eef0ec]"
                          : isEspresso
                            ? "text-[#2c1810]"
                            : "text-[#101312]"
                        : isLightBar
                          ? "text-[#444c47] hover:text-[#101312]"
                          : isEspresso
                            ? "text-[#e0c6ad] hover:text-[#eef0ec]"
                            : "text-[#b2b8b3] hover:text-[#eef0ec]"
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
                        accentClass={
                          isActive
                            ? isLightBar
                              ? "text-[#8ad4bc]"
                              : isEspresso
                                ? "text-[#2c1810]"
                                : "text-[#1c5e4e]"
                            : accentTextClass
                        }
                      />
                    </span>
                  </TransitionLink>
                );
              })}
            </div>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className={`btn-press inline-flex md:hidden min-h-[42px] min-w-[42px] items-center justify-center rounded-[9px] ${
              isLightBar
                ? "text-[#101312] hover:bg-[rgba(16,19,18,0.06)]"
                : "text-[#eef0ec] hover:bg-[rgba(238,240,236,0.08)]"
            }`}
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

        {/* Hairline reading progress rail clipped inside rounded bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-transparent"
        >
          <div
            ref={progressRef}
            className={`h-full origin-left transition-colors duration-[300ms] ${accentBgClass}`}
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Mobile Full-Height Editorial Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="drawer-enter md:hidden min-h-[calc(100svh-72px)] bg-[#101312] px-6 py-10 flex flex-col justify-between"
        >
          <ul className="border-t border-[rgba(238,240,236,0.14)]">
            {navItems.map((item, idx) => {
              const isActive = activeNavId === item.id;
              return (
                <li
                  key={item.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="drawer-item"
                >
                  <TransitionLink
                    href={item.href}
                    transitionLabel="The Curious Builder"
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex min-h-[64px] items-center justify-between border-b border-[rgba(238,240,236,0.12)] px-1 text-2xl font-bold tracking-[-0.02em] transition-colors duration-[180ms] ${
                      isActive
                        ? "text-[#8ad4bc]"
                        : "text-[#eef0ec] hover:text-[#8ad4bc]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[12px] font-medium tabular-nums text-[#8f9891]">
                      {item.num}
                    </span>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>

          <div className="space-y-4 pt-8 border-t border-[rgba(238,240,236,0.12)]">
            <a
              href={`mailto:${profile.email}`}
              className="block text-[15px] font-medium text-[#8ad4bc] break-all"
            >
              {profile.email}
            </a>
            <div className="flex items-center gap-6 text-sm text-[#b2b8b3]">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#eef0ec]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#eef0ec]"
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
