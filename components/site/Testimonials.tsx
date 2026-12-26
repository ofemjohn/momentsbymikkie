import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/ui/Marquee";
import { testimonials } from "@/data/testimonials";

/**
 * A slow-scrolling strip of pull-quotes rather than a boxed, centered
 * carousel-with-dots — the same signature ticker device used in the hero,
 * so it reads as part of one system instead of a stock "testimonials"
 * template block. Pauses on hover/focus so a quote can actually be read.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-20 overflow-hidden bg-warm-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Kind Words" headline="What Clients Say" className="mb-14 lg:mb-16" />
      </div>

      <Marquee
        durationSeconds={Math.max(28, testimonials.length * 16)}
        pauseOnHover
        items={testimonials.map((t) => (
          <figure
            key={t.id}
            className="flex w-[min(86vw,620px)] shrink-0 flex-col gap-5 whitespace-normal border-r border-ink/10 px-10 sm:px-14"
          >
            <p className="font-display text-2xl italic leading-snug text-ink sm:text-3xl">
              &ldquo;{t.quote}&rdquo;
            </p>
            <figcaption className="flex flex-wrap items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-muted-brown">
              <span className="h-px w-6 bg-rust" aria-hidden />
              {t.name}
              {t.project ? ` — ${t.project}` : ""}
              {t.placeholder ? (
                <span className="text-ink/35">(sample)</span>
              ) : null}
            </figcaption>
          </figure>
        ))}
      />
    </section>
  );
}
