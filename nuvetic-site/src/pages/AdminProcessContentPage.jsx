import { useState, useEffect } from "react";
import { DashboardCard } from "../components/admin/DashboardComponents";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useContent } from "../hooks/useApi";
import { contentAPI } from "../services/api";
import { Save, RotateCcw, Download, Upload, Plus, Trash2, Eye, EyeOff } from "lucide-react";

const AdminProcessContentPage = () => {
  const { data: apiContent, loading: isLoading, error: loadError, refetch } = useContent('process');
  const [content, setContent] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [activeSection, setActiveSection] = useState("hero");

  // Load content from API
  useEffect(() => {
    if (apiContent) {
      setContent(apiContent);
    }
  }, [apiContent]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("");
    try {
      await contentAPI.updateProcess(content);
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
    if (confirm("Are you sure you want to reset all content to default?")) {
      try {
        await refetch();
        setHasChanges(false);
        setSaveStatus("reset");
        setTimeout(() => setSaveStatus(""), 3000);
      } catch (error) {
        console.error('Reset error:', error);
        setSaveStatus(`Error: ${error.message}`);
      }
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `process-content-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file) {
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
        } catch (error) {
          alert("Invalid JSON file");
        }
      };
      reader.readAsText(file);
    }
    e.target.value = null;
  };

  const updateContent = (path, value) => {
    setContent((prev) => {
      const updated = { ...prev };
      const keys = path.split(".");
      let current = updated;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }
      
      current[keys[keys.length - 1]] = value;
      return updated;
    });
    setHasChanges(true);
  };

  const updateArrayItem = (path, index, field, value) => {
    setContent((prev) => {
      const updated = { ...prev };
      const keys = path.split(".");
      let current = updated;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }
      
      const lastKey = keys[keys.length - 1];
      current[lastKey] = [...current[lastKey]];
      current[lastKey][index] = { ...current[lastKey][index], [field]: value };
      
      return updated;
    });
    setHasChanges(true);
  };

  const addArrayItem = (path, newItem) => {
    setContent((prev) => {
      const updated = { ...prev };
      const keys = path.split(".");
      let current = updated;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }
      
      const lastKey = keys[keys.length - 1];
      current[lastKey] = [...current[lastKey], newItem];
      
      return updated;
    });
    setHasChanges(true);
  };

  const removeArrayItem = (path, index) => {
    setContent((prev) => {
      const updated = { ...prev};
      const keys = path.split(".");
      let current = updated;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }
      
      const lastKey = keys[keys.length - 1];
      current[lastKey] = current[lastKey].filter((_, i) => i !== index);
      
      return updated;
    });
    setHasChanges(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading process content...</p>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center text-red-400">
          <p>Error loading content: {loadError}</p>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center text-slate-400">
          <p>No content available</p>
        </div>
      </div>
    );
  }

  const sections = [
    { id: "hero", label: "Hero" },
    { id: "steps", label: "Process Steps" },
    { id: "cadence", label: "Cadence" },
    { id: "qualityGates", label: "Quality Gates" },
    { id: "deliverables", label: "Deliverables" },
    { id: "finalCta", label: "Final CTA" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Process Page Content</h1>
          <p className="text-slate-400 mt-1">Manage all content for the Process page</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="flex items-center gap-2"
          >
            <RotateCcw size={16} /> Reset
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="flex items-center gap-2"
          >
            <Download size={16} /> Export
          </Button>
          <label className="cursor-pointer">
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            <Button
              variant="outline"
              size="sm"
              as="span"
              className="flex items-center gap-2"
            >
              <Upload size={16} /> Import
            </Button>
          </label>
          <Button
            variant="primary"
            size="sm"
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
            className="flex items-center gap-2"
          >
            <Save size={16} /> {isSaving ? 'Saving...' : hasChanges ? "Save Changes" : "No Changes"}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Section Navigation Sidebar */}
        <div className="lg:col-span-1">
          <DashboardCard className="sticky top-6">
            <h3 className="text-lg font-semibold text-white mb-4">Sections</h3>
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    activeSection === section.id
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </DashboardCard>
        </div>

        {/* Section Content */}
        <div className="lg:col-span-3 space-y-6">
          {content && activeSection === "hero" && <HeroEditor content={content} updateContent={updateContent} />}
          {content && activeSection === "steps" && <StepsEditor content={content} updateArrayItem={updateArrayItem} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />}
          {content && activeSection === "cadence" && <CadenceEditor content={content} updateContent={updateContent} updateArrayItem={updateArrayItem} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />}
          {content && activeSection === "qualityGates" && <QualityGatesEditor content={content} updateContent={updateContent} updateArrayItem={updateArrayItem} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />}
          {content && activeSection === "deliverables" && <DeliverablesEditor content={content} updateContent={updateContent} updateArrayItem={updateArrayItem} addArrayItem={addArrayItem} removeArrayItem={removeArrayItem} />}
          {content && activeSection === "finalCta" && <FinalCtaEditor content={content} updateContent={updateContent} />}
        </div>
      </div>
    </div>
  );
};

// Hero Editor Component
const HeroEditor = ({ content, updateContent }) => {
  const safeContent = {
    hero: {
      badge: content?.hero?.badge || '',
      title: content?.hero?.title || '',
      subtitle: content?.hero?.subtitle || '',
      buttons: {
        primary: {
          text: content?.hero?.buttons?.primary?.text || '',
          show: content?.hero?.buttons?.primary?.show !== undefined ? content.hero.buttons.primary.show : true
        },
        secondary: {
          text: content?.hero?.buttons?.secondary?.text || '',
          show: content?.hero?.buttons?.secondary?.show !== undefined ? content.hero.buttons.secondary.show : true
        }
      },
      trustPills: content?.hero?.trustPills || []
    }
  };

  return (
  <DashboardCard>
    <h2 className="text-xl font-bold text-white mb-6">Hero Section</h2>
    
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
        <Input
          value={safeContent.hero.badge}
          onChange={(e) => updateContent("hero.badge", e.target.value)}
          placeholder="Our Process"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
        <Input
          value={safeContent.hero.title}
          onChange={(e) => updateContent("hero.title", e.target.value)}
          placeholder="Main heading"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
        <textarea
          value={safeContent.hero.subtitle}
          onChange={(e) => updateContent("hero.subtitle", e.target.value)}
          className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white resize-none"
          rows={3}
          placeholder="Subtitle text"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <div className="flex items-center gap-2">
              Primary Button
              <button
                onClick={() => updateContent("hero.buttons.primary.show", !safeContent.hero.buttons.primary.show)}
                className="text-indigo-400 hover:text-indigo-300"
              >
                {safeContent.hero.buttons.primary.show ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </label>
          <Input
            value={safeContent.hero.buttons.primary.text}
            onChange={(e) => updateContent("hero.buttons.primary.text", e.target.value)}
            disabled={!safeContent.hero.buttons.primary.show}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <div className="flex items-center gap-2">
              Secondary Button
              <button
                onClick={() => updateContent("hero.buttons.secondary.show", !safeContent.hero.buttons.secondary.show)}
                className="text-indigo-400 hover:text-indigo-300"
              >
                {safeContent.hero.buttons.secondary.show ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </label>
          <Input
            value={safeContent.hero.buttons.secondary.text}
            onChange={(e) => updateContent("hero.buttons.secondary.text", e.target.value)}
            disabled={!safeContent.hero.buttons.secondary.show}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Trust Pills (comma-separated)</label>
        <Input
          value={safeContent.hero.trustPills.join(", ")}
          onChange={(e) => updateContent("hero.trustPills", e.target.value.split(",").map(s => s.trim()))}
          placeholder="Weekly demos, NDA available, ..."
        />
      </div>
    </div>
  </DashboardCard>
);
};

// Steps Editor Component
const StepsEditor = ({ content, updateArrayItem, addArrayItem, removeArrayItem }) => {
  const [expandedStep, setExpandedStep] = useState(null);

  const handleAddStep = () => {
    const newStep = {
      id: Math.max(...content.steps.map(s => s.id), 0) + 1,
      title: "New Step",
      duration: "Week X",
      icon: "CheckCircle2",
      description: "",
      goals: [],
      outputs: [],
      clientProvides: []
    };
    addArrayItem("steps", newStep);
    setExpandedStep(content.steps.length);
  };

  return (
    <DashboardCard>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Process Steps</h2>
        <Button variant="primary" size="sm" onClick={handleAddStep} className="flex items-center gap-2">
          <Plus size={16} /> Add Step
        </Button>
      </div>

      <div className="space-y-4">
        {content.steps.map((step, index) => (
          <div key={step.id} className="border border-slate-700 rounded-lg overflow-hidden">
            <div
              className="flex justify-between items-center p-4 bg-slate-800 cursor-pointer"
              onClick={() => setExpandedStep(expandedStep === index ? null : index)}
            >
              <div>
                <h3 className="text-white font-semibold">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.duration}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm("Delete this step?")) removeArrayItem("steps", index);
                  }}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {expandedStep === index && (
              <div className="p-4 space-y-4 bg-slate-900">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                    <Input
                      value={step.title}
                      onChange={(e) => updateArrayItem("steps", index, "title", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Duration</label>
                    <Input
                      value={step.duration}
                      onChange={(e) => updateArrayItem("steps", index, "duration", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Icon Name</label>
                  <Input
                    value={step.icon}
                    onChange={(e) => updateArrayItem("steps", index, "icon", e.target.value)}
                    placeholder="MessageSquare, Code, Shield, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                  <textarea
                    value={step.description}
                    onChange={(e) => updateArrayItem("steps", index, "description", e.target.value)}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Goals (comma-separated)</label>
                  <Input
                    value={step.goals.join(", ")}
                    onChange={(e) => updateArrayItem("steps", index, "goals", e.target.value.split(",").map(s => s.trim()))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Outputs (comma-separated)</label>
                  <Input
                    value={step.outputs.join(", ")}
                    onChange={(e) => updateArrayItem("steps", index, "outputs", e.target.value.split(",").map(s => s.trim()))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Client Provides (comma-separated)</label>
                  <Input
                    value={step.clientProvides.join(", ")}
                    onChange={(e) => updateArrayItem("steps", index, "clientProvides", e.target.value.split(",").map(s => s.trim()))}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </DashboardCard>
  );
};

// Cadence Editor Component
const CadenceEditor = ({ content, updateContent, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <DashboardCard>
    <h2 className="text-xl font-bold text-white mb-6">Cadence Section</h2>
    
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
          <Input
            value={content.cadence.badge}
            onChange={(e) => updateContent("cadence.badge", e.target.value)}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
          <Input
            value={content.cadence.title}
            onChange={(e) => updateContent("cadence.title", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
        <Input
          value={content.cadence.subtitle}
          onChange={(e) => updateContent("cadence.subtitle", e.target.value)}
        />
      </div>

      <div className="border-t border-slate-700 pt-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Items</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => addArrayItem("cadence.items", { id: Math.max(...content.cadence.items.map(i => i.id), 0) + 1, icon: "CheckCircle2", title: "", description: "" })}
            className="flex items-center gap-2"
          >
            <Plus size={16} /> Add Item
          </Button>
        </div>

        <div className="space-y-4">
          {content.cadence.items.map((item, index) => (
            <div key={item.id} className="border border-slate-700 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Icon</label>
                    <Input
                      value={item.icon}
                      onChange={(e) => updateArrayItem("cadence.items", index, "icon", e.target.value)}
                      placeholder="Calendar, MessageSquare, etc."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                    <Input
                      value={item.title}
                      onChange={(e) => updateArrayItem("cadence.items", index, "title", e.target.value)}
                    />
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm("Delete this item?")) removeArrayItem("cadence.items", index);
                  }}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                <Input
                  value={item.description}
                  onChange={(e) => updateArrayItem("cadence.items", index, "description", e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </DashboardCard>
);

// Quality Gates Editor Component  
const QualityGatesEditor = ({ content, updateContent, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <DashboardCard>
    <h2 className="text-xl font-bold text-white mb-6">Quality Gates Section</h2>
    
    <div className="space-y-6">
      {/* Section Header */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
          <Input
            value={content.qualityGates.badge}
            onChange={(e) => updateContent("qualityGates.badge", e.target.value)}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
          <Input
            value={content.qualityGates.title}
            onChange={(e) => updateContent("qualityGates.title", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
        <Input
          value={content.qualityGates.subtitle}
          onChange={(e) => updateContent("qualityGates.subtitle", e.target.value)}
        />
      </div>

      {/* Quality Gate Items */}
      <div className="border-t border-slate-700 pt-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Quality Gate Items</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => addArrayItem("qualityGates.items", { id: Math.max(...content.qualityGates.items.map(i => i.id), 0) + 1, icon: "CheckCircle2", title: "", description: "" })}
            className="flex items-center gap-2"
          >
            <Plus size={16} /> Add Item
          </Button>
        </div>

        <div className="space-y-4">
          {content.qualityGates.items.map((item, index) => (
            <div key={item.id} className="border border-slate-700 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Icon</label>
                    <Input
                      value={item.icon}
                      onChange={(e) => updateArrayItem("qualityGates.items", index, "icon", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                    <Input
                      value={item.title}
                      onChange={(e) => updateArrayItem("qualityGates.items", index, "title", e.target.value)}
                    />
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm("Delete this item?")) removeArrayItem("qualityGates.items", index);
                  }}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                <Input
                  value={item.description}
                  onChange={(e) => updateArrayItem("qualityGates.items", index, "description", e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Callout */}
      <div className="border-t border-slate-700 pt-4">
        <h3 className="text-lg font-semibold text-white mb-4">Security Callout</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
              <Input
                value={content.qualityGates.securityCallout.badge}
                onChange={(e) => updateContent("qualityGates.securityCallout.badge", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
              <Input
                value={content.qualityGates.securityCallout.title}
                onChange={(e) => updateContent("qualityGates.securityCallout.title", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea
              value={content.qualityGates.securityCallout.description}
              onChange={(e) => updateContent("qualityGates.securityCallout.description", e.target.value)}
              className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white resize-none"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Tags (comma-separated)</label>
            <Input
              value={content.qualityGates.securityCallout.tags.join(", ")}
              onChange={(e) => updateContent("qualityGates.securityCallout.tags", e.target.value.split(",").map(s => s.trim()))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <div className="flex items-center gap-2">
                  Primary Button
                  <button
                    onClick={() => updateContent("qualityGates.securityCallout.buttons.primary.show", !content.qualityGates.securityCallout.buttons.primary.show)}
                    className="text-indigo-400 hover:text-indigo-300"
                  >
                    {content.qualityGates.securityCallout.buttons.primary.show ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </label>
              <Input
                value={content.qualityGates.securityCallout.buttons.primary.text}
                onChange={(e) => updateContent("qualityGates.securityCallout.buttons.primary.text", e.target.value)}
                disabled={!content.qualityGates.securityCallout.buttons.primary.show}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <div className="flex items-center gap-2">
                  Secondary Button
                  <button
                    onClick={() => updateContent("qualityGates.securityCallout.buttons.secondary.show", !content.qualityGates.securityCallout.buttons.secondary.show)}
                    className="text-indigo-400 hover:text-indigo-300"
                  >
                    {content.qualityGates.securityCallout.buttons.secondary.show ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </label>
              <Input
                value={content.qualityGates.securityCallout.buttons.secondary.text}
                onChange={(e) => updateContent("qualityGates.securityCallout.buttons.secondary.text", e.target.value)}
                disabled={!content.qualityGates.securityCallout.buttons.secondary.show}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </DashboardCard>
);

// Deliverables Editor Component
const DeliverablesEditor = ({ content, updateContent, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <DashboardCard>
    <h2 className="text-xl font-bold text-white mb-6">Deliverables Section</h2>
    
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
          <Input
            value={content.deliverables.badge}
            onChange={(e) => updateContent("deliverables.badge", e.target.value)}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
          <Input
            value={content.deliverables.title}
            onChange={(e) => updateContent("deliverables.title", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
        <Input
          value={content.deliverables.subtitle}
          onChange={(e) => updateContent("deliverables.subtitle", e.target.value)}
        />
      </div>

      <div className="border-t border-slate-700 pt-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Items</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => addArrayItem("deliverables.items", { id: Math.max(...content.deliverables.items.map(i => i.id), 0) + 1, title: "", description: "" })}
            className="flex items-center gap-2"
          >
            <Plus size={16} /> Add Item
          </Button>
        </div>

        <div className="space-y-4">
          {content.deliverables.items.map((item, index) => (
            <div key={item.id} className="border border-slate-700 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                  <Input
                    value={item.title}
                    onChange={(e) => updateArrayItem("deliverables.items", index, "title", e.target.value)}
                  />
                </div>
                <button
                  onClick={() => {
                    if (confirm("Delete this item?")) removeArrayItem("deliverables.items", index);
                  }}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                <Input
                  value={item.description}
                  onChange={(e) => updateArrayItem("deliverables.items", index, "description", e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </DashboardCard>
);

// Final CTA Editor Component
const FinalCtaEditor = ({ content, updateContent }) => (
  <DashboardCard>
    <h2 className="text-xl font-bold text-white mb-6">Final CTA Section</h2>
    
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
        <Input
          value={content.finalCta.badge}
          onChange={(e) => updateContent("finalCta.badge", e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Heading</label>
        <Input
          value={content.finalCta.heading}
          onChange={(e) => updateContent("finalCta.heading", e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
        <textarea
          value={content.finalCta.description}
          onChange={(e) => updateContent("finalCta.description", e.target.value)}
          className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white resize-none"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <div className="flex items-center gap-2">
              Primary Button
              <button
                onClick={() => updateContent("finalCta.buttons.primary.show", !content.finalCta.buttons.primary.show)}
                className="text-indigo-400 hover:text-indigo-300"
              >
                {content.finalCta.buttons.primary.show ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </label>
          <Input
            value={content.finalCta.buttons.primary.text}
            onChange={(e) => updateContent("finalCta.buttons.primary.text", e.target.value)}
            disabled={!content.finalCta.buttons.primary.show}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            <div className="flex items-center gap-2">
              Secondary Button
              <button
                onClick={() => updateContent("finalCta.buttons.secondary.show", !content.finalCta.buttons.secondary.show)}
                className="text-indigo-400 hover:text-indigo-300"
              >
                {content.finalCta.buttons.secondary.show ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </label>
          <Input
            value={content.finalCta.buttons.secondary.text}
            onChange={(e) => updateContent("finalCta.buttons.secondary.text", e.target.value)}
            disabled={!content.finalCta.buttons.secondary.show}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Footer Text</label>
        <Input
          value={content.finalCta.footer}
          onChange={(e) => updateContent("finalCta.footer", e.target.value)}
        />
      </div>
    </div>
  </DashboardCard>
);

export default AdminProcessContentPage;
