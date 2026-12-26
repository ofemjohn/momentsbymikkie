import { cn } from "@/lib/utils";

type SubmarkProps = {
  theme?: "light" | "dark";
  /** Filled circle (favicon/app-icon style) vs. an outlined ring (watermark style). */
  variant?: "outline" | "filled";
  className?: string;
};

/**
 * The momentsbymikkie monogram: two overlapping serif "M"s, offset like a
 * double-exposure frame — a nod to film photography rather than a plain
 * lettermark. Used as favicon, compact mobile mark, and watermark base.
 * Pure inline SVG so it stays crisp at 16px and at 512px.
 */
export function Submark({ theme = "light", variant = "outline", className }: SubmarkProps) {
  const ink = theme === "light" ? "#191816" : "#faf8f4";
  const rust = "#b8451f";
  const fill = variant === "filled" ? ink : "none";
  const stroke = ink;
  const textFill = variant === "filled" ? (theme === "light" ? "#faf8f4" : "#191816") : ink;

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-8 w-8", className)}
      role="img"
      aria-label="momentsbymikkie monogram"
    >
      <circle cx="32" cy="32" r="30" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text
        x="35"
        y="42"
        textAnchor="middle"
        fontFamily="var(--font-display), 'Cormorant Garamond', serif"
        fontSize="32"
        fill={rust}
        opacity="0.65"
      >
        M
      </text>
      <text
        x="29"
        y="38"
        textAnchor="middle"
        fontFamily="var(--font-display), 'Cormorant Garamond', serif"
        fontSize="32"
        fill={textFill}
      >
        M
      </text>
    </svg>
  );
}
