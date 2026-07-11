import { socialLinks } from "@/data/site";
import SectionReveal from "@/components/SectionReveal";

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-space section-rule">
      <div className="container-page">
        <SectionReveal className="max-w-3xl">
          <p className="meta mb-4">09 — Contact</p>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-balance"
          >
            Let&apos;s talk about technology, products, or meaningful problems worth solving.
          </h2>
          <p className="mt-6 text-muted-foreground">
            I am open to conversations about technical leadership, architecture, product development,
            and partnerships in sustainability technology.
          </p>
        </SectionReveal>

        <SectionReveal as="ul" className="mt-12 max-w-xl">
          {socialLinks.map((link) => (
            <li key={link.href} className="border-t border-border py-4">
              <a
                href={link.href}
                target={"external" in link && link.external ? "_blank" : undefined}
                rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-display text-xl text-link">{link.label}</span>
                <span className="text-sm text-muted-foreground">{link.detail}</span>
              </a>
            </li>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
