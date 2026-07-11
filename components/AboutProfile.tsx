import { profileFacts } from "@/data/site";
import SectionReveal from "@/components/SectionReveal";

export default function AboutProfile() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-space section-rule">
      <div className="container-page">
        <p className="meta mb-8">01 — About</p>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionReveal>
            <h2
              id="about-heading"
              className="font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] text-balance"
            >
              Clarity, craft, and work that holds up in the world.
            </h2>
          </SectionReveal>

          <SectionReveal className="space-y-6 text-muted-foreground">
            <p>
              I approach engineering as a long conversation between people, systems, and constraints.
              The best technical decisions are usually the ones that make ownership clearer and
              future change less expensive.
            </p>
            <p>
              As a technical lead I spend as much time on mentorship, architecture, and delivery
              rhythm as I do on code. As a founder I care about products that are useful—commercially
              and socially—especially where technology can support sustainability and better
              infrastructure.
            </p>
            <p>
              Through Cirkulo+ and StrataLabs I keep one foot in purpose-driven systems and another
              in disciplined product engineering. Both ask the same question: what is worth building,
              and how do we build it well?
            </p>
          </SectionReveal>
        </div>

        <SectionReveal className="mt-14 grid gap-0 border-t border-border sm:grid-cols-2 lg:grid-cols-5">
          {profileFacts.map((fact) => (
            <div key={fact.label} className="border-b border-border py-5 sm:border-r sm:px-4 lg:border-b-0 sm:last:border-r-0 lg:[&:nth-child(5)]:border-r-0">
              <p className="meta">{fact.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{fact.value}</p>
            </div>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
