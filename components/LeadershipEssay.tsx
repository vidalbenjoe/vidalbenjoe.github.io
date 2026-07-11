import { leadershipPrinciples } from "@/data/leadership";
import SectionReveal from "@/components/SectionReveal";

export default function LeadershipEssay() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal className="max-w-3xl">
          <p className="meta mb-4">05 — Leadership</p>
          <h2
            id="leadership-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
          >
            How I approach technical leadership
          </h2>
          <p className="mt-6 text-muted-foreground">
            Leadership, for me, is less about having every answer and more about creating enough
            clarity that good decisions can compound. These principles guide how I work with
            engineers and stakeholders.
          </p>
        </SectionReveal>

        <ol className="mt-14 max-w-3xl space-y-10">
          {leadershipPrinciples.map((principle, index) => (
            <SectionReveal key={principle.title} as="li">
              <p className="meta">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-2xl md:text-3xl">{principle.title}</h3>
              <p className="mt-3 text-muted-foreground">{principle.description}</p>
            </SectionReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
