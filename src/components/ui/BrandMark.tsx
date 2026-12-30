interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 26, className = "" }: BrandMarkProps) {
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
        rx="7"
        fill="#111316"
        stroke="rgba(200,205,212,0.28)"
        strokeWidth="1.25"
      />
      <path
        d="M9.5 22.5V10L20.5 22.5V15.5"
        stroke="#f5f5f3"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="20" y="8.2" width="4.4" height="4.4" rx="1.1" fill="#c8cdd4" />
    </svg>
  );
}
