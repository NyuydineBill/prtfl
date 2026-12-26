export type ExperienceEntry = {
  role: string;
  org: string;
  location: string;
  period: string;
  summary?: string;
  highlights: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Full-Stack & AI Engineer",
    org: "Deligon (formerly UmEmployed)",
    location: "USA (Remote)",
    period: "2023 - Present",
    summary:
      "Work across backend, frontend, mobile, AI, and cloud engineering on Deligon, a skills-first talent intelligence platform that evolved from UmEmployed into verified-profile hiring.",
    highlights: [
      "Built the Django REST backend: 500+ API routes, about 140 data models, Stripe subscriptions, real-time messaging, and 2,200+ tests.",
      "Built AI matching, semantic candidate search, a recruiter assistant, and adaptive skills tests with computer-vision monitoring.",
      "Run production on Azure Container Apps with GitHub Actions deploys, autoscaling, monitoring, and a Kafka pipeline that keeps search up to date.",
      "Built the Next.js web platform (100+ pages) and the React Native app (100+ screens), live on the App Store and Google Play.",
      "Moved the live product and its mobile apps from UmEmployed to the Deligon brand and domain.",
      "Ran the earlier UmEmployed infrastructure on AWS S3, RDS, Lambda, and IAM.",
    ],
  },
  {
    role: "Lead Front-End Developer",
    org: "Revision Panda",
    location: "revisionpanda.com",
    period: "2026",
    highlights: [
      "Lead front-end development of an adaptive learning platform for British, Cambridge, and International exam boards, serving learners, parents, and tutors.",
    ],
  },
  {
    role: "Software Engineer, AI & Frontend",
    org: "Skye8",
    location: "Remote",
    period: "2025",
    highlights: [
      "Built a plagiarism-checker microservice using NLP and FastAPI, containerized with Docker and integrated via REST and gRPC endpoints.",
      "Automated CI/CD workflows with GitHub Actions, cutting deployment time by 40%, and built Grafana dashboards for real-time monitoring.",
      "Built production Next.js landing pages with dynamic routing, SEO optimization, and sitemap generation for public indexing.",
    ],
  },
  {
    role: "Full-Stack Engineer",
    org: "ZiloTech",
    location: "Cameroon",
    period: "2023 - 2025",
    summary:
      "Delivered multiple production products end to end across EdTech and food delivery, from backend design through mobile and cloud deployment.",
    highlights: [
      "Z-Learn (EdTech): architected the Django REST backend with JWT authentication and PostgreSQL, plus AI-powered tutoring modules that personalize learning paths per student.",
      "Yamo (Food Delivery): built the React Native app and Django backend with real-time order tracking and secure payment integration; deployed to the Google Play Store, reaching 1,000+ downloads.",
      "Designed and trained recommendation systems and customer-insight models, evaluated against live usage.",
      "Built CI/CD with GitHub Actions and Docker, managing infrastructure across Azure App Services, AWS EC2, S3, and Azure Blob Storage.",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    org: "Various US Clients",
    location: "USA (Remote)",
    period: "2023 - 2026",
    highlights: [
      "Designed and shipped web applications with Django, React, and Tailwind CSS, deployed with Kubernetes Helm and GitHub Actions.",
      "Engineered production client websites including Anedian Group LLC (U.S. African food e-commerce), Hope Restoration, and the Faye Suleiman Foundation.",
      "Integrated third-party APIs including Stripe and Twilio, collaborated in agile teams maintaining 90% test coverage, and mentored junior developers.",
    ],
  },
  {
    role: "Mobile Engineer",
    org: "LandlordNde24",
    location: "Property Tech · Freelance",
    period: "2024 - 2025",
    highlights: [
      "Deployed the LandlordNde24 React Native app to both the Google Play Store and Apple App Store; managed release cycles and production maintenance.",
    ],
  },
  {
    role: "Open Source Contributor",
    org: "Fedora (Outreachy)",
    location: "Remote",
    period: "1 month",
    highlights: [
      "Reached the second stage of Outreachy, the contribution period, and spent a month contributing to Fedora OS.",
      "Improved core modules, test coverage, and documentation, and helped make onboarding easier for new contributors.",
    ],
  },
  {
    role: "Open Source Contributor",
    org: "Daytona",
    location: "Freelance",
    period: "2024 - 2025",
    highlights: [
      "Contributed backend modules to Daytona, an open-source development-environment platform, working alongside its core maintainers on container orchestration features.",
    ],
  },
];
