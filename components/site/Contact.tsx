import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig, whatsappHref } from "@/data/site";

export function Contact() {
  const methods = [
    siteConfig.email
      ? { key: "email", label: "Send an Email", href: `mailto:${siteConfig.email}`, icon: Mail }
      : null,
    siteConfig.phone
      ? { key: "phone", label: "Call Now", href: `tel:${siteConfig.phone}`, icon: Phone }
      : null,
    siteConfig.whatsapp
      ? {
          key: "whatsapp",
          label: "Chat on WhatsApp",
          href: whatsappHref(siteConfig.whatsapp, "Hi Mikkie! I'd love to chat about a shoot."),
          icon: MessageCircle,
        }
      : null,
  ].filter((m): m is { key: string; label: string; href: string; icon: typeof Mail } => m !== null);

  return (
    <section id="contact" className="bg-grain scroll-mt-20 relative overflow-hidden bg-rust py-24 sm:py-28 lg:py-32">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-10 top-1/2 hidden -translate-y-1/2 select-none font-display text-[22rem] italic leading-none text-warm-white/5 lg:block"
      >
        &amp;
      </span>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8 lg:px-12">
        <Reveal>
          <span className="mb-5 inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-warm-white/75">
            <span className="reveal-line h-px w-8 bg-warm-white/50" aria-hidden />
            Let&apos;s Work Together
            <span className="reveal-line h-px w-8 bg-warm-white/50" aria-hidden />
          </span>
          <h2 className="font-display text-5xl font-medium leading-[1.03] text-warm-white sm:text-6xl md:text-7xl">
            Have a Story
            <br />
            Worth <span className="font-signature font-normal italic">Capturing</span>?
          </h2>
          <p className="mx-auto mt-6 max-w-md font-sans text-[0.95rem] leading-relaxed text-warm-white/80">
            I&apos;d love to hear about what you&apos;re planning. Get in touch and let&apos;s create
            something beautiful together.
          </p>
        </Reveal>

        {methods.length > 0 ? (
          <Reveal delay={100} className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            {methods.map(({ key, label, href, icon: Icon }, i) => (
              <Button
                key={key}
                href={href}
                target={key === "whatsapp" ? "_blank" : undefined}
                rel={key === "whatsapp" ? "noreferrer noopener" : undefined}
                variant={i === 0 ? "solid-inverse" : "outline-inverse"}
                icon={<Icon className="h-4 w-4" strokeWidth={1.5} />}
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                {label}
              </Button>
            ))}
          </Reveal>
        ) : (
          <p className="mt-12 font-sans text-xs uppercase tracking-[0.2em] text-warm-white/50">
            Contact details coming soon
          </p>
        )}
      </div>
    </section>
  );
}
