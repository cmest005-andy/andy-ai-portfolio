/**
 * Centralized font loading via next/font/google.
 *
 * Two distinct typefaces are loaded for two distinct purposes:
 *  - `orbitron` (display): retro-futuristic arcade look, used ONLY for
 *    headings, navigation, and buttons (see globals.css h1-h6 rule and
 *    the `font-display` theme token).
 *  - `inter` (body): a clean, highly readable sans-serif used for
 *    paragraph copy so long-form content (journey/crew pages) stays
 *    legible against the dark background instead of using the pixel
 *    font everywhere.
 *
 * Both are exposed as CSS variables so they can be referenced from
 * Tailwind's @theme block (`--font-display` / `--font-body`) without any
 * JS-side Tailwind config.
 */
import { Orbitron, Inter } from "next/font/google";

export const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
