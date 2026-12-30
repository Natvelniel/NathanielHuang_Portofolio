import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[clamp(1.25rem,4vw,4rem)]",
        size === "default" && "max-w-[1440px]",
        size === "wide" && "max-w-[1600px]",
        size === "narrow" && "max-w-[1040px]",
        className
      )}
    >
      {children}
    </div>
  );
}
