export type PracticeGroup = {
  id: string;
  title: string;
  pointOfView: string;
  technologies: string[];
};

export const practiceGroups: PracticeGroup[] = [
  {
    id: "mobile",
    title: "Mobile systems",
    pointOfView:
      "I care about architecture that stays readable as products grow—shared patterns, clear boundaries, and delivery that teams can trust.",
    technologies: [
      "Flutter",
      "Kotlin",
      "Swift",
      "Jetpack Compose",
      "KMM",
      "Dart",
      "Java",
      "Objective-C",
    ],
  },
  {
    id: "backend",
    title: "Backend and cloud architecture",
    pointOfView:
      "Systems should absorb change. I design services and cloud foundations for clarity, resilience, and operational honesty.",
    technologies: [
      "Node.js",
      "Python",
      "AWS",
      "Azure",
      "GCP",
      "Serverless",
      "Docker",
      "CI/CD",
    ],
  },
  {
    id: "fintech",
    title: "Fintech and payments",
    pointOfView:
      "Payments work is constraint-driven. Reliability, compliance, and partner integration matter as much as interface polish.",
    technologies: ["GCash", "Maya", "Stripe", "MPGS", "PayPal", "BancNet", "Instapay", "PCI-DSS"],
  },
  {
    id: "product",
    title: "Product engineering",
    pointOfView:
      "Good product engineering turns intent into shippable systems—pragmatic architecture, quality practices, and iteration.",
    technologies: ["TypeScript", "Vue.js", "JavaScript", "Git", "Firebase", "Jenkins"],
  },
  {
    id: "leadership",
    title: "Engineering leadership",
    pointOfView:
      "Leadership is creating conditions for good work: ownership, mentoring, and decisions tied to outcomes people can feel.",
    technologies: [
      "Team leadership",
      "Mentoring",
      "Technical architecture",
      "Agile",
      "Project management",
    ],
  },
  {
    id: "data",
    title: "Data and infrastructure",
    pointOfView:
      "Data stores and pipelines should support decisions without becoming opaque. Simplicity beats cleverness here.",
    technologies: ["PostgreSQL", "MySQL", "DynamoDB", "RealmDB", "Hive", "Azure DevOps"],
  },
];
