"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ButtonVariant = "primary" | "secondary" | "inverse-primary" | "inverse-secondary";

interface CommonProps {
  variant?: ButtonVariant;
  magnetic?: boolean;
  externalIcon?: boolean;
  className?: string;
  children: React.ReactNode;
}

type AnchorButtonProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--surface-charcoal)] text-[var(--surface-milky)] border border-transparent hover:bg-[var(--accent-forest)]",
  secondary:
    "bg-transparent text-[var(--ink-primary)] border border-[var(--rule-light-strong)] hover:border-[var(--accent-forest)] hover:text-[var(--ink-forest-light)]",
  "inverse-primary":
    "bg-[var(--surface-milky)] text-[var(--surface-charcoal)] border border-transparent hover:bg-[var(--ink-forest-dark)] hover:text-[var(--surface-charcoal)]",
  "inverse-secondary":
    "bg-transparent text-[var(--surface-milky)] border border-[var(--rule-dark-strong)] hover:border-[var(--ink-forest-dark)] hover:text-[var(--ink-forest-dark)]",
};

export function Button(props: AnchorButtonProps | NativeButtonProps) {
  const {
    variant = "primary",
    magnetic = false,
    externalIcon = false,
    className,
    children,
  } = props;

  const wrapperRef = useRef<HTMLSpanElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const enableMagnetic = magnetic && finePointer && !reducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableMagnetic || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxOffset = 6;
    const tx = Math.max(-maxOffset, Math.min(maxOffset, dx * 0.14));
    const ty = Math.max(-maxOffset, Math.min(maxOffset, dy * 0.18));
    wrapperRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!wrapperRef.current) return;
    wrapperRef.current.style.transform = "translate3d(0px, 0px, 0px)";
  };

  const sharedClasses = cn(
    "group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-[220ms] [transition-timing-function:var(--ease-decel)] active:scale-[0.98]",
    variantClasses[variant],
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {externalIcon && (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="h-4 w-4 shrink-0 transition-transform duration-[220ms] [transition-timing-function:var(--ease-decel)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      variant: _v,
      magnetic: _m,
      externalIcon: _e,
      className: _c,
      children: _ch,
      ...rest
    } = props;
    void _v;
    void _m;
    void _e;
    void _c;
    void _ch;

    return (
      <span
        ref={wrapperRef}
        className="inline-block transition-transform duration-300 [transition-timing-function:var(--ease-decel)]"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <a href={href} className={sharedClasses} {...rest}>
          {inner}
        </a>
      </span>
    );
  }

  const {
    variant: _v,
    magnetic: _m,
    externalIcon: _e,
    className: _c,
    children: _ch,
    ...rest
  } = props as NativeButtonProps;
  void _v;
  void _m;
  void _e;
  void _c;
  void _ch;

  return (
    <span
      ref={wrapperRef}
      className="inline-block transition-transform duration-300 [transition-timing-function:var(--ease-decel)]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <button type={rest.type ?? "button"} className={sharedClasses} {...rest}>
        {inner}
      </button>
    </span>
  );
}
