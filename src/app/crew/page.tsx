/**
 * The Crew route — the five-agent explainer.
 *
 * Explains how the actual squad that builds/maintains this site (and
 * Andy's other projects) works: five CrewAI agents, each with a single
 * responsibility, running sequentially on every task.
 *
 * Visual language mirrors the patterns already established on Home
 * (src/app/page.tsx) and Journey (src/app/journey/page.tsx):
 *  - Glow headings (`.text-glow-cyan` / `.text-glow-magenta`) are used
 *    ONLY for headings/panel titles/labels — never for body copy.
 *  - Body copy is always plain light-on-dark (text-gray-300), so
 *    long-form paragraphs stay legible against the near-black arcade
 *    background (see the body rule documented in globals.css).
 *  - Cards reuse `bg-arcade-surface` + `.border-glow-*` +
 *    `rounded-arcade-md`, the same surface primitives used elsewhere.
 *
 * The five agent panels are styled like labeled terminal/console
 * windows (a monospace-feel header bar, similar to a window titlebar)
 * to lean into the arcade theme, but this is pure JSX/Tailwind
 * composition — no new colors, tokens, or global CSS are introduced.
 */

/**
 * Source-of-truth URL for the squad's public GitHub repo. Kept as a
 * single named constant (rather than inlined in JSX) so it's easy to
 * update in one place if the repo ever moves or is renamed.
 */
const SQUAD_REPO_URL = "https://github.com/cmest005-andy/crewai_agents";

/**
 * Agent roster, kept data-driven (rather than five hand-rolled JSX
 * blocks) so the squad lineup is easy to reorder/extend later without
 * touching the rendering logic (Open/Closed). Each entry alternates its
 * glow accent purely for visual rhythm, reusing the same two accents
 * already defined in globals.css.
 */
const AGENTS = [
  {
    id: "orchestrator",
    terminalTitle: "orchestrator@squad:~$",
    name: "Orchestrator",
    glow: "cyan",
    body: "The Orchestrator plans the work and never writes code itself. Before drafting a plan, it reviews past project memory and known errors so it isn't starting blind. It then breaks the task down into a clear, numbered list of steps and hands that plan off to the Developer to execute.",
  },
  {
    id: "developer",
    terminalTitle: "developer@squad:~$",
    name: "Developer",
    glow: "magenta",
    body: "The Developer executes the Orchestrator's plan step by step. It reads existing files before editing them, writes the actual code, and runs a verify/build command afterward to confirm nothing broke before handing the work off to the Reviewer.",
  },
  {
    id: "reviewer",
    terminalTitle: "reviewer@squad:~$",
    name: "Reviewer",
    glow: "cyan",
    body: "The Reviewer reads every file the Developer changed and checks it for correctness and security, and confirms the work actually matches the original plan — flagging any scope creep along the way. It issues one of three verdicts: APPROVED, APPROVED WITH COMMENTS, or NEEDS REVISION.",
  },
  {
    id: "visual-qa",
    terminalTitle: "visual-qa@squad:~$",
    name: "Visual QA Engineer",
    glow: "magenta",
    body: "The Visual QA Engineer closes a gap the Reviewer can't — it actually starts the project's dev server, loads every page in a real headless browser, and checks for problems that only show up at runtime: WCAG contrast failures, pages rendering as default black-on-white because a theme silently failed to apply, and broken images. It only runs for stacks with a browsable UI (Next.js, Nuxt, SvelteKit, React, Vue), and issues one of three verdicts: PASS, PASS WITH WARNINGS, or FAIL.",
  },
  {
    id: "scribe",
    terminalTitle: "scribe@squad:~$",
    name: "Scribe",
    glow: "cyan",
    body: "The Scribe is the last agent to run on every task. It writes a short summary of what was built into that project's persistent memory, and logs any resolved errors or lessons learned to both a project-specific error log and a cross-project global error log, so the whole squad benefits going forward.",
  },
] as const;

/**
 * Total agent count, derived from the roster rather than hardcoded, so
 * layout logic below (orphan-avoidance in the grid) stays correct even
 * if the roster is extended/reordered later.
 */
const AGENT_COUNT = AGENTS.length;

