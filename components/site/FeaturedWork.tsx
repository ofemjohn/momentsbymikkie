import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { featuredCategories, categoryLabels } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Asymmetric bento layout: one large lead card, one secondary, three even
// smaller ones below. Indexed to featuredCategories, which always has 5 items.
const spans = [
  "lg:col-span-7 h-[360px] sm:h-[460px] lg:h-[560px]",
  "lg:col-span-5 h-[360px] sm:h-[460px] lg:h-[560px]",
  "lg:col-span-4 h-[320px] sm:h-[380px]",
  "lg:col-span-4 h-[320px] sm:h-[380px]",
  "lg:col-span-4 h-[320px] sm:h-[380px]",
];

export function FeaturedWork() {
  return (
    <section id="featured-work" className="scroll-mt-20 bg-warm-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Featured Work"
          headline="A Glimpse Into My World"
          supporting="From intimate celebrations to bold brand stories, here are some of my favourite moments."
          action={
            <a
              href="#selected-galleries"
              className="hidden items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-ink/70 transition-colors hover:text-ink sm:inline-flex"
            >
              View All
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          }
          className="mb-12 lg:mb-16"
        />

        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-12">
          {featuredCategories.map(({ category, image, alt }, i) => (
            <Reveal
              key={category}
              delay={i * 80}
              className={cn(
                "min-w-[78%] shrink-0 snap-start sm:min-w-0 sm:shrink lg:col-span-12",
                spans[i],
              )}
            >
              <a
                href="#selected-galleries"
                data-cursor-interactive
                className="group relative block h-full w-full overflow-hidden bg-charcoal"
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 78vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-near-black/80 via-near-black/0 to-near-black/0 transition-colors duration-500 group-hover:from-near-black/90" />
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-rust transition-transform duration-500 group-hover:scale-x-100"
                />

                <span className="absolute right-4 top-4 font-display text-sm text-warm-white/50">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-5 sm:p-6">
                  <span className="font-display text-2xl italic text-warm-white sm:text-3xl">
                    {categoryLabels[category]}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 -translate-x-1 text-warm-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    strokeWidth={1.5}
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
