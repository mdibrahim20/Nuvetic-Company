// utils/chatbotContent.js
/**
 * Chatbot Content Management (DESIGN/CONTENT ONLY)
 * - Default schema for chatbot UI + scripted playbooks
 * - localStorage API with deep merge for schema updates
 */

const STORAGE_KEY = "nuvetic_chatbot_content";

export const DEFAULT_CHATBOT_CONTENT = {
  ui: {
    brand: {
      avatarLetter: "N",
      name: "Nuvetic Assistant",
      statusText: "Online",
      statusDot: true
    },
    toggleButton: {
      show: true
    },
    window: {
      width: 400,
      height: 520
    },
    theme: {
      headerGradient: "from-indigo-900/50 to-purple-900/50",
      accentGradient: "from-indigo-600 to-purple-600"
    },
    labels: {
      inputPlaceholder: "Type your message...",
      typingLabel: "Typing...",
      closeAria: "Close",
      sendAria: "Send"
    }
  },

  behavior: {
    showTypingIndicator: true,
    typingDelayMs: 900
  },

  onboarding: {
    welcomeMessage: "Hi there! Looking to build scalable software? 👋",
    quickReplies: [
      "Web App",
      "AI / RAG",
      "Security Review",
      "Pricing",
      "Timeline"
    ]
  },

  // Scripted playbooks (design-only; your future engine can map keywords -> intent)
  playbooks: [
    {
      id: "pricing",
      title: "Pricing",
      keywords: ["price", "pricing", "cost", "budget", "rate"],
      responses: [
        "We typically scope work into clear milestones and pricing depends on complexity, security/compliance, and timeline.",
        "If you share your rough timeline + budget range, I can recommend the best approach."
      ],
      quickReplies: ["<$25k", "$25k–$50k", "$50k–$100k", "$100k+", "Not sure"]
    },
    {
      id: "timeline",
      title: "Timeline",
      keywords: ["timeline", "asap", "weeks", "months", "deadline"],
      responses: [
        "Got it — timelines usually depend on scope and integrations.",
        "What’s your target launch window?"
      ],
      quickReplies: ["ASAP", "2–4 weeks", "1–2 months", "3–6 months", "Not sure"]
    },
    {
      id: "services",
      title: "Services",
      keywords: ["services", "what do you do", "help with", "build"],
      responses: [
        "We help teams ship high-quality products: web/mobile apps, SaaS platforms, AI/RAG, automation, and security reviews.",
        "What are you building right now?"
      ],
      quickReplies: ["Web App", "SaaS", "AI / RAG", "Automation", "Security"]
    }
  ],

  ctas: {
    primary: { label: "Book Discovery Call", action: "CONTACT" },
    secondary: { label: "Explore Work", action: "WORK" }
  }
};

/**
 * Deep merge helper
 * Recursively merges user data with defaults
 */
function deepMerge(saved, defaults) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    return saved !== undefined ? saved : defaults;
  }

  const result = { ...defaults };
  for (const key in saved) {
    if (Object.prototype.hasOwnProperty.call(saved, key)) {
      if (
        typeof saved[key] === "object" &&
        !Array.isArray(saved[key]) &&
        saved[key] !== null
      ) {
        result[key] = deepMerge(saved[key], defaults[key] || {});
      } else {
        result[key] = saved[key];
      }
    }
  }
  return result;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const chatbotContentAPI = {
  getContent: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/content/chatbot`);
      if (!response.ok) throw new Error('Failed to fetch content');
      const data = await response.json();
      return data.content || DEFAULT_CHATBOT_CONTENT;
    } catch (err) {
      console.error("Error loading chatbot content:", err);
      return DEFAULT_CHATBOT_CONTENT;
    }
  },

  saveContent: async (content) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/chatbot`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content })
      });
      
      if (!response.ok) throw new Error('Failed to save content');
      
      window.dispatchEvent(new CustomEvent("chatbotContentUpdated", { detail: content }));
      return { success: true };
    } catch (err) {
      console.error("Error saving chatbot content:", err);
      return { success: false, error: err.message };
    }
  },

  resetToDefault: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/chatbot`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content: DEFAULT_CHATBOT_CONTENT })
      });
      
      if (!response.ok) throw new Error('Failed to reset content');
      
      window.dispatchEvent(
        new CustomEvent("chatbotContentUpdated", { detail: DEFAULT_CHATBOT_CONTENT })
      );
      return { success: true };
    } catch (err) {
      console.error("Error resetting chatbot content:", err);
      return { success: false, error: err.message };
    }
  },

  exportContent: async () => {
    try {
      const content = await chatbotContentAPI.getContent();
      const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "chatbot-content.json";
      a.click();
      URL.revokeObjectURL(url);
      return { success: true };
    } catch (err) {
      console.error("Error exporting chatbot content:", err);
      return { success: false, error: err.message };
    }
  },

  importContent: async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const content = JSON.parse(e.target.result);
          const result = await chatbotContentAPI.saveContent(content);
          resolve(result);
        } catch (err) {
          console.error("Error importing chatbot content:", err);
          reject({ success: false, error: err.message });
        }
      };
      reader.onerror = () => reject({ success: false, error: "File read error" });
      reader.readAsText(file);
    });
  }
};
