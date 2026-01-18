/**
 * Process Content Management
 * - Default content schema for Process page
 * - localStorage API with deep merge for schema updates
 */

const STORAGE_KEY = 'nuvetic_process_content';

export const DEFAULT_PROCESS_CONTENT = {
  hero: {
    badge: "Our Process",
    title: "From strategy to scale — with zero black boxes",
    subtitle: "Nuvetic delivers like a product team: clear milestones, weekly demos, quality gates, and security-first engineering.",
    buttons: {
      primary: { text: "Book a Discovery Call", show: true },
      secondary: { text: "View Projects", show: true }
    },
    trustPills: [
      "Weekly demos",
      "NDA available",
      "Secure SDLC mindset",
      "Audit-friendly delivery"
    ]
  },

  steps: [
    {
      id: 1,
      title: "Discovery Sprint",
      duration: "Week 1–2",
      icon: "MessageSquare",
      description: "We align on goals, users, constraints, and success metrics. We challenge assumptions early to reduce costly rework.",
      goals: [
        "Clarify scope and priorities",
        "Identify risks & dependencies",
        "Define success metrics"
      ],
      outputs: [
        "Project brief",
        "High-level roadmap",
        "Initial estimates + milestones"
      ],
      clientProvides: [
        "Stakeholder workshop",
        "Access to existing docs/tools",
        "Decision-maker alignment"
      ]
    },
    {
      id: 2,
      title: "UX Flows & Product Strategy",
      duration: "Week 2–3",
      icon: "Users",
      description: "We map user journeys and workflows, then design the product structure for clarity and conversion.",
      goals: [
        "Design user flows",
        "Define information architecture",
        "Reduce friction & complexity"
      ],
      outputs: [
        "User flows",
        "Wireframes",
        "Feature backlog (prioritized)"
      ],
      clientProvides: [
        "Feedback on flows",
        "User/market insights",
        "Approve key journeys"
      ]
    },
    {
      id: 3,
      title: "Architecture & Security Planning",
      duration: "Week 3",
      icon: "Layers",
      description: "We design the system foundation: data model, APIs, infra plan, and security posture.",
      goals: [
        "Choose architecture patterns",
        "Plan data model + APIs",
        "Define security baseline"
      ],
      outputs: [
        "Architecture blueprint",
        "DB schema draft",
        "Threat model + OWASP control checklist"
      ],
      clientProvides: [
        "Infra constraints",
        "Compliance requirements",
        "SSO/Auth preferences"
      ]
    },
    {
      id: 4,
      title: "UI Design System",
      duration: "Week 3–4",
      icon: "Sparkles",
      description: "We create a consistent UI kit that matches your brand and speeds up development with reusable components.",
      goals: [
        "Consistent visual language",
        "Component system for speed",
        "Accessibility-first UI"
      ],
      outputs: [
        "Design system tokens",
        "Reusable UI components",
        "High-fidelity screens"
      ],
      clientProvides: [
        "Brand references",
        "Approval on key screens",
        "Tone/voice alignment"
      ]
    },
    {
      id: 5,
      title: "Build (Sprint Delivery)",
      duration: "Week 4+",
      icon: "Code",
      description: "We ship in 2-week sprints with clear milestones. You see progress continuously—no black box.",
      goals: [
        "Deliver features iteratively",
        "Keep scope predictable",
        "Maintain quality discipline"
      ],
      outputs: [
        "Working increments",
        "Weekly demo recordings",
        "Updated backlog + changelog"
      ],
      clientProvides: [
        "Weekly review call",
        "Fast feedback",
        "Prioritize next sprint"
      ]
    },
    {
      id: 6,
      title: "QA, Testing & Release Gates",
      duration: "Continuous",
      icon: "TestTube2",
      description: "We test across units, integrations, and UX flows. Releases pass quality checks before going live.",
      goals: [
        "Catch bugs early",
        "Increase stability",
        "Prevent regressions"
      ],
      outputs: [
        "Automated test suite",
        "QA report",
        "Release checklist sign-off"
      ],
      clientProvides: [
        "UAT feedback",
        "Edge-case validation",
        "Acceptance confirmation"
      ]
    },
    {
      id: 7,
      title: "Security Hardening",
      duration: "Continuous / Pre-launch",
      icon: "Shield",
      description: "Security is built-in: hardening, vulnerability checks, least privilege, and secure defaults.",
      goals: [
        "Reduce risk",
        "Protect user data",
        "Audit-friendly posture"
      ],
      outputs: [
        "Security findings + fixes",
        "SAST/DAST reports (if enabled)",
        "Secrets + access review"
      ],
      clientProvides: [
        "Security requirements",
        "Access policies",
        "Incident contact protocol"
      ]
    },
    {
      id: 8,
      title: "Launch & Scale",
      duration: "Go-live + ongoing",
      icon: "BarChart",
      description: "We deploy with monitoring and rollback readiness. Then we optimize performance and iterate based on data.",
      goals: [
        "Smooth launch",
        "Observability from day 1",
        "Continuous improvement"
      ],
      outputs: [
        "Deployment plan",
        "Monitoring dashboards",
        "Post-launch improvement roadmap"
      ],
      clientProvides: [
        "Go-live coordination",
        "Feedback from users",
        "Iteration priorities"
      ]
    }
  ],

  cadence: {
    badge: "Collaboration",
    title: "How we communicate",
    subtitle: "A predictable cadence keeps delivery moving and decisions clear.",
    items: [
      {
        id: 1,
        icon: "Calendar",
        title: "Weekly cadence",
        description: "Planning + demo + decisions. Predictable delivery rhythm."
      },
      {
        id: 2,
        icon: "MessageSquare",
        title: "Transparent comms",
        description: "Slack/Email updates with progress, blockers, next steps."
      },
      {
        id: 3,
        icon: "FileText",
        title: "Documentation",
        description: "Specs, architecture notes, and handover guides kept current."
      },
      {
        id: 4,
        icon: "GitBranch",
        title: "Engineering visibility",
        description: "PR reviews, changelogs, and sprint boards you can access."
      }
    ]
  },

  qualityGates: {
    badge: "Quality",
    title: "Quality & security gates",
    subtitle: "We don't 'hope' production works. We validate and verify.",
    items: [
      {
        id: 1,
        icon: "CheckCircle2",
        title: "Code review",
        description: "Every change reviewed for quality and maintainability."
      },
      {
        id: 2,
        icon: "TestTube2",
        title: "Automated testing",
        description: "Unit/integration/E2E coverage based on risk profile."
      },
      {
        id: 3,
        icon: "Activity",
        title: "Observability",
        description: "Logging + metrics + alerting baseline for production."
      },
      {
        id: 4,
        icon: "Lock",
        title: "Security checks",
        description: "OWASP controls, secrets hygiene, and vulnerability scanning."
      }
    ],
    securityCallout: {
      badge: "Security posture",
      title: "Secure-by-default engineering",
      description: "Threat modeling, OWASP controls, secrets hygiene, least privilege, and audit-friendly logging—integrated into delivery.",
      tags: [
        "Threat modeling",
        "OWASP controls",
        "CI security checks",
        "Secrets management",
        "Least privilege",
        "Audit logs"
      ],
      buttons: {
        primary: { text: "Security Review Call", show: true },
        secondary: { text: "View Services", show: true }
      }
    }
  },

  deliverables: {
    badge: "Deliverables",
    title: "What you receive",
    subtitle: "Clear artifacts at every stage — so the project remains understandable, transferable, and scalable.",
    items: [
      {
        id: 1,
        title: "Roadmap + Milestones",
        description: "Clear scope, phases, estimates, and delivery checkpoints."
      },
      {
        id: 2,
        title: "Design System + Screens",
        description: "Reusable UI kit and high-fidelity screens aligned to brand."
      },
      {
        id: 3,
        title: "Architecture Blueprint",
        description: "APIs, data model, infra plan, and security baseline."
      },
      {
        id: 4,
        title: "Working Product Increments",
        description: "Demo-ready releases each sprint with changelog updates."
      },
      {
        id: 5,
        title: "QA + Security Reports",
        description: "Testing notes, release gates, and security fixes tracked."
      },
      {
        id: 6,
        title: "Launch Plan + Monitoring",
        description: "Deployment plan, dashboards, and post-launch iteration roadmap."
      }
    ]
  },

  finalCta: {
    badge: "Ready to start?",
    heading: "Let's define scope, de-risk delivery, and ship fast",
    description: "Start with a Discovery Sprint. You'll get a clear plan, architecture direction, and a realistic timeline.",
    buttons: {
      primary: { text: "Start Discovery", show: true },
      secondary: { text: "View Projects", show: true }
    },
    footer: "No obligation • NDA available • We respond within 24 hours"
  }
};

