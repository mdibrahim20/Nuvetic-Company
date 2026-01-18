import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Activity,
  Server,
  Zap
} from "lucide-react";
import { useContent } from "../../hooks/useApi";

// --- Constants ---
const PAGES = {
  HOME: "home",
  SERVICES: "services",
  WORK: "work",
  PROCESS: "process",
  INSIGHTS: "insights",
  CONTACT: "contact",
};

// --- Helper Components ---

// Scramble Text Effect Component
const ScrambleText = ({ text, className }) => {
  const [displayedText, setDisplayedText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

  useEffect(() => {
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayedText(
        text
          .split("")
          .map((letter, index) => {
            if (index < iterations) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iterations >= text.length) {
        clearInterval(interval);
      }
      iterations += 1 / 3; 
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return <span className={`font-mono ${className}`}>{displayedText}</span>;
};

// --- Feature Components ---

const Hero = ({ navigateTo }) => {
  // Load dynamic content from API
  const { data: homepageContent, loading, error } = useContent('homepage');
  const heroContent = homepageContent?.hero;

  // --- Dashboard Logic ---
  const [status, setStatus] = useState("operational"); // operational, diagnosing, fixing
  const [latency, setLatency] = useState(24);
  const [activeTasks, setActiveTasks] = useState([]);

  // --- 3D Tilt Logic ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
  
  // Spotlight effect logic
  const heroRef = useRef(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    
    // Spotlight (global to hero)
    setSpotlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    // 3D Card Tilt (relative to card center) - Only affects if mouse is close
    // We'll calculate this generically, but apply it to the card motion values
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mouseX = e.clientX / width - 0.5;
    const mouseY = e.clientY / height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  // Handles the "Diagnostic Run" animation sequence
  const runDiagnostics = () => {
    if (status !== "operational") return;

    setStatus("diagnosing");
    let count = 24;
    const spikeInterval = setInterval(() => {
      count += Math.floor(Math.random() * 15);
      if (count >= 132) {
        clearInterval(spikeInterval);
        setLatency(132);
        triggerFix();
      } else {
        setLatency(count);
      }
    }, 50);
  };

  const triggerFix = () => {
    setTimeout(() => {
      setStatus("fixing");
      setActiveTasks([
        { id: 1, text: "Compacting Database...", done: false },
        { id: 2, text: "Purging CDN Cache...", done: false },
        { id: 3, text: "Optimizing Queries...", done: false },
      ]);

      setTimeout(() => {
        setActiveTasks(prev => prev.map(t => t.id === 1 ? { ...t, done: true } : t));
      }, 800);
      setTimeout(() => {
        setActiveTasks(prev => prev.map(t => t.id === 2 ? { ...t, done: true } : t));
      }, 1600);
      setTimeout(() => {
        setActiveTasks(prev => prev.map(t => t.id === 3 ? { ...t, done: true } : t));
        finishOptimization();
      }, 2400);
    }, 1000);
  };

  const finishOptimization = () => {
    setTimeout(() => {
      let count = 132;
      const dropInterval = setInterval(() => {
        count -= Math.floor(Math.random() * 10) + 5;
        if (count <= 24) {
          clearInterval(dropInterval);
          setLatency(24);
          setStatus("operational");
          setActiveTasks([]);
        } else {
          setLatency(count);
        }
      }, 30);
    }, 800);
  };

  const getStatusColor = () => {
    if (status === "diagnosing") return "text-red-400";
    if (status === "fixing") return "text-amber-400";
    return "text-emerald-400";
  };

  const getLatencyColor = () => {
    if (latency > 100) return "text-red-500";
    if (latency > 50) return "text-amber-500";
    return "text-white";
  };

  if (loading) {
    return <div className="min-h-[90vh] flex items-center justify-center bg-slate-950">
      <div className="text-slate-400">Loading...</div>
    </div>;
  }

  if (error) {
    return <div className="min-h-[90vh] flex items-center justify-center bg-slate-950">
      <div className="text-red-400">Error loading hero content: {error}</div>
    </div>;
  }

  if (!heroContent) {
    return <div className="min-h-[90vh] flex items-center justify-center bg-slate-950">
      <div className="text-slate-400">Loading...</div>
    </div>;
  }

  return (
    <section 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-950"
    >
      {/* Interactive Spotlight */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(99, 102, 241, 0.15), transparent 40%)`
        }}
      />

       {/* Animated Background Blobs */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[60%] bg-indigo-600/20 rounded-full blur-[120px]"
      />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {heroContent.badge.show && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm font-medium mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            {heroContent.badge.text}
          </motion.div>
          )}

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            {heroContent.heading.line1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              {heroContent.heading.line2}
            </span>
          </h1>

          <p className="text-xl text-slate-400 mb-8 max-w-lg leading-relaxed">
            {heroContent.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            {heroContent.buttons.primary.show && (
              <button 
                onClick={() => navigateTo && navigateTo(PAGES.CONTACT)} 
                className="inline-flex items-center gap-2 font-medium rounded-xl transition-all duration-200 active:scale-95 bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20 px-6 py-3"
              >
                {heroContent.buttons.primary.text} <ArrowRight size={20} />
              </button>
            )}
            {heroContent.buttons.secondary.show && (
              <button 
                onClick={() => navigateTo && navigateTo(PAGES.WORK)} 
                className="inline-flex items-center gap-2 font-medium rounded-xl transition-all duration-200 active:scale-95 bg-transparent border border-white/10 hover:bg-white/5 text-white px-6 py-3"
              >
                {heroContent.buttons.secondary.text}
              </button>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-12 flex items-center gap-8 opacity-60 hover:opacity-100 transition-all duration-500"
          >
            <div className="text-slate-500 text-sm font-semibold tracking-widest uppercase">Trusted Stack</div>
            <div className="flex gap-4 text-slate-400 font-mono text-xs">
              {heroContent.trustedStack.map((tech, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span>•</span>}
                  <ScrambleText text={tech} />
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* 3D TILT DASHBOARD CARD */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative hidden lg:block perspective-1000"
          style={{ perspective: 1000 }}
        >
          {/* Abstract Glow behind card */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-2xl blur-3xl transform rotate-3 scale-90 pointer-events-none"></div>

          <motion.div 
            style={{ 
              rotateX, 
              rotateY,
              transformStyle: "preserve-3d" 
            }}
            className="relative bg-slate-900/90 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-md cursor-pointer group"
            onClick={runDiagnostics}
          >
            {/* Holographic Glare Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Scan Line Effect */}
            <AnimatePresence>
              {(status === "diagnosing" || status === "fixing") && (
                <motion.div
                  initial={{ top: "-10%" }}
                  animate={{ top: "110%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent z-20 shadow-[0_0_15px_rgba(99,102,241,0.8)]"
                />
              )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
              <div className="flex gap-2">
                <div className={`w-3 h-3 rounded-full transition-colors duration-500 ${status === 'operational' ? 'bg-slate-700' : 'bg-red-500'}`}></div>
                <div className={`w-3 h-3 rounded-full transition-colors duration-500 ${status === 'operational' ? 'bg-slate-700' : 'bg-amber-500'}`}></div>
                <div className={`w-3 h-3 rounded-full transition-colors duration-500 ${status === 'operational' ? 'bg-emerald-500' : 'bg-slate-700'}`}></div>
              </div>
              <div className="text-xs text-slate-500 font-mono flex items-center gap-2">
                {status !== 'operational' && <Activity size={12} className="animate-pulse text-indigo-400"/>}
                deployment_status.json
              </div>
            </div>

            <div className="space-y-4 font-mono text-sm relative z-10" style={{ transform: "translateZ(20px)" }}>
              {/* System Status Row */}
              <div className="flex justify-between text-slate-300">
                <span>System Status</span>
                <motion.span 
                  key={status} 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`flex items-center gap-2 font-bold ${getStatusColor()}`}
                >
                   {status === "operational" && (
                     <><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/> Operational</>
                   )}
                   {status === "diagnosing" && "Detecting Bottlenecks..."}
                   {status === "fixing" && "Optimizing..."}
                </motion.span>
              </div>

              {/* AR Information Overlay */}
              <AnimatePresence>
                {status === "fixing" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-indigo-500/10 rounded-lg border border-indigo-500/20"
                  >
                    <div className="p-3 space-y-2">
                      {activeTasks.map((task) => (
                        <div key={task.id} className="flex items-center justify-between text-xs">
                          <span className="text-indigo-200">{task.text}</span>
                          {task.done ? (
                            <CheckCircle2 size={14} className="text-emerald-400" />
                          ) : (
                            <motion.div 
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            >
                              <Activity size={14} className="text-indigo-400" />
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animated Bar Chart */}
              <div className="h-32 bg-slate-950/50 rounded-lg border border-white/5 relative overflow-hidden flex items-end justify-between px-4 pb-2 pt-8 gap-2">
                 <div className="absolute top-0 left-0 w-full h-full border-b border-white/5 pointer-events-none" style={{ top: '25%' }}></div>
                 <div className="absolute top-0 left-0 w-full h-full border-b border-white/5 pointer-events-none" style={{ top: '50%' }}></div>
                 <div className="absolute top-0 left-0 w-full h-full border-b border-white/5 pointer-events-none" style={{ top: '75%' }}></div>

                {[40, 65, 45, 80, 55, 90, 70, 85].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      height: status === "diagnosing" ? ["10%", "90%", "30%"] : `${h}%`,
                      backgroundColor: status === "diagnosing" ? "rgba(248, 113, 113, 0.5)" : "rgba(99, 102, 241, 0.3)"
                    }}
                    transition={{ 
                      duration: status === "diagnosing" ? 0.2 : 1, 
                      repeat: status === "diagnosing" ? Infinity : 0,
                      repeatType: "reverse",
                      delay: status === "diagnosing" ? i * 0.05 : 0 
                    }}
                    className={`flex-1 rounded-t-sm transition-colors border-t ${status === 'diagnosing' ? 'border-red-400/50' : 'border-indigo-400/30'}`}
                  ></motion.div>
                ))}
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded bg-white/5 border border-white/5 group-hover:border-white/10 transition-colors">
                  <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                    <Server size={12}/> Uptime
                  </div>
                  <div className="text-lg font-bold text-white">99.99%</div>
                </div>
                
                <div className={`p-3 rounded border transition-all duration-300 ${status === 'diagnosing' ? 'bg-red-500/10 border-red-500/30' : 'bg-white/5 border-white/5 group-hover:border-white/10'}`}>
                  <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                    <Zap size={12}/> API Latency
                  </div>
                  <div className={`text-lg font-bold flex items-center gap-2 ${getLatencyColor()}`}>
                     {latency}ms 
                     {status === 'operational' && <span className="text-xs font-normal text-emerald-400">↓ Optimized</span>}
                     {status === 'diagnosing' && <span className="text-xs font-normal text-red-400">⚠ High</span>}
                  </div>
                </div>
              </div>
              
              {status === "operational" && (
                <motion.p 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 0.5 }} 
                  className="text-center text-[10px] text-slate-500 mt-2 uppercase tracking-widest"
                >
                  Click system to run diagnostics
                </motion.p>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
