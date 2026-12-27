"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

interface CaseStudySectionLink {
  id: string;
  label: string;
}

interface CaseStudyNavProps {
  sections: CaseStudySectionLink[];
  nextProject: {
    href: string;
    title: string;
    category: string;
  };
}

export function CaseStudyNav({ sections, nextProject }: CaseStudyNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.25, 0.6] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <aside className="lg:col-span-3">
      <div className="lg:sticky lg:top-28 space-y-8">
        <TransitionLink
          href="/#works"
          transitionLabel="The Curious Builder"
          className="btn-press inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#101312] editorial-link decoration-[#1c5e4e] hover:text-[#1c5e4e]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </TransitionLink>

        <nav
          aria-label="Case study sections"
          className="hidden lg:block border-t border-[rgba(16,19,18,0.16)] pt-5"
        >
          <ul className="space-y-1.5 text-[14px]">
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={`block py-1.5 transition-[color,transform] duration-[200ms] ease-out ${
                      isActive
                        ? "translate-x-1.5 font-semibold text-[#1c5e4e]"
                        : "text-[#444c47] hover:translate-x-1 hover:text-[#101312]"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block border-t border-[rgba(16,19,18,0.16)] pt-5">
          <p className="text-[12px] uppercase tracking-[0.08em] text-[#444c47]">
            Next Project
          </p>
          <TransitionLink
            href={nextProject.href}
            transitionLabel={nextProject.title}
            className="btn-press mt-2 inline-flex items-center gap-2 text-[16px] font-bold text-[#101312] hover:text-[#1c5e4e]"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
          </TransitionLink>
          <p className="mt-1 text-[13px] text-[#444c47]">
            {nextProject.category}
          </p>
        </div>
      </div>
    </aside>
  );
}
