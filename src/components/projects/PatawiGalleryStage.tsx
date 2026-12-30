"use client";

import { useState } from "react";

const lines = [
  {
    id: "fijne",
    name: "Fijne Dag",
    meta: "Premium Espresso Blend · 6 SKUs · 200g, 500g, 1kg",
    detail: "Medium roast, House Blend line verified live in Patawi BrewSpace catalog.",
    src: "/images/patawi/fijne-dag.jpg",
    alt: "Patawi Coffee Roastery Fijne Dag packaging photography",
  },
  {
    id: "mazzel",
    name: "Mazzel Dragger",
    meta: "Komersial Espresso Blend · 6 SKUs · 1kg",
    detail: "Medium-Dark roast, Commercial Blend line designed for cafe volume.",
    src: "/images/patawi/mazzel-dragger.jpg",
    alt: "Patawi Coffee Roastery Mazzel Dragger packaging photography",
  },
  {
    id: "robusta",
    name: "Robusta",
    meta: "Natural Process · 2 SKUs · 200g, 500g, 1kg",
    detail: "Fine Robusta Temanggung & Komersial Robusta verified in live catalog.",
    src: "/images/patawi/robusta.jpg",
    alt: "Patawi Coffee Roastery Robusta packaging photography",
  },
] as const;

export function PatawiGalleryStage() {
  const [selectedId, setSelectedId] = useState<string>(lines[0].id);
  const activeLine = lines.find((line) => line.id === selectedId) ?? lines[0];

  return (
    <div>
      {/* Monochrome gallery pedestals with pure white 1px inset image outlines & uncropped object-top */}
      <div
        className="relative grid grid-cols-1 gap-4 sm:grid-cols-3"
        role="group"
        aria-label="Inspect Patawi coffee product lines"
      >
        <div
          data-patawi-beam
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-6 left-0 z-20 w-1/3 opacity-0 will-change-transform"
          style={{
            background:
              "linear-gradient(105deg, transparent 0%, rgba(245, 245, 243, 0.14) 50%, transparent 100%)",
            filter: "blur(18px)",
          }}
        />
        {lines.map((line, index) => {
          const isSelected = line.id === selectedId;
          return (
            <div key={line.id} data-patawi-card={index} className="will-change-[transform,clip-path]">
              <button
                type="button"
                onClick={() => setSelectedId(line.id)}
                aria-pressed={isSelected}
                className={`group w-full text-left overflow-hidden rounded-[12px] bg-[#121417] border transition-[transform,opacity,border-color,box-shadow] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isSelected
                    ? "border-[oklch(1_0_0/0.24)] opacity-100 scale-100 shadow-[0_24px_54px_-22px_rgba(0,0,0,0.85)]"
                    : "border-transparent opacity-55 scale-[0.965] shadow-[0_0_0_1px_oklch(1_0_0/0.07)] hover:opacity-95"
                }`}
              >
                <div className="aspect-square overflow-hidden bg-[#181b20]">
                  <img
                    src={line.src}
                    width={600}
                    height={600}
                    alt={line.alt}
                    loading="lazy"
                    className="content-image-frame h-full w-full object-cover object-top transition-transform duration-[420ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex min-h-[44px] items-center justify-between px-3.5 py-2.5">
                  <span
                    className={`text-[13px] font-semibold ${
                      isSelected ? "text-[#f5f5f3]" : "text-[#9299a3]"
                    }`}
                  >
                    {line.name}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      <div
        key={activeLine.id}
        className="caption-swap mt-6 border-t border-[oklch(1_0_0/0.1)] pt-4"
      >
        <p className="text-[13.5px] font-medium text-[#f5f5f3]">
          {activeLine.name}:{" "}
          <span className="text-[#c8cdd4]">{activeLine.meta}</span>
        </p>
        <p className="mt-1 max-w-[60ch] text-[12.5px] leading-relaxed text-[#9299a3] text-pretty">
          {activeLine.detail} Packaging photography from Natvelniel/PatawiBrewspace.
        </p>
      </div>
    </div>
  );
}
