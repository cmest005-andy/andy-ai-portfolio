import Link from "next/link";

/**
 * Projects route.
 *
 * This page now covers two distinct categories of work:
 *
 *  1. "Main Project" — Andy's golf app, his primary hands-on project,
 *     built directly with Claude Code (not the four-agent squad).
 *  2. "Squad-Built Demos" — Sandy's and Primary Care of Johns Creek,
 *     real, live sites built end-to-end by the four-agent squad
 *     (Orchestrator, Developer, Reviewer, Scribe) described on /crew.
 *
 * Visual language mirrors the patterns already established on Home
 * (src/app/page.tsx), Journey (src/app/journey/page.tsx), and Crew
 * (src/app/crew/page.tsx):
 *  - Glow headings (`.text-glow-cyan` / `.text-glow-magenta`) are used
 *    ONLY for headings/labels — never for body copy.
 *  - Body copy is always plain light-on-dark (text-gray-300), so
 *    descriptions stay legible against the near-black arcade background.
 *  - Cards reuse `bg-arcade-surface` + `.border-glow-*` +
 *    `rounded-arcade-md`, the same surface primitives used elsewhere.
 *
 * IMPORTANT (lesson logged from a prior project): do NOT use stock-photo
 * placeholder services (e.g. picsum.photos, unsplash) for card visuals —
 * that produced an irrelevant, unrelated photo on a previous build. Each
 * card here instead gets a distinct gradient "header band" built purely
 * from the existing cyan/magenta neon tokens already defined in
 * globals.css — no external images, no new colors, no second theme block.
 */

/** Shape shared by every project card, regardless of which section it
 * renders in. Keeping this as a single type (rather than duplicating
 * card markup per section) follows the Open/Closed principle — new
 * projects can be added to either list without touching render logic.
 *
 * `repoUrl` is intentionally optional: squad-built demos with public
 * repos can supply it to render a "View Source" link, while projects
 * whose repos stay private (e.g. the Main Project golf app) simply
 * omit it and the card renders without that link — no per-card
 * branching needed in the page itself. */
type Project = {
  id: string;
  name: string;
  glow: "cyan" | "magenta";
  description: string;
  url: string;
  repoUrl?: string;
};

/**
 * Andy's main, hands-on project — built directly with Claude Code,
 * not the four-agent squad. Kept as its own array (rather than a bare
 * object) so it renders through the same `ProjectCard` mapping logic
 * as the squad-built demos below. No `repoUrl` is set here since this
 * repo stays private.
 */
const MAIN_PROJECT: readonly Project[] = [
  {
    id: "golf-app",
    name: "Andy's Golf App",
    glow: "cyan",
    description:
      "A Django web application that scrapes PGA Tour golf tournament data and stores it for tracking, complete with a real user login system.",
    url: "https://playersballgolf.up.railway.app",
  },
] as const;

/**
 * Squad-built demo roster, kept data-driven (rather than hand-rolled
 * JSX blocks) so entries are easy to add/reorder later without
 * touching the rendering logic (Open/Closed principle). Each entry
 * alternates its glow accent purely for visual rhythm, reusing the
 * same two accents already defined in globals.css. Both entries
 * include a `repoUrl` since these repos are now public on GitHub.
 */
const SQUAD_PROJECTS: readonly Project[] = [
  {
    id: "sandys",
    name: "Sandy's",
    glow: "cyan",
    description:
      "A beach-themed restaurant site built to give Sandy's a warm, welcoming online home for its menu and story.",
    url: "https://sandys-production.up.railway.app",
    repoUrl: "https://github.com/cmest005-andy/sandys",
  },
  {
    id: "primary-care-johns-creek",
    name: "Primary Care of Johns Creek",
    glow: "magenta",
    description:
      "A primary care physician group site featuring a full care team, services overview, health tips blog, and appointment info.",
    url: "https://primary-care-johns-creek-production.up.railway.app",
    repoUrl: "https://github.com/cmest005-andy/primary-care-johns-creek",
  },
] as const;

/**
 * Single project card — a gradient header band (no external images)
 * plus a glow heading, plain legible description, an external
 * "Visit Site" link, and (when `repoUrl` is present) a second
 * "View Source" link. Extracted into its own component so both the
 * "Main Project" and "Squad-Built Demos" sections render identical
 * card markup (Single Responsibility: this component only knows how
 * to render one project).
 */
