export type Venture = {
  id: string;
  name: string;
  role: string;
  why: string;
  what: string;
  problem: string;
  milestones: string[];
  link?: { label: string; href: string };
};

export const ventures: Venture[] = [
  {
    id: "cirkulo",
    name: "Cirkulo+",
    role: "Co-Founder",
    why: "Waste systems are hard to see clearly. Better traceability and compliance tooling can make environmental programs more accountable.",
    what: "A sustainability platform for waste traceability, Extended Producer Responsibility compliance, and AI-assisted analytics for LGUs, schools, and malls.",
    problem:
      "Organizations need practical ways to understand waste flows and meet EPR expectations without losing operational clarity.",
    milestones: [
      "UNDP Ending Plastic Pollution Innovation Challenge Grand Winner, 2021",
      "Partnerships across local institutions and commercial venues",
      "Mobile and cloud delivery with AI-assisted waste analytics",
    ],
    link: {
      label: "Visit Cirkulo+",
      href: "https://cirkuloplus.com/",
    },
  },
  {
    id: "stratalabs",
    name: "StrataLabs",
    role: "Co-Founder",
    why: "Many teams need experienced engineering partnership—strategy through delivery—without diluting product intent.",
    what: "An end-to-end software development and product engineering partner spanning technical strategy, architecture, design, and delivery.",
    problem:
      "Organizations often need depth across architecture and implementation while keeping decisions grounded in real product goals.",
    milestones: [
      "Product strategy and architecture guidance",
      "Design and engineering delivery partnerships",
      "Support for teams shipping durable software products",
    ],
  },
];
