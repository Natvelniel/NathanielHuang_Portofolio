"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

interface TransitionContextValue {
  navigateWithCurtain: (href: string, label?: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithCurtain: () => {},
  isTransitioning: false,
});

function normalizePath(value: string) {
  const clean = value.split("#")[0].split("?")[0];
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollToTopImmediate } = useSmoothScroll();
  const accentRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const isAnimatingRef = useRef(false);
  const pendingTargetRef = useRef<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (accentRef.current && primaryRef.current) {
      gsap.set([accentRef.current, primaryRef.current], { y: 0, yPercent: 100 });
    }
  }, []);

  const revealCurtain = useCallback(() => {
    const accent = accentRef.current;
    const primary = primaryRef.current;
    if (!accent || !primary) {
      isAnimatingRef.current = false;
      setIsTransitioning(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set([accent, primary], { y: 0, yPercent: 100 });
        isAnimatingRef.current = false;
        pendingTargetRef.current = null;
        setIsTransitioning(false);
      },
    });

    tl.to(primary, {
      yPercent: -100,
      duration: 0.24,
      ease: "power4.inOut",
    }).to(
      accent,
      {
        yPercent: -100,
        duration: 0.22,
        ease: "power4.inOut",
      },
      "-=0.17",
    );
  }, []);

  useEffect(() => {
    if (!pendingTargetRef.current) return;
    if (normalizePath(pathname) === normalizePath(pendingTargetRef.current)) {
      scrollToTopImmediate();
      const timer = window.setTimeout(revealCurtain, 16);
      return () => window.clearTimeout(timer);
    }
  }, [pathname, revealCurtain, scrollToTopImmediate]);

  useEffect(() => {
    if (!isTransitioning) return;
    const safety = window.setTimeout(() => {
      if (isAnimatingRef.current) revealCurtain();
    }, 1200);
    return () => window.clearTimeout(safety);
  }, [isTransitioning, revealCurtain]);

  const navigateWithCurtain = useCallback(
    (href: string, label?: string) => {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced || isAnimatingRef.current) {
        router.push(href);
        return;
      }

      const accent = accentRef.current;
      const primary = primaryRef.current;
      if (!accent || !primary) {
        router.push(href);
        return;
      }

      isAnimatingRef.current = true;
      pendingTargetRef.current = href;
      setIsTransitioning(true);

      if (labelRef.current) {
        labelRef.current.textContent = label ?? "The Curious Builder";
      }

      gsap.set([accent, primary], { y: 0, yPercent: 100 });

      const tl = gsap.timeline({
        onComplete: () => router.push(href),
      });

      tl.to(accent, {
        yPercent: 0,
        duration: 0.18,
        ease: "power4.inOut",
      }).to(
        primary,
        {
          yPercent: 0,
          duration: 0.22,
          ease: "power4.inOut",
        },
        "-=0.14",
      );
    },
    [router],
  );

  return (
    <TransitionContext.Provider value={{ navigateWithCurtain, isTransitioning }}>
      {children}
      <div className="route-curtain" aria-hidden="true">
        <div ref={accentRef} className="route-curtain-accent" />
        <div ref={primaryRef} className="route-curtain-primary">
          <span
            ref={labelRef}
            className="text-xl font-bold tracking-[-0.03em] text-[#f5f5f3] sm:text-3xl"
          >
            The Curious Builder
          </span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

interface TransitionLinkProps extends Omit<LinkProps, "href"> {
  href: string;
  transitionLabel?: string;
  className?: string;
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  "aria-current"?:
    | "page"
    | "step"
    | "location"
    | "date"
    | "time"
    | "true"
    | "false"
    | boolean;
}

export function TransitionLink({
  href,
  transitionLabel,
  className,
  children,
  onClick,
  prefetch = false,
  ...rest
}: TransitionLinkProps) {
  const pathname = usePathname();
  const { navigateWithCurtain } = useContext(TransitionContext);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    if (href.startsWith("http") || href.startsWith("mailto:")) return;

    // Never intercept same-page hash anchors — SmoothScrollProvider handles them cleanly
    const isSamePage = normalizePath(href) === normalizePath(pathname);
    if (isSamePage) return;

    event.preventDefault();
    navigateWithCurtain(href, transitionLabel);
  }

  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={className}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Link>
  );
}
