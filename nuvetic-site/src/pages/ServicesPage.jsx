import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Smartphone,
  Monitor,
  Boxes,
  Cpu,
  Bot,
  Workflow,
  Shield,
  Cloud,
  GitBranch,
  Lock,
  CheckCircle2,
  BadgeCheck,
  Sparkles,
  Terminal,
  Crosshair,
  Database,
  Server,
  Code2,
  Layers,
} from "lucide-react";
import { useContent } from "../hooks/useApi";

/**
 * ServicesPage (TWEAKED: less “game-ish”, more enterprise/professional)
 * - Left “Service categories” uses a clean list style (no neon/glow)
 * - Removed gamer-style “quality stats” bars; replaced with professional “Quality indicators”
 * - More restrained hover (border + subtle lift)
 * - Cleaner hierarchy + calmer accents (indigo used as a highlight, not a theme)
 *
 * Drop-in: expects `navigateTo` prop and your app PAGES constant.
 * If you already have PAGES exported, remove the inline PAGES below and import yours.
 */

const PAGES = {
  HOME: "home",
  SERVICES: "services",
  WORK: "work",
  PROCESS: "process",
  INSIGHTS: "insights",
  CONTACT: "contact",
};

/* --------------------------- Motion system --------------------------- */

const useMotionPresets = () => {
  const reduce = useReducedMotion();
  const viewport = { once: true, amount: 0.22 };
  const ease = [0.16, 1, 0.3, 1];

  const reveal = (i = 0) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 14, filter: "blur(10px)" },
    whileInView: reduce
      ? { opacity: 1 }
      : {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.8, ease, delay: i * 0.06 },
        },
    viewport,
  });

  const tabPanel = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 8, filter: "blur(8px)" },
    visible: reduce
      ? { opacity: 1 }
      : { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.32, ease } },
    exit: reduce ? { opacity: 1 } : { opacity: 0, y: -6, filter: "blur(8px)", transition: { duration: 0.18 } },
  };

  const hoverSoft = reduce
    ? {}
    : {
        whileHover: { y: -3, transition: { type: "spring", stiffness: 260, damping: 20 } },
        whileTap: { scale: 0.99 },
      };

  return { reveal, tabPanel, hoverSoft, reduce, viewport };
};

