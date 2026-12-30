"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

/**
 * Floating editorial navigation (PRD Section 5.2).
 * Adapts smoothly between light (Milky White) and dark (Deep Charcoal) chapters.
 * Serves as the sole backdrop-blur element on the page to maintain visual restraint.
 */
export function Navigation() {
  const { activeId, navSurface } = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const isDark = navSurface === "dark";

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleMobileLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-5">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "pointer-events-auto flex w-full max-w-[820px] items-center justify-between gap-2 rounded-[var(--radius-pill)] border px-3 py-2 backdrop-blur-md transition-[background-color,border-color,color,box-shadow] duration-300 [transition-timing-function:var(--ease-decel)] md:w-auto md:gap-3 md:px-3.5",
            isDark
              ? "border-[var(--rule-dark)] bg-[#1C2420]/92 text-[var(--surface-milky)] shadow-[var(--shadow-nav-dark)]"
              : "border-[var(--rule-light)] bg-[#F5F5EF]/94 text-[var(--ink-primary)] shadow-[var(--shadow-nav-light)]"
          )}
        >
          {/* Brand Anchor */}
          <a
            href="#hero"
            className="flex min-h-[40px] items-center gap-2 rounded-[var(--radius-pill)] px-3 text-sm font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors"
            aria-label={`${PROFILE.brand}, back to top`}
          >
            <span
              aria-hidden="true"
              className={cn(
                "inline-block h-2.5 w-2.5 rounded-[2px] transition-colors duration-300",
                isDark ? "bg-[var(--ink-forest-dark)]" : "bg-[var(--accent-forest)]"
              )}
            />
            <span className="font-display text-[1.15rem] font-normal tracking-normal leading-none">
              The Curious Builder
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "inline-flex min-h-[38px] items-center rounded-[var(--radius-pill)] px-3.5 text-[0.8125rem] font-semibold transition-[background-color,color] duration-200",
                      active
                        ? isDark
                          ? "bg-[var(--surface-milky)] text-[var(--surface-charcoal)]"
                          : "bg-[var(--surface-charcoal)] text-[var(--surface-milky)]"
                        : isDark
                          ? "text-[var(--ink-inverse-muted)] hover:bg-[var(--surface-milky)]/10 hover:text-[var(--surface-milky)]"
                          : "text-[var(--ink-muted)] hover:bg-[var(--surface-charcoal)]/6 hover:text-[var(--ink-primary)]"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-pill)] transition-colors md:hidden",
              isDark
                ? "text-[var(--surface-milky)] hover:bg-[var(--surface-milky)]/10"
                : "text-[var(--ink-primary)] hover:bg-[var(--surface-charcoal)]/8"
            )}
          >
            {menuOpen ? (
              <X aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Compact Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 flex items-start justify-center bg-[#1C2420]/45 px-4 pt-24 md:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMenuOpen(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <div className="max-h-[calc(100svh-7.5rem)] w-full max-w-[420px] overflow-y-auto overscroll-contain rounded-[20px] border border-[var(--rule-light)] bg-[var(--surface-milky)] p-5 shadow-[var(--shadow-nav-light)]">
            <ul className="flex flex-col divide-y divide-[var(--rule-light)]">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={handleMobileLinkClick}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "flex min-h-[52px] items-center justify-between px-2 py-3 text-base font-medium transition-colors",
                        active
                          ? "font-semibold text-[var(--ink-forest-light)]"
                          : "text-[var(--ink-primary)] hover:text-[var(--ink-forest-light)]"
                      )}
                    >
                      <span className="font-display text-2xl font-normal">{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--accent-forest)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
