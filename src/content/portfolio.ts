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

export type BlueprintKind = 'nersec' | 'ctgrana';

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
};

const contentEn: PortfolioContent = {
  locale: 'en',
  profile: {
    ...contactLinks,
    role: 'Full Stack & Backend Software Engineer',
    location: 'Porto Alegre, Brazil',
    languages: 'Portuguese (Native) · English (Advanced)',
    resumeUrl: resumeFiles.en,
    headline: 'I build reliable web applications, backend systems, and AI products.',
    lead: 'Full-stack software engineer working with Node.js, TypeScript, React, Next.js, and PostgreSQL—focused on clean architecture, automation, and practical AI integration.',
    coreStack: [
      'Node.js',
      'TypeScript',
      'React',
      'Next.js',
      'PostgreSQL',
      'Python',
      'Docker',
      'AWS',
      'Applied AI',
    ],
    thesis: 'Software quality is determined before the first line of code.',
  },
  ui: {
    skipToContent: 'Skip to content',
    nav: {
      work: 'Work',
      about: 'About',
      resume: 'Résumé',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      ctaWork: 'Selected Work',
      ctaResume: 'Download Résumé',
      portraitAlt: 'Portrait of João Cortabitart',
    },
    impact: {
      ariaLabel: 'Verified engineering outcomes',
    },
    work: {
      heading: 'Selected Work',
      subtitle: 'Real product interfaces and systems built from architecture to deployment.',
      allProjects: 'All projects',
      screensLabel: 'screens',
      viewCaseStudy: 'View case study',
      backendMobileHeading: 'Backend & Mobile Systems',
      viewArchitecture: 'View architecture',
      archiveEyebrow: 'Selected Work & Archive',
      archiveHeading: 'All Projects',
      archiveLead:
        'Web applications, backend architectures, distributed C++17 services, and offline-first mobile software—documented with screenshots or system diagrams.',
    },
    stackExplorer: {
      eyebrow: 'Architecture & Core Stack',
      heading: 'How the stack fits together',
      subtitle:
        'Select any architectural layer to inspect core technologies and jump directly to verified projects built with them.',
      hint3d: 'Click a layer or drag to orbit',
      hintStatic: 'Click any layer to inspect stack & projects',
      coreTechLabel: 'Core technologies',
      appliedInLabel: 'Applied in',
      selectLayerAria: 'Select architecture layer',
    },
    experience: {
      heading: 'Experience & Education',
      philosophy:
        'Software quality is determined before the first line of code. I focus on explicit domain boundaries, maintainable backend systems, and practical AI integration with human code review.',
    },
    caseStudy: {
      breadcrumbWork: 'Work',
      liveProduct: 'Live Product',
      viewGithub: 'View GitHub',
      role: 'Role',
      status: 'Status',
      stack: 'Stack',
      blueprintCaptionPrefix: 'System architecture diagram for',
      problemHeading: 'The Problem',
      solutionHeading: 'The Solution',
      capabilitiesHeading: 'Key Capabilities',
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
        "I'm João Cortabitart, a Full Stack & Backend Software Engineer based in Porto Alegre, Brazil. I design and build web applications, resilient backend architectures, automation pipelines, and AI-powered products.",
      introBody:
        'My recent work spans a multithreaded C++17 physical access controller for 100+ university ESP microcontrollers at UFSM — NERSEC, Python and Firebase contract automation at Spray Solutions (cutting generation from ~20 min to ~3 sec), and MasterMe—an AI technical study workspace backed by a recoverable PostgreSQL worker queue and Google Gemini evaluations.',
      ctaWork: 'Explore Work',
      ctaResume: 'Download Résumé',
      experienceHeading: 'Experience & Education',
    },
    contact: {
      eyebrow: 'Contact',
      heading: "Let's talk about your next software build.",
      lead: "I'm open to full-stack, backend, and applied AI roles or focused technical builds. Reach out directly by email or review my code and résumé below.",
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadResume: 'Download Résumé (PDF)',
    },
    footer: {
      heading: "Let's build something dependable.",
      lead: 'Open to full-stack, backend, and applied AI roles or focused technical builds.',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadResume: 'Download Résumé',
    },
    notFound: {
      heading: 'This page could not be found.',
      body: 'The page you requested does not exist or may have moved.',
      ctaHome: 'Back to home',
    },
  },
  impactMetrics: [
    {
      id: 'spray-automation',
      metric: '20 min → 3 sec',
      label: 'Automated contract generation in Python & Firebase (Spray Solutions)',
    },
    {
      id: 'ufsm-docker',
      metric: '30 min → 10 sec',
      label: 'Standardized Docker setup for a C++17 university lab (UFSM)',
    },
    {
      id: 'nersec-doors',
      metric: '100+ doors',
      label: 'Concurrent C++17 & MQTT physical access controller (NERSEC / UFSM)',
    },
  ],
  stackLayers: [
    {
      id: 'frontend',
      code: '01',
      title: 'Frontend & Product Interfaces',
      shortLabel: 'Frontend',
      summary:
        'Fast, accessible web and mobile interfaces structured for clarity, type safety, and predictable state management.',
      technologies: ['React', 'Next.js', 'TypeScript', 'React Native', 'Tailwind CSS', 'Apollo Client'],
      projectSlugs: ['masterme', 'youcourse', 'clinical-simulator', 'mindbox', 'ctgrana'],
    },
    {
      id: 'backend',
      code: '02',
      title: 'Backend, APIs & Concurrency',
      shortLabel: 'Backend & APIs',
      summary:
        'Domain-driven REST and GraphQL APIs, multithreaded systems, authentication boundaries, and reliable background workers.',
      technologies: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'Python', 'Go', 'C++17', 'REST & GraphQL'],
      projectSlugs: ['masterme', 'nersec-controller', 'youcourse', 'clinical-simulator', 'mindbox'],
    },
    {
      id: 'data-ai',
      code: '03',
      title: 'Data Modeling & Applied AI',
      shortLabel: 'Data & Applied AI',
      summary:
        'Relational schema design, transactional job queues, offline-first SQLite accounting, and schema-verified Gemini workflows.',
      technologies: ['PostgreSQL', 'MySQL', 'SQLite (WAL)', 'Prisma', 'Google Gemini', 'Zod', 'Firebase'],
      projectSlugs: ['masterme', 'clinical-simulator', 'nersec-controller', 'youcourse', 'ctgrana'],
    },
    {
      id: 'cloud',
      code: '04',
      title: 'Cloud, Containers & Delivery',
      shortLabel: 'Cloud & DevOps',
      summary:
        'Reproducible Docker setups, protected cloud media pipelines, edge deployments, and automated CI/CD verification.',
      technologies: ['Docker', 'AWS (S3, CloudFront, EC2)', 'Cloudflare Workers', 'OCI', 'GitHub Actions', 'Caddy'],
      projectSlugs: ['masterme', 'youcourse', 'nersec-controller', 'mindbox'],
    },
  ],
  projects: [
    {
      slug: 'masterme',
      name: 'MasterMe',
      category: 'AI Learning Workspace',
      summary:
        'Turns dense technical books into structured study plans, source-grounded AI evaluations, and practice projects.',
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
      tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'AI'],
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
        'Treating AI workflows as stateful backend systems—with checkpoints, credit boundaries, and explicit schemas—is what makes them reliable in production.',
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
      tags: ['Node.js', 'NestJS', 'Next.js', 'AWS', 'React', 'PostgreSQL'],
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
      tags: ['Next.js', 'React', 'Python', 'AI'],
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
      slug: 'mindbox',
      name: 'MindBox',
      category: 'Study Planner',
      summary:
        'Organizes multi-subject learning roadmaps, categories, deadlines, and recurring study tasks on a Go and GraphQL backend.',
      screenshots: [
        {
          src: '/media/screenshots/mindbox/01-roadmaps-overview.jpg',
          title: 'Roadmaps Overview',
          caption: 'Searchable dashboard listing active learning roadmaps.',
        },
        {
          src: '/media/screenshots/mindbox/02-recurring-tasks.jpg',
          title: 'Recurring Task Tracker',
          caption:
            'Category progress bar with All, Pending, Daily, and Expired task filters.',
        },
        {
          src: '/media/screenshots/mindbox/03-roadmap-categories.jpg',
          title: 'Roadmap Categories & Deadlines',
          caption:
            'Structured study categories with progress tracking and deadline countdowns.',
        },
      ],
      tags: ['Next.js', 'TypeScript', 'Go', 'GraphQL', 'React'],
      role: 'Full Stack Engineer',
      status: 'Portfolio project',
      repository: 'https://github.com/J-V-S-C/mindbox-frontend',
      problem:
        'Independent study across multiple subjects breaks down quickly when long-term learning roadmaps and recurring daily tasks live in separate checklists.',
      solution:
        'Built a unified study planner pairing a typed Go and GraphQL API with a Next.js and Apollo Client interface to track roadmaps, categories, deadlines, and recurring tasks.',
      features: [
        {
          title: 'Searchable learning roadmaps',
          description:
            'Groups multi-step study goals into clear plans with quick overview and navigation.',
        },
        {
          title: 'Categories & deadline tracking',
          description:
            'Organizes subjects into structured categories with progress bars and deadline countdowns.',
        },
        {
          title: 'Recurring task filters',
          description:
            'Keeps daily, pending, and expired study activities visible alongside long-term milestones.',
        },
      ],
      technical: [
        {
          label: 'Frontend',
          detail: 'Next.js, React, TypeScript, Tailwind CSS, and Apollo Client.',
        },
        {
          label: 'Backend & Persistence',
          detail: 'Go server exposing a typed GraphQL API backed by PostgreSQL.',
        },
        {
          label: 'Workflow',
          detail: 'Docker containerization and GitHub Actions CI workflow.',
        },
      ],
      decisions: [
        'Paired Go with GraphQL to enforce strict schema contracts between backend resolvers and frontend queries.',
        'Used Apollo Client in Next.js for consistent client-side caching across roadmaps and recurring task filters.',
        'Modeled roadmaps, categories, and task recurrence relationally in PostgreSQL for predictable progress aggregation.',
      ],
      learning:
        'Combining a typed Go GraphQL server with Apollo Client made evolving relational study views clean and predictable.',
      featuredVisual: true,
    },
    {
      slug: 'nersec-controller',
      name: 'NERSEC Access Controller',
      category: 'Distributed IoT Backend',
      summary:
        'Multithreaded C++17 server managing encrypted RFID access across 100+ university ESP microcontrollers at UFSM.',
      screenshots: [],
      blueprint: 'nersec',
      tags: ['C++', 'MySQL', 'Docker', 'IoT / MQTT'],
      role: 'Backend Research Assistant (UFSM — NERSEC)',
      status: 'University research system (Oct–Dec 2025)',
      problem:
        'Coordinating physical RFID access across 100+ university doors requires encrypted transport and non-blocking event handling so database latency never stalls live MQTT traffic.',
      solution:
        'Architected a multithreaded C++17 Producer-Consumer controller separating MQTT 5 + mTLS ingestion from thread_local MySQL prepared statements, with OpenSSL SHA-256, OTA firmware updates, and Dockerized lab onboarding.',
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
          detail: 'C++17 multithreaded Producer-Consumer architecture supporting 100+ ESP microcontrollers.',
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
        'Clear concurrency boundaries in C++17—paired with reproducible Docker onboarding—raise both system stability and team productivity.',
      featuredVisual: false,
      systemStrip: true,
    },
    {
      slug: 'ctgrana',
      name: 'CtGrana',
      category: 'Offline-First Mobile App',
      summary:
        'Personal finance mobile app built with React Native, local SQLite (WAL), Zod validation, and integer-cent accounting.',
      screenshots: [],
      blueprint: 'ctgrana',
      tags: ['React Native', 'TypeScript', 'Mobile', 'SQLite'],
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
        'Correct data primitives—integer cents, WAL durability, and strict input schemas—eliminate entire categories of finance bugs early.',
      featuredVisual: false,
      systemStrip: true,
    },
    {
      slug: 'shopping-system',
      name: 'Shopping System',
      category: 'Ecommerce Web App',
      summary:
        'Storefront and inventory management web app with product catalog, shopping cart, order approval workflow, and category admin.',
      screenshots: [
        {
          src: '/media/screenshots/shopping-system/01-product-catalog.png',
          title: 'Product Catalog',
          caption:
            'Available catalog items with pricing, stock availability, and add-to-cart controls.',
        },
        {
          src: '/media/screenshots/shopping-system/02-shopping-cart.png',
          title: 'Shopping Cart',
          caption: 'Line-item quantity controls, live subtotal calculation, and order checkout.',
        },
        {
          src: '/media/screenshots/shopping-system/03-order-approvals.png',
          title: 'Order Status Workflow',
          caption: 'Administrative tracking across pending, approved, and rejected orders.',
        },
        {
          src: '/media/screenshots/shopping-system/04-category-management.png',
          title: 'Category Administration',
          caption: 'Category creation and management for organizing store inventory.',
        },
      ],
      tags: ['JavaScript', 'Node.js', 'MySQL', 'HTML / CSS'],
      role: 'Full Stack Web Developer',
      status: 'Foundational project',
      repository: 'https://github.com/J-V-S-C/ShoppingSystem',
      problem:
        'Small retail storefronts need a straightforward browsing and cart flow for customers alongside clear order approval and category tools for store administrators.',
      solution:
        'Built a responsive storefront and admin web application covering catalog browsing, cart totals, order approval status tracking, and category management backed by MySQL.',
      features: [
        {
          title: 'Catalog & shopping cart',
          description:
            'Displays stock availability, pricing, line-item quantity updates, and live subtotal checkout.',
        },
        {
          title: 'Order approval workflow',
          description:
            'Lets administrators review and track pending, approved, and rejected orders cleanly.',
        },
        {
          title: 'Category management',
          description:
            'Provides creation and maintenance controls to keep store inventory organized.',
        },
      ],
      technical: [
        {
          label: 'Interface',
          detail: 'JavaScript, semantic HTML, and responsive CSS.',
        },
        {
          label: 'Data',
          detail: 'MySQL relational database for products, categories, and order states.',
        },
      ],
      decisions: [
        'Implemented core storefront and admin interactions directly in vanilla JavaScript, HTML, and CSS to strengthen fundamentals.',
        'Separated customer cart flows from administrative order approval and category screens.',
      ],
      learning:
        'Strengthened foundational web layout, relational data modeling, and end-to-end CRUD workflow design.',
      featuredVisual: false,
    },
  ],
  experienceLedger: [
    {
      period: 'Oct–Dec 2025',
      organization: 'UFSM — NERSEC',
      role: 'Backend Research Assistant',
      summary:
        'Architected a multithreaded C++17 MQTT 5 / mTLS access controller for 100+ university ESP microcontrollers and Dockerized lab onboarding from ~30 min to ~10 sec.',
    },
    {
      period: 'Jan–Mar 2025',
      organization: 'Spray Solutions',
      role: 'Full Stack Intern',
      summary:
        'Built Python and Firebase contract automation cutting generation from ~20 min to ~3 sec per contract, plus Excel-to-Firebase bulk catalog ingestion and Flutter maintenance.',
    },
    {
      period: '2026–2029',
      organization: 'FIAP',
      role: 'B.S. in Software Engineering',
      summary:
        'Undergraduate program centered on software architecture, requirements engineering, and applied industry projects such as the Hospital Moinhos de Vento Clinical Simulator.',
    },
    {
      period: '2025',
      organization: 'CTISM / UFSM',
      role: 'Technical Diploma in Web Development',
      summary:
        'Technical foundation in web engineering, relational databases, and full-stack software delivery.',
    },
  ],
};

