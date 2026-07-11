import Image from "next/image";

export default function HeroIntroduction() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="section-space pt-28 md:pt-36">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="meta mb-6">Technical Lead · Software Architect · Entrepreneur</p>
            <h1
              id="hero-heading"
              className="max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-medium text-balance"
            >
              I design and build software, teams, and ventures around complex real-world problems.
            </h1>
            <p className="mt-8 max-w-2xl text-muted-foreground">
              For more than twelve years I have worked across mobile engineering, fintech, cloud
              platforms, technical leadership, entrepreneurship, and sustainability technology—always
              trying to make difficult systems clearer and more useful.
            </p>
            <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
              <li>
                <a href="#work" className="text-link text-base">
                  View selected work
                </a>
              </li>
              <li>
                <a href="#experience" className="text-link text-base">
                  Read about my experience
                </a>
              </li>
              <li>
                <a href="#contact" className="text-link text-base">
                  Get in touch
                </a>
              </li>
            </ul>
          </div>

          <aside className="relative">
            <figure className="overflow-hidden border border-border bg-surface">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/hero/benjoe-presentation.png"
                  alt="Benjoe Vidal presenting on stage at a public Forward event, speaking into a microphone before an audience"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3">
                <p className="meta">On stage</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Speaking at a public Forward event
                </p>
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}
