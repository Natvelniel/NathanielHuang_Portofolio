/**
 * Transformed return of the HeroGraphic architectural planes inside the Contact section (PRD Section 6.7).
 * Rests calmly in balanced alignment to close the visual narrative.
 */
export function ClosingMotif() {
  return (
    <div
      aria-hidden="true"
      data-closing-motif
      className="relative aspect-square w-full max-w-[260px] select-none"
    >
      <svg viewBox="0 0 260 260" fill="none" className="h-full w-full">
        <circle
          data-cm="ring"
          cx="130"
          cy="130"
          r="112"
          stroke="#7FA68D"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="5 5"
        />
        <line
          data-cm="axis-h"
          x1="12"
          y1="130"
          x2="248"
          y2="130"
          stroke="#F5F5EF"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <line
          data-cm="axis-v"
          x1="130"
          y1="12"
          x2="130"
          y2="248"
          stroke="#F5F5EF"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        {/* Re-assembled balanced planes from the hero */}
        <rect
          data-cm="plane-light"
          x="74"
          y="74"
          width="56"
          height="56"
          fill="#F5F5EF"
          fillOpacity="0.92"
        />
        <path
          data-cm="plane-green"
          d="M130 74 H186 V130 C186 160.928 160.928 186 130 186 V74 Z"
          fill="#537B62"
        />
        <rect
          data-cm="plane-outline"
          x="74"
          y="130"
          width="56"
          height="56"
          stroke="#7FA68D"
          strokeWidth="1.25"
        />
        <circle cx="130" cy="130" r="4.5" fill="#1C2420" stroke="#F5F5EF" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
