import { ventures } from "@/data/ventures";
import SectionReveal from "@/components/SectionReveal";

export default function VentureFeature() {
  return (
    <section id="ventures" aria-labelledby="ventures-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal>
          <p className="meta mb-4">06 — Ventures</p>
          <h2
            id="ventures-heading"
            className="max-w-3xl font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
          >
            Ventures I am building alongside client and platform work.
          </h2>
        </SectionReveal>

        <div className="mt-14 space-y-16 md:space-y-24">
          {ventures.map((venture, index) => (
            <SectionReveal key={venture.id} as="article" className="border-t border-border pt-10">
              <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                <div>
                  <p className="meta">Venture {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)]">{venture.name}</h3>
                  <p className="mt-3 text-sm text-primary">{venture.role}</p>
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="meta">What it is</p>
                    <p className="mt-2 text-muted-foreground">{venture.what}</p>
                  </div>
                  <div>
                    <p className="meta">Why it exists</p>
                    <p className="mt-2 text-muted-foreground">{venture.why}</p>
                  </div>
                  <div>
                    <p className="meta">The problem</p>
                    <p className="mt-2 text-muted-foreground">{venture.problem}</p>
                  </div>
                  <div>
                    <p className="meta">Milestones</p>
                    <ul className="mt-3 space-y-2">
                      {venture.milestones.map((item) => (
                        <li key={item} className="border-l border-primary pl-4 text-sm text-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {venture.link && (
                    <a
                      href={venture.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link inline-block"
                    >
                      {venture.link.label}
                    </a>
                  )}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
