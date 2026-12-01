"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  max?: number;
};

/** Subtle pointer tilt for fine-pointer devices; inert for touch and reduced motion. */
export function TiltCard({ children, className = "", max = 4 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const pointerX = (event.clientX - rect.left) / rect.width - 0.5;
    const pointerY = (event.clientY - rect.top) / rect.height - 0.5;

    node.style.setProperty("--ry", `${(pointerX * max).toFixed(2)}deg`);
    node.style.setProperty("--rx", `${(-pointerY * max).toFixed(2)}deg`);
    node.style.setProperty("--ty", "-4px");
  };

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
    node.style.setProperty("--ty", "0px");
  };

  return (
    <div
      ref={ref}
      className={`tilt ${className}`.trim()}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}
