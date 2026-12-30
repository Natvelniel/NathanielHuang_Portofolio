"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface ArchNode {
  num: string;
  label: string;
  detail: string;
  files: string;
  tradeoff: string;
}

const nodes: ArchNode[] = [
  {
    num: "01",
    label: "Inputs & Discovery",
    detail:
      "6 native Rust portals (JobStreet, LinkedIn, Kalibrr, Dealls, Karirhub, Remotive) plus PDF CV import.",
    files: "core/native_scraper/portals/*.rs · core/cv_import.rs",
    tradeoff:
      "Bounded concurrent pool (max 4 workers) with per-portal circuit breakers. Python/FastAPI worker (Glints, Indeed) stays optional.",
  },
  {
    num: "02",
    label: "Pure-Rust Intelligence",
    detail:
      "vecta-taxonomy (23 domains · 917 skills · 238 roles) paired with vecta-neural INT8 offline embeddings.",
    files: "crates/vecta-taxonomy/ · crates/vecta-neural/ · shared/taxonomy/",
    tradeoff:
      "Eliminates C++ ONNX Runtime and Python setup so core matching cross-compiles cleanly for Android arm64-v8a.",
  },
  {
    num: "03",
    label: "Local Persistence",
    detail:
      "SQLite WAL (migrations 001 to 009) storing vacancies, match scores, master CV, and application pipeline.",
    files: "core/db.rs · shared/migrations/ · core/keychain.rs",
    tradeoff:
      "All career data remains local on-device. Optional Gemini API keys stay in the OS Credential Manager rather than SQLite.",
  },
  {
    num: "04",
    label: "Outputs & Optional AI",
    detail:
      "Embedded Typst ATS PDF export, 0-token local learning roadmap, and STAR interview prep (+ optional BYOK Gemini).",
    files: "core/cv_export.rs · shared/templates/ats_classic.typ · core/gemini.rs",
    tradeoff:
      "Embeds Liberation Sans directly for deterministic PDF layout offline; generative workflows activate only with user-supplied keys.",
  },
];

export function VectaArchitectureDiagram() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    /* Concentric radii: outer 14px (surface-elevated), inner padding 16px, child rows 8px */
    <SpotlightCard
      as="div"
      tone="elevated"
      className="surface-elevated p-4 sm:p-5"
    >
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[oklch(1_0_0/0.09)] pb-3.5">
        <div className="flex items-center gap-3.5">
          <img
            src="/images/vecta/app-icon.png"
            width={36}
            height={36}
            alt="Vecta application icon"
            className="h-9 w-9 object-contain"
          />
          <div>
            <p className="text-[15px] font-semibold text-[#f5f5f3]">
              Vecta Core Architecture
            </p>
            <p className="font-mono text-[12px] text-[#9299a3]">
              Architecture inspector · v0.5.2
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block font-mono text-[12px] text-[#9299a3]">
          MIT License
        </span>
      </div>

      <ol className="relative z-10 mt-3 space-y-1">
        {nodes.map((node, index) => {
          const isOpen = index === selectedIndex;
          return (
            <li key={node.label} data-vecta-node={index} className="relative will-change-transform">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setSelectedIndex(index)}
                className={`w-full min-h-[44px] rounded-[8px] px-3 py-2.5 text-left transition-colors duration-[220ms] ease-out ${
                  isOpen
                    ? "bg-[oklch(1_0_0/0.07)] border border-[oklch(1_0_0/0.14)]"
                    : "bg-transparent border border-transparent hover:bg-[oklch(1_0_0/0.04)]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 font-mono text-[12px] font-medium tabular-nums shrink-0 ${
                        isOpen ? "text-[#f5f5f3]" : "text-[#9299a3]"
                      }`}
                    >
                      {node.num}
                    </span>
                    <div>
                      <p className="text-[14.5px] font-semibold text-[#f5f5f3]">
                        {node.label}
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#9299a3] text-pretty">
                        {node.detail}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#c8cdd4] transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180" : "rotate-0 opacity-60"
                    }`}
                    strokeWidth={1.75}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="accordion-grid"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div className="accordion-inner">
                    <div className="mt-2.5 pl-7 pr-2 space-y-1.5 border-t border-[oklch(1_0_0/0.1)] pt-2.5">
                      <p className="font-mono text-[12px] text-[#c8cdd4] break-all">
                        {node.files}
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-[#c8cdd4]/90 text-pretty">
                        {node.tradeoff}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="relative z-10 mt-3 border-t border-[oklch(1_0_0/0.08)] pt-2.5 text-[12px] leading-relaxed text-[#9299a3]">
        Source-verified architecture schematic · Natvelniel/Vecta v0.5.2.
      </p>
    </SpotlightCard>
  );
}
