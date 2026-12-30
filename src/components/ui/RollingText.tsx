interface RollingTextProps {
  label: string;
  accentClass?: string;
  className?: string;
}

export function RollingText({
  label,
  accentClass = "text-[#c8cdd4]",
  className = "",
}: RollingTextProps) {
  return (
    <span className={`roll-mask ${className}`}>
      <span className="roll-inner">
        <span className="roll-line">{label}</span>
        <span className={`roll-line ${accentClass}`} aria-hidden="true">
          {label}
        </span>
      </span>
    </span>
  );
}
