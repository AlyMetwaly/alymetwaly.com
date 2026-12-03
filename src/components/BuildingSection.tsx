import { Link } from "@tanstack/react-router";
import { GITHUB_URL } from "@/lib/social";
import { ScorecardProof } from "@/components/ScorecardProof";
import {
  ADOPTION_PLAYBOOK_REPO_URL,
  AGENT_PLUGINS_REPO_URL,
  SITE_SOURCE_REPO_URL,
} from "@/lib/building-links";
import { BUILDING_METRIC_IDS, PROOF_METRICS } from "@/lib/metrics";

const proofMetrics = BUILDING_METRIC_IDS.map((id) => {
  const metric = PROOF_METRICS.find((m) => m.id === id);
  if (!metric) {
    throw new Error(`Building metric "${id}" is not defined in PROOF_METRICS`);
  }
  return metric;
});

type TopicLink = { label: string; href: string };

const topics: ReadonlyArray<{
  id: string;
  title: string;
  status: string;
  paragraph: string;
  links?: ReadonlyArray<TopicLink>;
  /** Shown instead of a link while the repo is not public. */
  linkFallback?: string;
}> = [
  {
    id: "adoption-playbook",
    title: "AI coding adoption playbook",
    status: "Public",
    paragraph:
      "A practical rollout kit for moving AI coding tools from access to regular use across engineering teams. It has guides, templates and a small adoption scorecard.",
    links: ADOPTION_PLAYBOOK_REPO_URL
      ? [{ label: "View the adoption playbook repo", href: ADOPTION_PLAYBOOK_REPO_URL }]
      : [],
    linkFallback: "Repo coming soon",
  },
  {
    id: "agent-rules",
    title: "Agent rules and skills",
    status: "Partly public",
    paragraph:
      "The rules, reusable skills and review points that tell Cursor and Claude Code how to work in my repos. They live in the repo, not in chat history. Most are private. A first set is public as Cursor plugins. They are early and not yet submitted to a marketplace.",
    links: [{ label: "View the agent plugins repo", href: AGENT_PLUGINS_REPO_URL }],
  },
  {
    id: "this-website",
    title: "This website",
    status: "Public",
    paragraph:
      "The code is MIT-licensed. The site is prerendered for static hosting. The build fails if a route or an asset is missing, so broken pages never ship.",
    links: [
      { label: "Site source on GitHub", href: SITE_SOURCE_REPO_URL },
      { label: "GitHub profile", href: GITHUB_URL },
    ],
  },
  {
    id: "content-pipeline",
    title: "Content pipeline",
    status: "Private",
    paragraph:
      "Turns a brief into a published post through fixed steps. It has a quality check, and nothing goes live without my approval.",
  },
  {
    id: "keynote-os",
    title: "Keynote OS",
    status: "Private",
    paragraph:
      "Stores the talks I have delivered and pulls out reusable stories, frameworks and data points for the next one.",
  },
  {
    id: "ai-ecosystem",
    title: "AI Ecosystem",
    status: "Private",
    paragraph:
      "A 12-month system for learning the AI stack. It holds dossiers on the tools and companies I follow.",
  },
];

const sectionHeadingClass =
  "font-display text-3xl leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl";
const externalLinkClass = "link-accent-underline inline-flex min-h-11 items-center text-foreground";

export function BuildingSection() {
  return (
    <>
      <ScorecardProof />

      <section
        id="building"
        className="section-anchor border-b border-border"
        aria-labelledby="building-topics-heading"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-28">
          <div className="mb-12 sm:mb-16">
            <h2 id="building-topics-heading" className={sectionHeadingClass}>
              What I am working on.
            </h2>
          </div>
          <div className="space-y-16 sm:space-y-20">
            {topics.map((topic) => (
              <article
                key={topic.id}
                className="grid gap-6 border-t border-rule pt-10 first:border-t-0 first:pt-0 sm:gap-8 lg:grid-cols-12 lg:gap-12"
                aria-labelledby={`${topic.id}-title`}
              >
                <div className="space-y-3 lg:col-span-4">
                  <h3
                    id={`${topic.id}-title`}
                    className="font-display text-2xl tracking-tight sm:text-3xl"
                  >
                    {topic.title}
                  </h3>
                  <p className="section-eyebrow text-xs">{topic.status}</p>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {topic.paragraph}
                  </p>
                  {topic.links?.length ? (
                    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base">
                      {topic.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className={externalLinkClass}
                        >
                          {link.label}
                        </a>
                      ))}
                    </p>
                  ) : topic.linkFallback ? (
                    <p className="mt-4 inline-flex min-h-11 items-center text-base text-muted-foreground">
                      {topic.linkFallback}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-12 text-sm leading-relaxed text-muted-foreground sm:mt-16 sm:text-base">
            Built with Cursor and Claude Code, with human review, tests and guardrails.
          </p>
        </div>
      </section>

      <section
        id="building-proof"
        className="section-anchor border-b border-border"
        aria-labelledby="building-proof-heading"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-28">
          <div className="mb-12 sm:mb-16">
            <h2 id="building-proof-heading" className={sectionHeadingClass}>
              Results from enterprise rollouts.
            </h2>
          </div>
          <div className="grid border-t border-rule sm:grid-cols-3">
            {proofMetrics.map((m) => (
              <div
                key={m.id}
                className="border-b border-r border-rule px-2 py-10 last:border-r-0 sm:border-b-0 sm:[&:nth-child(3n)]:border-r-0 lg:py-14"
              >
                <div className="font-display text-5xl leading-none tracking-tight text-accent sm:text-6xl">
                  {m.value}
                </div>
                <div className="mt-4 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-12 text-base leading-relaxed text-foreground sm:mt-16 sm:text-lg">
            Want to talk about any of this?{" "}
            <Link
              to="/contact"
              className="link-accent-underline inline-flex min-h-11 items-center text-foreground"
            >
              Message me on LinkedIn or by email.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
