"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

const navItems = [
  { id: "about", label: "About", href: "/#about" },
  { id: "works", label: "Works", href: "/#works" },
  { id: "expertise", label: "Expertise", href: "/#expertise" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProject = pathname.startsWith("/projects/");

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    function updateScroll() {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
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
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveId(isProject ? "works" : "");
      return;
    }

    const ids = navItems.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, isProject]);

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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-[240ms] ${
        scrolled || menuOpen
          ? "bg-[#101312] border-b border-[rgba(238,240,236,0.14)]"
          : "bg-[#101312]/90 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <TransitionLink
          href="/"
          transitionLabel="The Curious Builder"
          className="btn-press inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#eef0ec]"
        >
          <span
            className="inline-block h-2 w-2 bg-[#8ad4bc] transition-transform duration-[280ms] hover:rotate-45"
            aria-hidden="true"
          />
          <span>{profile.brand}</span>
        </TransitionLink>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <TransitionLink
                key={item.id}
                href={item.href}
                transitionLabel="The Curious Builder"
                aria-current={isActive ? "true" : undefined}
                className={`btn-press inline-flex min-h-[40px] items-center px-3.5 text-[14px] font-medium ${
                  isActive
                    ? "bg-[#eef0ec] text-[#101312]"
                    : "text-[#b2b8b3] hover:text-[#eef0ec]"
                }`}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        <button
          type="button"
          className="btn-press inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center text-[#eef0ec]"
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

      {/* Live reading progress rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full origin-left bg-[#8ad4bc]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="drawer-enter md:hidden border-t border-[rgba(238,240,236,0.14)] bg-[#101312] px-5 py-6"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <TransitionLink
                    href={item.href}
                    transitionLabel="The Curious Builder"
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex min-h-[48px] items-center justify-between border-b border-[rgba(238,240,236,0.08)] px-2 text-lg font-medium transition-colors duration-[180ms] ${
                      isActive
                        ? "text-[#8ad4bc]"
                        : "text-[#eef0ec] hover:text-[#8ad4bc]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 bg-[#8ad4bc]" aria-hidden="true" />
                    )}
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
