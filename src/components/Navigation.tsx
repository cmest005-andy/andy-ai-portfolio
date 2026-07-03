"use client";

/**
 * Navigation
 * ----------
 * Shared layout chrome linking to all four site routes. Kept as a
 * standalone component (not embedded per-page) so it can be composed
 * once in the root layout and reused consistently. Uses the display
 * font + neon theme tokens to stay on-brand with the arcade aesthetic,
 * and highlights the active route for orientation.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/journey", label: "My Journey" },
  { href: "/crew", label: "The Crew" },
  { href: "/projects", label: "Projects" },
] as const;

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-arcade-border bg-arcade-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-lg font-bold text-glow-cyan"
        >
          ANDY.AI
        </Link>

        <ul className="flex items-center gap-2 sm:gap-4">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`font-display rounded-arcade-sm px-3 py-2 text-xs uppercase tracking-wide transition-colors sm:text-sm ${
                    isActive
                      ? "border-glow-magenta text-neon-magenta-300"
                      : "text-gray-300 hover:text-neon-cyan-300"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
