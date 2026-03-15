"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { VIBE_MODES } from "@/lib/cricket-data";
import { generateVibeCommentary } from "@/lib/ai-service";
import { Scoreboard } from "./scoreboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  Zap,
  Coffee,
  Heart,
  Laugh,
  Target,
  Loader2,
  Copy,
  Check,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  zap: <Zap size={24} />,
  coffee: <Coffee size={24} />,
  heart: <Heart size={24} />,
  laugh: <Laugh size={24} />,
  target: <Target size={24} />,
  sparkles: <Sparkles size={24} />,
};

export function VibesSection() {
  const { match, selectedVibeMode, setVibeMode } = useAppStore();
  const [commentary, setCommentary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setCommentary("");
    try {
      const result = await generateVibeCommentary(match, selectedVibeMode.commentaryStyle);
      setCommentary(result);
    } catch {
      setCommentary("Failed to generate vibe commentary. Try again!");
    }
    setIsLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(commentary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen pt-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
            <Sparkles size={20} className="text-accent" />
          </div>
          <h2 className="text-3xl font-bold">Vibe Fan Mode</h2>
        </div>
        <p className="text-muted ml-13">
          Choose your energy. The match adapts to your vibe.
        </p>
      </motion.div>

      <Scoreboard />

      {/* Vibe Mode Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
      >
        {VIBE_MODES.map((mode, i) => (
          <motion.button
            key={mode.id}
            onClick={() => setVibeMode(mode)}
            className={cn(
              "relative overflow-hidden rounded-2xl p-6 text-left cursor-pointer transition-all duration-500 group",
              selectedVibeMode.id === mode.id ? "glass-strong ring-1" : "glass"
            )}
            style={{
              outline: selectedVibeMode.id === mode.id ? `1px solid ${mode.color}60` : "none",
              boxShadow: selectedVibeMode.id === mode.id ? `0 0 30px ${mode.color}20` : "none",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Background gradient */}
            <div
              className={cn(
                "absolute inset-0 opacity-0 transition-opacity duration-500",
                selectedVibeMode.id === mode.id ? "opacity-100" : "group-hover:opacity-50"
              )}
              style={{
                background: `radial-gradient(circle at 30% 30%, ${mode.color}15, transparent 70%)`,
              }}
            />

            <div className="relative z-10">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${mode.color}20`, color: mode.color }}
              >
                {ICON_MAP[mode.icon] || <Sparkles size={24} />}
              </div>
              <h3 className="text-lg font-bold mb-1" style={{ color: mode.color }}>
                {mode.name}
              </h3>
              <p className="text-sm text-muted">{mode.description}</p>

              {selectedVibeMode.id === mode.id && (
                <motion.div
                  layoutId="vibe-indicator"
                  className="mt-3 flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: mode.color }} />
                  <span className="text-xs font-medium" style={{ color: mode.color }}>Active</span>
                </motion.div>
              )}
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Generate Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex justify-center mb-8"
      >
        <Button
          size="lg"
          onClick={handleGenerate}
          disabled={isLoading}
          style={{ backgroundColor: `${selectedVibeMode.color}30`, borderColor: `${selectedVibeMode.color}50`, color: selectedVibeMode.color }}
          className="border"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Generating {selectedVibeMode.name} Commentary...
            </>
          ) : (
            <>
              {ICON_MAP[selectedVibeMode.icon]}
              Experience as {selectedVibeMode.name}
            </>
          )}
        </Button>
      </motion.div>

      {/* Commentary Output */}
      <AnimatePresence>
        {(commentary || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card
              className="overflow-hidden"
              style={{ boxShadow: `0 0 40px ${selectedVibeMode.color}10` }}
            >
              <div
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${selectedVibeMode.color}, ${selectedVibeMode.color}40, ${selectedVibeMode.color})`,
                }}
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span style={{ color: selectedVibeMode.color }}>
                      {ICON_MAP[selectedVibeMode.icon]}
                    </span>
                    <span className="text-sm font-medium" style={{ color: selectedVibeMode.color }}>
                      {selectedVibeMode.name} Commentary
                    </span>
                  </div>
                  {commentary && (
                    <Button variant="ghost" size="sm" onClick={handleCopy}>
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied" : "Copy"}
                    </Button>
                  )}
                </div>

                {isLoading ? (
                  <div className="space-y-3">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="h-4 rounded-full animate-shimmer" style={{ width: `${85 - i * 12}%` }} />
                    ))}
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    {commentary.split("\n").map((line, i) => {
                      if (line.trim() === "") return <br key={i} />;
                      if (line.startsWith("## ")) {
                        return <h3 key={i} className="text-lg font-bold mt-3 mb-2" style={{ color: selectedVibeMode.color }}>{line.replace("## ", "")}</h3>;
                      }
                      return <p key={i} className="text-foreground/90 leading-relaxed my-1">{line}</p>;
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
