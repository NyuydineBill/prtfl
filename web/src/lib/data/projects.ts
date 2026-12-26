export type ProjectLink = { label: string; href: string; kind: "github" | "demo" | "package" };

export type Project = {
  slug: string;
  name: string;
  category: string;
  role: string;
  period: string;
  status: string;
  featured?: boolean;
  /** One short line for cards and the home page. */
  tagline: string;
  summary: string;
  overview: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  keyFeatures?: string[];
  engineeringHighlights?: string[];
  challenges?: string[];
  /** Headline figures, shown large on the project page. */
  numbers?: { value: string; label: string }[];
  /** Deeper write-up by discipline. Collapsed on the page, so it can carry detail. */
  areas?: { title: string; summary: string; points: { label: string; text: string }[] }[];
  impact?: string;
  stack: string[];
  diagram?: string[];
  screenshot?: string;
  /** Intrinsic [width, height] of the screenshot. */
  screenshotSize?: [number, number];
  links?: ProjectLink[];
};

// Sourced from the résumé and direct project write-ups. Add more entries
// here as they're ready - the list and detail pages render off this array.
// Sections render only when present, so depth varies honestly by how much
// source material exists for each project.
export const projects: Project[] = [
  {
    slug: "self-healing-cicd",
    name: "Self-Healing CI/CD Pipelines Using AI",
    tagline: "CI/CD pipelines that find and fix their own failures.",
    category: "Research · Artificial Intelligence · DevOps",
    role: "Sole Researcher & Engineer · B.Eng. Final-Year Research",
    period: "2025 - 2026",
    status: "Research project",
    featured: true,
    summary:
      "My Bachelor's Engineering research project: making CI/CD pipelines autonomous by detecting failures, identifying root causes, and recommending or executing recovery, without manual developer intervention.",
    overview:
      "My Bachelor's Engineering research project, and one of the strongest demonstrations of my software engineering and AI capabilities. It explores how AI can make CI/CD pipelines autonomous by detecting failures, identifying root causes, and automatically recommending or executing recovery actions, reducing developer intervention and increasing deployment reliability.",
    problem:
      "Modern CI/CD pipelines regularly fail because of dependency conflicts, infrastructure failures, configuration mistakes, flaky tests, build failures, and deployment issues. These failures consume engineering time because developers have to manually inspect logs and work out the right fix.",
    solution:
      "Designed a self-healing pipeline framework capable of detecting failures automatically, collecting and analyzing build logs, identifying probable root causes, selecting an appropriate recovery strategy, validating that recovery worked, and returning the pipeline to a healthy state.",
    keyFeatures: [
      "Automated failure detection",
      "Intelligent log analysis",
      "Root cause classification",
      "AI-assisted recovery",
      "Rule-based remediation",
      "Recovery validation",
      "Modular architecture",
    ],
    engineeringHighlights: [
      "Software Architecture",
      "Artificial Intelligence",
      "Automation",
      "DevOps",
      "Distributed Systems",
      "Reliability Engineering",
    ],
    impact:
      "Forms the core of my B.Eng. research work: a framework for reducing manual log inspection and mean-time-to-recovery in CI/CD pipelines through AI-assisted automation.",
    stack: ["Python", "Docker", "GitHub Actions", "Jenkins", "Kubernetes", "Machine Learning", "Log Analysis"],
    diagram: [
      "Pipeline failure",
      "Collect build logs",
      "Analyze logs",
      "Classify root cause",
      "Select recovery strategy",
      "Execute recovery",
      "Validate & restore",
    ],
    links: [
      { label: "View on GitHub", href: "https://github.com/NyuydineBill/self-healing-cicd", kind: "github" },
      { label: "pip install self-healing-cicd", href: "https://pypi.org/project/self-healing-cicd/", kind: "package" },
    ],
  },
  {
    slug: "resolvemeq",
    name: "ResolveMeQ",
    tagline: "AI that triages and resolves IT helpdesk tickets.",
    screenshot: "/projects/resolvemeq-app.jpg",
    screenshotSize: [1903, 961],
    category: "SaaS · Artificial Intelligence",
    role: "Creator & Lead Engineer",
    period: "2025",
    status: "Beta · early adopters",
    featured: true,
    summary:
      "AI-powered SaaS platform for IT-helpdesk automation, taken from concept to a deployed beta.",
    overview:
      "ResolveMeQ automates IT-helpdesk ticket triage and resolution. It's architected as a modular, service-oriented system so the AI workload, the core business logic, and the client can each be built, deployed, and scaled independently.",
    highlights: [
      "Designed the architecture up front as a modular, service-oriented system, separating the Django core API, a FastAPI AI service, and the React client into independently deployable services, keeping AI workloads isolated and each piece free to scale on its own.",
      "Built the Django backend and REST API with authentication, authorization, subscription billing via DODO Payments, and the core business logic, backed by a normalized PostgreSQL schema with indexing and query tuning for ticket and workflow data.",
      "Designed and deployed the FastAPI AI microservices that analyze, triage, and resolve support tickets, orchestrating the multi-step AI workflow behind automated resolution at production latency.",
      "Developed the React application, including operator dashboards built around real support-team workflows and a reusable component library, alongside SEO-focused Next.js marketing pages.",
      "Deployed the platform to the cloud with environment configuration, monitoring, and CI, and continue to handle releases, performance tuning, and maintenance. Currently in beta with early adopters, with pitch materials prepared for a pre-seed raise.",
    ],
    engineeringHighlights: ["Software Architecture", "Artificial Intelligence", "Full-Stack Engineering", "Cloud Infrastructure"],
    stack: ["Django", "Django REST Framework", "FastAPI", "React", "Next.js", "PostgreSQL", "Docker"],
    links: [{ label: "Visit resolvemeq.net", href: "https://resolvemeq.net", kind: "demo" }],
  },
  {
    slug: "jotecho",
    name: "JotEcho",
    tagline: "One idea in, posts for twelve channels out.",
    screenshot: "/projects/jotecho.jpg",
    screenshotSize: [1156, 722],
    category: "SaaS · Artificial Intelligence · Creator Tools",
    role: "Lead Full-Stack & AI Engineer",
    period: "2026",
    status: "Live · growing · Free + Creator trial",
    featured: true,
    summary:
      "Growing AI publishing SaaS for creators, founders, consultants, and agencies: capture one idea and cast platform-native drafts across twelve channels in your brand voice.",
    overview:
      "JotEcho is an AI publishing product built around a simple promise: write it once, set it everywhere. Creators and founders capture an idea once, then generate platform-native drafts across twelve formats while keeping a consistent brand voice. The product now includes Free and Creator/Pro/Agency plans, a 7-day Creator trial, scheduling, direct publish, campaign kits, and multi-workspace brand isolation. I engineered it across Next.js, Django, LLM workflows, social platform APIs, payments, and SEO.",
    problem:
      "Creators and founders burn time rewriting the same idea for LinkedIn, X, newsletters, YouTube, and other channels, and generic AI drafts rarely keep a consistent brand voice across platforms.",
    solution:
      "Built an end-to-end AI publishing system that captures one idea, casts platform-native drafts across twelve formats, supports scheduling and direct publish, and handles subscriptions with local and international payment rails as the product scales.",
    highlights: [
      "Built the Next.js product and marketing surface with bilingual EN/FR routes, SEO metadata, sitemaps, and structured data for public discovery.",
      "Engineered the Django backend for workspaces, brand-voice profiles, credit-based AI generation, draft history, scheduling, subscription billing, and plan entitlements.",
      "Expanded LLM casting across twelve platform formats: LinkedIn, X, Threads, Facebook, Newsletter, TikTok script, Instagram, Blog, Email, YouTube, Pinterest, and Substack.",
      "Configured social platform APIs for publishing and account workflows, including production paths for scheduling and direct publish.",
      "Shipped Free, Creator, Pro, and Agency plans with a card-free Creator trial, workspace isolation for agencies, and growth features such as campaign kits and approval workflows.",
    ],
    keyFeatures: [
      "One-idea capture across text, voice, paste, file, and URL",
      "Twelve platform-native output formats",
      "Brand voice profiles and isolated workspaces",
      "Scheduling and direct publish",
      "Credit-based AI generation and plan trials",
      "Bilingual EN/FR marketing and product surface",
    ],
    engineeringHighlights: [
      "Artificial Intelligence",
      "Full-Stack Engineering",
      "Social API Integration",
      "Payments",
      "SEO",
      "SaaS Growth",
    ],
    impact:
      "A growing multi-plan SaaS publishing product used by creators, founders, consultants, and agencies to turn one idea into channel-ready content without rewriting from scratch.",
    stack: ["Next.js", "Django", "LLMs", "Social APIs", "Payments", "SEO", "PostgreSQL"],
    links: [{ label: "Visit jotecho.com", href: "https://jotecho.com", kind: "demo" }],
  },
  {
    slug: "data2csv",
    name: "Data2CSV",
    tagline: "CSV, Excel and JSON export for Django Admin.",
    category: "Open Source · Python · Django",
    role: "Creator & Maintainer",
    period: "Open source",
    status: "Open-source package",
    featured: false,
    summary:
      "Published on PyPI as django-admin-data-export: a reusable Django package that adds CSV, Excel, and JSON export to Django Admin, so developers stop rewriting export logic for every project.",
    overview:
      "Data2CSV (published on PyPI as django-admin-data-export) is a reusable Django package I built to simplify exporting Django Admin data. Instead of rewriting export functionality for every project, developers install the package and immediately gain CSV, Excel, and JSON export inside Django Admin.",
    problem:
      "Django developers frequently duplicate export code across projects because Django Admin doesn't provide a reusable export solution by default.",
    solution:
      "Built a reusable package that integrates directly with Django Admin and exports filtered QuerySets to CSV, Excel, and JSON with minimal configuration.",
    keyFeatures: [
      "One-click CSV, Excel, and JSON export",
      "Generic model support",
      "Filter-aware exports",
      "Dynamic field generation",
      "Reusable package",
      "Lightweight implementation",
    ],
    engineeringHighlights: ["Open-Source Engineering", "Package Design", "Developer Tooling", "Django Ecosystem"],
    challenges: [
      "Generic queryset handling",
      "Dynamic model introspection",
      "Django Admin integration",
      "Package architecture",
      "Developer experience",
    ],
    impact:
      "Install it once, and any Django Admin gains multi-format export without custom code: a small, focused contribution to the Django open-source ecosystem, published and versioned on PyPI.",
    stack: ["Python", "Django", "Django Admin", "Packaging", "CSV", "Excel", "JSON"],
    links: [
      { label: "View on GitHub", href: "https://github.com/NyuydineBill/data2csv", kind: "github" },
      { label: "pip install django-admin-data-export", href: "https://pypi.org/project/django-admin-data-export/", kind: "package" },
    ],
  },
  {
    slug: "deligon",
    name: "Deligon",
    tagline: "Hiring based on skills people can prove.",
    screenshot: "/projects/deligon.jpg",
    screenshotSize: [1380, 862],
    category: "SaaS · Artificial Intelligence · Talent Intelligence",
    role: "Full-Stack & AI Engineer",
    period: "2023 - Present",
    status: "Live · production · evolved from UmEmployed",
    featured: true,
    summary:
      "USA-based AI talent intelligence platform (formerly UmEmployed). Skills-first hiring with verified profiles, assessments, and conversational recruiter discovery.",
    overview:
      "Deligon is the next chapter of UmEmployed: a skills-first hiring platform where candidates keep a living professional profile, validate abilities through assessments, and get matched on proof rather than keywords. Recruiters can describe hiring needs conversationally and review evidence instead of resume spam. I built the product across backend, web, mobile, AI pipelines, and cloud infrastructure.",
    problem:
      "Traditional job boards force candidates to re-enter the same information for every role, while recruiters drown in keyword-matched applications that say little about what someone can actually do.",
    solution:
      "Built a connected product where resume parsing, scoring, skill extraction, adaptive assessment, job matching, and recommendation engines feed web dashboards and a mobile app, then evolved the system toward persistent profiles and conversational recruiter discovery under the Deligon brand.",
    numbers: [
      { value: "500+", label: "API routes" },
      { value: "~140", label: "Data models" },
      { value: "2,200+", label: "Backend tests" },
      { value: "100+", label: "Mobile screens" },
    ],
    areas: [
      {
        title: "Backend",
        summary: "Django APIs for web and mobile, with payments, messaging and assessments.",
        points: [
          { label: "APIs", text: "REST APIs in Django and Django REST Framework, documented with OpenAPI, across 500+ routes." },
          { label: "Data", text: "PostgreSQL modelling across about 140 models, with pgvector for AI search." },
          { label: "Access", text: "JWT sessions, Google and Apple sign-in, two-factor authentication, rate limiting, and field-level encryption of personal data." },
          { label: "Payments", text: "Stripe checkout, subscription plans, team seats, and signature-verified webhooks." },
          { label: "Real time", text: "WebSocket messaging and live notifications with Django Channels and Redis." },
          { label: "Background work", text: "70+ Celery tasks for email, AI work, file processing, and scheduled jobs." },
          { label: "Assessments", text: "Scoring based on Item Response Theory, with computer vision to detect cheating." },
          { label: "Testing", text: "2,200+ backend tests." },
        ],
      },
      {
        title: "AI & machine learning",
        summary: "Matching, search and assessments that explain their results.",
        points: [
          { label: "Language models", text: "Resume extraction, job description analysis, career roadmaps, and interview coaching with Whisper speech-to-text, using structured outputs." },
          { label: "Agents", text: "A recruiter assistant that answers questions about candidates, and an agent that finds and structures job listings." },
          { label: "Semantic search", text: "Embedding pipelines on pgvector with section-level chunking, typo correction, and reranking that explains each match." },
          { label: "Adaptive testing", text: "A two-parameter Item Response Theory engine that estimates ability after each answer and picks the next question." },
          { label: "Computer vision", text: "Assessment monitoring with Azure AI Vision and Face." },
          { label: "Evaluation", text: "Test query sets measuring recall, precision, and ranking quality decide what ships." },
          { label: "Safety", text: "Prompt injection defences, permissions enforced in code, and screening that refuses searches on protected characteristics." },
          { label: "Cost", text: "Usage tracking per feature, daily budgets, and batch processing." },
        ],
      },
      {
        title: "Cloud & DevOps",
        summary: "A production platform on Azure that deploys on every merge.",
        points: [
          { label: "Hosting", text: "Azure Container Apps running separate API, worker, scheduler, and search services, with managed PostgreSQL, Redis, and Blob Storage." },
          { label: "CI/CD", text: "GitHub Actions builds, tags, and deploys every backend merge. Web pull requests get type and build checks." },
          { label: "Containers", text: "Dockerized Django and Celery services, a private Azure Container Registry, and automated image cleanup." },
          { label: "Scaling", text: "HTTP autoscaling, health probes, and PgBouncer connection pooling, scaled up for a live demo with 500 students." },
          { label: "Data pipelines", text: "Change data capture from PostgreSQL through Debezium and Azure Event Hubs (Kafka) keeps search up to date." },
          { label: "Security", text: "Key Vault secrets, managed identities, private file storage, scheduled security reviews, and an incident response plan." },
          { label: "Monitoring", text: "Azure Monitor and Log Analytics, with alerts on database and access problems." },
          { label: "Domain migration", text: "Moved the live product to a new domain by running both in parallel, with 301 redirects and a rollback plan." },
          { label: "Cost", text: "Right-sized compute, database, cache, registry, and logging to fit a fixed monthly budget." },
        ],
      },
      {
        title: "Web",
        summary: "A Next.js platform for job seekers and employers.",
        points: [
          { label: "Platform", text: "100+ pages in Next.js, React, and TypeScript, plus an internal dashboard for users, analytics, and assessment review." },
          { label: "Interface", text: "Reusable, responsive components with Tailwind CSS, Radix UI, and Framer Motion." },
          { label: "Data", text: "Caching and syncing with TanStack Query, and validated forms with React Hook Form and Zod." },
          { label: "Interactive tools", text: "Camera-monitored assessments, recorded interview practice, a voice assistant, a rich text job editor, and PDF generation." },
          { label: "SEO and speed", text: "Server rendering, cached pages, structured data, and on-demand loading of heavy components." },
        ],
      },
      {
        title: "Mobile",
        summary: "One codebase, live on the App Store and Google Play.",
        points: [
          { label: "Apps", text: "100+ screens in React Native, Expo, and TypeScript for job seekers and employers." },
          { label: "Rebrand", text: "Moved an existing app to the Deligon brand without losing its store identity." },
          { label: "Messaging", text: "Live chat over WebSockets with automatic reconnection, push notifications, and deep links to the right screen." },
          { label: "Sign-in", text: "Email, Google, and Apple login, two-factor authentication, and secure token storage on the device." },
          { label: "Hiring tools", text: "Job posting, application review, candidate search, and interview scheduling." },
          { label: "Releases", text: "GitHub Actions and Expo EAS production builds, with automatic App Store Connect uploads." },
        ],
      },
    ],
    impact:
      "Production hiring platform used by candidates and recruiters, continuing to grow under the Deligon brand after starting life as UmEmployed.",
    stack: ["Python", "Django", "PostgreSQL", "pgvector", "Redis", "Celery", "Kafka", "Next.js", "React", "TypeScript", "React Native", "Expo", "OpenAI API", "LangChain", "Azure", "AWS", "Docker", "GitHub Actions"],
    links: [{ label: "Visit deligon.com", href: "https://www.deligon.com", kind: "demo" }],
  },
  {
    slug: "revision-panda",
    name: "Revision Panda",
    tagline: "Revision that adapts when a child gets stuck.",
    screenshot: "/projects/revision-panda-home.jpg",
    screenshotSize: [1440, 836],
    category: "EdTech · Frontend",
    role: "Lead Front-End Developer",
    period: "2026",
    status: "Live · production",
    featured: true,
    summary:
      "Adaptive learning platform mapped to British, Cambridge, and International exam boards. I lead front-end development.",
    overview:
      "Revision Panda helps learners from early years to final exams. A learner picks an exam board, year, and subject; the platform finds the misconception behind a lost mark, reteaches it in a short lesson, and brings it back for practice until it sticks. Parents get a weekly progress summary. I work on it as lead front-end developer.",
    keyFeatures: [
      "Board, year, and subject picker that opens a learning path",
      "Adaptive practice",
      "Short lessons and on-demand video",
      "Weekly parent progress summaries",
    ],
    stack: ["Next.js", "React"],
    links: [{ label: "Visit revisionpanda.com", href: "https://revisionpanda.com", kind: "demo" }],
  },
  {
    slug: "ai-chatbot",
    name: "AI Chatbot",
    tagline: "A chat assistant that answers with context.",
    category: "Artificial Intelligence · Full Stack",
    role: "Full-Stack & AI Engineer",
    period: "Personal project",
    status: "AI product",
    summary:
      "Conversational AI assistant using LLMs for natural-language understanding, context retrieval, and intelligent response generation.",
    overview:
      "A conversational AI assistant capable of understanding natural language, retrieving relevant context, and generating intelligent responses using Large Language Models, demonstrating practical Generative AI applied within production-style software.",
    problem:
      "Traditional search systems struggle to provide contextual, conversational responses. Users want intelligent assistants capable of understanding questions naturally.",
    solution:
      "Built an AI chatbot with natural language understanding, context retrieval, conversational memory, intelligent response generation, an API-based architecture, and a modern frontend interface.",
    keyFeatures: [
      "Chat interface",
      "Context-aware conversations",
      "Knowledge retrieval",
      "Conversation history",
      "Streaming responses",
      "REST API",
    ],
    engineeringHighlights: ["Artificial Intelligence", "Full-Stack Engineering", "API Design", "Prompt Engineering"],
    challenges: [
      "Prompt engineering",
      "Context management",
      "Hallucination reduction",
      "API optimization",
      "Frontend/backend communication",
    ],
    stack: ["Python", "FastAPI", "React", "OpenAI API", "PostgreSQL", "REST APIs"],
    links: [{ label: "View on GitHub", href: "https://github.com/NyuydineBill/AI-Chatbot", kind: "github" }],
  },
  {
    slug: "dct-image-compression",
    name: "Image Compression Using DCT",
    tagline: "JPEG-style compression, built from scratch.",
    category: "Computer Vision · Algorithms · Image Processing",
    role: "Software Engineer",
    period: "Personal project",
    status: "Algorithms & systems",
    summary:
      "JPEG-style image compression pipeline built from scratch using the Discrete Cosine Transform.",
    overview:
      "Implemented an image compression system based on the JPEG compression pipeline using the Discrete Cosine Transform (DCT), demonstrating digital signal processing and mathematical algorithm work beyond typical web development.",
    problem:
      "High-resolution images require significant storage and bandwidth. Compression needs to reduce file size while maintaining acceptable visual quality.",
    solution:
      "Implemented the complete compression pipeline: block processing, forward DCT, quantization, frequency reduction, inverse DCT, and image reconstruction.",
    keyFeatures: [
      "DCT implementation",
      "Compression pipeline",
      "Image reconstruction",
      "Compression ratio analysis",
      "Quality evaluation",
    ],
    engineeringHighlights: ["Algorithms", "Digital Signal Processing", "Computer Vision", "Mathematical Modeling"],
    challenges: [
      "Matrix transformations",
      "Frequency-domain analysis",
      "Quantization tuning",
      "Compression-quality tradeoffs",
      "Performance optimization",
    ],
    stack: ["Python", "NumPy", "OpenCV", "Pillow"],
    diagram: [
      "Input image",
      "Block split (8×8)",
      "Forward DCT",
      "Quantization",
      "Frequency reduction",
      "Inverse DCT",
      "Reconstructed image",
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/NyuydineBill/DCT-image-compression", kind: "github" }],
  },
  {
    slug: "malegado",
    name: "Malegado",
    tagline: "A home for learning languages and culture.",
    screenshot: "/projects/malegado.jpg",
    screenshotSize: [1440, 900],
    category: "Frontend · Production Engineering",
    role: "Frontend & Production Engineer · Skye8",
    period: "2025",
    status: "Production",
    summary:
      "Production Next.js marketing site with SEO optimization, dynamic routing, and production support, built as part of my Skye8 engagement.",
    overview:
      "Built production Next.js landing pages and dynamic routing for Malegado, with SEO optimization, sitemap generation, and public indexing, alongside authentication improvements, deployment support, performance optimization, and production debugging.",
    highlights: [
      "Built production Next.js landing pages and dynamic routing.",
      "Implemented SEO optimization, sitemap generation, and public indexing.",
      "Handled authentication improvements, deployment support, performance optimization, and production debugging.",
    ],
    stack: ["Next.js", "React", "SEO"],
    links: [{ label: "Visit malegado.com", href: "https://malegado.com", kind: "demo" }],
  },
  {
    slug: "anedian-group",
    name: "Anedian Group",
    tagline: "African groceries, retail and wholesale, online.",
    screenshot: "/projects/anedian-group.jpg",
    screenshotSize: [1440, 900],
    category: "E-commerce · Client Website · Full Stack",
    role: "Full-Stack Engineer · Client engagement",
    period: "Client work",
    status: "Live · production",
    summary:
      "Production e-commerce site for Anedian Group LLC, a U.S. African food store offering retail and wholesale ordering with delivery and pickup.",
    overview:
      "Anedian Group LLC sells authentic Cameroonian and West African foods from Stone Mountain, GA. I engineered the client website as a production storefront covering catalog browsing, retail and wholesale flows, checkout, and local fulfillment options.",
    problem:
      "The business needed a reliable online storefront that could serve both household shoppers and wholesale buyers without losing the authenticity and operational details of a specialty African food store.",
    solution:
      "Built a production web storefront with category-driven shopping, featured product merchandising, retail and wholesale paths, and payment/checkout support for metro Atlanta pickup and delivery.",
    highlights: [
      "Shipped a production storefront for retail and wholesale ordering of African food staples.",
      "Implemented category browsing, featured product merchandising, and clear fulfillment messaging for pickup and local delivery.",
      "Integrated checkout and payment support suitable for card payments and order confirmation workflows.",
      "Built SEO-ready marketing pages so the store could be discovered by customers searching for authentic African ingredients in the U.S.",
    ],
    keyFeatures: [
      "Retail and wholesale shopping paths",
      "Category and featured product catalog",
      "Pickup and local delivery options",
      "Checkout and payment integration",
      "SEO-focused marketing content",
    ],
    engineeringHighlights: ["Full-Stack Engineering", "E-commerce", "Payments", "SEO"],
    impact:
      "Gave Anedian Group a live online sales channel for authentic African ingredients, serving both retail customers and wholesale buyers around metro Atlanta.",
    stack: ["Next.js", "React", "Payments", "SEO"],
    links: [{ label: "Visit anediangroupllc.com", href: "https://anediangroupllc.com", kind: "demo" }],
  },
  {
    slug: "hope-restoration",
    name: "Hope Restoration",
    tagline: "Counselling and peacebuilding in Bamenda.",
    screenshot: "/projects/hope-restoration.jpg",
    screenshotSize: [1440, 900],
    category: "Nonprofit · Client Website · Full Stack",
    role: "Full-Stack Engineer · Client engagement",
    period: "Client work",
    status: "Live · production",
    summary:
      "Public website for Hope Restoration, a Bamenda-based organization delivering counseling, peacebuilding, and community training since 2001.",
    overview:
      "Hope Restoration works at the intersection of mental health and community peace across Cameroon's Northwest Region. I engineered their public website to present programs, impact, stories, and clear paths to get support or contribute.",
    problem:
      "A long-running community organization needed a modern public site that could explain its counseling, peacebuilding, and training work clearly and convert visitors into support requests or donors.",
    solution:
      "Built a production nonprofit site with program pages, impact storytelling, and conversion paths for people seeking support or wanting to fund the work.",
    highlights: [
      "Shipped a production website covering counseling, peacebuilding, academic empowerment, and capacity-building programs.",
      "Structured impact storytelling around years of service, people reached, counseling sessions, and trainings delivered.",
      "Built clear calls to action for people seeking support and for donors or partners who want to fund the work.",
      "Implemented SEO-ready content architecture so field programs and community work can be discovered online.",
    ],
    keyFeatures: [
      "Program and initiative pages",
      "Impact and story sections",
      "Support and donation conversion paths",
      "Training and capacity-building presentation",
      "SEO-ready public content",
    ],
    engineeringHighlights: ["Full-Stack Engineering", "Nonprofit Web", "SEO", "Content Architecture"],
    impact:
      "Gave Hope Restoration a public digital home that communicates its mission and makes it easier for community members and supporters to take the next step.",
    stack: ["Next.js", "React", "SEO"],
    links: [{ label: "Visit hoperestorations.org", href: "https://hoperestorations.org", kind: "demo" }],
  },
  {
    slug: "faye-suleiman-foundation",
    name: "Faye Suleiman Foundation",
    tagline: "Food, education and health support across Cameroon.",
    screenshot: "/projects/faye-suleiman-foundation.jpg",
    screenshotSize: [1440, 900],
    category: "Nonprofit · Client Website · Full Stack",
    role: "Full-Stack Engineer · Client engagement",
    period: "Client work",
    status: "Live · production",
    summary:
      "Public website for the Faye Suleiman Foundation, a multi-cause charity delivering food relief, clothing, education, health, and orphan support across Cameroon and sub-Saharan Africa.",
    overview:
      "The Faye Suleiman Foundation runs integrated field programmes across food relief, clothing, education, health, and orphan care. I engineered the foundation website to present the mission, compassion pillars, field stories, and donation or partnership paths for local and international supporters.",
    problem:
      "A multi-programme charity needed a trustworthy public site that could explain its pillars clearly, show field work, and invite donations, volunteers, and institutional partners.",
    solution:
      "Built a production nonprofit site organized around five compassion pillars, field updates, transparency messaging, and conversion paths for donate, volunteer, and partner actions.",
    highlights: [
      "Shipped a production foundation website covering food relief, clothing, education, health, and orphan/child support programmes.",
      "Structured the site around clear mission messaging, field stories, and pathways for donors, volunteers, and partners.",
      "Built SEO-ready content so programme updates and fundraising pages can reach international supporters.",
      "Presented transparency and impact framing so donors can understand how support maps to field work.",
    ],
    keyFeatures: [
      "Five compassion-pillar programme sections",
      "Field stories and news updates",
      "Donate, volunteer, and partner calls to action",
      "Transparency and impact messaging",
      "SEO-ready public content",
    ],
    engineeringHighlights: ["Full-Stack Engineering", "Nonprofit Web", "SEO", "Content Architecture"],
    impact:
      "Gave the foundation a live digital presence that explains its programmes and helps supporters take action through donate, volunteer, or partnership paths.",
    stack: ["Next.js", "React", "SEO"],
    links: [
      {
        label: "Visit fayesuleimanfoundation.org",
        href: "https://fayesuleimanfoundation.org",
        kind: "demo",
      },
    ],
  },
  {
    slug: "cameroon-digital-trust-network",
    name: "Cameroon Digital Trust Network",
    tagline: "Architecture for national-scale digital trust.",
    category: "Research & Development · Enterprise Architecture",
    role: "Lead Architect · Independent",
    period: "R&D",
    status: "Architecture & R&D · not deployed",
    summary:
      "Enterprise architecture initiative for a national-scale, AI-powered digital trust and verification platform.",
    overview:
      "An independent R&D initiative designing the long-term architecture for a national-scale digital trust and verification platform: reasoning, verification, correlation, intelligence, and policy as separate layers with defined component boundaries, planned for phased implementation rather than built as a live system.",
    highlights: [
      "Designed the long-term architecture as modular reasoning, verification, correlation, intelligence, and policy layers with defined component boundaries and integration contracts, planned for phased implementation and scale.",
      "Designed the AI architecture: an Explainable AI reasoning engine and a Trust Intelligence Pipeline spanning evidence correlation, multi-engine risk scoring, and knowledge- and policy-driven verification, with transparency, auditability, and access control as first-class design concerns.",
      "Drove the technical decisions and authored the architecture documentation, including governance guardrails such as mandatory human review for sensitive assessments.",
    ],
    engineeringHighlights: ["System Design", "Explainable AI", "Distributed Systems", "Policy & Governance"],
    stack: ["System Design", "Explainable AI", "Distributed Systems", "Policy & Governance"],
  },
  {
    slug: "z-learn",
    name: "Z-Learn",
    tagline: "Learning paths that adapt to each student.",
    category: "EdTech · Full Stack",
    role: "Backend Architect · ZiloTech",
    period: "2023 - 2025",
    status: "Production · 20+ releases",
    summary:
      "EdTech platform with AI-powered tutoring modules that personalize learning paths per student.",
    overview:
      "Z-Learn's backend was built to support AI-driven personalization from day one: a normalized schema and REST API designed to carry tutoring, enrollment, and billing without becoming a bottleneck as the AI modules grew.",
    highlights: [
      "Architected and built the backend with Django REST Framework, JWT authentication, and PostgreSQL.",
      "Built AI-powered tutoring modules that personalize learning paths per student.",
      "Integrated local payment channels for course enrollment and billing.",
      "Automated build-test-deploy with Azure DevOps Pipelines across 20+ releases (2024-2025).",
    ],
    stack: ["Django REST Framework", "PostgreSQL", "JWT", "Azure DevOps"],
  },
  {
    slug: "yamo",
    name: "Yamo",
    tagline: "Food delivery with live order tracking.",
    category: "Food Delivery · Mobile",
    role: "Mobile & Backend Engineer · ZiloTech",
    period: "2025",
    status: "Live · 1,000+ downloads",
    summary:
      "Food delivery app with real-time order tracking, released to the Google Play Store in April 2025.",
    overview:
      "Yamo pairs a React Native ordering app with a Django backend and a companion React site, built around real-time order tracking and secure payment for local food delivery.",
    highlights: [
      "Built the React Native app and Django backend with real-time order tracking and secure payment integration.",
      "Built a companion React website alongside the mobile app.",
      "Released Yamo v1.0 to the Google Play Store in April 2025, reaching 1,000+ downloads.",
    ],
    stack: ["React Native", "Django", "PostgreSQL"],
  },
  {
    slug: "landlordnde24",
    name: "LandlordNde24",
    tagline: "Property management in a landlord’s pocket.",
    category: "Property Tech · Mobile",
    role: "Mobile Engineer · Freelance",
    period: "2024 - 2025",
    status: "Live · Google Play & Apple App Store",
    summary:
      "Property-tech mobile app for landlords, shipped to both major app stores.",
    overview:
      "A React Native property-management app built and shipped independently, including ongoing release management once it was live on both stores.",
    highlights: [
      "Deployed the React Native app to both the Google Play Store and Apple App Store.",
      "Managed release cycles and production maintenance as an independent freelance engagement.",
    ],
    stack: ["React Native"],
  },
];
