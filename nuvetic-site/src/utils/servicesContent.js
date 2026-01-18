/**
 * Services Page Content Schema
 * Dynamic content management for ServicesPage.jsx
 */

export const DEFAULT_SERVICES_CONTENT = {
  // Hero Section
  hero: {
    badge: "Engineering services",
    heading: {
      line1: "Build secure, scalable software",
      line2: "with a disciplined team",
      gradient: true
    },
    description: "Web, mobile, desktop, AI, automation, and security—delivered with clear milestones, measurable quality, and production discipline.",
    buttons: {
      primary: { text: "Book a Strategy Call", show: true },
      secondary: { text: "View Case Studies", show: true }
    },
    trustPills: [
      { icon: "BadgeCheck", text: "NDA available" },
      { icon: "Shield", text: "Secure SDLC baseline" },
      { icon: "CheckCircle2", text: "Production-ready delivery" },
      { icon: "Lock", text: "Privacy-first approach" }
    ]
  },

  // Service Categories
  categories: [
    {
      id: "product",
      badge: "Product Engineering",
      title: "Core Product Systems",
      description: "Web, mobile, desktop, and SaaS platforms designed for performance, maintainability, and clean scale.",
      icon: "Boxes",
      services: [
        {
          id: "web",
          icon: "Globe",
          title: "Web Applications",
          description: "Dashboards, portals, marketplaces, internal tools, and PWAs built for speed and reliability.",
          quality: [
            "Core Web Vitals focus",
            "Role-based access + audit logs",
            "API-first architecture"
          ],
          deliverables: [
            "Frontend + backend delivery",
            "Admin & operations panels",
            "CI/CD + monitoring baseline"
          ],
          tags: ["Next.js", "Nuxt", "APIs", "PostgreSQL", "Cloud"],
          metrics: [
            { label: "Typical timeline", value: "4–10 weeks" },
            { label: "Best for", value: "SaaS, dashboards, portals" }
          ]
        },
        {
          id: "mobile",
          icon: "Smartphone",
          title: "Mobile Apps (iOS/Android)",
          description: "Polished mobile experiences with offline support, secure auth, and performance tuning.",
          quality: [
            "Secure storage patterns",
            "Analytics + crash monitoring",
            "Accessibility-aware UX"
          ],
          deliverables: [
            "Production builds",
            "Release support (stores)",
            "Instrumentation + reporting"
          ],
          tags: ["Swift", "Kotlin", "Flutter", "React Native"],
          metrics: [
            { label: "Typical timeline", value: "6–12 weeks" },
            { label: "Best for", value: "Consumer apps, field teams" }
          ]
        },
        {
          id: "desktop",
          icon: "Monitor",
          title: "Desktop Apps",
          description: "Cross-platform software for internal teams and heavy workflows with reliable offline operation.",
          quality: [
            "Offline-first capability",
            "Secure local storage",
            "Auto-updates + diagnostics"
          ],
          deliverables: [
            "Installer builds",
            "Update pipeline",
            "Telemetry + logging baseline"
          ],
          tags: ["Electron", "Tauri", "SQLite", "Offline-first"],
          metrics: [
            { label: "Typical timeline", value: "6–14 weeks" },
            { label: "Best for", value: "Ops tools, internal platforms" }
          ]
        },
        {
          id: "saas",
          icon: "Cloud",
          title: "SaaS Platforms",
          description: "Multi-tenant systems with billing, roles, usage limits, and enterprise readiness.",
          quality: [
            "Tenant isolation patterns",
            "Subscription lifecycle",
            "Operational visibility (logs/metrics)"
          ],
          deliverables: [
            "Tenant model + RBAC",
            "Billing integration",
            "Observability + runbooks"
          ],
          tags: ["Multi-tenant", "Stripe", "RBAC", "AWS/GCP"],
          metrics: [
            { label: "Typical timeline", value: "8–16 weeks" },
            { label: "Best for", value: "B2B SaaS, enterprise products" }
          ]
        }
      ]
    },
    {
      id: "ai",
      badge: "AI & Automation",
      title: "Intelligence & Workflow Layer",
      description: "Production-ready AI with guardrails, evaluation, and measurable business outcomes.",
      icon: "Bot",
      services: [
        {
          id: "copilots",
          icon: "Bot",
          title: "AI Copilots & Assistants",
          description: "Support agents and internal copilots grounded in your policies, tools, and knowledge.",
          quality: [
            "Guardrails + escalation",
            "Human-in-the-loop workflows",
            "Usage analytics + review"
          ],
          deliverables: [
            "Conversation flows",
            "Policy + prompt layer",
            "Evaluation & monitoring hooks"
          ],
          tags: ["LLMs", "Agents", "Guardrails", "Tooling"],
          metrics: [
            { label: "Typical timeline", value: "3–8 weeks" },
            { label: "Best for", value: "Support, internal enablement" }
          ]
        },
        {
          id: "rag",
          icon: "Database",
          title: "RAG Pipelines (Smart Search)",
          description: "Retrieval-Augmented Generation for accurate Q&A and knowledge discovery with citations.",
          quality: [
            "Citation-first responses",
            "Quality evaluation harness",
            "Latency-aware retrieval"
          ],
          deliverables: [
            "Chunking strategy",
            "Vector indexing",
            "Evals + monitoring baseline"
          ],
          tags: ["RAG", "Vector DB", "Embeddings", "Evals"],
          metrics: [
            { label: "Typical timeline", value: "3–6 weeks" },
            { label: "Best for", value: "Docs search, knowledge hubs" }
          ]
        },
        {
          id: "automation",
          icon: "Workflow",
          title: "Automation & Integrations",
          description: "Eliminate repetitive work with integrations, data pipelines, and operational automation.",
          quality: [
            "Idempotent workflows",
            "Audit-friendly logs",
            "Alerting + error handling"
          ],
          deliverables: [
            "Workflow maps",
            "Integrations",
            "Runbooks + alerts"
          ],
          tags: ["Webhooks", "ETL", "n8n", "APIs"],
          metrics: [
            { label: "Typical timeline", value: "2–6 weeks" },
            { label: "Best for", value: "Ops automation, internal tooling" }
          ]
        }
      ]
    },
    {
      id: "security",
      badge: "Security & DevOps",
      title: "Security-First Delivery",
      description: "Secure SDLC, tested pipelines, and production-grade operations to reduce risk and improve uptime.",
      icon: "Shield",
      services: [
        {
          id: "appsec",
          icon: "Lock",
          title: "Application Security",
          description: "Threat modeling, OWASP-aligned hardening, secure auth, and release gates.",
          quality: [
            "Threat modeling + fixes",
            "Least privilege design",
            "Security checks in CI"
          ],
          deliverables: [
            "Security checklist",
            "Findings report",
            "Fixes + verification notes"
          ],
          tags: ["OWASP", "Auth", "Hardening", "Reviews"],
          metrics: [
            { label: "Typical timeline", value: "1–4 weeks" },
            { label: "Best for", value: "Pre-launch hardening, audits" }
          ]
        },
        {
          id: "cicd",
          icon: "GitBranch",
          title: "CI/CD & Release Engineering",
          description: "Automated builds, tests, deployments, and rollback strategies that keep releases safe.",
          quality: [
            "Repeatable deployments",
            "Quality gates",
            "Rollback-ready releases"
          ],
          deliverables: [
            "Pipeline setup",
            "Release workflow",
            "Environment strategy"
          ],
          tags: ["CI/CD", "Docker", "GitHub Actions", "Rollbacks"],
          metrics: [
            { label: "Typical timeline", value: "2–6 weeks" },
            { label: "Best for", value: "Teams shipping frequently" }
          ]
        },
        {
          id: "cloud",
          icon: "Server",
          title: "Cloud Architecture",
          description: "Infrastructure designed for reliability, scaling, and cost visibility—built as code.",
          quality: [
            "Infra as code",
            "Cost visibility",
            "Monitoring baseline"
          ],
          deliverables: [
            "Infra plan",
            "Env setup",
            "Dashboards + alerts baseline"
          ],
          tags: ["Terraform", "AWS", "GCP", "Azure"],
          metrics: [
            { label: "Typical timeline", value: "3–8 weeks" },
            { label: "Best for", value: "Scaling systems, migrations" }
          ]
        }
      ]
    }
  ],

  // Engagement Models
  engagementModels: [
    {
      id: "discovery",
      title: "Discovery Sprint",
      meta: "Best for: unclear scope",
      duration: "1–2 weeks",
      description: "Clarify scope, risks, architecture direction, and delivery plan—fast.",
      bullets: [
        "Goals & success metrics",
        "System design + estimates",
        "Backlog + roadmap"
      ]
    },
    {
      id: "fixed",
      title: "Fixed Scope Build",
      meta: "Best for: defined projects",
      duration: "4–12 weeks",
      description: "Milestone-based delivery with transparent progress and predictable releases.",
      bullets: [
        "Agreed scope & timeline",
        "Weekly demos",
        "Launch & handover"
      ]
    },
    {
      id: "dedicated",
      title: "Dedicated Team",
      meta: "Best for: ongoing product",
      duration: "Ongoing",
      description: "A stable team that ships continuously and iterates with your roadmap.",
      bullets: [
        "PM/Design/Engineering",
        "Sprints + planning",
        "Quality + security baked-in"
      ]
    }
  ],

  // Tech Stack
  stack: [
    "React",
    "Next.js",
    "Nuxt",
    "Node.js",
    "Python",
    "Go",
    "AWS",
    "Docker",
    "Postgres",
    "Redis",
    "Terraform",
    "GraphQL"
  ],

  // Security Baseline Section
  securityBaseline: {
    enabled: true,
    badge: "Security baseline",
    heading: "Secure-by-default delivery",
    description: "We bake security into planning, architecture, CI/CD, and QA—so products stay stable and resilient as they scale.",
    tags: [
      "Threat modeling",
      "OWASP controls",
      "Code review",
      "Security checks in CI",
      "Secrets management",
      "Audit-friendly logs"
    ],
    buttons: {
      primary: { text: "Security Review Call", show: true },
      secondary: { text: "Our Process", show: true }
    }
  },

  // FAQs
  faqs: [
    {
      id: "size",
      question: "What size projects do you take?",
      answer: "Small MVPs to larger systems. If the problem needs careful engineering and clean delivery, we're a fit."
    },
    {
      id: "estimate",
      question: "How do you estimate timeline and cost?",
      answer: "If scope is unclear, we recommend a Discovery Sprint. Otherwise, we estimate with milestones, risks, and assumptions documented."
    },
    {
      id: "design",
      question: "Do you do UI/UX too?",
      answer: "Yes—product design, UX flows, and UI kits that map directly to engineering constraints."
    },
    {
      id: "security",
      question: "How do you handle security?",
      answer: "Secure SDLC mindset: threat modeling, OWASP controls, code review, and security checks in CI/CD."
    }
  ],

  // Final CTA
  finalCta: {
    badge: "Next step",
    heading: "Not sure what you need?",
    description: "Start with a Discovery Sprint. We'll clarify scope, architecture, timeline, and a realistic delivery plan—so you don't waste budget.",
    buttons: {
      primary: { text: "Start Discovery", show: true },
      secondary: { text: "View Portfolio", show: true }
    },
    footer: "No obligation • We reply within 24 hours • NDA available"
  }
};

