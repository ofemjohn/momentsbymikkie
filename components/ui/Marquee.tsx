import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: ReactNode[];
  className?: string;
  /** Seconds for one full loop. Defaults to the 32s set in globals.css. */
  durationSeconds?: number;
  /** Pause the scroll while hovered — for content meant to be read, not just skimmed. */
  pauseOnHover?: boolean;
};

/**
 * Infinite horizontal ticker. Renders the item list twice back-to-back and
 * animates a translateX(-50%) loop, so the seam is invisible as long as
 * both copies are identical widths (aria-hidden on the duplicate).
 */
export function Marquee({ items, className, durationSeconds, pauseOnHover }: MarqueeProps) {
  return (
    <div className={cn("group overflow-hidden whitespace-nowrap", className)}>
      <div
        className={cn(
          "marquee-track flex w-max items-center",
          pauseOnHover && "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
        )}
        style={durationSeconds ? { animationDuration: `${durationSeconds}s` } : undefined}
      >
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
