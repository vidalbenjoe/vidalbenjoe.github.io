import { recognitionItems, writingItems } from "@/data/recognition";
import SectionReveal from "@/components/SectionReveal";

export default function RecognitionIndex() {
  return (
    <section id="recognition" aria-labelledby="recognition-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal>
          <p className="meta mb-4">07 — Moments</p>
          <h2
            id="recognition-heading"
            className="max-w-3xl font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
          >
            Selected moments and recognition
          </h2>
        </SectionReveal>

        <ol className="mt-12">
          {recognitionItems.map((item, index) => (
            <SectionReveal
              key={item.title}
              as="li"
              className="grid gap-2 border-t border-border py-6 md:grid-cols-[4rem_1fr_1.6fr] md:gap-8"
            >
              <span className="meta">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-xl md:text-2xl">{item.title}</h3>
              <p className="text-muted-foreground">{item.detail}</p>
            </SectionReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WritingIndex() {
  return (
    <section id="writing" aria-labelledby="writing-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal>
          <p className="meta mb-4">08 — Writing</p>
          <h2
            id="writing-heading"
            className="max-w-3xl font-display text-[clamp(1.75rem,3vw,2.5rem)] text-balance"
          >
            Writing and ideas
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            A small journal index of public writing. More essays live on Medium.
          </p>
        </SectionReveal>

        <ol className="mt-12">
          {writingItems.map((item) => (
            <SectionReveal
              key={item.href}
              as="li"
              className="border-t border-border py-8"
            >
              <div className="grid gap-3 md:grid-cols-[8rem_1fr]">
                <p className="meta pt-1">{item.date}</p>
                <div>
                  <p className="meta">{item.topic}</p>
                  <h3 className="mt-2 font-display text-2xl">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p className="mt-3 max-w-2xl text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
