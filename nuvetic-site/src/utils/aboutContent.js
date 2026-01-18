/**
 * About Content Management
 * - Default content schema for About page
 * - localStorage API with deep merge for schema updates
 */

const STORAGE_KEY = 'nuvetic_about_content';

export const DEFAULT_ABOUT_CONTENT = {
  hero: {
    badge: "About Nuvetic",
    title: "A product engineering studio built for serious delivery",
    subtitle: "We design and build secure, scalable software across web, mobile, desktop, automation, and AI—delivered with clarity, discipline, and measurable outcomes.",
    buttons: {
      primary: { text: "Book a Strategy Call", show: true },
      secondary: { text: "View Projects", show: true }
    },
    trustPills: [
      "Clear milestones",
      "Security-first mindset",
      "Weekly demos",
      "NDA available"
    ]
  },

  stats: [
    { id: 1, value: "50+", label: "Products & systems delivered" },
    { id: 2, value: "99.9%", label: "Uptime-minded delivery" },
    { id: 3, value: "24h", label: "Average response time" },
    { id: 4, value: "NDA", label: "Available on request" }
  ],

  story: {
    badge: "Why we exist",
    title: "Premium engineering, without the agency chaos",
    paragraphs: [
      "Nuvetic was created to help teams ship software that stays stable as it grows—products that scale technically and commercially.",
      "We work with founders, SMEs, and enterprise teams who care about quality: performance, security, reliability, and UX that feels premium.",
      "Our promise is simple: clear delivery, measurable progress, and engineering discipline from day one."
    ],
    tags: ["Web", "Mobile", "Desktop", "Automation", "AI", "Security"]
  },

  values: [
    {
      id: 1,
      title: "Engineering Integrity",
      description: "We recommend what's right for the product—even when it's not the easiest path.",
      icon: "Layers"
    },
    {
      id: 2,
      title: "Radical Clarity",
      description: "Clear scope, clear milestones, clear communication. No black boxes and no surprises.",
      icon: "Sparkles"
    },
    {
      id: 3,
      title: "Security by Default",
      description: "Threat-aware engineering with OWASP-aligned practices and disciplined releases.",
      icon: "Shield"
    },
    {
      id: 4,
      title: "Performance Matters",
      description: "Speed and reliability are features. We build systems users trust and enjoy using.",
      icon: "Gauge"
    }
  ],

  leadership: {
    badge: "Leadership",
    title: "Leadership team",
    subtitle: "A hands-on team that leads delivery, sets engineering standards, and stays close to outcomes.",
    members: [
      {
        id: 1,
        name: "Founder / CEO",
        role: "Founder & Chief Executive Officer",
        bio: "Leads product direction, client partnerships, and delivery standards. Focused on building a premium engineering culture with measurable outcomes.",
        image: "",
        linkedin: "#",
        github: "#"
      },
      {
        id: 2,
        name: "CTO",
        role: "Chief Technology Officer",
        bio: "Owns architecture, engineering quality, and scalability patterns across web, mobile, and platform systems.",
        image: "",
        linkedin: "#",
        github: "#"
      },
      {
        id: 3,
        name: "Head of Product",
        role: "Product Strategy & UX",
        bio: "Turns business goals into product clarity—flows, UI, and roadmap. Ensures the build aligns with real user value.",
        image: "",
        linkedin: "#",
        github: "#"
      },
      {
        id: 4,
        name: "Security Lead",
        role: "Application Security & DevSecOps",
        bio: "Threat modeling, OWASP baselines, secure SDLC and deployment gates. Keeps products stable and resilient.",
        image: "",
        linkedin: "#",
        github: "#"
      }
    ]
  },

  team: {
    badge: "Team",
    title: "Meet the team",
    subtitle: "Specialists across engineering, AI, DevOps, and quality—focused on building production-grade systems.",
    members: [
      { id: 1, name: "Lead Frontend Engineer", role: "UI Systems & Performance", image: "" },
      { id: 2, name: "Lead Backend Engineer", role: "APIs, Databases & Scalability", image: "" },
      { id: 3, name: "Mobile Lead", role: "iOS / Android Delivery", image: "" },
      { id: 4, name: "AI Engineer", role: "RAG, Agents & Evaluation", image: "" },
      { id: 5, name: "DevOps Engineer", role: "CI/CD, Infra & Monitoring", image: "" },
      { id: 6, name: "QA Engineer", role: "Testing Strategy & Release Gates", image: "" }
    ]
  },

  careers: {
    badge: "Careers",
    title: "Work with Nuvetic",
    subtitle: "If you care about quality, clean engineering, and professional delivery—we'd love to hear from you.",
    pitch: {
      title: "Open to exceptional talent",
      description: "We hire for ownership, clarity, and craftsmanship. If you enjoy building systems that last, you'll fit in.",
      benefits: [
        "Remote-friendly collaboration",
        "Engineering-first culture",
        "Documentation + clean handoff",
        "Security & quality discipline",
        "Opportunity to lead",
        "High-impact products"
      ],
      hiringNote: {
        label: "Hiring note",
        text: "You can apply even if you don't match every requirement. Strong projects and clear thinking matter more."
      }
    },
    form: {
      title: "Apply / Job placement",
      description: "Fill the form and share your CV/portfolio link. We'll reply if there's a match.",
      footer: "We reply if there's a match. We respect your privacy."
    }
  },

  finalCta: {
    badge: "Want to work with us as a client?",
    heading: "Let's build something scalable and secure",
    description: "Tell us what you're building. We'll propose a clear plan, timeline, and delivery approach.",
    buttons: {
      primary: { text: "Book a Strategy Call", show: true },
      secondary: { text: "Explore Services", show: true }
    },
    footer: "No obligation • NDA available • We respond within 24 hours"
  }
};

