import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Clock,
  Building2,
  CheckCircle2,
  FileText,
  Link as LinkIcon,
  Sparkles,
} from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import { PAGES } from "../constants/routes";

import { useContent, useSubmitLead } from "../hooks/useApi";

/**
 * ContactPage
 * - Page content is editable from AdminContactContentPage (localStorage)
 * - Form submissions are saved to localStorage leads (AdminLeadsDashboardPage)
 */

const ContactPage = () => {
  const navigate = useNavigate();
  const navigateTo = (page) => {
    const routes = {
      'HOME': '/',
      'SERVICES': '/services',
      'WORK': '/work',
      'PROCESS': '/process',
      'ABOUT': '/about',
      'INSIGHTS': '/insights',
      'CONTACT': '/contact'
    };
    navigate(routes[page] || '/');
  };

  const [submitted, setSubmitted] = useState(false);

  // Load editable content from API
  const { data: content, loading, error } = useContent('contact');

  const selects = content?.form?.selects;

  const projectTypes = useMemo(() => selects?.projectTypes || [], [selects]);
  const timelines = useMemo(() => selects?.timelines || [], [selects]);
  const budgets = useMemo(() => selects?.budgets || [], [selects]);

  const defaults = selects?.defaults || { projectType: "Web App", timeline: "2–4 weeks", budget: "$25k – $50k" };

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    projectType: defaults.projectType,
    timeline: defaults.timeline,
    budget: defaults.budget,
    goals: "",
    links: "",
  });

  // Update defaults once content loads
  useEffect(() => {
    if (!content) return;
    const d = content.form?.selects?.defaults;
    if (!d) return;

    setForm((p) => ({
      ...p,
      projectType: p.projectType || d.projectType,
      timeline: p.timeline || d.timeline,
      budget: p.budget || d.budget,
    }));
  }, [content]);

  const { submitLead, loading: submitting } = useSubmitLead();

  const update = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();

    if (!form.email?.trim()) {
      alert("Please enter a valid email.");
      return;
    }

    const leadData = {
      first_name: form.firstName,
      last_name: form.lastName,
      email: form.email,
      company: form.company,
      project_type: form.projectType,
      timeline: form.timeline,
      budget: form.budget,
      goals: form.goals,
      tags: [],
    };

    const res = await submitLead(leadData);
    if (!res.success) {
      alert("Failed to submit: " + (res.error || "Unknown error"));
      return;
    }

    setSubmitted(true);

    // Reset form (keep selects default)
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      projectType: defaults.projectType,
      timeline: defaults.timeline,
      budget: defaults.budget,
      goals: "",
      links: "",
    });
  };

  // icons in next steps are stored as strings
  const nextIconMap = useMemo(
    () => ({
      FileText,
      Calendar,
      CheckCircle2,
      Building2,
      Sparkles,
    }),
    []
  );

  const resolveIcon = (name) => nextIconMap[name] || FileText;

  if (loading || !content) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-slate-400 text-lg">Loading contact...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-center text-red-400">
          <p>Error loading content: {error}</p>
        </div>
      </div>
    );
  }

  const hero = content.hero;
  const formContent = content.form;
  const right = content.rightColumn;

  return (
    <div className="pt-32 pb-24 bg-slate-950 min-h-screen animate-fadeIn">
      <div className="container mx-auto px-6">
        <SectionHeading badge={hero.badge} title={hero.title} subtitle={hero.subtitle} />

        {/* Trust strip */}
        <div className="mt-8 flex flex-wrap gap-3">
          {(hero.trustPills || []).map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm"
            >
              <ShieldCheck size={16} className="text-indigo-400" />
              {t}
            </span>
          ))}
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* FORM */}
          <Card className="bg-black/30 border-white/10 p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">{formContent.title}</h3>
                <p className="text-slate-400 mt-2">{formContent.subtitle}</p>
              </div>
              <div className="hidden md:flex items-center gap-2 text-slate-500 text-sm">
                <Clock size={16} className="text-indigo-400" />
                {formContent.estimateLabel}
              </div>
            </div>

            {submitted ? (
              <div className="mt-8 rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Inquiry received</p>
                    <p className="text-slate-300 mt-1">
                      Thanks — your message was saved and will appear in the admin dashboard.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => setSubmitted(false)}
                    >
                      Send another inquiry <ArrowRight size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    placeholder={formContent.placeholders.firstName}
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                  />
                  <Input
                    label="Last Name"
                    placeholder={formContent.placeholders.lastName}
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                  />
                </div>

                <Input
                  label="Work Email"
                  type="email"
                  placeholder={formContent.placeholders.email}
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                />

                <Input
                  label="Company Name"
                  placeholder={formContent.placeholders.company}
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="mb-1">
                    <label className="block text-sm font-medium text-slate-400 mb-2">Project Type</label>
                    <select
                      value={form.projectType}
                      onChange={(e) => update("projectType", e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                    >
                      {projectTypes.map((x) => (
                        <option key={x} value={x} className="bg-slate-950">
                          {x}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-1">
                    <label className="block text-sm font-medium text-slate-400 mb-2">Timeline</label>
                    <select
                      value={form.timeline}
                      onChange={(e) => update("timeline", e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                    >
                      {timelines.map((x) => (
                        <option key={x} value={x} className="bg-slate-950">
                          {x}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-1">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Budget (USD)</label>
                  <select
                    value={form.budget}
                    onChange={(e) => update("budget", e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                  >
                    {budgets.map((x) => (
                      <option key={x} value={x} className="bg-slate-950">
                        {x}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-1">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Project goals / context</label>
                  <textarea
                    rows={5}
                    value={form.goals}
                    onChange={(e) => update("goals", e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
                    placeholder={formContent.placeholders.goals}
                  />
                </div>

                <div className="mb-2">
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Links (optional) <span className="text-slate-600">— Figma, docs, repo, current site</span>
                  </label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-950 border border-white/10">
                    <LinkIcon size={16} className="text-slate-600" />
                    <input
                      value={form.links}
                      onChange={(e) => update("links", e.target.value)}
                      className="w-full bg-transparent outline-none text-white placeholder:text-slate-600"
                      placeholder={formContent.placeholders.links}
                    />
                  </div>
                </div>

                <Button variant="primary" className="w-full py-4 text-lg" type="submit">
                  {formContent.submitText} <ArrowRight size={18} />
                </Button>

                <p className="text-slate-500 text-xs leading-relaxed">{formContent.disclaimer}</p>
              </form>
            )}
          </Card>

          {/* RIGHT COLUMN */}
          <div className="space-y-8">
            {/* Book a call */}
            <Card className="bg-black/30 border-white/10 p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-indigo-300 text-sm font-medium">{right.bookingCard.eyebrow}</p>
                  <h3 className="text-2xl font-bold text-white mt-2">{right.bookingCard.title}</h3>
                  <p className="text-slate-400 mt-2">{right.bookingCard.subtitle}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Calendar size={20} className="text-indigo-400" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigateTo?.(PAGES.CONTACT)} // replace with real calendar route/link
                className="mt-6 w-full rounded-2xl border border-white/10 bg-white/5 hover:border-indigo-500/40 hover:bg-white/10 transition-all p-5 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-600/15 rounded-2xl flex items-center justify-center text-indigo-300 border border-indigo-500/20">
                    <Sparkles size={18} />
                  </div>
                  <div className="text-left">
                    <div className="text-white font-bold">{right.bookingCard.buttonTitle}</div>
                    <div className="text-xs text-slate-500">{right.bookingCard.buttonSubtitle}</div>
                  </div>
                </div>
                <ChevronRight className="text-slate-500" />
              </button>

              <p className="text-slate-500 text-xs mt-3">{right.bookingCard.note}</p>
            </Card>

            {/* What happens next */}
            <Card className="bg-black/30 border-white/10 p-6 md:p-8">
              <h3 className="text-white font-bold text-2xl">{right.nextSteps.title}</h3>
              <p className="text-slate-400 mt-2">{right.nextSteps.subtitle}</p>

              <div className="mt-6 space-y-4">
                {(right.nextSteps.items || []).map((s) => {
                  const Icon = resolveIcon(s.icon);
                  return (
                    <div key={s.id || s.title} className="flex gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">{s.title}</p>
                        <p className="text-slate-400 text-sm mt-1">{s.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-5">
                <p className="text-slate-500 text-xs uppercase tracking-wider">{right.nextSteps.responseTimeLabel}</p>
                <p className="text-slate-200 mt-1">{right.nextSteps.responseTimeText}</p>
              </div>
            </Card>

            {/* Contact info */}
            <Card className="bg-black/30 border-white/10 p-6 md:p-8">
              <h3 className="text-white font-bold text-2xl">{right.contactCard.title}</h3>
              <p className="text-slate-400 mt-2">{right.contactCard.subtitle}</p>

              <ul className="mt-6 space-y-4 text-slate-300">
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-indigo-400" />
                  <span className="font-medium">{right.contactCard.email}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-indigo-400" />
                  <span className="text-slate-400">{right.contactCard.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-indigo-400" />
                  <span className="text-slate-400">{right.contactCard.location}</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {(right.contactCard.tags || []).map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <Button variant="outline" className="w-full justify-center" onClick={() => navigateTo?.(PAGES.SERVICES)}>
                  {right.contactCard.buttonText} <ArrowRight size={16} />
                </Button>
              </div>
            </Card>

            {/* Client note */}
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Building2 size={18} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-white font-bold">{right.clientNote.title}</p>
                  <p className="text-slate-400 text-sm mt-1">{right.clientNote.subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-14 text-center text-slate-500 text-sm">{content.bottomNote}</div>
      </div>
    </div>
  );
};

export default ContactPage;
