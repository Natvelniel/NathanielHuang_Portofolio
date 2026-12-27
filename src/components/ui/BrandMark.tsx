interface BrandMarkProps {
  size?: number;
  variant?: "dark" | "light" | "teal" | "espresso";
  className?: string;
}

const palettes = {
  dark: {
    bg: "#171c1a",
    stroke: "rgba(238,240,236,0.18)",
    ink: "#eef0ec",
    accent: "#8ad4bc",
  },
  light: {
    bg: "#101312",
    stroke: "#101312",
    ink: "#eef0ec",
    accent: "#8ad4bc",
  },
  teal: {
    bg: "#0e2623",
    stroke: "rgba(138,212,188,0.34)",
    ink: "#eef0ec",
    accent: "#8ad4bc",
  },
  espresso: {
    bg: "#3b2015",
    stroke: "rgba(243,203,165,0.38)",
    ink: "#eef0ec",
    accent: "#f3cba5",
  },
} as const;

export function BrandMark({
  size = 26,
  variant = "dark",
  className = "",
}: BrandMarkProps) {
  const c = palettes[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill={c.bg}
        stroke={c.stroke}
        strokeWidth="1.25"
      />
      {/* Monoline architectural N with open curiosity aperture */}
      <path
        d="M9.5 22.5V10L20.5 22.5V15.5"
        stroke={c.ink}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Keystone spark */}
      <rect x="20" y="8.2" width="4.4" height="4.4" rx="1.2" fill={c.accent} />
    </svg>
  );
}