function ProjectCard({ project }: { project: Project }) {
  const isCyan = project.glow === "cyan";
  // Shared class string for both external links, so "Visit Site" and
  // "View Source" stay visually identical without duplicating markup.
  const linkClassName = `mt-2 inline-flex w-fit items-center gap-1 font-display text-xs uppercase tracking-[0.2em] ${
    isCyan ? "text-glow-cyan" : "text-glow-magenta"
  } hover:underline`;

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-arcade-md bg-arcade-surface ${
        isCyan ? "border-glow-cyan" : "border-glow-magenta"
      }`}
    >
      {/* Gradient header band — pure CSS gradient built from the
          existing neon token scale, standing in for imagery without
          reaching for a stock-photo placeholder service. */}
      <div
        aria-hidden="true"
        className={`h-24 w-full bg-gradient-to-r ${
          isCyan
            ? "from-neon-cyan-900 via-neon-cyan-700 to-neon-cyan-500"
            : "from-neon-magenta-900 via-neon-magenta-700 to-neon-magenta-500"
        }`}
      />

      {/* Card body — project name (label, gets glow) + plain legible
          description + external "Visit Site" link, plus an optional
          "View Source" link when a public repo is available. */}
      <div className="flex flex-col gap-3 p-6">
        <h3 className={isCyan ? "text-glow-cyan" : "text-glow-magenta"}>
          {project.name}
        </h3>
        <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
          {project.description}
        </p>
        {/* External link — opens in a new tab; rel="noopener
            noreferrer" guards against reverse-tabnabbing since this is
            a cross-origin destination. */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          Visit Site
          <span aria-hidden="true">&rarr;</span>
        </a>
        {/* "View Source" only renders when the project supplies a
            repoUrl — projects with private repos (e.g. the Main
            Project golf app) simply don't set this field, so no
            per-card conditional logic lives outside this component. */}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            View Source
            <span aria-hidden="true">&rarr;</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      {/* ---------------------------------------------------------------
          Page header — mirrors the Home/Journey/Crew hero pattern: one
          glow heading, one legible non-glow intro paragraph. Kept
          section-agnostic now that the page covers both Andy's main
          project and the squad-built demos below.
          --------------------------------------------------------------- */}
      <section className="flex flex-col items-start gap-6 py-16 text-left sm:py-20">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-neon-cyan-300/80">
          Andy // Projects
        </p>

        <h1 className="text-glow-cyan text-4xl font-bold leading-tight sm:text-5xl">
          Projects
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          A look at what Andy has shipped — from his own hands-on build to
          real, live demo sites produced with the help of an AI squad.
        </p>
      </section>

      {/* ---------------------------------------------------------------
          Main Project — Andy's golf app, built directly with Claude
          Code. Featured above the squad-built demos to make clear this
          is his primary hands-on project, not squad output.
          --------------------------------------------------------------- */}
      <section aria-label="Main project" className="flex flex-col gap-6 py-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-glow-magenta text-2xl font-bold sm:text-3xl">
            Main Project
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-gray-300">
            This is Andy&apos;s primary hands-on project — built directly
            with Claude Code, not the four-agent squad described below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:max-w-md">
          {MAIN_PROJECT.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------
          Squad-Built Demos — real, live sites built end-to-end by the
          four-agent squad described on /crew. Rendered from the
          SQUAD_PROJECTS data array; each card gets a gradient header
          band (no external images) plus a glow heading, plain legible
          description, and external "Visit Site" / "View Source" links.
          --------------------------------------------------------------- */}
      <section aria-label="Squad-built demos" className="flex flex-col gap-6 py-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-glow-cyan text-2xl font-bold sm:text-3xl">
            Squad-Built Demos
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-gray-300">
            These are real, live sites built by the four-agent squad —
            Orchestrator, Developer, Reviewer, and Scribe — described on{" "}
            <Link href="/crew" className="text-glow-magenta hover:underline">
              the Crew page
            </Link>
            . Each one shipped end to end through that same plan-build-review
            process.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {SQUAD_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
