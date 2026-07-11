"use client";

import { siteConfig, socialLinks } from "@/data/site";

export default function PortfolioFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-rule">
      <div className="container-page py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl">{siteConfig.shortName}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Technical Lead and Software Architect
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socialLinks.slice(0, 4).map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={"external" in link && link.external ? "_blank" : undefined}
                  rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                  className="text-link text-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.shortName}
          </p>
          <p>Built with intention</p>
        </div>
      </div>
    </footer>
  );
}
