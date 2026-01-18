import React, { useEffect, useRef, useState } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useContent } from "../hooks/useApi";
import { contentAPI } from "../services/api";
import {
  Save,
  RotateCcw,
  Download,
  Upload,
  MessageSquare,
  ShieldCheck,
  ListChecks,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";

const AdminContactContentPage = () => {
  const { data: apiContent, loading: isLoading, error: loadError, refetch } = useContent('contact');
  const [content, setContent] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [activeSection, setActiveSection] = useState("hero");

  const fileRef = useRef(null);

  // Load content from API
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
      const arr = [...(cur[arrKey] || [])];

      if (field === null) arr[index] = value;
      else arr[index] = { ...arr[index], [field]: value };

      cur[arrKey] = arr;

      setHasChanges(true);
      return next;
    });
  };

  const addArrayItem = (path, newItem) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let cur = next;

      for (let i = 0; i < keys.length - 1; i++) {
        cur[keys[i]] = { ...cur[keys[i]] };
        cur = cur[keys[i]];
      }

      const arrKey = keys[keys.length - 1];
      const arr = [...(cur[arrKey] || [])];
      cur[arrKey] = [...arr, newItem];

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
      const arr = [...(cur[arrKey] || [])];
      arr.splice(index, 1);
      cur[arrKey] = arr;

      setHasChanges(true);
      return next;
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("");
    try {
      await contentAPI.updateContact(content);
      setHasChanges(false);
      setSaveStatus("saved");
      await refetch();
      setTimeout(() => setSaveStatus(""), 3000);
    } catch (error) {
      console.error('Save error:', error);
      setSaveStatus(`Error: ${error.message || 'Unknown error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset contact page content to defaults?")) return;
    try {
      await refetch();
      setHasChanges(false);
      setSaveStatus("reset");
      setTimeout(() => setSaveStatus(""), 3000);
    } catch (error) {
      console.error('Reset error:', error);
      setSaveStatus(`Error: ${error.message}`);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `contact-content-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (confirm("Import this content? Current content will be overwritten. Click Save to persist.")) {
          setContent(imported);
          setHasChanges(true);
          setSaveStatus("imported");
          setTimeout(() => setSaveStatus(""), 3000);
        }
      } catch (err) {
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
    
    if (fileRef.current) fileRef.current.value = "";
  };

  const sections = [
    { id: "hero", label: "Hero & Trust", icon: ShieldCheck },
    { id: "form", label: "Form Content", icon: MessageSquare },
    { id: "next", label: "What Happens Next", icon: ListChecks },
    { id: "contact", label: "Contact Card", icon: Phone },
  ];

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent" />
          <p className="text-slate-400 mt-4">Loading contact content...</p>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="p-8">
        <div className="text-center py-12 text-red-400">
          <p>Error loading content: {loadError}</p>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="p-8">
        <div className="text-center py-12 text-slate-400">
          <p>No content available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Contact Content</h1>
          <p className="text-slate-400 mt-2">Edit Contact page copy, trust pills, and right-column sections</p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={handleExport}>
            <Download size={18} /> Export
          </Button>

          <label>
            <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            <Button variant="outline" as="span">
              <Upload size={18} /> Import
            </Button>
          </label>

          <Button variant="outline" onClick={handleReset}>
            <RotateCcw size={18} /> Reset
          </Button>

          <Button onClick={handleSave} disabled={!hasChanges || isSaving}>
            <Save size={18} /> {isSaving ? 'Saving...' : hasChanges ? "Save Changes" : "No Changes"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <div className="col-span-3">
          <Card className="p-4 sticky top-6">
            <h3 className="text-white font-semibold mb-4">Sections</h3>
            <nav className="space-y-1">
              {sections.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveSection(s.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition ${
                      activeSection === s.id
                        ? "bg-indigo-500 text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {s.label}
                  </button>
                );
              })}
            </nav>
          </Card>
        </div>

        {/* Main */}
        <div className="col-span-9">
          <Card className="p-6">
            {activeSection === "hero" ? (
              <HeroEditor content={content.hero} updateContent={updateContent} updateArrayItem={updateArrayItem} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />
            ) : null}

            {activeSection === "form" ? (
              <FormEditor content={content.form} updateContent={updateContent} />
            ) : null}

            {activeSection === "next" ? (
              <NextStepsEditor
                content={content.rightColumn.nextSteps}
                updateContent={updateContent}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
              />
            ) : null}

            {activeSection === "contact" ? (
              <ContactCardEditor content={content.rightColumn.contactCard} updateContent={updateContent} updateContentRoot={updateContent} />
            ) : null}
          </Card>
        </div>
      </div>
    </div>
  );
};

