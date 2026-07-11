import { practiceGroups } from "@/data/expertise";
import SectionReveal from "@/components/SectionReveal";

export default function TechnicalPractice() {
  return (
    <section id="practice" aria-labelledby="practice-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal>
          <p className="meta mb-4">04 — Practice</p>
          <h2
            id="practice-heading"
            className="max-w-3xl font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
          >
            Technical practice
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Tools matter, but only in service of judgment. These are the areas where I have spent the
            most time thinking and shipping.
          </p>
        </SectionReveal>

        <div className="mt-14">
          {practiceGroups.map((group, index) => (
            <SectionReveal
              key={group.id}
              as="article"
              className="grid gap-4 border-t border-border py-8 md:grid-cols-[12rem_1fr] md:gap-10 md:py-10"
            >
              <p className="meta pt-1">
                {String(index + 1).padStart(2, "0")} / {group.title}
              </p>
              <div>
                <h3 className="font-display text-2xl">{group.title}</h3>
                <p className="mt-3 max-w-3xl text-muted-foreground">{group.pointOfView}</p>
                <p className="mt-4 text-sm text-foreground">
                  {group.technologies.join(" · ")}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
