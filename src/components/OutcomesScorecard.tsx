const definitions = [
  {
    label: "Efficiency",
    line: "One task done faster, with less effort.",
    measured: "Task time, time saved reported by developers, developer friction.",
  },
  {
    label: "Productivity",
    line: "More reliable software delivered by the whole system, with quality held.",
    measured: "PR cycle time, lead time, throughput, rework, failures.",
  },
];

const groups = [
  {
    name: "Speed",
    metrics: [
      ["PR cycle time", "Opening a pull request to merging it. Does saved coding time survive review?"],
      ["Time to first review", "The early warning. AI code can flood the people who review it."],
      ["Lead time for changes", "Commit to production. Do team gains reach customers?"],
    ],
  },
  {
    name: "Review health",
    metrics: [
      ["PR size", "Unchecked AI makes pull requests bigger, and big ones get weaker reviews."],
      ["Review load", "Requests per reviewer. Is review capacity keeping up with output?"],
    ],
  },
  {
    name: "Quality",
    metrics: [
      ["Rework rate", "Code rewritten soon after it merged. Catches fast output that does not hold."],
      ["Change failure rate", "Changes that cause an incident or rollback. The guardrail on speed."],
    ],
  },
  {
    name: "Experience",
    metrics: [
      ["Developer friction", "A short, repeated pulse. If people spend more time fixing AI output, use will fade."],
    ],
  },
];

const rules = [
  {
    name: "Expand",
    when: "Cycle time falls against baseline. Size, rework and failures hold.",
    then: "Extend to comparable teams and use cases.",
  },
  {
    name: "Hold",
    when: "Use is high but delivery is flat, or the data is too early to read.",
    then: "Stop adding seats. Find where the saved time goes.",
  },
  {
    name: "Fix",
    when: "Coding is faster, but review queues, size or rework climb.",
    then: "Smaller changes, more review capacity, redesigned workflow.",
  },
  {
    name: "Stop",
    when: "Quality or reliability problems persist after a fair fix.",
    then: "Retire the use case and give the licenses to a team that will use them.",
  },
];

const honest = [
  "Teams, never individuals.",
  "A baseline before rollout.",
  "Matched teams for comparison.",
  "Every speed metric paired with a quality metric.",
  "Medians, not averages.",
  "Thresholds set before the results arrive.",
];

export function OutcomesScorecard() {
  return (
    <section
      id="scorecard"
      className="section-anchor border-t border-border"
      aria-labelledby="scorecard-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Engineering outcomes
          </p>
          <h2
            id="scorecard-heading"
            className="font-display text-3xl leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl"
          >
            Efficiency is not <em className="italic text-accent">productivity</em>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            AI makes writing code faster, not shipping software. A developer can finish a task in
            less time while the team delivers no more. My job is to close that gap, and to prove it
            with numbers that hold up.
          </p>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-16">
          {definitions.map((d) => (
            <article key={d.label} className="border-t border-rule pt-6">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {d.label}
              </div>
              <p className="mt-3 font-display text-xl leading-tight tracking-tight sm:text-2xl">
                {d.line}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <span className="text-foreground">Read it in: </span>
                {d.measured}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Saved time leaks into review queues, rework, waiting on approvals and slow pipelines. Some
          of it should go to design, testing and a calmer workload. It only becomes productivity
          when the system turns it into delivered work.
        </p>

        <div className="mt-16 border-t border-rule pt-12 lg:mt-20 lg:pt-16">
          <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
            The scorecard
          </h3>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Eight metrics, in four groups. Speed is never read alone. Deployment frequency, time to
            restore and defect rate are context, not targets.
          </p>
          <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <div key={g.name} className="min-w-0">
                <div className="border-t border-rule pt-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {g.name}
                </div>
                <dl className="mt-4 space-y-5">
                  {g.metrics.map(([term, why]) => (
                    <div key={term}>
                      <dt className="font-medium text-foreground">{term}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{why}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-rule pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
              How I measure honestly
            </h3>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {honest.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
              What I do with the numbers
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              A number only matters if it changes a decision.
            </p>
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {rules.map((r) => (
                <article key={r.name} className="border-t border-rule pt-4">
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {r.name}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">{r.when}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {r.then}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
