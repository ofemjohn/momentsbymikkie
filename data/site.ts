// Centralized business/contact configuration.
// TODO: Replace every empty value below with Mikkie's verified details.
// Nothing here is invented — empty values are hidden by the components that read them.
export const siteConfig = {
  brand: "momentsbymikkie",
  descriptor: "PHOTO & FILM",
  tagline: "Real moments. Beautifully remembered.",
  url: "https://www.momentsbymikkie.com", // TODO: confirm production domain

  // TODO: Replace with Mikkie's verified contact details.
  email: "",
  phone: "",
  whatsapp: "", // full international number, digits only, e.g. "254712345678"

  // TODO: Replace with Mikkie's verified social profile URLs.
  instagram: "",
  youtube: "",
  tiktok: "",
  facebook: "",
} as const;

// Where finished work actually lives: Mikkie delivers final photo galleries
// through Pixieset and final films through a shared Google Drive link.
// TODO: Replace with Mikkie's real Pixieset client-login/portal URL and her
// Drive folder/shortcut URL for film delivery. Empty values are hidden by
// the components that read them — do not invent placeholder links.
export const clientDelivery = {
  pixiesetUrl: "",
  driveUrl: "",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

// Rooted at "/" (not bare "#id") so these work correctly both on the
// homepage (same-document hash scroll) and from other routes like
// /invoice/[slug] (navigates home, then scrolls to the section).
export const navItems: NavItem[] = [
  { label: "Work", href: "/#featured-work" },
  { label: "Films", href: "/#films" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function whatsappHref(number: string, message?: string) {
  const digits = number.replace(/[^\d]/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
