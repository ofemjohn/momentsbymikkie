import Image from "next/image";
import { ZoomIn } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

type GalleryItemProps = {
  item: PortfolioItem;
  onOpen: () => void;
  delay?: number;
};

export function GalleryItem({ item, onOpen, delay = 0 }: GalleryItemProps) {
  return (
    <Reveal delay={delay} className="mb-4 break-inside-avoid">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open photograph: ${item.alt}`}
        data-cursor-interactive
        className="group relative block w-full overflow-hidden bg-charcoal focus-visible:outline-warm-white"
      >
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          loading="lazy"
          className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{ aspectRatio: `${item.width} / ${item.height}` }}
        />
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center bg-near-black/0 opacity-0 transition-all duration-300 group-hover:bg-near-black/25 group-hover:opacity-100"
        >
          <ZoomIn className="h-6 w-6 text-warm-white" strokeWidth={1.25} />
        </div>
      </button>
    </Reveal>
  );
}
