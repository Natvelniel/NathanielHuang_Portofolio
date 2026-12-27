interface CornerMarksProps {
  tone?: "light" | "dark" | "teal" | "espresso";
  insetClass?: string;
}

const toneColors = {
  light: "bg-[rgba(16,19,18,0.22)]",
  dark: "bg-[rgba(238,240,236,0.22)]",
  teal: "bg-[rgba(138,212,188,0.34)]",
  espresso: "bg-[rgba(243,203,165,0.34)]",
} as const;

export function CornerMarks({
  tone = "dark",
  insetClass = "inset-3",
}: CornerMarksProps) {
  const line = toneColors[tone];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${insetClass} z-20`}
    >
      {/* Top-left + */}
      <span className="absolute left-0 top-0 h-[9px] w-[9px]">
        <span className={`absolute left-0 top-[4px] h-px w-[9px] ${line}`} />
        <span className={`absolute left-[4px] top-0 h-[9px] w-px ${line}`} />
      </span>
      {/* Top-right + */}
      <span className="absolute right-0 top-0 h-[9px] w-[9px]">
        <span className={`absolute left-0 top-[4px] h-px w-[9px] ${line}`} />
        <span className={`absolute left-[4px] top-0 h-[9px] w-px ${line}`} />
      </span>
      {/* Bottom-left + */}
      <span className="absolute bottom-0 left-0 h-[9px] w-[9px]">
        <span className={`absolute left-0 top-[4px] h-px w-[9px] ${line}`} />
        <span className={`absolute left-[4px] top-0 h-[9px] w-px ${line}`} />
      </span>
      {/* Bottom-right + */}
      <span className="absolute bottom-0 right-0 h-[9px] w-[9px]">
        <span className={`absolute left-0 top-[4px] h-px w-[9px] ${line}`} />
        <span className={`absolute left-[4px] top-0 h-[9px] w-px ${line}`} />
      </span>
    </div>
  );
}
