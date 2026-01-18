// src/utils/settingsContent.js

const STORAGE_KEY = "nuvetic_settings_v1";

const DEFAULTS = {
  general: {
    siteName: "Nuvetic",
    siteDescription: "Premium Software Engineering Studio",
    logoUrl: "/assets/logo-white.svg",
    faviconUrl: "/assets/favicon.ico",
    maintenanceMode: false,
  },

  navbar: {
    links: [
      { id: 1, label: "Services", page: "SERVICES", visible: true },
      { id: 2, label: "Work", page: "WORK", visible: true },
      { id: 3, label: "Process", page: "PROCESS", visible: true },
      { id: 4, label: "About", page: "ABOUT", visible: true },
      { id: 5, label: "Insights", page: "INSIGHTS", visible: true },
    ],
    ctaButton: {
      text: "Book a Call",
      page: "CONTACT",
      enabled: true,
    },
  },

  footer: {
    description:
      "Nuvetic is a premium software engineering studio building secure, scalable systems across web, mobile, SaaS, automation, and AI.",
    trustItems: [
      { id: 1, icon: "ShieldCheck", label: "Security-first delivery" },
      { id: 2, icon: "FileText", label: "NDA available" },
      { id: 3, icon: "Clock", label: "24h response time" },
    ],
    contact: {
      address: "San Francisco, CA 94102",
      addressNote: "Serving clients worldwide",
      email: "hello@nuvetic.com",
      phone: "+1 (415) 555-1234",
    },
    services: [
      "Web Applications",
      "Mobile Apps (iOS / Android)",
      "Desktop Applications",
      "SaaS Engineering",
      "AI & LLM Systems",
      "Automation & Integrations",
      "Security Engineering",
    ],
    cta: {
      title: "Start a Project",
      text:
        "Have an idea or system to build? We’ll help define scope, architecture, and delivery—without obligation.",
      buttonText: "Book a Strategy Call",
      subText: "Discovery-first • Secure delivery • Clear milestones",
      page: "CONTACT",
    },
    copyrightText: "© 2026 Nuvetic. All rights reserved.",
    socialLinks: [
      { id: 1, platform: "LinkedIn", url: "https://linkedin.com/company/nuvetic" },
      { id: 2, platform: "Twitter", url: "https://twitter.com/nuvetic" },
      { id: 3, platform: "Github", url: "https://github.com/nuvetic" },
    ],
  },

  integrations: {
    chatbot: {
      enabled: true,
      provider: "openai", // openai | intercom | custom | script
      config: {
        apiKey: "sk-........................",
        model: "gpt-4-turbo",
        scriptTag: "",
        webhookUrl: "",
      },
      welcomeMessage: "Hi there! Looking to build scalable software? 👋",
      primaryColor: "#4f46e5",
    },
    analytics: {
      googleAnalyticsId: "G-XXXXXXXXXX",
      clarityId: "",
    },
  },

  email: {
    adminEmail: "hello@nuvetic.com",
    smtpHost: "smtp.postmarkapp.com",
    smtpPort: "587",
    smtpUser: "pm_api_token",
    smtpSecure: true,
  },
};

// shallow merge is enough for our structure, but we’ll do a simple deep merge for safety.
function isObject(v) {
  return v && typeof v === "object" && !Array.isArray(v);
}

function deepMerge(base, patch) {
  if (!isObject(base) || !isObject(patch)) return patch ?? base;
  const out = { ...base };
  for (const key of Object.keys(patch)) {
    const b = base[key];
    const p = patch[key];
    out[key] = isObject(b) && isObject(p) ? deepMerge(b, p) : p;
  }
  return out;
}

function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const settingsContentAPI = {
  getDefaults() {
    return DEFAULTS;
  },

  async getContent() {
    try {
      const response = await fetch(`${API_BASE_URL}/settings`);
      if (!response.ok) throw new Error('Failed to fetch settings');
      const data = await response.json();
      
      // Merge all settings into one object
      const merged = { ...DEFAULTS };
      data.forEach(setting => {
        merged[setting.setting_key] = setting.content;
      });
      
      return merged;
    } catch (error) {
      console.error('Error loading settings:', error);
      return DEFAULTS;
    }
  },

  async saveContent(content) {
    try {
      // Save each setting section separately
      const sections = ['general', 'navbar', 'footer', 'integrations', 'email'];
      const promises = sections.map(async (section) => {
        if (content[section]) {
          const response = await fetch(`${API_BASE_URL}/admin/settings/${section}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({ content: content[section] })
          });
          
          if (!response.ok) throw new Error(`Failed to save ${section} settings`);
        }
      });
      
      await Promise.all(promises);

      // broadcast for Navbar/Footer/etc to update live
      window.dispatchEvent(
        new CustomEvent("settingsContentUpdated", { detail: content })
      );

      return { success: true };
    } catch (error) {
      console.error('Error saving settings:', error);
      return { success: false, error: error.message };
    }
  },

  async reset() {
    try {
      await this.saveContent(DEFAULTS);
      
      window.dispatchEvent(
        new CustomEvent("settingsContentUpdated", { detail: DEFAULTS })
      );

      return DEFAULTS;
    } catch (error) {
      console.error('Error resetting settings:', error);
      return DEFAULTS;
    }
  },
};
