import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Search,
  Filter,
  X,
  ExternalLink,
  Shield,
  Cpu,
  Smartphone,
  Globe,
  Calendar,
  Tag,
  Building2,
} from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { PAGES } from "../constants/routes";
import { useContent } from "../hooks/useApi";

/**
 * WorkPage (Animated + Premium)
 * - Blur reveal + slight lift (scroll) with stagger
 * - Card micro-interactions (lift + glow + border sweep)
 * - Filter bar reveal + subtle focus states
 * - Modal: spring pop + blur backdrop + staggered body sections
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

  // Modal transitions
  const modalBackdrop = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0 },
    visible: reduce ? { opacity: 1 } : { opacity: 1, transition: { duration: 0.18 } },
    exit: reduce ? { opacity: 1 } : { opacity: 0, transition: { duration: 0.18 } },
  };

  const modalShell = {
    hidden: reduce
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 18, scale: 0.98, filter: "blur(10px)" },
    visible: reduce
      ? { opacity: 1, y: 0, scale: 1 }
      : {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { type: "spring", stiffness: 220, damping: 22 },
        },
    exit: reduce
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 10, scale: 0.99, filter: "blur(10px)", transition: { duration: 0.16 } },
  };

  const modalBodyStagger = {
    hidden: {},
    visible: reduce
      ? {}
      : {
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.08,
          },
        },
  };

  const modalItem = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 10, filter: "blur(8px)" },
    visible: reduce
      ? { opacity: 1 }
      : { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: easeOutSoft } },
  };

  return {
    reduce,
    viewport,
    reveal,
    container,
    hoverCard,
    floaty,
    shineSweep,
    modalBackdrop,
    modalShell,
    modalBodyStagger,
    modalItem,
  };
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
        className="absolute top-[28%] left-[55%] h-[260px] w-[260px] rounded-full blur-3xl opacity-15"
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

const iconForType = (t) => {
  if (t === "Web") return Globe;
  if (t === "Mobile") return Smartphone;
  if (t === "AI") return Cpu;
  if (t === "Security") return Shield;
  return Tag;
};

const WorkPage = () => {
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
  const { data: content, loading, error } = useContent('work');

  // Filters
  const [type, setType] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Newest");

  // Modal
  const [active, setActive] = useState(null);

  // Extract content sections
  const hero = content?.hero || { badge: "", title: "", subtitle: "" };
  const filters = content?.filters || { types: [], industries: [], sortOptions: [] };
  const projects = content?.projects || [];
  const cta = content?.cta || { badge: "", heading: "", description: "", buttons: { primary: { show: true, text: "" }, secondary: { show: true, text: "" } }, footer: "" };

  const typeOptions = filters.types.length > 0 ? [...filters.types] : ["All", "Web", "Mobile", "AI", "Security"];
  const industryOptions = filters.industries.length > 0 ? ["All", ...filters.industries] : ["All", "Banking", "FinTech", "Healthcare", "Logistics", "E-commerce", "Enterprise"];
  const sortOptions = filters.sortOptions.length > 0 ? filters.sortOptions : ["Newest", "Oldest", "A-Z"];

  // Filter and sort projects (must be before early return to maintain hook order)
  const filtered = useMemo(() => {
    if (!projects || projects.length === 0) return [];
    
    const q = query.trim().toLowerCase();

    let list = projects.filter((p) => {
      const matchesType = type === "All" ? true : p.type === type;
      const matchesIndustry = industry === "All" ? true : p.industry === industry;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.problem.toLowerCase().includes(q) ||
        p.outcome.toLowerCase().includes(q) ||
        p.stack.join(" ").toLowerCase().includes(q);

      return matchesType && matchesIndustry && matchesQuery;
    });

    if (sort === "Newest") list = list.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
    if (sort === "Oldest") list = list.sort((a, b) => (a.year ?? 0) - (b.year ?? 0));
    if (sort === "A-Z") list = list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [type, industry, query, sort, projects]);

  // Show loading state
  if (loading || !content) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading work...</p>
        </div>
      </div>
    );
  }

  const clearFilters = () => {
    setType("All");
    setIndustry("All");
    setQuery("");
    setSort("Newest");
  };

  const closeModal = () => setActive(null);
  const onCardOpen = (p) => setActive(p);

  return (
    <div className="pt-32 pb-24 bg-slate-950 min-h-screen">
      {/* ambient bg (subtle) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.14]" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative">
        <motion.div {...presets.reveal(0)}>
          <SectionHeading
            badge={hero.badge}
            title={hero.title}
            subtitle={hero.subtitle}
          />
        </motion.div>

        {/* FILTER SECTION */}
        <motion.section {...presets.reveal(1)} className="mt-10 relative overflow-hidden">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 md:p-8 relative">
            <AmbientBlobs intensity={0.65} />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center gap-2 text-slate-200">
                <Filter size={18} className="text-indigo-400" />
                <p className="font-semibold">Filter projects</p>
                <span className="text-slate-500 text-sm">
                  ({filtered.length} of {projects.length})
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-black/40 border border-white/10 w-full sm:w-72 focus-within:border-indigo-500/50 transition-colors">
                  <Search size={16} className="text-slate-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search: RAG, RBAC, multi-tenant, OWASP..."
                    className="w-full bg-transparent outline-none text-slate-200 placeholder:text-slate-600 text-sm"
                  />
                  {!!query && (
                    <button
                      onClick={() => setQuery("")}
                      className="p-1 rounded-lg hover:bg-white/5 transition-colors"
                      aria-label="Clear search"
                      type="button"
                    >
                      <X size={14} className="text-slate-500" />
                    </button>
                  )}
                </div>

                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-black/40 border border-white/10 text-slate-200 text-sm outline-none w-full sm:w-40 focus:border-indigo-500/50 transition-colors"
                >
                  {typeOptions.map((o) => (
                    <option key={o} value={o} className="bg-slate-950">
                      {o}
                    </option>
                  ))}
                </select>

                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-black/40 border border-white/10 text-slate-200 text-sm outline-none w-full sm:w-44 focus:border-indigo-500/50 transition-colors"
                >
                  {industryOptions.map((o) => (
                    <option key={o} value={o} className="bg-slate-950">
                      {o}
                    </option>
                  ))}
                </select>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="px-3 py-2 rounded-2xl bg-black/40 border border-white/10 text-slate-200 text-sm outline-none w-full sm:w-36 focus:border-indigo-500/50 transition-colors"
                >
                  {sortOptions.map((o) => (
                    <option key={o} value={o} className="bg-slate-950">
                      {o}
                    </option>
                  ))}
                </select>

                <motion.button
                  type="button"
                  onClick={clearFilters}
                  {...(!presets.reduce
                    ? { whileHover: { y: -1 }, whileTap: { scale: 0.99 } }
                    : {})}
                  className="px-4 py-2 rounded-2xl bg-slate-900 text-slate-300 border border-white/5 hover:border-white/20 transition-colors text-sm"
                >
                  Clear
                </motion.button>
              </div>
            </div>

            {/* Quick type pills */}
            <MotionSection presets={presets} className="relative mt-6 flex flex-wrap gap-3">
              {typeOptions.map((f, i) => (
                <motion.button
                  key={f}
                  {...presets.reveal(i)}
                  type="button"
                  onClick={() => setType(f)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    type === f
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                      : "bg-slate-900 text-slate-400 border border-white/5 hover:border-white/20"
                  }`}
                >
                  {f}
                </motion.button>
              ))}
            </MotionSection>
          </div>
        </motion.section>

        {/* PROJECT GRID */}
        <section className="mt-12">
          {filtered.length === 0 ? (
            <motion.div {...presets.reveal(0)} className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
              <h3 className="text-white text-xl font-bold">No projects match your filters</h3>
              <p className="text-slate-400 mt-2">Try clearing filters or changing search keywords.</p>
              <div className="mt-6">
                <Button variant="primary" onClick={clearFilters}>
                  Reset Filters
                </Button>
              </div>
            </motion.div>
          ) : (
            <MotionSection presets={presets} className="grid lg:grid-cols-3 gap-8">
              {filtered.map((p, i) => {
                const TypeIcon = iconForType(p.type);

                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    onClick={() => onCardOpen(p)}
                    {...presets.reveal(i)}
                    {...presets.hoverCard}
                    className="text-left group relative rounded-2xl overflow-hidden bg-slate-950 border border-white/10 hover:border-indigo-500/50 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  >
                    {/* Hover glow layer */}
                    {!presets.reduce && (
                      <div
                        className="pointer-events-none absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"
                        style={{
                          background:
                            "radial-gradient(700px circle at 20% 10%, rgba(99,102,241,.22), transparent 40%), radial-gradient(650px circle at 80% 70%, rgba(56,189,248,.14), transparent 45%)",
                        }}
                      />
                    )}

                    <div
                      className={`relative h-48 w-full bg-gradient-to-br ${p.color} opacity-85 group-hover:opacity-100 transition-opacity flex items-center justify-center`}
                    >
                      <div className="absolute inset-0 bg-black/15" />

                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-white text-xs">
                        <TypeIcon size={14} className="text-white" />
                        <span className="font-mono">{p.type}</span>
                      </div>

                      <motion.div
                        initial={presets.reduce ? { opacity: 1 } : { opacity: 0.9, scale: 0.98 }}
                        whileHover={presets.reduce ? {} : { scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 220, damping: 18 }}
                        className="relative bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 text-white font-mono text-sm"
                      >
                        {p.stat}
                      </motion.div>

                      {/* Border sweep on hover */}
                      {!presets.reduce && (
                        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition duration-300">
                          <motion.div
                            className="absolute inset-0"
                            {...presets.shineSweep}
                            style={{
                              background: "linear-gradient(90deg, transparent, rgba(255,255,255,.16), transparent)",
                            }}
                          />
                        </div>
                      )}
                    </div>

                    <div className="relative p-8">
                      <div className="flex justify-between items-center mb-3">
                        <div className="text-xs font-semibold text-indigo-300 tracking-wider uppercase">{p.industry}</div>
                        <div className="text-xs font-mono text-slate-500 border border-slate-800 px-2 py-1 rounded">
                          {p.year}
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-200 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-slate-400 text-sm line-clamp-2">{p.summary}</p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.stack.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 inline-flex items-center gap-2 text-white font-medium">
                        <span className="relative">
                          Open Project
                          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-indigo-400/70 group-hover:w-full transition-all duration-300" />
                        </span>
                        <motion.span
                          initial={{ x: 0 }}
                          whileHover={{ x: 4 }}
                          transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        >
                          <ArrowRight size={16} className="text-indigo-400" />
                        </motion.span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </MotionSection>
          )}
        </section>

        {/* CTA */}
        <motion.section {...presets.reveal(0)} className="mt-20 relative overflow-hidden">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-10 md:p-12 text-center relative overflow-hidden">
            <AmbientBlobs intensity={0.7} />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300">
                <Building2 size={16} className="text-indigo-400" />
                {cta.badge}
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mt-6">{cta.heading}</h2>
              <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
                {cta.description}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                {cta.buttons.primary.show && (
                  <Button variant="primary" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                    {cta.buttons.primary.text} <ArrowRight size={18} />
                  </Button>
                )}
                {cta.buttons.secondary.show && (
                  <Button variant="outline" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.SERVICES)}>
                    {cta.buttons.secondary.text}
                  </Button>
                )}
              </div>

              <p className="mt-4 text-slate-500 text-sm">{cta.footer}</p>
            </div>
          </div>
        </motion.section>
      </div>

      {/* PROJECT DIALOG / MODAL */}
      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" initial="hidden" animate="visible" exit="exit" variants={presets.modalBackdrop}>
            {/* Backdrop */}
            <motion.button
              aria-label="Close dialog"
              onClick={closeModal}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
              {...(!presets.reduce ? { whileTap: { scale: 1 } } : {})}
            />

            {/* Dialog */}
            <motion.div
              role="dialog"
              aria-modal="true"
              className="relative w-full max-w-3xl my-8 rounded-3xl bg-slate-950 border border-white/10 overflow-hidden shadow-2xl"
              variants={presets.modalShell}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top gradient header */}
              <div className={`relative h-36 bg-gradient-to-br ${active.color}`}>
                <div className="absolute inset-0 bg-black/30" />
                <div className="relative p-6 flex items-start justify-between">
                  <div>
                    <p className="text-white/80 text-sm inline-flex items-center gap-2">
                      <Calendar size={14} /> {active.year}
                      <span className="text-white/30">•</span>
                      <span className="font-mono">{active.type}</span>
                      <span className="text-white/30">•</span>
                      <span className="uppercase tracking-wider text-xs font-semibold">{active.industry}</span>
                    </p>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mt-2">{active.title}</h3>
                  </div>

                  <motion.button
                    onClick={closeModal}
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/15 transition-colors"
                    {...(!presets.reduce
                      ? { whileHover: { rotate: 90 }, transition: { duration: 0.25 } }
                      : {})}
                    aria-label="Close"
                    type="button"
                  >
                    <X size={18} className="text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Body */}
              <motion.div className="p-6 md:p-8" variants={presets.modalBodyStagger} initial="hidden" animate="visible">
                <motion.div variants={presets.modalItem} className="grid md:grid-cols-2 gap-6">
                  <Card className="bg-black/30 border-white/10">
                    <p className="text-slate-500 text-xs uppercase tracking-wider">Summary</p>
                    <p className="text-slate-200 mt-2">{active.summary}</p>
                    <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4">
                      <p className="text-slate-500 text-xs uppercase tracking-wider">Impact</p>
                      <p className="text-white font-semibold mt-1">{active.stat}</p>
                    </div>
                  </Card>

                  <Card className="bg-black/30 border-white/10">
                    <p className="text-slate-500 text-xs uppercase tracking-wider">What we solved</p>
                    <p className="text-slate-200 mt-2">{active.problem}</p>
                    <div className="mt-4">
                      <p className="text-slate-500 text-xs uppercase tracking-wider">Outcome</p>
                      <p className="text-slate-200 mt-2">{active.outcome}</p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div variants={presets.modalItem} className="mt-6">
                  <p className="text-slate-500 text-xs uppercase tracking-wider">Tech Stack</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {active.stack.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Website link + CTAs */}
                <motion.div variants={presets.modalItem} className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <motion.a
                    href={active.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
                    {...(!presets.reduce ? { whileHover: { x: 2 } } : {})}
                  >
                    <ExternalLink size={16} className="text-indigo-400" />
                    <span className="underline underline-offset-4">Visit Website</span>
                    <span className="text-slate-500 text-sm">(opens in new tab)</span>
                  </motion.a>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="outline" onClick={closeModal} className="px-6 py-3">
                      Close
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() => {
                        closeModal();
                        navigateTo?.(PAGES.CONTACT);
                      }}
                      className="px-6 py-3"
                    >
                      Build Something Similar <ArrowRight size={16} />
                    </Button>
                  </div>
                </motion.div>

                <motion.p variants={presets.modalItem} className="text-slate-500 text-sm mt-4">
                  NDA available • We respond within 24 hours
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WorkPage;
