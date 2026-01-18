/**
 * Insights Content Management
 * - Default content schema for Insights page
 * - localStorage API with deep merge for schema updates
 */

const STORAGE_KEY = "nuvetic_insights_content";

export const DEFAULT_INSIGHTS_CONTENT = {
  hero: {
    badge: "Insights",
    title: "A formal knowledge hub for modern product building",
    subtitle:
      "Short, practical engineering reads—focused on scaling, security, AI delivery, and performance. Built for decision-makers and builders.",
    buttons: {
      primary: { text: "Talk to Our Team", show: true },
      secondary: { text: "View Projects", show: true },
    },
  },

  tracks: [
    {
      id: 1,
      title: "Startup-to-Scale Playbook",
      description: "Architecture and delivery patterns that prevent rewrites.",
      items: ["Service boundaries", "Observability", "Database scaling", "Cost control"],
      icon: "Layers",
    },
    {
      id: 2,
      title: "AI in Production",
      description: "RAG, evaluation, safety, and maintainable AI shipping.",
      items: ["RAG vs fine-tuning", "Guardrails", "Monitoring", "Quality metrics"],
      icon: "Cpu",
    },
    {
      id: 3,
      title: "Security Baselines",
      description: "Zero-trust patterns and practical hardening checklists.",
      items: ["OWASP controls", "Least privilege", "Audit logs", "Release gates"],
      icon: "Shield",
    },
  ],

  posts: [
    {
      id: 1,
      slug: "rest-to-grpc",
      title: "Why we migrated from REST to gRPC",
      category: "Architecture",
      date: "Oct 24, 2025",
      readTime: "8 min",
      excerpt:
        "When latency, contracts, and service boundaries start to matter, gRPC becomes a practical upgrade. Here's what changed in our stack and why.",
      icon: "Layers",
      badge: "Systems",
      featured: false,
      image: "", // ✅ NEW (optional cover image)
      content: `<h3>The Latency Bottleneck</h3>
<p>As our microservices mesh grew beyond 50 services, the overhead of JSON serialization and HTTP/1.1 connection handshakes started to compound. Our p99 latency for complex requests involving multiple hops was hitting 800ms—unacceptable for a realtime fintech dashboard.</p>
<h3>Enter Protocol Buffers</h3>
<p>We chose gRPC primarily for the strict typing provided by Protocol Buffers. Unlike OpenApi (Swagger) specs which can drift from implementation, Proto files serve as the single source of truth.</p>
<ul class="list-disc pl-5 space-y-2 my-4">
   <li><strong>Binary Serialization:</strong> Protobuf messages are 30-40% smaller than equivalent JSON.</li>
   <li><strong>Multiplexing:</strong> HTTP/2 allows multiple requests over a single TCP connection, eliminating the head-of-line blocking problem.</li>
   <li><strong>Code Generation:</strong> We auto-generate SDKs for our Frontend (TypeScript) and Backend (Go/Python) services directly from .proto definitions.</li>
</ul>
<h3>The Results</h3>
<p>After a 3-month migration of our core transaction layer, we observed a <strong>300ms reduction</strong> in p99 latency and a 40% reduction in inter-service bandwidth costs.</p>`,
    },
    {
      id: 2,
      slug: "rag-vs-finetuning",
      title: "RAG vs Fine-tuning: Choosing the right LLM strategy",
      category: "AI Engineering",
      date: "Nov 12, 2025",
      readTime: "12 min",
      excerpt:
        "A pragmatic guide to selecting RAG, fine-tuning, or hybrid strategies—based on cost, quality, security, and maintainability.",
      icon: "Cpu",
      badge: "AI",
      featured: true,
      image: "",
      content: `<h3>The Context Dilemma</h3>
<p>Clients often ask us: <em>"Should we train our own model?"</em> The answer is almost always <strong>no</strong>. Training is expensive, slow, and creates a static artifact that becomes obsolete immediately.</p>
<h3>Retrieval-Augmented Generation (RAG)</h3>
<p>RAG connects a frozen LLM (like GPT-4 or Claude) to your live data. It is superior for:</p>
<ul class="list-disc pl-5 space-y-2 my-4">
   <li><strong>Freshness:</strong> The model knows about data created 5 seconds ago.</li>
   <li><strong>Citations:</strong> The model can point to the specific document it used to generate the answer.</li>
   <li><strong>Security:</strong> Permissions can be enforced at the retrieval step (ACLs).</li>
</ul>
<h3>When to Fine-Tune?</h3>
<p>Fine-tuning is for <strong>style</strong> and <strong>format</strong>, not facts. Use it when you need the model to speak in a specific brand voice, output complex JSON structures reliably, or follow obscure internal protocols.</p>
<h3>Our Hybrid Approach</h3>
<p>For Nuvetic Enterprise clients, we typically implement a hybrid architecture: A small, fine-tuned model (Llama 3 8B) for routing and formatting, calling upon a RAG pipeline for factual retrieval.</p>`,
    },
    {
      id: 3,
      slug: "zero-trust-saas",
      title: "The Zero-Trust SaaS Checklist",
      category: "Security",
      date: "Dec 05, 2025",
      readTime: "6 min",
      excerpt:
        "A security-first checklist for SaaS builders: identity, least privilege, data access, logging, secure defaults, and release gates.",
      icon: "Shield",
      badge: "Security",
      featured: false,
      image: "",
      content: `<h3>Trust No One, Verify Everything</h3>
<p>Perimeter security is dead. In a modern Kubernetes environment, we assume the network is hostile. Here is the checklist we apply to every SaaS MVP we build.</p>
<h3>1. Identity & Access</h3>
<p>We enforce MFA strictly and use short-lived tokens. Service-to-service communication is authenticated via mTLS (using Istio or Linkerd), ensuring that Service A cannot talk to Service B unless explicitly allowed.</p>
<h3>2. Database Security</h3>
<p>Data is encrypted at rest (AES-256) and in transit. But more importantly, we implement <strong>Row Level Security (RLS)</strong> at the database layer (Postgres). This ensures that even if an API endpoint has a bug, a tenant can physically never query another tenant's rows.</p>
<h3>3. Supply Chain Security</h3>
<p>We sign all container images using Cosign and scan them for vulnerabilities in the CI/CD pipeline before they ever reach the production cluster.</p>`,
    },
    {
      id: 4,
      slug: "nextjs-edge-optimization",
      title: "Optimizing Next.js for Vercel Edge",
      category: "Frontend",
      date: "Dec 18, 2025",
      readTime: "5 min",
      excerpt: "Practical performance wins: caching, routing patterns, bundling, and edge-friendly architecture decisions for fast UX.",
      icon: "Globe",
      badge: "Performance",
      featured: false,
      image: "",
      content: `<h3>Moving Logic to the Edge</h3>
<p>Server-Side Rendering (SSR) is great for SEO, but if your server is in Virginia and your user is in Tokyo, latency is unavoidable. Edge middleware allows us to run logic closer to the user.</p>
<h3>Critical Optimizations</h3>
<ul class="list-disc pl-5 space-y-2 my-4">
   <li><strong>Stale-While-Revalidate:</strong> We aggressively cache marketing pages while revalidating in the background.</li>
   <li><strong>Image Optimization:</strong> Using correct 'sizes' attributes prevents layout shift and reduces bandwidth by up to 80% on mobile.</li>
   <li><strong>Bundle Splitting:</strong> We use dynamic imports for heavy components (charts, maps) so the initial hydration remains under 50kb.</li>
</ul>`,
    },
    {
      id: 5,
      slug: "postgres-10tb",
      title: "Scaling Postgres to 10TB+",
      category: "Database",
      date: "Jan 02, 2026",
      readTime: "10 min",
      excerpt:
        "What breaks first at scale: storage, vacuum, indexing strategy, partitioning, and operational monitoring—explained with real patterns.",
      icon: "TrendingUp",
      badge: "Scaling",
      featured: false,
      image: "",
      content: `<h3>The Vacuum Problem</h3>
<p>Postgres uses MVCC (Multi-Version Concurrency Control). When you update a row, it doesn't overwrite it; it creates a new version. The old version ("dead tuple") must be cleaned up by the autovacuum process. At 10TB, default autovacuum settings will fail, leading to table bloat and performance degradation.</p>
<h3>Partitioning Strategy</h3>
<p>We switched to <strong>declarative partitioning</strong> based on time (monthly partitions for logs) and tenant ID (hash partitioning for core data). This allows us to drop old data instantly by detaching a partition, rather than running expensive DELETE operations.</p>
<h3>Index Hygiene</h3>
<p>Unused indexes slow down writes significantly. We implemented a weekly automated audit using <code>pg_stat_user_indexes</code> to identify and remove indexes that weren't being used by the query planner.</p>`,
    },
  ],

  newsletter: {
    title: "Get one practical insight per week",
    description: "Short notes on scaling, security, AI delivery, and performance—written for builders and decision-makers.",
    placeholder: "you@email.com",
    buttonText: "Subscribe",
    footer: "No spam. Unsubscribe anytime.",
  },

  cta: {
    badge: "Need help applying these patterns?",
    heading: "Book a short call. We'll recommend architecture and next steps.",
    buttonText: "Book a Strategy Call",
  },

  bottomCta: {
    text: "Want insights tailored to your product? We can review your architecture and roadmap.",
    buttonText: "Talk to Nuvetic",
  },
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
      if (typeof saved[key] === "object" && !Array.isArray(saved[key]) && saved[key] !== null) {
        result[key] = deepMerge(saved[key], defaults[key] || {});
      } else {
        result[key] = saved[key];
      }
    }
  }
  return result;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const insightsContentAPI = {
  getContent: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/content/insights`);
      if (!response.ok) throw new Error('Failed to fetch content');
      const data = await response.json();
      return data.content || DEFAULT_INSIGHTS_CONTENT;
    } catch (err) {
      console.error("Error loading insights content:", err);
      return DEFAULT_INSIGHTS_CONTENT;
    }
  },

  saveContent: async (content) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/insights`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content })
      });
      
      if (!response.ok) throw new Error('Failed to save content');
      
      window.dispatchEvent(new CustomEvent("insightsContentUpdated", { detail: content }));
      return { success: true };
    } catch (err) {
      console.error("Error saving insights content:", err);
      return { success: false, error: err.message };
    }
  },

  resetToDefault: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/content/insights`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ content: DEFAULT_INSIGHTS_CONTENT })
      });
      
      if (!response.ok) throw new Error('Failed to reset content');
      
      window.dispatchEvent(new CustomEvent("insightsContentUpdated", { detail: DEFAULT_INSIGHTS_CONTENT }));
      return { success: true };
    } catch (err) {
      console.error("Error resetting insights content:", err);
      return { success: false, error: err.message };
    }
  },

  exportContent: async () => {
    try {
      const content = await insightsContentAPI.getContent();
      const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "insights-content.json";
      a.click();
      URL.revokeObjectURL(url);
      return { success: true };
    } catch (err) {
      console.error("Error exporting insights content:", err);
      return { success: false, error: err.message };
    }
  },

  importContent: async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const content = JSON.parse(e.target.result);
          const result = await insightsContentAPI.saveContent(content);
          resolve(result);
        } catch (err) {
          console.error("Error importing insights content:", err);
          reject({ success: false, error: err.message });
        }
      };
      reader.onerror = () => reject({ success: false, error: "File read error" });
      reader.readAsText(file);
    });
  },
};
