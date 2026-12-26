import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: ReactNode[];
  className?: string;
};

/**
 * Infinite horizontal ticker. Renders the item list twice back-to-back and
 * animates a translateX(-50%) loop, so the seam is invisible as long as
 * both copies are identical widths (aria-hidden on the duplicate).
 */
export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)} aria-hidden={false}>
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item, i) => (
              <li key={i} className="flex items-center">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
