import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Save,
  RotateCcw,
  Download,
  Upload,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { homepageContentAPI } from '../utils/homepageContent';
import { DashboardCard } from '../components/admin/DashboardComponents';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const AdminHomepageContentPage = () => {
  const [content, setContent] = useState(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [hasChanges, setHasChanges] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [expandedSections, setExpandedSections] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      const data = await homepageContentAPI.getContent();
      setContent(data);
      setHasChanges(false);
    } catch (error) {
      console.error('Error loading content:', error);
      setSaveStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaveStatus('saving');
      const result = await homepageContentAPI.updateContent(content);
      if (result.success) {
        setSaveStatus('saved');
        setHasChanges(false);
        setTimeout(() => setSaveStatus(''), 2000);
      } else {
        setSaveStatus('error');
        setTimeout(() => setSaveStatus(''), 2000);
      }
    } catch (error) {
      console.error('Error saving content:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(''), 2000);
    }
  };

  const handleReset = async () => {
    if (confirm('Are you sure you want to reset all content to defaults? This cannot be undone.')) {
      try {
        setSaveStatus('resetting');
        const result = await homepageContentAPI.resetToDefaults();
        if (result.success) {
          setContent(result.data);
          setHasChanges(false);
          setSaveStatus('reset');
          setTimeout(() => setSaveStatus(''), 2000);
        }
      } catch (error) {
        console.error('Error resetting content:', error);
        setSaveStatus('error');
        setTimeout(() => setSaveStatus(''), 2000);
      }
    }
  };

  const handleExport = async () => {
    await homepageContentAPI.exportContent();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          setSaveStatus('importing');
          const result = await homepageContentAPI.importContent(event.target.result);
          if (result.success) {
            setContent(result.data);
            setHasChanges(false);
            setSaveStatus('imported');
            setTimeout(() => setSaveStatus(''), 2000);
          }
        } catch (error) {
          console.error('Error importing file:', error);
          alert('Error importing file: ' + error.message);
          setSaveStatus('error');
          setTimeout(() => setSaveStatus(''), 2000);
        }
      };
      reader.readAsText(file);
    }
  };

  const updateField = (path, value) => {
    const newContent = { ...content };
    const keys = path.split('.');
    let current = newContent;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = value;
    setContent(newContent);
    setHasChanges(true);
  };

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  if (loading || !content) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          <div className="text-slate-400">Loading homepage content...</div>
        </div>
      </div>
    );
  }

  const sections = [
    { id: 'hero', label: 'Hero Section', icon: '🎯' },
    { id: 'companies', label: 'Trust Bar / Companies', icon: '🏢' },
    { id: 'metrics', label: 'Metrics', icon: '📊' },
    { id: 'services', label: 'Services', icon: '⚡' },
    { id: 'pillars', label: 'Quality Pillars', icon: '💎' },
    { id: 'process', label: 'Process', icon: '🔄' },
    { id: 'work', label: 'Featured Work', icon: '💼' },
    { id: 'industries', label: 'Industries', icon: '🏭' },
    { id: 'insights', label: 'Insights & Newsletter', icon: '📰' },
    { id: 'faqs', label: 'FAQs', icon: '❓' },
    { id: 'cta', label: 'Final CTA Section', icon: '🎯' }
  ];

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Homepage Content</h1>
          <p className="text-slate-400">Manage all homepage sections and content dynamically</p>
        </div>
        
        <div className="flex items-center gap-3 flex-wrap">
          {hasChanges && (
            <span className="text-sm text-amber-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
              Unsaved changes
            </span>
          )}
          
          {saveStatus === 'saving' && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-blue-400 flex items-center gap-2"
            >
              <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
              Saving...
            </motion.span>
          )}
          
          {saveStatus === 'saved' && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-green-400 flex items-center gap-2"
            >
              <Check size={16} /> Saved to database!
            </motion.span>
          )}
          
          {saveStatus === 'error' && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-red-400 flex items-center gap-2"
            >
              <X size={16} /> Error saving
            </motion.span>
          )}
          
          {saveStatus === 'importing' && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-blue-400 flex items-center gap-2"
            >
              <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
              Importing...
            </motion.span>
          )}
          
          {saveStatus === 'imported' && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-green-400 flex items-center gap-2"
            >
              <Check size={16} /> Imported!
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
          
          <Button 
            variant="primary" 
            icon={Save} 
            onClick={handleSave} 
            disabled={!hasChanges || saveStatus === 'saving'}
          >
            {saveStatus === 'saving' ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Section Navigation */}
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

        {/* Main Content Area */}
        <div className="lg:col-span-3">
          {activeSection === 'hero' && <HeroEditor content={content.hero} updateField={updateField} />}
          {activeSection === 'companies' && <CompaniesEditor content={content.companies} updateField={updateField} />}
          {activeSection === 'metrics' && <MetricsEditor content={content.metrics} updateField={updateField} />}
          {activeSection === 'services' && <ServicesEditor content={content.services} updateField={updateField} />}
          {activeSection === 'pillars' && <PillarsEditor content={content.pillars} updateField={updateField} />}
          {activeSection === 'process' && <ProcessEditor content={content.process} updateField={updateField} />}
          {activeSection === 'work' && <WorkEditor content={content.work} updateField={updateField} />}
          {activeSection === 'industries' && <IndustriesEditor content={content.industries} updateField={updateField} />}
          {activeSection === 'insights' && <InsightsEditor content={content.insights} updateField={updateField} />}
          {activeSection === 'faqs' && <FAQsEditor content={content.faqs} updateField={updateField} />}
          {activeSection === 'cta' && <CTAEditor content={content.cta} updateField={updateField} />}
        </div>
      </div>
    </div>
  );
};

