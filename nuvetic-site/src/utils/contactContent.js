/**
 * Contact Page Content Management
 * - schema defaults
 * - localStorage API + deep merge
 * - import/export/reset
 * - dispatches contactContentUpdated
 */

const STORAGE_KEY = "nuvetic_contact_content";

export const DEFAULT_CONTACT_CONTENT = {
  hero: {
    badge: "Contact",
    title: "Start a project with Nuvetic",
    subtitle: "Tell us what you’re building. We’ll recommend the best approach, scope, and next steps—without fluff.",
    trustPills: ["NDA available", "Security-first mindset", "Clear milestones", "Response within 24 hours"],
  },

  form: {
    title: "Project inquiry",
    subtitle: "Share the basics. The more context you provide, the faster we can propose a clear plan.",
    estimateLabel: "~2 minutes",
    submitText: "Send Inquiry",
    disclaimer:
      "By submitting, you agree we may contact you about this request. We do not sell data. NDA available on request.",
    placeholders: {
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@company.com",
      company: "Acme Inc.",
      goals:
        "What are you building? Who is it for? What does success look like? Any constraints (security/compliance/performance) or existing systems?",
      links: "https://figma.com/...  https://docs.google.com/...  https://yourapp.com",
    },
    selects: {
      projectTypes: [
        "Web App",
        "Mobile App",
        "Desktop App",
        "SaaS Platform",
        "AI Chatbot / RAG",
        "Automation",
        "Security Review",
        "Other",
      ],
      timelines: ["ASAP", "2–4 weeks", "1–2 months", "3–6 months", "Not sure yet"],
      budgets: ["<$25k", "$25k – $50k", "$50k – $100k", "$100k+", "Not sure yet"],
      defaults: {
        projectType: "Web App",
        timeline: "2–4 weeks",
        budget: "$25k – $50k",
      },
    },
  },

  rightColumn: {
    bookingCard: {
      eyebrow: "Fastest option",
      title: "Prefer a quick call?",
      subtitle: "Book a 20–30 minute discovery call. We’ll map your goal → scope → next steps.",
      buttonTitle: "Book Discovery Call",
      buttonSubtitle: "Choose a slot that fits your timezone",
      note: "If you don’t see a slot, send the form—we’ll propose times.",
    },

    nextSteps: {
      title: "What happens next",
      subtitle: "A simple, professional process from first contact to plan.",
      items: [
        { id: 1, title: "We review your request", desc: "A lead engineer evaluates scope, constraints, and feasibility.", icon: "FileText" },
        { id: 2, title: "A 20–30 min discovery call", desc: "We clarify goals, timelines, and technical requirements.", icon: "Calendar" },
        { id: 3, title: "You get a plan", desc: "Timeline, milestones, and a delivery approach tailored to your product.", icon: "CheckCircle2" },
      ],
      responseTimeLabel: "Response time",
      responseTimeText: "We typically respond within 24 hours.",
    },

    contactCard: {
      title: "Contact",
      subtitle: "Reach us directly if you prefer email.",
      email: "hello@nuvetic.com",
      phone: "Available on request",
      location: "Remote worldwide",
      tags: ["Web Apps", "Mobile", "AI", "Automation", "SaaS", "Security"],
      buttonText: "Explore Services",
    },

    clientNote: {
      title: "For startups and enterprise teams",
      subtitle: "We adapt to your workflow—whether you need a full build, a focused sprint, or technical leadership.",
    },
  },

  bottomNote: "Security-sensitive project? We can start under NDA and follow a secure discovery process.",
};

function deepMerge(saved, defaults) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    return saved !== undefined ? saved : defaults;
  }
  const result = { ...defaults };
  for (const key in saved) {
    if (!Object.prototype.hasOwnProperty.call(saved, key)) continue;
    const v = saved[key];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      result[key] = deepMerge(v, defaults[key] || {});
    } else {
      result[key] = v;
    }
  }
  return result;
}

export const contactContentAPI = {
  getContent: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_CONTACT_CONTENT;
      const parsed = JSON.parse(raw);
      return deepMerge(parsed, DEFAULT_CONTACT_CONTENT);
    } catch (e) {
      console.error("Error loading contact content:", e);
      return DEFAULT_CONTACT_CONTENT;
    }
  },

  saveContent: (content) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      window.dispatchEvent(new CustomEvent("contactContentUpdated", { detail: content }));
      return { success: true };
    } catch (e) {
      console.error("Error saving contact content:", e);
      return { success: false, error: e?.message || "Unknown error" };
    }
  },

  resetToDefault: () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CONTACT_CONTENT));
      window.dispatchEvent(new CustomEvent("contactContentUpdated", { detail: DEFAULT_CONTACT_CONTENT }));
      return { success: true };
    } catch (e) {
      console.error("Error resetting contact content:", e);
      return { success: false, error: e?.message || "Unknown error" };
    }
  },

  exportContent: () => {
    try {
      const content = contactContentAPI.getContent();
      const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "contact-content.json";
      a.click();
      URL.revokeObjectURL(url);
      return { success: true };
    } catch (e) {
      console.error("Error exporting contact content:", e);
      return { success: false, error: e?.message || "Unknown error" };
    }
  },

  importContent: (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          const merged = deepMerge(parsed, DEFAULT_CONTACT_CONTENT);
          const res = contactContentAPI.saveContent(merged);
          resolve(res);
        } catch (err) {
          reject({ success: false, error: err?.message || "Invalid JSON" });
        }
      };
      reader.onerror = () => reject({ success: false, error: "File read error" });
      reader.readAsText(file);
    }),
};
