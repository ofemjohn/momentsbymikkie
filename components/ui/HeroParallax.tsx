"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HeroParallaxProps = {
  children: ReactNode;
};

/**
 * Subtle cursor-driven parallax for the hero image: the image drifts a few
 * pixels against the mouse position, scaled up slightly so the drift never
 * reveals an edge. Desktop-only (mousemove has no meaning on touch) and
 * disabled under prefers-reduced-motion.
 */
export function HeroParallax({ children }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      image.style.transform = `translate3d(${px * -16}px, ${py * -12}px, 0) scale(1.08)`;
    };
    const onLeave = () => {
      image.style.transform = "translate3d(0, 0, 0) scale(1.08)";
    };

    container.addEventListener("mousemove", onMove, { passive: true });
    container.addEventListener("mouseleave", onLeave, { passive: true });
    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <div
        ref={imageRef}
        className="absolute inset-0 scale-[1.08] transition-transform duration-500 ease-out will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
