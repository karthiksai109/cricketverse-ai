"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Mic, Brain, Sparkles, Swords, Users, ImageIcon, ChevronDown, Zap, Trophy, Globe } from "lucide-react";

const FEATURES = [
  { icon: <Mic size={24} />, title: "AI Match Narrator", desc: "Epic cinematic ball-by-ball storytelling", color: "#a29bfe", section: "narrator" as const },
  { icon: <Brain size={24} />, title: "Captain Strategy", desc: "\"What should captain do next?\" AI advisor", color: "#00cec9", section: "strategy" as const },
  { icon: <Sparkles size={24} />, title: "Vibe Fan Mode", desc: "Match experience tuned to your energy", color: "#fd79a8", section: "vibes" as const },
  { icon: <Users size={24} />, title: "Fantasy XI", desc: "AI-powered dream lineup generator", color: "#55efc4", section: "fantasy" as const },
  { icon: <Swords size={24} />, title: "Ramayan Battle", desc: "Epic mythological cricket commentary", color: "#fdcb6e", section: "ramayan" as const },
  { icon: <ImageIcon size={24} />, title: "Meme Generator", desc: "AI-generated shareable cricket content", color: "#ff6b6b", section: "memes" as const },
];

const STATS = [
  { icon: <Zap size={20} />, value: "6", label: "AI Modes" },
  { icon: <Trophy size={20} />, value: "50+", label: "Player Profiles" },
  { icon: <Globe size={20} />, value: "Live", label: "Match Data" },
];

export function Hero() {
  const { setSection } = useAppStore();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 stadium-gradient" />
      <div className="absolute inset-0 grid-pattern" />

      {/* Floating cricket ball */}
      <motion.div
        className="absolute top-20 right-10 md:right-32 w-16 h-16 rounded-full cricket-seam animate-spin-slow opacity-30"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 left-10 md:left-24 w-10 h-10 rounded-full cricket-seam animate-spin-slow opacity-20"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm text-muted">AI-Powered Cricket Experience</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-gradient-primary">Cricket</span>
          <span className="text-foreground">Verse</span>
          <br />
          <span className="text-gradient-fire">AI</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-4"
        >
          The smartest and most entertaining AI cricket experience ever built.
          Live strategy. Epic narration. Cinematic storytelling.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-muted/60 max-w-xl mx-auto mb-10"
        >
          Experience cricket like never before — from Ramayan-style epic battles
          to AI captain strategy advice, vibe-based fan modes, and viral meme generation.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            size="xl"
            onClick={() => setSection("narrator")}
            className="group"
          >
            <Mic size={20} />
            Start AI Narration
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </Button>
          <Button
            variant="glass"
            size="xl"
            onClick={() => setSection("ramayan")}
          >
            <Swords size={20} />
            Ramayan Battle Mode
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-8 sm:gap-16 mb-16"
        >
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2 text-primary">
                {stat.icon}
                <span className="text-2xl font-bold text-foreground">{stat.value}</span>
              </div>
              <span className="text-xs text-muted">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto"
        >
          {FEATURES.map((feature, i) => (
            <motion.button
              key={feature.section}
              onClick={() => setSection(feature.section)}
              className="glass rounded-2xl p-6 text-left cursor-pointer group card-hover"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}20`, color: feature.color }}
              >
                {feature.icon}
              </div>
              <h3 className="text-base font-semibold text-foreground mb-1">{feature.title}</h3>
              <p className="text-sm text-muted">{feature.desc}</p>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={24} className="text-muted/40" />
      </motion.div>
    </section>
  );
}
