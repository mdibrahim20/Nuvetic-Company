import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  Shield,
  Gauge,
  Layers,
  Workflow,
  Sparkles,
  CheckCircle2,
  Quote,
  Lock,
  Zap,
  Boxes,
  LineChart,
  Users,
  BadgeCheck,
  BookOpen,
  Mail,
} from "lucide-react";

import { PAGES } from "../constants/routes";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Hero from "../components/home/Hero";
import BuildEstimator from "../components/home/BuildEstimator";
import Testimonials from "../components/home/Testimonials";
import { useContent } from "../hooks/useApi";

/**
 * HomePage (Full code)
 * âœ… Professional motion system
 * âœ… Trust bar: real logos (use /public/logos/*.svg|png)
 * âœ… Infinite marquee: seamless (no snap), always filled (one exits while other enters)
 * âœ… Respects reduced motion
 */

/* --------------------------- Motion system --------------------------- */

const useMotionPresets = () => {
  const reduce = useReducedMotion();

  const easeOutSoft = [0.16, 1, 0.3, 1];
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
      };

  const tap = reduce ? {} : { whileTap: { scale: 0.985 } };

  const floaty = reduce
    ? {}
    : {
        animate: { y: [0, -6, 0] },
        transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
      };

  return { reveal, container, hoverCard, tap, viewport, reduce, floaty };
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
          opacity: 0.25 * intensity,
        }}
        animate={{ x: [0, 42, -14, 0], y: [0, 20, 55, 0], scale: [1, 1.08, 0.98, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 h-[460px] w-[460px] rounded-full blur-3xl opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,.9), transparent 56%)",
          opacity: 0.18 * intensity,
        }}
        animate={{ x: [0, -34, 12, 0], y: [0, -22, -44, 0], scale: [1, 0.96, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[35%] left-[55%] h-[260px] w-[260px] rounded-full blur-3xl opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(244,114,182,.75), transparent 62%)",
          opacity: 0.12 * intensity,
        }}
        animate={{ x: [0, -18, 10, 0], y: [0, 14, -12, 0], scale: [1, 1.03, 0.99, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

/* --------------------------- Motion wrappers --------------------------- */

const MotionCard = ({ children, className = "", index = 0, presets }) => {
  const { reveal, hoverCard, tap, reduce } = presets;

  return (
    <motion.div {...reveal(index)} {...hoverCard} {...tap} className={`group relative ${className}`}>
      {/* Glow */}
      {!reduce && (
        <div
          className="pointer-events-none absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300"
          style={{
            background:
              "radial-gradient(700px circle at 20% 10%, rgba(99,102,241,.28), transparent 40%), radial-gradient(600px circle at 80% 70%, rgba(56,189,248,.18), transparent 45%)",
          }}
        />
      )}

      {/* Border sweep */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            initial={{ x: "-45%", opacity: 0 }}
            whileHover={{ x: "45%", opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,.14), transparent)" }}
          />
        </div>
      )}

      <Card className={`relative rounded-3xl ${className}`}>{children}</Card>
    </motion.div>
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

const ShineButton = ({ children, onClick, variant = "primary", className = "", iconRight = true }) => {
  return (
    <Button variant={variant} onClick={onClick} className={`relative overflow-hidden group ${className}`}>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {iconRight && (
          <motion.span initial={{ x: 0 }} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 320, damping: 18 }}>
            <ArrowRight size={18} />
          </motion.span>
        )}
      </span>

      <motion.span
        className="absolute inset-0 opacity-0 group-hover:opacity-100"
        initial={{ x: "-40%" }}
        whileHover={{ x: "40%" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,.18) 30%, transparent 60%)",
        }}
      />
    </Button>
  );
};

/* --------------------------- Seamless logo marquee --------------------------- */

const LogoItem = ({ name, logo }) => {
  const [failed, setFailed] = useState(false);

  const initials = useMemo(() => {
    const parts = name.split(" ").filter(Boolean);
    const a = parts[0]?.[0] ?? "C";
    const b = parts[1]?.[0] ?? "";
    return (a + b).toUpperCase();
  }, [name]);

  return (
    <div className="h-12 px-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
      {!failed && logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          className="h-6 w-auto opacity-90"
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="h-7 w-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[11px] text-slate-300">
          {initials}
        </div>
      )}

      <span className="text-sm text-slate-400 whitespace-nowrap">{name}</span>
    </div>
  );
};

