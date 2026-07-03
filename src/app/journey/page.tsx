/**
 * My AI Journey route.
 *
 * A first-person, reflective narrative from Andy walking through the
 * five milestones that got him from "how does this even work" to running
 * a persistent, memory-backed CrewAI squad on real projects.
 *
 * Structure mirrors the visual language already established on the Home
 * page (src/app/page.tsx):
 *  - Heading uses a single `.text-glow-*` utility, never stacked/mixed.
 *  - Body copy is always plain light-on-dark (text-gray-300), never glow,
 *    so long-form paragraphs stay legible per the rule documented in
 *    globals.css.
 *  - Cards reuse `bg-arcade-surface` + `.border-glow-*` + `rounded-arcade-md`,
 *    the same "teaser card" primitives from the Home page, rather than
 *    inventing new surface styles.
 *
 * No new colors, theme tokens, or shared layout chrome are introduced
 * here — Navigation/TronGridBackground/ScanlineOverlay are already
 * composed once in the root layout (src/app/layout.tsx).
 */

/**
 * Milestone content, kept data-driven (rather than five hand-rolled JSX
 * blocks) so the timeline is easy to reorder/extend later without
 * touching the rendering logic (Open/Closed). Each milestone alternates
 * its glow accent (cyan/magenta) purely for visual rhythm — the same two
 * accents already defined in globals.css, nothing new.
 */
const MILESTONES = [
  {
    number: "01",
    title: "Understanding the primitives",
    glow: "cyan",
    body: "I started from pretty much zero on the agent side of things. The first real unlock for me was realizing that an LLM calling a \"tool\" isn't magic — it's just a model deciding to emit a structured request, and something on my side actually running the code and handing the result back. Once that clicked, the next piece followed naturally: a system prompt isn't just instructions, it's how you carve one general-purpose model into a distinct role. Tell it it's a reviewer instead of a developer, and it behaves like one. That was the moment \"agent\" stopped being a buzzword and started being something I could actually build.",
  },
  {
    number: "02",
    title: "Building a first simple multi-agent team",
    glow: "magenta",
    body: "Armed with that, I put together my first real multi-agent setup — nothing fancy, just three roles: an orchestrator to break down the work, a developer to write it, and a reviewer to check it before it shipped. Getting them to actually hand off to each other cleanly was harder than I expected. My first few attempts either had agents talking past each other or the orchestrator just doing everything itself out of habit. But once the handoffs worked, it was the first time it felt like I was managing a small team instead of prompting a chatbot.",
  },
  {
    number: "03",
    title: "Adding memory and context",
    glow: "cyan",
    body: "The team worked, but every run started from a blank slate — the developer had no idea what the reviewer had flagged last time, and I was re-explaining context constantly. So I gave the agents file-based memory: plain files they could read at the start of a run and write to at the end. It's a simple idea, but it changed everything. Agents could recall decisions, avoid repeating mistakes, and actually build on prior work instead of me acting as their memory by hand every single time.",
  },
  {
    number: "04",
    title: "Wiring the team to a real codebase",
    glow: "magenta",
    body: "Toy examples only teach you so much. The real test was connecting the agents to an actual project — letting them read real files, understand real project structure, and write real changes instead of me copy-pasting snippets back and forth. This is also where I got a crash course in guardrails: agents with real file access need real boundaries, verification steps, and a human (me) reviewing the diff before anything ships. It was messier and slower than the toy version, but it's also when the work started feeling genuinely useful.",
  },
  {
    number: "05",
    title: "Evolving into a CrewAI-based squad",
    glow: "cyan",
    body: "Eventually my hand-rolled orchestration started showing its seams, so I rebuilt the whole thing on top of CrewAI. What's running now is a four-agent squad — Orchestrator, Developer, Reviewer, and Scribe — each with a clear role, plus persistent memory scoped per project so context survives between sessions. The part I'm most proud of is the cross-project error log: mistakes and lessons from one project get carried forward into the next, so the squad genuinely gets better over time instead of relearning the same lessons on every new build. This site is one of the projects that squad shipped.",
  },
] as const;

export default function JourneyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      {/* ---------------------------------------------------------------
          Page header — mirrors the Home page hero's glow + plain-copy
          pattern: one glow heading, one legible non-glow intro paragraph.
          --------------------------------------------------------------- */}
      <section className="flex flex-col items-start gap-6 py-16 text-left sm:py-20">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-neon-cyan-300/80">
          Andy // My AI Journey
        </p>

        <h1 className="text-glow-cyan text-4xl font-bold leading-tight sm:text-5xl">
          My AI Journey
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
          This is the path I took getting into agentic AI development —
          not a straight line, and definitely not something I had figured
          out from day one. Here are the five milestones that actually
          moved the needle for me, in the order they happened.
        </p>
      </section>

      {/* ---------------------------------------------------------------
          Timeline — vertical stack of milestone cards. Each card is its
          own step with a glowing numbered marker, a glow title, and
          plain legible body copy (never glow, per globals.css rule).
          --------------------------------------------------------------- */}
      <section aria-label="Journey milestones" className="flex flex-col gap-6 py-8">
        {MILESTONES.map((milestone) => (
          <article
            key={milestone.number}
            className={`flex flex-col gap-4 rounded-arcade-md bg-arcade-surface p-6 sm:flex-row sm:gap-6 ${
              milestone.glow === "cyan" ? "border-glow-cyan" : "border-glow-magenta"
            }`}
          >
            {/* Numbered marker */}
            <div
              className={`flex-shrink-0 font-display text-3xl font-bold sm:text-4xl ${
                milestone.glow === "cyan" ? "text-glow-cyan" : "text-glow-magenta"
              }`}
              aria-hidden="true"
            >
              {milestone.number}
            </div>

            {/* Title + body */}
            <div className="flex flex-col gap-2">
              <h3
                className={
                  milestone.glow === "cyan" ? "text-glow-cyan" : "text-glow-magenta"
                }
              >
                {milestone.title}
              </h3>
              {/* Legible, non-glow narrative copy */}
              <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                {milestone.body}
              </p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
