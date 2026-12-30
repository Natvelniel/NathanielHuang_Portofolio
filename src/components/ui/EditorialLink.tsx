import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorialLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
  tone?: "light" | "dark";
  children: React.ReactNode;
}

export function EditorialLink({
  href,
  external = false,
  tone = "light",
  className,
  children,
  ...rest
}: EditorialLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "editorial-underline group min-h-[44px] text-sm font-semibold tracking-[0.01em] transition-colors duration-200",
        tone === "light"
          ? "text-[var(--ink-primary)] hover:text-[var(--ink-forest-light)]"
          : "text-[var(--surface-milky)] hover:text-[var(--ink-forest-dark)]",
        className
      )}
      {...rest}
    >
      <span>{children}</span>
      {external && (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="h-4 w-4 shrink-0 transition-transform duration-200 [transition-timing-function:var(--ease-decel)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
