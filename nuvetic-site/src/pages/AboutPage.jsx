import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  User,
  ArrowRight,
  Shield,
  Gauge,
  Layers,
  Sparkles,
  Building2,
  Mail,
  Briefcase,
  MapPin,
  Linkedin,
  Github,
} from "lucide-react";
import { PAGES } from "../constants/routes";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useContent } from "../hooks/useApi";

/**
 * AboutPage (Animated + Professional)
 * - Premium reveal (blur + lift) on scroll
 * - Staggered grids (values, leadership, team, stats)
 * - Card micro-interactions (lift + glow + subtle border sweep)
 * - Ambient blobs in key hero/CTA sections
 * - Respects reduced motion
 *
 * NOTE:
 * - Keeps your existing components (SectionHeading, Button, Card)
 * - If Card doesn't accept className, remove it where used.
 */

const useMotionPresets = () => {
  const reduce = useReducedMotion();

  const easeOutSoft = [0.16, 1, 0.3, 1];
  const easeOut = [0.22, 1, 0.36, 1];
  const viewport = { once: true, amount: 0.22 };

  const reveal = (i = 0) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.985, filter: "blur(10px)" },
    whileInView: reduce
      ? { opacity: 1 }
      : {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.85, ease: easeOutSoft, delay: i * 0.06 },
        },
    viewport,
  });

  const container = {
    initial: {},
    whileInView: reduce
      ? {}
      : {
          transition: {
            staggerChildren: 0.085,
            delayChildren: 0.06,
          },
        },
    viewport,
  };

  const hoverCard = reduce
    ? {}
    : {
        whileHover: {
          y: -7,
          scale: 1.012,
          transition: { type: "spring", stiffness: 260, damping: 18 },
        },
        whileTap: { scale: 0.99 },
      };

  const floaty = reduce
    ? {}
    : {
        animate: { y: [0, -6, 0] },
        transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
      };

  const shineSweep = reduce
    ? {}
    : {
        initial: { x: "-45%", opacity: 0 },
        whileHover: { x: "45%", opacity: 1 },
        transition: { duration: 0.7, ease: easeOut },
      };

  const pulse = reduce
    ? {}
    : {
        animate: { opacity: [0.5, 0.9, 0.5], scale: [1, 1.05, 1] },
        transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
      };

  return { reduce, viewport, reveal, container, hoverCard, floaty, shineSweep, pulse };
};

const AmbientBlobs = ({ intensity = 1 }) => {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-28 -left-28 h-[360px] w-[360px] rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,.95), transparent 60%)",
          opacity: 0.2 * intensity,
        }}
        animate={{ x: [0, 42, -14, 0], y: [0, 20, 55, 0], scale: [1, 1.08, 0.98, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 h-[460px] w-[460px] rounded-full blur-3xl opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,.9), transparent 56%)",
          opacity: 0.13 * intensity,
        }}
        animate={{ x: [0, -34, 12, 0], y: [0, -22, -44, 0], scale: [1, 0.96, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[30%] left-[55%] h-[260px] w-[260px] rounded-full blur-3xl opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(244,114,182,.75), transparent 62%)",
          opacity: 0.08 * intensity,
        }}
        animate={{ x: [0, -18, 10, 0], y: [0, 14, -12, 0], scale: [1, 1.03, 0.99, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

const MotionSection = ({ children, className = "", presets }) => {
  const { container } = presets;
  return (
    <motion.div {...container} className={className}>
      {children}
    </motion.div>
  );
};

const MotionCard = ({ children, className = "", index = 0, presets }) => {
  const { reveal, hoverCard, reduce, shineSweep } = presets;

  return (
    <motion.div {...reveal(index)} {...hoverCard} className={`group relative ${className}`}>
      {/* Glow layer */}
      {!reduce && (
        <div
          className="pointer-events-none absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300"
          style={{
            background:
              "radial-gradient(700px circle at 20% 10%, rgba(99,102,241,.22), transparent 40%), radial-gradient(650px circle at 80% 70%, rgba(56,189,248,.14), transparent 45%)",
          }}
        />
      )}

      {/* Border sweep */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            {...shineSweep}
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,.16), transparent)",
            }}
          />
        </div>
      )}

      <Card className={`relative rounded-3xl ${className}`}>{children}</Card>
    </motion.div>
  );
};

