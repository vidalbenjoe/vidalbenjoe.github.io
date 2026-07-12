import { archiveProjects, featuredProjects } from "@/data/projects";
import ProjectFeature from "@/components/ProjectFeature";
import SectionReveal from "@/components/SectionReveal";

export default function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal>
          <p className="meta mb-4">02 — Work</p>
          <h2
            id="work-heading"
            className="max-w-3xl font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
          >
            Selected work across platforms, payments, media, sustainability, and mobile products.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            These projects are presented as stories—challenge, contribution, and significance—with
            original screenshots where available.
          </p>
        </SectionReveal>

        <div className="mt-4">
          {featuredProjects.map((project, index) => (
            <SectionReveal key={project.id}>
              <ProjectFeature project={project} index={index} />
            </SectionReveal>
          ))}
        </div>

        {archiveProjects.length > 0 && (
          <SectionReveal className="mt-20 border-t border-border pt-10">
            <h3 className="font-display text-2xl">Archive</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Additional engagements, listed as an index.
            </p>
            <ol className="mt-8">
              {archiveProjects.map((project, index) => (
                <li
                  key={project.id}
                  className="grid gap-2 border-t border-border py-5 md:grid-cols-[2rem_1.4fr_1fr_1fr_1.2fr] md:items-baseline md:gap-4"
                >
                  <span className="meta">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-display text-xl">{project.title}</span>
                  <span className="text-sm text-muted-foreground">{project.domain}</span>
                  <span className="text-sm text-muted-foreground">{project.role}</span>
                  <span className="text-sm text-muted-foreground">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                </li>
              ))}
            </ol>
          </SectionReveal>
        )}
      </div>
    </section>
  );
}
