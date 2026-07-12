export type ExperienceEntry = {
  id: string;
  years: string;
  role: string;
  organization: string;
  description: string;
  impact: string;
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "mobile",
    years: "Early career",
    role: "Mobile engineering",
    organization: "Consumer & enterprise applications",
    description:
      "Built and maintained production iOS and Android applications across e-commerce, consumer brands, and career platforms.",
    impact:
      "Developed depth in mobile delivery, architectural patterns, and full lifecycle ownership.",
  },
  {
    id: "media",
    years: "Scale",
    role: "Media analytics engineering",
    organization: "ABS-CBN digital properties",
    description:
      "Developed analytics libraries that tracked customer behavior across dozens of digital products.",
    impact:
      "Supported personalization and insight across 46 digital properties including iWantTV and TFC.",
  },
  {
    id: "fintech",
    years: "Platforms",
    role: "Fintech platform engineering",
    organization: "Bayad / Omni Payment Platform",
    description:
      "Led payment product engineering spanning wallets, cards, and local rails under compliance constraints.",
    impact:
      "Delivered payment capabilities integrated with Meralco Online and major Philippine payment partners.",
  },
  {
    id: "leadership",
    years: "Leadership",
    role: "Technical leadership",
    organization: "Enterprise telematics and engineering teams",
    description:
      "Directed multi-engineer teams, architecture standards, mentoring, and delivery on complex programs.",
    impact:
      "Led teams of 10+ engineers, including an eight-person Android team on an automotive telematics platform.",
  },
  {
    id: "startups",
    years: "Ventures",
    role: "Startup building",
    organization: "StrataLabs",
    description:
      "Co-founded an end-to-end product engineering partner focused on strategy, architecture, design, and delivery.",
    impact:
      "Created a model for organizations that need technical depth without losing product clarity.",
  },
  {
    id: "sustainability",
    years: "Purpose",
    role: "Sustainability technology",
    organization: "Cirkulo+ and TrashCash PH",
    description:
      "Built platforms connecting waste recovery, incentives, analytics, and Extended Producer Responsibility tooling.",
    impact:
      "Recognized as UNDP Ending Plastic Pollution Innovation Challenge Grand Winner; covered by national media.",
  },
];
