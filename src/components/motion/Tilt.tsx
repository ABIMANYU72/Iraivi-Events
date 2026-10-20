"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motionLimits } from "@/config/motion";
import { cx } from "@/lib/utils";
import styles from "./Tilt.module.css";
import { usePointerEffectsAllowed } from "./useMotionPreferences";

type TiltProps = {
  children: ReactNode;
  /** Largest rotation in degrees (never more than 6) */
  maxDegrees?: number;
  className?: string;
};

/**
 * A gentle 3D tilt for cards, following the mouse (6 degrees at most). Only on devices with a
 * mouse or trackpad, and never with reduced motion; otherwise it does nothing. The smoothing is a
 * CSS transition, so it needs no script beyond the pointer handler.
 */
export function Tilt({ children, maxDegrees = motionLimits.tiltMaxDeg, className }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerEffectsAllowed();
  const limit = Math.min(maxDegrees, motionLimits.tiltMaxDeg);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;
    if (!enabled || !element || event.pointerType !== "mouse") return;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    element.style.transform = `perspective(900px) rotateX(${(-y * 2 * limit).toFixed(2)}deg) rotateY(${(x * 2 * limit).toFixed(2)}deg)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <div
      ref={ref}
      className={cx(styles.tilt, className)}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </div>
  );
}