const AmbientBlobs = ({ intensity = 0.45 }) => {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-28 -left-28 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,.55), transparent 60%)",
          opacity: 0.18 * intensity,
        }}
        animate={{ x: [0, 34, -10, 0], y: [0, 18, 42, 0], scale: [1, 1.06, 0.99, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 h-[440px] w-[440px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,.45), transparent 56%)",
          opacity: 0.12 * intensity,
        }}
        animate={{ x: [0, -28, 10, 0], y: [0, -18, -34, 0], scale: [1, 0.98, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

/* --------------------------- UI primitives (inline) --------------------------- */

const Button = ({ children, variant = "primary", className = "", onClick, ...props }) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 active:scale-95 text-sm tracking-wide relative overflow-hidden group";
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400/40",
    outline: "bg-transparent border border-white/10 hover:border-indigo-400/40 hover:bg-white/5 text-slate-200",
    ghost: "text-slate-300 hover:text-white hover:bg-white/5",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} onClick={onClick} {...props}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {/* subtle sheen */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" />
      </div>
    </button>
  );
};

const Card = ({ children, className = "", noHover = false, ...props }) => (
  <div
    className={[
      "bg-slate-900/60 border border-white/10 rounded-2xl p-6 backdrop-blur-sm relative",
      !noHover ? "transition-colors duration-300 hover:border-white/20" : "",
      className,
    ].join(" ")}
    {...props}
  >
    {children}
  </div>
);

const SectionHeading = ({ badge, title, subtitle, align = "left" }) => (
  <div className={`mb-12 ${align === "center" ? "text-center" : ""}`}>
    {badge && (
      <div
        className={[
          "inline-flex items-center gap-2 px-3 py-1.5 rounded-full",
          "bg-indigo-900/20 border border-indigo-500/20 text-indigo-200",
          "text-[11px] tracking-widest uppercase",
          align === "center" ? "mx-auto" : "",
        ].join(" ")}
      >
        <span className="w-1.5 h-1.5 bg-indigo-300 rounded-full" />
        {badge}
      </div>
    )}
    <h2 className="mt-5 text-3xl md:text-5xl font-semibold text-white leading-tight tracking-tight">{title}</h2>
    {subtitle && (
      <p
        className={[
          "mt-4 text-slate-400 text-lg leading-relaxed",
          align === "center" ? "mx-auto max-w-2xl" : "max-w-3xl",
        ].join(" ")}
      >
        {subtitle}
      </p>
    )}
  </div>
);

const Pill = ({ children }) => (
  <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
    {children}
  </span>
);

const TrustPill = ({ icon: Icon, text }) => (
  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm">
    <Icon size={16} className="text-indigo-300" />
    {text}
  </span>
);

const Metric = ({ label, value }) => (
  <div className="rounded-xl border border-white/10 bg-black/25 px-4 py-3">
    <p className="text-[11px] uppercase tracking-widest text-slate-500">{label}</p>
    <p className="mt-1 text-sm text-slate-200">{value}</p>
  </div>
);

const Bullet = ({ children, icon: Icon = CheckCircle2, tone = "indigo" }) => {
  const cls = tone === "indigo" ? "text-indigo-300" : tone === "emerald" ? "text-emerald-300" : "text-slate-300";
  return (
    <li className="text-sm text-slate-300 flex gap-2">
      <Icon size={16} className={`${cls} mt-0.5`} />
      <span>{children}</span>
    </li>
  );
};

/* --------------------------- Main page --------------------------- */

const ServicesPage = () => {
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
  const [activeTab, setActiveTab] = useState(0);
  const { data: servicesContent, loading, error } = useContent('services');
  const content = servicesContent;

  // Icon mapping (must be before early return to avoid hooks violation)
  const iconMap = {
    Globe, Smartphone, Monitor, Boxes, Cpu, Bot, Workflow, Shield, Cloud,
    GitBranch, Lock, CheckCircle2, BadgeCheck, Sparkles, Terminal, Database, Server, Code2, Layers
  };

  const getIconComponent = (iconName) => iconMap[iconName] || Boxes;

  const categories = useMemo(
    () => {
      if (!content?.categories) return [];
      return content.categories.map(cat => ({
        ...cat,
        icon: getIconComponent(cat.icon),
        services: cat.services.map(svc => ({
          ...svc,
          icon: getIconComponent(svc.icon)
        }))
      }));
    },
    [content]
  );

  const engagementModels = content?.engagementModels || [];
  const stack = content?.stack || [];
  const faqs = content?.faqs || [];
  const hero = content?.hero || {};
  const securityBaseline = content?.securityBaseline || { enabled: false };
  const finalCta = content?.finalCta || {};

  const active = categories[activeTab];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400">Loading services...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-red-400">Error loading services: {error}</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400">No content available</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 pb-24">
      {/* Subtle background grid */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.10]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* HERO */}
      <div className="relative pt-32 pb-16 px-6 container mx-auto z-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-10 md:p-14">
          <AmbientBlobs intensity={0.5} />
          <div className="relative">
            <motion.div {...presets.reveal(0)} className="max-w-4xl">
              <div className="flex items-center gap-2 text-indigo-200 text-xs tracking-widest uppercase mb-6">
                <Terminal size={14} className="text-indigo-300" />
                <span>{hero.badge}</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-semibold text-white leading-tight tracking-tight mb-6">
                {hero.heading.line1}{" "}
                {hero.heading.gradient ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 to-cyan-100">
                    {hero.heading.line2}
                  </span>
                ) : (
                  hero.heading.line2
                )}
                .
              </h1>

              <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed border-l-2 border-indigo-500/25 pl-6">
                {hero.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {hero.buttons.primary.show && (
                  <Button onClick={() => navigateTo?.(PAGES.CONTACT)} className="px-8 py-4 text-base">
                    {hero.buttons.primary.text} <ArrowRight size={18} />
                  </Button>
                )}
                {hero.buttons.secondary.show && (
                  <Button variant="outline" onClick={() => navigateTo?.(PAGES.WORK)} className="px-8 py-4 text-base">
                    {hero.buttons.secondary.text}
                  </Button>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {hero.trustPills.map((pill, idx) => {
                  const PillIcon = getIconComponent(pill.icon);
                  return <TrustPill key={idx} icon={PillIcon} text={pill.text} />;
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* SERVICES: Left selector + right panel */}
      <div className="container mx-auto px-6 z-10 relative">
        <div className="flex flex-col lg:flex-row gap-8 mt-8">
          {/* Left: Category selector (clean list style) */}
          <div className="lg:w-[340px]">
            <motion.div {...presets.reveal(0)} className="text-xs text-slate-500 uppercase tracking-widest pl-1">
              Service categories
            </motion.div>

            <motion.div {...presets.reveal(1)} className="mt-3 rounded-3xl border border-white/10 bg-black/25 p-2">
              {categories.map((cat, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(idx)}
                    className={[
                      "w-full text-left rounded-2xl px-4 py-3.5 transition-colors relative",
                      "focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                      isActive ? "bg-white/5" : "hover:bg-white/5",
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={[
                          "w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors",
                          isActive ? "bg-indigo-600/10 border-indigo-400/25" : "bg-white/5 border-white/10",
                        ].join(" ")}
                      >
                        <cat.icon size={18} className={isActive ? "text-indigo-300" : "text-slate-400"} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <div className={isActive ? "text-white font-semibold" : "text-slate-200 font-medium"}>
                            {cat.title}
                          </div>
                          <ArrowRight size={16} className={isActive ? "text-indigo-300" : "text-slate-600"} />
                        </div>
                        <div className="text-sm text-slate-500 mt-1">{cat.badge}</div>
                      </div>
                    </div>

                    {isActive && (
                      <div className="mt-3 flex items-center gap-2">
                        <div className="h-[2px] flex-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            layoutId="activeIndicator"
                            className="h-full bg-indigo-400/50"
                            style={{ width: "44%" }}
                            transition={{ type: "spring", stiffness: 250, damping: 22 }}
                          />
                        </div>
                        <span className="text-[11px] text-slate-500">Selected</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </motion.div>

            {/* Availability / response micro info (calmer) */}
            <motion.div
              {...presets.reveal(2)}
              className="mt-5 p-4 bg-black/25 rounded-2xl border border-white/10 text-xs text-slate-500 space-y-2"
            >
              <div className="flex justify-between">
                <span>Response time</span>
                <span className="text-slate-200">≤ 24 hours</span>
              </div>
              <div className="flex justify-between">
                <span>Start window</span>
                <span className="text-indigo-200">Q1 2026</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="text-slate-200">Security-first</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Category content */}
          <div className="lg:flex-1 bg-slate-900/40 border border-white/10 rounded-3xl p-6 lg:p-8 min-h-[640px] relative overflow-hidden">
            <AmbientBlobs intensity={0.18} />
            <div className="absolute top-6 right-6 text-slate-700 opacity-10">
              <Crosshair size={120} strokeWidth={0.6} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                variants={presets.tabPanel}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative"
              >
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-900/15 border border-indigo-500/15 text-indigo-200 text-xs uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-indigo-300 rounded-full" />
                    {active.badge}
                  </div>

                  <h3 className="mt-4 text-3xl font-semibold text-white tracking-tight">{active.title}</h3>
                  <p className="mt-2 text-slate-400 max-w-2xl">{active.description}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="outline" onClick={() => navigateTo?.(PAGES.PROCESS)} className="px-5 py-3">
                      See Process <ArrowRight size={16} />
                    </Button>
                    <Button onClick={() => navigateTo?.(PAGES.CONTACT)} className="px-5 py-3">
                      Talk to Us
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {active.services.map((service, i) => (
                    <motion.div key={service.title} {...presets.hoverSoft} {...presets.reveal(i)}>
                      <Card className="h-full">
                        <div className="flex items-start gap-4">
                          <div className="p-2.5 bg-white/5 rounded-xl text-indigo-200 border border-white/10 shrink-0">
                            <service.icon size={20} />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-white leading-tight">{service.title}</h4>
                            <p className="text-sm text-slate-400 mt-1">{service.description}</p>
                          </div>
                        </div>

                        {/* Professional metrics (no “game stats”) */}
                        <div className="mt-5 grid sm:grid-cols-2 gap-3">
                          {service.metrics.map((m) => (
                            <Metric key={m.label} label={m.label} value={m.value} />
                          ))}
                        </div>

                        <div className="mt-6 grid sm:grid-cols-2 gap-4">
                          <div>
                            <div className="text-[11px] text-slate-500 uppercase tracking-widest mb-2">
                              Quality indicators
                            </div>
                            <ul className="space-y-2">
                              {service.quality.map((q) => (
                                <Bullet key={q} icon={BadgeCheck} tone="indigo">
                                  {q}
                                </Bullet>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <div className="text-[11px] text-slate-500 uppercase tracking-widest mb-2">
                              Deliverables
                            </div>
                            <ul className="space-y-2">
                              {service.deliverables.map((d) => (
                                <Bullet key={d} icon={CheckCircle2} tone="emerald">
                                  {d}
                                </Bullet>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.tags.map((t) => (
                            <Pill key={t}>{t}</Pill>
                          ))}
                        </div>

                        <div className="mt-6">
                          <Button
                            variant="outline"
                            className="w-full py-3"
                            onClick={() => navigateTo?.(PAGES.CONTACT)}
                          >
                            Discuss {service.title} <ArrowRight size={16} />
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ENGAGEMENT MODELS */}
      <div className="container mx-auto px-6 mt-28 z-10 relative">
        <motion.div {...presets.reveal(0)}>
          <SectionHeading
            badge="Engagement models"
            title="Choose the right way to work with us"
            subtitle="Clear milestones, artifacts, and security checks—so you can forecast delivery and reduce risk."
            align="center"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {engagementModels.map((model, i) => (
            <motion.div key={model.title} {...presets.hoverSoft} {...presets.reveal(i)}>
              <Card className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-indigo-200 bg-indigo-900/15 px-2.5 py-1.5 rounded-full border border-indigo-500/15 inline-flex items-center gap-2">
                      <BadgeCheck size={14} className="text-indigo-300" />
                      {model.meta}
                    </div>
                    <h3 className="text-2xl font-semibold text-white mt-4">{model.title}</h3>
                    <p className="text-slate-400 mt-2">{model.description}</p>
                  </div>

                  <div className="text-xs text-slate-400 bg-white/5 border border-white/10 px-3 py-2 rounded-xl">
                    {model.duration}
                  </div>
                </div>

                <div className="mt-6 bg-black/20 border border-white/10 rounded-2xl p-4">
                  <div className="text-[11px] text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Code2 size={14} className="text-indigo-300" />
                    Included
                  </div>
                  <ul className="space-y-2">
                    {model.bullets?.map((b, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Button className="w-full py-3" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                    Request {model.title} <ArrowRight size={16} />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* STACK */}
      <div className="container mx-auto px-6 mt-28 z-10 relative">
        <motion.div {...presets.reveal(0)} className="flex flex-col md:flex-row items-end justify-between gap-6 mb-10">
          <SectionHeading
            badge="Tooling"
            title="A modern stack with production discipline"
            subtitle="We choose tools for maintainability, security, and performance—not hype."
          />
          <div className="hidden md:flex items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2">
              <Database size={14} className="text-indigo-300" /> Standard loadout
            </span>
            <span className="opacity-50">|</span>
            <span>Battle-tested</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {stack.map((item, i) => (
            <motion.div key={item} {...presets.hoverSoft} {...presets.reveal(i)}>
              <div className="aspect-[5/2] bg-slate-900/60 border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Cpu size={18} className="text-indigo-300" />
                </div>
                <div className="text-sm text-slate-200">{item}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECURITY BASELINE */}
      {securityBaseline.enabled && (
        <div className="container mx-auto px-6 mt-28 z-10 relative">
          <motion.div
            {...presets.reveal(0)}
            className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-10 overflow-hidden"
          >
            <AmbientBlobs intensity={0.35} />
            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div>
                <p className="text-indigo-200 text-sm font-medium">{securityBaseline.badge}</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-white mt-2">{securityBaseline.heading}</h3>
                <p className="text-slate-400 mt-3 max-w-2xl">
                  {securityBaseline.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {securityBaseline.tags.map((tag, idx) => (
                    <Pill key={idx}>{tag}</Pill>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 w-full lg:w-auto">
                {securityBaseline.buttons.primary.show && (
                  <Button className="flex-1 lg:flex-none px-6 py-4" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                    {securityBaseline.buttons.primary.text} <ArrowRight size={16} />
                  </Button>
                )}
                {securityBaseline.buttons.secondary.show && (
                  <Button
                    variant="outline"
                    className="flex-1 lg:flex-none px-6 py-4"
                    onClick={() => navigateTo?.(PAGES.PROCESS)}
                  >
                    {securityBaseline.buttons.secondary.text}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* FAQ */}
      <div className="container mx-auto px-6 mt-28 z-10 relative">
        <motion.div {...presets.reveal(0)}>
          <SectionHeading badge="FAQ" title="Quick answers" subtitle="Clear expectations before you commit." />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {faqs.map((f, i) => (
            <motion.div key={f.id} {...presets.reveal(i)} {...presets.hoverSoft}>
              <Card>
                <h4 className="text-white font-semibold text-lg">{f.question}</h4>
                <p className="text-slate-400 mt-2">{f.answer}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FINAL CTA */}
      <div className="container mx-auto px-6 mt-28 z-10 relative">
        <motion.div
          {...presets.reveal(0)}
          className="relative bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-3xl p-12 text-center overflow-hidden"
        >
          <AmbientBlobs intensity={0.35} />
          <div className="relative">
            <p className="text-indigo-200 text-sm font-medium">Next step</p>
            <h3 className="text-3xl md:text-4xl font-semibold text-white mt-2 mb-4">Not sure what you need?</h3>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8">
              Start with a Discovery Sprint. We’ll clarify scope, architecture, timeline, and a realistic delivery plan—so you don’t waste budget.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="px-10 py-5 text-base" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                Start Discovery <ArrowRight size={18} />
              </Button>
              <Button variant="outline" className="px-10 py-5 text-base" onClick={() => navigateTo?.(PAGES.WORK)}>
                View Portfolio
              </Button>
            </div>

            <p className="text-slate-400 text-sm mt-4">No obligation • We reply within 24 hours • NDA available</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesPage;


