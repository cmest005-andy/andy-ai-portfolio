import type { Metadata } from "next";
import { orbitron, inter } from "./fonts";
import "./globals.css";
import TronGridBackground from "@/components/TronGridBackground";
import ScanlineOverlay from "@/components/ScanlineOverlay";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Andy | AI Journey Portfolio",
  description:
    "A personal portfolio documenting Andy's journey learning multi-agent AI (agentic) development.",
};

/**
 * Root layout — shared shell for every route.
 *
 * Composition order matters here:
 *  1. Font variables are applied on <html> so `--font-orbitron` /
 *     `--font-inter` are available globally to the @theme tokens in
 *     globals.css (--font-display / --font-body).
 *  2. TronGridBackground and ScanlineOverlay are purely decorative,
 *     fixed, and pointer-events-none — they sit behind all page
 *     content (-z-10) and never affect layout flow.
 *  3. Navigation renders once here (not per-page) as shared layout
 *     chrome, followed by the page-specific `children`.
 *
 * Body text color/contrast is set in globals.css (`color: #e5e7eb` on
 * a near-black background) at this shell level, so every page inherits
 * legible copy by default without needing neon-on-neon text.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TronGridBackground />
        <ScanlineOverlay />
        <Navigation />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
