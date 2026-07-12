import Image from "next/image";
import type { Project } from "@/data/projects";

const visualCopy: Record<Project["visual"], { title: string; lines: string[] }> = {
  telematics: {
    title: "Telematics",
    lines: ["Vehicle systems", "Android platform", "Team of 8"],
  },
  payments: {
    title: "Payments",
    lines: ["Multi-rail", "PCI-DSS", "Partner APIs"],
  },
  sustainability: {
    title: "Sustainability",
    lines: ["Waste traceability", "EPR", "UNDP 2021"],
  },
  community: {
    title: "Community",
    lines: ["Plastic recovery", "Rewards", "National media"],
  },
  media: {
    title: "Media",
    lines: ["46 properties", "Analytics", "Personalization"],
  },
  health: {
    title: "Health",
    lines: ["Wellness data", "iOS", "Australia"],
  },
  gaming: {
    title: "Games",
    lines: ["Android", "Interactive", "Boxing"],
  },
  consumer: {
    title: "Consumer",
    lines: ["Mobile retail", "Product flows", "Brand apps"],
  },
  mobility: {
    title: "Mobility",
    lines: ["NCR+", "Ride booking", "Everyday travel"],
  },
  culture: {
    title: "Culture",
    lines: ["Baybayin", "Interactive lessons", "Script practice"],
  },
};

function ProjectVisual({ project }: { project: Project }) {
  const copy = visualCopy[project.visual];

  if (project.image) {
    return (
      <figure className="group relative overflow-hidden border border-border bg-surface">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[color-mix(in_srgb,var(--surface)_70%,var(--background))] md:aspect-[21/10]">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1152px"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02] md:p-5"
            priority={project.id === "bayad"}
          />
        </div>
        <figcaption className="border-t border-border px-5 py-4">
          <p className="meta text-primary">{copy.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {copy.lines.join(" · ")}
          </p>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className="group relative min-h-64 overflow-hidden border border-border bg-surface md:min-h-80"
      aria-label={`${project.title} visual composition`}
    >
      <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.02]">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(145deg, color-mix(in srgb, var(--primary) 8%, var(--surface)), var(--surface) 55%, color-mix(in srgb, var(--secondary) 6%, var(--surface)))`,
          }}
          aria-hidden="true"
        />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 640 400" role="presentation">
          <line x1="40" y1="40" x2="600" y2="40" stroke="var(--border)" />
          <line x1="40" y1="360" x2="600" y2="360" stroke="var(--border)" />
          <rect x="80" y="100" width="200" height="140" fill="none" stroke="var(--primary)" strokeOpacity="0.35" />
          <circle cx="460" cy="170" r="70" fill="none" stroke="var(--secondary)" strokeOpacity="0.35" />
        </svg>
      </div>
      <figcaption className="relative flex h-full min-h-64 flex-col justify-between p-6 md:min-h-80 md:p-8">
        <p className="meta text-primary">{copy.title}</p>
        <ul className="space-y-1">
          {copy.lines.map((line) => (
            <li key={line} className="font-display text-2xl text-foreground md:text-3xl">
              {line}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

type Props = { project: Project; index: number };

export default function ProjectFeature({ project, index }: Props) {
  const meta = (
    <dl className="grid gap-3 text-sm sm:grid-cols-3">
      <div>
        <dt className="meta">Period</dt>
        <dd className="mt-1">{project.period}</dd>
      </div>
      <div>
        <dt className="meta">Role</dt>
        <dd className="mt-1">{project.role}</dd>
      </div>
      <div>
        <dt className="meta">Domain</dt>
        <dd className="mt-1">{project.domain}</dd>
      </div>
    </dl>
  );

  const body = (
    <div className="space-y-5">
      <p className="text-muted-foreground">{project.description}</p>
      <p>
        <span className="font-medium text-foreground">Contribution. </span>
        <span className="text-muted-foreground">{project.contribution}</span>
      </p>
      <p>
        <span className="font-medium text-foreground">Significance. </span>
        <span className="text-muted-foreground">{project.outcome}</span>
      </p>
      <p className="meta !normal-case !tracking-normal">
        {project.technologies.join(" · ")}
      </p>
      {project.link && (
        <p>
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {project.link.label}
          </a>
        </p>
      )}
    </div>
  );

  if (project.layout === "full") {
    return (
      <article className="border-t border-border pt-12 md:pt-16">
        <p className="meta mb-4">Project {String(index + 1).padStart(2, "0")}</p>
        <h3 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)]">{project.title}</h3>
        <div className="mt-6">{meta}</div>
        <div className="mt-8">
          <ProjectVisual project={project} />
        </div>
        <div className="mt-8 max-w-3xl">{body}</div>
      </article>
    );
  }

  if (project.layout === "title-led") {
    return (
      <article className="border-t border-border pt-12 md:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="meta mb-4">Project {String(index + 1).padStart(2, "0")}</p>
            <h3 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)]">{project.title}</h3>
            <div className="mt-6">{meta}</div>
            <div className="mt-8">{body}</div>
          </div>
          <ProjectVisual project={project} />
        </div>
      </article>
    );
  }

  const imageFirst = project.layout === "image-left";

  return (
    <article className="border-t border-border pt-12 md:pt-16">
      <div className={`grid items-start gap-8 lg:grid-cols-2 ${imageFirst ? "" : ""}`}>
        <div className={imageFirst ? "lg:order-1" : "lg:order-2"}>
          <ProjectVisual project={project} />
        </div>
        <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
          <p className="meta mb-4">Project {String(index + 1).padStart(2, "0")}</p>
          <h3 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)]">{project.title}</h3>
          <div className="mt-6">{meta}</div>
          <div className="mt-8">{body}</div>
        </div>
      </div>
    </article>
  );
}
