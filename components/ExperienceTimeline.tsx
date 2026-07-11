import { experienceEntries } from "@/data/timeline";
import SectionReveal from "@/components/SectionReveal";

export default function ExperienceTimeline() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal>
          <p className="meta mb-4">03 — Experience</p>
          <h2
            id="experience-heading"
            className="max-w-3xl font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
          >
            A career story from mobile engineering to technical leadership and ventures.
          </h2>
        </SectionReveal>

        <ol className="mt-14">
          {experienceEntries.map((entry) => (
            <li key={entry.id} className="border-t border-border py-8 md:py-10">
              <SectionReveal className="grid gap-4 md:grid-cols-[8rem_1fr] md:gap-10">
                <p className="meta pt-1">{entry.years}</p>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl">{entry.role}</h3>
                  <p className="mt-1 text-sm text-primary">{entry.organization}</p>
                  <p className="mt-4 max-w-3xl text-muted-foreground">{entry.description}</p>
                  <p className="mt-3 max-w-3xl text-sm text-foreground">
                    <span className="text-muted-foreground">Impact — </span>
                    {entry.impact}
                  </p>
                </div>
              </SectionReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
