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
];

export function PatawiGalleryStage() {
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const activeLine = lines.find((line) => line.id === focusedId) ?? lines[0];

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {lines.map((line, index) => {
          const isFocused = focusedId === null || focusedId === line.id;
          return (
            <button
              key={line.id}
              type="button"
              onClick={() =>
                setFocusedId((prev) => (prev === line.id ? null : line.id))
              }
              aria-pressed={focusedId === line.id}
              aria-label={`Inspect ${line.name} packaging`}
              data-cursor="Inspect"
              className={`patawi-plate text-left overflow-hidden rounded-[14px] bg-[#1e120d] shadow-[0_24px_54px_-22px_rgba(0,0,0,0.72)] ${
                index === 0
                  ? "sm:-translate-y-2"
                  : index === 2
                    ? "sm:translate-y-2"
                    : ""
              } ${
                isFocused
                  ? "opacity-100 scale-100"
                  : "opacity-40 scale-[0.94] grayscale-[0.25]"
              }`}
            >
              {/* Clean object-top & gentle hover only so top COFFEE ROASTERY logo is never cropped */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={line.src}
                  alt={line.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-[420ms] ease-out hover:scale-[1.04]"
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-7 border-t border-[rgba(243,203,165,0.22)] pt-5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Highlight Patawi product line"
        >
          {lines.map((line) => {
            const isSelected = focusedId === line.id;
            return (
              <button
                key={line.id}
                type="button"
                onClick={() =>
                  setFocusedId((prev) => (prev === line.id ? null : line.id))
                }
                aria-pressed={isSelected}
                className={`btn-press min-h-[38px] rounded-[9px] px-3.5 text-[13px] font-medium ${
                  isSelected
                    ? "bg-[#f3cba5] text-[#2c1810]"
                    : "border border-[rgba(243,203,165,0.3)] text-[#eef0ec] hover:border-[#f3cba5] hover:text-[#f3cba5]"
                }`}
              >
                {line.name}
              </button>
            );
          })}
          {focusedId !== null && (
            <button
              type="button"
              onClick={() => setFocusedId(null)}
              className="min-h-[38px] px-2 text-[12px] text-[#e0c6ad] underline underline-offset-4 hover:text-[#eef0ec]"
            >
              Show all
            </button>
          )}
        </div>

        <div key={activeLine.id} className="caption-swap">
          <p className="mt-3 text-[13px] font-medium text-[#f3cba5]">
            {activeLine.meta}
          </p>
          <p className="mt-1 max-w-[58ch] text-[12px] leading-relaxed text-[#d4bfb0]">
            {activeLine.detail} Actual packaging photography from Natvelniel/PatawiBrewspace.
          </p>
        </div>
      </div>
    </div>
  );
}
