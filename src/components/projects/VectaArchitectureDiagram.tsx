"use client";

import { useState, type PointerEvent } from "react";
import { ChevronDown } from "lucide-react";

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
      "SQLite WAL (migrations 001–009) storing vacancies, match scores, master CV, and application pipeline.",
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

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`,
    );
  }

  return (
    <div
      data-vecta-diagram
      onPointerMove={handlePointerMove}
      className="vecta-sheen-card relative overflow-hidden rounded-[14px] bg-[#0e2623] p-4 sm:p-5 border border-[rgba(138,212,188,0.22)] transition-colors duration-[320ms] hover:border-[rgba(138,212,188,0.42)]"
    >
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[rgba(138,212,188,0.16)] pb-4">
        <div className="flex items-center gap-3.5">
          <img
            src="/images/vecta/app-icon.png"
            alt="Vecta application icon"
            className="h-9 w-9 object-contain transition-transform duration-[320ms] hover:scale-105"
          />
          <div>
            <p className="text-[15px] font-semibold text-[#eef0ec]">
              Vecta Core Architecture
            </p>
            <p className="font-mono text-[12px] text-[#8ad4bc]">
              Interactive inspector · v0.5.2
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block font-mono text-[12px] text-[#a9c2bc]">
          MIT License
        </span>
      </div>

      <ol className="relative z-10 mt-3 divide-y divide-[rgba(138,212,188,0.1)]">
        {nodes.map((node, index) => {
          const isOpen = index === selectedIndex;
          return (
            <li key={node.label}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setSelectedIndex(index)}
                className={`w-full rounded-[9px] px-3 py-2 text-left transition-colors duration-[220ms] ease-out ${
                  isOpen
                    ? "bg-[#153430]"
                    : "bg-transparent hover:bg-[#122e2a]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`font-mono text-[12px] font-medium tabular-nums pt-0.5 shrink-0 ${
                        isOpen ? "text-[#8ad4bc]" : "text-[#8eb2aa]"
                      }`}
                    >
                      {node.num}
                    </span>
                    <div>
                      <p className="text-[14.5px] font-semibold text-[#eef0ec]">
                        {node.label}
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#c6d6d2]">
                        {node.detail}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#8ad4bc] transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180" : "rotate-0 opacity-60"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="accordion-grid"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div className="accordion-inner">
                    <div className="mt-2.5 pl-8 pr-2 space-y-1.5 border-t border-[rgba(138,212,188,0.2)] pt-2.5">
                      <p className="font-mono text-[11.5px] text-[#8ad4bc]">
                        {node.files}
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-[#c6d6d2]">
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

      <p className="relative z-10 mt-3 border-t border-[rgba(138,212,188,0.14)] pt-3 text-[12px] leading-relaxed text-[#9eb8b2]">
        Verified source schematic. Desktop &amp; Android UI screenshots pending owner upload.
      </p>
    </div>
  );
}