/**
 * Deep merge helper
 * Recursively merges user data with defaults
 */
function deepMerge(saved, defaults) {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
    return saved !== undefined ? saved : defaults;
  }
  
  const result = { ...defaults };
  for (const key in saved) {
    if (saved.hasOwnProperty(key)) {
      if (typeof saved[key] === 'object' && !Array.isArray(saved[key]) && saved[key] !== null) {
        result[key] = deepMerge(saved[key], defaults[key] || {});
      } else {
        result[key] = saved[key];
      }
    }
  }
  return result;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const aboutContentAPI = {
  getContent: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/content/about`);
      if (!response.ok) throw new Error('Failed to fetch content');
      const data = await response.json();
      return data.content || DEFAULT_ABOUT_CONTENT;
    } catch (err) {
      console.error('Error loading about content:', err);
      return DEFAULT_ABOUT_CONTENT;
    }
  },

  saveContent: async (content) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/about`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content })
      });
      
      if (!response.ok) throw new Error('Failed to save content');
      
      const data = await response.json();
      window.dispatchEvent(new CustomEvent('aboutContentUpdated', { detail: content }));
      return { success: true, data };
    } catch (err) {
      console.error('Error saving about content:', err);
      return { success: false, error: err.message };
    }
  },

  resetToDefault: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/about`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content: DEFAULT_ABOUT_CONTENT })
      });
      
      if (!response.ok) throw new Error('Failed to reset content');
      
      window.dispatchEvent(new CustomEvent('aboutContentUpdated', { detail: DEFAULT_ABOUT_CONTENT }));
      return { success: true };
    } catch (err) {
      console.error('Error resetting about content:', err);
      return { success: false, error: err.message };
    }
  },

  exportContent: async () => {
    try {
      const content = await aboutContentAPI.getContent();
      const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'about-content.json';
      a.click();
      URL.revokeObjectURL(url);
      return { success: true };
    } catch (err) {
      console.error('Error exporting about content:', err);
      return { success: false, error: err.message };
    }
  },

  importContent: async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const content = JSON.parse(e.target.result);
          const result = await aboutContentAPI.saveContent(content);
          resolve(result);
        } catch (err) {
          console.error('Error importing about content:', err);
          reject({ success: false, error: err.message });
        }
      };
      reader.onerror = () => reject({ success: false, error: 'File read error' });
      reader.readAsText(file);
    });
  }
};
