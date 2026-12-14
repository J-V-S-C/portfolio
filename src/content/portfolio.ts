export type Locale = 'en' | 'pt';

export const resumeFiles: Record<Locale, string> = {
  en: '/resume/Joao-Cortabitart-Resume.pdf',
  pt: '/resume/Joao-Cortabitart-Curriculo.pdf',
};

export const contactLinks = {
  name: 'João Cortabitart',
  email: 'joaovictorcortabitart@gmail.com',
  github: 'https://github.com/J-V-S-C',
  linkedin: 'https://www.linkedin.com/in/joao-cortabitart',
} as const;

export type StackLayerId = 'frontend' | 'backend' | 'data-ai' | 'cloud';

export type StackLayer = {
  id: StackLayerId;
  code: string;
  title: string;
  shortLabel: string;
  summary: string;
  technologies: string[];
  projectSlugs: string[];
};

export type ImpactItem = {
  id: string;
  metric: string;
  label: string;
};

export type ProjectScreenshot = {
  src: string;
  title: string;
  caption: string;
};

export type BlueprintKind = 'nersec' | 'ctgrana' | 'commerce-copilot';

export type MethodPillar = {
  id: 'framing' | 'spec' | 'ai' | 'gates';
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  screenshots: ProjectScreenshot[];
  blueprint?: BlueprintKind;
  tags: string[];
  role: string;
  status: string;
  repository?: string;
  secondaryRepository?: { label: string; url: string };
  liveUrl?: string;
  problem: string;
  solution: string;
  features: { title: string; description: string }[];
  technical: { label: string; detail: string }[];
  decisions: string[];
  learning: string;
  featuredVisual: boolean;
  systemStrip?: boolean;
};

export type ExperienceItem = {
  period: string;
  organization: string;
  role: string;
  summary: string;
  highlights: string[];
};

export type CredentialItem = {
  label: string;
  href?: string;
  external?: boolean;
};

export type PortfolioContent = {
  locale: Locale;
  profile: {
    name: string;
    role: string;
    location: string;
    languages: string;
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    headline: string;
    lead: string;
    coreStack: string[];
    thesis: string;
  };
  ui: {
    skipToContent: string;
    nav: {
      work: string;
      about: string;
      resume: string;
      contact: string;
      openMenu: string;
      closeMenu: string;
      languageLabel: string;
    };
    hero: {
      ctaWork: string;
      ctaResume: string;
      portraitAlt: string;
    };
    impact: {
      ariaLabel: string;
    };
    method: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      validatedLabel: string;
      hackathonBadge: string;
      pillars: MethodPillar[];
    };
    work: {
      heading: string;
      subtitle: string;
      allProjects: string;
      screensLabel: string;
      viewCaseStudy: string;
      backendMobileHeading: string;
      viewArchitecture: string;
      archiveEyebrow: string;
      archiveHeading: string;
      archiveLead: string;
    };
    stackExplorer: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      hint3d: string;
      hintStatic: string;
      coreTechLabel: string;
      appliedInLabel: string;
      selectLayerAria: string;
    };
    experience: {
      heading: string;
      philosophy: string;
    };
    caseStudy: {
      breadcrumbWork: string;
      liveProduct: string;
      viewGithub: string;
      role: string;
      status: string;
      stack: string;
      blueprintCaptionPrefix: string;
      problemHeading: string;
      solutionHeading: string;
      capabilitiesHeading: string;
      technicalSummary: string;
      decisionsHeading: string;
      takeawayHeading: string;
      allProjects: string;
      discussProject: string;
      nextLabel: string;
      prevScreen: string;
      nextScreen: string;
    };
    about: {
      eyebrow: string;
      introLead: string;
      introBody: string;
      ctaWork: string;
      ctaResume: string;
      experienceHeading: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      lead: string;
      copyEmail: string;
      copied: string;
      downloadResume: string;
    };
    footer: {
      heading: string;
      lead: string;
      copyEmail: string;
      copied: string;
      downloadResume: string;
    };
    notFound: {
      heading: string;
      body: string;
      ctaHome: string;
    };
  };
  impactMetrics: ImpactItem[];
  stackLayers: StackLayer[];
  projects: Project[];
  experienceLedger: ExperienceItem[];
  certifications: CredentialItem[];
};

