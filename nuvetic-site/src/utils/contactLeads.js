/**
 * Contact Leads (Inquiry) Management
 * - localStorage CRUD + schema-safe deep merge
 * - import/export/reset
 */

const STORAGE_KEY = "nuvetic_contact_leads_v1";

export const DEFAULT_CONTACT_LEADS = {
  meta: {
    updatedAt: new Date().toISOString(),
    version: 1,
  },

  // Status values: "new" | "responded" | "archived"
  leads: [
    {
      id: "LD-1001",
      createdAt: "2026-01-05T09:14:00.000Z",
      status: "new",
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@acme.com",
      company: "Acme Inc.",
      projectType: "AI Chatbot / RAG",
      timeline: "1–2 months",
      budget: "$50k – $100k",
      goals:
        "We need a RAG assistant for internal policy + support docs, with permissions per department. Need evals + monitoring.",
      links: "https://figma.com/file/xxx https://docs.google.com/document/d/yyy",
      tags: ["AI", "RAG", "Enterprise"],
      notes: "",
      respondedAt: "",
      assignee: "Unassigned",
    },
  ],

  ui: {
    lastFilters: {
      status: "all",
      projectType: "all",
      query: "",
    },
  },
};

function deepMerge(saved, defaults) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    return saved !== undefined ? saved : defaults;
  }
  const result = { ...defaults };
  for (const k in saved) {
    if (!Object.prototype.hasOwnProperty.call(saved, k)) continue;
    const v = saved[k];
    const dv = defaults[k];

    if (v && typeof v === "object" && !Array.isArray(v)) {
      result[k] = deepMerge(v, dv || {});
    } else {
      result[k] = v;
    }
  }
  return result;
}

const emit = (detail) => {
  window.dispatchEvent(new CustomEvent("contactLeadsUpdated", { detail }));
};

const randomId = () => `LD-${Math.floor(1000 + Math.random() * 9000)}`;

export const contactLeadsAPI = {
  getStore: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_CONTACT_LEADS;
      const parsed = JSON.parse(raw);
      return deepMerge(parsed, DEFAULT_CONTACT_LEADS);
    } catch (e) {
      console.error("contactLeadsAPI.getStore error:", e);
      return DEFAULT_CONTACT_LEADS;
    }
  },

  saveStore: (store) => {
    try {
      const next = {
        ...store,
        meta: { ...store.meta, updatedAt: new Date().toISOString() },
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      emit(next);
      return { success: true };
    } catch (e) {
      console.error("contactLeadsAPI.saveStore error:", e);
      return { success: false, error: e?.message || "Unknown error" };
    }
  },

  resetToDefault: () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CONTACT_LEADS));
      emit(DEFAULT_CONTACT_LEADS);
      return { success: true };
    } catch (e) {
      console.error("contactLeadsAPI.resetToDefault error:", e);
      return { success: false, error: e?.message || "Unknown error" };
    }
  },

  exportJSON: () => {
    try {
      const data = contactLeadsAPI.getStore();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "contact-leads.json";
      a.click();
      URL.revokeObjectURL(url);
      return { success: true };
    } catch (e) {
      console.error("contactLeadsAPI.exportJSON error:", e);
      return { success: false, error: e?.message || "Unknown error" };
    }
  },

  importJSON: (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          const merged = deepMerge(parsed, DEFAULT_CONTACT_LEADS);
          const res = contactLeadsAPI.saveStore(merged);
          resolve(res);
        } catch (e) {
          reject({ success: false, error: e?.message || "Invalid JSON file" });
        }
      };
      reader.onerror = () => reject({ success: false, error: "File read error" });
      reader.readAsText(file);
    }),

  addLead: (lead) => {
    const store = contactLeadsAPI.getStore();
    const next = {
      ...store,
      leads: [
        {
          id: randomId(),
          createdAt: new Date().toISOString(),
          status: "new",
          tags: [],
          notes: "",
          respondedAt: "",
          assignee: "Unassigned",
          ...lead,
        },
        ...store.leads,
      ],
    };
    return contactLeadsAPI.saveStore(next);
  },

  /**
   * Convenience: map your ContactPage form payload to a lead
   */
  addLeadFromForm: (form) => {
    const safe = (x) => (typeof x === "string" ? x.trim() : "");
    const lead = {
      firstName: safe(form.firstName),
      lastName: safe(form.lastName),
      email: safe(form.email),
      company: safe(form.company),
      projectType: safe(form.projectType),
      timeline: safe(form.timeline),
      budget: safe(form.budget),
      goals: safe(form.goals),
      links: safe(form.links),
      tags: [], // optional: auto-tag logic if you want
    };
    return contactLeadsAPI.addLead(lead);
  },

  updateLead: (id, patch) => {
    const store = contactLeadsAPI.getStore();
    const next = {
      ...store,
      leads: store.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    };
    return contactLeadsAPI.saveStore(next);
  },
};