export default function CrewPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      {/* ---------------------------------------------------------------
          Page header — mirrors the Home/Journey hero pattern: one glow
          heading, one legible non-glow intro paragraph, plus a
          prominent link to the squad's actual public source code.
          --------------------------------------------------------------- */}
      <section className="flex flex-col items-start gap-6 py-16 text-left sm:py-20">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-neon-cyan-300/80">
          Andy // The Crew
        </p>

        <h1 className="text-glow-magenta text-4xl font-bold leading-tight sm:text-5xl">
          The Crew
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          This site — and the rest of Andy&apos;s projects — is built by a
          five-agent CrewAI squad, not a single chatbot. Each agent has one
          job, runs in a fixed sequence, and hands off cleanly to the next.
          Here&apos;s how each one works.
        </p>

        {/* External link to the squad's real source — reuses the same
            "Visit Site" link pattern from /projects (glow-colored text,
            new tab, rel="noopener noreferrer" to guard against
            reverse-tabnabbing on this cross-origin destination). */}
        <a
          href={SQUAD_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-fit items-center gap-1 font-display text-xs uppercase tracking-[0.2em] text-glow-cyan hover:underline"
        >
          View squad.py on GitHub
          <span aria-hidden="true">&rarr;</span>
        </a>
      </section>

      {/* ---------------------------------------------------------------
          Agent panels — styled like labeled terminal windows, one per
          agent, rendered in strict squad order (Orchestrator, Developer,
          Reviewer, Visual QA Engineer, Scribe).

          Grid: 1 column on mobile, 2 on small screens, 3 on large
          screens and up. With 5 panels, the 2-column breakpoint would
          otherwise leave a single orphaned panel in the last row, so
          the final panel spans both columns at that breakpoint only
          (and reverts to a normal single column at the 3-column
          breakpoint, where 5 panels sit evenly as 3 + 2).
          --------------------------------------------------------------- */}
      <section
        aria-label="The five-agent squad"
        className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {AGENTS.map((agent, index) => {
          // True only for the last panel when the roster count is odd
          // and we're at the 2-column breakpoint — the case that would
          // otherwise strand a single panel alone in its own row.
          const isOrphanAtTwoColumns =
            index === AGENT_COUNT - 1 && AGENT_COUNT % 2 !== 0;

          return (
            <article
              key={agent.id}
              className={`flex flex-col overflow-hidden rounded-arcade-md bg-arcade-surface ${
                agent.glow === "cyan" ? "border-glow-cyan" : "border-glow-magenta"
              } ${isOrphanAtTwoColumns ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              {/* Terminal-style header bar — window "titlebar" dots plus a
                  monospace-feel prompt label, using the display font that's
                  already used for headings/labels site-wide. */}
              <header
                className={`flex items-center gap-2 border-b px-4 py-2 ${
                  agent.glow === "cyan"
                    ? "border-neon-cyan-700/60"
                    : "border-neon-magenta-700/60"
                }`}
              >
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-neon-magenta-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-arcade-border" />
                </span>
                <span
                  className={`font-display text-xs tracking-tight ${
                    agent.glow === "cyan" ? "text-glow-cyan" : "text-glow-magenta"
                  }`}
                >
                  {agent.terminalTitle}
                </span>
              </header>

              {/* Panel body — agent name (label, gets glow) + plain legible
                  description copy (never glow). */}
              <div className="flex flex-col gap-2 p-6">
                <h3
                  className={
                    agent.glow === "cyan" ? "text-glow-cyan" : "text-glow-magenta"
                  }
                >
                  {agent.name}
                </h3>
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                  {agent.body}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      {/* ---------------------------------------------------------------
          Why this matters — the memory + error-log system, with a
          concrete real-world callout example.
          --------------------------------------------------------------- */}
      <section aria-label="Why this matters" className="flex flex-col gap-6 py-12">
        <h2 className="text-glow-cyan text-2xl font-bold sm:text-3xl">
          Why this matters
        </h2>

        <p className="max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg">
          The reason this squad works as a team and not just five separate
          prompts is the Scribe&apos;s memory + error-log system. Because the
          Scribe writes a summary of every task into that project&apos;s
          persistent memory, the Orchestrator never starts a new task
          blind — it can look back at what was already built and why.
          And because resolved errors get logged as lessons in both a
          project-specific and a cross-project global error log, a mistake
          made once on one project doesn&apos;t get repeated on the next
          one. That compounding memory is what lets the squad actually
          improve over time.
        </p>

        {/* Highlighted callout — reuses the existing card/border-glow
            pattern rather than inventing a new style, per the
            established visual language. */}
        <div className="flex flex-col gap-3 rounded-arcade-md bg-arcade-surface p-6 border-glow-magenta">
          <p className="font-display text-xs uppercase tracking-[0.2em] text-glow-magenta">
            Logged lesson: Tailwind v4 config
          </p>
          <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
            On an earlier project, a whole site rendered completely
            unstyled — plain black text on a white background, like a bare
            document — even though every component was written with custom
            Tailwind utility classes. The theme tokens had been defined in
            a JS config file, but Tailwind v4&apos;s CSS-first configuration
            model silently ignores a JS config file unless it&apos;s
            explicitly linked, so none of those utility classes ever
            generated any CSS — with zero build errors to point at the
            problem. The Scribe logged this as a resolved lesson in the
            cross-project global error log. Because of that, later
            projects — including this very site — defined all theme
            tokens correctly via a CSS <code>@theme</code> block in{" "}
            <code>globals.css</code> from the very start, and that mistake
            has never been repeated since.
          </p>
        </div>
      </section>
    </div>
  );
}