const contentEn: PortfolioContent = {
  locale: 'en',
  profile: {
    ...contactLinks,
    role: 'Full Stack Developer · Node.js, React & Applied AI',
    location: 'Porto Alegre, Brazil',
    languages: 'Portuguese (Native) · English (Advanced)',
    resumeUrl: resumeFiles.en,
    headline: 'Full Stack Engineer building web products, reliable APIs, and production AI.',
    lead: 'From business rules to production with Python, Node.js, React, PostgreSQL, and schema-validated AI. Shipped an enterprise B2B portal (80% faster tests, 99% fewer SQL queries), a 100+ device backend at UFSM, 20 min → 3 sec automation, and AI products like MasterMe.',
    coreStack: [
      'Node.js',
      'TypeScript',
      'React',
      'Next.js',
      'PostgreSQL',
      'Python',
      'Docker',
      'AWS',
      'CI/CD',
      'QA & Testing',
      'Applied AI',
    ],
    thesis: 'Software quality is determined before the first line of code.',
  },
  ui: {
    skipToContent: 'Skip to content',
    nav: {
      work: 'Work',
      about: 'About',
      resume: 'Resume',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      ctaWork: 'View Projects',
      ctaResume: 'Download Resume',
      portraitAlt: 'Portrait of João Cortabitart',
    },
    impact: {
      ariaLabel: 'Measured outcomes',
    },
    method: {
      eyebrow: 'In the AI Era',
      heading: 'AI writes code. I own the product.',
      subtitle:
        'Using AI for speed while keeping architecture, data accuracy, and quality under human control.',
      validatedLabel: 'Validated in',
      hackathonBadge: 'Hackathon Build',
      pillars: [
        {
          id: 'framing',
          title: 'Business Before Code',
          description:
            'I talk to stakeholders, map real rules, and prevent useless features before prompting.',
        },
        {
          id: 'spec',
          title: 'Clean System Design',
          description:
            'I model databases and APIs upfront instead of patching fragile AI-generated code.',
        },
        {
          id: 'ai',
          title: 'Schema-Checked AI',
          description:
            'Every AI output is validated with Zod schemas and grounded in real database records.',
        },
        {
          id: 'gates',
          title: 'Automated CI/CD & Test Gates',
          description:
            'Automated tests, security scans, and code review run before release (suites cut by 80%).',
        },
      ],
    },
    work: {
      heading: 'Selected Work',
      subtitle: 'Production web apps, AI workflows, and backend systems with measurable results.',
      allProjects: 'All projects',
      screensLabel: 'screens',
      viewCaseStudy: 'View project',
      backendMobileHeading: 'Backend & Mobile Systems',
      viewArchitecture: 'View architecture',
      archiveEyebrow: 'Portfolio',
      archiveHeading: 'All Projects',
      archiveLead:
        '8 shipped systems across full-stack web, APIs, AI workflows, and mobile, each backed by real screens or architecture diagrams.',
    },
    stackExplorer: {
      eyebrow: 'Tech Stack',
      heading: 'Stack & Project Map',
      subtitle:
        'Select any layer to inspect the technologies used and open the matching projects.',
      hint3d: 'Select a layer to inspect technologies and projects',
      hintStatic: 'Select a layer to inspect technologies and projects',
      coreTechLabel: 'Technologies',
      appliedInLabel: 'Used in',
      selectLayerAria: 'Select architecture layer',
    },
    experience: {
      heading: 'Experience & Credentials',
      philosophy:
        'Proven impact across enterprise HR tech, university research, and automation, backed by formal software engineering education.',
    },
    caseStudy: {
      breadcrumbWork: 'Work',
      liveProduct: 'Live Product',
      viewGithub: 'GitHub',
      role: 'Role',
      status: 'Status',
      stack: 'Stack',
      blueprintCaptionPrefix: 'System architecture diagram for',
      problemHeading: 'The Problem',
      solutionHeading: 'The Solution',
      capabilitiesHeading: 'Key Features',
      technicalSummary: 'Technical Architecture & Decisions',
      decisionsHeading: 'Engineering Decisions',
      takeawayHeading: 'Key Takeaway',
      allProjects: 'All projects',
      discussProject: 'Discuss this project',
      nextLabel: 'Next',
      prevScreen: 'Previous screenshot',
      nextScreen: 'Next screenshot',
    },
    about: {
      eyebrow: 'About',
      introLead:
        "I'm João Cortabitart, a Full Stack Engineer in Porto Alegre, Brazil (FIAP Software Engineering). I take products from business rules to production across enterprise HR tech, real-time backends, automation, and AI web apps.",
      introBody:
        'I take features from problem framing to production, measuring every gain with concrete benchmarks and automated quality gates.',
      ctaWork: 'View Projects',
      ctaResume: 'Download Resume',
      experienceHeading: 'Experience & Credentials',
    },
    contact: {
      eyebrow: 'Contact',
      heading: "Let's talk about your next project or role.",
      lead: 'Available for Full Stack / Backend roles and custom web or AI product builds. Email me directly or check my GitHub and Resume below.',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadResume: 'Download Resume (PDF)',
    },
    footer: {
      heading: "Let's build something great.",
      lead: 'Open to Full Stack & Backend roles as well as custom web, automation, and AI projects.',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadResume: 'Download Resume',
    },
    notFound: {
      heading: 'Page not found.',
      body: 'The page you requested does not exist or may have moved.',
      ctaHome: 'Back to home',
    },
  },
  impactMetrics: [
    {
      id: 'gp-test-opt',
      metric: '80% faster tests',
      label: '30 min → 6 min on a 3,700+ test suite; client portal down to ~20s via Docker & WSL2',
    },
    {
      id: 'gp-n1-fix',
      metric: '99% fewer queries',
      label: 'Fixed N+1 SQL bottlenecks (7,700+ → <30 queries), cutting response from ~10s to 40ms',
    },
    {
      id: 'spray-ufsm',
      metric: '20 min → 3 sec',
      label: 'Contract automation at Spray Solutions + 100+ device real-time backend at UFSM',
    },
  ],
  stackLayers: [
    {
      id: 'frontend',
      code: '01',
      title: 'Frontend & UI/UX Engineering',
      shortLabel: 'Frontend & UI/UX',
      summary:
        'Accessible UI/UX and responsive web and mobile interfaces built with React, Next.js, TypeScript, and Tailwind CSS.',
      technologies: ['React', 'Next.js', 'TypeScript', 'React Native', 'Tailwind CSS'],
      projectSlugs: ['masterme', 'commerce-copilot', 'youcourse', 'clinical-simulator', 'ctgrana'],
    },
    {
      id: 'backend',
      code: '02',
      title: 'Backend, APIs & Workers',
      shortLabel: 'Backend & APIs',
      summary:
        'Multi-tenant Python and Node.js REST/GraphQL APIs, SQL optimization, authentication, and concurrent job queues.',
      technologies: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'Python', 'Go', 'REST & GraphQL', 'Queues & Workers'],
      projectSlugs: ['masterme', 'commerce-copilot', 'nersec-controller', 'youcourse', 'clinical-simulator'],
    },
    {
      id: 'data-ai',
      code: '03',
      title: 'Databases & Schema-Validated AI',
      shortLabel: 'Data & AI',
      summary:
        'Relational modeling in PostgreSQL/MySQL, Zod-validated LLM tool calling, persistent job queues with checkpoints, and source-grounded RAG.',
      technologies: ['PostgreSQL', 'MySQL', 'SQLite', 'Prisma', 'Google Gemini', 'Zod', 'Firebase'],
      projectSlugs: ['masterme', 'commerce-copilot', 'clinical-simulator', 'nersec-controller', 'youcourse', 'ctgrana'],
    },
    {
      id: 'cloud',
      code: '04',
      title: 'Cloud, Docker, CI/CD & QA',
      shortLabel: 'Cloud, CI/CD & QA',
      summary:
        'Reproducible Docker environments, GitHub Actions CI/CD, automated QA with Vitest/pytest, security gates, and AWS/cloud failover.',
      technologies: [
        'Docker',
        'GitHub Actions',
        'CI/CD',
        'QA & Testing',
        'Vitest & pytest',
        'AWS (S3, CloudFront, EC2)',
        'Cloudflare Workers',
      ],
      projectSlugs: ['commerce-copilot', 'masterme', 'youcourse', 'clinical-simulator', 'nersec-controller'],
    },
  ],
  projects: [
    {
      slug: 'masterme',
      name: 'MasterMe',
      category: 'Grounded AI Learning Workspace',
      summary:
        'Source-grounded AI study platform with Zod-validated Gemini evaluations, recoverable PostgreSQL worker queues, and transactional credit guards.',
      screenshots: [
        {
          src: '/media/screenshots/masterme/01-study-workspace.png',
          title: 'Active Study Workspace',
          caption:
            'Book selection, 28 extracted concepts, and custom concept question from The Pragmatic Programmer.',
        },
        {
          src: '/media/screenshots/masterme/02-ai-evaluation.png',
          title: 'Source-Grounded AI Evaluation',
          caption:
            'Structured answer diagnosis with approval status, rationale, and guided next step.',
        },
        {
          src: '/media/screenshots/masterme/03-practice-builder.png',
          title: 'Deterministic Practice Focus',
          caption:
            'Gap-driven practice project builder showing selected concepts before spending AI credits.',
        },
        {
          src: '/media/screenshots/masterme/04-task-board.png',
          title: 'Study Task Board',
          caption:
            'Kanban board linking planned study tasks directly to concepts and practice projects.',
        },
        {
          src: '/media/screenshots/masterme/05-schedule-calendar.png',
          title: 'Calendar & Schedule Planner',
          caption: 'Date and duration planning with live task card preview.',
        },
        {
          src: '/media/screenshots/masterme/06-chapter-history.png',
          title: 'Chapter Learning Ledger',
          caption:
            "Preserved study answers and evaluations organized in the book's chapter order.",
        },
      ],
      tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'AI', 'Docker', 'CI/CD', 'QA & Testing'],
      role: 'Solo Architect & Full Stack Engineer',
      status: 'Live product',
      repository: 'https://github.com/J-V-S-C/MasterMe-API',
      secondaryRepository: {
        label: 'Frontend repo',
        url: 'https://github.com/J-V-S-C/MasterMe-Front',
      },
      liveUrl: 'https://masterme-frontend.joaovictorcortabitart.workers.dev/',
      problem:
        'Reading technical books passively leads to weak retention, while fragile AI pipelines lose progress mid-extraction, risk duplicate credit charges, or drift away from the source text.',
      solution:
        'Built an end-to-end study workspace that extracts source-linked concepts chapter by chapter, evaluates written answers with Google Gemini, and turns knowledge gaps into concrete practice tasks and schedules.',
      features: [
        {
          title: 'Recoverable book extraction',
          description:
            'Processes technical books in an isolated OCI worker backed by a PostgreSQL job queue with chapter checkpoints and live progress replay.',
        },
        {
          title: 'Source-grounded AI evaluation',
          description:
            'Evaluates written understanding against extracted book concepts with structured diagnosis, next steps, and transactional AI-credit reservations.',
        },
        {
          title: 'Deterministic focus & review',
          description:
            'Connects delayed review schedules (1–60d), gap-driven practice projects, task boards, and calendar planning in one workspace.',
        },
      ],
      technical: [
        {
          label: 'Frontend & Edge',
          detail: 'Next.js, React, and TypeScript deployed on Cloudflare Workers.',
        },
        {
          label: 'API & Isolated Worker',
          detail:
            'Express on Bun running on OCI with Docker Compose, Caddy, and an isolated extraction worker.',
        },
        {
          label: 'Database & Queue',
          detail:
            'Supabase PostgreSQL & Auth (39 Prisma models, 38 migrations) using FOR UPDATE SKIP LOCKED leases, chapter checkpoints, and SSE event replay.',
        },
        {
          label: 'Applied AI & Safeguards',
          detail:
            'Google Gemini structured outputs, strict per-account isolation, transactional AI-credit reservations, and GitHub Actions CI/CD.',
        },
      ],
      decisions: [
        'Kept the job queue in PostgreSQL (FOR UPDATE SKIP LOCKED) so job claims, leases, and domain state share one transactional boundary.',
        'Persisted extraction progress events for SSE replay so page refreshes resume live status without restarting expensive book ingestion.',
        'Designed deterministic Today/Practice focus and delayed review schedules (1–60d) rather than opaque black-box recommendations.',
      ],
      learning:
        'Treating AI workflows as stateful backend systems, with checkpoints, credit boundaries, and explicit schemas, is what makes them reliable in production.',
      featuredVisual: true,
    },
    {
      slug: 'commerce-copilot',
      name: 'Commerce Copilot',
      category: 'Grounded AI E-commerce',
      summary:
        'AI shopping assistant connected to a PostgreSQL catalog via schema-validated tool calling, strict price/stock guardrails, and automated CI & security quality gates.',
      screenshots: [],
      blueprint: 'commerce-copilot',
      tags: ['Node.js', 'TypeScript', 'Next.js', 'PostgreSQL', 'Gemini', 'Zod', 'Docker', 'CI/CD', 'QA & Testing'],
      role: 'Product & Full Stack Engineer',
      status: 'Active engineering build',
      repository: 'https://github.com/J-V-S-C/smart-ecommerce-api',
      problem:
        'Generic e-commerce chatbots hallucinate prices, invent stock, or fail to help non-technical buyers compare hardware tradeoffs reliably.',
      solution:
        'Built an end-to-end storefront, merchant admin, and Gemini shopping copilot driven by Zod-validated backend tool calls, enforcing zero invented prices or stock alongside automated CI/CD, test coverage, and Semgrep gates.',
      features: [
        {
          title: 'Controlled AI tool calling',
          description:
            'Translates buyer intent into structured Zod schemas that invoke verified catalog search, comparison, and cart tools without altering prices or executing unauthorized payments.',
        },
        {
          title: 'Automated CI & security gates',
          description:
            'Every change runs strict Biome lint, Vitest unit & integration coverage, Semgrep static security analysis, secret scanning, Shellcheck, and Actionlint.',
        },
        {
          title: 'Full storefront, compare & admin',
          description:
            'Includes hardware catalog filtering, side-by-side spec comparison, seller-grouped cart checkout, merchant administration, and Vitest test coverage.',
        },
      ],
      technical: [
        {
          label: 'Frontend & Experience',
          detail: 'Next.js, React, TypeScript, and accessible storefront, compare, cart, and AI copilot drawer flows.',
        },
        {
          label: 'Backend & AI',
          detail: 'Express, Prisma + PostgreSQL, Google GenAI SDK with Zod tool schemas, Argon2 password hashing, and OpenAPI.',
        },
        {
          label: 'Quality & Security Gates',
          detail: 'Automated validate:ci and validate:security scripts: Biome CI, Vitest coverage, Semgrep SAST, secret checks, pnpm audit, Actionlint, and Shellcheck.',
        },
      ],
      decisions: [
        'Forbade the LLM from generating free-form pricing or stock claims: every recommendation must be grounded in verified backend tool outputs.',
        'Wired pre-commit hooks and release-gating security checks (Semgrep, secret scan, coverage) directly into the repository so quality does not depend on memory.',
        'Framed actors, constraints, and non-functional targets in scope.md before coding so both human and AI-assisted iterations stay aligned.',
      ],
      learning:
        'Combining clear product framing with automated security/test quality gates turns AI from a fragile demo into dependable production software.',
      featuredVisual: true,
    },
    {
      slug: 'youcourse',
      name: 'YouCourse',
      category: 'Course Platform',
      summary:
        'Full-stack online course platform with instructor publishing tools, module management, and protected AWS video streaming.',
      screenshots: [
        {
          src: '/media/screenshots/youcourse/01-course-catalog.jpg',
          title: 'Course Catalog & Storefront',
          caption:
            'Landing page and published course catalog with pricing and enrollment access.',
        },
        {
          src: '/media/screenshots/youcourse/02-video-player.jpg',
          title: 'AWS Signed Video Player',
          caption:
            'Streaming lesson interface with module navigation backed by CloudFront signed URLs.',
        },
        {
          src: '/media/screenshots/youcourse/03-course-publishing.jpg',
          title: 'Instructor Course Publishing',
          caption: 'Course metadata, catalog visibility, and pricing configuration.',
        },
        {
          src: '/media/screenshots/youcourse/04-module-management.jpg',
          title: 'Curriculum Module Manager',
          caption: 'Module creation and ordering for structured course delivery.',
        },
      ],
      tags: ['Node.js', 'NestJS', 'Next.js', 'AWS', 'React', 'PostgreSQL', 'Docker'],
      role: 'Full Stack Engineer',
      status: 'Portfolio project',
      repository: 'https://github.com/J-V-S-C/youcourse-api',
      secondaryRepository: {
        label: 'Frontend repo',
        url: 'https://github.com/J-V-S-C/youcourse-frontend',
      },
      problem:
        'Course platforms need clean workflows for both learners and instructors while ensuring paid video lessons cannot be accessed or redistributed without authorization.',
      solution:
        'Built a modular NestJS + Next.js platform with catalog discovery, instructor publishing, asymmetric JWT RSA authentication, and private AWS S3 video streaming through CloudFront Signed URLs.',
      features: [
        {
          title: 'Catalog & instructor publishing',
          description:
            'Supports course browsing, enrollment access, metadata publishing, and structured curriculum module management.',
        },
        {
          title: 'Protected AWS video delivery',
          description:
            'Stores course media privately in AWS S3 and serves lessons strictly through time-limited CloudFront Signed URLs.',
        },
        {
          title: 'Clean Architecture & security',
          description:
            'Organizes domain logic with DDD and Clean Architecture in NestJS, paired with JWT RSA + refresh tokens and automated tests.',
        },
      ],
      technical: [
        {
          label: 'Frontend',
          detail: 'Next.js, React, TypeScript, and Tailwind CSS.',
        },
        {
          label: 'Backend & Domain',
          detail:
            'NestJS API, PostgreSQL, and Prisma ORM structured with Domain-Driven Design and Clean Architecture.',
        },
        {
          label: 'Security & Media',
          detail:
            'Asymmetric JWT RSA authentication with refresh tokens; AWS S3 private storage delivered via CloudFront Signed URLs.',
        },
        {
          label: 'Delivery & Quality',
          detail: 'AWS EC2, Docker, GitHub Actions CI/CD, and automated Unit + E2E tests.',
        },
      ],
      decisions: [
        'Separated domain entities and use cases from NestJS controllers and Prisma adapters to keep core business rules fast to unit-test.',
        'Used CloudFront Signed URLs over public S3 links so every lesson stream is time-bounded and authorized.',
        'Containerized runtime dependencies in Docker and validated builds with automated Unit and E2E suites in GitHub Actions.',
      ],
      learning:
        'Clear module boundaries in NestJS made integrating AWS media signing and automated E2E testing straightforward as features expanded.',
      featuredVisual: true,
    },
    {
      slug: 'clinical-simulator',
      name: 'Clinical Simulator',
      category: 'Medical Education',
      summary:
        'Interactive virtual patient simulator built for the FIAP / Hospital Moinhos de Vento challenge with AI-assisted assessments.',
      screenshots: [
        {
          src: '/media/screenshots/clinical-simulator/01-live-clinical-scenario.png',
          title: 'Live Clinical Scenario',
          caption:
            'Simulated patient room with real-time vital signs, symptom severity monitor, and interactive clinical dialogue.',
        },
      ],
      tags: ['Next.js', 'React', 'Python', 'AI', 'Docker'],
      role: 'Application & API Developer (Team Academic Project)',
      status: 'FIAP / Hospital Moinhos de Vento Challenge',
      repository: 'https://github.com/J-V-S-C/simulador-critico-backend',
      secondaryRepository: {
        label: 'Frontend repo',
        url: 'https://github.com/J-V-S-C/Simulador-clinico-front',
      },
      problem:
        'Medical students need safe, realistic clinical decision practice where AI patient conversations stay anchored to structured clinical rules rather than open-ended chat.',
      solution:
        'Collaborated on a Next.js, Python, and Google Gemini simulator where the backend controls clinical progression while AI supports virtual patient interactions and structured assessments.',
      features: [
        {
          title: 'Simulated clinical scenarios',
          description:
            'Presents virtual patient encounters with live clinical context, interactive dialogue, and decision checkpoints.',
        },
        {
          title: 'Backend-controlled progression',
          description:
            'Python API governs clinical progression stages so case flow stays predictable and aligned with training goals.',
        },
        {
          title: 'AI-assisted assessments',
          description:
            'Integrates Google Gemini to support realistic patient dialogue and assist with structured trainee evaluation.',
        },
      ],
      technical: [
        {
          label: 'Frontend',
          detail: 'Next.js and TypeScript interface for live virtual patient encounters.',
        },
        {
          label: 'Backend & AI',
          detail:
            'Python REST API managing backend-controlled clinical progression and Google Gemini orchestration.',
        },
        {
          label: 'Project Context',
          detail:
            'Team academic project built for the FIAP / Hospital Moinhos de Vento industry challenge.',
        },
      ],
      decisions: [
        'Kept clinical progression logic strictly on the Python backend so LLM output cannot bypass case rules.',
        'Split frontend and backend into dedicated repositories to support smooth team collaboration during the challenge.',
        'Scoped Gemini prompts around clear clinical context and assessment criteria.',
      ],
      learning:
        'In sensitive domains like medical education, deterministic backend flow control is essential around generative AI interactions.',
      featuredVisual: true,
    },
    {
      slug: 'nersec-controller',
      name: 'Access Control Backend (UFSM)',
      category: 'Real-Time Backend Service',
      summary:
        'Non-blocking backend processing real-time access events for 100+ connected devices via queues, workers, MySQL, and Docker.',
      screenshots: [],
      blueprint: 'nersec',
      tags: ['Queues & Workers', 'MySQL', 'Docker', 'C++', 'CI/CD'],
      role: 'Backend Developer (UFSM NERSEC)',
      status: 'University production system (Oct–Dec 2025)',
      problem:
        'Coordinating physical RFID access across 100+ university doors requires encrypted transport and non-blocking event handling so database latency never stalls live MQTT traffic.',
      solution:
        'Architected a multithreaded C++ Producer-Consumer controller separating MQTT + mTLS ingestion from thread-safe MySQL prepared statements, with OpenSSL SHA-256, OTA firmware updates, and Dockerized lab onboarding.',
      features: [
        {
          title: 'Producer-Consumer concurrency',
          description:
            'Decouples encrypted MQTT 5 message ingestion from worker threads validating access across 100+ ESP microcontrollers.',
        },
        {
          title: 'Encrypted transport & safe SQL',
          description:
            'Combines mutual TLS (mTLS), OpenSSL SHA-256 hashing, and thread_local MySQL C API prepared statements.',
        },
        {
          title: 'OTA updates & 10s Docker onboarding',
          description:
            'Supports OTA firmware delivery and standardized the lab Docker setup, reducing onboarding from ~30 min to ~10 sec (<2s boot).',
        },
      ],
      technical: [
        {
          label: 'Core Server',
          detail: 'C++ multithreaded Producer-Consumer architecture supporting 100+ ESP microcontrollers.',
        },
        {
          label: 'Security & Transport',
          detail: 'MQTT 5 over mTLS with OpenSSL SHA-256 cryptographic primitives.',
        },
        {
          label: 'Persistence & Operations',
          detail:
            'thread_local MySQL C API prepared statements, OTA firmware distribution, and Docker (<2s container boot).',
        },
      ],
      decisions: [
        'Isolated MQTT 5 ingestion from SQL execution via a bounded Producer-Consumer queue so bursts stay non-blocking.',
        'Assigned each worker thread its own thread_local MySQL C API connection and prepared statements to prevent connection contention.',
        'Containerized the entire research stack in Docker, cutting new contributor onboarding from ~30 minutes to ~10 seconds.',
      ],
      learning:
        'Clear concurrency boundaries in C++, paired with reproducible Docker onboarding, raise both system stability and team productivity.',
      featuredVisual: false,
      systemStrip: true,
    },
    {
      slug: 'ctgrana',
      name: 'CtGrana',
      category: 'Personal Finance Mobile App',
      summary:
        'Offline-first finance app in React Native, TypeScript, and SQLite, designed for accurate tracking even without internet.',
      screenshots: [],
      blueprint: 'ctgrana',
      tags: ['React Native', 'TypeScript', 'SQLite', 'Zod'],
      role: 'Mobile & Data Architecture Engineer',
      status: 'Offline-first mobile build',
      problem:
        'Personal finance apps often break without connectivity or introduce currency rounding drift when balances are stored as floating-point numbers.',
      solution:
        'Built an offline-first React Native / Expo app using local SQLite in WAL mode, integer-cent monetary accounting, Zod schema validation, and Portuguese (pt-BR) / English i18n.',
      features: [
        {
          title: 'Offline-first SQLite (WAL)',
          description:
            'Stores financial records locally on device with Write-Ahead Logging so every screen works reliably without network access.',
        },
        {
          title: 'Integer-cent accounting & Zod',
          description:
            'Prevents floating-point rounding drift with integer-cent storage and validates inputs through Zod schemas.',
        },
        {
          title: 'Bilingual pt-BR / en support',
          description:
            'Clean internationalization layer supporting both Portuguese and English users seamlessly.',
        },
      ],
      technical: [
        {
          label: 'Mobile Stack',
          detail: 'React Native / Expo with strict TypeScript.',
        },
        {
          label: 'Persistence & Validation',
          detail: 'Local SQLite (WAL mode), integer-cent monetary representation, and Zod runtime validation.',
        },
        {
          label: 'Localization',
          detail: 'Internationalization for pt-BR and English locales.',
        },
      ],
      decisions: [
        'Represented every currency value as integer cents rather than IEEE-754 floats to guarantee exact balance calculations.',
        'Enabled SQLite WAL mode for reliable local read/write durability on mobile devices.',
        'Validated all financial payloads at the boundary with Zod before writing to storage.',
      ],
      learning:
        'Correct data primitives, including integer cents, WAL durability, and strict input schemas, eliminate entire categories of finance bugs early.',
      featuredVisual: false,
      systemStrip: true,
    },
  ],
  experienceLedger: [
    {
      period: 'Dec 2026–Present',
      organization: 'GP Gestão RH',
      role: 'Full Stack Developer Intern (Focused on AI)',
      summary: 'Autonomous end-to-end delivery of a multi-tenant B2B HR portal and AI-accelerated CI/performance gains.',
      highlights: [
        'Owned B2B portal & business rules end-to-end for 3 enterprise groups (200+ units, B3-listed client)',
        'Cut test suites 80% (30 min → 6 min; portal ~9 min → 20s) with AI-assisted workflows & Docker/WSL2',
        'Eliminated N+1 SQL bottlenecks (99% fewer queries, ~10s → 40ms) + migration-safe CI/CD deploy gates',
        'Designed ~US$ 4/mo cloud failover architecture & led AI model evaluation and GEO research',
      ],
    },
    {
      period: 'Oct–Dec 2025',
      organization: 'UFSM (NERSEC)',
      role: 'Backend Developer',
      summary: 'Non-blocking multi-threaded backend for 100+ devices, Docker standardization, and GitHub Actions CI.',
      highlights: [
        'Engineered multi-threaded backend with async FIFO queues handling 100+ devices over MQTT/TLS',
        'Eliminated thread blocking & race conditions using prepared MySQL persistence for real-time logs',
        'Standardized multi-stage Docker setup (30 min → 10 sec) and built GitHub Actions unit-test CI pipelines',
      ],
    },
    {
      period: 'Jan–Mar 2025',
      organization: 'Spray Solutions',
      role: 'Full Stack Developer Intern',
      summary: 'Agile product iteration, business workflow automation, and high-speed data imports.',
      highlights: [
        'Translated manual business rules into Python/Firebase contract automation: 20 min → 3 sec',
        'Automated bulk Excel product catalog imports directly into Firebase (<3 sec processing)',
        'Iterated on web & mobile UIs in Agile Scrum sprints, resolving bottlenecks around real user pain points',
      ],
    },
    {
      period: '2026–2029',
      organization: 'FIAP',
      role: 'B.S. in Software Engineering',
      summary: 'Software architecture, Agile delivery, business requirements, and applied AI projects.',
      highlights: [
        'Focus on software architecture, Agile methods, and business requirements engineering',
        'Built the AI-powered Clinical Simulator for the Hospital Moinhos de Vento industry challenge',
        'Applied product discovery, domain modeling, and automated quality gates across team builds',
      ],
    },
    {
      period: '2023–2025',
      organization: 'CTISM / UFSM',
      role: 'Technical Diploma in Web Development',
      summary: 'Full-stack web development, networks/protocols, and relational databases.',
      highlights: [
        'Strong foundation in full-stack web development, HTTP/networks, and relational databases',
        'Delivered end-to-end web and database applications from business requirements to deployment',
      ],
    },
  ],
  certifications: [
    {
      label: 'FIAP / Hospital Moinhos de Vento Industry Challenge',
      href: '/projects/clinical-simulator',
    },
    { label: 'PostgreSQL: DML & DDL' },
    { label: 'Java & Object-Oriented Programming' },
    { label: 'Web Networks & Protocols' },
    { label: 'Agile Scrum' },
    { label: 'Oracle Cloud Infrastructure (OCI)' },
  ],
};

