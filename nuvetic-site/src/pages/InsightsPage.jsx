// InsightsPage.jsx
import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useContent } from "../hooks/useApi";
import {
  ArrowRight,
  Search,
  Filter,
  Sparkles,
  BookOpen,
  Clock,
  Calendar,
  Tag,
  TrendingUp,
  Shield,
  Cpu,
  Layers,
  Globe,
  FileText,
  Building2,
  X,
  Share2,
} from "lucide-react";

/**
 * FIXED ISSUES (from your pasted file):
 * - Removed the broken/duplicated inline "posts" objects that were accidentally inserted mid-component.
 * - Removed duplicated loading blocks.
 * - Ensured icon mapping works when `post.icon` is a string (e.g., "Cpu", "Layers") from localStorage content.
 * - Modal uses AnimatePresence properly and prevents background scroll.
 * - Featured post is computed safely even if posts is empty.
 */

// -------------------- CONSTANTS & INLINE UI --------------------

const PAGES = {
  HOME: "home",
  SERVICES: "services",
  WORK: "work",
  PROCESS: "process",
  ABOUT: "about",
  INSIGHTS: "insights",
  CONTACT: "contact",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  icon: Icon,
  type = "button",
  disabled = false,
}) => {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/20",
    secondary: "bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-sm",
    outline: "bg-transparent border border-white/20 text-slate-300 hover:border-indigo-500 hover:text-white",
    ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/5",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
      {Icon && <Icon size={18} />}
    </button>
  );
};

const SectionHeading = ({ badge, title, subtitle, align = "center", className = "" }) => (
  <div className={`mb-16 ${align === "center" ? "text-center" : "text-left"} max-w-4xl mx-auto ${className}`}>
    {badge && (
      <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-indigo-400 uppercase bg-indigo-500/10 rounded-full border border-indigo-500/20">
        {badge}
      </span>
    )}
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">{title}</h2>
    <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
  </div>
);

const Card = ({ children, className = "", hover = true }) => (
  <div
    className={`bg-slate-900/50 backdrop-blur-md border border-white/5 rounded-2xl p-8 ${
      hover ? "hover:border-indigo-500/30 hover:bg-slate-900/80 hover:-translate-y-1" : ""
    } transition-all duration-300 ${className}`}
  >
    {children}
  </div>
);

