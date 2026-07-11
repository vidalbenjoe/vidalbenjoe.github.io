export type ProjectLayout = "full" | "image-left" | "image-right" | "title-led";

export type Project = {
  id: string;
  title: string;
  period: string;
  role: string;
  domain: string;
  description: string;
  contribution: string;
  outcome: string;
  technologies: string[];
  featured: boolean;
  layout: ProjectLayout;
  visual: "telematics" | "payments" | "sustainability" | "community" | "media";
  image?: {
    src: string;
    alt: string;
  };
};

export const projects: Project[] = [
  {
    id: "polaris",
    title: "Polaris RideCommand",
    period: "Enterprise",
    role: "Technical Lead",
    domain: "Automotive telematics",
    description:
      "A large-scale automotive telematics platform built for reliability across a multi-engineer Android organization.",
    contribution:
      "Led a team of eight Android developers through architecture standards, delivery cadence, and end-to-end lifecycle ownership.",
    outcome:
      "A maintainable platform shipped with clearer ownership and consistent quality practices.",
    technologies: ["Kotlin", "Android", "Clean Architecture", "MVVM", "AWS"],
    featured: true,
    layout: "full",
    visual: "telematics",
  },
  {
    id: "bayad",
    title: "Bayad App & Omni Payment Platform",
    period: "Fintech",
    role: "Lead Engineer",
    domain: "Payments",
    description:
      "A full-service payment suite integrated with Meralco Online, spanning wallets, cards, and local payment rails.",
    contribution:
      "Spearheaded OPP MPay development across Bayad Wallet, debit and credit cards, Maya, and GCash while supporting PCI-DSS requirements.",
    outcome:
      "Enabled a multi-rail payment experience for consumers and partners in a regulated environment.",
    technologies: ["Flutter", "GCash API", "Maya", "MPGS", "Stripe", "PCI-DSS"],
    featured: true,
    layout: "image-left",
    visual: "payments",
    image: {
      src: "/projects/bayad-app.png",
      alt: "Bayad mobile app mockups showing the home dashboard with Bayad Wallet balance and services, alongside the Bayad branding splash screen",
    },
  },
  {
    id: "cirkulo",
    title: "Cirkulo+",
    period: "2021 — Present",
    role: "Co-Founder",
    domain: "Sustainability · EPR",
    description:
      "A waste-traceability and Extended Producer Responsibility platform for LGUs, schools, and malls.",
    contribution:
      "Co-founded the product direction and technical platform, combining mobile delivery with AI-assisted waste analytics.",
    outcome:
      "Grand Winner of the UNDP Ending Plastic Pollution Innovation Challenge 2021.",
    technologies: ["Flutter", "AI/ML", "Python", "AWS", "DynamoDB"],
    featured: true,
    layout: "image-right",
    visual: "sustainability",
  },
  {
    id: "trashcash",
    title: "TrashCash PH",
    period: "Sustainability",
    role: "Founder / Builder",
    domain: "Community · Circular economy",
    description:
      "A plastic-recovery rewards platform designed to make community participation practical and visible.",
    contribution:
      "Created and launched the mobile experience connecting recovery activity with incentives.",
    outcome:
      "Covered by national media including GMA News, 24 Oras, and OneNews PH.",
    technologies: ["Flutter", "Mobile", "Rewards", "Community"],
    featured: true,
    layout: "title-led",
    visual: "community",
  },
  {
    id: "abscbn",
    title: "ABS-CBN Big Data Analytics Library",
    period: "Media",
    role: "Software Engineer",
    domain: "Digital analytics",
    description:
      "Analytics instrumentation across dozens of digital properties to support content personalization.",
    contribution:
      "Developed and maintained a Big Data Analytics library covering 46 digital properties including iWantTV and TFC.",
    outcome:
      "Supported behavior tracking used to inform content customization across ABS-CBN digital products.",
    technologies: ["Java", "Android", "Big Data", "Analytics", "Azure DevOps"],
    featured: true,
    layout: "image-left",
    visual: "media",
  },
  {
    id: "habbitzz",
    title: "Habbitzz App",
    period: "E-commerce",
    role: "Mobile Engineer",
    domain: "Consumer",
    description: "Performance and architecture improvements on an active e-commerce mobile product.",
    contribution: "Maintained features and refined architectural patterns for ongoing delivery.",
    outcome: "Improved maintainability and release quality.",
    technologies: ["iOS", "Swift", "Objective-C"],
    featured: false,
    layout: "title-led",
    visual: "payments",
  },
  {
    id: "nutriasia",
    title: "NutriAsia Harana",
    period: "Consumer",
    role: "Mobile Engineer",
    domain: "Brand mobile",
    description: "A brand mobile application delivered through concept, build, and support.",
    contribution: "Worked across the full project lifecycle with reusable, testable mobile code.",
    outcome: "Shipped and supported a production mobile experience.",
    technologies: ["iOS", "Android"],
    featured: false,
    layout: "title-led",
    visual: "media",
  },
  {
    id: "alet",
    title: "Alét – Wine Online Store",
    period: "E-commerce",
    role: "Mobile Engineer",
    domain: "Retail",
    description: "Cross-platform e-commerce for an online wine store.",
    contribution: "Developed the application from concept through deployment.",
    outcome: "Delivered a storefront aligned with modern OS requirements.",
    technologies: ["iOS", "Android"],
    featured: false,
    layout: "title-led",
    visual: "payments",
  },
  {
    id: "careerme",
    title: "CareerMe by SEEK",
    period: "Careers",
    role: "Mobile & Web Engineer",
    domain: "SEEK Australia",
    description: "Career-management experiences across mobile and web for SEEK Australia.",
    contribution: "Translated product concepts into working interfaces.",
    outcome: "Supported SEEK’s career management experience in production.",
    technologies: ["iOS", "Web"],
    featured: false,
    layout: "title-led",
    visual: "media",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);