const contentPt: PortfolioContent = {
  locale: 'pt',
  profile: {
    ...contactLinks,
    role: 'Desenvolvedor Full Stack · Node.js, React e IA Aplicada',
    location: 'Porto Alegre, Brasil',
    languages: 'Português (Nativo) · Inglês (Avançado)',
    resumeUrl: resumeFiles.pt,
    headline: 'Engenheiro Full Stack construindo produtos web, APIs confiáveis e IA em produção.',
    lead: 'Das regras de negócio à produção com Python, Node.js, React, PostgreSQL e IA validada. Entreguei portal B2B corporativo (testes 80% mais rápidos, 99% menos queries), backend para 100+ dispositivos na UFSM, automação de 20 min → 3 seg e produtos com IA como o MasterMe.',
    coreStack: [
      'Node.js',
      'TypeScript',
      'React',
      'Next.js',
      'PostgreSQL',
      'Python',
      'Docker',
      'AWS',
      'CI/CD',
      'QA & Testes',
      'IA Aplicada',
    ],
    thesis: 'A qualidade do software é decidida antes da primeira linha de código.',
  },
  ui: {
    skipToContent: 'Ir para o conteúdo',
    nav: {
      work: 'Projetos',
      about: 'Sobre',
      resume: 'Currículo',
      contact: 'Contato',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      languageLabel: 'Selecionar idioma',
    },
    hero: {
      ctaWork: 'Ver Projetos',
      ctaResume: 'Baixar Currículo',
      portraitAlt: 'Retrato de João Cortabitart',
    },
    impact: {
      ariaLabel: 'Resultados alcançados',
    },
    method: {
      eyebrow: 'Na Era da IA',
      heading: 'IA gera código. Eu garanto o produto.',
      subtitle:
        'Uso IA para acelerar entregas mantendo arquitetura, dados e qualidade sob controle.',
      validatedLabel: 'Validado em',
      hackathonBadge: 'Projeto de Hackathon',
      pillars: [
        {
          id: 'framing',
          title: 'Negócio Antes do Código',
          description:
            'Alinho regras com stakeholders e mapeio riscos antes de escrever a primeira linha.',
        },
        {
          id: 'spec',
          title: 'Arquitetura Limpa',
          description:
            'Projeto banco de dados e APIs desde o início em vez de remendar código gerado.',
        },
        {
          id: 'ai',
          title: 'IA Validada por Schema',
          description:
            'Toda resposta da IA passa por validação estrita e dados reais, nunca no escuro.',
        },
        {
          id: 'gates',
          title: 'CI/CD & Testes Automatizados',
          description:
            'Testes, checagens de segurança e revisão antes de cada deploy (suítes reduzidas em 80%).',
        },
      ],
    },
    work: {
      heading: 'Projetos em Destaque',
      subtitle: 'Aplicações web em produção, fluxos com IA e sistemas backend com resultados mensuráveis.',
      allProjects: 'Todos os projetos',
      screensLabel: 'telas',
      viewCaseStudy: 'Ver projeto',
      backendMobileHeading: 'Sistemas Backend & Mobile',
      viewArchitecture: 'Ver arquitetura',
      archiveEyebrow: 'Portfólio',
      archiveHeading: 'Todos os Projetos',
      archiveLead:
        '8 sistemas entregues entre web full stack, APIs, fluxos com IA e mobile, documentados com telas reais ou diagramas de arquitetura.',
    },
    stackExplorer: {
      eyebrow: 'Stack Principal',
      heading: 'Mapa de Stack & Projetos',
      subtitle:
        'Selecione qualquer camada para ver as tecnologias usadas e abrir os projetos correspondentes.',
      hint3d: 'Selecione uma camada para ver tecnologias e projetos',
      hintStatic: 'Selecione uma camada para ver tecnologias e projetos',
      coreTechLabel: 'Tecnologias',
      appliedInLabel: 'Usado em',
      selectLayerAria: 'Selecionar camada de arquitetura',
    },
    experience: {
      heading: 'Experiência & Formação',
      philosophy:
        'Impacto comprovado em HR Tech corporativo, pesquisa universitária e automação, apoiado por formação em Engenharia de Software.',
    },
    caseStudy: {
      breadcrumbWork: 'Projetos',
      liveProduct: 'Produto no Ar',
      viewGithub: 'GitHub',
      role: 'Atuação',
      status: 'Status',
      stack: 'Stack',
      blueprintCaptionPrefix: 'Diagrama de arquitetura do sistema para',
      problemHeading: 'O Problema',
      solutionHeading: 'A Solução',
      capabilitiesHeading: 'Principais Recursos',
      technicalSummary: 'Arquitetura Técnica & Decisões',
      decisionsHeading: 'Decisões de Engenharia',
      takeawayHeading: 'Principal Aprendizado',
      allProjects: 'Todos os projetos',
      discussProject: 'Conversar sobre este projeto',
      nextLabel: 'Próximo',
      prevScreen: 'Captura anterior',
      nextScreen: 'Próxima captura',
    },
    about: {
      eyebrow: 'Sobre',
      introLead:
        'Sou João Cortabitart, Engenheiro Full Stack em Porto Alegre (Engenharia de Software na FIAP). Levo produtos das regras de negócio à produção entre HR Tech corporativo, backends em tempo real, automação e aplicações web com IA.',
      introBody:
        'Assumo entregas da descoberta do problema à produção, medindo cada ganho com benchmarks reais e quality gates automatizados.',
      ctaWork: 'Ver Projetos',
      ctaResume: 'Baixar Currículo',
      experienceHeading: 'Experiência & Formação',
    },
    contact: {
      eyebrow: 'Contato',
      heading: 'Vamos conversar sobre seu próximo projeto ou vaga.',
      lead: 'Disponível para vagas Full Stack / Backend e projetos sob medida de web, automação e IA. Envie um e-mail ou confira meu GitHub e Currículo abaixo.',
      copyEmail: 'Copiar E-mail',
      copied: 'Copiado',
      downloadResume: 'Baixar Currículo (PDF)',
    },
    footer: {
      heading: 'Vamos construir algo sólido.',
      lead: 'Disponível para vagas Full Stack e Backend, ou projetos sob medida de web, automação e IA.',
      copyEmail: 'Copiar E-mail',
      copied: 'Copiado',
      downloadResume: 'Baixar Currículo',
    },
    notFound: {
      heading: 'Página não encontrada.',
      body: 'A página solicitada não existe ou pode ter sido movida.',
      ctaHome: 'Voltar ao início',
    },
  },
  impactMetrics: [
    {
      id: 'gp-test-opt',
      metric: 'Testes 80% mais rápidos',
      label: '30 min → 6 min em suíte de 3.700+ testes; portal de clientes reduzido para ~20s com Docker e WSL2',
    },
    {
      id: 'gp-n1-fix',
      metric: '99% menos queries',
      label: 'Correção de N+1 (7.700+ → <30 consultas SQL), reduzindo resposta de ~10s para 40ms',
    },
    {
      id: 'spray-ufsm',
      metric: '20 min → 3 seg',
      label: 'Automação de contratos na Spray Solutions + backend em tempo real para 100+ dispositivos na UFSM',
    },
  ],
  stackLayers: [
    {
      id: 'frontend',
      code: '01',
      title: 'Frontend & UI/UX',
      shortLabel: 'Frontend & UI/UX',
      summary:
        'Interfaces web e mobile responsivas com foco em UI/UX, tipagem estrita e React, Next.js, TypeScript e Tailwind CSS.',
      technologies: ['React', 'Next.js', 'TypeScript', 'React Native', 'Tailwind CSS'],
      projectSlugs: ['masterme', 'commerce-copilot', 'youcourse', 'clinical-simulator', 'ctgrana'],
    },
    {
      id: 'backend',
      code: '02',
      title: 'Backend, APIs & Workers',
      shortLabel: 'Backend & APIs',
      summary:
        'APIs multi-tenant em Python e Node.js (REST/GraphQL), otimização de SQL, autenticação e filas assíncronas.',
      technologies: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'Python', 'Go', 'REST & GraphQL', 'Filas & Workers'],
      projectSlugs: ['masterme', 'commerce-copilot', 'nersec-controller', 'youcourse', 'clinical-simulator'],
    },
    {
      id: 'data-ai',
      code: '03',
      title: 'Bancos de Dados & IA Validada',
      shortLabel: 'Dados & IA',
      summary:
        'Modelagem relacional em PostgreSQL/MySQL, tool calling validado com Zod, filas persistentes com checkpoints e RAG ancorado na fonte.',
      technologies: ['PostgreSQL', 'MySQL', 'SQLite', 'Prisma', 'Google Gemini', 'Zod', 'Firebase'],
      projectSlugs: ['masterme', 'commerce-copilot', 'clinical-simulator', 'nersec-controller', 'youcourse', 'ctgrana'],
    },
    {
      id: 'cloud',
      code: '04',
      title: 'Cloud, Docker, CI/CD & QA',
      shortLabel: 'Cloud, CI/CD & QA',
      summary:
        'Ambientes Docker reprodutíveis, CI/CD com GitHub Actions, QA automatizado com Vitest/pytest, segurança e failover em nuvem.',
      technologies: [
        'Docker',
        'GitHub Actions',
        'CI/CD',
        'QA & Testes',
        'Vitest & pytest',
        'AWS (S3, CloudFront, EC2)',
        'Cloudflare Workers',
      ],
      projectSlugs: ['masterme', 'commerce-copilot', 'youcourse', 'clinical-simulator', 'nersec-controller'],
    },
  ],
  projects: [
    {
      slug: 'masterme',
      name: 'MasterMe',
      category: 'Ambiente de Estudos com IA Ancorada',
      summary:
        'Plataforma de estudos com avaliações de IA validadas via Zod e ancoradas na fonte, filas recuperáveis em PostgreSQL e controle transacional de créditos.',
      screenshots: [
        {
          src: '/media/screenshots/masterme/01-study-workspace.png',
          title: 'Ambiente Ativo de Estudo',
          caption:
            'Seleção de livro, 28 conceitos extraídos e pergunta personalizada de conceito sobre The Pragmatic Programmer.',
        },
        {
          src: '/media/screenshots/masterme/02-ai-evaluation.png',
          title: 'Avaliação com IA Ancorada na Fonte',
          caption:
            'Diagnóstico estruturado da resposta com status de aprovação, justificativa e próximo passo guiado.',
        },
        {
          src: '/media/screenshots/masterme/03-practice-builder.png',
          title: 'Foco Prático Determinístico',
          caption:
            'Construtor de projetos práticos baseado em lacunas, exibindo os conceitos selecionados antes de consumir créditos de IA.',
        },
        {
          src: '/media/screenshots/masterme/04-task-board.png',
          title: 'Quadro de Tarefas de Estudo',
          caption:
            'Quadro Kanban conectando tarefas planejadas diretamente a conceitos e projetos práticos.',
        },
        {
          src: '/media/screenshots/masterme/05-schedule-calendar.png',
          title: 'Calendário & Planejamento',
          caption: 'Planejamento de datas e duração com pré-visualização ao vivo do cartão da tarefa.',
        },
        {
          src: '/media/screenshots/masterme/06-chapter-history.png',
          title: 'Histórico por Capítulo',
          caption:
            'Respostas e avaliações preservadas e organizadas na ordem original dos capítulos do livro.',
        },
      ],
      tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'IA', 'Docker', 'CI/CD', 'QA & Testes'],
      role: 'Arquiteto Solo & Engenheiro Full Stack',
      status: 'Produto em produção',
      repository: 'https://github.com/J-V-S-C/MasterMe-API',
      secondaryRepository: {
        label: 'Repo Frontend',
        url: 'https://github.com/J-V-S-C/MasterMe-Front',
      },
      liveUrl: 'https://masterme-frontend.joaovictorcortabitart.workers.dev/',
      problem:
        'Ler livros técnicos de forma passiva gera baixa retenção, enquanto pipelines de IA frágeis perdem progresso durante a extração, arriscam cobranças duplicadas de créditos ou fogem do conteúdo original.',
      solution:
        'Construí um ambiente de estudos de ponta a ponta que extrai conceitos ligados à fonte capítulo a capítulo, avalia respostas escritas com Google Gemini e transforma lacunas em tarefas práticas e cronogramas.',
      features: [
        {
          title: 'Extração recuperável de livros',
          description:
            'Processa livros técnicos em um worker isolado na OCI apoiado por fila em PostgreSQL com checkpoints por capítulo e replay de progresso.',
        },
        {
          title: 'Avaliação com IA baseada na fonte',
          description:
            'Avalia respostas dissertativas frente aos conceitos extraídos com diagnóstico estruturado, próximos passos e reserva transacional de créditos.',
        },
        {
          title: 'Foco determinístico & revisões',
          description:
            'Integra revisões agendadas (1–60d), projetos práticos guiados por lacunas, quadro Kanban e calendário em um só lugar.',
        },
      ],
      technical: [
        {
          label: 'Frontend & Edge',
          detail: 'Next.js, React e TypeScript publicados em Cloudflare Workers.',
        },
        {
          label: 'API & Worker Isolado',
          detail:
            'Express sobre Bun na OCI com Docker Compose, Caddy e processo dedicado para extração.',
        },
        {
          label: 'Banco de Dados & Fila',
          detail:
            'Supabase PostgreSQL & Auth (39 modelos Prisma, 38 migrations) com FOR UPDATE SKIP LOCKED, leases, checkpoints por capítulo e replay SSE.',
        },
        {
          label: 'IA Aplicada & Salvaguardas',
          detail:
            'Saídas estruturadas no Google Gemini, isolamento estrito por conta, reservas transacionais de créditos e CI/CD via GitHub Actions.',
        },
      ],
      decisions: [
        'Mantive a fila de jobs no PostgreSQL (FOR UPDATE SKIP LOCKED) para unificar leases e estado de domínio na mesma fronteira transacional.',
        'Persisti eventos de progresso para replay via SSE, garantindo que recarregar a página retome o status em tempo real sem reiniciar a extração.',
        'Projetei a priorização de Today/Practice e revisões agendadas (1–60d) de forma determinística em vez de recomendações opacas.',
      ],
      learning:
        'Tratar fluxos de IA como sistemas backend com estado, com checkpoints, proteção de créditos e schemas explícitos, é o que garante confiabilidade em produção.',
      featuredVisual: true,
    },
    {
      slug: 'commerce-copilot',
      name: 'Commerce Copilot',
      category: 'E-commerce com IA Ancorada',
      summary:
        'Assistente de compras conectado a catálogo PostgreSQL via tool calling validado por Zod, travas estritas contra preços/estoque inventados e quality gates de CI e segurança.',
      screenshots: [],
      blueprint: 'commerce-copilot',
      tags: ['Node.js', 'TypeScript', 'Next.js', 'PostgreSQL', 'Gemini', 'Zod', 'Docker', 'CI/CD', 'QA & Testing'],
      role: 'Engenheiro de Produto & Full Stack',
      status: 'Em evolução ativa',
      repository: 'https://github.com/J-V-S-C/smart-ecommerce-api',
      problem:
        'Chatbots genéricos de e-commerce inventam preços, erram estoque ou não ajudam compradores não técnicos a comparar especificações de hardware com segurança.',
      solution:
        'Construí uma vitrine completa, painel admin e copiloto Gemini guiado por tool calling validado com Zod, garantindo zero preços ou estoque inventados junto de gates automatizados de CI/CD, cobertura e Semgrep.',
      features: [
        {
          title: 'Tool calling controlado por schema',
          description:
            'Traduz a intenção do cliente em schemas Zod que consultam busca, comparação e carrinho reais, sem alterar preços nem aprovar pagamentos por conta própria.',
        },
        {
          title: 'Quality gates de CI e segurança',
          description:
            'Cada alteração passa por Biome estrito, cobertura Vitest unitária e de integração, análise SAST com Semgrep, scan de segredos, Shellcheck e Actionlint.',
        },
        {
          title: 'Vitrine, comparação e admin',
          description:
            'Inclui catálogo com filtros, comparação lado a lado, carrinho agrupado por vendedor, painel de gestão e cobertura de testes Vitest.',
        },
      ],
      technical: [
        {
          label: 'Frontend & Experiência',
          detail: 'Next.js, React, TypeScript e fluxos acessíveis de vitrine, comparação, carrinho e gaveta do AI Copilot.',
        },
        {
          label: 'Backend & IA',
          detail: 'Express, Prisma + PostgreSQL, SDK Google GenAI com schemas Zod, Argon2 e OpenAPI.',
        },
        {
          label: 'Quality & Security Gates',
          detail: 'Scripts automatizados validate:ci e validate:security: Biome CI, cobertura Vitest, Semgrep SAST, check de segredos, pnpm audit, Actionlint e Shellcheck.',
        },
      ],
      decisions: [
        'Proibi o LLM de gerar preços ou disponibilidade em texto livre: toda recomendação precisa vir de saídas verificadas das tools do backend.',
        'Conectei hooks de pre-commit e gates de segurança (Semgrep, scan de segredos, cobertura) direto no repositório para que a qualidade seja verificada automaticamente.',
        'Documentei atores, restrições e metas não funcionais no scope.md antes de codar para manter entregas humanas e assistidas por IA alinhadas.',
      ],
      learning:
        'Unir enquadramento claro de produto com quality gates automatizados de teste e segurança transforma IA de demo frágil em software confiável.',
      featuredVisual: true,
    },
    {
      slug: 'youcourse',
      name: 'YouCourse',
      category: 'Plataforma de Cursos',
      summary:
        'Plataforma completa de cursos online com publicação para instrutores, gestão de módulos e streaming protegido na AWS.',
      screenshots: [
        {
          src: '/media/screenshots/youcourse/01-course-catalog.jpg',
          title: 'Catálogo de Cursos & Vitrine',
          caption:
            'Página inicial e catálogo de cursos publicados com preços e acesso à matrícula.',
        },
        {
          src: '/media/screenshots/youcourse/02-video-player.jpg',
          title: 'Player com URLs Assinadas AWS',
          caption:
            'Interface de aulas em vídeo com navegação por módulos apoiada em CloudFront Signed URLs.',
        },
        {
          src: '/media/screenshots/youcourse/03-course-publishing.jpg',
          title: 'Publicação de Cursos',
          caption: 'Configuração de metadados do curso, visibilidade no catálogo e precificação.',
        },
        {
          src: '/media/screenshots/youcourse/04-module-management.jpg',
          title: 'Gestão de Módulos',
          caption: 'Criação e ordenação de módulos para estruturar a grade curricular.',
        },
      ],
      tags: ['Node.js', 'NestJS', 'Next.js', 'AWS', 'React', 'PostgreSQL', 'Docker'],
      role: 'Engenheiro Full Stack',
      status: 'Projeto de portfólio',
      repository: 'https://github.com/J-V-S-C/youcourse-api',
      secondaryRepository: {
        label: 'Repo Frontend',
        url: 'https://github.com/J-V-S-C/youcourse-frontend',
      },
      problem:
        'Plataformas de cursos precisam de fluxos claros para alunos e instrutores garantindo que vídeos pagos não sejam acessados ou redistribuídos sem autorização.',
      solution:
        'Desenvolvi uma plataforma modular em NestJS + Next.js com catálogo, painel de publicação, autenticação assimétrica JWT RSA e entrega privada de vídeos via AWS S3 + CloudFront Signed URLs.',
      features: [
        {
          title: 'Catálogo e publicação de cursos',
          description:
            'Cobre descoberta de cursos, matrículas, publicação de metadados e organização de módulos curriculares.',
        },
        {
          title: 'Entrega protegida de vídeo na AWS',
          description:
            'Armazena aulas privadamente no AWS S3 e libera reprodução apenas via URLs assinadas e temporárias no CloudFront.',
        },
        {
          title: 'Arquitetura Limpa e segurança',
          description:
            'Estrutura regras de domínio com DDD e Clean Architecture em NestJS, JWT RSA com refresh tokens e testes automatizados.',
        },
      ],
      technical: [
        {
          label: 'Frontend',
          detail: 'Next.js, React, TypeScript e Tailwind CSS.',
        },
        {
          label: 'Backend & Domínio',
          detail:
            'API NestJS, PostgreSQL e Prisma ORM estruturados com Domain-Driven Design e Clean Architecture.',
        },
        {
          label: 'Segurança & Mídia',
          detail:
            'Autenticação JWT RSA assimétrica com refresh tokens; armazenamento privado no AWS S3 servido via CloudFront Signed URLs.',
        },
        {
          label: 'Entrega & Qualidade',
          detail: 'AWS EC2, Docker, GitHub Actions CI/CD e testes automatizados Unitários + E2E.',
        },
      ],
      decisions: [
        'Separei entidades e casos de uso dos controllers NestJS e adaptadores Prisma para manter testes unitários rápidos e independentes.',
        'Adotei CloudFront Signed URLs em vez de links públicos no S3 para garantir autorização com tempo limitado na borda.',
        'Containerizei dependências com Docker e validei entregas com suítes Unit e E2E no GitHub Actions.',
      ],
      learning:
        'Fronteiras explícitas de módulos no NestJS simplificaram a integração de URLs assinadas da AWS e a cobertura de testes E2E.',
      featuredVisual: true,
    },
    {
      slug: 'clinical-simulator',
      name: 'Clinical Simulator',
      category: 'Educação Médica',
      summary:
        'Simulador interativo de pacientes virtuais desenvolvido no desafio FIAP / Hospital Moinhos de Vento com avaliações assistidas por IA.',
      screenshots: [
        {
          src: '/media/screenshots/clinical-simulator/01-live-clinical-scenario.png',
          title: 'Cenário Clínico Interativo',
          caption:
            'Sala de atendimento simulada com sinais vitais, monitor de gravidade dos sintomas e diálogo clínico interativo.',
        },
      ],
      tags: ['Next.js', 'React', 'Python', 'IA', 'Docker'],
      role: 'Desenvolvedor de Aplicação & API (Projeto Acadêmico em Equipe)',
      status: 'Desafio FIAP / Hospital Moinhos de Vento',
      repository: 'https://github.com/J-V-S-C/simulador-critico-backend',
      secondaryRepository: {
        label: 'Repo Frontend',
        url: 'https://github.com/J-V-S-C/Simulador-clinico-front',
      },
      problem:
        'Estudantes de medicina precisam praticar decisões clínicas em cenários realistas onde o diálogo com IA permaneça guiado por regras clínicas estruturadas, e não por chat livre.',
      solution:
        'Colaborei no desenvolvimento de um simulador em Next.js, Python e Google Gemini no qual o backend controla a progressão clínica enquanto a IA apoia o diálogo do paciente virtual e as avaliações.',
      features: [
        {
          title: 'Cenários clínicos simulados',
          description:
            'Apresenta atendimentos com pacientes virtuais, contexto clínico em tela, diálogo interativo e pontos de decisão.',
        },
        {
          title: 'Progressão controlada no backend',
          description:
            'API em Python governa os estágios clínicos para que o fluxo do caso permaneça previsível e alinhado aos objetivos pedagógicos.',
        },
        {
          title: 'Avaliações assistidas por IA',
          description:
            'Integra o Google Gemini para enriquecer o diálogo do paciente e apoiar a avaliação estruturada do raciocínio clínico.',
        },
      ],
      technical: [
        {
          label: 'Frontend',
          detail: 'Interface em Next.js e TypeScript para sessões interativas com pacientes virtuais.',
        },
        {
          label: 'Backend & IA',
          detail:
            'API REST em Python gerenciando a progressão clínica no servidor e a orquestração com Google Gemini.',
        },
        {
          label: 'Contexto do Projeto',
          detail:
            'Projeto acadêmico em equipe desenvolvido para o desafio FIAP / Hospital Moinhos de Vento.',
        },
      ],
      decisions: [
        'Mantivemos o controle de progressão clínica estritamente no backend Python para que respostas do modelo não quebrem regras do caso.',
        'Separamos os repositórios de frontend e backend para agilizar o trabalho paralelo da equipe durante o desafio.',
        'Delimitamos os prompts do Gemini ao contexto clínico e aos critérios de avaliação definidos.',
      ],
      learning:
        'Em domínios sensíveis como educação médica, manter a autoridade de fluxo no backend é indispensável ao integrar IA generativa.',
      featuredVisual: true,
    },
    {
      slug: 'nersec-controller',
      name: 'Backend de Controle de Acesso (UFSM)',
      category: 'Serviço Backend em Tempo Real',
      summary:
        'Backend não bloqueante processando eventos de acesso em tempo real para mais de 100 dispositivos com filas, workers, MySQL e Docker.',
      screenshots: [],
      blueprint: 'nersec',
      tags: ['Filas & Workers', 'MySQL', 'Docker', 'C++', 'CI/CD'],
      role: 'Desenvolvedor Backend (UFSM NERSEC)',
      status: 'Sistema em produção universitária (Out–Dez 2025)',
      problem:
        'Coordenar controle de acesso RFID em mais de 100 portas universitárias exige transporte criptografado e processamento não bloqueante para que consultas ao banco nunca travem o tráfego MQTT.',
      solution:
        'Arquitetei um controlador multithread Produtor-Consumidor em C++ separando a ingestão MQTT + mTLS de prepared statements seguros por thread no MySQL, com OpenSSL SHA-256, atualizações OTA e ambiente Docker padronizado.',
      features: [
        {
          title: 'Concorrência Produtor-Consumidor',
          description:
            'Desacopla a recepção criptografada MQTT 5 das threads trabalhadoras que validam acessos em 100+ microcontroladores ESP.',
        },
        {
          title: 'Transporte seguro & SQL isolado',
          description:
            'Combina TLS mútuo (mTLS), hashing OpenSSL SHA-256 e prepared statements thread_local na MySQL C API.',
        },
        {
          title: 'OTA & onboarding Docker em 10s',
          description:
            'Suporta distribuição remota OTA de firmware e padronizou o ambiente Docker do laboratório, reduzindo o setup de ~30 min para ~10 seg (boot <2s).',
        },
      ],
      technical: [
        {
          label: 'Servidor Principal',
          detail: 'Arquitetura multithread Produtor-Consumidor em C++ suportando 100+ microcontroladores ESP.',
        },
        {
          label: 'Segurança & Transporte',
          detail: 'MQTT 5 sobre mTLS com primitivas criptográficas OpenSSL SHA-256.',
        },
        {
          label: 'Persistência & Operação',
          detail:
            'Prepared statements thread_local na MySQL C API, distribuição OTA de firmware e Docker (boot <2s).',
        },
      ],
      decisions: [
        'Isolei a ingestão MQTT 5 da execução SQL por meio de uma fila limitada Produtor-Consumidor para manter picos de acesso sem bloqueio.',
        'Atribuí a cada worker sua própria conexão thread_local na MySQL C API com prepared statements para evitar contenção de conexão.',
        'Containerizei toda a pilha de pesquisa com Docker, reduzindo o onboarding de novos integrantes de ~30 minutos para ~10 segundos.',
      ],
      learning:
        'Fronteiras claras de concorrência em C++, aliadas a um ambiente Docker reprodutível, elevam tanto a estabilidade quanto a produtividade da equipe.',
      featuredVisual: false,
      systemStrip: true,
    },
    {
      slug: 'ctgrana',
      name: 'CtGrana',
      category: 'App Mobile de Finanças Pessoais',
      summary:
        'Aplicativo offline-first em React Native, TypeScript e SQLite, feito para controle financeiro preciso mesmo sem internet.',
      screenshots: [],
      blueprint: 'ctgrana',
      tags: ['React Native', 'TypeScript', 'SQLite', 'Zod'],
      role: 'Engenheiro Mobile & Arquitetura de Dados',
      status: 'Aplicativo mobile offline-first',
      problem:
        'Apps de finanças pessoais frequentemente falham sem internet ou acumulam erros de arredondamento ao armazenar valores monetários em ponto flutuante.',
      solution:
        'Desenvolvi um app offline-first em React Native / Expo usando SQLite local em modo WAL, contabilidade em centavos inteiros, validação de schemas com Zod e internacionalização pt-BR / inglês.',
      features: [
        {
          title: 'SQLite offline-first (WAL)',
          description:
            'Persiste lançamentos localmente no dispositivo com Write-Ahead Logging para operar com confiabilidade sem depender de conexão.',
        },
        {
          title: 'Centavos inteiros & Zod',
          description:
            'Elimina desvios de arredondamento de ponto flutuante usando inteiros em centavos e valida cada entrada com schemas Zod.',
        },
        {
          title: 'Suporte bilíngue pt-BR / en',
          description:
            'Camada limpa de internacionalização compatível com português e inglês.',
        },
      ],
      technical: [
        {
          label: 'Stack Mobile',
          detail: 'React Native / Expo com TypeScript estrito.',
        },
        {
          label: 'Persistência & Validação',
          detail: 'SQLite local (modo WAL), representação monetária em centavos inteiros e validação em runtime com Zod.',
        },
        {
          label: 'Localização',
          detail: 'Internacionalização completa para pt-BR e inglês.',
        },
      ],
      decisions: [
        'Representei todos os valores financeiros como centavos inteiros em vez de floats IEEE-754 para assegurar cálculos exatos de saldo.',
        'Ativei o modo WAL no SQLite para maior durabilidade de leitura e escrita local em dispositivos móveis.',
        'Validei todas as entradas financeiras na fronteira com Zod antes de gravar em disco.',
      ],
      learning:
        'Tipos de dados corretos na fundação, como centavos inteiros, WAL e validação estrita, eliminam classes inteiras de bugs financeiros.',
      featuredVisual: false,
      systemStrip: true,
    },
  ],
  experienceLedger: [
    {
      period: 'Dez 2026–Atual',
      organization: 'GP Gestão RH',
      role: 'Estagiário Full Stack (Foco em IA)',
      summary: 'Entrega autônoma ponta a ponta de portal B2B multiempresa e ganhos medidos com foco em IA.',
      highlights: [
        'Autonomia ponta a ponta no portal B2B e regras de negócio para 3 grupos (200+ unidades, B3)',
        'Testes 80% mais rápidos (30 min → 6 min; portal ~9 min → 20s) com fluxo assistido por IA e Docker/WSL2',
        'Eliminei N+1 (99% menos queries, ~10s → 40ms) + deploy seguro contra migrations pendentes',
        'Projetei arquitetura de failover em nuvem (~US$ 4/mês) e conduzi avaliação de modelos de IA e pesquisa de GEO',
      ],
    },
    {
      period: 'Out–Dez 2025',
      organization: 'UFSM (NERSEC)',
      role: 'Desenvolvedor Backend',
      summary: 'Backend multi-thread não bloqueante para 100+ dispositivos, Docker e CI no GitHub Actions.',
      highlights: [
        'Desenvolvi backend multi-thread com filas FIFO assíncronas para 100+ dispositivos via MQTT/TLS',
        'Eliminei bloqueios de thread e race conditions com persistência MySQL em prepared statements',
        'Padronizei Docker multi-stage (30 min → 10 seg) e criei pipelines de CI com testes no GitHub Actions',
      ],
    },
    {
      period: 'Jan–Mar 2025',
      organization: 'Spray Solutions',
      role: 'Estagiário Full Stack',
      summary: 'Iteração ágil de produto, foco nas dores do usuário e automação orientada a resultados.',
      highlights: [
        'Transformei regras de negócio manuais em automação Python/Firebase: contratos de 20 min → 3 seg',
        'Automatizei importação em lote de catálogos Excel para o Firebase (<3 seg de latência)',
        'Iteração contínua de produto em sprints ágeis (Scrum), resolvendo gargalos reais de UI web e mobile',
      ],
    },
    {
      period: '2026–2029',
      organization: 'FIAP',
      role: 'Bacharelado em Engenharia de Software',
      summary: 'Arquitetura de software, agilidade, regras de negócio e projetos com IA aplicada.',
      highlights: [
        'Foco em arquitetura de software, métodos ágeis e engenharia de requisitos de negócio',
        'Construí o Simulador Clínico com IA no desafio industrial com o Hospital Moinhos de Vento',
        'Aplicação prática de product discovery, modelagem de domínio e quality gates em equipe',
      ],
    },
    {
      period: '2023–2025',
      organization: 'CTISM / UFSM',
      role: 'Técnico Integrado em Informática',
      summary: 'Desenvolvimento web full stack, redes/protocolos e bancos de dados relacionais.',
      highlights: [
        'Base sólida em desenvolvimento web full stack, redes/protocolos e bancos relacionais',
        'Entrega ponta a ponta de aplicações web e sistemas de dados do requisito ao deploy',
      ],
    },
  ],
  certifications: [
    {
      label: 'Challenge FIAP / Hospital Moinhos de Vento',
      href: '/projects/clinical-simulator',
    },
    { label: 'PostgreSQL: comandos DML e DDL' },
    { label: 'Java & Orientação a Objetos' },
    { label: 'Redes e Protocolos Web' },
    { label: 'Scrum: agilidade em projetos' },
    { label: 'Oracle Cloud Infrastructure (OCI)' },
  ],
};

