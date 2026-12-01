"use client";

import { Fragment, createElement, useEffect, useRef, useState, type ElementType } from "react";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";
import { motionParts } from "@/lib/segment";

type SplitTextProps = {
  id?: string;
  text: string;
  as?: ElementType;
  className?: string;
  delayMs?: number;
  stagger?: number;
};

export function SplitText({
  id,
  text,
  as = "span",
  className,
  delayMs = 0,
  stagger = MOTION.stagger.word,
}: SplitTextProps) {
  const locale = useLocale();
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);
  const parts = motionParts(text, locale);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setArmed(true);
    let disposed = false;
    let observer: IntersectionObserver | undefined;
    let fallbackTimer: number | undefined;

    const reveal = () => {
      if (disposed) return;
      setVisible(true);
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = undefined;
      }
      observer?.disconnect();
    };

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return () => { disposed = true; };
    }

    try {
      observer = new IntersectionObserver(
        ([entry]) => { if (entry?.isIntersecting) reveal(); },
        { threshold: 0.3 },
      );
      observer.observe(node);
      fallbackTimer = window.setTimeout(reveal, 1200);
    } catch {
      reveal();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, []);

  let animatedIndex = 0;
  const children = parts.map((part, index) => (
    <Fragment key={index}>
      {part.animate ? (
        <span
          className="split-word"
          style={armed ? { transitionDelay: `${delayMs + animatedIndex++ * stagger}ms` } : undefined}
        >
          {part.text}
        </span>
      ) : part.text}
    </Fragment>
  ));

  return createElement(
    as,
    {
      id,
      ref,
      className: cn("split-text", armed && "split-armed", armed && visible && "split-visible", className),
    },
    children,
  );
}