const HeroEditor = ({ content, updateContent, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Hero & Trust</h2>

    <Input
      label="Badge"
      value={content.badge}
      onChange={(e) => updateContent("hero.badge", e.target.value)}
    />

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
      <textarea
        value={content.title}
        onChange={(e) => updateContent("hero.title", e.target.value)}
        rows={2}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
      <textarea
        value={content.subtitle}
        onChange={(e) => updateContent("hero.subtitle", e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div className="border-t border-white/10 pt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Trust Pills</h3>
        <Button
          onClick={() => addArrayItem("hero.trustPills", "New Trust Point")}
        >
          <Plus size={18} /> Add
        </Button>
      </div>

      <div className="space-y-3">
        {(content.trustPills || []).map((pill, idx) => (
          <div key={idx} className="flex gap-3 items-center">
            <Input
              value={pill}
              onChange={(e) => updateArrayItem("hero.trustPills", idx, null, e.target.value)}
            />
            <button
              onClick={() => removeArrayItem("hero.trustPills", idx)}
              className="text-red-400 hover:text-red-300"
              title="Remove"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const FormEditor = ({ content, updateContent }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Form Content</h2>

    <Input label="Form Title" value={content.title} onChange={(e) => updateContent("form.title", e.target.value)} />
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Form Subtitle</label>
      <textarea
        value={content.subtitle}
        onChange={(e) => updateContent("form.subtitle", e.target.value)}
        rows={2}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <Input label="Time Estimate Label" value={content.estimateLabel} onChange={(e) => updateContent("form.estimateLabel", e.target.value)} />
    <Input label="Submit Button Text" value={content.submitText} onChange={(e) => updateContent("form.submitText", e.target.value)} />

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Disclaimer</label>
      <textarea
        value={content.disclaimer}
        onChange={(e) => updateContent("form.disclaimer", e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div className="border-t border-white/10 pt-6 space-y-4">
      <h3 className="text-white font-semibold text-lg">Placeholders</h3>
      <Input label="First Name" value={content.placeholders.firstName} onChange={(e) => updateContent("form.placeholders.firstName", e.target.value)} />
      <Input label="Last Name" value={content.placeholders.lastName} onChange={(e) => updateContent("form.placeholders.lastName", e.target.value)} />
      <Input label="Email" value={content.placeholders.email} onChange={(e) => updateContent("form.placeholders.email", e.target.value)} />
      <Input label="Company" value={content.placeholders.company} onChange={(e) => updateContent("form.placeholders.company", e.target.value)} />
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Goals Placeholder</label>
        <textarea
          value={content.placeholders.goals}
          onChange={(e) => updateContent("form.placeholders.goals", e.target.value)}
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
        />
      </div>
      <Input label="Links Placeholder" value={content.placeholders.links} onChange={(e) => updateContent("form.placeholders.links", e.target.value)} />
    </div>
  </div>
);

const NextStepsEditor = ({ content, updateContent, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">What Happens Next</h2>

    <Input
      label="Title"
      value={content.title}
      onChange={(e) => updateContent("rightColumn.nextSteps.title", e.target.value)}
    />

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
      <textarea
        value={content.subtitle}
        onChange={(e) => updateContent("rightColumn.nextSteps.subtitle", e.target.value)}
        rows={2}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div className="border-t border-white/10 pt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Steps</h3>
        <Button
          onClick={() =>
            addArrayItem("rightColumn.nextSteps.items", {
              id: Date.now(),
              title: "New Step",
              desc: "Step description",
              icon: "CheckCircle2",
            })
          }
        >
          <Plus size={18} /> Add Step
        </Button>
      </div>

      <div className="space-y-4">
        {(content.items || []).map((item, idx) => (
          <div key={item.id || idx} className="p-4 bg-slate-900/50 rounded-xl border border-white/10 space-y-3">
            <div className="flex items-start justify-between">
              <div className="text-slate-400 text-sm">Step {idx + 1}</div>
              <button
                onClick={() => removeArrayItem("rightColumn.nextSteps.items", idx)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <Input
              label="Title"
              value={item.title}
              onChange={(e) => updateArrayItem("rightColumn.nextSteps.items", idx, "title", e.target.value)}
            />
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
              <textarea
                value={item.desc}
                onChange={(e) => updateArrayItem("rightColumn.nextSteps.items", idx, "desc", e.target.value)}
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
              />
            </div>
            <Input
              label="Icon (string)"
              value={item.icon}
              onChange={(e) => updateArrayItem("rightColumn.nextSteps.items", idx, "icon", e.target.value)}
              placeholder="FileText, Calendar, CheckCircle2..."
            />
          </div>
        ))}
      </div>
    </div>

    <div className="border-t border-white/10 pt-6 space-y-4">
      <Input
        label="Response Time Label"
        value={content.responseTimeLabel}
        onChange={(e) => updateContent("rightColumn.nextSteps.responseTimeLabel", e.target.value)}
      />
      <Input
        label="Response Time Text"
        value={content.responseTimeText}
        onChange={(e) => updateContent("rightColumn.nextSteps.responseTimeText", e.target.value)}
      />
    </div>
  </div>
);

const ContactCardEditor = ({ content, updateContent }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Contact Card</h2>

    <Input
      label="Title"
      value={content.title}
      onChange={(e) => updateContent("rightColumn.contactCard.title", e.target.value)}
    />
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
      <textarea
        value={content.subtitle}
        onChange={(e) => updateContent("rightColumn.contactCard.subtitle", e.target.value)}
        rows={2}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <Input
      label="Email"
      value={content.email}
      onChange={(e) => updateContent("rightColumn.contactCard.email", e.target.value)}
    />
    <Input
      label="Phone"
      value={content.phone}
      onChange={(e) => updateContent("rightColumn.contactCard.phone", e.target.value)}
    />
    <Input
      label="Location"
      value={content.location}
      onChange={(e) => updateContent("rightColumn.contactCard.location", e.target.value)}
    />
    <Input
      label="Button Text"
      value={content.buttonText}
      onChange={(e) => updateContent("rightColumn.contactCard.buttonText", e.target.value)}
    />

    <div className="border-t border-white/10 pt-6">
      <label className="block text-sm font-medium text-slate-300 mb-2">Tags (comma-separated)</label>
      <Input
        value={(content.tags || []).join(", ")}
        onChange={(e) =>
          updateContent(
            "rightColumn.contactCard.tags",
            e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
          )
        }
      />
    </div>
  </div>
);

export default AdminContactContentPage;
