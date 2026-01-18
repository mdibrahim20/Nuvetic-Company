import React, { useMemo, useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  MessageSquare,
  Layers,
  Code,
  Shield,
  BarChart,
  CheckCircle2,
  Calendar,
  FileText,
  Users,
  GitBranch,
  TestTube2,
  Activity,
  Lock,
  ArrowRight,
  Sparkles,
  Building2,
} from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { PAGES } from "../constants/routes";
import { useContent } from "../hooks/useApi";

/**
 * ProcessPage (Animated + Premium + Timeline Progress)
 * - Vertical timeline progress bar (based on scroll position inside timeline section)
 * - Timeline nodes: "dance" animation (gentle rotate + bob + micro-scale) with per-item phase
 * - Connector shimmer retained
 * - Respects reduced motion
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
          y: -6,
          scale: 1.01,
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
        animate: { opacity: [0.35, 0.7, 0.35], scale: [1, 1.06, 1] },
        transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
      };

  // Dancing node icon (per index phase)
  const dance = (i = 0) =>
    reduce
      ? {}
      : {
          animate: {
            y: [0, -3, 0, 2, 0],
            rotate: [0, 2.2, 0, -2.2, 0],
            scale: [1, 1.03, 1, 1.02, 1],
          },
          transition: {
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.12,
          },
        };

  // Subtle glow breathing behind node (per index phase)
  const nodeGlow = (i = 0) =>
    reduce
      ? {}
      : {
          animate: {
            opacity: [0.18, 0.35, 0.18],
            scale: [1, 1.12, 1],
          },
          transition: {
            duration: 3.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.10,
          },
        };

  return { reduce, viewport, reveal, container, hoverCard, floaty, shineSweep, pulse, dance, nodeGlow };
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
          opacity: 0.18 * intensity,
        }}
        animate={{ x: [0, 42, -14, 0], y: [0, 20, 55, 0], scale: [1, 1.08, 0.98, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 h-[460px] w-[460px] rounded-full blur-3xl opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,.9), transparent 56%)",
          opacity: 0.12 * intensity,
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

/**
 * TimelineProgress
 * - Draws a "fill" line over the existing vertical timeline line
 * - Progress is based on scrolling within the timeline wrapper
 */
const TimelineProgress = ({ targetRef, presets }) => {
  const { reduce } = presets;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    // start when top of target hits middle of viewport, finish when bottom hits middle
    offset: ["start center", "end center"],
  });

  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Height of the fill line in %
  const heightPct = useTransform(progress, [0, 1], ["0%", "100%"]);

  // Subtle glow intensity
  const glowOpacity = useTransform(progress, [0, 1], [0.15, 0.6]);

  // If reduced motion: show a static line (no progress animation)
  if (reduce) {
    return (
      <div className="absolute left-[26px] top-4 h-[95%] w-[2px] bg-indigo-900/60 rounded-full" />
    );
  }

  return (
    <div className="absolute left-[26px] top-4 h-[95%] w-[2px] bg-indigo-900/60 rounded-full overflow-hidden">
      {/* moving shimmer (existing vibe) */}
      <motion.div
        className="absolute inset-0"
        initial={{ y: "-60%" }}
        animate={{ y: "60%" }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(99,102,241,.45), transparent)",
        }}
      />

      {/* progress fill */}
      <motion.div
        className="absolute left-0 top-0 w-full rounded-full"
        style={{
          height: heightPct,
          background: "linear-gradient(to bottom, rgba(99,102,241,.95), rgba(56,189,248,.7))",
        }}
      />

      {/* glow around fill */}
      <motion.div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[14px] rounded-full blur-lg"
        style={{
          height: heightPct,
          opacity: glowOpacity,
          background: "linear-gradient(to bottom, rgba(99,102,241,.7), rgba(56,189,248,.45))",
        }}
      />
    </div>
  );
};