const AboutPage = () => {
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
  const presets = useMotionPresets();

  // Load content from API
  const { data: content, loading, error } = useContent('about');

  const [careerForm, setCareerForm] = useState({
    name: "",
    email: "",
    roleType: "Full-time",
    workMode: "Remote",
    department: "Engineering",
    position: "Frontend Engineer",
    experience: "1-3 years",
    location: "",
    portfolio: "",
    message: "",
  });

  // Icon mapping
  const iconMap = {
    Layers,
    Sparkles,
    Shield,
    Gauge,
    CheckCircle2,
    User,
    Building2,
    Briefcase
  };

  const getIconComponent = (iconName) => {
    return iconMap[iconName] || CheckCircle2;
  };

  // Extract content sections with fallbacks
  const hero = content?.hero || { badge: "", title: "", subtitle: "", buttons: { primary: { show: true, text: "" }, secondary: { show: true, text: "" } }, trustPills: [] };
  const stats = content?.stats || [];
  const story = content?.story || { badge: "", title: "", paragraphs: [], tags: [] };
  const values = content?.values || [];
  const leadership = content?.leadership || { badge: "", title: "", subtitle: "", members: [] };
  const team = content?.team || { badge: "", title: "", subtitle: "", members: [] };
  const careers = content?.careers || { badge: "", title: "", subtitle: "", pitch: { title: "", description: "", benefits: [], hiringNote: { label: "", text: "" } }, form: { title: "", description: "", footer: "" } };
  const finalCta = content?.finalCta || { badge: "", heading: "", description: "", buttons: { primary: { show: true, text: "" }, secondary: { show: true, text: "" } }, footer: "" };

  // Background colors for leadership (cycling pattern)
  const leadershipBgColors = ["bg-indigo-900/20", "bg-blue-900/20", "bg-purple-900/20", "bg-emerald-900/20"];
  const teamBgColors = ["bg-indigo-900/10", "bg-blue-900/10", "bg-purple-900/10", "bg-cyan-900/10", "bg-slate-900/10", "bg-emerald-900/10"];

  // Form field options
  const roleTypes = ["Full-time", "Contract", "Internship", "Part-time"];
  const workModes = ["Remote", "Hybrid", "On-site"];
  const departments = ["Engineering", "Design", "AI/ML", "Security", "DevOps", "Operations"];
  const positionsByDepartment = useMemo(
    () => ({
      Engineering: ["Frontend Engineer", "Backend Engineer", "Full-stack Engineer", "Tech Lead"],
      Design: ["UI/UX Designer", "Product Designer"],
      "AI/ML": ["AI Engineer", "ML Engineer", "Data Engineer"],
      Security: ["AppSec Engineer", "Security Analyst"],
      DevOps: ["DevOps Engineer", "SRE"],
      Operations: ["Project Coordinator", "Client Success"],
    }),
    []
  );
  const experiences = ["0-1 years", "1-3 years", "3-5 years", "5+ years"];

  const onCareerChange = (key, value) => {
    if (key === "department") {
      const firstPosition = positionsByDepartment[value]?.[0] ?? "";
      setCareerForm((prev) => ({ ...prev, department: value, position: firstPosition }));
      return;
    }
    setCareerForm((prev) => ({ ...prev, [key]: value }));
  };

  const submitCareer = (e) => {
    e.preventDefault();
    // TODO: connect to your backend endpoint (e.g. POST /api/careers)
    navigateTo?.(PAGES.CONTACT);
  };

  // Show loading state
  if (loading || !content) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading about page...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-center text-red-400">
          <p>Error loading about content: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-slate-950 min-h-screen">
      <div className="container mx-auto px-6">
        {/* HERO (with ambient) */}
        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-8 md:p-10">
          <AmbientBlobs intensity={0.8} />
          <div className="relative">
            <motion.div {...presets.reveal(0)}>
              <SectionHeading
                badge={hero.badge}
                title={hero.title}
                subtitle={hero.subtitle}
              />
            </motion.div>

            {/* HERO CTA */}
            <motion.div {...presets.reveal(1)} className="mt-8 flex flex-col sm:flex-row gap-4">
              {hero.buttons.primary.show && (
                <Button
                  variant="primary"
                  className="text-lg px-8 py-4"
                  onClick={() => navigateTo?.(PAGES.CONTACT)}
                >
                  {hero.buttons.primary.text} <ArrowRight size={18} />
                </Button>
              )}
              {hero.buttons.secondary.show && (
                <Button variant="outline" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.WORK)}>
                  {hero.buttons.secondary.text}
                </Button>
              )}
            </motion.div>

            {/* subtle trust chips */}
            <MotionSection presets={presets} className="mt-6 flex flex-wrap gap-3">
              {hero.trustPills.map((t, i) => (
                <motion.span
                  key={t}
                  {...presets.reveal(i)}
                  {...(!presets.reduce
                    ? { whileHover: { y: -2, scale: 1.01 }, transition: { type: "spring", stiffness: 260, damping: 18 } }
                    : {})}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm"
                >
                  <motion.span {...presets.floaty}>
                    <CheckCircle2 size={16} className="text-indigo-400" />
                  </motion.span>
                  {t}
                </motion.span>
              ))}
            </MotionSection>
          </div>
        </section>

        {/* STATS */}
        <section className="mt-12">
          <MotionSection presets={presets} className="grid md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <MotionCard key={s.id} presets={presets} index={i}>
                <p className="text-white text-3xl font-bold">{s.value}</p>
                <p className="text-slate-400 text-sm mt-1">{s.label}</p>
              </MotionCard>
            ))}
          </MotionSection>
        </section>

        {/* STORY + VALUES */}
        <section className="mt-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <motion.div {...presets.reveal(0)}>
              <Card className="bg-black/30 border-white/10 rounded-3xl relative overflow-hidden">
                {!presets.reduce && (
                  <motion.div
                    className="pointer-events-none absolute -inset-16 blur-3xl"
                    style={{
                      background:
                        "radial-gradient(600px circle at 15% 20%, rgba(99,102,241,.18), transparent 55%), radial-gradient(650px circle at 85% 70%, rgba(56,189,248,.12), transparent 55%)",
                    }}
                    {...presets.pulse}
                  />
                )}

                <div className="relative">
                  <p className="text-indigo-300 text-sm font-medium">{story.badge}</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mt-2">
                    {story.title}
                  </h3>

                  <div className="mt-4 space-y-4 text-slate-300 leading-relaxed">
                    {story.paragraphs.map((para, i) => (
                      <p key={i} className={i === story.paragraphs.length - 1 ? "text-slate-400" : ""}>
                        {para}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {story.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>

            <MotionSection presets={presets} className="grid sm:grid-cols-2 gap-6">
              {values.map((v, i) => {
                const ValueIcon = getIconComponent(v.icon);
                return (
                  <MotionCard key={v.id} presets={presets} index={i}>
                    <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <motion.div {...presets.floaty}>
                        <ValueIcon className="text-indigo-400" size={20} />
                      </motion.div>
                    </div>
                    <h4 className="text-white font-bold text-lg mt-4">{v.title}</h4>
                    <p className="text-slate-400 mt-2 text-sm">{v.description}</p>
                  </MotionCard>
                );
              })}
            </MotionSection>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="mt-20">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge={leadership.badge}
              title={leadership.title}
              subtitle={leadership.subtitle}
            />
          </motion.div>

          <MotionSection presets={presets} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.members.map((m, i) => (
              <MotionCard key={m.id} presets={presets} index={i} className="h-full">
                <div className={`w-20 h-20 rounded-2xl ${leadershipBgColors[i % leadershipBgColors.length]} border border-white/10 flex items-center justify-center overflow-hidden`}>
                  {m.image ? (
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                  ) : (
                    <User size={34} className="text-white/50" />
                  )}
                </div>

                <h4 className="text-white font-bold text-lg mt-5">{m.name}</h4>
                <p className="text-indigo-300 text-sm">{m.role}</p>
                <p className="text-slate-400 text-sm mt-3">{m.bio}</p>

                <div className="mt-5 flex items-center gap-3">
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm"
                  >
                    <Linkedin size={16} className="text-indigo-400" />
                    LinkedIn
                  </a>
                  <a
                    href={m.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm"
                  >
                    <Github size={16} className="text-indigo-400" />
                    GitHub
                  </a>
                </div>
              </MotionCard>
            ))}
          </MotionSection>
        </section>

        {/* TEAM */}
        <section className="mt-20">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge={team.badge}
              title={team.title}
              subtitle={team.subtitle}
            />
          </motion.div>

          <MotionSection presets={presets} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.members.map((member, i) => (
              <MotionCard key={member.id} presets={presets} index={i} className="h-full">
                <div className={`w-16 h-16 rounded-2xl ${teamBgColors[i % teamBgColors.length]} border border-white/10 flex items-center justify-center overflow-hidden`}>
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <User size={28} className="text-white/50" />
                  )}
                </div>
                <h4 className="text-white font-bold text-lg mt-4">{member.name}</h4>
                <p className="text-slate-400 text-sm mt-1">{member.role}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Ownership", "Quality", "Security"].map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </MotionCard>
            ))}
          </MotionSection>
        </section>

        {/* CAREERS / JOB PLACEMENT */}
        <section className="mt-20">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge={careers.badge}
              title={careers.title}
              subtitle={careers.subtitle}
            />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left: Careers pitch */}
            <motion.div {...presets.reveal(0)} className="relative">
              <Card className="bg-black/30 border-white/10 rounded-3xl relative overflow-hidden">
                {!presets.reduce && (
                  <motion.div
                    className="pointer-events-none absolute -inset-16 blur-3xl"
                    style={{
                      background:
                        "radial-gradient(600px circle at 10% 20%, rgba(99,102,241,.16), transparent 55%), radial-gradient(700px circle at 85% 80%, rgba(56,189,248,.10), transparent 55%)",
                    }}
                    {...presets.pulse}
                  />
                )}

                <div className="relative">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <motion.div {...presets.floaty}>
                        <Briefcase size={20} className="text-indigo-400" />
                      </motion.div>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-2xl">{careers.pitch.title}</h3>
                      <p className="text-slate-400 mt-2">
                        {careers.pitch.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    {careers.pitch.benefits.map((x) => (
                      <motion.div
                        key={x}
                        {...(!presets.reduce
                          ? { whileHover: { x: 4 }, transition: { type: "spring", stiffness: 220, damping: 18 } }
                          : {})}
                        className="flex gap-2 text-slate-300 text-sm"
                      >
                        <CheckCircle2 size={16} className="text-indigo-400 mt-0.5" />
                        <span>{x}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-2xl bg-white/5 border border-white/10 p-5">
                    <p className="text-slate-500 text-xs uppercase tracking-wider">{careers.pitch.hiringNote.label}</p>
                    <p className="text-slate-300 mt-2 text-sm">
                      {careers.pitch.hiringNote.text}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Right: Application form */}
            <motion.div {...presets.reveal(1)}>
              <Card className="bg-black/30 border-white/10 rounded-3xl relative overflow-hidden">
                {!presets.reduce && (
                  <div
                    className="pointer-events-none absolute -inset-0.5 rounded-3xl opacity-40"
                    style={{
                      background:
                        "radial-gradient(800px circle at 20% 20%, rgba(99,102,241,.10), transparent 45%), radial-gradient(700px circle at 80% 70%, rgba(56,189,248,.08), transparent 52%)",
                    }}
                  />
                )}

                <div className="relative">
                  <h3 className="text-white font-bold text-2xl">{careers.form.title}</h3>
                  <p className="text-slate-400 mt-2 text-sm">
                    {careers.form.description}
                  </p>
                    {careers.form.description}

                  <motion.form
                    className="mt-6 space-y-4"
                    onSubmit={submitCareer}
                    initial={false}
                    {...(!presets.reduce ? { layout: true } : {})}
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-slate-400 text-sm">Full name</label>
                        <input
                          value={careerForm.name}
                          onChange={(e) => onCareerChange("name", e.target.value)}
                          required
                          placeholder="Your name"
                          className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-slate-600 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 text-sm">Email</label>
                        <input
                          type="email"
                          value={careerForm.email}
                          onChange={(e) => onCareerChange("email", e.target.value)}
                          required
                          placeholder="you@email.com"
                          className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-slate-600 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-slate-400 text-sm">Role type</label>
                        <select
                          value={careerForm.roleType}
                          onChange={(e) => onCareerChange("roleType", e.target.value)}
                          className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                        >
                          {roleTypes.map((x) => (
                            <option key={x} value={x} className="bg-slate-950">
                              {x}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-slate-400 text-sm">Work mode</label>
                        <select
                          value={careerForm.workMode}
                          onChange={(e) => onCareerChange("workMode", e.target.value)}
                          className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                        >
                          {workModes.map((x) => (
                            <option key={x} value={x} className="bg-slate-950">
                              {x}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-slate-400 text-sm">Department</label>
                        <select
                          value={careerForm.department}
                          onChange={(e) => onCareerChange("department", e.target.value)}
                          className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                        >
                          {departments.map((x) => (
                            <option key={x} value={x} className="bg-slate-950">
                              {x}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-slate-400 text-sm">Position</label>
                        <select
                          value={careerForm.position}
                          onChange={(e) => onCareerChange("position", e.target.value)}
                          className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                        >
                          {(positionsByDepartment[careerForm.department] ?? []).map((x) => (
                            <option key={x} value={x} className="bg-slate-950">
                              {x}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-slate-400 text-sm">Experience</label>
                        <select
                          value={careerForm.experience}
                          onChange={(e) => onCareerChange("experience", e.target.value)}
                          className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                        >
                          {experiences.map((x) => (
                            <option key={x} value={x} className="bg-slate-950">
                              {x}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-slate-400 text-sm">
                          Location <span className="text-slate-600">(optional)</span>
                        </label>
                        <div className="mt-2 flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/40 border border-white/10 focus-within:border-indigo-500/60 focus-within:ring-2 focus-within:ring-indigo-500/15 transition">
                          <MapPin size={16} className="text-slate-600" />
                          <input
                            value={careerForm.location}
                            onChange={(e) => onCareerChange("location", e.target.value)}
                            placeholder="City, Country"
                            className="w-full bg-transparent outline-none text-white placeholder:text-slate-600"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-400 text-sm">
                        CV / Portfolio link <span className="text-slate-600">(required)</span>
                      </label>
                      <input
                        value={careerForm.portfolio}
                        onChange={(e) => onCareerChange("portfolio", e.target.value)}
                        required
                        placeholder="https://github.com/yourname or https://portfolio.com"
                        className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-slate-600 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400 text-sm">Message</label>
                      <textarea
                        value={careerForm.message}
                        onChange={(e) => onCareerChange("message", e.target.value)}
                        rows={4}
                        placeholder="Tell us what you’re best at, what you want to work on, and links to work you’re proud of."
                        className="mt-2 w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-slate-600 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button type="submit" className="text-lg px-6 py-4 flex-1 justify-center">
                        <motion.span
                          initial={{ x: 0 }}
                          whileHover={!presets.reduce ? { x: 2 } : {}}
                          transition={{ type: "spring", stiffness: 320, damping: 18 }}
                          className="inline-flex items-center gap-2"
                        >
                          Submit Application <ArrowRight size={18} />
                        </motion.span>
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        className="text-lg px-6 py-4 flex-1 justify-center"
                        onClick={() => navigateTo?.(PAGES.CONTACT)}
                      >
                        Contact Us
                      </Button>
                    </div>

                    <p className="text-slate-500 text-sm">
                      <span className="inline-flex items-center gap-2">
                        <Mail size={14} className="text-indigo-400" />
                        {careers.form.footer}
                      </span>
                    </p>
                  </motion.form>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mt-20">
          <motion.div
            {...presets.reveal(0)}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-10 md:p-12 text-center relative overflow-hidden"
          >
            <AmbientBlobs intensity={0.8} />
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300">
                <Building2 size={16} className="text-indigo-400" />
                {finalCta.badge}
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mt-6">
                {finalCta.heading}
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
                {finalCta.description}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                {finalCta.buttons.primary.show && (
                  <Button variant="primary" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={!presets.reduce ? { x: 2 } : {}}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="inline-flex items-center gap-2"
                    >
                      {finalCta.buttons.primary.text} <ArrowRight size={18} />
                    </motion.span>
                  </Button>
                )}
                {finalCta.buttons.secondary.show && (
                  <Button variant="outline" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.SERVICES)}>
                    {finalCta.buttons.secondary.text}
                  </Button>
                )}
              </div>

              <p className="mt-4 text-slate-500 text-sm">{finalCta.footer}</p>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
