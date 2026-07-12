import Image from "next/image";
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

        <SectionReveal className="mt-16 border-t border-border pt-10">
          <div className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10 lg:items-start">
            <div>
              <p className="meta">Tooling</p>
              <h3 className="mt-3 font-display text-2xl">Working stack</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A visual index of languages, platforms, cloud services, and delivery tools I use
                across mobile, backend, payments, and product work.
              </p>
            </div>
            <figure className="overflow-hidden border border-border bg-white">
              <div className="relative aspect-[16/10] w-full sm:aspect-[2/1]">
                <Image
                  src="/tech-stack.png"
                  alt="Tech stack collage including Flutter, Android Studio, Swift, Kotlin, Java, JavaScript, TypeScript, AWS, Firebase, Jenkins, Git, Jira, Figma, Postman, Xcode, TestFlight, and related tools"
                  fill
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-contain p-4 sm:p-6"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                Languages, cloud, CI/CD, databases, design, and delivery tooling
              </figcaption>
            </figure>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