const contentPt: PortfolioContent = {
  locale: 'pt',
  profile: {
    ...contactLinks,
    role: 'Engenheiro de Software Full Stack & Backend',
    location: 'Porto Alegre, Brasil',
    languages: 'Português (Nativo) · Inglês (Avançado)',
    resumeUrl: resumeFiles.pt,
    headline: 'Construo aplicações web confiáveis, sistemas backend e produtos com IA.',
    lead: 'Engenheiro full stack focado em Node.js, TypeScript, React, Next.js e PostgreSQL—unindo arquitetura limpa, automação e integração prática de IA.',
    coreStack: [
      'Node.js',
      'TypeScript',
      'React',
      'Next.js',
      'PostgreSQL',
      'Python',
      'Docker',
      'AWS',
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
      ariaLabel: 'Resultados verificados de engenharia',
    },
    work: {
      heading: 'Projetos em Destaque',
      subtitle: 'Interfaces e sistemas reais construídos da arquitetura ao deploy.',
      allProjects: 'Todos os projetos',
      screensLabel: 'telas',
      viewCaseStudy: 'Ver estudo de caso',
      backendMobileHeading: 'Sistemas Backend & Mobile',
      viewArchitecture: 'Ver arquitetura',
      archiveEyebrow: 'Projetos & Arquivo',
      archiveHeading: 'Todos os Projetos',
      archiveLead:
        'Aplicações web, arquiteturas backend, serviços distribuídos em C++17 e aplicativos mobile offline-first—documentados com capturas reais ou diagramas de arquitetura.',
    },
    stackExplorer: {
      eyebrow: 'Arquitetura & Stack Principal',
      heading: 'Como a stack se conecta na prática',
      subtitle:
        'Selecione qualquer camada arquitetural para inspecionar as tecnologias principais e acessar diretamente os projetos verificados.',
      hint3d: 'Clique em uma camada ou arraste para girar',
      hintStatic: 'Clique em qualquer camada para explorar stack e projetos',
      coreTechLabel: 'Tecnologias principais',
      appliedInLabel: 'Aplicado em',
      selectLayerAria: 'Selecionar camada de arquitetura',
    },
    experience: {
      heading: 'Experiência & Formação',
      philosophy:
        'A qualidade do software é decidida antes da primeira linha de código. Foco em fronteiras claras de domínio, sistemas backend sustentáveis e integração prática de IA com revisão humana de código.',
    },
    caseStudy: {
      breadcrumbWork: 'Projetos',
      liveProduct: 'Produto no Ar',
      viewGithub: 'Ver GitHub',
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
        'Sou João Cortabitart, Engenheiro de Software Full Stack & Backend baseado em Porto Alegre, Brasil. Projeto e desenvolvo aplicações web, arquiteturas backend resilientes, automações e produtos com IA.',
      introBody:
        'Meu trabalho recente inclui um controlador físico de acesso multithread em C++17 para mais de 100 microcontroladores ESP na UFSM — NERSEC, automação de contratos em Python e Firebase na Spray Solutions (reduzindo a geração de ~20 min para ~3 seg) e o MasterMe—um ambiente de estudos técnicos com IA apoiado por fila recuperável em PostgreSQL e avaliações com Google Gemini.',
      ctaWork: 'Ver Projetos',
      ctaResume: 'Baixar Currículo',
      experienceHeading: 'Experiência & Formação',
    },
    contact: {
      eyebrow: 'Contato',
      heading: 'Vamos conversar sobre seu próximo projeto.',
      lead: 'Aberto a oportunidades full stack, backend e IA aplicada, ou projetos técnicos sob medida. Envie um e-mail diretamente ou confira meu código e currículo abaixo.',
      copyEmail: 'Copiar E-mail',
      copied: 'Copiado',
      downloadResume: 'Baixar Currículo (PDF)',
    },
    footer: {
      heading: 'Vamos construir software confiável.',
      lead: 'Aberto a vagas full stack, backend e IA aplicada ou projetos técnicos focados.',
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
      id: 'spray-automation',
      metric: '20 min → 3 seg',
      label: 'Geração automatizada de contratos em Python & Firebase (Spray Solutions)',
    },
    {
      id: 'ufsm-docker',
      metric: '30 min → 10 seg',
      label: 'Ambiente Docker padronizado para laboratório C++17 (UFSM)',
    },
    {
      id: 'nersec-doors',
      metric: '100+ portas',
      label: 'Controlador de acesso concorrente em C++17 & MQTT (NERSEC / UFSM)',
    },
  ],
  stackLayers: [
    {
      id: 'frontend',
      code: '01',
      title: 'Frontend & Interfaces de Produto',
      shortLabel: 'Frontend',
      summary:
        'Interfaces web e mobile rápidas, acessíveis e tipadas—estruturadas para clareza e estado previsível.',
      technologies: ['React', 'Next.js', 'TypeScript', 'React Native', 'Tailwind CSS', 'Apollo Client'],
      projectSlugs: ['masterme', 'youcourse', 'clinical-simulator', 'mindbox', 'ctgrana'],
    },
    {
      id: 'backend',
      code: '02',
      title: 'Backend, APIs & Concorrência',
      shortLabel: 'Backend & APIs',
      summary:
        'APIs REST e GraphQL guiadas por domínio, sistemas multithread, autenticação segura e workers assíncronos confiáveis.',
      technologies: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'Python', 'Go', 'C++17', 'REST & GraphQL'],
      projectSlugs: ['masterme', 'nersec-controller', 'youcourse', 'clinical-simulator', 'mindbox'],
    },
    {
      id: 'data-ai',
      code: '03',
      title: 'Dados & IA Aplicada',
      shortLabel: 'Dados & IA Aplicada',
      summary:
        'Modelagem relacional, filas transacionais, persistência offline-first em SQLite e fluxos com Gemini validados por schema.',
      technologies: ['PostgreSQL', 'MySQL', 'SQLite (WAL)', 'Prisma', 'Google Gemini', 'Zod', 'Firebase'],
      projectSlugs: ['masterme', 'clinical-simulator', 'nersec-controller', 'youcourse', 'ctgrana'],
    },
    {
      id: 'cloud',
      code: '04',
      title: 'Cloud, Containers & Entrega',
      shortLabel: 'Cloud & DevOps',
      summary:
        'Ambientes Docker reprodutíveis, entrega protegida de mídia na nuvem, deploy em edge e pipelines CI/CD automatizados.',
      technologies: ['Docker', 'AWS (S3, CloudFront, EC2)', 'Cloudflare Workers', 'OCI', 'GitHub Actions', 'Caddy'],
      projectSlugs: ['masterme', 'youcourse', 'nersec-controller', 'mindbox'],
    },
  ],
  projects: [
    {
      slug: 'masterme',
      name: 'MasterMe',
      category: 'Ambiente de Estudos com IA',
      summary:
        'Transforma livros técnicos densos em planos de estudo estruturados, avaliações com IA ancoradas na fonte e projetos práticos.',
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
      tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'IA'],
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
        'Tratar fluxos de IA como sistemas backend com estado—com checkpoints, proteção de créditos e schemas explícitos—é o que garante confiabilidade em produção.',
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
      tags: ['Node.js', 'NestJS', 'Next.js', 'AWS', 'React', 'PostgreSQL'],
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
      tags: ['Next.js', 'React', 'Python', 'IA'],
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
      slug: 'mindbox',
      name: 'MindBox',
      category: 'Planejador de Estudos',
      summary:
        'Organiza trilhas de aprendizado, categorias, prazos e tarefas recorrentes sobre um backend em Go e GraphQL.',
      screenshots: [
        {
          src: '/media/screenshots/mindbox/01-roadmaps-overview.jpg',
          title: 'Visão Geral de Trilhas',
          caption: 'Painel pesquisável listando todas as trilhas de estudo ativas.',
        },
        {
          src: '/media/screenshots/mindbox/02-recurring-tasks.jpg',
          title: 'Rastreador de Tarefas Recorrentes',
          caption:
            'Barra de progresso por categoria com filtros de Todas, Pendentes, Diárias e Expiradas.',
        },
        {
          src: '/media/screenshots/mindbox/03-roadmap-categories.jpg',
          title: 'Categorias & Prazos',
          caption:
            'Categorias de estudo estruturadas com acompanhamento de progresso e contagem regressiva de prazos.',
        },
      ],
      tags: ['Next.js', 'TypeScript', 'Go', 'GraphQL', 'React'],
      role: 'Engenheiro Full Stack',
      status: 'Projeto de portfólio',
      repository: 'https://github.com/J-V-S-C/mindbox-frontend',
      problem:
        'Estudos autônomos em vários assuntos se fragmentam rapidamente quando trilhas de longo prazo e rotinas diárias recorrentes ficam em listas separadas.',
      solution:
        'Criei um planejador unificado combinando uma API tipada em Go e GraphQL com uma interface em Next.js e Apollo Client para gerenciar trilhas, categorias, prazos e tarefas recorrentes.',
      features: [
        {
          title: 'Trilhas pesquisáveis',
          description:
            'Agrupa metas de estudo em múltiplas etapas com visão geral clara e navegação rápida.',
        },
        {
          title: 'Categorias e controle de prazos',
          description:
            'Organiza matérias em categorias estruturadas com barras de progresso e contagem regressiva.',
        },
        {
          title: 'Filtros de tarefas recorrentes',
          description:
            'Mantém atividades diárias, pendentes e expiradas visíveis junto aos marcos principais.',
        },
      ],
      technical: [
        {
          label: 'Frontend',
          detail: 'Next.js, React, TypeScript, Tailwind CSS e Apollo Client.',
        },
        {
          label: 'Backend & Persistência',
          detail: 'Servidor Go expondo API GraphQL tipada sobre banco PostgreSQL.',
        },
        {
          label: 'Fluxo de Trabalho',
          detail: 'Containerização com Docker e integração contínua via GitHub Actions.',
        },
      ],
      decisions: [
        'Combinei Go e GraphQL para garantir contratos fortes de schema entre resolvers no servidor e queries no frontend.',
        'Utilizei Apollo Client no Next.js para cache consistente entre trilhas e filtros de tarefas recorrentes.',
        'Modelei trilhas, categorias e recorrência de forma relacional no PostgreSQL para agregação previsível de progresso.',
      ],
      learning:
        'Unir um servidor GraphQL tipado em Go ao Apollo Client tornou a evolução de telas relacionais clara e previsível.',
      featuredVisual: true,
    },
    {
      slug: 'nersec-controller',
      name: 'NERSEC Access Controller',
      category: 'Backend IoT Distribuído',
      summary:
        'Servidor multithread em C++17 gerenciando acesso físico RFID criptografado para mais de 100 microcontroladores ESP na UFSM.',
      screenshots: [],
      blueprint: 'nersec',
      tags: ['C++', 'MySQL', 'Docker', 'IoT / MQTT'],
      role: 'Pesquisador Auxiliar de Backend (UFSM — NERSEC)',
      status: 'Sistema de pesquisa universitária (Out–Dez 2025)',
      problem:
        'Coordenar controle de acesso RFID em mais de 100 portas universitárias exige transporte criptografado e processamento não bloqueante para que consultas ao banco nunca travem o tráfego MQTT.',
      solution:
        'Arquitetei um controlador multithread Produtor-Consumidor em C++17 separando a ingestão MQTT 5 + mTLS de prepared statements thread_local no MySQL, com OpenSSL SHA-256, atualizações OTA e ambiente Docker padronizado.',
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
          detail: 'Arquitetura multithread Produtor-Consumidor em C++17 suportando 100+ microcontroladores ESP.',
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
        'Fronteiras claras de concorrência em C++17—aliadas a um ambiente Docker reprodutível—elevam tanto a estabilidade quanto a produtividade da equipe.',
      featuredVisual: false,
      systemStrip: true,
    },
    {
      slug: 'ctgrana',
      name: 'CtGrana',
      category: 'App Mobile Offline-First',
      summary:
        'Aplicativo de finanças pessoais construído com React Native, SQLite local (WAL), validação Zod e contabilidade em centavos inteiros.',
      screenshots: [],
      blueprint: 'ctgrana',
      tags: ['React Native', 'TypeScript', 'Mobile', 'SQLite'],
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
        'Tipos de dados corretos na fundação—centavos inteiros, WAL e validação estrita—eliminam classes inteiras de bugs financeiros.',
      featuredVisual: false,
      systemStrip: true,
    },
    {
      slug: 'shopping-system',
      name: 'Shopping System',
      category: 'Aplicação Web de E-commerce',
      summary:
        'Loja e gestão de estoque com catálogo de produtos, carrinho de compras, fluxo de aprovação de pedidos e administração de categorias.',
      screenshots: [
        {
          src: '/media/screenshots/shopping-system/01-product-catalog.png',
          title: 'Catálogo de Produtos',
          caption:
            'Itens disponíveis com preço, disponibilidade em estoque e ação de adicionar ao carrinho.',
        },
        {
          src: '/media/screenshots/shopping-system/02-shopping-cart.png',
          title: 'Carrinho de Compras',
          caption: 'Ajuste de quantidade por item, cálculo de subtotal ao vivo e finalização do pedido.',
        },
        {
          src: '/media/screenshots/shopping-system/03-order-approvals.png',
          title: 'Fluxo de Status de Pedidos',
          caption: 'Acompanhamento administrativo entre pedidos pendentes, aprovados e recusados.',
        },
        {
          src: '/media/screenshots/shopping-system/04-category-management.png',
          title: 'Gestão de Categorias',
          caption: 'Criação e manutenção de categorias para organização do estoque.',
        },
      ],
      tags: ['JavaScript', 'Node.js', 'MySQL', 'HTML / CSS'],
      role: 'Desenvolvedor Web Full Stack',
      status: 'Projeto de fundação',
      repository: 'https://github.com/J-V-S-C/ShoppingSystem',
      problem:
        'Pequenas lojas virtuais precisam de um fluxo direto de vitrine e carrinho para clientes junto a telas claras de aprovação de pedidos e gestão de categorias.',
      solution:
        'Construí uma aplicação web responsiva cobrindo catálogo, cálculo de carrinho, acompanhamento administrativo de pedidos e cadastro de categorias com banco MySQL.',
      features: [
        {
          title: 'Catálogo e carrinho',
          description:
            'Exibe estoque, preços, atualização de quantidades por item e subtotal em tempo real.',
        },
        {
          title: 'Fluxo de aprovação de pedidos',
          description:
            'Permite a administradores acompanhar e atualizar pedidos pendentes, aprovados e recusados.',
        },
        {
          title: 'Gestão de categorias',
          description:
            'Oferece criação e organização de categorias para manter o inventário estruturado.',
        },
      ],
      technical: [
        {
          label: 'Interface',
          detail: 'JavaScript, HTML semântico e CSS responsivo.',
        },
        {
          label: 'Dados',
          detail: 'Banco relacional MySQL para produtos, categorias e status de pedidos.',
        },
      ],
      decisions: [
        'Implementei as interações da loja e do painel administrativo diretamente em JavaScript, HTML e CSS para consolidar fundamentos web.',
        'Separei claramente o fluxo de compra do cliente das telas administrativas de aprovação e categorias.',
      ],
      learning:
        'Reforçou fundamentos essenciais de layout web, modelagem relacional e fluxos CRUD completos.',
      featuredVisual: false,
    },
  ],
  experienceLedger: [
    {
      period: 'Out–Dez 2025',
      organization: 'UFSM — NERSEC',
      role: 'Pesquisador Auxiliar de Backend',
      summary:
        'Arquitetei um controlador de acesso multithread em C++17 com MQTT 5 / mTLS para 100+ microcontroladores ESP na universidade e padronizei o ambiente Docker reduzindo o setup de ~30 min para ~10 seg.',
    },
    {
      period: 'Jan–Mar 2025',
      organization: 'Spray Solutions',
      role: 'Estagiário Full Stack',
      summary:
        'Desenvolvi automação de contratos em Python e Firebase reduzindo a geração de ~20 min para ~3 seg por contrato, além de importação em lote Excel → Firebase e manutenção em Flutter.',
    },
    {
      period: '2026–2029',
      organization: 'FIAP',
      role: 'Bacharelado em Engenharia de Software',
      summary:
        'Graduação focada em arquitetura de software, engenharia de requisitos e desafios aplicados com a indústria, como o Simulador Clínico com o Hospital Moinhos de Vento.',
    },
    {
      period: '2025',
      organization: 'CTISM / UFSM',
      role: 'Técnico em Desenvolvimento Web',
      summary:
        'Formação técnica em desenvolvimento web, bancos de dados relacionais e entrega de aplicações full stack.',
    },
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

// Default EN exports for static metadata, sitemap, static params, and tests
export const profile = contentEn.profile;
export const projects = contentEn.projects;
export const impactMetrics = contentEn.impactMetrics;
export const experienceLedger = contentEn.experienceLedger;
export const stackLayers = contentEn.stackLayers;
export const featuredVisualProjects = projects.filter((project) => project.featuredVisual);
export const backendMobileProjects = projects.filter((project) => project.systemStrip);
export const orderedProjects = getOrderedProjects(projects);
