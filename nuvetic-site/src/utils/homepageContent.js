/**
 * Homepage Content Schema
 * This structure matches your current HomePage.jsx and Hero.jsx content
 */

import { contentAPI } from '../services/api';

export const DEFAULT_HOMEPAGE_CONTENT = {
  // Hero Section
  hero: {
    badge: {
      text: "Available for Q1 2026 Engineering Partnerships",
      show: true
    },
    heading: {
      line1: "We build systems.",
      line2: "You own the scale.",
      gradient: true
    },
    description: "End-to-end software engineering for ambitious startups and enterprises. From strategy to scale, without the fluff.",
    buttons: {
      primary: { text: "Start Your Project", show: true },
      secondary: { text: "View Case Studies", show: true }
    },
    trustedStack: ["REACT", "PYTHON", "AWS", "TORCH"],
    dashboard: {
      enabled: true,
      uptime: "99.99%",
      latency: 24
    }
  },

  // Trust Bar / Companies
  companies: [
    { name: "Stripe", logo: "/logos/stripe.svg" },
    { name: "Shopify", logo: "/logos/shopify.svg" },
    { name: "Notion", logo: "/logos/notion.svg" },
    { name: "Slack", logo: "/logos/slack.svg" },
    { name: "GitHub", logo: "/logos/github.svg" },
    { name: "Vercel", logo: "/logos/vercel.svg" },
    { name: "AWS", logo: "/logos/aws.svg" },
    { name: "Google Cloud", logo: "/logos/gcp.svg" }
  ],

  // Metrics Section
  metrics: {
    enabled: true,
    items: [
      {
        id: "response",
        value: "24h",
        label: "Avg. response time",
        icon: "Mail"
      },
      {
        id: "uptime",
        value: "99.9%",
        label: "Uptime-focused delivery",
        icon: "Gauge"
      },
      {
        id: "security",
        value: "OWASP",
        label: "Security baseline mindset",
        icon: "Shield"
      },
      {
        id: "cicd",
        value: "CI/CD",
        label: "Automated shipping pipeline",
        icon: "Workflow"
      }
    ]
  },

  // Services Section
  services: {
    enabled: true,
    heading: "Services",
    subheading: "End-to-end engineering across platforms",
    items: [
      {
        id: "web",
        icon: "Globe",
        title: "Web Applications",
        description: "Scalable platforms and portals built for performance, reliability, and maintainability.",
        tags: ["Next.js", "Nuxt", "APIs", "Cloud"]
      },
      {
        id: "mobile",
        icon: "Smartphone",
        title: "Mobile Engineering",
        description: "iOS/Android apps that feel native—fast, polished, and designed for retention.",
        tags: ["Swift", "Kotlin", "Flutter", "React Native"]
      },
      {
        id: "desktop",
        icon: "Boxes",
        title: "Desktop Apps",
        description: "Cross-platform desktop software for Windows/Mac/Linux with robust architecture.",
        tags: ["Electron", "Tauri", "Native", "Offline-first"]
      },
      {
        id: "automation",
        icon: "Workflow",
        title: "Automation & Integrations",
        description: "Workflows that eliminate manual effort—sync systems, reduce errors, and scale ops.",
        tags: ["Zapier", "n8n", "Webhooks", "ETL"]
      },
      {
        id: "ai",
        icon: "Cpu",
        title: "AI & Chatbots",
        description: "LLM copilots, RAG search, and customer support bots tuned to your domain knowledge.",
        tags: ["RAG", "Agents", "Vector DB", "LLMs"]
      },
      {
        id: "security",
        icon: "Shield",
        title: "Security Engineering",
        description: "Secure SDLC, threat modeling, OWASP-aligned hardening, and security-first delivery.",
        tags: ["OWASP", "SAST", "DAST", "Audits"]
      }
    ]
  },

  // Quality Pillars
  pillars: {
    enabled: true,
    heading: "Built on Engineering Excellence",
    items: [
      {
        id: "security",
        icon: "Shield",
        title: "Security",
        score: 9.6,
        description: "Threat modeling, OWASP alignment, and audit-ready delivery."
      },
      {
        id: "performance",
        icon: "Gauge",
        title: "Performance",
        score: 9.4,
        description: "Fast UX with tuned APIs, caching, and measurable wins."
      },
      {
        id: "scalability",
        icon: "Layers",
        title: "Scalability",
        score: 9.5,
        description: "Clean architecture and cloud patterns that grow with demand."
      },
      {
        id: "reliability",
        icon: "CheckCircle2",
        title: "Reliability",
        score: 9.3,
        description: "Observability, testing strategy, and fail-safe design."
      },
      {
        id: "ux",
        icon: "Sparkles",
        title: "UX Quality",
        score: 9.2,
        description: "Conversion-driven UI with accessibility and polish."
      },
      {
        id: "maintainability",
        icon: "Workflow",
        title: "Maintainability",
        score: 9.4,
        description: "Readable code, docs, and CI/CD so teams ship faster."
      }
    ]
  },

  // Process Section
  process: {
    enabled: true,
    heading: "How We Deliver",
    items: [
      {
        id: "discovery",
        title: "Discovery Sprint",
        description: "Clarify goals, risks, scope, and success metrics.",
        meta: "Outputs: roadmap, estimates, architecture direction"
      },
      {
        id: "design",
        title: "UX/UI + System Design",
        description: "Flows and UI with engineering constraints in mind.",
        meta: "Outputs: wireframes, UI kit, technical blueprint"
      },
      {
        id: "build",
        title: "Build + QA + Security",
        description: "Iterative delivery with testing and security checks baked in.",
        meta: "Outputs: weekly demos, test reports, secure releases"
      },
      {
        id: "launch",
        title: "Launch + Scale",
        description: "Release with monitoring, tuning, and a growth-ready backlog.",
        meta: "Outputs: dashboards, playbooks, improvement plan"
      }
    ]
  },

  // Featured Work
  work: {
    enabled: true,
    heading: "Featured Work",
    subheading: "Real problems. Real outcomes.",
    items: [
      {
        id: "finops",
        title: "FinOps Dashboard Platform",
        category: "Web + Data",
        problem: "Fragmented reporting and slow decision cycles across teams.",
        outcome: "Cut reporting time by 72% and improved cost visibility across departments.",
        tags: ["Next.js", "PostgreSQL", "ETL", "RBAC"]
      },
      {
        id: "retail",
        title: "Retail Ops Automation Suite",
        category: "Automation",
        problem: "Manual workflows caused delays and costly human errors.",
        outcome: "Automated 18 workflows; reduced operational errors by 61%.",
        tags: ["n8n", "Webhooks", "APIs", "Observability"]
      },
      {
        id: "ai-support",
        title: "AI Support Copilot (RAG)",
        category: "AI",
        problem: "Support struggled to answer accurately across scattered knowledge.",
        outcome: "Improved first-response accuracy; reduced handle time by 35%.",
        tags: ["RAG", "Vector DB", "Guardrails", "Analytics"]
      }
    ]
  },

  // Industries
  industries: {
    enabled: true,
    heading: "Industries We Serve",
    items: [
      {
        id: "fintech",
        icon: "LineChart",
        title: "FinTech",
        description: "Secure, compliant systems and audit-ready engineering."
      },
      {
        id: "saas",
        icon: "Users",
        title: "SaaS",
        description: "Subscription-ready platforms with scalable architecture."
      },
      {
        id: "security",
        icon: "Lock",
        title: "Security",
        description: "Hardening, risk reduction, and secure delivery pipelines."
      },
      {
        id: "operations",
        icon: "Zap",
        title: "Operations",
        description: "Automation that reduces effort and improves speed."
      }
    ]
  },

  // FAQs
  faqs: {
    enabled: true,
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "start",
        question: "How quickly can we start?",
        answer: "Typically within 3–7 days depending on scope. If urgent, we can prioritize discovery this week."
      },
      {
        id: "nda",
        question: "Do you sign NDAs?",
        answer: "Yes. We're comfortable with NDAs and can work under strict confidentiality requirements."
      },
      {
        id: "estimate",
        question: "How do you estimate cost and timeline?",
        answer: "We start with a discovery sprint, define scope + risks, then provide a transparent estimate with milestones."
      },
      {
        id: "post-launch",
        question: "What happens after launch?",
        answer: "We offer support + improvement plans: monitoring, performance tuning, security updates, and feature iterations."
      },
      {
        id: "integration",
        question: "Can you integrate with our existing systems?",
        answer: "Yes—APIs, SSO, ERP/CRM, data pipelines, and modernization are common for us."
      },
      {
        id: "different",
        question: "What makes Nuvetic different?",
        answer: "We combine product UX with systems engineering and security discipline—so what you ship stays stable as it grows."
      }
    ]
  },

  // Insights Section
  insights: {
    enabled: true,
    badge: "Insights",
    heading: "Engineering notes, AI patterns, and security playbooks",
    subheading: "We share practical learnings so teams can build faster and safer.",
    newsletter: {
      enabled: true,
      title: "Get the Nuvetic Engineering Brief",
      description: "Short, useful notes on building secure software and practical AI—no spam.",
      disclaimer: "Unsubscribe anytime. We respect privacy."
    },
    items: [
      {
        id: "rag",
        title: "RAG that actually works in production",
        description: "A pragmatic checklist for accuracy, latency, and guardrails.",
        category: "AI",
        readTime: "6 min read",
        featured: true
      },
      {
        id: "security-arch",
        title: "Secure-by-default web app architecture",
        description: "Threat modeling + OWASP controls that prevent costly mistakes.",
        category: "Security",
        readTime: "8 min read",
        featured: true
      },
      {
        id: "scaling-saas",
        title: "Scaling SaaS: reliability without chaos",
        description: "Observability and incident patterns that keep uptime predictable.",
        category: "Engineering",
        readTime: "7 min read",
        featured: true
      }
    ]
  },

  // CTA Section (Final Call-to-Action)
  cta: {
    enabled: true,
    badge: {
      icon: "Shield",
      text: "Security-first delivery • Performance focused • Built to scale"
    },
    heading: "Ready to build something truly production-grade?",
    description: "Tell us what you're building. We'll propose the right architecture, timeline, and a clear plan—without fluff.",
    buttons: {
      primary: {
        text: "Book a Strategy Call",
        show: true
      },
      secondary: {
        text: "View Full Portfolio",
        show: true
      }
    },
    footer: "No obligation • We respond within 24 hours • NDA available"
  },

  // Testimonials
  testimonials: {
    enabled: true,
    items: []
  },

  // Build Estimator
  buildEstimator: {
    enabled: true,
    heading: "Quick Project Estimator"
  }
};

