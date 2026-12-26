import { cn } from "@/lib/utils";
import { Submark } from "@/components/brand/Submark";

type LogoProps = {
  /** The background this logo sits on — determines ink color, not layout. */
  theme?: "light" | "dark";
  layout?: "horizontal" | "stacked";
  showDescriptor?: boolean;
  /** Hide the monogram icon and render the wordmark alone. */
  showMark?: boolean;
  className?: string;
};

/**
 * The momentsbymikkie brand mark: the double-exposure "M" monogram (see
 * Submark) paired with the wordmark. "moments" and "mikkie" are set at the
 * same size in the display serif — roman and italic of the same face,
 * rather than two mismatched sizes — with "by" reduced to a small tracked
 * connector in between, and "PHOTO & FILM" tracked out beneath in the UI
 * sans. Recreated in type/SVG rather than a raster logo file.
 */
export function Logo({
  theme = "light",
  layout = "horizontal",
  showDescriptor = true,
  showMark = true,
  className,
}: LogoProps) {
  const ink = theme === "light" ? "text-ink" : "text-warm-white";
  const descriptorInk = theme === "light" ? "text-ink/60" : "text-warm-white/65";
  const accent = theme === "light" ? "text-rust" : "text-rust-glow";

  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-2.5",
        layout === "stacked" && "flex-col items-start gap-2",
        className,
      )}
    >
      {showMark ? (
        <Submark theme={theme} variant="outline" className="h-[1.7em] w-[1.7em] shrink-0" />
      ) : null}
      <span className="flex flex-col items-start gap-1">
        <span className="flex items-baseline gap-[0.22em]">
          <span className={cn("font-display text-[1.5em] leading-none tracking-tight", ink)}>
            moments
          </span>
          <span
            className={cn(
              "font-sans text-[0.4em] font-semibold uppercase tracking-[0.25em]",
              descriptorInk,
            )}
          >
            by
          </span>
          <span className={cn("font-display text-[1.5em] italic leading-none tracking-tight", accent)}>
            mikkie
          </span>
        </span>
        {showDescriptor ? (
          <span
            className={cn(
              "font-sans text-[0.28em] font-medium uppercase tracking-[0.3em]",
              descriptorInk,
            )}
          >
            Photo &amp; Film
          </span>
        ) : null}
      </span>
    </span>
  );
}
