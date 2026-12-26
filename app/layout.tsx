import type { Metadata } from "next";
import { Instrument_Serif, Instrument_Sans } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

// Instrument Serif + Instrument Sans: a typeface pair released together by
// the same studio, used deliberately instead of a script font — the
// italic serif carries the "signature" accent role that a cursive face
// (Petit Formal Script) used to, without the generic wedding-template look.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "momentsbymikkie | Photography & Videography",
    template: `%s | ${siteConfig.brand}`,
  },
  description:
    "Photography and videography for meaningful moments, stories and celebrations.",
  openGraph: {
    title: "momentsbymikkie | Photography & Videography",
    description:
      "Photography and videography for meaningful moments, stories and celebrations.",
    siteName: siteConfig.brand,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "momentsbymikkie | Photography & Videography",
    description:
      "Photography and videography for meaningful moments, stories and celebrations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${instrumentSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-warm-white text-ink"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
