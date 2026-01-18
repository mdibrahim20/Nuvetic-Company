import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, RotateCcw, Download, Upload, Trash2, Plus, Check } from "lucide-react";
import { useContent } from "../hooks/useApi";
import { contentAPI } from "../services/api";
import { DashboardCard } from "../components/admin/DashboardComponents";
import Button from "../components/ui/Button";

const AdminWorkContentPage = () => {
  const { data: apiContent, loading: isLoading, error: loadError, refetch } = useContent('work');
  const [content, setContent] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (apiContent) {
      setContent(apiContent);
    }
  }, [apiContent]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("");
    try {
      await contentAPI.updateWork(content);
      setSaveStatus("saved");
      setHasChanges(false);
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
    if (window.confirm("Reset all content to defaults? This cannot be undone.")) {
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
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `nuvetic-work-content-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result);
        if (window.confirm("Import this content? Current content will be overwritten. Click Save to persist.")) {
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950">
        <div className="text-slate-400">Loading work content...</div>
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
    { id: 'filters', label: 'Filter Options', icon: '🔍' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'cta', label: 'Final CTA', icon: '🚀' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Work Page Content</h1>
            <p className="text-slate-400">Manage all content for the Work/Portfolio page</p>
          </div>
          
          <div className="flex items-center gap-3 flex-wrap">
            {hasChanges && (
              <span className="text-sm text-amber-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
                Unsaved changes
              </span>
            )}
            
            {saveStatus === 'saved' && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm text-green-400 flex items-center gap-2"
              >
                <Check size={16} /> Saved!
              </motion.span>
            )}
            
            <label className="cursor-pointer">
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              <Button variant="secondary" icon={Upload}>
                Import
              </Button>
            </label>
            
            <Button variant="secondary" icon={Download} onClick={handleExport}>
              Export
            </Button>
            
            <Button variant="outline" icon={RotateCcw} onClick={handleReset}>
              Reset
            </Button>
            
            <Button variant="primary" icon={Save} onClick={handleSave} disabled={!hasChanges || isSaving}>
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <DashboardCard title="Sections">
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
            </DashboardCard>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {activeSection === 'hero' && <HeroEditor content={content?.hero || {}} updateField={updateField} />}
            {activeSection === 'filters' && <FiltersEditor content={content?.filters || {}} setContent={setContent} setHasChanges={setHasChanges} />}
            {activeSection === 'projects' && <ProjectsEditor content={content?.projects || []} setContent={setContent} setHasChanges={setHasChanges} />}
            {activeSection === 'cta' && <CTAEditor content={content?.cta || {}} updateField={updateField} />}
          </div>
        </div>
      </div>
    </div>
  );
};

// Hero Editor
const HeroEditor = ({ content, updateField }) => {
  const updateHeroField = (field, value) => updateField("hero", field, value);

  const safeContent = {
    badge: content?.badge || '',
    title: content?.title || '',
    subtitle: content?.subtitle || ''
  };

  return (
    <DashboardCard title="Hero Section">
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
          <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
          <input
            type="text"
            value={safeContent.title}
            onChange={(e) => updateHeroField("title", e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
          <textarea
            value={safeContent.subtitle}
            onChange={(e) => updateHeroField("subtitle", e.target.value)}
            rows={3}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
    </DashboardCard>
  );
};

// Filters Editor
const FiltersEditor = ({ content, setContent, setHasChanges }) => {
  const updateArray = (field, value) => {
    setContent(prev => ({
      ...prev,
      filters: {
        ...prev.filters,
        [field]: value.split(',').map(s => s.trim()).filter(Boolean)
      }
    }));
    setHasChanges(true);
  };

  const safeContent = {
    types: content?.types || [],
    industries: content?.industries || [],
    sortOptions: content?.sortOptions || []
  };

  return (
    <DashboardCard title="Filter Options">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Project Types (comma-separated)
          </label>
          <input
            type="text"
            value={safeContent.types.join(', ')}
            onChange={(e) => updateArray('types', e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="All, Web, Mobile, AI, Security"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Industries (comma-separated)
          </label>
          <input
            type="text"
            value={safeContent.industries.join(', ')}
            onChange={(e) => updateArray('industries', e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="All, Banking, FinTech, Healthcare, etc."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Sort Options (comma-separated)
          </label>
          <input
            type="text"
            value={safeContent.sortOptions.join(', ')}
            onChange={(e) => updateArray('sortOptions', e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Newest, Oldest, A-Z"
          />
        </div>
      </div>
    </DashboardCard>
  );
};

// Projects Editor
const ProjectsEditor = ({ content, setContent, setHasChanges }) => {
  const [expandedProject, setExpandedProject] = useState(null);

  const addProject = () => {
    setContent(prev => ({
      ...prev,
      projects: [...prev.projects, {
        id: `p${Date.now()}`,
        title: "New Project",
        type: "Web",
        industry: "Technology",
        year: new Date().getFullYear(),
        stat: "New stat",
        color: "from-blue-600 to-indigo-600",
        url: "https://example.com",
        summary: "Project summary",
        problem: "Problem description",
        outcome: "Outcome description",
        stack: ["Tech1", "Tech2"]
      }]
    }));
    setHasChanges(true);
  };

  const updateProject = (index, field, value) => {
    setContent(prev => ({
      ...prev,
      projects: prev.projects.map((p, i) => 
        i === index ? { ...p, [field]: value } : p
      )
    }));
    setHasChanges(true);
  };

  const deleteProject = (index) => {
    if (window.confirm("Delete this project?")) {
      setContent(prev => ({
        ...prev,
        projects: prev.projects.filter((_, i) => i !== index)
      }));
      setHasChanges(true);
    }
  };

  return (
    <DashboardCard title="Projects">
      <div className="space-y-4">
        <div className="flex justify-end mb-4">
          <button
            onClick={addProject}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm"
          >
            <Plus size={18} />
            Add Project
          </button>
        </div>

        {(content || []).map((project, idx) => (
          <div key={project.id} className="border border-white/10 rounded-lg bg-slate-800/50">
            <div
              className="p-4 flex justify-between items-center cursor-pointer hover:bg-white/5"
              onClick={() => setExpandedProject(expandedProject === idx ? null : idx)}
            >
              <div className="flex-1">
                <h3 className="text-white font-semibold">{project.title}</h3>
                <p className="text-sm text-slate-400">{project.type} • {project.industry} • {project.year}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteProject(idx);
                }}
                className="p-2 text-red-400 hover:bg-red-900/20 rounded"
              >
                <Trash2 size={16} />
              </button>
            </div>

            {expandedProject === idx && (
              <div className="p-4 border-t border-white/10 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => updateProject(idx, "title", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Type</label>
                    <input
                      type="text"
                      value={project.type}
                      onChange={(e) => updateProject(idx, "type", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Industry</label>
                    <input
                      type="text"
                      value={project.industry}
                      onChange={(e) => updateProject(idx, "industry", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Year</label>
                    <input
                      type="number"
                      value={project.year}
                      onChange={(e) => updateProject(idx, "year", parseInt(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Stat</label>
                    <input
                      type="text"
                      value={project.stat}
                      onChange={(e) => updateProject(idx, "stat", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Gradient Colors</label>
                    <input
                      type="text"
                      value={project.color}
                      onChange={(e) => updateProject(idx, "color", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                      placeholder="from-blue-600 to-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">URL</label>
                    <input
                      type="url"
                      value={project.url}
                      onChange={(e) => updateProject(idx, "url", e.target.value)}
                      className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Summary</label>
                  <textarea
                    value={project.summary}
                    onChange={(e) => updateProject(idx, "summary", e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Problem</label>
                  <textarea
                    value={project.problem}
                    onChange={(e) => updateProject(idx, "problem", e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Outcome</label>
                  <textarea
                    value={project.outcome}
                    onChange={(e) => updateProject(idx, "outcome", e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Tech Stack (comma-separated)</label>
                  <input
                    type="text"
                    value={project.stack.join(', ')}
                    onChange={(e) => updateProject(idx, "stack", e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                    className="w-full px-3 py-2 bg-slate-700 border border-white/10 rounded text-white"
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

// CTA Editor
const CTAEditor = ({ content, updateField }) => {
  const updateCTAField = (field, value) => updateField("cta", field, value);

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
    <DashboardCard title="Final CTA Section">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Badge Text</label>
          <input
            type="text"
            value={safeContent.badge}
            onChange={(e) => updateCTAField("badge", e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Heading</label>
          <input
            type="text"
            value={safeContent.heading}
            onChange={(e) => updateCTAField("heading", e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            value={safeContent.description}
            onChange={(e) => updateCTAField("description", e.target.value)}
            rows={3}
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
            className="w-full px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
    </DashboardCard>
  );
};

export default AdminWorkContentPage;