const ProcessPage = () => {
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
  const timelineRef = useRef(null);

  // Load content from API
  const { data: content, loading, error } = useContent('process');

  // Extract content sections
  const hero = content?.hero || { badge: "", title: "", subtitle: "", buttons: { primary: { show: true, text: "" }, secondary: { show: true, text: "" } }, trustPills: [] };
  const steps = content?.steps || [];
  const cadence = content?.cadence || { badge: "", title: "", subtitle: "", items: [] };
  const qualityGates = content?.qualityGates || { badge: "", title: "", subtitle: "", items: [], securityCallout: { badge: "", title: "", description: "", tags: [], buttons: { primary: { show: true, text: "" }, secondary: { show: true, text: "" } } } };
  const deliverables = content?.deliverables || { badge: "", title: "", subtitle: "", items: [] };
  const finalCta = content?.finalCta || { badge: "", heading: "", description: "", buttons: { primary: { show: true, text: "" }, secondary: { show: true, text: "" } }, footer: "" };

  // Icon mapping
  const iconMap = {
    MessageSquare,
    Layers,
    Code,
    Shield,
    BarChart,
    CheckCircle2,
    Calendar,
    FileText,
    Users,
    GitBranch,
    TestTube2,
    Activity,
    Lock,
    Sparkles,
    Building2
  };

  const getIconComponent = (iconName) => {
    return iconMap[iconName] || CheckCircle2;
  };

  // Show loading state
  if (loading || !content) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading process...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-center text-red-400">
          <p>Error loading process content: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-slate-950 min-h-screen">
      <div className="container mx-auto px-6">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-8 md:p-10">
          <AmbientBlobs intensity={0.7} />
          <div className="relative">
            <motion.div {...presets.reveal(0)}>
              <SectionHeading
                badge={hero.badge}
                title={hero.title}
                subtitle={hero.subtitle}
              />
            </motion.div>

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

            <MotionSection presets={presets} className="mt-8 flex flex-wrap gap-3">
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

        {/* TIMELINE (with progress bar) */}
        <section className="mt-14" ref={timelineRef}>
          <div className="max-w-5xl mx-auto">
            <div className="space-y-10 relative">
              {/* progress line (replaces old static connector) */}
              <TimelineProgress targetRef={timelineRef} presets={presets} />

              {steps.map((step, i) => {
                const StepIcon = getIconComponent(step.icon);
                
                return (
                  <motion.div key={step.id} {...presets.reveal(i)} className="flex gap-8 relative z-10">
                    {/* node */}
                    <div className="relative w-14 h-14 shrink-0">
                      {!presets.reduce && (
                        <motion.div
                          className="absolute -inset-2 rounded-3xl blur-xl"
                          style={{ background: "rgba(99,102,241,.28)" }}
                          {...presets.nodeGlow(i)}
                        />
                      )}

                      <div className="relative w-14 h-14 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center shadow-lg shadow-indigo-900/20">
                        <motion.div {...presets.dance(i)}>
                          <StepIcon className="text-indigo-400" size={24} />
                        </motion.div>
                      </div>
                    </div>

                    {/* content */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                        <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                        <span className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 w-fit">
                          {step.duration}
                        </span>
                      </div>

                      <p className="text-slate-400 text-lg leading-relaxed mt-2">{step.description}</p>

                      <MotionSection presets={presets} className="mt-5 grid md:grid-cols-3 gap-4">
                        <MotionCard presets={presets} index={0} className="bg-black/30 border-white/10">
                          <p className="text-slate-500 text-xs uppercase tracking-wider">Goals</p>
                          <ul className="mt-3 space-y-2">
                            {step.goals.map((g) => (
                              <li key={g} className="text-slate-300 text-sm flex gap-2">
                                <CheckCircle2 size={16} className="text-indigo-400 mt-0.5" />
                                <span>{g}</span>
                              </li>
                            ))}
                          </ul>
                        </MotionCard>

                        <MotionCard presets={presets} index={1} className="bg-black/30 border-white/10">
                          <p className="text-slate-500 text-xs uppercase tracking-wider">Outputs</p>
                          <ul className="mt-3 space-y-2">
                            {step.outputs.map((o) => (
                              <li key={o} className="text-slate-300 text-sm flex gap-2">
                                <CheckCircle2 size={16} className="text-indigo-400 mt-0.5" />
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>
                        </MotionCard>

                        <MotionCard presets={presets} index={2} className="bg-black/30 border-white/10">
                          <p className="text-slate-500 text-xs uppercase tracking-wider">You provide</p>
                          <ul className="mt-3 space-y-2">
                            {step.clientProvides.map((c) => (
                              <li key={c} className="text-slate-300 text-sm flex gap-2">
                                <CheckCircle2 size={16} className="text-indigo-400 mt-0.5" />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </MotionCard>
                      </MotionSection>

                      {i !== steps.length - 1 && <div className="mt-6 h-px bg-white/5" />}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW WE COMMUNICATE */}
        <section className="mt-20">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge={cadence.badge}
              title={cadence.title}
              subtitle={cadence.subtitle}
            />
          </motion.div>

          <MotionSection presets={presets} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cadence.items.map((c, i) => {
              const CadenceIcon = getIconComponent(c.icon);
              
              return (
                <MotionCard key={c.id} presets={presets} index={i}>
                  <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <motion.div {...presets.floaty}>
                      <CadenceIcon className="text-indigo-400" size={20} />
                    </motion.div>
                  </div>
                  <h4 className="text-white font-bold text-lg mt-4">{c.title}</h4>
                  <p className="text-slate-400 mt-2 text-sm">{c.description}</p>
                </MotionCard>
              );
            })}
          </MotionSection>
        </section>

        {/* QUALITY + SECURITY GATES */}
        <section className="mt-20">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge={qualityGates.badge}
              title={qualityGates.title}
              subtitle={qualityGates.subtitle}
            />
          </motion.div>

          <MotionSection presets={presets} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualityGates.items.map((q, i) => {
              const QualityIcon = getIconComponent(q.icon);

              return (
                <MotionCard key={q.id} presets={presets} index={i}>
                  <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <motion.div {...presets.floaty}>
                      <QualityIcon className="text-indigo-400" size={20} />
                    </motion.div>
                  </div>
                  <h4 className="text-white font-bold text-lg mt-4">{q.title}</h4>
                  <p className="text-slate-400 mt-2 text-sm">{q.description}</p>
                </MotionCard>
              );
            })}
          </MotionSection>

          <motion.div
            {...presets.reveal(0)}
            className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 relative overflow-hidden"
          >
            <AmbientBlobs intensity={0.55} />
            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <p className="text-indigo-300 text-sm font-medium">{qualityGates.securityCallout.badge}</p>
                <h3 className="text-2xl font-bold text-white mt-2">{qualityGates.securityCallout.title}</h3>
                <p className="text-slate-400 mt-2 max-w-2xl">
                  {qualityGates.securityCallout.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {qualityGates.securityCallout.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 w-full lg:w-auto">
                {qualityGates.securityCallout.buttons.primary.show && (
                  <Button
                    variant="primary"
                    className="flex-1 lg:flex-none px-7 py-4"
                    onClick={() => navigateTo?.(PAGES.CONTACT)}
                  >
                    {qualityGates.securityCallout.buttons.primary.text} <ArrowRight size={16} />
                  </Button>
                )}
                {qualityGates.securityCallout.buttons.secondary.show && (
                  <Button
                    variant="outline"
                    className="flex-1 lg:flex-none px-7 py-4"
                    onClick={() => navigateTo?.(PAGES.SERVICES)}
                  >
                    {qualityGates.securityCallout.buttons.secondary.text}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* WHAT YOU RECEIVE */}
        <section className="mt-20">
          <motion.div {...presets.reveal(0)}>
            <SectionHeading
              badge={deliverables.badge}
              title={deliverables.title}
              subtitle={deliverables.subtitle}
            />
          </motion.div>

          <MotionSection presets={presets} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.items.map((d, i) => (
              <MotionCard key={d.id} presets={presets} index={i}>
                <h4 className="text-white font-bold text-lg">{d.title}</h4>
                <p className="text-slate-400 mt-2 text-sm">{d.description}</p>
              </MotionCard>
            ))}
          </MotionSection>
        </section>

        {/* FINAL CTA */}
        <section className="mt-20">
          <motion.div
            {...presets.reveal(0)}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-10 md:p-12 text-center relative overflow-hidden"
          >
            <AmbientBlobs intensity={0.7} />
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
                  {finalCta.buttons.primary.text} <ArrowRight size={18} />
                </Button>
                )}
                {finalCta.buttons.secondary.show && (
                  <Button variant="outline" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.WORK)}>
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

export default ProcessPage;
