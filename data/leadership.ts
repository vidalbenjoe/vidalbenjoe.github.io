export type LeadershipPrinciple = {
  title: string;
  description: string;
};

export const leadershipPrinciples: LeadershipPrinciple[] = [
  {
    title: "Create clarity before adding complexity",
    description:
      "I start with outcomes, constraints, and ownership. Architecture and process only earn their place when they make the work clearer.",
  },
  {
    title: "Design systems that can evolve",
    description:
      "Products change. I prefer modular boundaries and maintainable patterns that absorb new requirements without brittle rewrites.",
  },
  {
    title: "Improve quality through mentorship",
    description:
      "Quality scales through people. Reviews, pairing, and shared standards help teams raise the bar together.",
  },
  {
    title: "Connect engineering work to business outcomes",
    description:
      "Every technical choice should serve reliability, speed, compliance, or customer value—not complexity for its own sake.",
  },
];
