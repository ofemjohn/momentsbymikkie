"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  if (!current) return null;

  const goPrev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const goNext = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section id="testimonials" className="scroll-mt-20 bg-warm-white py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Kind Words"
          headline={
            <>
              What Clients
              <br />
              Say
            </>
          }
          align="center"
          className="mb-12 lg:mb-16"
        />

        <Reveal key={current.id} className="relative flex flex-col items-center gap-6">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 select-none font-display text-[9rem] leading-none text-rust/15 sm:-top-16 sm:text-[11rem]"
          >
            &ldquo;
          </span>
          <p className="relative font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
            {current.quote}
          </p>
          <div className="relative flex flex-col items-center gap-1">
            <span className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-ink">
              {current.name}
            </span>
            {current.project ? (
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-rust">
                {current.project}
              </span>
            ) : null}
            {current.placeholder ? (
              <span className="mt-2 font-sans text-[0.65rem] uppercase tracking-[0.2em] text-ink/40">
                Sample — pending real testimonials
              </span>
            ) : null}
          </div>
        </Reveal>

        {testimonials.length > 1 ? (
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="text-ink/50 transition-colors hover:text-rust"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-6 bg-rust" : "w-1.5 bg-ink/20 hover:bg-ink/40",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="text-ink/50 transition-colors hover:text-rust"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
