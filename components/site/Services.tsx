import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-warm-cream py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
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
          className="mb-14 lg:mb-16"
        />

        <div className="border-t border-ink/15">
          {services.map(({ id, title, description, icon: Icon }, i) => (
            <Reveal key={id} delay={i * 90}>
              <div className="group grid grid-cols-[2.5rem_1fr] items-center gap-5 border-b border-ink/15 py-7 transition-colors sm:grid-cols-[4.5rem_auto_1fr_auto] sm:gap-10 sm:py-9">
                <span className="font-display text-2xl text-rust/60 transition-colors group-hover:text-rust sm:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon className="hidden h-6 w-6 shrink-0 text-muted-brown sm:block" strokeWidth={1.25} />
                <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
                  <h3 className="font-display text-2xl font-medium text-ink transition-transform duration-300 sm:text-3xl sm:group-hover:translate-x-2">
                    {title}
                  </h3>
                  <p className="max-w-sm font-sans text-sm leading-relaxed text-ink/65">{description}</p>
                </div>
                <ArrowUpRight
                  className="hidden h-6 w-6 -translate-x-2 text-ink/40 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-rust group-hover:opacity-100 sm:block"
                  strokeWidth={1.25}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