/**
 * LocalStorage API Layer
 */

const STORAGE_KEY = 'nuvetic_services_content';

// Deep merge function
const deepMerge = (target, source) => {
  const output = { ...target };
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = target[key] 
        ? deepMerge(target[key], source[key])
        : source[key];
    } else {
      if (!(key in output)) {
        output[key] = source[key];
      }
    }
  }
  
  return output;
};

export const servicesContentAPI = {
  // Get all services content
  getContent: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsedContent = JSON.parse(stored);
        const mergedContent = deepMerge(parsedContent, DEFAULT_SERVICES_CONTENT);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedContent));
        return mergedContent;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SERVICES_CONTENT));
      return DEFAULT_SERVICES_CONTENT;
    } catch (error) {
      console.error('Error reading services content:', error);
      return DEFAULT_SERVICES_CONTENT;
    }
  },

  // Update entire content
  updateContent: (content) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      return { success: true, data: content };
    } catch (error) {
      console.error('Error updating services content:', error);
      return { success: false, error: error.message };
    }
  },

  // Update specific section
  updateSection: (sectionName, sectionData) => {
    try {
      const content = servicesContentAPI.getContent();
      content[sectionName] = sectionData;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      return { success: true, data: content };
    } catch (error) {
      console.error('Error updating section:', error);
      return { success: false, error: error.message };
    }
  },

  // Reset to defaults
  resetToDefaults: () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SERVICES_CONTENT));
      return { success: true, data: DEFAULT_SERVICES_CONTENT };
    } catch (error) {
      console.error('Error resetting content:', error);
      return { success: false, error: error.message };
    }
  },

  // Export content
  exportContent: () => {
    const content = servicesContentAPI.getContent();
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'services-content.json';
    link.click();
    URL.revokeObjectURL(url);
  },

  // Import content
  importContent: (jsonData) => {
    try {
      const content = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      return { success: true, data: content };
    } catch (error) {
      console.error('Error importing content:', error);
      return { success: false, error: error.message };
    }
  }
};
