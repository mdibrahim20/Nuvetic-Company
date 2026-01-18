import React, { useEffect, useMemo, useRef, useState } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useLeads } from "../hooks/useApi";
import { leadsAPI } from "../services/api";
import {
  Download,
  Upload,
  RotateCcw,
  Search,
  Filter,
  Inbox,
  CheckCircle2,
  Archive,
  Eye,
  Mail,
  Building2,
  Calendar,
  Tag,
  Clock,
  X,
} from "lucide-react";

/**
 * Admin Leads Dashboard
 * - API backed (Laravel backend)
 * - filters + search
 * - detail drawer
 */

const statusMeta = {
  new: { label: "New", icon: Inbox, pill: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25" },
  responded: { label: "Responded", icon: CheckCircle2, pill: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25" },
  archived: { label: "Archived", icon: Archive, pill: "bg-slate-500/15 text-slate-300 border-slate-500/25" },
};

const fmtDate = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-US", { year: "numeric", month: "short", day: "2-digit" });
};

const hoursBetween = (a, b) => {
  const da = new Date(a).getTime();
  const db = new Date(b).getTime();
  if (Number.isNaN(da) || Number.isNaN(db)) return null;
  return Math.max(0, (db - da) / (1000 * 60 * 60));
};

const Pill = ({ children, className = "" }) => (
  <span className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs ${className}`}>
    {children}
  </span>
);

const Drawer = ({ open, onClose, title, children }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose?.();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
      <div
        className="absolute right-0 top-0 h-full w-full max-w-xl bg-slate-950 border-l border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="text-white font-bold text-lg">{title}</div>
          <button
            className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto h-[calc(100%-64px)]">{children}</div>
      </div>
    </div>
  );
};

const AdminLeadsDashboardPage = () => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all"); // all | new | responded | archived
  const [projectType, setProjectType] = useState("all");
  const [selectedId, setSelectedId] = useState("");
  const [showEmailComposer, setShowEmailComposer] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);

  // Fetch leads from API
  const { data: apiLeads, loading, error, refetch } = useLeads();

  const leads = apiLeads || [];

  const projectTypes = useMemo(() => {
    const unique = Array.from(new Set(leads.map((l) => l.project_type).filter(Boolean)));
    return ["all", ...unique];
  }, [leads]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads
      .filter((l) => (status === "all" ? true : l.status === status))
      .filter((l) => (projectType === "all" ? true : l.project_type === projectType))
      .filter((l) => {
        if (!q) return true;
        const hay = [
          l.id,
          l.first_name,
          l.last_name,
          l.email,
          l.company,
          l.project_type,
          l.timeline,
          l.budget,
          l.goals,
          l.links,
          (l.tags || []).join(" "),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [leads, query, status, projectType]);

  const selected = useMemo(() => leads.find((l) => l.id === selectedId) || null, [leads, selectedId]);

  // KPIs
  const kpis = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter((l) => l.status === "new").length;
    const responded = leads.filter((l) => l.status === "responded").length;
    const archived = leads.filter((l) => l.status === "archived").length;

    const responseHours = leads
      .filter((l) => l.responded_at)
      .map((l) => hoursBetween(l.created_at, l.responded_at))
      .filter((x) => typeof x === "number");

    const avg = responseHours.length ? responseHours.reduce((a, b) => a + b, 0) / responseHours.length : 0;

    return {
      total,
      newCount,
      responded,
      archived,
      avgResponseHours: avg,
    };
  }, [leads]);

  const onChangeQuery = (v) => setQuery(v);
  const onChangeStatus = (v) => setStatus(v);
  const onChangeProjectType = (v) => setProjectType(v);

  const markResponded = async (id) => {
    try {
      // Format date as MySQL datetime: YYYY-MM-DD HH:MM:SS
      const now = new Date();
      const mysqlDatetime = now.toISOString().slice(0, 19).replace('T', ' ');
      await leadsAPI.update(id, { status: "responded", responded_at: mysqlDatetime });
      await refetch();
    } catch (err) {
      console.error('Mark responded error:', err);
      alert("Failed to update lead: " + (err.message || "Unknown error"));
    }
  };

  const archiveLead = async (id) => {
    try {
      await leadsAPI.update(id, { status: "archived" });
      await refetch();
    } catch (err) {
      alert("Failed to archive lead: " + (err.message || "Unknown error"));
    }
  };

  const restoreLead = async (id) => {
    try {
      await leadsAPI.update(id, { status: "new" });
      await refetch();
    } catch (err) {
      alert("Failed to restore lead: " + (err.message || "Unknown error"));
    }
  };

  const sendEmail = async () => {
    if (!selected) return;
    if (!emailSubject.trim() || !emailBody.trim()) {
      alert("Please fill in subject and message");
      return;
    }

    try {
      setSendingEmail(true);
      await leadsAPI.sendEmail(selected.id, {
        subject: emailSubject,
        message: emailBody,
      });
      alert("Email sent successfully!");
      setShowEmailComposer(false);
      setEmailSubject("");
      setEmailBody("");
      // Mark as responded
      await markResponded(selected.id);
    } catch (err) {
      console.error('Send email error:', err);
      alert("Failed to send email: " + (err.message || "Unknown error"));
    } finally {
      setSendingEmail(false);
    }
  };

  const openEmailComposer = (lead) => {
    setEmailSubject(`Re: Your ${lead.project_type || 'project'} inquiry`);
    setEmailBody(`Hi ${lead.first_name},\n\nThank you for reaching out to Nuvetic regarding your project.\n\n\n\nBest regards,\nNuvetic Team`);
    setShowEmailComposer(true);
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent" />
          <p className="text-slate-400 mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="text-center py-12 text-red-400">
          <p>Error loading leads: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Leads Dashboard</h1>
          <p className="text-slate-400 mt-2">
            Track project inquiries from the Contact page. Manage statuses and view lead details.
          </p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="p-5 bg-black/30 border-white/10">
          <div className="text-slate-400 text-sm">Total Leads</div>
          <div className="text-3xl font-bold text-white mt-2">{kpis.total}</div>
        </Card>

        <Card className="p-5 bg-black/30 border-white/10">
          <div className="text-slate-400 text-sm">New</div>
          <div className="text-3xl font-bold text-white mt-2">{kpis.newCount}</div>
        </Card>

        <Card className="p-5 bg-black/30 border-white/10">
          <div className="text-slate-400 text-sm">Responded</div>
          <div className="text-3xl font-bold text-white mt-2">{kpis.responded}</div>
        </Card>

        <Card className="p-5 bg-black/30 border-white/10">
          <div className="text-slate-400 text-sm">Avg response time</div>
          <div className="text-3xl font-bold text-white mt-2">
            {kpis.avgResponseHours ? `${Math.round(kpis.avgResponseHours)}h` : "—"}
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-5 bg-black/30 border-white/10 mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <Filter size={18} className="text-indigo-400" />
            <span className="font-semibold">Filters</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full md:max-w-3xl">
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-950 border border-white/10">
              <Search size={16} className="text-slate-600" />
              <input
                value={query}
                onChange={(e) => onChangeQuery(e.target.value)}
                className="w-full bg-transparent outline-none text-white placeholder:text-slate-600"
                placeholder="Search name, company, email, tags, goals..."
              />
            </div>

            <select
              value={status}
              onChange={(e) => onChangeStatus(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="all" className="bg-slate-950">All statuses</option>
              <option value="new" className="bg-slate-950">New</option>
              <option value="responded" className="bg-slate-950">Responded</option>
              <option value="archived" className="bg-slate-950">Archived</option>
            </select>

            <select
              value={projectType}
              onChange={(e) => onChangeProjectType(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
            >
              {projectTypes.map((t) => (
                <option key={t} value={t} className="bg-slate-950">
                  {t === "all" ? "All project types" : t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="p-0 bg-black/30 border-white/10 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="text-white font-bold">Leads</div>
          <div className="text-slate-500 text-sm">{filtered.length} showing</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-950/60 border-b border-white/10">
              <tr className="text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-5 py-3 font-semibold">Lead</th>
                <th className="px-5 py-3 font-semibold">Company</th>
                <th className="px-5 py-3 font-semibold">Project</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Created</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((l) => {
                const meta = statusMeta[l.status] || statusMeta.new;
                const Icon = meta.icon;

                return (
                  <tr key={l.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="px-5 py-4">
                      <div className="text-white font-semibold">
                        {l.first_name} {l.last_name}
                      </div>
                      <div className="text-slate-500 text-sm flex items-center gap-2 mt-1">
                        <Mail size={14} className="text-slate-600" />
                        {l.email}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="text-slate-200 flex items-center gap-2">
                        <Building2 size={14} className="text-slate-600" />
                        {l.company || "—"}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="text-slate-200">{l.project_type || "—"}</div>
                      <div className="text-slate-500 text-sm flex items-center gap-2 mt-1">
                        <Calendar size={14} className="text-slate-600" />
                        {l.timeline || "—"} <span className="text-white/10">•</span>
                        <Tag size={14} className="text-slate-600" />
                        {l.budget || "—"}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <Pill className={meta.pill}>
                        <Icon size={14} />
                        {meta.label}
                      </Pill>
                    </td>

                    <td className="px-5 py-4 text-slate-300">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-slate-600" />
                        {fmtDate(l.created_at)}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" className="px-3 py-2" onClick={() => setSelectedId(l.id)}>
                          <Eye size={16} />
                        </Button>

                        {l.status !== "responded" ? (
                          <Button className="px-3 py-2" onClick={() => markResponded(l.id)}>
                            <CheckCircle2 size={16} />
                          </Button>
                        ) : null}

                        {l.status !== "archived" ? (
                          <Button variant="outline" className="px-3 py-2" onClick={() => archiveLead(l.id)}>
                            <Archive size={16} />
                          </Button>
                        ) : (
                          <Button variant="outline" className="px-3 py-2" onClick={() => restoreLead(l.id)}>
                            Restore
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {!filtered.length ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    No leads match your filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Drawer */}
      <Drawer
        open={!!selected}
        onClose={() => setSelectedId("")}
        title={selected ? `Lead ${selected.id}` : "Lead"}
      >
        {selected ? (
          <div className="space-y-6">
            <Card className="p-4 bg-black/30 border-white/10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-white font-bold text-xl">
                    {selected.first_name} {selected.last_name}
                  </div>
                  <div className="text-slate-500 mt-1">{selected.email}</div>
                </div>

                <div>
                  <Pill className={(statusMeta[selected.status] || statusMeta.new).pill}>
                    {React.createElement((statusMeta[selected.status] || statusMeta.new).icon, { size: 14 })}
                    {(statusMeta[selected.status] || statusMeta.new).label}
                  </Pill>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="text-slate-400">Company</div>
                <div className="text-slate-200">{selected.company || "—"}</div>

                <div className="text-slate-400">Project Type</div>
                <div className="text-slate-200">{selected.project_type || "—"}</div>

                <div className="text-slate-400">Timeline</div>
                <div className="text-slate-200">{selected.timeline || "—"}</div>

                <div className="text-slate-400">Budget</div>
                <div className="text-slate-200">{selected.budget || "—"}</div>

                <div className="text-slate-400">Created</div>
                <div className="text-slate-200">{fmtDate(selected.created_at)}</div>

                <div className="text-slate-400">Responded</div>
                <div className="text-slate-200">{selected.responded_at ? fmtDate(selected.responded_at) : "—"}</div>

                <div className="text-slate-400">Assignee</div>
                <div className="text-slate-200">{selected.assignee || "Unassigned"}</div>
              </div>
            </Card>

            <div>
              <div className="text-slate-300 font-semibold mb-2">Project goals / context</div>
              <Card className="p-4 bg-black/20 border-white/10">
                <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {selected.goals || "—"}
                </p>
              </Card>
            </div>

            <div>
              <div className="text-slate-300 font-semibold mb-2">Links</div>
              <Card className="p-4 bg-black/20 border-white/10">
                <p className="text-slate-300 whitespace-pre-wrap break-words">
                  {selected.links || "—"}
                </p>
              </Card>
            </div>

            <div>
              <div className="text-slate-300 font-semibold mb-2">Tags</div>
              <div className="flex flex-wrap gap-2">
                {(selected.tags || []).length ? (
                  selected.tags.map((t) => (
                    <Pill key={t} className="bg-white/5 border-white/10 text-slate-200">
                      <Tag size={14} className="text-slate-500" />
                      {t}
                    </Pill>
                  ))
                ) : (
                  <div className="text-slate-500">—</div>
                )}
              </div>
            </div>

            <div>
              <div className="text-slate-300 font-semibold mb-2">Internal notes</div>
              <textarea
                value={selected.notes || ""}
                onChange={async (e) => {
                  try {
                    await leadsAPI.update(selected.id, { notes: e.target.value });
                    await refetch();
                  } catch (err) {
                    console.error("Failed to update notes:", err);
                  }
                }}
                rows={5}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
                placeholder="Add internal notes for this lead..."
              />
            </div>

            {/* Email Composer */}
            {showEmailComposer ? (
              <Card className="p-4 bg-indigo-500/10 border-indigo-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-white font-bold flex items-center gap-2">
                    <Mail size={18} className="text-indigo-400" />
                    Compose Email
                  </div>
                  <button
                    onClick={() => {
                      setShowEmailComposer(false);
                      setEmailSubject("");
                      setEmailBody("");
                    }}
                    className="text-slate-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-slate-400 text-sm mb-1 block">To:</label>
                    <div className="text-white bg-slate-950/50 px-3 py-2 rounded-lg border border-white/10">
                      {selected.email}
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-400 text-sm mb-1 block">Subject:</label>
                    <input
                      type="text"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                      placeholder="Email subject..."
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 text-sm mb-1 block">Message:</label>
                    <textarea
                      value={emailBody}
                      onChange={(e) => setEmailBody(e.target.value)}
                      rows={8}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
                      placeholder="Type your message..."
                    />
                  </div>

                  <Button
                    onClick={sendEmail}
                    disabled={sendingEmail}
                    className="w-full justify-center bg-indigo-600 hover:bg-indigo-700"
                  >
                    {sendingEmail ? (
                      <>
                        <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Mail size={16} />
                        Send Email
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            ) : (
              <Button
                onClick={() => openEmailComposer(selected)}
                variant="outline"
                className="w-full justify-center border-indigo-500/30 hover:bg-indigo-500/10"
              >
                <Mail size={16} />
                Reply via Email
              </Button>
            )}

            <div className="grid grid-cols-2 gap-3">
              {selected.status !== "responded" ? (
                <Button onClick={() => markResponded(selected.id)} className="w-full justify-center">
                  Mark Responded <CheckCircle2 size={16} />
                </Button>
              ) : (
                <Button variant="outline" onClick={() => restoreLead(selected.id)} className="w-full justify-center">
                  Restore to New
                </Button>
              )}

              {selected.status !== "archived" ? (
                <Button variant="outline" onClick={() => archiveLead(selected.id)} className="w-full justify-center">
                  Archive <Archive size={16} />
                </Button>
              ) : (
                <Button variant="outline" onClick={() => restoreLead(selected.id)} className="w-full justify-center">
                  Unarchive
                </Button>
              )}
            </div>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
};

export default AdminLeadsDashboardPage;