/**
 * LocalStorage API Layer
 * This simulates backend API calls
 * Replace these functions with actual Laravel API calls later
 */

const STORAGE_KEY = 'nuvetic_homepage_content';

// Deep merge function to combine existing data with new defaults
const deepMerge = (target, source) => {
  const output = { ...target };
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = target[key] 
        ? deepMerge(target[key], source[key])
        : source[key];
    } else {
      // If key doesn't exist in target, use source value
      if (!(key in output)) {
        output[key] = source[key];
      }
    }
  }
  
  return output;
};

export const homepageContentAPI = {
  // Get all homepage content
  getContent: async () => {
    try {
      const response = await contentAPI.getHomepage();
      if (response && response.content) {
        // Merge with defaults to ensure all new fields are present
        const mergedContent = deepMerge(response.content, DEFAULT_HOMEPAGE_CONTENT);
        return mergedContent;
      }
      return DEFAULT_HOMEPAGE_CONTENT;
    } catch (error) {
      console.error('Error reading homepage content:', error);
      // Fallback to localStorage if API fails
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      return DEFAULT_HOMEPAGE_CONTENT;
    }
  },

  // Update entire content
  updateContent: async (content) => {
    try {
      const response = await contentAPI.updateHomepage(content);
      return { success: true, data: response.content };
    } catch (error) {
      console.error('Error updating homepage content:', error);
      return { success: false, error: error.message };
    }
  },

  // Update specific section
  updateSection: async (sectionName, sectionData) => {
    try {
      const content = await homepageContentAPI.getContent();
      content[sectionName] = sectionData;
      const response = await contentAPI.updateHomepage(content);
      return { success: true, data: response.content };
    } catch (error) {
      console.error('Error updating section:', error);
      return { success: false, error: error.message };
    }
  },

  // Reset to defaults
  resetToDefaults: async () => {
    try {
      const response = await contentAPI.updateHomepage(DEFAULT_HOMEPAGE_CONTENT);
      return { success: true, data: response.content };
    } catch (error) {
      console.error('Error resetting content:', error);
      return { success: false, error: error.message };
    }
  },

  // Export content as JSON
  exportContent: async () => {
    const content = await homepageContentAPI.getContent();
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'homepage-content.json';
    link.click();
    URL.revokeObjectURL(url);
  },

  // Import content from JSON
  importContent: async (jsonData) => {
    try {
      const content = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      const response = await contentAPI.updateHomepage(content);
      return { success: true, data: response.content };
    } catch (error) {
      console.error('Error importing content:', error);
      return { success: false, error: error.message };
    }
  }
};

/**
 * Laravel API Integration (for future use)
 * Uncomment and configure when backend is ready
 */

/*
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export const homepageContentAPI = {
  getContent: async () => {
    const response = await fetch(`${API_BASE_URL}/homepage/content`);
    return response.json();
  },

  updateContent: async (content) => {
    const response = await fetch(`${API_BASE_URL}/homepage/content`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(content)
    });
    return response.json();
  },

  updateSection: async (sectionName, sectionData) => {
    const response = await fetch(`${API_BASE_URL}/homepage/content/${sectionName}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sectionData)
    });
    return response.json();
  },

  resetToDefaults: async () => {
    const response = await fetch(`${API_BASE_URL}/homepage/content/reset`, {
      method: 'POST'
    });
    return response.json();
  }
};
*/
