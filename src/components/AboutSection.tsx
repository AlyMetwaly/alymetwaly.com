import aboutPhoto from "@/assets/about-ai-finland-flat-blue.jpg";

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-anchor border-b border-border"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-28">
        <div className="mb-8 lg:mb-12">
          <h1
            id="about-heading"
            className="font-display text-3xl leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl"
          >
            From silicon to operating models
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <img
              src={aboutPhoto}
              alt="Aly Metwaly smiling in a dark suit and bow tie against a blue background"
              className="w-full max-w-full aspect-[3/4] object-cover object-center"
            />
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-foreground/85 lg:col-span-7">
            <p>
              My career spans engineering, semiconductors, and enterprise AI transformation. Across
              those areas, I have stayed close to building, from analytics and dashboards at work to
              AI tools and open source projects on my own time.
            </p>
            <p>
              Curiosity has stayed constant: how complex systems work, how technology creates value,
              and how people turn ideas into results.
            </p>
            <p className="text-muted-foreground">
              Early in my career, I thought the hardest problems were technical. Years of global
              programs and cross-functional teams showed me that technology rarely changes an
              organization on its own. Change happens when people agree on the goal, make decisions
              together and act on them.
            </p>
            <p>
              That shapes how I think about AI adoption, operating models, governance, and
              organizational change. Today, I work on AI adoption across the enterprise, from
              engineering teams to company-wide programs, and on proving what it changes. I also
              build tools and workflows myself, which keeps that work grounded in how AI is actually
              used.
            </p>
            <p className="text-muted-foreground">
              Continuous learning has also remained central to my work. I believe growth comes from
              curiosity, embracing change, and having the courage to keep learning when the path is
              not yet clear.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
