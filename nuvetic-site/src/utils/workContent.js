/**
 * Work Page Content Schema
 * Dynamic content management for WorkPage.jsx
 */

export const DEFAULT_WORK_CONTENT = {
  // Hero Section
  hero: {
    badge: "Projects",
    title: "Project Showcase",
    subtitle: "Explore our complete work library. Filter by platform, industry, or keywords to find relevant examples."
  },

  // Filter Options
  filters: {
    types: ["All", "Web", "Mobile", "AI", "Security"],
    industries: ["All", "Banking", "FinTech", "Healthcare", "Logistics", "E-commerce", "Enterprise"],
    sortOptions: ["Newest", "Oldest", "A-Z"]
  },

  // Projects
  projects: [
    {
      id: "p1",
      title: "Fintech Core Migration",
      type: "Web",
      industry: "Banking",
      year: 2025,
      stat: "40% cost reduction",
      color: "from-blue-600 to-indigo-600",
      url: "https://example.com",
      summary: "Modernized a legacy core into modular services with a faster release cycle.",
      problem: "Legacy services caused high infrastructure cost, slow releases, and fragile deployments.",
      outcome: "Reduced monthly spend and improved release velocity with CI/CD and observability.",
      stack: ["Next.js", "Node", "PostgreSQL", "Redis", "RBAC", "Observability"]
    },
    {
      id: "p2",
      title: "HealthAI Diagnostics",
      type: "AI",
      industry: "Healthcare",
      year: 2025,
      stat: "99.2% accuracy",
      color: "from-emerald-600 to-teal-600",
      url: "https://example.com",
      summary: "Deployed an AI workflow with validation, monitoring, and guardrails.",
      problem: "Clinicians needed faster screening with reliable predictions and strict validation.",
      outcome: "Production-ready model pipeline with eval harness and monitoring.",
      stack: ["MLOps", "Pipelines", "Monitoring", "Validation", "Dashboards"]
    },
    {
      id: "p3",
      title: "Logistics Flow SaaS",
      type: "Web",
      industry: "Logistics",
      year: 2024,
      stat: "2.5s load time",
      color: "from-purple-600 to-pink-600",
      url: "https://example.com",
      summary: "Improved adoption with faster UI and simplified workflows for field teams.",
      problem: "Slow UI and brittle workflows reduced adoption and increased support tickets.",
      outcome: "Performance tuning + UX refactor to simplify daily operations.",
      stack: ["SaaS", "Multi-tenant", "Caching", "CI/CD", "PostgreSQL"]
    },
    {
      id: "p4",
      title: "Crypto Wallet Mobile",
      type: "Mobile",
      industry: "FinTech",
      year: 2024,
      stat: "50k+ users",
      color: "from-orange-500 to-red-500",
      url: "https://example.com",
      summary: "A secure, fast wallet app with native-feel UX and safe key handling patterns.",
      problem: "Users needed smooth UX with strict security, storage, and crash-free performance.",
      outcome: "Shipped a polished app with secure storage patterns and monitoring.",
      stack: ["Swift", "Kotlin", "Security", "Analytics", "Crash monitoring"]
    },
    {
      id: "p5",
      title: "Retail Auto-Bidding",
      type: "AI",
      industry: "E-commerce",
      year: 2025,
      stat: "15% revenue lift",
      color: "from-cyan-500 to-blue-500",
      url: "https://example.com",
      summary: "Automated decisioning with guardrails, reporting, and measurable revenue lift.",
      problem: "Manual bidding couldn't react fast enough to demand and inventory signals.",
      outcome: "Rules + ML decisioning with safe limits, audit logs, and dashboards.",
      stack: ["Forecasting", "Automation", "Dashboards", "A/B testing"]
    },
    {
      id: "p6",
      title: "Secure Chat Protocol",
      type: "Security",
      industry: "Enterprise",
      year: 2025,
      stat: "Zero breaches",
      color: "from-slate-600 to-gray-600",
      url: "https://example.com",
      summary: "Designed a hardened messaging layer with secure release pipeline and verification.",
      problem: "Sensitive communication required strict security posture and audit-friendly design.",
      outcome: "Threat modeling + OWASP mapping + CI security checks reduced risk significantly.",
      stack: ["Threat modeling", "OWASP", "Hardening", "SAST/DAST", "CI gates"]
    }
  ],

  // CTA Section
  cta: {
    badge: "Want your project showcased here next?",
    heading: "Let's build something production-grade",
    description: "Share your goal and constraints. We'll propose a clear approach, timeline, and delivery plan—without fluff.",
    buttons: {
      primary: { text: "Book a Strategy Call", show: true },
      secondary: { text: "Explore Services", show: true }
    },
    footer: "No obligation • NDA available • We respond within 24 hours"
  }
};

/**
 * Deep merge utility - recursively merges source into target
 * Used to preserve existing user data while adding new default fields
 */
function deepMerge(target, source) {
  const output = { ...target };
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = deepMerge(target[key] || {}, source[key]);
    } else if (!(key in target)) {
      output[key] = source[key];
    }
  }
  
  return output;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

/**
 * Content API for Work page - Laravel Backend
 */
export const workContentAPI = {
  /**
   * Get content from API
   */
  async getContent() {
    try {
      const response = await fetch(`${API_BASE_URL}/content/work`);
      if (!response.ok) throw new Error('Failed to fetch content');
      const data = await response.json();
      return data.content || DEFAULT_WORK_CONTENT;
    } catch (error) {
      console.error('Error loading work content:', error);
      return DEFAULT_WORK_CONTENT;
    }
  },

  /**
   * Save complete content object
   */
  async updateContent(content) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/work`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content })
      });
      
      if (!response.ok) throw new Error('Failed to update content');
      return true;
    } catch (error) {
      console.error('Error saving work content:', error);
      return false;
    }
  },

  /**
   * Update a specific section
   */
  async updateSection(sectionKey, sectionData) {
    const current = await this.getContent();
    current[sectionKey] = sectionData;
    return this.updateContent(current);
  },

  /**
   * Reset to default content
   */
  async resetToDefaults() {
    return this.updateContent(DEFAULT_WORK_CONTENT);
  },

  /**
   * Export content as JSON
   */
  async exportContent() {
    const content = await this.getContent();
    return JSON.stringify(content, null, 2);
  },

  /**
   * Import content from JSON string
   */
  async importContent(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      return this.updateContent(parsed);
    } catch (error) {
      console.error('Error importing work content:', error);
      return false;
    }
  }
};

// For Laravel backend integration (future):
/*
export const workContentAPI = {
  async getContent() {
    const response = await fetch('/api/work-content');
    return response.json();
  },
  
  async updateContent(content) {
    const response = await fetch('/api/work-content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(content)
    });
    return response.ok;
  },
  
  // ... other methods
};
*/