export function getPortfolioContent(locale: Locale): PortfolioContent {
  return locale === 'pt' ? contentPt : contentEn;
}

export function getOrderedProjects(items: Project[]) {
  const visual = items.filter((project) => project.featuredVisual);
  const strip = items.filter((project) => project.systemStrip);
  const rest = items.filter((project) => !project.featuredVisual && !project.systemStrip);
  return [...visual, ...strip, ...rest];
}

const TECH_ALIASES: Record<string, string[]> = {
  'applied ai': ['ai', 'ia', 'ia aplicada', 'gemini', 'google gemini'],
  'ia aplicada': ['ai', 'ia', 'applied ai', 'gemini', 'google gemini'],
  ai: ['applied ai', 'ia aplicada', 'ia'],
  ia: ['applied ai', 'ia aplicada', 'ai'],
  gemini: ['google gemini'],
  'google gemini': ['gemini'],
  graphql: ['rest & graphql'],
  'rest & graphql': ['graphql'],
  'github actions': ['ci/cd'],
  'ci/cd': ['github actions'],
  'qa & testing': ['qa & testes', 'vitest & pytest'],
  'qa & testes': ['qa & testing', 'vitest & pytest'],
  'vitest & pytest': ['qa & testing', 'qa & testes'],
  aws: ['aws (s3, cloudfront, ec2)'],
  'aws (s3, cloudfront, ec2)': ['aws'],
};

function normalizeTech(value: string) {
  return value.toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Projects whose published tags include the given technology.
 * Shared by every interactive TechTag so the mapping stays in one place.
 */
export function projectsUsingTech(items: Project[], tech: string): Project[] {
  const target = normalizeTech(tech);
  const aliases = new Set([target, ...(TECH_ALIASES[target] ?? []).map(normalizeTech)]);
  return items.filter((project) =>
    project.tags.some((tag) => aliases.has(normalizeTech(tag))),
  );
}

// Default EN exports for static metadata, sitemap, static params, and tests
export const profile = contentEn.profile;
export const projects = contentEn.projects;
export const impactMetrics = contentEn.impactMetrics;
export const experienceLedger = contentEn.experienceLedger;
export const stackLayers = contentEn.stackLayers;
export const featuredVisualProjects = projects.filter((project) => project.featuredVisual);
export const backendMobileProjects = projects.filter((project) => project.systemStrip);
export const orderedProjects = getOrderedProjects(projects);
