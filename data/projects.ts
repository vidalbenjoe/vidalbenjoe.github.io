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
  visual:
    | "telematics"
    | "payments"
    | "sustainability"
    | "community"
    | "media"
    | "health"
    | "gaming"
    | "consumer"
    | "mobility"
    | "culture";
  image?: {
    src: string;
    alt: string;
  };
  link?: {
    href: string;
    label: string;
  };
};

export const projects: Project[] = [
  {
    id: "polaris",
    title: "Automotive telematics platform(Confidential)",
    period: "Enterprise",
    role: "Technical Lead",
    domain: "Automotive telematics",
    description:
      "A navigation and vehicle-management application designed for powersports enthusiasts. It provides off-road and snowmobile riders access to over 1.3 million miles of verified trails, offline GPS routing, and community-focused riding tools.",
    contribution:
      "Led a team of eight Android developers through architecture standards, delivery cadence, and end-to-end lifecycle ownership.",
    outcome:
      "A maintainable platform shipped with clearer ownership and consistent quality practices.",
    technologies: ["Kotlin", "JetpackCompose", "Clean Architecture", "MQTT", "SonarCloud"],
    featured: true,
    layout: "full",
    visual: "telematics",
  },
  {
    id: "rezbin",
    title: "Rezbin",
    period: "Sustainability",
    role: "Fractional CTO",
    domain: "Plastic waste recovery · Rewards",
    description:
      "Waste wisely: plastic waste recovery made fun and easy. Rezbin is a gamified recycling platform that helps people and workplaces divert plastic from landfills while earning points and rewards.",
    contribution:
      "As Fractional CTO, I lead development of the iOS and Android apps and am involved in the product architecture—covering onboarding, points tracking, donation receipts, and raffle participation.",
    outcome:
      "A consumer-facing recycling app that connects plastic recovery with rewards, raffles, and clearer participation for modern workplaces and communities.",
    technologies: ["iOS", "Android", "Mobile Architecture", "Rewards"],
    featured: true,
    layout: "image-right",
    visual: "community",
    image: {
      src: "/projects/rezbin.png",
      alt: "Rezbin app collage showing onboarding, points balance, donation receipt, and raffle promotion screens",
    },
    link: {
      href: "https://www.rezbin.ph/",
      label: "Visit Rezbin",
    },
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
      alt: "Bayad PH app store preview showing the official Bayad Center app branding, Bayad Wallet balance screen, and Pay Bills categories for utilities like Meralco",
    },
  },
  {
    id: "baybayin",
    title: "Learn Baybayin",
    period: "Education · Culture",
    role: "Mobile Engineer",
    domain: "Filipino script · Learning",
    description:
      "Master ancient Filipino script through interactive lessons, daily challenges, character tracing, and cultural collectibles.",
    contribution:
      "Built a mobile learning experience covering tracing practice, a Baybayin journey map, and sentence-building exercises that connect script to everyday language.",
    outcome:
      "A practical way for learners to explore Baybayin through guided lessons and interactive writing practice.",
    technologies: ["Mobile", "Android", "Education"],
    featured: true,
    layout: "image-right",
    visual: "culture",
    image: {
      src: "/projects/baybayin.png",
      alt: "Learn Baybayin promotional banner with app screens for character tracing, the Baybayin journey map, and a sentence builder",
    },
    link: {
      href: "https://play.google.com/store/apps/details?id=com.ph.baybayin.app",
      label: "View on Google Play",
    },
  },
  {
    id: "transportal",
    title: "Transportal",
    period: "Mobility",
    role: "Mobile Engineer",
    domain: "Commuting · NCR+",
    description:
      "Philippine commuters need a convenient and inexpensive solution for their daily travels around NCR+.",
    contribution:
      "Built a ride-booking mobile experience covering onboarding, live trip matching on the map, wallet-based fares, and trip receipts.",
    outcome:
      "A commuting product focused on clearer booking, transparent fare summaries, and everyday travel within Metro Manila and nearby areas.",
    technologies: ["Mobile", "Maps", "Wallet", "Payments"],
    featured: true,
    layout: "full",
    visual: "mobility",
    image: {
      src: "/projects/transportal.png",
      alt: "Transportal app screens showing onboarding, live ride matching on a map, and a receipt summary with fare breakdown",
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
    id: "alet",
    title: "Alét – Wine Online Store",
    period: "E-commerce",
    role: "Mobile Engineer",
    domain: "Retail",
    description:
      "A cross-platform e-commerce experience for an online wine store, spanning browsing, product detail, and purchase flows.",
    contribution:
      "Developed the Android application from concept through deployment, with attention to modern OS compatibility.",
    outcome:
      "Shipped a production mobile storefront for wine retail.",
    technologies: ["Android", "Mobile Commerce"],
    featured: true,
    layout: "image-right",
    visual: "consumer",
    image: {
      src: "/projects/alet.png",
      alt: "Alét wine store Android screens showing home, product, and shopping flows",
    },
  },
  {
    id: "healthme",
    title: "Healthy Me",
    period: "Health",
    role: "Mobile Engineer",
    domain: "Wellness · iOS",
    description:
      "An iOS application for managing wellness data, discovering hospital information, and recording health activities across Australia.",
    contribution:
      "Built mobile experiences that helped users track and organize personal health information.",
    outcome:
      "Delivered a wellness companion app focused on clarity and everyday use.",
    technologies: ["iOS", "Health", "Mobile"],
    featured: true,
    layout: "image-left",
    visual: "health",
    image: {
      src: "/projects/healthme.png",
      alt: "Healthy Me iOS screens for wellness tracking, hospital information, and health activity records",
    },
  },
  {
    id: "careerme",
    title: "CareerMe by SEEK",
    period: "Careers",
    role: "Mobile & Web Engineer",
    domain: "SEEK Australia",
    description:
      "An application providing career information and opportunities in a clear, approachable way for young people across Australia.",
    contribution:
      "Implemented design concepts into functional mobile and web experiences for career discovery.",
    outcome:
      "Supported SEEK’s career management experience in production.",
    technologies: ["iOS", "Web"],
    featured: true,
    layout: "title-led",
    visual: "media",
    image: {
      src: "/projects/careerme.png",
      alt: "CareerMe iOS screens presenting career pathways and opportunity information",
    },
  },
  {
    id: "harana",
    title: "NutriAsia Harana",
    period: "Consumer",
    role: "Mobile Engineer",
    domain: "Brand mobile · Social",
    description:
      "A serenade-inspired social experience that helps people meet new friends and find their “Perfect Pares.”",
    contribution:
      "Participated across the project lifecycle from concept and design through deployment and support, with reusable, testable mobile code.",
    outcome:
      "Shipped and supported a production mobile experience for NutriAsia.",
    technologies: ["iOS", "Android"],
    featured: true,
    layout: "image-right",
    visual: "consumer",
    image: {
      src: "/projects/harana.png",
      alt: "Harana iOS screens showing the serenade-inspired social and matching experience",
    },
  },
  {
    id: "pacquiao-mayweather",
    title: "Pacquiao VS Mayweather",
    period: "Games",
    role: "Mobile Engineer",
    domain: "Android · Boxing game",
    description:
      "An Android punching game built around the Pacquiao versus Mayweather matchup, focused on responsive interaction and fight-game pacing.",
    contribution:
      "Developed the mobile game experience, including interactive fight screens and game flow.",
    outcome:
      "Released an Android boxing game centered on a well-known sporting rivalry.",
    technologies: ["Android", "Game Development"],
    featured: true,
    layout: "image-left",
    visual: "gaming",
    image: {
      src: "/projects/pacquiao-mayweather.png",
      alt: "Pacquiao VS Mayweather Android game screens showing fight gameplay and character selection",
    },
  },
  {
    id: "habbitzz",
    title: "Habbitzz App",
    period: "E-commerce",
    role: "Mobile Engineer",
    domain: "Consumer · Retail",
    description:
      "HABBITZZ makes online shopping simple, fun and intuitive, so that busy people in the city can get what they need and spend more time on the things they love.",
    contribution:
      "Maintained app features and strengthened code quality and architectural patterns across the shopping experience—from home recommendations and categories to product detail.",
    outcome:
      "Supported a clearer, more approachable mobile retail experience for everyday city shoppers.",
    technologies: ["iOS", "Swift", "Objective-C", "E-Commerce"],
    featured: true,
    layout: "image-left",
    visual: "consumer",
    image: {
      src: "/projects/habbitzz.png",
      alt: "Habbitzz iOS screens showing home recommendations, category browsing, electronics product listing, and a product detail page",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);
