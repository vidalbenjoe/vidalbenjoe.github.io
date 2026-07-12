export const siteConfig = {
  name: "Benjoe R. Vidal",
  shortName: "Benjoe Vidal",
  title: "Technical Lead · Software Architect · Entrepreneur",
  url: "https://vidalbenjoe.github.io",
  description:
    "Technical Lead and software architect with 12+ years across mobile engineering, fintech, cloud platforms, and sustainability technology. Co-Founder of Cirkulo+ and StrataLabs.",
  ogImage: "/og-image.svg",
  location: "Philippines",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#ventures", label: "Ventures" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
] as const;

export const socialLinks = [
  {
    href: "https://www.linkedin.com/in/vidalbenjoe/",
    label: "LinkedIn",
    detail: "linkedin.com/in/vidalbenjoe",
    external: true,
  },
  {
    href: "https://github.com/vidalbenjoe",
    label: "GitHub",
    detail: "github.com/vidalbenjoe",
    external: true,
  },
  {
    href: "https://medium.com/@benjoe22",
    label: "Writing",
    detail: "medium.com/@benjoe22",
    external: true,
  },
  {
    href: "https://www.deviantart.com/vidalbenjoe",
    label: "DeviantArt",
    detail: "deviantart.com/vidalbenjoe",
    external: true,
  },
] as const;

export const profileFacts = [
  { label: "Based in", value: "Philippines" },
  { label: "Experience", value: "12+ years in software development" },
  { label: "Role", value: "Technical Lead" },
  { label: "Ventures", value: "Co-Founder of Cirkulo+ and StrataLabs" },
  {
    label: "Focus",
    value: "Mobile, fintech, cloud, sustainability",
  },
] as const;
