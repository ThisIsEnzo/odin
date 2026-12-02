"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealVariant = "up" | "scale" | "left" | "right" | "mask" | "image";
type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
};

/**
 * Progressive-enhancement reveal.
 *
 * Content remains visible in server HTML and when reduced motion is requested.
 * After hydration, off-screen items are armed and wait for IntersectionObserver.
 * In-viewport items get two animation frames so the hidden start state is painted
 * before the visible state is applied. There is deliberately no time-based
 * fallback that reveals the rest of the page before the visitor scrolls.
 */
export function Reveal({ children, className, delayMs = 0, variant = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"unarmed" | "hidden" | "visible">("unarmed");

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let observer: IntersectionObserver | undefined;
    let armFrame = 0;
    let revealFrame = 0;

    const reveal = () => {
      if (disposed) return;
      setState("visible");
      observer?.disconnect();
    };

    const revealAfterPaint = () => {
      armFrame = window.requestAnimationFrame(() => {
        revealFrame = window.requestAnimationFrame(reveal);
      });
    };

    setState("hidden");

    const rect = node.getBoundingClientRect();
    const isNearViewport = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;

    if (isNearViewport || typeof IntersectionObserver === "undefined") {
      revealAfterPaint();
    } else {
      try {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry?.isIntersecting) reveal();
          },
          { threshold: 0.05, rootMargin: "0px 0px -8% 0px" },
        );
        observer.observe(node);
      } catch {
        revealAfterPaint();
      }
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      if (armFrame) window.cancelAnimationFrame(armFrame);
      if (revealFrame) window.cancelAnimationFrame(revealFrame);
    };
  }, []);

  const armed = state !== "unarmed";
  const style: CSSProperties | undefined = armed && delayMs
    ? { transitionDelay: `${delayMs}ms` }
    : undefined;
  const variantClass = variant === "up" ? undefined : `reveal-${variant}`;

  return (
    <div
      ref={ref}
      className={cn(
        className,
        armed && "reveal",
        armed && variantClass,
        state === "visible" && "reveal-visible",
      )}
      style={style}
    >
      {children}
    </div>
  );
}
