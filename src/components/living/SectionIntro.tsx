"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";

type SectionIntroProps = {
  note?: ReactNode;
  light?: boolean;
  title: ReactNode;
  titleId: string;
  titleClassName?: string;
  body?: ReactNode;
  bodyClassName?: string;
  bodyRevealClassName?: string;
  className?: string;
};

/** Shared editorial section heading, revealed in a note → title → copy sequence. */
export function SectionIntro({
  note,
  light = false,
  title,
  titleId,
  titleClassName,
  body,
  bodyClassName = "le-body",
  bodyRevealClassName,
  className,
}: SectionIntroProps) {
  const hasNote = note !== undefined && note !== null;
  const titleDelay = hasNote ? MOTION.stagger.line : 0;

  return (
    <div className={className}>
      {hasNote ? (
        <Reveal delayMs={0}>
          <p className={`le-note${light ? " le-note-light" : ""}`}>{note}</p>
        </Reveal>
      ) : null}
      <Reveal delayMs={titleDelay} variant="mask">
        <h2 id={titleId} className={`le-display${titleClassName ? ` ${titleClassName}` : ""}`}>
          {title}
        </h2>
      </Reveal>
      {body !== undefined && body !== null ? (
        <Reveal delayMs={titleDelay + MOTION.stagger.line} className={bodyRevealClassName}>
          <p className={bodyClassName}>{body}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
