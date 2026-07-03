import Link from "next/link";

/**
 * Home route — the site's front door and strongest visual statement of
 * the arcade/Tron theme (per the original brief: "go full force" here).
 *
 * Structure:
 *  1. Hero — introduces Andy and the purpose of the site (documenting
 *     his journey learning multi-agent/agentic AI development). The
 *     heading uses the neon glow treatment; the supporting copy stays
 *     plain light-on-dark for legibility (see globals.css body rule).
 *  2. Teaser grid — three cards linking out to the other primary
 *     routes (/journey, /crew, /projects), each with a glowing border
 *     + display-font title and a single legible, non-glow sentence
 *     describing what that page covers.
 *
 * All colors/utilities (.text-glow-*, .border-glow-*, arcade-* tokens)
 * are reused from globals.css — nothing new is defined here.
 */

/**
 * Teaser card config, kept data-driven rather than hardcoded JSX per
 * card so adding/reordering teasers later is a one-line change and the
 * three cards stay visually/structurally consistent (Open/Closed).
 */
const TEASERS = [
  {
    href: "/journey",
    title: "My AI Journey",
    description:
      "A timeline of milestones from Andy's path learning multi-agent, agentic AI development.",
    glow: "cyan",
  },
  {
    href: "/crew",
    title: "The Crew",
    description:
      "Meet the four-agent squad — Orchestrator, Developer, Reviewer, and Scribe — behind this project.",
    glow: "magenta",
  },
  {
    href: "/projects",
    title: "Projects",
    description:
      "A look at real builds, including Sandy's and Primary Care of Johns Creek, shaped along the way.",
    glow: "cyan",
  },
] as const;

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      {/* ---------------------------------------------------------------
          Hero section
          --------------------------------------------------------------- */}
      <section className="flex flex-col items-start gap-6 py-16 text-left sm:py-24">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-neon-cyan-300/80">
          Andy // Agentic AI Developer
        </p>

        <h1 className="text-glow-cyan text-4xl font-bold leading-tight sm:text-6xl">
          Learning to build with
          <br />
          <span className="text-glow-magenta">multi-agent AI.</span>
        </h1>

        {/* Body copy stays plain light-on-dark (no glow class) so it
            remains legible against the near-black arcade background. */}
        <p className="max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          Hi, I&apos;m Andy. This site is my personal portfolio and running log
          of what I&apos;m learning as I dive into agentic AI development —
          teams of AI agents that plan, build, and review software together.
          Explore my journey, meet the crew of agents I work with, and see
          the projects we&apos;ve shipped along the way.
        </p>
      </section>

      {/* ---------------------------------------------------------------
          Teaser grid — links out to the three other primary routes.
          --------------------------------------------------------------- */}
      <section
        aria-label="Site sections"
        className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-3"
      >
        {TEASERS.map((teaser) => (
          <Link
            key={teaser.href}
            href={teaser.href}
            className={`group flex flex-col gap-3 rounded-arcade-md bg-arcade-surface p-6 transition-transform hover:-translate-y-1 ${
              teaser.glow === "cyan" ? "border-glow-cyan" : "border-glow-magenta"
            }`}
          >
            <h3
              className={
                teaser.glow === "cyan" ? "text-glow-cyan" : "text-glow-magenta"
              }
            >
              {teaser.title}
            </h3>
            {/* Legible, non-glow description text */}
            <p className="text-sm leading-relaxed text-gray-300">
              {teaser.description}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
