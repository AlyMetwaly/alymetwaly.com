export const valueChainSteps = [
  {
    id: "strategy",
    label: "Strategy",
    question: "What are we trying to achieve?",
    description:
      "Define the business outcomes AI should deliver and how success will be judged. Decide where to invest and what to stop.",
  },
  {
    id: "operating-model",
    label: "Operating Model",
    question: "Who owns what, and who decides?",
    description:
      "Set ownership and decision rights, and the roles that turn strategy into coordinated work.",
  },
  {
    id: "governance",
    label: "Governance",
    question: "How do we make decisions and manage risk?",
    description:
      "Set the guardrails and accountability that let AI scale responsibly, without slowing work more than the risk requires.",
  },
  {
    id: "adoption",
    label: "Adoption",
    question: "How do we change behaviors and ways of working?",
    description:
      "Align leaders, build skills and grow communities, so AI becomes part of everyday work.",
  },
  {
    id: "measurement",
    label: "Measurement",
    question: "How do we know what is working?",
    description:
      "Track adoption and outcomes, and feed the results into decisions. Keep the layers apart: use does not prove depth, and depth does not prove productivity.",
  },
  {
    id: "business-value",
    label: "Business Value",
    question: "What changed for the business?",
    description:
      "Turn execution and adoption into measured results in productivity, operations, customers and strategy.",
  },
] as const;

export function AITransformationValueChain() {
  return (
    <div aria-label="AI Transformation Value Chain stages">
      <ol className="border-t border-rule">
        {valueChainSteps.map((step, index) => (
          <li key={step.id}>
            <article className="py-8 lg:py-10">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-mono text-xs tracking-[0.2em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="h-px flex-1 bg-rule" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl lg:text-3xl tracking-tight leading-tight">
                {step.label}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.question}</p>
              <p className="mt-4 text-muted-foreground leading-relaxed">{step.description}</p>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
