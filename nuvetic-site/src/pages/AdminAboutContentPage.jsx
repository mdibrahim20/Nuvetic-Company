import React, { useState, useEffect, useRef } from "react";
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
  Home,
  BarChart3,
  Users,
  Briefcase,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  X,
  Image as ImageIcon
} from "lucide-react";

const AdminAboutContentPage = () => {
  const { data: apiContent, loading: isLoading, error: loadError, refetch } = useContent('about');
  const [content, setContent] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [activeSection, setActiveSection] = useState("hero");
  const [expandedItems, setExpandedItems] = useState({});

  // Load content from API
  useEffect(() => {
    if (apiContent) {
      setContent(apiContent);
    }
  }, [apiContent]);

  const updateContent = (path, value) => {
    setContent((prev) => {
      const newContent = { ...prev };
      const keys = path.split(".");
      let current = newContent;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      current[keys[keys.length - 1]] = value;
      setHasChanges(true);
      return newContent;
    });
  };

  const updateArrayItem = (path, index, field, value) => {
    setContent((prev) => {
      const newContent = { ...prev };
      const keys = path.split(".");
      let current = newContent;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      const array = [...current[keys[keys.length - 1]]];
      if (field) {
        array[index] = { ...array[index], [field]: value };
      } else {
        array[index] = value;
      }

      current[keys[keys.length - 1]] = array;
      setHasChanges(true);
      return newContent;
    });
  };

  const addArrayItem = (path, newItem) => {
    setContent((prev) => {
      const newContent = { ...prev };
      const keys = path.split(".");
      let current = newContent;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      const array = [...current[keys[keys.length - 1]]];
      current[keys[keys.length - 1]] = [...array, newItem];
      setHasChanges(true);
      return newContent;
    });
  };

  const removeArrayItem = (path, index) => {
    setContent((prev) => {
      const newContent = { ...prev };
      const keys = path.split(".");
      let current = newContent;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      const array = [...current[keys[keys.length - 1]]];
      array.splice(index, 1);
      current[keys[keys.length - 1]] = array;
      setHasChanges(true);
      return newContent;
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("");
    try {
      await contentAPI.updateAbout(content);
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
    if (window.confirm("Reset to default content? This cannot be undone.")) {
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
    link.download = `about-content-${new Date().toISOString().split('T')[0]}.json`;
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
        } catch (err) {
          alert("Invalid JSON file.");
        }
      };
      reader.readAsText(file);
    }
  };

  const toggleExpanded = (key) => {
    setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading about content...</p>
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

  const sections = [
    { id: "hero", label: "Hero Section", icon: Home },
    { id: "stats", label: "Stats", icon: BarChart3 },
    { id: "story", label: "Story & Values", icon: MessageSquare },
    { id: "leadership", label: "Leadership", icon: Users },
    { id: "team", label: "Team", icon: Users },
    { id: "careers", label: "Careers", icon: Briefcase },
    { id: "finalCta", label: "Final CTA", icon: MessageSquare }
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">About Content</h1>
          <p className="text-slate-400 mt-2">Manage about page content and team information</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleExport}>
            <Download size={18} /> Export
          </Button>
          <label>
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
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
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition ${
                      activeSection === section.id
                        ? "bg-indigo-500 text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </Card>
        </div>

        {/* Main Content */}
        <div className="col-span-9">
          <Card className="p-6">
            {content && activeSection === "hero" && (
              <HeroEditor content={content.hero} updateContent={updateContent} />
            )}
            {content && activeSection === "stats" && (
              <StatsEditor
                content={content.stats}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
              />
            )}
            {content && activeSection === "story" && (
              <StoryValuesEditor
                story={content.story}
                values={content.values}
                updateContent={updateContent}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
              />
            )}
            {content && activeSection === "leadership" && (
              <LeadershipEditor
                content={content.leadership}
                updateContent={updateContent}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
                expandedItems={expandedItems}
                toggleExpanded={toggleExpanded}
              />
            )}
            {content && activeSection === "team" && (
              <TeamEditor
                content={content.team}
                updateContent={updateContent}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
              />
            )}
            {content && activeSection === "careers" && (
              <CareersEditor content={content.careers} updateContent={updateContent} />
            )}
            {content && activeSection === "finalCta" && (
              <FinalCtaEditor content={content.finalCta} updateContent={updateContent} />
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

// Image Upload Component
const ImageUpload = ({ value, onChange, label }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Check file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size should be less than 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onChange(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  const handleRemove = () => {
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">{label}</label>
      
      {value ? (
        <div className="relative group">
          <img 
            src={value} 
            alt="Preview" 
            className="w-full h-48 object-cover rounded-xl border border-white/10"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center gap-2 transition"
            >
              <Upload size={16} /> Change
            </button>
            <button
              onClick={handleRemove}
              className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg flex items-center gap-2 transition"
            >
              <X size={16} /> Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${
            isDragging 
              ? 'border-indigo-500 bg-indigo-500/10' 
              : 'border-white/20 hover:border-indigo-500/50 hover:bg-white/5'
          }`}
        >
          <ImageIcon size={48} className="mx-auto text-slate-400 mb-3" />
          <p className="text-slate-300 font-medium mb-1">
            Click to upload or drag and drop
          </p>
          <p className="text-slate-500 text-sm">
            PNG, JPG, GIF up to 2MB
          </p>
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
};

// Hero Editor
const HeroEditor = ({ content, updateContent }) => {
  const safeContent = {
    badge: content?.badge || '',
    title: content?.title || '',
    subtitle: content?.subtitle || '',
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
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Hero Section</h2>

    <Input
      label="Badge"
      value={safeContent.badge}
      onChange={(e) => updateContent("hero.badge", e.target.value)}
      placeholder="About Nuvetic"
    />

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
      <textarea
        value={safeContent.title}
        onChange={(e) => updateContent("hero.title", e.target.value)}
        rows={2}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
      <textarea
        value={safeContent.subtitle}
        onChange={(e) => updateContent("hero.subtitle", e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
          <input
            type="checkbox"
            checked={safeContent.buttons.primary.show}
            onChange={(e) => updateContent("hero.buttons.primary.show", e.target.checked)}
            className="rounded"
          />
          Primary Button
        </label>
        <Input
          value={safeContent.buttons.primary.text}
          onChange={(e) => updateContent("hero.buttons.primary.text", e.target.value)}
          disabled={!safeContent.buttons.primary.show}
        />
      </div>
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
          <input
            type="checkbox"
            checked={safeContent.buttons.secondary.show}
            onChange={(e) => updateContent("hero.buttons.secondary.show", e.target.checked)}
            className="rounded"
          />
          Secondary Button
        </label>
        <Input
          value={safeContent.buttons.secondary.text}
          onChange={(e) => updateContent("hero.buttons.secondary.text", e.target.value)}
          disabled={!safeContent.buttons.secondary.show}
        />
      </div>
    </div>

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Trust Pills (comma-separated)</label>
      <Input
        value={safeContent.trustPills.join(", ")}
        onChange={(e) => updateContent("hero.trustPills", e.target.value.split(",").map((s) => s.trim()))}
      />
    </div>
  </div>
);
};

// Stats Editor
const StatsEditor = ({ content, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white">Stats</h2>
      <Button
        onClick={() =>
          addArrayItem("stats", {
            id: Date.now(),
            value: "New",
            label: "Stat Label"
          })
        }
      >
        <Plus size={18} /> Add Stat
      </Button>
    </div>

    <div className="space-y-4">
      {content.map((stat, index) => (
        <div key={stat.id} className="p-4 bg-slate-900/50 rounded-xl border border-white/10">
          <div className="flex items-start justify-between mb-4">
            <span className="text-slate-400 text-sm">Stat {index + 1}</span>
            <button
              onClick={() => removeArrayItem("stats", index)}
              className="text-red-400 hover:text-red-300"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Value"
              value={stat.value}
              onChange={(e) => updateArrayItem("stats", index, "value", e.target.value)}
            />
            <Input
              label="Label"
              value={stat.label}
              onChange={(e) => updateArrayItem("stats", index, "label", e.target.value)}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Story & Values Editor
const StoryValuesEditor = ({ story, values, updateContent, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Story Section</h2>
      
      <div className="space-y-4">
        <Input
          label="Badge"
          value={story.badge}
          onChange={(e) => updateContent("story.badge", e.target.value)}
        />

        <Input
          label="Title"
          value={story.title}
          onChange={(e) => updateContent("story.title", e.target.value)}
        />

        {story.paragraphs.map((para, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-slate-300 mb-2">Paragraph {index + 1}</label>
            <textarea
              value={para}
              onChange={(e) => updateArrayItem("story.paragraphs", index, null, e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
            />
          </div>
        ))}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Tags (comma-separated)</label>
          <Input
            value={story.tags.join(", ")}
            onChange={(e) => updateContent("story.tags", e.target.value.split(",").map((s) => s.trim()))}
          />
        </div>
      </div>
    </div>

    <div className="border-t border-white/10 pt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Values</h2>
        <Button
          onClick={() =>
            addArrayItem("values", {
              id: Date.now(),
              title: "New Value",
              description: "Value description",
              icon: "CheckCircle2"
            })
          }
        >
          <Plus size={18} /> Add Value
        </Button>
      </div>

      <div className="space-y-4">
        {values.map((value, index) => (
          <div key={value.id} className="p-4 bg-slate-900/50 rounded-xl border border-white/10">
            <div className="flex items-start justify-between mb-4">
              <span className="text-slate-400 text-sm">Value {index + 1}</span>
              <button
                onClick={() => removeArrayItem("values", index)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Title"
                  value={value.title}
                  onChange={(e) => updateArrayItem("values", index, "title", e.target.value)}
                />
                <Input
                  label="Icon"
                  value={value.icon}
                  onChange={(e) => updateArrayItem("values", index, "icon", e.target.value)}
                  placeholder="Layers, Shield, Sparkles, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                <textarea
                  value={value.description}
                  onChange={(e) => updateArrayItem("values", index, "description", e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Leadership Editor
const LeadershipEditor = ({ content, updateContent, updateArrayItem, addArrayItem, removeArrayItem, expandedItems, toggleExpanded }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Leadership</h2>

    <div className="space-y-4">
      <Input
        label="Badge"
        value={content.badge}
        onChange={(e) => updateContent("leadership.badge", e.target.value)}
      />
      <Input
        label="Title"
        value={content.title}
        onChange={(e) => updateContent("leadership.title", e.target.value)}
      />
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
        <textarea
          value={content.subtitle}
          onChange={(e) => updateContent("leadership.subtitle", e.target.value)}
          rows={2}
          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
        />
      </div>
    </div>

    <div className="border-t border-white/10 pt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Team Members</h3>
        <Button
          onClick={() =>
            addArrayItem("leadership.members", {
              id: Date.now(),
              name: "New Member",
              role: "Role",
              bio: "Bio",
              image: "",
              linkedin: "#",
              github: "#"
            })
          }
        >
          <Plus size={18} /> Add Member
        </Button>
      </div>

      <div className="space-y-3">
        {content.members.map((member, index) => (
          <div key={member.id} className="border border-white/10 rounded-xl overflow-hidden">
            <button
              onClick={() => toggleExpanded(`leadership-${index}`)}
              className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900/70 transition"
            >
              <span className="text-white font-medium">{member.name}</span>
              {expandedItems[`leadership-${index}`] ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
            </button>

            {expandedItems[`leadership-${index}`] && (
              <div className="p-4 bg-slate-900/30 space-y-4">
                <div className="flex justify-end">
                  <button
                    onClick={() => removeArrayItem("leadership.members", index)}
                    className="text-red-400 hover:text-red-300 flex items-center gap-2"
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Name"
                    value={member.name}
                    onChange={(e) => updateArrayItem("leadership.members", index, "name", e.target.value)}
                  />
                  <Input
                    label="Role"
                    value={member.role}
                    onChange={(e) => updateArrayItem("leadership.members", index, "role", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
                  <textarea
                    value={member.bio}
                    onChange={(e) => updateArrayItem("leadership.members", index, "bio", e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <ImageUpload
                    label="Profile Image"
                    value={member.image || ""}
                    onChange={(imageData) => updateArrayItem("leadership.members", index, "image", imageData)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="LinkedIn URL"
                    value={member.linkedin}
                    onChange={(e) => updateArrayItem("leadership.members", index, "linkedin", e.target.value)}
                  />
                  <Input
                    label="GitHub URL"
                    value={member.github}
                    onChange={(e) => updateArrayItem("leadership.members", index, "github", e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Team Editor
const TeamEditor = ({ content, updateContent, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Team</h2>

    <div className="space-y-4">
      <Input
        label="Badge"
        value={content.badge}
        onChange={(e) => updateContent("team.badge", e.target.value)}
      />
      <Input
        label="Title"
        value={content.title}
        onChange={(e) => updateContent("team.title", e.target.value)}
      />
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
        <textarea
          value={content.subtitle}
          onChange={(e) => updateContent("team.subtitle", e.target.value)}
          rows={2}
          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
        />
      </div>
    </div>

    <div className="border-t border-white/10 pt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Team Members</h3>
        <Button
          onClick={() =>
            addArrayItem("team.members", {
              id: Date.now(),
              name: "New Team Member",
              role: "Role",
              image: ""
            })
          }
        >
          <Plus size={18} /> Add Member
        </Button>
      </div>

      <div className="space-y-4">
        {content.members.map((member, index) => (
          <div key={member.id} className="p-4 bg-slate-900/50 rounded-xl border border-white/10">
            <div className="flex items-start justify-between mb-4">
              <span className="text-slate-400 text-sm">Member {index + 1}</span>
              <button
                onClick={() => removeArrayItem("team.members", index)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Name"
                value={member.name}
                onChange={(e) => updateArrayItem("team.members", index, "name", e.target.value)}
              />
              <Input
                label="Role"
                value={member.role}
                onChange={(e) => updateArrayItem("team.members", index, "role", e.target.value)}
              />
            </div>
            <div className="mt-4">
              <ImageUpload
                label="Profile Image"
                value={member.image || ""}
                onChange={(imageData) => updateArrayItem("team.members", index, "image", imageData)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Careers Editor
const CareersEditor = ({ content, updateContent }) => (
  <div className="space-y-8">
    <h2 className="text-2xl font-bold text-white">Careers Section</h2>

    <div className="space-y-4">
      <Input
        label="Badge"
        value={content.badge}
        onChange={(e) => updateContent("careers.badge", e.target.value)}
      />
      <Input
        label="Title"
        value={content.title}
        onChange={(e) => updateContent("careers.title", e.target.value)}
      />
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Subtitle</label>
        <textarea
          value={content.subtitle}
          onChange={(e) => updateContent("careers.subtitle", e.target.value)}
          rows={2}
          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
        />
      </div>
    </div>

    <div className="border-t border-white/10 pt-6">
      <h3 className="text-xl font-semibold text-white mb-4">Pitch Section</h3>
      <div className="space-y-4">
        <Input
          label="Pitch Title"
          value={content.pitch.title}
          onChange={(e) => updateContent("careers.pitch.title", e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            value={content.pitch.description}
            onChange={(e) => updateContent("careers.pitch.description", e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Benefits (comma-separated)</label>
          <textarea
            value={content.pitch.benefits.join(", ")}
            onChange={(e) => updateContent("careers.pitch.benefits", e.target.value.split(",").map((s) => s.trim()))}
            rows={3}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
          />
        </div>
        <Input
          label="Hiring Note Label"
          value={content.pitch.hiringNote.label}
          onChange={(e) => updateContent("careers.pitch.hiringNote.label", e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Hiring Note Text</label>
          <textarea
            value={content.pitch.hiringNote.text}
            onChange={(e) => updateContent("careers.pitch.hiringNote.text", e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
          />
        </div>
      </div>
    </div>

    <div className="border-t border-white/10 pt-6">
      <h3 className="text-xl font-semibold text-white mb-4">Form Section</h3>
      <div className="space-y-4">
        <Input
          label="Form Title"
          value={content.form.title}
          onChange={(e) => updateContent("careers.form.title", e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Form Description</label>
          <textarea
            value={content.form.description}
            onChange={(e) => updateContent("careers.form.description", e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Form Footer</label>
          <Input
            value={content.form.footer}
            onChange={(e) => updateContent("careers.form.footer", e.target.value)}
          />
        </div>
      </div>
    </div>
  </div>
);

// Final CTA Editor
const FinalCtaEditor = ({ content, updateContent }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Final CTA</h2>

    <Input
      label="Badge"
      value={content.badge}
      onChange={(e) => updateContent("finalCta.badge", e.target.value)}
    />

    <Input
      label="Heading"
      value={content.heading}
      onChange={(e) => updateContent("finalCta.heading", e.target.value)}
    />

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
      <textarea
        value={content.description}
        onChange={(e) => updateContent("finalCta.description", e.target.value)}
        rows={2}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
          <input
            type="checkbox"
            checked={content.buttons.primary.show}
            onChange={(e) => updateContent("finalCta.buttons.primary.show", e.target.checked)}
            className="rounded"
          />
          Primary Button
        </label>
        <Input
          value={content.buttons.primary.text}
          onChange={(e) => updateContent("finalCta.buttons.primary.text", e.target.value)}
          disabled={!content.buttons.primary.show}
        />
      </div>
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
          <input
            type="checkbox"
            checked={content.buttons.secondary.show}
            onChange={(e) => updateContent("finalCta.buttons.secondary.show", e.target.checked)}
            className="rounded"
          />
          Secondary Button
        </label>
        <Input
          value={content.buttons.secondary.text}
          onChange={(e) => updateContent("finalCta.buttons.secondary.text", e.target.value)}
          disabled={!content.buttons.secondary.show}
        />
      </div>
    </div>

    <Input
      label="Footer Text"
      value={content.footer}
      onChange={(e) => updateContent("finalCta.footer", e.target.value)}
    />
  </div>
);

export default AdminAboutContentPage;
