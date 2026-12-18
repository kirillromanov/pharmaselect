import type { Config } from "tailwindcss";
import { palette, radii, typeScale } from "./src/lib/tokens";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: palette.navy,
        teal: palette.teal,
        aqua: palette.aqua,
        mint: palette.mint,
        cloud: palette.cloud,
        line: palette.line,
        amber: palette.amber,
        safety: palette.safety,
        ink: palette.inkSoft,
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        border: "var(--border)",
        ring: "var(--ring)",
      },
      borderRadius: {
        card: `${radii.cardPx / 16}rem`,
        pill: `${radii.pillPx}px`,
      },
      fontSize: {
        headline: [
          `clamp(2rem, 0.5rem + 3.75vw, ${typeScale.headlinePx / 16}rem)`,
          { lineHeight: String(typeScale.headlineLineHeight) },
        ],
        body: [
          `${typeScale.bodyPx / 16}rem`,
          { lineHeight: String(typeScale.bodyLineHeight) },
        ],
        small: [
          `${typeScale.smallPx / 16}rem`,
          { lineHeight: String(typeScale.smallLineHeight) },
        ],
      },
      maxWidth: {
        page: "76rem",
      },
      lineHeight: {
        headline: String(typeScale.headlineLineHeight),
        body: String(typeScale.bodyLineHeight),
      },
      fontWeight: {
        headline: String(typeScale.headlineWeight),
      },
    },
  },
};

export default config;
