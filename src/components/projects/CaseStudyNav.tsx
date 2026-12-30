"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/ui/RouteTransitionProvider";

export interface CaseStudySectionGroup {
  heading: string;
  items: {
    id: string;
    label: string;
  }[];
}

interface CaseStudyNavProps {
  groups: CaseStudySectionGroup[];
  nextProject: {
    href: string;
    title: string;
    category: string;
  };
}

export function CaseStudyNav({ groups, nextProject }: CaseStudyNavProps) {
  const flatSections = groups.flatMap((g) => g.items);
  const [activeId, setActiveId] = useState(flatSections[0]?.id ?? "");

  useEffect(() => {
    const els = flatSections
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  return (
    <aside className="lg:col-span-3">
      <div className="lg:sticky lg:top-24 space-y-8">
        <TransitionLink
          href="/#works"
          className="btn-press inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#f5f5f3] editorial-link decoration-[#c8cdd4] hover:text-[#c8cdd4]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </TransitionLink>

        {/* Grouped sidebar navigation */}
        <nav
          aria-label="Case study sections"
          className="hidden lg:block space-y-6 border-t border-[rgba(200,205,212,0.14)] pt-5"
        >
          {groups.map((group) => (
            <div key={group.heading}>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#c8cdd4]">
                {group.heading}
              </p>
              <ul className="mt-2 space-y-1 text-[14px]">
                {group.items.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`block py-1.5 transition-[color,transform] duration-[200ms] ease-out ${
                          isActive
                            ? "translate-x-1.5 font-semibold text-[#f5f5f3]"
                            : "text-[#9299a3] hover:translate-x-1 hover:text-[#f5f5f3]"
                        }`}
                      >
                        {section.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="hidden lg:block border-t border-[rgba(200,205,212,0.14)] pt-5">
          <p className="text-[12px] uppercase tracking-[0.08em] text-[#9299a3]">
            Next Project
          </p>
          <TransitionLink
            href={nextProject.href}
            className="btn-press mt-2 inline-flex min-h-[44px] items-center gap-2 text-[16px] font-bold text-[#f5f5f3] hover:text-[#c8cdd4]"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
          </TransitionLink>
          <p className="text-[13px] text-[#9299a3]">{nextProject.category}</p>
        </div>
      </div>
    </aside>
  );
}
