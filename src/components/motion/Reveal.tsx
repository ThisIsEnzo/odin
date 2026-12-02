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
 * Server-rendered content is visible by default. After hydration, elements
 * near the viewport animate in; off-screen elements wait for the observer.
 * A passive scroll/resize position check backs up IntersectionObserver so
 * content can never remain hidden if an observer notification is missed.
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
    let scrollFrame = 0;

    const isInRevealBand = () => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
    };

    const stopFallbackListeners = () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
      if (scrollFrame) {
        window.cancelAnimationFrame(scrollFrame);
        scrollFrame = 0;
      }
    };

    const reveal = () => {
      if (disposed) return;
      setState("visible");
      observer?.disconnect();
      stopFallbackListeners();
    };

    const checkPosition = () => {
      if (scrollFrame || disposed) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        if (isInRevealBand()) reveal();
      });
    };

    const revealAfterPaint = () => {
      armFrame = window.requestAnimationFrame(() => {
        revealFrame = window.requestAnimationFrame(reveal);
      });
    };

    setState("hidden");

    if (isInRevealBand()) {
      revealAfterPaint();
    } else {
      window.addEventListener("scroll", checkPosition, { passive: true });
      window.addEventListener("resize", checkPosition, { passive: true });

      if (typeof IntersectionObserver !== "undefined") {
        try {
          observer = new IntersectionObserver(
            ([entry]) => {
              if (entry?.isIntersecting) reveal();
            },
            { threshold: 0, rootMargin: "0px 0px 64px 0px" },
          );
          observer.observe(node);
        } catch {
          // The scroll/resize check remains active as a safe fallback.
        }
      }

      // Recheck after layout settles (fonts, responsive images and header resize).
      checkPosition();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      stopFallbackListeners();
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
