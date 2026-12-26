type Education = {
  credential: string;
  institution: string;
  period: string;
  honours?: string;
  graduated?: string;
  summary?: string;
  project?: { label: string; href: string };
  photos?: { src: string; alt: string; width: number; height: number }[];
};

export const profile = {
  name: "Nyuydine Bill Leynyuy",
  role: "Software Engineer · Full-Stack Developer · Applied AI",
  headline: "Software Engineer building AI-powered products.",
  tagline:
    "Full-stack development and software architecture, from backend to cloud infrastructure, shipped end to end.",
  location: "Bamenda, Cameroon",
  email: "bill.engineering@outlook.com",
  github: "https://github.com/NyuydineBill",
  linkedin: "https://linkedin.com/in/nyuydine-bill",
  summary:
    "Software engineer and architect who thinks in systems before writing code. I work across the full stack: product and software architecture, backend, frontend, mobile engineering, AI systems, and cloud infrastructure. I generally spend more time on the design than on any single line of implementation. I built and maintain ResolveMeQ, an AI-powered SaaS platform for IT-helpdesk automation; engineered and continue growing JotEcho, an AI publishing workflow for creators and founders; work as a Full-Stack & AI Engineer on Deligon (formerly UmEmployed), a USA-based skills-first talent intelligence platform; and lead architecture for the Cameroon Digital Trust Network. I also ship production client websites for businesses and nonprofits. Much of my work centers on integrating AI into production systems in ways that stay reliable, observable, and secure, and on running the infrastructure that keeps them healthy on Azure and AWS.",
  expertise: [
    {
      title: "Software Architecture",
      description:
        "System design, service boundaries, and distributed systems architecture built to extend rather than be rewritten.",
    },
    {
      title: "AI Systems Engineering",
      description:
        "LLM integration, prompt engineering, and multi-step AI workflow orchestration in production, with human-review guardrails for high-stakes decisions.",
    },
    {
      title: "Cloud Infrastructure",
      description:
        "Deployments across Azure and AWS with Docker, Kubernetes, and GitHub Actions CI/CD. Observability is treated as part of the deployment, not an afterthought.",
    },
  ],
  stats: [
    { value: "10+", label: "Production systems shipped" },
    { value: "3", label: "Apps on Google Play & App Store" },
    { value: "2", label: "Open-source contributions" },
    { value: "MLSA", label: "Microsoft Learn Student Ambassador" },
  ],
  domains: [
    "Recruitment & Talent Intelligence",
    "Creator Tools & Social Publishing",
    "Education",
    "Food Delivery & Retail",
    "Property Tech",
    "IT Service Management",
    "Nonprofit & Community",
    "Artificial Intelligence",
    "Digital Trust & Verification",
  ],
  // Most recent degree first: the home page and schema read education[0].
  education: [
    {
      credential: "B.Eng. Computer Engineering",
      honours: "First Class Honours",
      graduated: "2026",
      institution: "University of Bamenda",
      period: "2022 - 2026",
      summary:
        "Graduated in December 2026. My final-year research on self-healing CI/CD pipelines brought together the areas I work in most: applied AI, automation, and software architecture.",
      project: { label: "Read the research case study", href: "/work/self-healing-cicd" },
      photos: [
        {
          src: "/graduation/conferral.jpg",
          alt: "Nyuydine, in cap and gown, receiving a certificate at the University of Bamenda convocation",
          width: 1537,
          height: 1023,
        },
        {
          src: "/graduation/stole.jpg",
          alt: "Nyuydine seated in a suit and class of 2026 stole that reads B.Eng. in Computer Engineering",
          width: 1000,
          height: 1250,
        },
      ],
    },
    {
      credential: "Software Engineering Program",
      institution: "ALX Africa",
      period: "2023 - 2024",
    },
  ] as Education[],
  identities: [
    "Software Engineer",
    "Software Architect",
    "AI Systems",
    "Open Source",
    "Cloud & DevOps",
    "Educator & Mentor",
  ],
  github_stats: {
    publicRepos: 118,
    memberSince: "2023",
  },
};
