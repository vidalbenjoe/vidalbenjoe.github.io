import Image from "next/image";
import { socialLinks } from "@/data/site";
import SectionReveal from "@/components/SectionReveal";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden section-rule bg-[#0c0b0a] text-white"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/contact-background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35 brightness-[0.55]"
          priority={false}
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="container-page relative z-10 section-space">
        <SectionReveal className="max-w-3xl">
          <p className="meta mb-4 !text-white/60">09 — Contact</p>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-balance text-white"
          >
            Let&apos;s talk about technology, products, or meaningful problems worth solving.
          </h2>
          <p className="mt-6 text-white/75">
            I am open to conversations about technical leadership, architecture, product development,
            and partnerships in sustainability technology.
          </p>
        </SectionReveal>

        <SectionReveal as="ul" className="mt-12 max-w-xl">
          {socialLinks.map((link) => (
            <li key={link.href} className="border-t border-white/20 py-4">
              <a
                href={link.href}
                target={"external" in link && link.external ? "_blank" : undefined}
                rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-display text-xl text-white underline decoration-white/40 underline-offset-[0.28em] transition-colors group-hover:decoration-white">
                  {link.label}
                </span>
                <span className="text-sm text-white/65">{link.detail}</span>
              </a>
            </li>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
