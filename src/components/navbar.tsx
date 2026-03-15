"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { AppSection } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  Mic,
  Brain,
  Sparkles,
  Users,
  Swords,
  ImageIcon,
  Home,
  Menu,
  X,
  Zap,
} from "lucide-react";

const NAV_ITEMS: { id: AppSection; label: string; icon: React.ReactNode; color: string }[] = [
  { id: "home", label: "Home", icon: <Home size={18} />, color: "#6c5ce7" },
  { id: "narrator", label: "AI Narrator", icon: <Mic size={18} />, color: "#a29bfe" },
  { id: "strategy", label: "Strategy", icon: <Brain size={18} />, color: "#00cec9" },
  { id: "vibes", label: "Vibes", icon: <Sparkles size={18} />, color: "#fd79a8" },
  { id: "fantasy", label: "Fantasy XI", icon: <Users size={18} />, color: "#55efc4" },
  { id: "ramayan", label: "Ramayan", icon: <Swords size={18} />, color: "#fdcb6e" },
  { id: "memes", label: "Memes", icon: <ImageIcon size={18} />, color: "#ff6b6b" },
];

export function Navbar() {
  const { currentSection, setSection, isMobileMenuOpen, setIsMobileMenuOpen } = useAppStore();

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-0 left-0 right-0 z-50 glass-strong"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              onClick={() => setSection("home")}
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Zap size={18} className="text-primary" />
              </div>
              <span className="text-lg font-bold text-gradient-primary">CricketVerse</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent font-medium">AI</span>
            </motion.button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => setSection(item.id)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer",
                    currentSection === item.id
                      ? "bg-white/10 text-white"
                      : "text-muted hover:text-white hover:bg-white/5"
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    boxShadow: currentSection === item.id ? `0 0 15px ${item.color}30` : "none",
                  }}
                >
                  <span style={{ color: currentSection === item.id ? item.color : undefined }}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-white/5 cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 glass-strong p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    setSection(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer",
                    currentSection === item.id
                      ? "bg-white/10 text-white"
                      : "text-muted hover:text-white hover:bg-white/5"
                  )}
                  whileTap={{ scale: 0.98 }}
                >
                  <span style={{ color: item.color }}>{item.icon}</span>
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
