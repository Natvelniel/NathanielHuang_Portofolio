interface RollingTextProps {
  label: string;
  accentClass?: string;
}

export function RollingText({
  label,
  accentClass = "text-[#8ad4bc]",
}: RollingTextProps) {
  return (
    <span className="roll-mask">
      <span className="roll-inner">
        <span className="roll-line">{label}</span>
        <span className={`roll-line roll-dup ${accentClass}`} aria-hidden="true">
          {label}
        </span>
      </span>
    </span>
  );
}
