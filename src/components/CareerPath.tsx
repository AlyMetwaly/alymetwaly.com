type Step = {
  years: string;
  org: string;
  role: string;
  /** Education rather than work. */
  study?: boolean;
  /** One of the roles the story hangs on. */
  key?: boolean;
};

// Facts: career-os/01_MASTER_CV/career_history.md and Aly's "My path" slide.
// The Arcada master's is left out on purpose (not featured by default).
const steps: ReadonlyArray<Step> = [
  {
    years: "2011 – 2016",
    org: "Al-Shorouk Academy, Cairo",
    role: "BEng, Electronics and Telecommunications",
    study: true,
  },
  { years: "2017", org: "Valeo, Cairo", role: "Embedded Software Engineer, automotive", key: true },
  {
    years: "2017 – 2019",
    org: "KTH Stockholm · University of Turku",
    role: "EIT Digital double MSc, Embedded Systems",
    study: true,
  },
  { years: "2018", org: "Ericsson · RISE SICS", role: "Test automation, compiler toolchains" },
  {
    years: "2019",
    org: "Helvar, Espoo",
    role: "Master's thesis: embedded AI, published at INTESA 2019",
  },
  {
    years: "2019 – 2021",
    org: "Nokia",
    role: "Silicon engineer, product owner, CI/CD leader",
  },
  {
    years: "2020 – 2024",
    org: "Laurea UAS, Espoo",
    role: "MBA, Leading Transformational Change",
    study: true,
  },
  {
    years: "2020 – Present",
    org: "Nokia",
    role: "Change Leader and Transformation Manager",
    key: true,
  },
  { years: "2022 – 2025", org: "Nokia", role: "R&D Project Manager, 5G/6G hardware", key: true },
  {
    years: "2026 – Present",
    org: "Nokia",
    role: "Enterprise Transformation Management: company-wide AI",
    key: true,
  },
];

const legendDot = "inline-block h-3 w-3 rounded-full border-2 border-accent";

export function CareerPath() {
  return (
    <section
      id="path"
      className="section-anchor border-b border-border"
      aria-labelledby="path-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-24">
        <p className="section-eyebrow">My story</p>
        <h2
          id="path-heading"
          className="mt-3 font-display text-3xl leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl"
        >
          My path, <em className="italic text-accent">2011 to today.</em>
        </h2>

        <ol className="relative mt-10 before:absolute before:bottom-6 before:left-3 before:top-6 before:w-px before:bg-border">
          {steps.map((step) => (
            <li
              key={`${step.years}-${step.org}`}
              className={`relative grid gap-x-8 gap-y-1 rounded-md py-3 pl-11 pr-4 sm:grid-cols-[9rem_18rem_1fr] sm:items-baseline ${step.key ? "bg-muted" : ""}`}
            >
              <span
                aria-hidden="true"
                className={`absolute left-[5px] top-[1.2rem] h-[15px] w-[15px] rounded-full border-2 border-accent ${step.study ? "bg-background" : "bg-accent"}`}
              />
              <span className="font-mono text-xs tracking-[0.12em] text-accent">{step.years}</span>
              <span className="text-sm font-medium">{step.org}</span>
              <span
                className={`text-sm ${step.key ? "font-medium text-foreground" : "text-muted-foreground"}`}
              >
                {step.study ? <span className="sr-only">Study: </span> : null}
                {step.role}
              </span>
            </li>
          ))}
        </ol>

        <div
          aria-hidden="true"
          className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-2">
            <i className={`${legendDot} bg-accent`} />
            Work
          </span>
          <span className="inline-flex items-center gap-2">
            <i className={`${legendDot} bg-background`} />
            Study
          </span>
          <span className="inline-flex items-center gap-2">
            <i className="inline-block h-3.5 w-7 rounded bg-muted" />
            Key roles
          </span>
        </div>
      </div>
    </section>
  );
}
