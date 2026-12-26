import Image from "next/image";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { HeroParallax } from "@/components/ui/HeroParallax";
import { featuredCategories, categoryLabels } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="top" className="relative w-full overflow-hidden bg-near-black">
      <div className="bg-grain relative flex h-[95svh] min-h-[680px] w-full items-end overflow-hidden md:min-h-[800px]">
        <HeroParallax>
          <Image
            src="/images/hero/hero.svg"
            alt="Placeholder — Mikkie's signature wedding photography will appear here"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </HeroParallax>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-near-black/90 via-near-black/35 to-near-black/55"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-rust-dim/15 via-transparent to-transparent"
        />

        {/* Rotated stamp badge — the signature line, as an orbiting circular mark */}
        <div className="pointer-events-none absolute right-5 top-28 hidden h-28 w-28 items-center justify-center sm:flex md:right-10 md:top-32 md:h-32 md:w-32">
          <svg viewBox="0 0 100 100" className="absolute h-full w-full animate-[spin_30s_linear_infinite] text-warm-white/40">
            <path
              id="hero-badge-circle"
              fill="none"
              d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
            />
            <text className="font-sans text-[8.5px] font-medium uppercase tracking-[0.25em] fill-current">
              <textPath href="#hero-badge-circle">
                Real People &middot; Beautiful Stories &middot;
              </textPath>
            </text>
          </svg>
          <span className="font-display text-xs italic text-rust-glow">est.</span>
        </div>

        <div className="relative z-10 flex w-full flex-col gap-12 px-5 pb-14 pt-32 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
          <Reveal className="flex flex-col items-start gap-7 sm:max-w-3xl">
            <span className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-warm-white/75">
              <span className="reveal-line h-px w-8 bg-rust-glow" aria-hidden />
              More Than Photos
            </span>
            <h1 className="font-display leading-[0.92] text-warm-white">
              <span className="block text-6xl font-medium sm:text-7xl md:text-[6.5rem]">Stories</span>
              <span className="block text-6xl font-medium sm:text-7xl md:text-[6.5rem]">That Live</span>
              <span className="relative -mt-2 block pl-1 font-signature text-6xl font-normal text-rust-glow sm:text-7xl md:-mt-4 md:text-8xl">
                Forever
              </span>
            </h1>
            <p className="max-w-sm font-sans text-[0.95rem] leading-relaxed text-warm-white/80">
              Photography &amp; videography for real people, meaningful moments and unforgettable
              stories.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Button href="#featured-work" variant="accent">
                View My Work &rarr;
              </Button>
              <Button href="#films" variant="ghost-inverse" icon={<Play className="h-3.5 w-3.5" fill="currentColor" />} iconPosition="left">
                Watch Showreel
              </Button>
            </div>
          </Reveal>

          <a
            href="#featured-work"
            className="group flex items-center gap-2 font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-warm-white/70 transition-colors hover:text-warm-white"
          >
            Scroll
            <span aria-hidden className="inline-block transition-transform group-hover:translate-y-0.5">
              &darr;
            </span>
          </a>
        </div>
      </div>

      <div className="relative z-10 border-y border-warm-white/10 bg-rust py-3">
        <Marquee
          items={featuredCategories.map(({ category }) => (
            <span
              key={category}
              className="flex items-center gap-6 px-6 font-display text-xl italic text-warm-white sm:text-2xl"
            >
              {categoryLabels[category]}
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-warm-white/60" />
            </span>
          ))}
        />
      </div>
    </section>
  );
}
