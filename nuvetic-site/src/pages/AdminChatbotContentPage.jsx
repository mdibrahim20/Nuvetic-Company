// pages/AdminChatbotContentPage.jsx
import React, { useEffect, useState } from "react";
import { useContent } from "../hooks/useApi";
import { contentAPI } from "../services/api";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import {
  Save,
  RotateCcw,
  Download,
  Upload,
  MessageCircle,
  Sparkles,
  Tag,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Bot,
  Sliders
} from "lucide-react";

/**
 * AdminChatbotContentPage (DESIGN ONLY)
 * - Same behavior as About/Insights admin pages:
 *   - edit content
 *   - add/remove playbooks
 *   - import/export/reset/save via localStorage API
 */

const AdminChatbotContentPage = () => {
  const { data: apiContent, loading, error, refetch } = useContent('chatbot');
  const [content, setContent] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [activeSection, setActiveSection] = useState("ui");
  const [expandedItems, setExpandedItems] = useState({});

  useEffect(() => {
    if (apiContent) {
      setContent(apiContent);
    }
  }, [apiContent]);

  const updateContent = (path, value) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let cur = next;

      for (let i = 0; i < keys.length - 1; i++) {
        cur[keys[i]] = { ...cur[keys[i]] };
        cur = cur[keys[i]];
      }

      cur[keys[keys.length - 1]] = value;
      setHasChanges(true);
      return next;
    });
  };

  const updateArrayItem = (path, index, field, value) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let cur = next;

      for (let i = 0; i < keys.length - 1; i++) {
        cur[keys[i]] = { ...cur[keys[i]] };
        cur = cur[keys[i]];
      }

      const arrKey = keys[keys.length - 1];
      const arr = [...cur[arrKey]];

      if (field === null) arr[index] = value;
      else arr[index] = { ...arr[index], [field]: value };

      cur[arrKey] = arr;
      setHasChanges(true);
      return next;
    });
  };

  const addArrayItem = (path, item) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let cur = next;

      for (let i = 0; i < keys.length - 1; i++) {
        cur[keys[i]] = { ...cur[keys[i]] };
        cur = cur[keys[i]];
      }

      const arrKey = keys[keys.length - 1];
      cur[arrKey] = [...cur[arrKey], item];
      setHasChanges(true);
      return next;
    });
  };

  const removeArrayItem = (path, index) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let cur = next;

      for (let i = 0; i < keys.length - 1; i++) {
        cur[keys[i]] = { ...cur[keys[i]] };
        cur = cur[keys[i]];
      }

      const arrKey = keys[keys.length - 1];
      cur[arrKey] = cur[arrKey].filter((_, i) => i !== index);
      setHasChanges(true);
      return next;
    });
  };

  const toggleExpanded = (key) => setExpandedItems((p) => ({ ...p, [key]: !p[key] }));

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await contentAPI.updateChatbot(content);
      setHasChanges(false);
      await refetch();
      alert("Chatbot content saved successfully!");
    } catch (err) {
      console.error('Save error:', err);
      alert("Failed to save chatbot content: " + (err.message || "Unknown error"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    if (confirm("Reset to default chatbot content? This will reload from the database.")) {
      try {
        await refetch();
        setHasChanges(false);
        alert("Chatbot content reset!");
      } catch (err) {
        alert("Failed to reset: " + (err.message || "Unknown error"));
      }
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chatbot-content-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        setContent(imported);
        setHasChanges(true);
        alert("Chatbot content imported! Click Save to persist.");
      } catch (err) {
        alert("Failed to import: Invalid JSON");
      }
    };
    reader.readAsText(file);
  };

  const sections = [
    { id: "ui", label: "UI + Branding", icon: Bot },
    { id: "onboarding", label: "Welcome + Quick Replies", icon: Sparkles },
    { id: "playbooks", label: "Playbooks", icon: Tag },
    { id: "ctas", label: "CTAs", icon: MessageCircle },
    { id: "behavior", label: "Behavior", icon: Sliders }
  ];

  if (loading || !content) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-300">Loading chatbot content...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-red-400">Error loading chatbot content: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Chatbot Content</h1>
              <p className="text-slate-400 text-sm">Manage UI text, quick replies, playbooks, and CTAs</p>
            </div>

            <div className="flex items-center gap-3">
              <label className="cursor-pointer">
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                <Button variant="outline">
                  <Upload size={18} /> Import
                </Button>
              </label>

              <Button variant="outline" onClick={handleExport}>
                <Download size={18} /> Export
              </Button>

              <Button variant="outline" onClick={handleReset}>
                <RotateCcw size={18} /> Reset
              </Button>

              <Button onClick={handleSave} disabled={!hasChanges || isSaving}>
                <Save size={18} /> {isSaving ? "Saving..." : hasChanges ? "Save Changes" : "Saved"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <Card className="lg:col-span-1 h-fit sticky top-24">
            <h3 className="text-white font-bold mb-4">Sections</h3>
            <nav className="space-y-1">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeSection === s.id
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <s.icon size={18} />
                  <span className="font-medium">{s.label}</span>
                </button>
              ))}
            </nav>
          </Card>

          {/* Content */}
          <Card className="lg:col-span-3">
            {activeSection === "ui" && <UIEditor content={content.ui} updateContent={updateContent} />}
            {activeSection === "onboarding" && (
              <OnboardingEditor
                content={content.onboarding}
                updateContent={updateContent}
              />
            )}
            {activeSection === "playbooks" && (
              <PlaybooksEditor
                content={content.playbooks}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
                expandedItems={expandedItems}
                toggleExpanded={toggleExpanded}
              />
            )}
            {activeSection === "ctas" && (
              <CTAsEditor content={content.ctas} updateContent={updateContent} />
            )}
            {activeSection === "behavior" && (
              <BehaviorEditor content={content.behavior} updateContent={updateContent} />
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

// -------------------- Editors --------------------

const UIEditor = ({ content, updateContent }) => {
  // Safety checks for undefined nested objects
  const safeContent = {
    brand: content?.brand || {},
    window: content?.window || {},
    labels: content?.labels || {}
  };

  return (
  <div className="space-y-8">
    <h2 className="text-2xl font-bold text-white">UI + Branding</h2>

    <div className="grid grid-cols-2 gap-4">
      <Input
        label="Avatar Letter"
        value={safeContent.brand.avatarLetter || ''}
        onChange={(e) => updateContent("ui.brand.avatarLetter", e.target.value)}
      />
      <Input
        label="Bot Name"
        value={safeContent.brand.name || ''}
        onChange={(e) => updateContent("ui.brand.name", e.target.value)}
      />
    </div>

    <div className="grid grid-cols-2 gap-4">
      <Input
        label="Status Text"
        value={safeContent.brand.statusText || ''}
        onChange={(e) => updateContent("ui.brand.statusText", e.target.value)}
      />
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
          <input
            type="checkbox"
            checked={!!safeContent.brand.statusDot}
            onChange={(e) => updateContent("ui.brand.statusDot", e.target.checked)}
            className="rounded"
          />
          Show Status Dot
        </label>
        <div className="text-slate-500 text-sm">Shows the green dot in header.</div>
      </div>
    </div>

    <div className="border-t border-white/10 pt-6">
      <h3 className="text-white font-bold text-lg mb-4">Sizing</h3>
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Window Width (px)"
          value={safeContent.window.width || 400}
          onChange={(e) => updateContent("ui.window.width", Number(e.target.value))}
        />
        <Input
          label="Window Height (px)"
          value={safeContent.window.height || 520}
          onChange={(e) => updateContent("ui.window.height", Number(e.target.value))}
        />
      </div>
    </div>

    <div className="border-t border-white/10 pt-6">
      <h3 className="text-white font-bold text-lg mb-4">Labels</h3>
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Input Placeholder"
          value={safeContent.labels.inputPlaceholder || ''}
          onChange={(e) => updateContent("ui.labels.inputPlaceholder", e.target.value)}
        />
        <Input
          label="Send Aria Label"
          value={safeContent.labels.sendAria || ''}
          onChange={(e) => updateContent("ui.labels.sendAria", e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <Input
          label="Close Aria Label"
          value={safeContent.labels.closeAria || ''}
          onChange={(e) => updateContent("ui.labels.closeAria", e.target.value)}
        />
        <Input
          label="Typing Label"
          value={safeContent.labels.typingLabel || ''}
          onChange={(e) => updateContent("ui.labels.typingLabel", e.target.value)}
        />
      </div>
    </div>
  </div>
)};


const OnboardingEditor = ({ content, updateContent }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Welcome + Quick Replies</h2>

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Welcome Message</label>
      <textarea
        value={content.welcomeMessage}
        onChange={(e) => updateContent("onboarding.welcomeMessage", e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Quick Replies (comma-separated)</label>
      <Input
        value={(content.quickReplies || []).join(", ")}
        onChange={(e) =>
          updateContent(
            "onboarding.quickReplies",
            e.target.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          )
        }
      />
    </div>
  </div>
);

const PlaybooksEditor = ({
  content,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
  expandedItems,
  toggleExpanded
}) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white">Playbooks</h2>
      <Button
        onClick={() =>
          addArrayItem("playbooks", {
            id: `playbook-${Date.now()}`,
            title: "New Playbook",
            keywords: ["keyword1", "keyword2"],
            responses: ["Response line 1", "Response line 2"],
            quickReplies: ["Option 1", "Option 2"]
          })
        }
      >
        <Plus size={18} /> Add Playbook
      </Button>
    </div>

    <div className="space-y-3">
      {content.map((pb, index) => (
        <div key={pb.id || index} className="border border-white/10 rounded-xl overflow-hidden">
          <button
            onClick={() => toggleExpanded(`pb-${index}`)}
            className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900/70 transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-white font-medium">{pb.title}</span>
              <span className="text-xs text-slate-500">{(pb.keywords || []).length} keywords</span>
            </div>
            {expandedItems[`pb-${index}`] ? (
              <ChevronUp size={20} className="text-slate-400" />
            ) : (
              <ChevronDown size={20} className="text-slate-400" />
            )}
          </button>

          {expandedItems[`pb-${index}`] && (
            <div className="p-4 bg-slate-900/30 space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => removeArrayItem("playbooks", index)}
                  className="text-red-400 hover:text-red-300 flex items-center gap-2"
                >
                  <Trash2 size={16} /> Remove
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="ID"
                  value={pb.id}
                  onChange={(e) => updateArrayItem("playbooks", index, "id", e.target.value)}
                />
                <Input
                  label="Title"
                  value={pb.title}
                  onChange={(e) => updateArrayItem("playbooks", index, "title", e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Keywords (comma-separated)
                </label>
                <Input
                  value={(pb.keywords || []).join(", ")}
                  onChange={(e) =>
                    updateArrayItem(
                      "playbooks",
                      index,
                      "keywords",
                      e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Responses (one per line)
                </label>
                <textarea
                  value={(pb.responses || []).join("\n")}
                  onChange={(e) =>
                    updateArrayItem(
                      "playbooks",
                      index,
                      "responses",
                      e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Quick Replies (comma-separated)
                </label>
                <Input
                  value={(pb.quickReplies || []).join(", ")}
                  onChange={(e) =>
                    updateArrayItem(
                      "playbooks",
                      index,
                      "quickReplies",
                      e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

const CTAsEditor = ({ content, updateContent }) => (
  <div className="space-y-8">
    <h2 className="text-2xl font-bold text-white">CTAs</h2>

    <div className="grid grid-cols-2 gap-6">
      <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
        <h3 className="text-white font-bold mb-4">Primary CTA</h3>
        <Input
          label="Label"
          value={content.primary.label}
          onChange={(e) => updateContent("ctas.primary.label", e.target.value)}
        />
        <Input
          label="Action (route key)"
          value={content.primary.action}
          onChange={(e) => updateContent("ctas.primary.action", e.target.value)}
          placeholder="CONTACT / WORK / SERVICES"
        />
      </div>

      <div className="p-4 rounded-xl border border-white/10 bg-slate-900/40">
        <h3 className="text-white font-bold mb-4">Secondary CTA</h3>
        <Input
          label="Label"
          value={content.secondary.label}
          onChange={(e) => updateContent("ctas.secondary.label", e.target.value)}
        />
        <Input
          label="Action (route key)"
          value={content.secondary.action}
          onChange={(e) => updateContent("ctas.secondary.action", e.target.value)}
          placeholder="CONTACT / WORK / SERVICES"
        />
      </div>
    </div>
  </div>
);

const BehaviorEditor = ({ content, updateContent }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Behavior</h2>

    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
        <input
          type="checkbox"
          checked={!!content.showTypingIndicator}
          onChange={(e) => updateContent("behavior.showTypingIndicator", e.target.checked)}
          className="rounded"
        />
        Show typing indicator
      </label>
      <p className="text-slate-500 text-sm">Pure UI behavior; your future engine can replace this.</p>
    </div>

    <Input
      label="Typing delay (ms)"
      value={content.typingDelayMs}
      onChange={(e) => updateContent("behavior.typingDelayMs", Number(e.target.value))}
    />
  </div>
);

export default AdminChatbotContentPage;