// -------------------- ANIMATION UTILS --------------------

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
    whileInView: reduce ? {} : { transition: { staggerChildren: 0.085, delayChildren: 0.06 } },
    viewport,
  };

  const hoverCard = reduce
    ? {}
    : {
        whileHover: { y: -6, scale: 1.01, transition: { type: "spring", stiffness: 260, damping: 18 } },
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
        animate: { opacity: [0.5, 0.9, 0.5], scale: [1, 1.03, 1] },
        transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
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
          opacity: 0.12 * intensity,
        }}
        animate={{ x: [0, -34, 12, 0], y: [0, -22, -44, 0], scale: [1, 0.96, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[30%] left-[55%] h-[260px] w-[260px] rounded-full blur-3xl opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(244,114,182,.75), transparent 62%)",
          opacity: 0.07 * intensity,
        }}
        animate={{ x: [0, -18, 10, 0], y: [0, 14, -12, 0], scale: [1, 1.03, 0.99, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

const MotionSection = ({ children, className = "", presets }) => (
  <motion.div {...presets.container} className={className}>
    {children}
  </motion.div>
);

const MotionCard = ({ children, className = "", index = 0, presets }) => {
  const { reveal, hoverCard, reduce, shineSweep } = presets;

  return (
    <motion.div {...reveal(index)} {...hoverCard} className={`group relative ${className}`}>
      {!reduce && (
        <div
          className="pointer-events-none absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300"
          style={{
            background:
              "radial-gradient(700px circle at 20% 10%, rgba(99,102,241,.22), transparent 40%), radial-gradient(650px circle at 80% 70%, rgba(56,189,248,.14), transparent 45%)",
          }}
        />
      )}

      {!reduce && (
        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            {...shineSweep}
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,.16), transparent)" }}
          />
        </div>
      )}

      <Card className={`relative rounded-3xl ${className}`}>{children}</Card>
    </motion.div>
  );
};

// -------------------- BLOG MODAL --------------------

const BlogModal = ({ post, onClose, onPrimaryCta }) => {
  const reduce = useReducedMotion();

  // Prevent background scroll
  useEffect(() => {
    if (!post) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev || "unset";
    };
  }, [post]);

  // Close on ESC
  useEffect(() => {
    if (!post) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [post, onClose]);

  const handleShare = async () => {
    try {
      const url = typeof window !== "undefined" ? window.location.href : "";
      const payload = { title: post.title, text: post.excerpt, url };

      if (navigator.share) {
        await navigator.share(payload);
      } else {
        await navigator.clipboard.writeText(url);
        // Optional: show toast in your app; kept simple here
        alert("Link copied to clipboard.");
      }
    } catch (e) {
      // ignore
    }
  };

  if (!post) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 sm:px-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.25 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal */}
      <motion.div
        initial={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.97 }}
        animate={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
        transition={reduce ? { duration: 0 } : { type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="h-48 relative shrink-0 overflow-hidden bg-slate-950">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-purple-900/40" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: "radial-gradient(#6366f1 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white/70 hover:text-white hover:bg-black/60 transition-all border border-white/10 z-10"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-slate-300 text-xs font-medium bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
                <Calendar size={12} /> {post.date}
              </span>
              <span className="flex items-center gap-1.5 text-slate-300 text-xs font-medium bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
                <Clock size={12} /> {post.readTime}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">{post.title}</h2>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-900">
          <div className="prose prose-invert prose-lg max-w-none text-slate-300 leading-relaxed">
            <p className="text-lg font-medium text-slate-200 border-l-4 border-indigo-500 pl-4 mb-8">{post.excerpt}</p>

            {/* If content is stored as HTML (your current setup), render it */}
            <div dangerouslySetInnerHTML={{ __html: post.content || "" }} />

            <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-white font-bold">Nuvetic Engineering Team</p>
                <p className="text-sm text-slate-500">San Francisco, CA</p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="text-xs px-3 py-2 h-auto gap-2" onClick={handleShare}>
                  <Share2 size={14} /> Share
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/50 backdrop-blur-sm shrink-0 flex justify-between items-center">
          <div className="text-xs text-slate-500 hidden sm:block">Interested in this approach?</div>
          <div className="flex gap-3 w-full sm:w-auto">
            <Button variant="ghost" onClick={onClose} className="flex-1 sm:flex-none justify-center">
              Close
            </Button>
            <Button
              variant="primary"
              className="flex-1 sm:flex-none justify-center"
              onClick={() => onPrimaryCta?.()}
            >
              Book Strategy Call
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// -------------------- MAIN PAGE --------------------

const InsightsPage = () => {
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

  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Newest");
  const [selectedPost, setSelectedPost] = useState(null);

  // Load content from API
  const { data: content, loading, error } = useContent('insights');

  // Icon mapping: content uses string names in localStorage
  const iconMap = useMemo(
    () => ({
      Layers,
      Sparkles,
      Shield,
      Cpu,
      Globe,
      TrendingUp,
      BookOpen,
      FileText,
      Building2,
    }),
    []
  );

  const getIconComponent = (iconName) => {
    if (!iconName) return BookOpen;
    if (typeof iconName === "function") return iconName; // in case you ever store actual component
    return iconMap[iconName] || BookOpen;
  };

  // Extract content sections with safe fallbacks
  const hero = content?.hero || {
    badge: "Insights",
    title: "",
    subtitle: "",
    buttons: { primary: { show: true, text: "" }, secondary: { show: true, text: "" } },
  };

  const tracks = content?.tracks || [];
  const posts = content?.posts || [];
  const newsletter = content?.newsletter || { title: "", description: "", placeholder: "", buttonText: "", footer: "" };
  const cta = content?.cta || { badge: "", heading: "", buttonText: "" };
  const bottomCta = content?.bottomCta || { text: "", buttonText: "" };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [posts]);

  const sortOptions = ["Newest", "Oldest", "A-Z"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = posts.filter((p) => {
      const matchesCategory = category === "All" ? true : p.category === category;
      const matchesQuery =
        !q ||
        (p.title || "").toLowerCase().includes(q) ||
        (p.excerpt || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.badge || "").toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });

    if (sort === "A-Z") list = [...list].sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    if (sort === "Oldest") list = [...list].reverse();
    // Newest: keep as stored

    return list;
  }, [posts, category, query, sort]);

  const featured = useMemo(() => {
    if (!posts.length) return null;
    return posts.find((p) => p.featured) || posts[0];
  }, [posts]);

  const openPost = (post) => setSelectedPost(post);

  const PostRow = ({ post, index }) => {
    const Icon = getIconComponent(post.icon);

    return (
      <motion.div {...presets.reveal(index)} className="group relative">
        {!presets.reduce && (
          <div
            className="pointer-events-none absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"
            style={{
              background:
                "radial-gradient(700px circle at 15% 20%, rgba(99,102,241,.18), transparent 45%), radial-gradient(650px circle at 85% 80%, rgba(56,189,248,.12), transparent 50%)",
            }}
          />
        )}

        <motion.button
          type="button"
          onClick={() => openPost(post)}
          {...(!presets.reduce
            ? {
                whileHover: { y: -4, scale: 1.005 },
                whileTap: { scale: 0.99 },
                transition: { type: "spring", stiffness: 260, damping: 18 },
              }
            : {})}
          className="relative w-full text-left block rounded-2xl border border-white/10 bg-black/30 hover:bg-white/5 hover:border-indigo-500/40 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/40 overflow-hidden"
        >
          {!presets.reduce && (
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100"
              initial={{ x: "-40%" }}
              whileHover={{ x: "40%" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,.10) 30%, transparent 60%)",
              }}
            />
          )}

          <div className="relative p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <motion.div {...presets.floaty}>
                    <Icon size={20} className="text-indigo-400" />
                  </motion.div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-2">
                      <Tag size={14} className="text-slate-600" />
                      <span className="text-indigo-300 font-semibold uppercase tracking-wider">{post.category}</span>
                    </span>
                    <span className="text-white/10">•</span>
                    <span className="inline-flex items-center gap-2">
                      <Calendar size={14} className="text-slate-600" /> {post.date}
                    </span>
                    <span className="text-white/10">•</span>
                    <span className="inline-flex items-center gap-2">
                      <Clock size={14} className="text-slate-600" /> {post.readTime} read
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mt-2 group-hover:text-indigo-200 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 mt-2 line-clamp-2">{post.excerpt}</p>

                  <div className="mt-4 inline-flex items-center gap-2 text-slate-200 font-medium group-hover:gap-3 transition-all">
                    Read Article{" "}
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={!presets.reduce ? { x: 3 } : {}}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    >
                      <ArrowRight size={16} className="text-indigo-400" />
                    </motion.span>
                  </div>
                </div>
              </div>

              {post.badge ? (
                <span className="hidden md:inline-flex text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                  {post.badge}
                </span>
              ) : null}
            </div>
          </div>
        </motion.button>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="pt-32 pb-24 bg-slate-950 min-h-screen flex items-center justify-center">
        <div className="text-slate-400 text-lg">Loading insights...</div>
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

  return (
    <div className="pt-32 pb-24 bg-slate-950 min-h-screen">
      {/* Blog Detail Modal */}
      <AnimatePresence>
        {selectedPost ? (
          <BlogModal
            post={selectedPost}
            onClose={() => setSelectedPost(null)}
            onPrimaryCta={() => navigateTo?.(PAGES.CONTACT)}
          />
        ) : null}
      </AnimatePresence>

      <div className="container mx-auto px-6">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-8 md:p-10">
          <AmbientBlobs intensity={0.75} />
          <div className="relative">
            <motion.div {...presets.reveal(0)}>
              <SectionHeading badge={hero.badge} title={hero.title} subtitle={hero.subtitle} />
            </motion.div>

            <motion.div {...presets.reveal(1)} className="mt-8 flex flex-col sm:flex-row gap-4">
              {hero.buttons?.primary?.show ? (
                <Button variant="primary" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                  {hero.buttons.primary.text}{" "}
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={!presets.reduce ? { x: 2 } : {}}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  >
                    <ArrowRight size={18} />
                  </motion.span>
                </Button>
              ) : null}

              {hero.buttons?.secondary?.show ? (
                <Button variant="outline" className="text-lg px-8 py-4" onClick={() => navigateTo?.(PAGES.WORK)}>
                  {hero.buttons.secondary.text}
                </Button>
              ) : null}
            </motion.div>
          </div>
        </section>

        {/* READING TRACKS */}
        <section className="mt-12">
          <motion.div {...presets.reveal(0)} className="flex items-end justify-between gap-6">
            <div>
              <p className="text-indigo-300 text-sm font-medium">Unique</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">Reading Tracks</h2>
              <p className="text-slate-400 mt-2 max-w-2xl">
                Curated collections for founders, CTOs, and engineering teams. Pick a track and learn the patterns
                faster.
              </p>
            </div>
            <div className="hidden md:block text-slate-500 text-sm">Updated regularly • Built by engineers</div>
          </motion.div>

          <MotionSection presets={presets} className="mt-6 grid lg:grid-cols-3 gap-6">
            {tracks.map((t, i) => {
              const TrackIcon = getIconComponent(t.icon);
              return (
                <MotionCard key={t.id || t.title} presets={presets} index={i} className="h-full">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <motion.div {...presets.floaty}>
                      <TrackIcon size={22} className="text-indigo-400" />
                    </motion.div>
                  </div>
                  <h3 className="text-white font-bold text-xl mt-4">{t.title}</h3>
                  <p className="text-slate-400 mt-2">{t.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(t.items || []).map((x) => (
                      <span
                        key={x}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                      >
                        {x}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Button variant="outline" className="w-full justify-center" onClick={() => setQuery((t.items || [])[0] || "")}>
                      Explore Track{" "}
                      <motion.span
                        initial={{ x: 0 }}
                        whileHover={!presets.reduce ? { x: 2 } : {}}
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      >
                        <ArrowRight size={16} />
                      </motion.span>
                    </Button>
                  </div>
                </MotionCard>
              );
            })}
          </MotionSection>
        </section>

        {/* FEATURED + FILTERS + LIST */}
        <section className="mt-14">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Featured column */}
            <div className="lg:col-span-1">
              {featured ? (
                <motion.div
                  {...presets.reveal(0)}
                  className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent overflow-hidden relative"
                >
                  <AmbientBlobs intensity={0.35} />
                  {!presets.reduce && (
                    <motion.div
                      className="pointer-events-none absolute -inset-12 blur-3xl opacity-40"
                      style={{
                        background:
                          "radial-gradient(600px circle at 20% 20%, rgba(99,102,241,.16), transparent 55%), radial-gradient(650px circle at 85% 75%, rgba(56,189,248,.10), transparent 55%)",
                      }}
                      {...presets.pulse}
                    />
                  )}

                  <div className="relative p-6 md:p-7">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-600/15 border border-indigo-500/25 text-indigo-200 text-xs">
                      <Sparkles size={14} className="text-indigo-300" />
                      Featured Insight
                    </div>

                    <h3 className="text-2xl font-bold text-white mt-4">{featured.title}</h3>
                    <p className="text-slate-400 mt-3">{featured.excerpt}</p>

                    <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="text-indigo-300 font-semibold uppercase tracking-wider">{featured.category}</span>
                      <span className="text-white/10">•</span>
                      <span className="inline-flex items-center gap-2">
                        <Clock size={14} className="text-slate-600" /> {featured.readTime}
                      </span>
                      <span className="text-white/10">•</span>
                      <span className="inline-flex items-center gap-2">
                        <Calendar size={14} className="text-slate-600" /> {featured.date}
                      </span>
                    </div>

                    <div className="mt-6">
                      <Button className="w-full justify-center" onClick={() => openPost(featured)}>
                        Read Featured{" "}
                        <motion.span
                          initial={{ x: 0 }}
                          whileHover={!presets.reduce ? { x: 2 } : {}}
                          transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        >
                          <ArrowRight size={16} />
                        </motion.span>
                      </Button>
                    </div>

                    <p className="text-slate-500 text-xs mt-4">
                      Want tailored guidance? We can suggest the best approach for your product.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <Card hover={false} className="rounded-3xl">
                  <p className="text-slate-300 font-semibold">No posts yet</p>
                  <p className="text-slate-500 text-sm mt-2">Add posts from your admin panel to see featured content.</p>
                </Card>
              )}

              {/* Sidebar CTA */}
              <motion.div {...presets.reveal(1)} className="mt-6 rounded-3xl border border-white/10 bg-black/30 p-6">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <motion.div {...presets.floaty}>
                      <Building2 size={18} className="text-indigo-400" />
                    </motion.div>
                  </div>
                  <div>
                    <p className="text-white font-bold">{cta.badge}</p>
                    <p className="text-slate-400 text-sm mt-1">{cta.heading}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <Button variant="outline" className="w-full justify-center" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                    {cta.buttonText}{" "}
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={!presets.reduce ? { x: 2 } : {}}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    >
                      <ArrowRight size={16} />
                    </motion.span>
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* List column */}
            <div className="lg:col-span-2">
              {/* Filters */}
              <motion.div
                {...presets.reveal(0)}
                className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 md:p-7"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Filter size={18} className="text-indigo-400" />
                    <p className="font-semibold">Browse Insights</p>
                    <span className="text-slate-500 text-sm">({filtered.length} articles)</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-black/40 border border-white/10 w-full sm:w-72 focus-within:border-indigo-500/50 transition-colors">
                      <Search size={16} className="text-slate-500" />
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search: RAG, Postgres, OWASP..."
                        className="w-full bg-transparent outline-none text-slate-200 placeholder:text-slate-600 text-sm"
                      />
                    </div>

                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="px-3 py-2 rounded-2xl bg-black/40 border border-white/10 text-slate-200 text-sm outline-none w-full sm:w-44 focus:border-indigo-500/50 transition-colors"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c} className="bg-slate-950">
                          {c}
                        </option>
                      ))}
                    </select>

                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      className="px-3 py-2 rounded-2xl bg-black/40 border border-white/10 text-slate-200 text-sm outline-none w-full sm:w-36 focus:border-indigo-500/50 transition-colors"
                    >
                      {sortOptions.map((s) => (
                        <option key={s} value={s} className="bg-slate-950">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>

              {/* Posts list */}
              <MotionSection presets={presets} className="mt-6 space-y-5">
                {filtered.map((post, i) => (
                  <PostRow key={post.id || post.slug || i} post={post} index={i} />
                ))}
              </MotionSection>

              {/* Newsletter CTA */}
              <motion.div
                {...presets.reveal(0)}
                className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 relative overflow-hidden"
              >
                <AmbientBlobs intensity={0.35} />
                <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <motion.div {...presets.floaty}>
                        <FileText size={20} className="text-indigo-400" />
                      </motion.div>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-2xl">{newsletter.title}</h3>
                      <p className="text-slate-400 mt-2 max-w-2xl">{newsletter.description}</p>
                    </div>
                  </div>

                  <div className="w-full lg:w-auto">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        placeholder={newsletter.placeholder}
                        className="px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-slate-200 placeholder:text-slate-600 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/15 transition w-full sm:w-72"
                      />
                      <Button className="px-7 py-4 justify-center" onClick={() => {}}>
                        {newsletter.buttonText}{" "}
                        <motion.span
                          initial={{ x: 0 }}
                          whileHover={!presets.reduce ? { x: 2 } : {}}
                          transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        >
                          <ArrowRight size={16} />
                        </motion.span>
                      </Button>
                    </div>
                    <p className="text-slate-500 text-xs mt-2">{newsletter.footer}</p>
                  </div>
                </div>
              </motion.div>

              {/* Bottom CTA */}
              <motion.div {...presets.reveal(0)} className="mt-10 text-center">
                <p className="text-slate-500 text-sm mb-4">{bottomCta.text}</p>
                <Button variant="outline" onClick={() => navigateTo?.(PAGES.CONTACT)}>
                  {bottomCta.buttonText}{" "}
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={!presets.reduce ? { x: 2 } : {}}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default InsightsPage;
