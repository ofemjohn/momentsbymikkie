import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { stats, aboutCopy } from "@/data/about";
import { services } from "@/data/services";

/**
 * Merges what used to be two separate, same-shaped "About" and "Services"
 * template sections into one: a sticky profile column that stays put while
 * the services list scrolls past beside it. Two different ideas sharing one
 * composition, instead of two stacked eyebrow+headline+grid blocks.
 */
export function StudioProfile() {
  return (
    <section id="about" className="scroll-mt-20 bg-near-black py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="flex flex-col gap-7 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <Reveal className="relative aspect-[4/5] w-28 shrink-0 sm:w-36">
                <div aria-hidden className="absolute -bottom-2 -right-2 h-full w-full border border-rust/60" />
                <div className="relative h-full w-full overflow-hidden bg-charcoal">
                  <Image
                    src="/images/about/mikkie.svg"
                    alt="Placeholder — a real photograph of Mikkie at work will appear here"
                    fill
                    sizes="144px"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <SectionHeading
                eyebrow="The Person Behind the Lens"
                headline={
                  <>
                    Hi, I&apos;m <span className="font-display italic font-normal text-rust-glow">Mikkie</span>
                  </>
                }
                theme="dark"
                as="h2"
                className="pt-1"
              />
            </div>

            <Reveal delay={80}>
              <p className="max-w-md font-sans text-[0.95rem] leading-relaxed text-warm-white/75">
                {aboutCopy}
              </p>
            </Reveal>
            <Reveal delay={140}>
              <Button href="#contact" variant="outline-inverse">
                Let&apos;s Create Together &rarr;
              </Button>
            </Reveal>

            {stats.length > 0 ? (
              <Reveal delay={100} className="flex flex-wrap gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1 border-t border-warm-white/15 pt-4">
                    <span className="font-display text-3xl font-medium text-warm-white">{stat.value}</span>
                    <span className="font-sans text-xs uppercase tracking-[0.2em] text-warm-white/60">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </Reveal>
            ) : null}
          </div>

          <div className="flex flex-col gap-10">
            <div id="services" aria-hidden className="scroll-mt-24" />
            <SectionHeading
              eyebrow="Services"
              headline={
                <>
                  How We
                  <br />
                  Bring Your Story
                  <br />
                  to Life
                </>
              }
              theme="dark"
            />

            <div className="border-t border-warm-white/15">
              {services.map(({ id, title, description, icon: Icon }, i) => (
                <Reveal key={id} delay={i * 90}>
                  <div className="group grid grid-cols-[2.5rem_1fr] items-center gap-5 border-b border-warm-white/15 py-7 transition-colors sm:grid-cols-[4.5rem_auto_1fr_auto] sm:gap-10 sm:py-9">
                    <span className="font-display text-2xl text-rust-glow/60 transition-colors group-hover:text-rust-glow sm:text-4xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon className="hidden h-6 w-6 shrink-0 text-taupe sm:block" strokeWidth={1.25} />
                    <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
                      <h3 className="font-display text-2xl font-medium text-warm-white transition-transform duration-300 sm:text-3xl sm:group-hover:translate-x-2">
                        {title}
                      </h3>
                      <p className="max-w-sm font-sans text-sm leading-relaxed text-warm-white/65">
                        {description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="hidden h-6 w-6 -translate-x-2 text-warm-white/40 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-rust-glow group-hover:opacity-100 sm:block"
                      strokeWidth={1.25}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
