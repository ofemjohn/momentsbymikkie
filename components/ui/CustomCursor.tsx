"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A small mix-blend-difference cursor dot that grows over anything marked
 * [data-cursor-interactive] (gallery photos, film posters, project links).
 * Desktop-only and reduced-motion-aware: on touch devices or when the user
 * prefers reduced motion, this renders nothing and never touches the
 * default cursor. Scoped to the marketing homepage only — never mounted on
 * /admin or /invoice, which have real form inputs that need a visible
 * text cursor.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    // Capability check only runs post-mount (matchMedia needs `window`), so
    // this can't be derived during render — SSR and the first client render
    // both render null, then this flips the dot on. Not synchronizing props
    // into state, so no cascading-render risk.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      dotRef.current?.style.setProperty(
        "transform",
        `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`,
      );
    };
    const onOver = (e: MouseEvent) => {
      setHovering(Boolean((e.target as HTMLElement)?.closest("[data-cursor-interactive]")));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[100] rounded-full bg-warm-white mix-blend-difference transition-[width,height] duration-300 ease-out",
        hovering ? "h-14 w-14" : "h-2.5 w-2.5",
      )}
    />
  );
}
