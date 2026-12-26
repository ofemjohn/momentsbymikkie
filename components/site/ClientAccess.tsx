import { Cloud, Images, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { clientDelivery } from "@/data/site";

const allCards = [
  {
    key: "pixieset",
    href: clientDelivery.pixiesetUrl,
    icon: Images,
    title: "Your Photos",
    description: "Final galleries are delivered through a private Pixieset collection.",
    cta: "Open Gallery",
  },
  {
    key: "drive",
    href: clientDelivery.driveUrl,
    icon: Cloud,
    title: "Your Films",
    description: "Finished films are shared with you through Google Drive.",
    cta: "Open Drive",
  },
];

const cards = allCards.filter((card) => card.href.length > 0);

/**
 * Quick-access strip for past/current clients retrieving delivered work.
 * Hidden entirely until Mikkie supplies real Pixieset/Drive links — see
 * data/site.ts `clientDelivery`. Not linked from primary nav on purpose:
 * this is a return-visit shortcut, not part of the new-inquiry funnel.
 */
export function ClientAccess() {
  if (cards.length === 0) return null;

  return (
    <section id="client-access" className="scroll-mt-20 bg-warm-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex flex-col gap-3 sm:mb-12">
          <span className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-muted-brown">
            <span className="reveal-line h-px w-8 bg-rust" aria-hidden />
            For Existing Clients
          </span>
          <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
            Already booked a session? Find your delivery below.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {cards.map(({ key, href, icon: Icon, title, description, cta }, i) => (
            <Reveal key={key} delay={i * 90}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative block overflow-hidden border border-ink/10 bg-warm-cream p-7 transition-colors duration-300 hover:border-rust/40 sm:p-9"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-rust/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <Icon className="h-7 w-7 text-rust" strokeWidth={1.25} />
                  <ArrowUpRight
                    className="h-5 w-5 -translate-x-1 translate-y-1 text-ink/40 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-rust group-hover:opacity-100"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="relative mt-6 font-display text-2xl font-medium text-ink">{title}</h3>
                <p className="relative mt-2 max-w-sm font-sans text-sm leading-relaxed text-ink/65">
                  {description}
                </p>
                <span className="relative mt-6 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                  {cta}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