const LogoMarquee = ({ companies, speed = 48, className = "" }) => {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    if (!trackRef.current) return;

    const measure = () => {
      const el = trackRef.current;
      setTrackWidth(el.scrollWidth);
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);

    const imgs = trackRef.current.querySelectorAll("img");
    imgs.forEach((img) => img.addEventListener("load", measure));

    return () => {
      ro.disconnect();
      imgs.forEach((img) => img.removeEventListener("load", measure));
    };
  }, [companies]);

  const duration = trackWidth > 0 ? trackWidth / speed : 20;

  return (
    <div className={`mt-8 relative ${className}`}>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="overflow-hidden">
        <motion.div
          className="flex w-max"
          style={{ willChange: "transform" }}
          animate={reduce || trackWidth === 0 ? {} : { x: [0, -trackWidth] }}
          transition={reduce || trackWidth === 0 ? {} : { duration, ease: "linear", repeat: Infinity }}
        >
          {/* Track A */}
          <div ref={trackRef} className="flex items-center gap-4 py-2 pr-4">
            {companies.map((c) => (
              <LogoItem key={`a-${c.name}`} name={c.name} logo={c.logo} />
            ))}
          </div>

          {/* Track B (duplicate) */}
          <div className="flex items-center gap-4 py-2 pr-4" aria-hidden="true">
            {companies.map((c) => (
              <LogoItem key={`b-${c.name}`} name={c.name} logo={c.logo} />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-4 h-px bg-white/5" />
    </div>
  );
};

/* --------------------------- Page --------------------------- */

const HomePage = ({ navigateTo }) => {
  const presets = useMotionPresets();

  // Load dynamic content from API
  const { data: content, loading, error } = useContent('homepage');

  // Icon mapping for dynamic content
  const iconMap = {
    Globe, Smartphone, Cpu, Shield, Gauge, Layers, Workflow, Sparkles,
    CheckCircle2, Lock, Zap, Boxes, LineChart, Users, Mail
  };

  const getIconComponent = (iconName) => iconMap[iconName] || Globe;

  if (loading) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-slate-400">Loading...</div>
    </div>;
  }

  if (error) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-red-400">Error loading content: {error}</div>
    </div>;
  }

  if (!content) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-slate-400">Loading...</div>
    </div>;
  }

  // Use dynamic content but keep original structure
  const companies = content.companies || [];
  const metrics = content.metrics?.items || [];
  const services = (content.services?.items || []).map(service => ({
    icon: getIconComponent(service.icon),
    title: service.title,
    desc: service.description,
    tags: service.tags
  }));

  const pillars = (content.pillars?.items || []).map(pillar => ({
    icon: getIconComponent(pillar.icon),
    title: pillar.title,
    score: pillar.score,
    desc: pillar.description
  }));

  const process = content.process?.items || [];
  const featuredWork = content.work?.items || [];
  const industries = (content.industries?.items || []).map(industry => ({
    icon: getIconComponent(industry.icon),
    title: industry.title,
    desc: industry.description
  }));

  const faqs = (content.faqs?.items || []).map(faq => ({
    q: faq.question,
    a: faq.answer
  }));

  const insights = content.insights?.items || [];
  const ctaData = content.cta || {};

  return (
    <div className="animate-fadeIn">
      <Hero navigateTo={navigateTo} />

      {/* TRUST BAR */}
      <section className="relative bg-black border-y border-white/5 overflow-hidden">
        <AmbientBlobs intensity={0.65} />
        <div className="container mx-auto px-6 py-10 relative">
          <MotionSection presets={presets}>
            <motion.div
              {...presets.reveal(0)}
              className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
            >
              <div>
                <p className="text-white font-semibold text-lg">Trusted engineering for high-impact products.</p>
                <p className="text-slate-400">
                  Performance-minded. Security-first. Built to scale.
                  <span className="text-slate-300"> We reply within 24 hours.</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  { icon: BadgeCheck, label: "NDA available" },
                  { icon: Shield, label: "Secure SDLC" },
                  { icon: Gauge, label: "Performance tuned" },
                  { icon: CheckCircle2, label: "Production ready" },
                ].map((b, i) => (
                  <motion.div
                    key={b.label}
                    {...presets.reveal(i + 1)}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-200 text-sm flex items-center gap-2"
                  >
                    <b.icon size={16} className="text-indigo-400" /> {b.label}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* âœ… Real logo marquee (seamless, always filled) */}
            <motion.div {...presets.reveal(2)}>
              <LogoMarquee companies={companies} speed={52} />
            </motion.div>
          </MotionSection>
        </div>
      </section>

      {/* METRICS */}
      {metrics && metrics.length > 0 && (
        <section className="relative py-18 bg-gradient-to-b from-slate-950 to-black overflow-hidden">
          <div className="container mx-auto px-6 py-20 relative">
            <MotionSection presets={presets} className="grid md:grid-cols-4 gap-6">
              {metrics.map((m, i) => {
              const MetricIcon = getIconComponent(m.icon);
              return (
                <MotionCard key={m.id} index={i} presets={presets}>
                  <div className="flex items-center gap-3">
                    <motion.div
                      {...presets.floaty}
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"
                    >
                      <MetricIcon className="text-indigo-400" size={18} />
                    </motion.div>
                    <div>
                      <p className="text-white text-2xl font-bold">{m.value}</p>
                      <p className="text-slate-400 text-sm">{m.label}</p>
                    </div>
                  </div>
                </MotionCard>
              );
              })}
            </MotionSection>
          </div>
        </section>
      )}

      {/* SERVICES */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge="Expertise"
              title="Engineering services that feel premium"
              subtitle="From small products to complex systemsâ€”Nuvetic builds fast, secure, scalable software across platforms."
            />
          </motion.div>

          <MotionSection presets={presets} className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <MotionCard key={i} index={i} presets={presets}>
                <div className="flex items-start justify-between gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <s.icon className="text-indigo-400" size={22} />
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 size={14} className="text-indigo-400" /> Delivered
                    </span>
                    <span className="text-white/10">|</span>
                    <span className="inline-flex items-center gap-1">
                      <Shield size={14} className="text-indigo-400" /> Secured
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mt-6 mb-3">{s.title}</h3>
                <p className="text-slate-400">{s.desc}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Button variant="outline" onClick={() => navigateTo(PAGES.SERVICES)} className="w-full justify-center">
                    <span className="inline-flex items-center gap-2">
                      Explore {s.title}
                      <motion.span initial={{ x: 0 }} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 320, damping: 18 }}>
                        <ArrowRight size={16} />
                      </motion.span>
                    </span>
                  </Button>
                </div>
              </MotionCard>
            ))}
          </MotionSection>

          <motion.div {...presets.reveal(1)} className="mt-12 text-center">
            <ShineButton variant="primary" onClick={() => navigateTo(PAGES.SERVICES)} className="text-lg px-8 py-4">
              View All Services
            </ShineButton>
            <p className="mt-3 text-slate-500 text-sm">Need a custom scope? We can tailor an engagement model for you.</p>
          </motion.div>
        </div>
      </section>

      {/* QUALITY SCORE */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge="System Quality Score"
              title="Built for the standards your users expect"
              subtitle="We measure quality like an engineering orgâ€”not like an agency. These pillars guide every release."
            />
          </motion.div>

          <MotionSection presets={presets} className="grid lg:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <MotionCard key={p.title} index={i} presets={presets}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <p.icon className="text-indigo-400" size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold">{p.title}</p>
                      <p className="text-slate-500 text-sm">Score: {p.score}/10</p>
                    </div>
                  </div>
                  <div className="text-slate-400 text-sm flex items-center gap-2">
                    <Quote size={16} className="text-indigo-400" /> measurable
                  </div>
                </div>

                <p className="mt-4 text-slate-400">{p.desc}</p>

                <div className="mt-6">
                  <div className="h-2 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-indigo-500/60"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(100, p.score * 10)}%` }}
                      viewport={presets.viewport}
                      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-slate-500">
                    <span>Baseline</span>
                    <span>Elite</span>
                  </div>
                </div>
              </MotionCard>
            ))}
          </MotionSection>

          <motion.div {...presets.reveal(1)} className="mt-12 text-center">
            <Button variant="outline" onClick={() => navigateTo(PAGES.PROCESS)}>
              See How We Deliver Quality <ArrowRight size={16} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge="Proof"
              title="Work that ships â€” and keeps working"
              subtitle="A few highlights from systems weâ€™ve built. Want to see more? Explore the full portfolio."
            />
          </motion.div>

          <MotionSection presets={presets} className="grid lg:grid-cols-3 gap-6">
            {featuredWork.map((w, i) => (
              <MotionCard key={w.title} index={i} presets={presets}>
                <div className="flex items-center justify-between">
                  <p className="text-indigo-300 text-sm font-medium">{w.category}</p>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <Lock size={16} className="text-indigo-400" /> secure-by-default
                  </div>
                </div>

                <h3 className="mt-3 text-xl font-bold text-white">{w.title}</h3>

                <div className="mt-4 space-y-3">
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wider">Challenge</p>
                    <p className="text-slate-300">{w.problem}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wider">Outcome</p>
                    <p className="text-slate-300">{w.outcome}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {w.tags.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Button variant="outline" onClick={() => navigateTo(PAGES.WORK)} className="w-full justify-center">
                    View Case Studies <ArrowRight size={16} />
                  </Button>
                </div>
              </MotionCard>
            ))}
          </MotionSection>

          <motion.div {...presets.reveal(1)} className="mt-12 text-center">
            <ShineButton variant="primary" className="text-lg px-8 py-4" onClick={() => navigateTo(PAGES.WORK)}>
              View Full Portfolio
            </ShineButton>
          </motion.div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge="Where we help"
              title="Built for real-world constraints"
              subtitle="We design for compliance, uptime, and business outcomesâ€”across industries and scale."
            />
          </motion.div>

          <MotionSection presets={presets} className="grid md:grid-cols-4 gap-6">
            {industries.map((it, i) => (
              <MotionCard key={it.title} index={i} presets={presets}>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <it.icon className="text-indigo-400" size={22} />
                </div>
                <h3 className="mt-5 text-white font-bold text-lg">{it.title}</h3>
                <p className="mt-2 text-slate-400">{it.desc}</p>
              </MotionCard>
            ))}
          </MotionSection>
        </div>
      </section>

      {/* BUILD ESTIMATOR (keep) */}
      <BuildEstimator />

      {/* PROCESS PREVIEW */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge="Delivery"
              title="A process your CTO will respect"
              subtitle="Clear milestones, artifacts, and security checksâ€”so you can forecast delivery and reduce risk."
            />
          </motion.div>

          <MotionSection presets={presets} className="grid lg:grid-cols-4 gap-6">
            {process.map((p, idx) => (
              <MotionCard key={p.title} index={idx} presets={presets}>
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    Step {idx + 1}
                  </span>
                  <div className="text-slate-500 text-sm flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-indigo-400" /> artifacts
                  </div>
                </div>
                <h3 className="mt-4 text-white font-bold text-lg">{p.title}</h3>
                <p className="mt-2 text-slate-400">{p.desc}</p>
                <p className="mt-4 text-slate-500 text-sm">{p.meta}</p>
              </MotionCard>
            ))}
          </MotionSection>

          <motion.div {...presets.reveal(1)} className="mt-12 text-center">
            <Button variant="outline" onClick={() => navigateTo(PAGES.PROCESS)}>
              Explore Our Process <ArrowRight size={16} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS (keep) */}
      <Testimonials />

      {/* INSIGHTS TEASER */}
      <section className="relative py-24 bg-black overflow-hidden">
        <AmbientBlobs intensity={0.55} />
        <div className="container mx-auto px-6 relative">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge={content.insights?.badge || "Insights"}
              title={content.insights?.heading || "Engineering notes, AI patterns, and security playbooks"}
              subtitle={content.insights?.subheading || "We share practical learnings so teams can build faster and safer."}
            />
          </motion.div>

          <MotionSection presets={presets} className="grid lg:grid-cols-3 gap-6">
            {insights.map((post, i) => (
              <MotionCard key={post.id} index={i} presets={presets}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <BookOpen size={16} className="text-indigo-400" /> {post.category} • {post.readTime}
                  </div>
                  {post.featured && (
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-white font-bold text-lg">{post.title}</h3>
                <p className="mt-2 text-slate-400">{post.description}</p>
                <div className="mt-6">
                  <Button variant="outline" className="w-full justify-center" onClick={() => navigateTo(PAGES.INSIGHTS)}>
                    Read Insights <ArrowRight size={16} />
                  </Button>
                </div>
              </MotionCard>
            ))}
          </MotionSection>

          {/* newsletter */}
          {content.insights?.newsletter?.enabled && (
            <motion.div
              {...presets.reveal(1)}
              className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 relative overflow-hidden"
            >
              {!presets.reduce && (
                <motion.div
                  className="pointer-events-none absolute -inset-24 opacity-30"
                  animate={{ rotate: [0, 4, 0], scale: [1, 1.02, 1] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    background:
                      "radial-gradient(600px circle at 20% 20%, rgba(99,102,241,.18), transparent 45%), radial-gradient(700px circle at 80% 60%, rgba(56,189,248,.12), transparent 50%)",
                  }}
                />
              )}

              <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div>
                  <p className="text-white text-2xl font-bold">{content.insights.newsletter.title}</p>
                  <p className="text-slate-400 mt-2">{content.insights.newsletter.description}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                  <div className="flex-1 sm:flex-none">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full sm:w-80 px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-slate-600 outline-none focus:border-indigo-500/60"
                    />
                  </div>
                  <ShineButton variant="primary" className="px-6 py-3" iconRight={false}>
                    Subscribe
                  </ShineButton>
                </div>
              </div>
              <p className="text-slate-500 text-sm mt-3 relative">{content.insights.newsletter.disclaimer}</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge="FAQ"
              title="Answers before you ask"
              subtitle="Transparent expectations around scope, security, and deliveryâ€”so you can decide with confidence."
            />
          </motion.div>

          <MotionSection presets={presets} className="grid lg:grid-cols-2 gap-6">
            {faqs.map((f, i) => (
              <MotionCard key={f.q} index={i} presets={presets}>
                <h3 className="text-white font-bold text-lg">{f.q}</h3>
                <p className="mt-2 text-slate-400">{f.a}</p>
              </MotionCard>
            ))}
          </MotionSection>

          <motion.div {...presets.reveal(1)} className="mt-12 text-center">
            <Button variant="outline" onClick={() => navigateTo(PAGES.CONTACT)}>
              Ask a Question <ArrowRight size={16} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative py-24 bg-gradient-to-b from-slate-900 to-black text-center overflow-hidden">
        <AmbientBlobs intensity={0.85} />
        <div className="container mx-auto px-6 relative">
          <motion.div
            {...presets.reveal(0)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300"
          >
            {ctaData.badge?.icon && <Shield size={16} className="text-indigo-400" />}
            {ctaData.badge?.text || "Security-first delivery • Performance focused • Built to scale"}
          </motion.div>

          <motion.h2 {...presets.reveal(1)} className="text-4xl font-bold text-white mt-6 mb-4">
            {ctaData.heading || "Ready to build something truly production-grade?"}
          </motion.h2>
          <motion.p {...presets.reveal(2)} className="text-slate-400 max-w-2xl mx-auto mb-10">
            {ctaData.description || "Tell us what you're building. We'll propose the right architecture, timeline, and a clear plan—without fluff."}
          </motion.p>

          <motion.div {...presets.reveal(3)} className="flex flex-col sm:flex-row justify-center gap-4">
            {ctaData.buttons?.primary?.show && (
              <ShineButton variant="primary" className="text-lg px-8 py-4" onClick={() => navigateTo(PAGES.CONTACT)}>
                {ctaData.buttons.primary.text || "Book a Strategy Call"}
              </ShineButton>
            )}

            {ctaData.buttons?.secondary?.show && (
              <Button variant="outline" className="text-lg px-8 py-4" onClick={() => navigateTo(PAGES.WORK)}>
                {ctaData.buttons.secondary.text || "View Full Portfolio"}
              </Button>
            )}
          </motion.div>

          <motion.p {...presets.reveal(4)} className="mt-4 text-slate-500 text-sm">
            {ctaData.footer || "No obligation • We respond within 24 hours • NDA available"}
          </motion.p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