// Hero Section Editor
const HeroEditor = ({ content, updateField }) => (
  <DashboardCard title="Hero Section">
    <div className="space-y-6">
      {/* Badge */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold flex items-center gap-2">
          Badge
          <label className="relative inline-flex items-center cursor-pointer ml-auto">
            <input
              type="checkbox"
              checked={content.badge.show}
              onChange={(e) => updateField('hero.badge.show', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </h3>
        <input
          type="text"
          value={content.badge.text}
          onChange={(e) => updateField('hero.badge.text', e.target.value)}
          className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
          placeholder="Badge text"
        />
      </div>

      {/* Heading */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold">Heading</h3>
        <input
          type="text"
          value={content.heading.line1}
          onChange={(e) => updateField('hero.heading.line1', e.target.value)}
          className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
          placeholder="Heading line 1"
        />
        <input
          type="text"
          value={content.heading.line2}
          onChange={(e) => updateField('hero.heading.line2', e.target.value)}
          className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
          placeholder="Heading line 2 (gradient)"
        />
      </div>

      {/* Description */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold">Description</h3>
        <textarea
          value={content.description}
          onChange={(e) => updateField('hero.description', e.target.value)}
          className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 resize-none"
          rows="3"
          placeholder="Hero description"
        />
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold">Buttons</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-slate-400 mb-2 block">Primary Button</label>
            <input
              type="text"
              value={content.buttons.primary.text}
              onChange={(e) => updateField('hero.buttons.primary.text', e.target.value)}
              className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-2 block">Secondary Button</label>
            <input
              type="text"
              value={content.buttons.secondary.text}
              onChange={(e) => updateField('hero.buttons.secondary.text', e.target.value)}
              className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Trusted Stack */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold">Trusted Stack</h3>
        <div className="flex flex-wrap gap-2">
          {content.trustedStack.map((tech, index) => (
            <div key={index} className="flex items-center gap-2 bg-slate-950/50 border border-white/10 rounded-lg px-3 py-2">
              <input
                type="text"
                value={tech}
                onChange={(e) => {
                  const newStack = [...content.trustedStack];
                  newStack[index] = e.target.value;
                  updateField('hero.trustedStack', newStack);
                }}
                className="bg-transparent text-white text-sm focus:outline-none w-24"
              />
              <button
                onClick={() => {
                  const newStack = content.trustedStack.filter((_, i) => i !== index);
                  updateField('hero.trustedStack', newStack);
                }}
                className="text-red-400 hover:text-red-300"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          <button
            onClick={() => updateField('hero.trustedStack', [...content.trustedStack, 'NEW'])}
            className="flex items-center gap-2 bg-indigo-600/20 border border-indigo-500/50 rounded-lg px-3 py-2 text-indigo-400 hover:bg-indigo-600/30 text-sm"
          >
            <Plus size={14} /> Add Tech
          </button>
        </div>
      </div>
    </div>
  </DashboardCard>
);

// Companies Editor
const CompaniesEditor = ({ content, updateField }) => (
  <DashboardCard title="Trust Bar / Companies">
    <div className="space-y-4">
      {content.map((company, index) => (
        <div key={index} className="flex items-center gap-4 p-4 bg-slate-950/50 border border-white/10 rounded-lg">
          <div className="flex-1 grid grid-cols-2 gap-4">
            <input
              type="text"
              value={company.name}
              onChange={(e) => {
                const newCompanies = [...content];
                newCompanies[index].name = e.target.value;
                updateField('companies', newCompanies);
              }}
              className="bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
              placeholder="Company name"
            />
            <input
              type="text"
              value={company.logo}
              onChange={(e) => {
                const newCompanies = [...content];
                newCompanies[index].logo = e.target.value;
                updateField('companies', newCompanies);
              }}
              className="bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
              placeholder="Logo path"
            />
          </div>
          <button
            onClick={() => {
              const newCompanies = content.filter((_, i) => i !== index);
              updateField('companies', newCompanies);
            }}
            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
      
      <button
        onClick={() => updateField('companies', [...content, { name: 'New Company', logo: '/logos/new.svg' }])}
        className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
      >
        <Plus size={20} /> Add Company
      </button>
    </div>
  </DashboardCard>
);

// Services Editor
const ServicesEditor = ({ content, updateField }) => (
  <DashboardCard title="Services Section">
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <label className="text-white font-semibold">Enable Section</label>
        <input
          type="checkbox"
          checked={content.enabled}
          onChange={(e) => updateField('services.enabled', e.target.checked)}
          className="w-11 h-6 bg-slate-700 rounded-full"
        />
      </div>

      {content.items.map((service, index) => (
        <div key={service.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-white font-semibold">{service.title}</h4>
            <button
              onClick={() => {
                const newServices = content.items.filter((_, i) => i !== index);
                updateField('services.items', newServices);
              }}
              className="text-red-400 hover:text-red-300"
            >
              <Trash2 size={16} />
            </button>
          </div>
          
          <input
            type="text"
            value={service.title}
            onChange={(e) => {
              const newServices = [...content.items];
              newServices[index].title = e.target.value;
              updateField('services.items', newServices);
            }}
            className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
            placeholder="Service title"
          />
          
          <textarea
            value={service.description}
            onChange={(e) => {
              const newServices = [...content.items];
              newServices[index].description = e.target.value;
              updateField('services.items', newServices);
            }}
            className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
            rows="2"
            placeholder="Description"
          />
          
          <div className="flex flex-wrap gap-2">
            {service.tags.map((tag, tagIndex) => (
              <span key={tagIndex} className="px-2 py-1 bg-indigo-600/20 text-indigo-400 rounded text-xs">
                {tag}
                <button
                  onClick={() => {
                    const newServices = [...content.items];
                    newServices[index].tags = service.tags.filter((_, i) => i !== tagIndex);
                    updateField('services.items', newServices);
                  }}
                  className="ml-1 text-indigo-300"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </DashboardCard>
);

// Simplified editors for other sections (similar pattern)
const PillarsEditor = ({ content, updateField }) => {
  const pillarsData = content || { enabled: true, heading: '', items: [] };
  
  return (
    <DashboardCard title="Quality Pillars">
      <div className="space-y-4">
        <div>
          <label className="block text-slate-400 text-xs mb-1">Section Heading</label>
          <input
            type="text"
            value={pillarsData.heading || ''}
            onChange={(e) => updateField('pillars.heading', e.target.value)}
            className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
            placeholder="Built on Engineering Excellence"
          />
        </div>

        <div className="border-t border-white/10 pt-4">
          <h3 className="text-white font-semibold text-sm mb-3">Quality Pillars</h3>
          {pillarsData.items && pillarsData.items.length > 0 ? (
            pillarsData.items.map((pillar, index) => (
              <div key={pillar.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3 mb-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 text-xs mb-1">Title</label>
                    <input
                      type="text"
                      value={pillar.title}
                      onChange={(e) => {
                        const newPillars = [...pillarsData.items];
                        newPillars[index].title = e.target.value;
                        updateField('pillars.items', newPillars);
                      }}
                      className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                      placeholder="Security"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs mb-1">Icon Name</label>
                    <input
                      type="text"
                      value={pillar.icon}
                      onChange={(e) => {
                        const newPillars = [...pillarsData.items];
                        newPillars[index].icon = e.target.value;
                        updateField('pillars.items', newPillars);
                      }}
                      className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                      placeholder="Shield"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Score (0-10)</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={pillar.score}
                    onChange={(e) => {
                      const newPillars = [...pillarsData.items];
                      newPillars[index].score = parseFloat(e.target.value);
                      updateField('pillars.items', newPillars);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    placeholder="9.6"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Description</label>
                  <textarea
                    value={pillar.description}
                    onChange={(e) => {
                      const newPillars = [...pillarsData.items];
                      newPillars[index].description = e.target.value;
                      updateField('pillars.items', newPillars);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
                    rows="2"
                    placeholder="Description"
                  />
                </div>
                <button
                  onClick={() => {
                    const newPillars = pillarsData.items.filter((_, i) => i !== index);
                    updateField('pillars.items', newPillars);
                  }}
                  className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
                >
                  <Trash2 size={14} /> Remove Pillar
                </button>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 py-8">
              <p>No pillars configured. Click below to add your first pillar.</p>
            </div>
          )}
          
          <button
            onClick={() => updateField('pillars.items', [
              ...(pillarsData.items || []),
              { id: `pillar-${Date.now()}`, icon: 'Sparkles', title: 'New Pillar', score: 9.0, description: 'Description here' }
            ])}
            className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
          >
            <Plus size={20} /> Add Pillar
          </button>
        </div>
      </div>
    </DashboardCard>
  );
};

const ProcessEditor = ({ content, updateField }) => {
  const processData = content || { enabled: true, heading: '', items: [] };
  
  return (
    <DashboardCard title="Process Steps">
      <div className="space-y-4">
        <div>
          <label className="block text-slate-400 text-xs mb-1">Section Heading</label>
          <input
            type="text"
            value={processData.heading || ''}
            onChange={(e) => updateField('process.heading', e.target.value)}
            className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
            placeholder="How We Deliver"
          />
        </div>

        <div className="border-t border-white/10 pt-4">
          <h3 className="text-white font-semibold text-sm mb-3">Process Steps</h3>
          {processData.items && processData.items.length > 0 ? (
            processData.items.map((step, index) => (
              <div key={step.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3 mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    Step {index + 1}
                  </span>
                  <button
                    onClick={() => {
                      const newSteps = processData.items.filter((_, i) => i !== index);
                      updateField('process.items', newSteps);
                    }}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Title</label>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => {
                      const newSteps = [...processData.items];
                      newSteps[index].title = e.target.value;
                      updateField('process.items', newSteps);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    placeholder="Discovery Sprint"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Description</label>
                  <textarea
                    value={step.description}
                    onChange={(e) => {
                      const newSteps = [...processData.items];
                      newSteps[index].description = e.target.value;
                      updateField('process.items', newSteps);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
                    rows="2"
                    placeholder="Description"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Meta Info (outputs, deliverables)</label>
                  <input
                    type="text"
                    value={step.meta}
                    onChange={(e) => {
                      const newSteps = [...processData.items];
                      newSteps[index].meta = e.target.value;
                      updateField('process.items', newSteps);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    placeholder="Outputs: roadmap, estimates, architecture direction"
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 py-8">
              <p>No process steps configured. Click below to add your first step.</p>
            </div>
          )}
          
          <button
            onClick={() => updateField('process.items', [
              ...(processData.items || []),
              { id: `process-${Date.now()}`, title: 'New Step', description: 'Step description', meta: 'Outputs: deliverables' }
            ])}
            className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
          >
            <Plus size={20} /> Add Step
          </button>
        </div>
      </div>
    </DashboardCard>
  );
};

const WorkEditor = ({ content, updateField }) => {
  const workData = content || { enabled: true, heading: '', subheading: '', items: [] };
  
  return (
    <DashboardCard title="Featured Work">
      <div className="space-y-4">
        <div className="grid gap-3">
          <div>
            <label className="block text-slate-400 text-xs mb-1">Section Heading</label>
            <input
              type="text"
              value={workData.heading || ''}
              onChange={(e) => updateField('work.heading', e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
              placeholder="Featured Work"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1">Subheading</label>
            <input
              type="text"
              value={workData.subheading || ''}
              onChange={(e) => updateField('work.subheading', e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
              placeholder="Real problems. Real outcomes."
            />
          </div>
        </div>

        <div className="border-t border-white/10 pt-4">
          <h3 className="text-white font-semibold text-sm mb-3">Case Studies</h3>
          {workData.items && workData.items.length > 0 ? (
            workData.items.map((work, index) => (
              <div key={work.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3 mb-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 text-xs mb-1">Title</label>
                    <input
                      type="text"
                      value={work.title}
                      onChange={(e) => {
                        const newWork = [...workData.items];
                        newWork[index].title = e.target.value;
                        updateField('work.items', newWork);
                      }}
                      className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                      placeholder="Project Title"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs mb-1">Category</label>
                    <input
                      type="text"
                      value={work.category}
                      onChange={(e) => {
                        const newWork = [...workData.items];
                        newWork[index].category = e.target.value;
                        updateField('work.items', newWork);
                      }}
                      className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                      placeholder="Web + Data"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Problem Statement</label>
                  <textarea
                    value={work.problem}
                    onChange={(e) => {
                      const newWork = [...workData.items];
                      newWork[index].problem = e.target.value;
                      updateField('work.items', newWork);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
                    rows="2"
                    placeholder="The challenge..."
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Outcome</label>
                  <textarea
                    value={work.outcome}
                    onChange={(e) => {
                      const newWork = [...workData.items];
                      newWork[index].outcome = e.target.value;
                      updateField('work.items', newWork);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
                    rows="2"
                    placeholder="The result..."
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={work.tags.join(', ')}
                    onChange={(e) => {
                      const newWork = [...workData.items];
                      newWork[index].tags = e.target.value.split(',').map(t => t.trim());
                      updateField('work.items', newWork);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    placeholder="Next.js, PostgreSQL, ETL"
                  />
                </div>
                <button
                  onClick={() => {
                    const newWork = workData.items.filter((_, i) => i !== index);
                    updateField('work.items', newWork);
                  }}
                  className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
                >
                  <Trash2 size={14} /> Remove Case Study
                </button>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 py-8">
              <p>No case studies configured. Click below to add your first project.</p>
            </div>
          )}
          
          <button
            onClick={() => updateField('work.items', [
              ...(workData.items || []),
              {
                id: `work-${Date.now()}`,
                title: 'New Project',
                category: 'Category',
                problem: 'Problem statement',
                outcome: 'Outcome achieved',
                tags: ['Tag1', 'Tag2']
              }
            ])}
            className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
          >
            <Plus size={20} /> Add Case Study
          </button>
        </div>
      </div>
    </DashboardCard>
  );
};

const IndustriesEditor = ({ content, updateField }) => {
  const industriesData = content || { enabled: true, heading: '', items: [] };
  
  return (
    <DashboardCard title="Industries">
      <div className="space-y-4">
        <div>
          <label className="block text-slate-400 text-xs mb-1">Section Heading</label>
          <input
            type="text"
            value={industriesData.heading || ''}
            onChange={(e) => updateField('industries.heading', e.target.value)}
            className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
            placeholder="Industries We Serve"
          />
        </div>

        <div className="border-t border-white/10 pt-4">
          <h3 className="text-white font-semibold text-sm mb-3">Industry Focus Areas</h3>
          {industriesData.items && industriesData.items.length > 0 ? (
            industriesData.items.map((industry, index) => (
              <div key={industry.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3 mb-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 text-xs mb-1">Title</label>
                    <input
                      type="text"
                      value={industry.title}
                      onChange={(e) => {
                        const newIndustries = [...industriesData.items];
                        newIndustries[index].title = e.target.value;
                        updateField('industries.items', newIndustries);
                      }}
                      className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                      placeholder="FinTech"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs mb-1">Icon Name</label>
                    <input
                      type="text"
                      value={industry.icon}
                      onChange={(e) => {
                        const newIndustries = [...industriesData.items];
                        newIndustries[index].icon = e.target.value;
                        updateField('industries.items', newIndustries);
                      }}
                      className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                      placeholder="LineChart"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Description</label>
                  <textarea
                    value={industry.description}
                    onChange={(e) => {
                      const newIndustries = [...industriesData.items];
                      newIndustries[index].description = e.target.value;
                      updateField('industries.items', newIndustries);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
                    rows="2"
                    placeholder="Description"
                  />
                </div>
                <button
                  onClick={() => {
                    const newIndustries = industriesData.items.filter((_, i) => i !== index);
                    updateField('industries.items', newIndustries);
                  }}
                  className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
                >
                  <Trash2 size={14} /> Remove Industry
                </button>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 py-8">
              <p>No industries configured. Click below to add your first industry.</p>
            </div>
          )}
          
          <button
            onClick={() => updateField('industries.items', [
              ...(industriesData.items || []),
              { id: `industry-${Date.now()}`, icon: 'Boxes', title: 'New Industry', description: 'Industry description' }
            ])}
            className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
          >
            <Plus size={20} /> Add Industry
          </button>
        </div>
      </div>
    </DashboardCard>
  );
};

const FAQsEditor = ({ content, updateField }) => (
  <DashboardCard title="FAQs">
    <div className="space-y-4">
      {content.items.map((faq, index) => (
        <div key={faq.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <input
              type="text"
              value={faq.question}
              onChange={(e) => {
                const newFAQs = [...content.items];
                newFAQs[index].question = e.target.value;
                updateField('faqs.items', newFAQs);
              }}
              className="flex-1 bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm font-semibold"
              placeholder="Question"
            />
            <button
              onClick={() => {
                const newFAQs = content.items.filter((_, i) => i !== index);
                updateField('faqs.items', newFAQs);
              }}
              className="ml-2 text-red-400 hover:text-red-300"
            >
              <Trash2 size={16} />
            </button>
          </div>
          
          <textarea
            value={faq.answer}
            onChange={(e) => {
              const newFAQs = [...content.items];
              newFAQs[index].answer = e.target.value;
              updateField('faqs.items', newFAQs);
            }}
            className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
            rows="2"
            placeholder="Answer"
          />
        </div>
      ))}
      
      <button
        onClick={() => updateField('faqs.items', [...content.items, { id: `faq-${Date.now()}`, question: 'New question?', answer: 'New answer' }])}
        className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
      >
        <Plus size={20} /> Add FAQ
      </button>
    </div>
  </DashboardCard>
);

// Metrics Editor
const MetricsEditor = ({ content, updateField }) => {
  // Ensure content exists with defaults
  const metricsData = content || { enabled: true, items: [] };
  
  return (
    <DashboardCard title="Metrics Section">
      <div className="space-y-4">
        {metricsData.items && metricsData.items.length > 0 ? (
          metricsData.items.map((metric, index) => (
            <div key={metric.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Value</label>
                  <input
                    type="text"
                    value={metric.value}
                    onChange={(e) => {
                      const newMetrics = [...metricsData.items];
                      newMetrics[index].value = e.target.value;
                      updateField('metrics.items', newMetrics);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    placeholder="24h"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Icon Name</label>
                  <input
                    type="text"
                    value={metric.icon}
                    onChange={(e) => {
                      const newMetrics = [...metricsData.items];
                      newMetrics[index].icon = e.target.value;
                      updateField('metrics.items', newMetrics);
                    }}
                    className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    placeholder="Mail"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Label</label>
                <input
                  type="text"
                  value={metric.label}
                  onChange={(e) => {
                    const newMetrics = [...metricsData.items];
                    newMetrics[index].label = e.target.value;
                    updateField('metrics.items', newMetrics);
                  }}
                  className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                  placeholder="Avg. response time"
                />
              </div>
              <button
                onClick={() => {
                  const newMetrics = metricsData.items.filter((_, i) => i !== index);
                  updateField('metrics.items', newMetrics);
                }}
                className="text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
              >
                <Trash2 size={14} /> Remove Metric
              </button>
            </div>
          ))
        ) : (
          <div className="text-center text-slate-400 py-8">
            <p>No metrics configured. Click below to add your first metric.</p>
          </div>
        )}
      
      <button
        onClick={() => updateField('metrics.items', [
          ...(metricsData.items || []),
          { id: `metric-${Date.now()}`, value: 'New', label: 'New metric', icon: 'Zap' }
        ])}
        className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
      >
        <Plus size={20} /> Add Metric
      </button>
      <p className="text-xs text-slate-500 mt-2">
        Available icons: Mail, Gauge, Shield, Workflow, Zap, etc. (Lucide React icons)
      </p>
    </div>
  </DashboardCard>
  );
};

// Insights Editor
const InsightsEditor = ({ content, updateField }) => (
  <DashboardCard title="Insights & Newsletter">
    <div className="space-y-6">
      {/* Section Header */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold text-sm">Section Header</h3>
        <div className="grid gap-3">
          <div>
            <label className="block text-slate-400 text-xs mb-1">Badge</label>
            <input
              type="text"
              value={content?.badge || ''}
              onChange={(e) => updateField('insights.badge', e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
              placeholder="Insights"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1">Heading</label>
            <input
              type="text"
              value={content?.heading || ''}
              onChange={(e) => updateField('insights.heading', e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
              placeholder="Engineering notes, AI patterns, and security playbooks"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1">Subheading</label>
            <textarea
              value={content?.subheading || ''}
              onChange={(e) => updateField('insights.subheading', e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
              rows="2"
              placeholder="We share practical learnings..."
            />
          </div>
        </div>
      </div>

      {/* Insight Posts */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold text-sm">Blog Posts</h3>
        {content?.items?.map((post, index) => (
          <div key={post.id} className="p-4 bg-slate-950/50 border border-white/10 rounded-lg space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-xs mb-1">Category</label>
                <input
                  type="text"
                  value={post.category}
                  onChange={(e) => {
                    const newPosts = [...content.items];
                    newPosts[index].category = e.target.value;
                    updateField('insights.items', newPosts);
                  }}
                  className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                  placeholder="AI"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Read Time</label>
                <input
                  type="text"
                  value={post.readTime}
                  onChange={(e) => {
                    const newPosts = [...content.items];
                    newPosts[index].readTime = e.target.value;
                    updateField('insights.items', newPosts);
                  }}
                  className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                  placeholder="6 min read"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">Title</label>
              <input
                type="text"
                value={post.title}
                onChange={(e) => {
                  const newPosts = [...content.items];
                  newPosts[index].title = e.target.value;
                  updateField('insights.items', newPosts);
                }}
                className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                placeholder="Post title"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">Description</label>
              <textarea
                value={post.description}
                onChange={(e) => {
                  const newPosts = [...content.items];
                  newPosts[index].description = e.target.value;
                  updateField('insights.items', newPosts);
                }}
                className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
                rows="2"
                placeholder="Description"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-slate-300 text-sm">
                <input
                  type="checkbox"
                  checked={post.featured}
                  onChange={(e) => {
                    const newPosts = [...content.items];
                    newPosts[index].featured = e.target.checked;
                    updateField('insights.items', newPosts);
                  }}
                  className="rounded bg-slate-900 border-white/10"
                />
                Featured
              </label>
              <button
                onClick={() => {
                  const newPosts = content.items.filter((_, i) => i !== index);
                  updateField('insights.items', newPosts);
                }}
                className="ml-auto text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
              >
                <Trash2 size={14} /> Remove
              </button>
            </div>
          </div>
        ))}
        
        <button
          onClick={() => updateField('insights.items', [
            ...content.items,
            {
              id: `insight-${Date.now()}`,
              title: 'New post',
              description: 'Post description',
              category: 'Engineering',
              readTime: '5 min read',
              featured: false
            }
          ])}
          className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600/20 border border-indigo-500/50 rounded-lg text-indigo-400 hover:bg-indigo-600/30"
        >
          <Plus size={20} /> Add Post
        </button>
      </div>

      {/* Newsletter */}
      <div className="space-y-3 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-semibold text-sm">Newsletter Signup</h3>
          <label className="flex items-center gap-2 text-slate-300 text-sm">
            <input
              type="checkbox"
              checked={content?.newsletter?.enabled}
              onChange={(e) => updateField('insights.newsletter.enabled', e.target.checked)}
              className="rounded bg-slate-900 border-white/10"
            />
            Enabled
          </label>
        </div>
        
        {content?.newsletter?.enabled && (
          <div className="space-y-3">
            <div>
              <label className="block text-slate-400 text-xs mb-1">Title</label>
              <input
                type="text"
                value={content.newsletter.title}
                onChange={(e) => updateField('insights.newsletter.title', e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                placeholder="Get the Nuvetic Engineering Brief"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">Description</label>
              <textarea
                value={content.newsletter.description}
                onChange={(e) => updateField('insights.newsletter.description', e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
                rows="2"
                placeholder="Short, useful notes..."
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">Disclaimer</label>
              <input
                type="text"
                value={content.newsletter.disclaimer}
                onChange={(e) => updateField('insights.newsletter.disclaimer', e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                placeholder="Unsubscribe anytime. We respect privacy."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  </DashboardCard>
);

// CTA Editor
const CTAEditor = ({ content, updateField }) => (
  <DashboardCard title="Final Call-to-Action">
    <div className="space-y-4">
      {/* Badge */}
      <div>
        <label className="block text-slate-400 text-xs mb-1">Badge Text</label>
        <input
          type="text"
          value={content?.badge?.text || ''}
          onChange={(e) => updateField('cta.badge.text', e.target.value)}
          className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
          placeholder="Security-first delivery • Performance focused • Built to scale"
        />
        <p className="text-xs text-slate-500 mt-1">Use • (bullet) to separate items</p>
      </div>

      {/* Heading */}
      <div>
        <label className="block text-slate-400 text-xs mb-1">Heading</label>
        <input
          type="text"
          value={content?.heading || ''}
          onChange={(e) => updateField('cta.heading', e.target.value)}
          className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
          placeholder="Ready to build something truly production-grade?"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-slate-400 text-xs mb-1">Description</label>
        <textarea
          value={content?.description || ''}
          onChange={(e) => updateField('cta.description', e.target.value)}
          className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm resize-none"
          rows="2"
          placeholder="Tell us what you're building..."
        />
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <h3 className="text-white font-semibold text-sm">Buttons</h3>
        
        <div className="p-3 bg-slate-950/50 border border-white/10 rounded-lg space-y-2">
          <label className="flex items-center gap-2 text-slate-300 text-sm">
            <input
              type="checkbox"
              checked={content?.buttons?.primary?.show}
              onChange={(e) => updateField('cta.buttons.primary.show', e.target.checked)}
              className="rounded bg-slate-900 border-white/10"
            />
            Show Primary Button
          </label>
          {content?.buttons?.primary?.show && (
            <input
              type="text"
              value={content.buttons.primary.text}
              onChange={(e) => updateField('cta.buttons.primary.text', e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
              placeholder="Book a Strategy Call"
            />
          )}
        </div>

        <div className="p-3 bg-slate-950/50 border border-white/10 rounded-lg space-y-2">
          <label className="flex items-center gap-2 text-slate-300 text-sm">
            <input
              type="checkbox"
              checked={content?.buttons?.secondary?.show}
              onChange={(e) => updateField('cta.buttons.secondary.show', e.target.checked)}
              className="rounded bg-slate-900 border-white/10"
            />
            Show Secondary Button
          </label>
          {content?.buttons?.secondary?.show && (
            <input
              type="text"
              value={content.buttons.secondary.text}
              onChange={(e) => updateField('cta.buttons.secondary.text', e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
              placeholder="View Full Portfolio"
            />
          )}
        </div>
      </div>

      {/* Footer */}
      <div>
        <label className="block text-slate-400 text-xs mb-1">Footer Text</label>
        <input
          type="text"
          value={content?.footer || ''}
          onChange={(e) => updateField('cta.footer', e.target.value)}
          className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
          placeholder="No obligation • We respond within 24 hours • NDA available"
        />
        <p className="text-xs text-slate-500 mt-1">Use • (bullet) to separate items</p>
      </div>
    </div>
  </DashboardCard>
);

export default AdminHomepageContentPage;

