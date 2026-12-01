"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const FRAMES = [
  { src: "/images/hero/odin-hero-2.jpg", focus: "50% 58%" },
  { src: "/images/hero/odin-hero.jpg", focus: "50% 60%" },
] as const;

const INTERVAL_MS = 7000;

/** Local venue photography with a restrained, manually navigable cross-fade. */
export function HeroFrames() {
  const t = useTranslations("home");
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const progressRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const paused = hovered || focusWithin;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      progressRef.current?.style.setProperty("transform", "scaleX(0)");
      return;
    }
    if (paused) return;

    let frameId = 0;
    let startedAt = 0;

    const tick = (now: number) => {
      if (!startedAt) startedAt = now - elapsedRef.current;
      const elapsed = Math.min(now - startedAt, INTERVAL_MS);
      elapsedRef.current = elapsed;
      progressRef.current?.style.setProperty(
        "transform",
        `scaleX(${elapsed / INTERVAL_MS})`,
      );

      if (elapsed >= INTERVAL_MS) {
        elapsedRef.current = 0;
        progressRef.current?.style.setProperty("transform", "scaleX(0)");
        setIndex((current) => (current + 1) % FRAMES.length);
        return;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [index, paused, reducedMotion]);

  const go = (offset: number) => {
    elapsedRef.current = 0;
    progressRef.current?.style.setProperty("transform", "scaleX(0)");
    setIndex((current) => (current + offset + FRAMES.length) % FRAMES.length);
  };

  return (
    <>
      <div className="hero-frames" aria-hidden="true">
        {FRAMES.map((frame, frameIndex) => (
          <div
            key={frame.src}
            className={`hero-frame${frameIndex === index ? " is-active" : ""}`}
          >
            <Image
              src={frame.src}
              alt=""
              fill
              priority={frameIndex === 0}
              quality={82}
              sizes="100vw"
              style={{ objectPosition: frame.focus }}
            />
          </div>
        ))}
      </div>
      <div className="le-hero-scrim" aria-hidden="true" />

      <div
        className="hero-controls"
        role="group"
        aria-label={t("heroCarouselLabel")}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocusWithin(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
      >
        <button
          type="button"
          className="hero-round"
          onClick={() => go(-1)}
          aria-label={t("heroPrevSlide")}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <p className="hero-counter" aria-live="off">
          <b>{String(index + 1).padStart(2, "0")}</b>
          <span className="hero-counter-rule" aria-hidden="true" />
          <span>{String(FRAMES.length).padStart(2, "0")}</span>
        </p>
        <button
          type="button"
          className="hero-round"
          onClick={() => go(1)}
          aria-label={t("heroNextSlide")}
        >
          <span aria-hidden="true">›</span>
        </button>
        <div className="hero-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </>
  );
}
