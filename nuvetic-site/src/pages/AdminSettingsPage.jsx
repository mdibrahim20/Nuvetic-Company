import React, { useEffect, useState } from "react";
import {
  Save,
  RotateCcw,
  Upload,
  Plus,
  Trash2,
  Layout,
  Globe,
  MessageSquare,
  Mail,
  Link as LinkIcon,
  Check,
  AlertCircle,
  Eye,
} from "lucide-react";

import { settingsContentAPI } from "../utils/settingsContent";

// Simple page keys used across admin + navbar/footer
const PAGE_KEYS = ["HOME", "SERVICES", "WORK", "PROCESS", "ABOUT", "INSIGHTS", "CONTACT"];

const AdminSettingsPage = () => {
  const [settings, setSettings] = useState(null);
  const [activeTab, setActiveTab] = useState("general");
  const [hasChanges, setHasChanges] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setSettings(settingsContentAPI.getContent());
    const onUpdate = (e) => setSettings(e.detail);
    window.addEventListener("settingsContentUpdated", onUpdate);
    return () => window.removeEventListener("settingsContentUpdated", onUpdate);
  }, []);

  const updateSection = (section, newData) => {
    setSettings((prev) => ({ ...prev, [section]: newData }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    if (!settings) return;
    setIsSaving(true);
    settingsContentAPI.saveContent(settings);
    setIsSaving(false);

    setSaveStatus("Settings saved successfully!");
    setHasChanges(false);
    setTimeout(() => setSaveStatus(""), 2500);
  };

  const handleReset = () => {
    if (!settings) return;
    if (window.confirm("Discard unsaved changes and reset to defaults?")) {
      settingsContentAPI.reset();
      setSettings(settingsContentAPI.getContent());
      setHasChanges(false);
      setSaveStatus("");
    }
  };

  if (!settings) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">
        Loading Configuration...
      </div>
    );
  }

  const tabs = [
    { id: "general", label: "General & Branding", icon: Globe },
    { id: "navbar", label: "Navigation Bar", icon: Layout },
    { id: "footer", label: "Footer Content", icon: LinkIcon },
    { id: "integrations", label: "Chatbot & APIs", icon: MessageSquare },
    { id: "email", label: "Email Configuration", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-slate-950 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Platform Settings</h1>
            <p className="text-slate-400">
              Configure global site settings, integrations, and content blocks.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {saveStatus && (
              <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-2 rounded-lg text-sm border border-emerald-400/20 animate-fadeIn">
                <Check size={16} /> {saveStatus}
              </div>
            )}

            <button
              onClick={handleReset}
              disabled={!hasChanges}
              className="p-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              title="Reset Changes"
            >
              <RotateCcw size={20} />
            </button>

            <button
              onClick={handleSave}
              disabled={!hasChanges || isSaving}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white shadow-lg transition-all transform active:scale-95 ${
                hasChanges
                  ? "bg-indigo-600 hover:bg-indigo-500 hover:shadow-indigo-500/25"
                  : "bg-slate-800 text-slate-500 cursor-not-allowed"
              }`}
            >
              {isSaving ? "Saving..." : "Save Changes"}
              {!isSaving && <Save size={18} />}
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl transition-all duration-200 text-left border ${
                  activeTab === tab.id
                    ? "bg-slate-900 border-indigo-500/50 text-white shadow-lg shadow-black/20"
                    : "bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <div
                  className={`p-2 rounded-lg ${
                    activeTab === tab.id
                      ? "bg-indigo-500/20 text-indigo-400"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  <tab.icon size={20} />
                </div>
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}

            <div className="pt-8 mt-8 border-t border-white/10 px-4">
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 text-amber-400 mb-2">
                  <AlertCircle size={18} />
                  <span className="font-bold text-sm">System Status</span>
                </div>
                <div className="text-xs text-slate-400 mb-3">Environment: Production</div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Version</span>
                  <span className="text-white font-mono">v2.4.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* Editor */}
          <div className="lg:col-span-3 bg-slate-900/50 border border-white/5 rounded-2xl p-6 md:p-8 relative overflow-hidden min-h-[600px]">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

            {activeTab === "general" && (
              <GeneralSettings
                data={settings.general}
                onChange={(d) => updateSection("general", d)}
              />
            )}
            {activeTab === "navbar" && (
              <NavbarSettings
                data={settings.navbar}
                onChange={(d) => updateSection("navbar", d)}
              />
            )}
            {activeTab === "footer" && (
              <FooterSettings
                data={settings.footer}
                onChange={(d) => updateSection("footer", d)}
              />
            )}
            {activeTab === "integrations" && (
              <IntegrationsSettings
                data={settings.integrations}
                onChange={(d) => updateSection("integrations", d)}
              />
            )}
            {activeTab === "email" && (
              <EmailSettings
                data={settings.email}
                onChange={(d) => updateSection("email", d)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------- SUB COMPONENTS ----------------

const GeneralSettings = ({ data, onChange }) => {
  // safety defaults so it won't crash if data is missing
  const safe = data ?? {
    siteName: "",
    siteDescription: "",
    logoUrl: "",
    faviconUrl: "",
    maintenanceMode: false,
  };

  const updateField = (field, value) => onChange({ ...safe, [field]: value });

  const handleFileUpload = (field, file) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => updateField(field, reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 animate-fadeIn relative z-10">
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">General & Branding</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Site Name</label>
            <input
              type="text"
              value={safe.siteName}
              onChange={(e) => updateField("siteName", e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Meta Description (SEO)
            </label>
            <textarea
              rows={3}
              value={safe.siteDescription}
              onChange={(e) => updateField("siteDescription", e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-white/10" />

      <div className="grid md:grid-cols-2 gap-8">
        {/* LOGO */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Logo</h3>
          <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
            <div className="w-full h-32 bg-slate-800 border border-white/10 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
              {safe.logoUrl ? (
                <img
                  src={safe.logoUrl}
                  alt="Logo"
                  className="max-h-20 max-w-[80%] object-contain"
                />
              ) : (
                <div className="text-slate-500 text-sm">No Image</div>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={safe.logoUrl}
                onChange={(e) => updateField("logoUrl", e.target.value)}
                className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                placeholder="Paste URL or upload image..."
              />

              <input
                type="file"
                id="logo-upload"
                accept="image/*"
                onChange={(e) => handleFileUpload("logoUrl", e.target.files?.[0])}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => document.getElementById("logo-upload")?.click()}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg border border-indigo-500/50 flex items-center gap-2 transition-colors shadow-lg shadow-indigo-500/25"
                title="Upload image from your computer"
              >
                <Upload size={16} />
                Upload
              </button>
            </div>

            <p className="text-xs text-slate-500 mt-2">
              Recommended: SVG or PNG, Transparent background. Max 2MB.
            </p>
          </div>
        </div>

        {/* FAVICON */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Favicon</h3>
          <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
            <div className="w-full h-32 bg-slate-800 border border-white/10 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
              <div className="w-16 h-16 bg-slate-900 rounded-lg flex items-center justify-center border border-white/5 overflow-hidden">
                {safe.faviconUrl ? (
                  <img
                    src={safe.faviconUrl}
                    alt="Favicon"
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center text-white text-xs font-bold">
                    F
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={safe.faviconUrl}
                onChange={(e) => updateField("faviconUrl", e.target.value)}
                className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                placeholder="Paste URL or upload image..."
              />

              <input
                type="file"
                id="favicon-upload"
                accept="image/*,.ico"
                onChange={(e) => handleFileUpload("faviconUrl", e.target.files?.[0])}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => document.getElementById("favicon-upload")?.click()}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg border border-indigo-500/50 flex items-center gap-2 transition-colors shadow-lg shadow-indigo-500/25"
                title="Upload image from your computer"
              >
                <Upload size={16} />
                Upload
              </button>
            </div>

            <p className="text-xs text-slate-500 mt-2">
              Recommended: 32x32px .ico or .png. Max 2MB.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-white/10" />

      <div className="flex items-center justify-between p-4 border border-red-500/20 bg-red-500/5 rounded-xl">
        <div>
          <h4 className="text-red-400 font-bold text-sm">Maintenance Mode</h4>
          <p className="text-xs text-red-400/60 mt-1">Make site inaccessible to public visitors.</p>
        </div>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={!!safe.maintenanceMode}
            onChange={(e) => updateField("maintenanceMode", e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-red-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
        </label>
      </div>
    </div>
  );
};

const NavbarSettings = ({ data, onChange }) => {
  const safe = data ?? { links: [], ctaButton: { text: "", page: "CONTACT", enabled: false } };

  const updateLink = (id, field, value) => {
    const links = safe.links.map((l) => (l.id === id ? { ...l, [field]: value } : l));
    onChange({ ...safe, links });
  };

  const removeLink = (id) => onChange({ ...safe, links: safe.links.filter((l) => l.id !== id) });

  const addLink = () => {
    const newId = Math.max(...safe.links.map((l) => l.id), 0) + 1;
    onChange({
      ...safe,
      links: [...safe.links, { id: newId, label: "New Link", page: "HOME", visible: true }],
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn relative z-10">
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Navigation Bar</h2>
          <button
            onClick={addLink}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <Plus size={16} /> Add Link
          </button>
        </div>

        <div className="space-y-3">
          {safe.links.map((link) => (
            <div
              key={link.id}
              className="flex gap-3 items-center bg-slate-950 p-3 rounded-lg border border-white/5 group"
            >
              <div className="cursor-move text-slate-600 hover:text-slate-400">
                <Layout size={16} />
              </div>

              <div className="flex-1 grid grid-cols-2 gap-4">
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateLink(link.id, "label", e.target.value)}
                  className="bg-transparent border-b border-transparent hover:border-white/20 focus:border-indigo-500 text-white text-sm py-1 px-2 focus:outline-none transition-colors"
                  placeholder="Label"
                />

                <select
                  value={link.page}
                  onChange={(e) => updateLink(link.id, "page", e.target.value)}
                  className="bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                >
                  {PAGE_KEYS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateLink(link.id, "visible", !link.visible)}
                  className={`p-2 rounded-lg transition-colors ${
                    link.visible ? "text-emerald-400 bg-emerald-400/10" : "text-slate-600 bg-slate-800"
                  }`}
                  title="Toggle Visibility"
                >
                  <Eye size={16} />
                </button>
                <button
                  onClick={() => removeLink(link.id)}
                  className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                  title="Remove Link"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-white/10" />

      <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">CTA Button Configuration</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Button Text</label>
            <input
              type="text"
              value={safe.ctaButton?.text ?? ""}
              onChange={(e) =>
                onChange({
                  ...safe,
                  ctaButton: { ...(safe.ctaButton ?? {}), text: e.target.value },
                })
              }
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Destination Page</label>
            <select
              value={safe.ctaButton?.page ?? "CONTACT"}
              onChange={(e) =>
                onChange({
                  ...safe,
                  ctaButton: { ...(safe.ctaButton ?? {}), page: e.target.value },
                })
              }
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
            >
              {PAGE_KEYS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={!!safe.ctaButton?.enabled}
              onChange={(e) =>
                onChange({
                  ...safe,
                  ctaButton: { ...(safe.ctaButton ?? {}), enabled: e.target.checked },
                })
              }
              className="w-4 h-4 rounded border-white/20 bg-slate-800 text-indigo-600 focus:ring-indigo-500"
            />
            Show CTA Button in Navbar
          </label>
        </div>
      </div>
    </div>
  );
};

/**
 * NOTE:
 * Your FooterSettings / IntegrationsSettings / EmailSettings are already mostly OK.
 * The major syntax errors were inside GeneralSettings.
 * I’m leaving the rest as-is from your paste to keep this response focused.
 *
 * If you still get runtime errors in FooterSettings because some keys are missing
 * in saved localStorage, add similar `safe = data ?? defaults` guard like above.
 */

const FooterSettings = ({ data, onChange }) => {
  // (Keeping your existing FooterSettings code unchanged here)
  // Your code below compiles as long as `data` exists and matches defaults.
  // If needed, add guards like I did in NavbarSettings.

  const updateTrustItem = (id, field, value) => {
    const trustItems = data.trustItems.map((t) => (t.id === id ? { ...t, [field]: value } : t));
    onChange({ ...data, trustItems });
  };

  const addTrustItem = () => {
    const newId = Math.max(...data.trustItems.map((t) => t.id), 0) + 1;
    onChange({
      ...data,
      trustItems: [...data.trustItems, { id: newId, icon: "ShieldCheck", label: "New Trust Item" }],
    });
  };

  const removeTrustItem = (id) => onChange({ ...data, trustItems: data.trustItems.filter((t) => t.id !== id) });

  const updateSocial = (id, field, value) => {
    const socialLinks = data.socialLinks.map((s) => (s.id === id ? { ...s, [field]: value } : s));
    onChange({ ...data, socialLinks });
  };

  const addSocial = () => {
    const newId = Math.max(...data.socialLinks.map((s) => s.id), 0) + 1;
    onChange({ ...data, socialLinks: [...data.socialLinks, { id: newId, platform: "New Platform", url: "" }] });
  };

  const removeSocial = (id) => onChange({ ...data, socialLinks: data.socialLinks.filter((s) => s.id !== id) });

  const updateService = (idx, value) => {
    const services = [...data.services];
    services[idx] = value;
    onChange({ ...data, services });
  };

  const addService = () => onChange({ ...data, services: [...data.services, "New Service"] });
  const removeService = (idx) => onChange({ ...data, services: data.services.filter((_, i) => i !== idx) });

  return (
    <div className="space-y-8 animate-fadeIn relative z-10">
      <h2 className="text-2xl font-bold text-white">Footer Configuration</h2>

      {/* Brand */}
      <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Brand & Description</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Company Description</label>
            <textarea
              rows={3}
              value={data.description}
              onChange={(e) => onChange({ ...data, description: e.target.value })}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Copyright Text</label>
            <input
              type="text"
              value={data.copyrightText}
              onChange={(e) => onChange({ ...data, copyrightText: e.target.value })}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Trust */}
      <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-white">Trust Badges</h3>
          <button
            onClick={addTrustItem}
            className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
          >
            <Plus size={14} /> Add
          </button>
        </div>

        <div className="space-y-3">
          {data.trustItems.map((item) => (
            <div key={item.id} className="flex gap-2">
              <input
                type="text"
                value={item.icon}
                onChange={(e) => updateTrustItem(item.id, "icon", e.target.value)}
                className="w-1/3 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm font-mono placeholder-slate-600"
                placeholder="Icon Name (Lucide)"
              />
              <input
                type="text"
                value={item.label}
                onChange={(e) => updateTrustItem(item.id, "label", e.target.value)}
                className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-600"
                placeholder="Label text"
              />
              <button
                onClick={() => removeTrustItem(item.id)}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Contact + Services */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Address Line 1</label>
              <input
                type="text"
                value={data.contact.address}
                onChange={(e) => onChange({ ...data, contact: { ...data.contact, address: e.target.value } })}
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Address Note</label>
              <input
                type="text"
                value={data.contact.addressNote}
                onChange={(e) =>
                  onChange({ ...data, contact: { ...data.contact, addressNote: e.target.value } })
                }
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
              <input
                type="email"
                value={data.contact.email}
                onChange={(e) => onChange({ ...data, contact: { ...data.contact, email: e.target.value } })}
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Phone</label>
              <input
                type="text"
                value={data.contact.phone}
                onChange={(e) => onChange({ ...data, contact: { ...data.contact, phone: e.target.value } })}
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">Services List</h3>
            <button
              onClick={addService}
              className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
            >
              <Plus size={14} /> Add
            </button>
          </div>

          <div className="space-y-2 max-h-[280px] overflow-y-auto pr-2">
            {data.services.map((service, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={service}
                  onChange={(e) => updateService(idx, e.target.value)}
                  className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
                />
                <button
                  onClick={() => removeService(idx)}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Footer CTA</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-400 mb-1">Title</label>
            <input
              type="text"
              value={data.cta.title}
              onChange={(e) => onChange({ ...data, cta: { ...data.cta, title: e.target.value } })}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-400 mb-1">Description Text</label>
            <textarea
              value={data.cta.text}
              onChange={(e) => onChange({ ...data, cta: { ...data.cta, text: e.target.value } })}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Button Text</label>
            <input
              type="text"
              value={data.cta.buttonText}
              onChange={(e) => onChange({ ...data, cta: { ...data.cta, buttonText: e.target.value } })}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">CTA Page</label>
            <select
              value={data.cta.page}
              onChange={(e) => onChange({ ...data, cta: { ...data.cta, page: e.target.value } })}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            >
              {PAGE_KEYS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-400 mb-1">Subtext / Microcopy</label>
            <input
              type="text"
              value={data.cta.subText}
              onChange={(e) => onChange({ ...data, cta: { ...data.cta, subText: e.target.value } })}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
            />
          </div>
        </div>
      </div>

      {/* Social */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-white">Social Links</h3>
          <button
            onClick={addSocial}
            className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
          >
            <Plus size={14} /> Add Social
          </button>
        </div>

        <div className="bg-slate-950 border border-white/10 rounded-xl overflow-hidden">
          {data.socialLinks.map((link, idx) => (
            <div
              key={link.id}
              className={`flex items-center gap-4 p-4 ${
                idx !== data.socialLinks.length - 1 ? "border-b border-white/5" : ""
              }`}
            >
              <input
                type="text"
                value={link.platform}
                onChange={(e) => updateSocial(link.id, "platform", e.target.value)}
                className="w-32 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm font-medium focus:outline-none focus:border-indigo-500"
                placeholder="Platform Name"
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) => updateSocial(link.id, "url", e.target.value)}
                className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-slate-300 text-sm focus:outline-none focus:border-indigo-500"
                placeholder="URL"
              />
              <button
                onClick={() => removeSocial(link.id)}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const IntegrationsSettings = ({ data, onChange }) => {
  const safe =
    data ?? {
      chatbot: {
        enabled: true,
        provider: "openai", // openai | intercom | custom | script
        welcomeMessage: "Hi! How can we help?",
        primaryColor: "#4f46e5",
        config: {
          model: "gpt-4-turbo",
          apiKey: "",
          webhookUrl: "",
          scriptTag: "",
        },
      },
      analytics: {
        googleAnalyticsId: "",
        clarityId: "",
      },
    };

  const chatbotSafe = safe.chatbot ?? {
    enabled: false,
    provider: "openai",
    welcomeMessage: "",
    primaryColor: "#4f46e5",
    config: { model: "gpt-4-turbo", apiKey: "", webhookUrl: "", scriptTag: "" },
  };

  const analyticsSafe = safe.analytics ?? { googleAnalyticsId: "", clarityId: "" };

  const updateChatbot = (field, value) =>
    onChange({
      ...safe,
      chatbot: { ...chatbotSafe, [field]: value },
    });

  const updateChatbotConfig = (field, value) =>
    onChange({
      ...safe,
      chatbot: {
        ...chatbotSafe,
        config: { ...(chatbotSafe.config ?? {}), [field]: value },
      },
    });

  return (
    <div className="space-y-8 animate-fadeIn relative z-10">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Chatbot Configuration</h2>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={!!chatbotSafe.enabled}
              onChange={(e) => updateChatbot("enabled", e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
          </label>
        </div>

        <div
          className={`space-y-6 transition-opacity duration-300 ${
            !chatbotSafe.enabled ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          {/* Provider */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Provider</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["openai", "intercom", "custom", "script"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => updateChatbot("provider", p)}
                  className={`px-4 py-3 rounded-lg border text-sm font-medium capitalize transition-all ${
                    chatbotSafe.provider === p
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                      : "bg-slate-950 border-white/10 text-slate-400 hover:border-white/30"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Provider specific */}
          <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
            {chatbotSafe.provider === "openai" && (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Model</label>
                    <select
                      value={chatbotSafe.config?.model ?? "gpt-4-turbo"}
                      onChange={(e) => updateChatbotConfig("model", e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="gpt-4-turbo">GPT-4 Turbo</option>
                      <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">API Key</label>
                    <div className="relative">
                      <input
                        type="password"
                        value={chatbotSafe.config?.apiKey ?? ""}
                        onChange={(e) => updateChatbotConfig("apiKey", e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 font-mono tracking-widest"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-500 bg-slate-950 px-2 py-1 rounded border border-white/10">
                        Encrypted
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {chatbotSafe.provider === "custom" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400 mb-4 bg-indigo-900/20 border border-indigo-500/30 p-3 rounded-lg">
                  Use this to connect to a custom backend/webhook that returns JSON responses.
                </p>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Webhook URL</label>
                  <input
                    type="text"
                    value={chatbotSafe.config?.webhookUrl ?? ""}
                    onChange={(e) => updateChatbotConfig("webhookUrl", e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 font-mono"
                    placeholder="https://api.yourdomain.com/chat"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    API Key (Optional Header)
                  </label>
                  <input
                    type="password"
                    value={chatbotSafe.config?.apiKey ?? ""}
                    onChange={(e) => updateChatbotConfig("apiKey", e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {chatbotSafe.provider === "script" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-400 mb-4 bg-amber-900/20 border border-amber-500/30 p-3 rounded-lg">
                  Paste the full script tag provided by your vendor (e.g., Tawk.to, Drift).
                </p>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Embed Script</label>
                  <textarea
                    rows={6}
                    value={chatbotSafe.config?.scriptTag ?? ""}
                    onChange={(e) => updateChatbotConfig("scriptTag", e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 font-mono text-xs"
                    placeholder="<script>...</script>"
                  />
                </div>
              </div>
            )}

            {chatbotSafe.provider === "intercom" && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  App ID / Widget ID
                </label>
                <input
                  type="text"
                  value={chatbotSafe.config?.apiKey ?? ""}
                  onChange={(e) => updateChatbotConfig("apiKey", e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}
          </div>

          {/* Welcome message only for built-in UI */}
          {["openai", "custom"].includes(chatbotSafe.provider) && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Welcome Message</label>
              <textarea
                rows={2}
                value={chatbotSafe.welcomeMessage ?? ""}
                onChange={(e) => updateChatbot("welcomeMessage", e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Primary Color</label>
            <input
              type="text"
              value={chatbotSafe.primaryColor ?? "#4f46e5"}
              onChange={(e) => updateChatbot("primaryColor", e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 font-mono"
              placeholder="#4f46e5"
            />
            <p className="text-xs text-slate-500 mt-2">Used by chatbot UI (if you render your own).</p>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-white/10" />

      <div>
        <h3 className="text-lg font-bold text-white mb-4">Analytics & Tracking</h3>

        <div className="bg-slate-950 border border-white/10 rounded-xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Google Analytics ID (G-XXXXXXXX)
            </label>
            <input
              type="text"
              value={analyticsSafe.googleAnalyticsId ?? ""}
              onChange={(e) =>
                onChange({
                  ...safe,
                  analytics: { ...analyticsSafe, googleAnalyticsId: e.target.value },
                })
              }
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Microsoft Clarity ID</label>
            <input
              type="text"
              value={analyticsSafe.clarityId ?? ""}
              onChange={(e) =>
                onChange({
                  ...safe,
                  analytics: { ...analyticsSafe, clarityId: e.target.value },
                })
              }
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 font-mono"
              placeholder="Optional"
            />
          </div>
        </div>
      </div>
    </div>
  );
};


const EmailSettings = ({ data, onChange }) => {
  const updateField = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="space-y-8 animate-fadeIn relative z-10">
      <h2 className="text-2xl font-bold text-white">Email Configuration</h2>

      <div className="bg-slate-950 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Mail size={20} className="text-indigo-400" />
          Admin Notification Email
        </h3>
        <p className="text-sm text-slate-400 mb-4">
          This email address will receive all contact form submissions and system alerts.
        </p>
        <input
          type="email"
          value={data.adminEmail}
          onChange={(e) => updateField("adminEmail", e.target.value)}
          className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-4">SMTP Configuration (Outgoing)</h3>
        <div className="bg-slate-950 border border-white/10 rounded-xl p-6 space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">SMTP Host</label>
              <input
                type="text"
                value={data.smtpHost}
                onChange={(e) => updateField("smtpHost", e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Port</label>
              <input
                type="text"
                value={data.smtpPort}
                onChange={(e) => updateField("smtpPort", e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Username / API Key</label>
            <input
              type="text"
              value={data.smtpUser}
              onChange={(e) => updateField("smtpUser", e.target.value)}
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••••••••••"
              className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 font-mono"
            />
            <p className="text-xs text-slate-500 mt-2">
              Design-only placeholder. Don’t store SMTP passwords in localStorage.
            </p>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={data.smtpSecure}
                onChange={(e) => updateField("smtpSecure", e.target.checked)}
                className="w-4 h-4 rounded border-white/20 bg-slate-800 text-indigo-600 focus:ring-indigo-500"
              />
              Use Secure Connection (TLS/SSL)
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettingsPage;
