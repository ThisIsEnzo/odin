"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motionParts } from "@/lib/segment";
import { MOTION } from "@/lib/motion";

/** Words transition from muted to ink as the statement enters the viewport.
 *  Source text and locale-specific spacing are preserved exactly. */
export function Statement() {
  const t = useTranslations("home");
  const locale = useLocale();
  const ref = useRef<HTMLParagraphElement>(null);
  const [armed, setArmed] = useState(false);
  const [on, setOn] = useState(false);
  const parts = motionParts(t("statement"), locale);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setArmed(true);
    let disposed = false;
    let observer: IntersectionObserver | undefined;
    let fallbackTimer: number | undefined;

    const reveal = () => {
      if (disposed) return;
      setOn(true);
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
      fallbackTimer = window.setTimeout(reveal, 1400);
    } catch {
      reveal();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, []);

  const cls = ["st-p", armed ? "armed" : "", armed && on ? "on" : ""].filter(Boolean).join(" ");
  let animatedIndex = 0;

  return (
    <section className="st">
      <div className="le-wrap">
        <p ref={ref} className={cls}>
          {parts.map((part, index) => part.animate ? (
            <span
              key={index}
              className="w"
              style={armed ? { transitionDelay: `${animatedIndex++ * MOTION.stagger.word}ms` } : undefined}
            >
              {part.text}
            </span>
          ) : (
            <Fragment key={index}>{part.text}</Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
