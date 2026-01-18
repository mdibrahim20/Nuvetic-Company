import React, { useEffect, useRef, useState } from "react";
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
  BookOpen,
  Tag,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  FileText,
  MessageSquare,
  X,
  Image as ImageIcon,
} from "lucide-react";

const slugify = (s) =>
  (s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const AdminInsightsContentPage = () => {
  const { data: apiContent, loading: isLoading, error: loadError, refetch } = useContent('insights');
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
      const next = { ...prev };
      const keys = path.split(".");
      let current = next;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      current[keys[keys.length - 1]] = value;
      setHasChanges(true);
      return next;
    });
  };

  const updateArrayItem = (path, index, field, value) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let current = next;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      const arrKey = keys[keys.length - 1];
      const array = [...current[arrKey]];

      if (field === null) array[index] = value;
      else array[index] = { ...array[index], [field]: value };

      current[arrKey] = array;
      setHasChanges(true);
      return next;
    });
  };

  const addArrayItem = (path, item) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let current = next;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      const arrKey = keys[keys.length - 1];
      current[arrKey] = [...current[arrKey], item];
      setHasChanges(true);
      return next;
    });
  };

  const removeArrayItem = (path, index) => {
    setContent((prev) => {
      const next = { ...prev };
      const keys = path.split(".");
      let current = next;

      for (let i = 0; i < keys.length - 1; i++) {
        current[keys[i]] = { ...current[keys[i]] };
        current = current[keys[i]];
      }

      const arrKey = keys[keys.length - 1];
      current[arrKey] = current[arrKey].filter((_, i) => i !== index);
      setHasChanges(true);
      return next;
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("");
    try {
      await contentAPI.updateInsights(content);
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
    if (window.confirm("Reset to default content? This will overwrite all changes.")) {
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
    link.download = `insights-content-${new Date().toISOString().split('T')[0]}.json`;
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
  };

  const toggleExpanded = (key) => setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading insights content...</p>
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
    { id: "hero", label: "Hero Section", icon: Sparkles },
    { id: "tracks", label: "Reading Tracks", icon: BookOpen },
    { id: "posts", label: "Blog Posts", icon: FileText },
    { id: "newsletter", label: "Newsletter", icon: MessageSquare },
    { id: "cta", label: "CTAs", icon: Tag },
  ];

  return (
    <div className="p-8">
      {/* Header (same pattern as About) */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Insights Content</h1>
          <p className="text-slate-400 mt-2">Manage hero, tracks, posts, newsletter and CTAs</p>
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
            {activeSection === "hero" && <HeroEditor content={content.hero} updateContent={updateContent} />}

            {activeSection === "tracks" && (
              <TracksEditor
                content={content.tracks}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
              />
            )}

            {activeSection === "posts" && (
              <PostsEditor
                content={content.posts}
                updateArrayItem={updateArrayItem}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
                expandedItems={expandedItems}
                toggleExpanded={toggleExpanded}
              />
            )}

            {activeSection === "newsletter" && (
              <NewsletterEditor content={content.newsletter} updateContent={updateContent} />
            )}

            {activeSection === "cta" && <CTAEditor cta={content.cta} bottomCta={content.bottomCta} updateContent={updateContent} />}
          </Card>
        </div>
      </div>
    </div>
  );
};

// ---------- ImageUpload (copied behavior from About) ----------
const ImageUpload = ({ value, onChange, label }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    // Max 2MB
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => onChange(e.target.result);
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
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleFileSelect = (e) => handleFile(e.target.files?.[0]);

  const handleRemove = () => {
    onChange("");
    if (fileInputRef.current) fileInputRef.current.value = "";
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
              ? "border-indigo-500 bg-indigo-500/10"
              : "border-white/20 hover:border-indigo-500/50 hover:bg-white/5"
          }`}
        >
          <ImageIcon size={48} className="mx-auto text-slate-400 mb-3" />
          <p className="text-slate-300 font-medium mb-1">Click to upload or drag and drop</p>
          <p className="text-slate-500 text-sm">PNG, JPG, GIF up to 2MB</p>
        </div>
      )}

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
    </div>
  );
};

// ---------- Editors ----------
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
    }
  };

  return (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Hero Section</h2>

    <Input label="Badge" value={safeContent.badge} onChange={(e) => updateContent("hero.badge", e.target.value)} />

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
  </div>
);
};

const TracksEditor = ({ content, updateArrayItem, addArrayItem, removeArrayItem }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white">Reading Tracks</h2>
      <Button
        onClick={() =>
          addArrayItem("tracks", {
            id: Date.now(),
            title: "New Track",
            description: "Track description",
            items: ["Item 1", "Item 2"],
            icon: "BookOpen",
          })
        }
      >
        <Plus size={18} /> Add Track
      </Button>
    </div>

    <div className="space-y-4">
      {content.map((track, index) => (
        <div key={track.id} className="p-4 bg-slate-900/50 rounded-xl border border-white/10">
          <div className="flex items-start justify-between mb-4">
            <span className="text-slate-400 text-sm">Track {index + 1}</span>
            <button onClick={() => removeArrayItem("tracks", index)} className="text-red-400 hover:text-red-300">
              <Trash2 size={16} />
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Title"
                value={track.title}
                onChange={(e) => updateArrayItem("tracks", index, "title", e.target.value)}
              />
              <Input
                label="Icon"
                value={track.icon}
                onChange={(e) => updateArrayItem("tracks", index, "icon", e.target.value)}
                placeholder="Layers, Cpu, Shield, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
              <textarea
                value={track.description}
                onChange={(e) => updateArrayItem("tracks", index, "description", e.target.value)}
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Items (comma-separated)</label>
              <Input
                value={(track.items || []).join(", ")}
                onChange={(e) =>
                  updateArrayItem(
                    "tracks",
                    index,
                    "items",
                    e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                  )
                }
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const PostsEditor = ({ content, updateArrayItem, addArrayItem, removeArrayItem, expandedItems, toggleExpanded }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white">Blog Posts</h2>
      <Button
        onClick={() => {
          const title = "New Post";
          addArrayItem("posts", {
            id: Date.now(),
            slug: slugify(title) || "new-post",
            title,
            category: "Technology",
            date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" }),
            readTime: "5 min",
            excerpt: "Post excerpt",
            icon: "FileText",
            badge: "New",
            featured: false,
            image: "",
            content: "<h3>Post Title</h3><p>Post content here...</p>",
          });
        }}
      >
        <Plus size={18} /> Add Post
      </Button>
    </div>

    <div className="space-y-3">
      {content.map((post, index) => (
        <div key={post.id} className="border border-white/10 rounded-xl overflow-hidden">
          <button
            onClick={() => toggleExpanded(`post-${index}`)}
            className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900/70 transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-white font-medium">{post.title}</span>
              {post.featured && (
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs">Featured</span>
              )}
            </div>
            {expandedItems[`post-${index}`] ? (
              <ChevronUp size={20} className="text-slate-400" />
            ) : (
              <ChevronDown size={20} className="text-slate-400" />
            )}
          </button>

          {expandedItems[`post-${index}`] && (
            <div className="p-4 bg-slate-900/30 space-y-4">
              <div className="flex justify-end">
                <button
                  onClick={() => removeArrayItem("posts", index)}
                  className="text-red-400 hover:text-red-300 flex items-center gap-2"
                >
                  <Trash2 size={16} /> Remove
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Title"
                  value={post.title}
                  onChange={(e) => {
                    const v = e.target.value;
                    updateArrayItem("posts", index, "title", v);

                    // helpful slug autopop if slug is empty/new-post
                    if (!post.slug || post.slug === "new-post") {
                      updateArrayItem("posts", index, "slug", slugify(v) || "new-post");
                    }
                  }}
                />
                <Input
                  label="Slug"
                  value={post.slug}
                  onChange={(e) => updateArrayItem("posts", index, "slug", slugify(e.target.value) || "")}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Input
                  label="Category"
                  value={post.category}
                  onChange={(e) => updateArrayItem("posts", index, "category", e.target.value)}
                />
                <Input
                  label="Date"
                  value={post.date}
                  onChange={(e) => updateArrayItem("posts", index, "date", e.target.value)}
                />
                <Input
                  label="Read Time"
                  value={post.readTime}
                  onChange={(e) => updateArrayItem("posts", index, "readTime", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Icon"
                  value={post.icon}
                  onChange={(e) => updateArrayItem("posts", index, "icon", e.target.value)}
                  placeholder="Layers, Cpu, Shield, etc."
                />
                <Input
                  label="Badge"
                  value={post.badge}
                  onChange={(e) => updateArrayItem("posts", index, "badge", e.target.value)}
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                  <input
                    type="checkbox"
                    checked={!!post.featured}
                    onChange={(e) => updateArrayItem("posts", index, "featured", e.target.checked)}
                    className="rounded"
                  />
                  Featured Post
                </label>
              </div>

              {/* ✅ Cover Image upload (About-style) */}
              <ImageUpload
                label="Cover Image (optional)"
                value={post.image || ""}
                onChange={(img) => updateArrayItem("posts", index, "image", img)}
              />

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Excerpt</label>
                <textarea
                  value={post.excerpt}
                  onChange={(e) => updateArrayItem("posts", index, "excerpt", e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Content (HTML)
                  <span className="text-slate-500 text-xs ml-2">
                    You can use HTML tags like &lt;h3&gt;, &lt;p&gt;, &lt;ul&gt;, etc.
                  </span>
                </label>
                <textarea
                  value={post.content}
                  onChange={(e) => updateArrayItem("posts", index, "content", e.target.value)}
                  rows={10}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500 font-mono text-sm"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

const NewsletterEditor = ({ content, updateContent }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">Newsletter Signup</h2>

    <Input label="Title" value={content.title} onChange={(e) => updateContent("newsletter.title", e.target.value)} />

    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
      <textarea
        value={content.description}
        onChange={(e) => updateContent("newsletter.description", e.target.value)}
        rows={2}
        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
      />
    </div>

    <Input
      label="Email Placeholder"
      value={content.placeholder}
      onChange={(e) => updateContent("newsletter.placeholder", e.target.value)}
    />

    <Input
      label="Button Text"
      value={content.buttonText}
      onChange={(e) => updateContent("newsletter.buttonText", e.target.value)}
    />

    <Input label="Footer Text" value={content.footer} onChange={(e) => updateContent("newsletter.footer", e.target.value)} />
  </div>
);

const CTAEditor = ({ cta, bottomCta, updateContent }) => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Sidebar CTA</h2>
      <div className="space-y-4">
        <Input label="Badge" value={cta.badge} onChange={(e) => updateContent("cta.badge", e.target.value)} />

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Heading</label>
          <textarea
            value={cta.heading}
            onChange={(e) => updateContent("cta.heading", e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
          />
        </div>

        <Input label="Button Text" value={cta.buttonText} onChange={(e) => updateContent("cta.buttonText", e.target.value)} />
      </div>
    </div>

    <div className="border-t border-white/10 pt-8">
      <h2 className="text-2xl font-bold text-white mb-6">Bottom CTA</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Text</label>
          <textarea
            value={bottomCta.text}
            onChange={(e) => updateContent("bottomCta.text", e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:border-indigo-500"
          />
        </div>

        <Input
          label="Button Text"
          value={bottomCta.buttonText}
          onChange={(e) => updateContent("bottomCta.buttonText", e.target.value)}
        />
      </div>
    </div>
  </div>
);

export default AdminInsightsContentPage;