/**
 * Deep merge utility for updating content while preserving new fields
 */
function deepMerge(target, source) {
  const output = { ...target };
  
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          output[key] = source[key];
        } else {
          output[key] = deepMerge(target[key], source[key]);
        }
      } else if (Array.isArray(source[key])) {
        output[key] = source[key];
      } else {
        output[key] = source[key];
      }
    });
  }
  
  return output;
}

function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item);
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

/**
 * Process Content API
 */
export const processContentAPI = {
  getContent: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/content/process`);
      if (!response.ok) throw new Error('Failed to fetch content');
      const data = await response.json();
      return data.content || DEFAULT_PROCESS_CONTENT;
    } catch (err) {
      console.error('Error loading process content:', err);
      return DEFAULT_PROCESS_CONTENT;
    }
  },

  saveContent: async (content) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/process`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content })
      });
      
      if (!response.ok) throw new Error('Failed to save content');
      
      window.dispatchEvent(new CustomEvent('processContentUpdated', { detail: content }));
      return { success: true };
    } catch (err) {
      console.error('Error saving process content:', err);
      return { success: false, error: err.message };
    }
  },

  resetToDefault: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/process`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content: DEFAULT_PROCESS_CONTENT })
      });
      
      if (!response.ok) throw new Error('Failed to reset content');
      
      window.dispatchEvent(new CustomEvent('processContentUpdated', { detail: DEFAULT_PROCESS_CONTENT }));
      return { success: true };
    } catch (err) {
      console.error('Error resetting process content:', err);
      return { success: false, error: err.message };
    }
  },

  exportContent: async () => {
    const content = await processContentAPI.getContent();
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `process-content-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  },

  importContent: async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const content = JSON.parse(e.target.result);
          const result = await processContentAPI.saveContent(content);
          if (result.success) {
            resolve(content);
          } else {
            reject(new Error(result.error));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  }
};
