import Image from "next/image";
import { ZoomIn } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type GalleryItemProps = {
  item: PortfolioItem;
  onOpen: () => void;
  delay?: number;
  index?: number;
};

// Fixed (not random) per-index tilts, so server and client render the same
// deck-of-photos scatter instead of a flush grid of boxes.
const TILTS = [
  "rotate-[-2.5deg]",
  "rotate-[2deg]",
  "rotate-[-1.5deg]",
  "rotate-[1.5deg]",
  "rotate-[-2deg]",
  "rotate-[1deg]",
];

export function GalleryItem({ item, onOpen, delay = 0, index = 0 }: GalleryItemProps) {
  return (
    <Reveal delay={delay} className="mb-9 break-inside-avoid px-2 sm:mb-11 sm:px-3">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open photograph: ${item.alt}`}
        data-cursor-interactive
        className={cn(
          "group relative block w-full bg-warm-white p-2.5 pb-6 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.65)] transition-all duration-500 ease-out",
          "hover:z-20 hover:rotate-0 hover:scale-[1.05] hover:shadow-[0_28px_55px_-16px_rgba(0,0,0,0.75)]",
          "focus-visible:z-20 focus-visible:rotate-0 focus-visible:outline-warm-white",
          TILTS[index % TILTS.length],
        )}
      >
        <div className="relative overflow-hidden bg-charcoal">
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            loading="lazy"
            className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={{ aspectRatio: `${item.width} / ${item.height}` }}
          />
          <div
            aria-hidden
            className="absolute inset-0 flex items-center justify-center bg-near-black/0 opacity-0 transition-all duration-300 group-hover:bg-near-black/25 group-hover:opacity-100"
          >
            <ZoomIn className="h-6 w-6 text-warm-white" strokeWidth={1.25} />
          </div>
        </div>
      </button>
    </Reveal>
  );
}
