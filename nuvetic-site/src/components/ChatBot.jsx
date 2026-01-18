// components/ChatBot.jsx (DESIGN ONLY upgrade)
// - Uses useContent('chatbot') for UI text + quick replies + playbooks
// - Still simulates responses (no real AI / no backend)
// - Keeps your styling, improves structure and editability

import React, { useEffect, useMemo, useRef, useState } from "react";
import { X, Send, MessageCircle, Sparkles } from "lucide-react";
import { useContent } from "../hooks/useApi";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Content from API
  const { data: cfg, loading, error } = useContent('chatbot');

  // Basic state
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Init welcome message once config loads
  useEffect(() => {
    if (!cfg) return;
    setMessages([{ id: 1, text: cfg.onboarding?.welcomeMessage || "Hi 👋", sender: "bot" }]);
  }, [cfg]);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const quickReplies = cfg?.onboarding?.quickReplies || [];
  const typingDelay = cfg?.behavior?.typingDelayMs ?? 900;

  const playbooks = useMemo(() => cfg?.playbooks || [], [cfg]);

  const matchPlaybook = (text) => {
    const t = (text || "").toLowerCase();
    for (const pb of playbooks) {
      const keys = pb.keywords || [];
      if (keys.some((k) => t.includes(String(k || "").toLowerCase()))) return pb;
    }
    return null;
  };

  const simulateBot = (userText) => {
    const pb = matchPlaybook(userText);
    const fallback = [
      "Thanks — can you share a bit more about your goal and timeline?",
      "Got it. Are you looking for a web app, mobile app, or AI/RAG solution?",
      "Understood. If you have links (Figma/docs/site), drop them here and we’ll review.",
      "Want the fastest next step? We can do a quick discovery call."
    ];

    const responses = pb?.responses?.length ? pb.responses : fallback;
    const random = responses[Math.floor(Math.random() * responses.length)];

    return {
      text: random,
      quickReplies: pb?.quickReplies || []
    };
  };

  const pushBot = (text, quick = []) => {
    setMessages((prev) => [...prev, { id: Date.now() + Math.random(), text, sender: "bot", quickReplies: quick }]);
  };

  const handleSend = (presetText) => {
    const text = (presetText ?? inputValue).trim();
    if (!text) return;

    setMessages((prev) => [...prev, { id: Date.now(), text, sender: "user" }]);
    setInputValue("");

    if (cfg?.behavior?.showTypingIndicator) setIsTyping(true);

    const { text: botText, quickReplies: botQuick } = simulateBot(text);

    window.setTimeout(() => {
      pushBot(botText, botQuick);
      setIsTyping(false);
    }, typingDelay);
  };

  if (!cfg) return null;

  const w = cfg.ui?.window?.width || 400;
  const h = cfg.ui?.window?.height || 520;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          className="mb-4 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn"
          style={{ width: w, height: h }}
        >
          {/* Header */}
          <div
            className={`p-4 bg-gradient-to-r ${cfg.ui?.theme?.headerGradient || "from-indigo-900/50 to-purple-900/50"} border-b border-white/10 flex justify-between items-center`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${cfg.ui?.theme?.accentGradient || "from-indigo-500 to-purple-600"} flex items-center justify-center text-white text-xs font-bold`}
              >
                {cfg.ui?.brand?.avatarLetter || "N"}
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">{cfg.ui?.brand?.name || "Assistant"}</h4>
                <div className="flex items-center gap-1">
                  {cfg.ui?.brand?.statusDot ? (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  ) : null}
                  <span className="text-slate-400 text-xs">{cfg.ui?.brand?.statusText || "Online"}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label={cfg.ui?.labels?.closeAria || "Close"}
            >
              <X size={18} />
            </button>
          </div>

          {/* Quick replies (top) */}
          {quickReplies.length ? (
            <div className="px-4 py-3 border-b border-white/10 bg-black/15 flex flex-wrap gap-2">
              {quickReplies.slice(0, 6).map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-200 hover:border-indigo-500/40 hover:bg-white/10 transition"
                >
                  {q}
                </button>
              ))}
            </div>
          ) : null}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-indigo-900 scrollbar-track-transparent">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-white/10 text-slate-200 rounded-bl-none border border-white/5"
                  }`}
                >
                  {msg.text}

                  {/* inline quick replies from bot */}
                  {msg.sender === "bot" && msg.quickReplies?.length ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.quickReplies.slice(0, 6).map((q) => (
                        <button
                          key={q}
                          onClick={() => handleSend(q)}
                          className="text-xs px-2.5 py-1 rounded-full bg-black/30 border border-white/10 text-slate-200 hover:border-indigo-500/40 hover:bg-white/10 transition"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 p-3 rounded-2xl rounded-bl-none border border-white/5 flex items-center gap-2">
                  <Sparkles size={14} className="text-indigo-300" />
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200" />
                  </div>
                  <span className="text-slate-500 text-xs">{cfg.ui?.labels?.typingLabel || "Typing..."}</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/10 bg-black/20">
            <div className="relative">
              <input
                type="text"
                placeholder={cfg.ui?.labels?.inputPlaceholder || "Type your message..."}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="w-full bg-slate-950 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button
                onClick={() => handleSend()}
                disabled={!inputValue.trim()}
                aria-label={cfg.ui?.labels?.sendAria || "Send"}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 rounded-full text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      {cfg.ui?.toggleButton?.show ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full shadow-lg shadow-indigo-500/30 flex items-center justify-center transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            isOpen
              ? "bg-slate-800 text-white"
              : `bg-gradient-to-r ${cfg.ui?.theme?.accentGradient || "from-indigo-600 to-purple-600"} text-white`
          }`}
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
        </button>
      ) : null}
    </div>
  );
};

export default ChatBot;
