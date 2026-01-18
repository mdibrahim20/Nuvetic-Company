import React, { useState, useEffect } from "react";
import { useContent } from "../hooks/useApi";
import { contentAPI } from "../services/api";
import { Save, RotateCcw, Download, Upload, Plus, Trash2, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";

const AdminServicesContentPage = () => {
  const { data: apiContent, loading: isLoading, error: loadError, refetch } = useContent('services');
  const [content, setContent] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (apiContent) {
      console.log('API Content loaded:', apiContent);
      setContent(apiContent);
    }
  }, [apiContent]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("");
    try {
      await contentAPI.updateServices(content);
      setSaveStatus("Saved successfully!");
      setHasChanges(false);
      await refetch();
      setTimeout(() => setSaveStatus(""), 3000);
    } catch (error) {
      console.error('Save error:', error);
      setSaveStatus(`Error saving: ${error.message || 'Unknown error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    if (window.confirm("Reset all services content to defaults? This cannot be undone.")) {
      try {
        await refetch();
        setHasChanges(false);
        setSaveStatus("Reset to defaults");
        setTimeout(() => setSaveStatus(""), 3000);
      } catch (error) {
        console.error('Reset error:', error);
        setSaveStatus(`Error resetting: ${error.message || 'Unknown error'}`);
      }
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `services-content-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const jsonData = JSON.parse(event.target.result);
          setContent(jsonData);
          setHasChanges(true);
          setSaveStatus("Imported successfully! Click Save to persist changes.");
          setTimeout(() => setSaveStatus(""), 5000);
        } catch (error) {
          console.error('Import error:', error);
          setSaveStatus(`Error importing: ${error.message || 'Invalid JSON file'}`);
        }
      };
      reader.readAsText(file);
    }
  };

  const updateField = (section, field, value) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
    setHasChanges(true);
  };

  const updateNestedField = (section, index, field, value) => {
    setContent(prev => {
      const newSection = [...prev[section]];
      newSection[index] = {
        ...newSection[index],
        [field]: value
      };
      return {
        ...prev,
        [section]: newSection
      };
    });
    setHasChanges(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950">
        <div className="text-slate-400">Loading services content...</div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950">
        <div className="text-red-400">Error loading content: {loadError}</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950">
        <div className="text-slate-400">No content available</div>
      </div>
    );
  }

  const sections = [
    { id: 'hero', label: 'Hero Section', icon: '🎯' },
    { id: 'categories', label: 'Service Categories', icon: '📦' },
    { id: 'engagement', label: 'Engagement Models', icon: '🤝' },
    { id: 'stack', label: 'Tech Stack', icon: '⚙️' },
    { id: 'security', label: 'Security Baseline', icon: '🔒' },
    { id: 'faqs', label: 'FAQs', icon: '❓' },
    { id: 'cta', label: 'Final CTA', icon: '🚀' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Services Page Content</h1>
          <p className="text-slate-400">Manage all content for the Services page</p>
        </div>

        {/* Action Bar */}
        <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-8 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={!hasChanges || isSaving}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all ${
                hasChanges && !isSaving
                  ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                  : "bg-slate-700 text-slate-400 cursor-not-allowed"
              }`}
            >
              <Save size={18} />
              {isSaving ? "Saving..." : hasChanges ? "Save Changes" : "No Changes"}
            </button>

            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-all"
            >
              <RotateCcw size={18} />
              Reset to Defaults
            </button>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all"
            >
              <Download size={18} />
              Export
            </button>

            <label className="flex items-center gap-2 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all cursor-pointer">
              <Upload size={18} />
              Import
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
          </div>

          {saveStatus && (
            <div className={`w-full mt-2 px-4 py-2 border rounded-lg text-sm ${
              saveStatus.includes('Error') 
                ? 'bg-red-900/20 border-red-500/30 text-red-300'
                : 'bg-emerald-900/20 border-emerald-500/30 text-emerald-300'
            }`}>
              {saveStatus}
            </div>
          )}
        </div>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 border border-white/10 rounded-xl p-4">
              <h2 className="text-white font-semibold mb-4">Sections</h2>
              <div className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                      activeSection === section.id
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="text-xl">{section.icon}</span>
                    <span className="font-medium text-sm">{section.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {activeSection === 'hero' && <HeroEditor content={content?.hero || {}} updateField={updateField} />}
            {activeSection === 'categories' && <CategoriesEditor content={content?.categories || []} setContent={setContent} setHasChanges={setHasChanges} />}
            {activeSection === 'engagement' && <EngagementModelsEditor content={content?.engagementModels || []} setContent={setContent} setHasChanges={setHasChanges} />}
            {activeSection === 'stack' && <StackEditor content={content?.stack || []} setContent={setContent} setHasChanges={setHasChanges} />}
            {activeSection === 'security' && <SecurityBaselineEditor content={content?.securityBaseline || {}} setContent={setContent} setHasChanges={setHasChanges} />}
            {activeSection === 'faqs' && <FAQsEditor content={content?.faqs || []} setContent={setContent} setHasChanges={setHasChanges} />}
            {activeSection === 'cta' && <FinalCTAEditor content={content?.finalCta || {}} updateField={updateField} />}
          </div>
        </div>
      </div>
    </div>
  );
};

// Hero Editor
const HeroEditor = ({ content, updateField }) => {
  const updateHeroField = (field, value) => updateField("hero", field, value);

  // Provide default values to prevent undefined errors
  const safeContent = {
    badge: content?.badge || '',
    heading: {
      line1: content?.heading?.line1 || '',
      line2: content?.heading?.line2 || '',
      gradient: content?.heading?.gradient || false
    },
    description: content?.description || '',
    buttons: {
      primary: {
        text: content?.buttons?.primary?.text || '',
        show: content?.buttons?.primary?.show !== undefined ? content.buttons.primary.show : true
      },
      secondary: {
        text: content?.buttons?.secondary?.text || '',
        show: content?.buttons?.secondary?.show !== undefined ? content.buttons.secondary.show : true
      }
    },
    trustPills: content?.trustPills || []
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
        Hero Section
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Badge Text</label>
          <input
            type="text"
            value={safeContent.badge}
            onChange={(e) => updateHeroField("badge", e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Heading Line 1</label>
          <input
            type="text"
            value={safeContent.heading.line1}
            onChange={(e) => updateHeroField("heading", { ...safeContent.heading, line1: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Heading Line 2</label>
          <input
            type="text"
            value={safeContent.heading.line2}
            onChange={(e) => updateHeroField("heading", { ...safeContent.heading, line2: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <input
              type="checkbox"
              checked={safeContent.heading.gradient}
              onChange={(e) => updateHeroField("heading", { ...safeContent.heading, gradient: e.target.checked })}
              className="w-4 h-4 rounded border-white/10"
            />
            Apply gradient to line 2
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            value={safeContent.description}
            onChange={(e) => updateHeroField("description", e.target.value)}
            rows={3}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Primary Button Text</label>
            <input
              type="text"
              value={safeContent.buttons.primary.text}
              onChange={(e) => updateHeroField("buttons", {
                ...safeContent.buttons,
                primary: { ...safeContent.buttons.primary, text: e.target.value }
              })}
              className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <label className="flex items-center gap-2 mt-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={safeContent.buttons.primary.show}
                onChange={(e) => updateHeroField("buttons", {
                  ...safeContent.buttons,
                  primary: { ...safeContent.buttons.primary, show: e.target.checked }
                })}
                className="w-4 h-4"
              />
              Show button
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Secondary Button Text</label>
            <input
              type="text"
              value={safeContent.buttons.secondary.text}
              onChange={(e) => updateHeroField("buttons", {
                ...safeContent.buttons,
                secondary: { ...safeContent.buttons.secondary, text: e.target.value }
              })}
              className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <label className="flex items-center gap-2 mt-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={safeContent.buttons.secondary.show}
                onChange={(e) => updateHeroField("buttons", {
                  ...safeContent.buttons,
                  secondary: { ...safeContent.buttons.secondary, show: e.target.checked }
                })}
                className="w-4 h-4"
              />
              Show button
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Trust Pills</label>
          <div className="space-y-3">
            {safeContent.trustPills.map((pill, idx) => (
              <div key={idx} className="flex gap-3 items-center bg-slate-800/50 p-3 rounded-lg">
                <input
                  type="text"
                  placeholder="Icon name (e.g., BadgeCheck)"
                  value={pill.icon}
                  onChange={(e) => {
                    const newPills = [...safeContent.trustPills];
                    newPills[idx] = { ...pill, icon: e.target.value };
                    updateHeroField("trustPills", newPills);
                  }}
                  className="flex-1 px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
                <input
                  type="text"
                  placeholder="Text"
                  value={pill.text}
                  onChange={(e) => {
                    const newPills = [...safeContent.trustPills];
                    newPills[idx] = { ...pill, text: e.target.value };
                    updateHeroField("trustPills", newPills);
                  }}
                  className="flex-1 px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
                <button
                  onClick={() => {
                    const newPills = safeContent.trustPills.filter((_, i) => i !== idx);
                    updateHeroField("trustPills", newPills);
                  }}
                  className="p-2 text-red-400 hover:bg-red-900/20 rounded"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button
              onClick={() => updateHeroField("trustPills", [...safeContent.trustPills, { icon: "", text: "" }])}
              className="w-full px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-lg text-slate-300 text-sm flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add Trust Pill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Categories Editor (Complex nested structure)
const CategoriesEditor = ({ content, setContent, setHasChanges }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const addCategory = () => {
    setContent(prev => ({
      ...prev,
      categories: [...prev.categories, {
        id: `category-${Date.now()}`,
        badge: "New Category",
        title: "Category Title",
        description: "Description",
        icon: "Boxes",
        services: []
      }]
    }));
    setHasChanges(true);
  };

  const updateCategory = (index, field, value) => {
    setContent(prev => {
      const newCategories = [...prev.categories];
      newCategories[index] = {
        ...newCategories[index],
        [field]: value
      };
      return {
        ...prev,
        categories: newCategories
      };
    });
    setHasChanges(true);
  };

  const deleteCategory = (index) => {
    if (window.confirm("Delete this category?")) {
      setContent(prev => ({
        ...prev,
        categories: prev.categories.filter((_, i) => i !== index)
      }));
      setHasChanges(true);
    }
  };

  const addService = (categoryIndex) => {
    setContent(prev => {
      const newCategories = [...prev.categories];
      newCategories[categoryIndex].services.push({
        id: `service-${Date.now()}`,
        icon: "Globe",
        title: "New Service",
        description: "",
        quality: [],
        deliverables: [],
        tags: [],
        metrics: []
      });
      return {
        ...prev,
        categories: newCategories
      };
    });
    setHasChanges(true);
  };

  const updateService = (categoryIndex, serviceIndex, field, value) => {
    setContent(prev => {
      const newCategories = [...prev.categories];
      newCategories[categoryIndex].services[serviceIndex] = {
        ...newCategories[categoryIndex].services[serviceIndex],
        [field]: value
      };
      return {
        ...prev,
        categories: newCategories
      };
    });
    setHasChanges(true);
  };

  const deleteService = (categoryIndex, serviceIndex) => {
    if (window.confirm("Delete this service?")) {
      setContent(prev => {
        const newCategories = [...prev.categories];
        newCategories[categoryIndex].services = newCategories[categoryIndex].services.filter((_, i) => i !== serviceIndex);
        return {
          ...prev,
          categories: newCategories
        };
      });
      setHasChanges(true);
    }
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
          Service Categories
        </h2>
        <button
          onClick={addCategory}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="space-y-4">
        {(content || []).map((category, catIdx) => (
          <div key={catIdx} className="border border-white/10 rounded-lg bg-slate-800/50 overflow-hidden">
            <div
              className="p-4 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => setExpandedCategory(expandedCategory === catIdx ? null : catIdx)}
            >
              <div className="flex-1 flex items-center gap-3">
                <div className="text-indigo-300">
                  {expandedCategory === catIdx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold">{category.title}</h3>
                  <p className="text-sm text-slate-400">{category.badge} • {category.services.length} services</p>
                </div>
                <span className="text-xs text-slate-500 bg-slate-700/50 px-2 py-1 rounded">
                  {expandedCategory === catIdx ? "Click to collapse" : "Click to edit"}
                </span>
              </div>
              <div className="flex gap-2 ml-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteCategory(catIdx);
                  }}
                  className="p-2 text-red-400 hover:bg-red-900/20 rounded transition-colors"
                  title="Delete category"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {expandedCategory === catIdx && (
              <div className="p-4 border-t border-white/10 bg-slate-900/50 space-y-4">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                  <div className="w-1 h-4 bg-indigo-400 rounded"></div>
                  <h4 className="text-sm font-medium text-slate-300">Edit Category Details</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
                    <input
                      type="text"
                      value={category.badge}
                      onChange={(e) => updateCategory(catIdx, "badge", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Icon (Lucide name)</label>
                    <input
                      type="text"
                      value={category.icon}
                      onChange={(e) => updateCategory(catIdx, "icon", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                  <input
                    type="text"
                    value={category.title}
                    onChange={(e) => updateCategory(catIdx, "title", e.target.value)}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                  <textarea
                    value={category.description}
                    onChange={(e) => updateCategory(catIdx, "description", e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                  />
                </div>

                {/* Services */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-medium text-slate-300">Services ({category.services.length})</label>
                    <button
                      onClick={() => addService(catIdx)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-sm"
                    >
                      <Plus size={16} />
                      Add Service
                    </button>
                  </div>

                  <div className="space-y-3">
                    {category.services.map((service, svcIdx) => (
                      <ServiceEditor
                        key={svcIdx}
                        service={service}
                        categoryIndex={catIdx}
                        serviceIndex={svcIdx}
                        updateService={updateService}
                        deleteService={deleteService}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {(!content || content.length === 0) && (
          <div className="text-center text-slate-400 py-8">
            <p>No categories configured. Click above to add your first category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Service Editor Component
const ServiceEditor = ({ service, categoryIndex, serviceIndex, updateService, deleteService }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-white/10 rounded-lg bg-slate-900/50 overflow-hidden">
      <div
        className="p-3 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3 flex-1">
          <div className="text-indigo-300">
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
          <div className="flex-1">
            <h4 className="text-white font-medium">{service.title}</h4>
            <p className="text-xs text-slate-500">{service.icon}</p>
          </div>
          <span className="text-xs text-slate-500 bg-slate-800/70 px-2 py-0.5 rounded">
            {expanded ? "Collapse" : "Edit"}
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteService(categoryIndex, serviceIndex);
          }}
          className="p-1.5 text-red-400 hover:bg-red-900/20 rounded ml-2 transition-colors"
          title="Delete service"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {expanded && (
        <div className="p-3 border-t border-white/10 bg-black/20 space-y-3">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
            <div className="w-1 h-3 bg-indigo-400 rounded"></div>
            <h5 className="text-xs font-medium text-slate-300">Service Details</h5>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Icon</label>
              <input
                type="text"
                value={service.icon}
                onChange={(e) => updateService(categoryIndex, serviceIndex, "icon", e.target.value)}
                className="w-full px-2 py-1.5 bg-slate-800 border border-white/10 rounded text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Title</label>
              <input
                type="text"
                value={service.title}
                onChange={(e) => updateService(categoryIndex, serviceIndex, "title", e.target.value)}
                className="w-full px-2 py-1.5 bg-slate-800 border border-white/10 rounded text-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Description</label>
            <textarea
              value={service.description}
              onChange={(e) => updateService(categoryIndex, serviceIndex, "description", e.target.value)}
              rows={2}
              className="w-full px-2 py-1.5 bg-slate-800 border border-white/10 rounded text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Quality (one per line)</label>
            <textarea
              value={service.quality?.join("\n") || ""}
              onChange={(e) => updateService(categoryIndex, serviceIndex, "quality", e.target.value.split("\n").filter(Boolean))}
              rows={3}
              className="w-full px-2 py-1.5 bg-slate-800 border border-white/10 rounded text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Deliverables (one per line)</label>
            <textarea
              value={service.deliverables?.join("\n") || ""}
              onChange={(e) => updateService(categoryIndex, serviceIndex, "deliverables", e.target.value.split("\n").filter(Boolean))}
              rows={3}
              className="w-full px-2 py-1.5 bg-slate-800 border border-white/10 rounded text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Tags (comma-separated)</label>
            <input
              type="text"
              value={service.tags?.join(", ") || ""}
              onChange={(e) => updateService(categoryIndex, serviceIndex, "tags", e.target.value.split(",").map(t => t.trim()).filter(Boolean))}
              className="w-full px-2 py-1.5 bg-slate-800 border border-white/10 rounded text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Metrics</label>
            <div className="space-y-2">
              {service.metrics?.map((metric, metricIdx) => (
                <div key={metricIdx} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Label"
                    value={metric.label}
                    onChange={(e) => {
                      const newMetrics = [...service.metrics];
                      newMetrics[metricIdx] = { ...metric, label: e.target.value };
                      updateService(categoryIndex, serviceIndex, "metrics", newMetrics);
                    }}
                    className="flex-1 px-2 py-1 bg-slate-800 border border-white/10 rounded text-white text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Value"
                    value={metric.value}
                    onChange={(e) => {
                      const newMetrics = [...service.metrics];
                      newMetrics[metricIdx] = { ...metric, value: e.target.value };
                      updateService(categoryIndex, serviceIndex, "metrics", newMetrics);
                    }}
                    className="flex-1 px-2 py-1 bg-slate-800 border border-white/10 rounded text-white text-xs"
                  />
                  <button
                    onClick={() => {
                      const newMetrics = service.metrics.filter((_, i) => i !== metricIdx);
                      updateService(categoryIndex, serviceIndex, "metrics", newMetrics);
                    }}
                    className="p-1 text-red-400 hover:bg-red-900/20 rounded"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => {
                  const newMetrics = [...(service.metrics || []), { label: "", value: "" }];
                  updateService(categoryIndex, serviceIndex, "metrics", newMetrics);
                }}
                className="w-full px-2 py-1 bg-slate-800 hover:bg-slate-700 border border-white/10 rounded text-slate-400 text-xs flex items-center justify-center gap-1"
              >
                <Plus size={14} />
                Add Metric
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Engagement Models Editor
const EngagementModelsEditor = ({ content, setContent, setHasChanges }) => {
  const addModel = () => {
    setContent(prev => ({
      ...prev,
      engagementModels: [...prev.engagementModels, {
        id: `model-${Date.now()}`,
        title: "New Model",
        meta: "Best for: X",
        duration: "N weeks",
        description: "",
        bullets: []
      }]
    }));
    setHasChanges(true);
  };

  const updateModel = (index, field, value) => {
    setContent(prev => {
      const newModels = [...prev.engagementModels];
      newModels[index] = {
        ...newModels[index],
        [field]: value
      };
      return {
        ...prev,
        engagementModels: newModels
      };
    });
    setHasChanges(true);
  };

  const deleteModel = (index) => {
    if (window.confirm("Delete this engagement model?")) {
      setContent(prev => ({
        ...prev,
        engagementModels: prev.engagementModels.filter((_, i) => i !== index)
      }));
      setHasChanges(true);
    }
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
          Engagement Models
        </h2>
        <button
          onClick={addModel}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm"
        >
          <Plus size={18} />
          Add Model
        </button>
      </div>

      <div className="grid gap-4">
        {(content || []).map((model, idx) => (
          <div key={idx} className="bg-slate-800/50 border border-white/10 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-white font-semibold">{model.title}</h3>
              <button
                onClick={() => deleteModel(idx)}
                className="p-1.5 text-red-400 hover:bg-red-900/20 rounded"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Title</label>
                  <input
                    type="text"
                    value={model.title}
                    onChange={(e) => updateModel(idx, "title", e.target.value)}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Meta</label>
                  <input
                    type="text"
                    value={model.meta}
                    onChange={(e) => updateModel(idx, "meta", e.target.value)}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Duration</label>
                <input
                  type="text"
                  value={model.duration}
                  onChange={(e) => updateModel(idx, "duration", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Description</label>
                <textarea
                  value={model.description}
                  onChange={(e) => updateModel(idx, "description", e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Bullets (one per line)</label>
                <textarea
                  value={model.bullets?.join("\n") || ""}
                  onChange={(e) => updateModel(idx, "bullets", e.target.value.split("\n").filter(Boolean))}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
              </div>
            </div>
          </div>
        ))}

        {(!content || content.length === 0) && (
          <div className="text-center text-slate-400 py-8">
            <p>No engagement models configured.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Stack Editor
const StackEditor = ({ content, setContent, setHasChanges }) => {
  const addTech = () => {
    setContent(prev => ({
      ...prev,
      stack: [...prev.stack, "New Tech"]
    }));
    setHasChanges(true);
  };

  const updateTech = (index, value) => {
    setContent(prev => {
      const newStack = [...prev.stack];
      newStack[index] = value;
      return {
        ...prev,
        stack: newStack
      };
    });
    setHasChanges(true);
  };

  const deleteTech = (index) => {
    setContent(prev => ({
      ...prev,
      stack: prev.stack.filter((_, i) => i !== index)
    }));
    setHasChanges(true);
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
          Tech Stack
        </h2>
        <button
          onClick={addTech}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm"
        >
          <Plus size={18} />
          Add Technology
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {(content || []).map((tech, idx) => (
          <div key={idx} className="flex items-center gap-2 bg-slate-800/50 p-2 rounded-lg border border-white/10">
            <input
              type="text"
              value={tech}
              onChange={(e) => updateTech(idx, e.target.value)}
              className="flex-1 px-2 py-1 bg-slate-700 border border-white/10 rounded text-white text-sm"
            />
            <button
              onClick={() => deleteTech(idx)}
              className="p-1 text-red-400 hover:bg-red-900/20 rounded"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Security Baseline Editor
const SecurityBaselineEditor = ({ content, setContent, setHasChanges }) => {
  const updateField = (field, value) => {
    setContent(prev => ({
      ...prev,
      securityBaseline: {
        ...prev.securityBaseline,
        [field]: value
      }
    }));
    setHasChanges(true);
  };

  const addTag = () => {
    updateField("tags", [...(content?.tags || []), "New tag"]);
  };

  const updateTag = (index, value) => {
    const newTags = [...(content?.tags || [])];
    newTags[index] = value;
    updateField("tags", newTags);
  };

  const deleteTag = (index) => {
    updateField("tags", (content?.tags || []).filter((_, i) => i !== index));
  };

  const safeContent = {
    enabled: content?.enabled || false,
    badge: content?.badge || '',
    heading: content?.heading || '',
    description: content?.description || '',
    tags: content?.tags || [],
    buttons: {
      primary: {
        text: content?.buttons?.primary?.text || '',
        show: content?.buttons?.primary?.show !== undefined ? content.buttons.primary.show : true
      },
      secondary: {
        text: content?.buttons?.secondary?.text || '',
        show: content?.buttons?.secondary?.show !== undefined ? content.buttons.secondary.show : true
      }
    }
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
        Security Baseline Section
      </h2>

      <div className="space-y-4">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <input
              type="checkbox"
              checked={safeContent.enabled}
              onChange={(e) => updateField("enabled", e.target.checked)}
              className="w-4 h-4"
            />
            Enable this section
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
            <input
              type="text"
              value={safeContent.badge}
              onChange={(e) => updateField("badge", e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Heading</label>
            <input
              type="text"
              value={safeContent.heading}
              onChange={(e) => updateField("heading", e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            value={safeContent.description}
            onChange={(e) => updateField("description", e.target.value)}
            rows={2}
            className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-slate-300">Tags</label>
            <button
              onClick={addTag}
              className="flex items-center gap-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs"
            >
              <Plus size={14} />
              Add Tag
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {safeContent.tags.map((tag, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-slate-800/50 p-2 rounded border border-white/10">
                <input
                  type="text"
                  value={tag}
                  onChange={(e) => updateTag(idx, e.target.value)}
                  className="flex-1 px-2 py-1 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
                <button
                  onClick={() => deleteTag(idx)}
                  className="p-1 text-red-400 hover:bg-red-900/20 rounded"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Primary Button Text</label>
            <input
              type="text"
              value={safeContent.buttons.primary.text}
              onChange={(e) => updateField("buttons", {
                ...safeContent.buttons,
                primary: { ...safeContent.buttons.primary, text: e.target.value }
              })}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
            <label className="flex items-center gap-2 mt-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={safeContent.buttons.primary.show}
                onChange={(e) => updateField("buttons", {
                  ...safeContent.buttons,
                  primary: { ...safeContent.buttons.primary, show: e.target.checked }
                })}
                className="w-4 h-4"
              />
              Show button
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Secondary Button Text</label>
            <input
              type="text"
              value={safeContent.buttons.secondary.text}
              onChange={(e) => updateField("buttons", {
                ...safeContent.buttons,
                secondary: { ...safeContent.buttons.secondary, text: e.target.value }
              })}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
            <label className="flex items-center gap-2 mt-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={safeContent.buttons.secondary.show}
                onChange={(e) => updateField("buttons", {
                  ...safeContent.buttons,
                  secondary: { ...safeContent.buttons.secondary, show: e.target.checked }
                })}
                className="w-4 h-4"
              />
              Show button
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

// FAQs Editor
const FAQsEditor = ({ content, setContent, setHasChanges }) => {
  const addFAQ = () => {
    setContent(prev => ({
      ...prev,
      faqs: [...prev.faqs, {
        id: `faq-${Date.now()}`,
        question: "New Question?",
        answer: "Answer here."
      }]
    }));
    setHasChanges(true);
  };

  const updateFAQ = (index, field, value) => {
    setContent(prev => {
      const newFAQs = [...prev.faqs];
      newFAQs[index] = {
        ...newFAQs[index],
        [field]: value
      };
      return {
        ...prev,
        faqs: newFAQs
      };
    });
    setHasChanges(true);
  };

  const deleteFAQ = (index) => {
    setContent(prev => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index)
    }));
    setHasChanges(true);
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
          FAQs
        </h2>
        <button
          onClick={addFAQ}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm"
        >
          <Plus size={18} />
          Add FAQ
        </button>
      </div>

      <div className="space-y-3">
        {(content || []).map((faq, idx) => (
          <div key={idx} className="bg-slate-800/50 border border-white/10 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs text-slate-500">FAQ #{idx + 1}</span>
              <button
                onClick={() => deleteFAQ(idx)}
                className="p-1.5 text-red-400 hover:bg-red-900/20 rounded"
              >
                <Trash2 size={14} />
              </button>
            </div>

            <div className="space-y-2">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Question</label>
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => updateFAQ(idx, "question", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Answer</label>
                <textarea
                  value={faq.answer}
                  onChange={(e) => updateFAQ(idx, "answer", e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white text-sm"
                />
              </div>
            </div>
          </div>
        ))}

        {(!content || content.length === 0) && (
          <div className="text-center text-slate-400 py-8">
            <p>No FAQs configured.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Final CTA Editor
const FinalCTAEditor = ({ content, updateField }) => {
  const updateCTAField = (field, value) => updateField("finalCta", field, value);

  const safeContent = {
    badge: content?.badge || '',
    heading: content?.heading || '',
    description: content?.description || '',
    buttons: {
      primary: {
        text: content?.buttons?.primary?.text || '',
        show: content?.buttons?.primary?.show !== undefined ? content.buttons.primary.show : true
      },
      secondary: {
        text: content?.buttons?.secondary?.text || '',
        show: content?.buttons?.secondary?.show !== undefined ? content.buttons.secondary.show : true
      }
    },
    footer: content?.footer || ''
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>
        Final CTA Section
      </h2>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Badge</label>
            <input
              type="text"
              value={safeContent.badge}
              onChange={(e) => updateCTAField("badge", e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Heading</label>
            <input
              type="text"
              value={safeContent.heading}
              onChange={(e) => updateCTAField("heading", e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            value={safeContent.description}
            onChange={(e) => updateCTAField("description", e.target.value)}
            rows={2}
            className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Primary Button</label>
            <input
              type="text"
              value={safeContent.buttons.primary.text}
              onChange={(e) => updateCTAField("buttons", {
                ...safeContent.buttons,
                primary: { ...safeContent.buttons.primary, text: e.target.value }
              })}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
            <label className="flex items-center gap-2 mt-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={safeContent.buttons.primary.show}
                onChange={(e) => updateCTAField("buttons", {
                  ...safeContent.buttons,
                  primary: { ...safeContent.buttons.primary, show: e.target.checked }
                })}
                className="w-4 h-4"
              />
              Show button
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Secondary Button</label>
            <input
              type="text"
              value={safeContent.buttons.secondary.text}
              onChange={(e) => updateCTAField("buttons", {
                ...safeContent.buttons,
                secondary: { ...safeContent.buttons.secondary, text: e.target.value }
              })}
              className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
            />
            <label className="flex items-center gap-2 mt-2 text-sm text-slate-400">
              <input
                type="checkbox"
                checked={safeContent.buttons.secondary.show}
                onChange={(e) => updateCTAField("buttons", {
                  ...safeContent.buttons,
                  secondary: { ...safeContent.buttons.secondary, show: e.target.checked }
                })}
                className="w-4 h-4"
              />
              Show button
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Footer Text</label>
          <input
            type="text"
            value={safeContent.footer}
            onChange={(e) => updateCTAField("footer", e.target.value)}
            className="w-full px-3 py-2 bg-slate-800 border border-white/10 rounded text-white"
          />
        </div>
      </div>
    </div>
  );
};

export default AdminServicesContentPage;
