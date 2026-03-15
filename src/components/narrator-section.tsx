"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { NARRATOR_MODES } from "@/lib/cricket-data";
import { generateNarration } from "@/lib/ai-service";
import { Scoreboard } from "./scoreboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Mic,
  Film,
  Brain,
  Swords,
  Flame,
  PenTool,
  MessageCircle,
  Loader2,
  Volume2,
  Copy,
  Check,
  RefreshCw,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  film: <Film size={20} />,
  brain: <Brain size={20} />,
  swords: <Swords size={20} />,
  flame: <Flame size={20} />,
  "pen-tool": <PenTool size={20} />,
  "message-circle": <MessageCircle size={20} />,
};

export function NarratorSection() {
  const {
    match,
    selectedNarratorMode,
    setNarratorMode,
    narration,
    setNarration,
    isNarrating,
    setIsNarrating,
  } = useAppStore();

  const [copied, setCopied] = useState(false);
  const [customInput, setCustomInput] = useState("");

  const handleGenerate = async () => {
    setIsNarrating(true);
    setNarration("");
    try {
      const result = await generateNarration(
        match,
        selectedNarratorMode,
        customInput || undefined
      );
      setNarration(result);
    } catch {
      setNarration("Failed to generate narration. Please try again.");
    }
    setIsNarrating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(narration);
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
          <div className="w-10 h-10 rounded-xl bg-primary-light/20 flex items-center justify-center">
            <Mic size={20} className="text-primary-light" />
          </div>
          <h2 className="text-3xl font-bold">AI Match Narrator</h2>
        </div>
        <p className="text-muted ml-13">
          Choose your narration style and let AI transform every ball into a story.
        </p>
      </motion.div>

      <Scoreboard />

      {/* Narrator Mode Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8"
      >
        {NARRATOR_MODES.map((mode) => (
          <motion.button
            key={mode.id}
            onClick={() => setNarratorMode(mode)}
            className={cn(
              "flex flex-col items-center gap-2 p-4 rounded-2xl cursor-pointer transition-all duration-300",
              selectedNarratorMode.id === mode.id
                ? "glass-strong scale-105"
                : "glass hover:bg-white/[0.04]"
            )}
            style={{
              boxShadow:
                selectedNarratorMode.id === mode.id
                  ? `0 0 25px ${mode.color}30, inset 0 0 25px ${mode.color}10`
                  : "none",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${mode.color}20`, color: mode.color }}
            >
              {ICON_MAP[mode.icon] || <Mic size={20} />}
            </div>
            <span className="text-xs font-semibold text-center">{mode.name}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Selected Mode Description */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNarratorMode.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="glass rounded-2xl p-4 mb-6 flex items-center gap-4"
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: `${selectedNarratorMode.color}20`,
              color: selectedNarratorMode.color,
            }}
          >
            {ICON_MAP[selectedNarratorMode.icon] || <Mic size={24} />}
          </div>
          <div>
            <h3 className="font-semibold" style={{ color: selectedNarratorMode.color }}>
              {selectedNarratorMode.name}
            </h3>
            <p className="text-sm text-muted">{selectedNarratorMode.description}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Custom Input */}
      <div className="mb-6">
        <div className="glass rounded-2xl p-4">
          <textarea
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Optional: Add custom context or specific moment to narrate... (e.g., 'Kohli just hit a massive six over long-on in the 18th over')"
            className="w-full bg-transparent text-foreground placeholder:text-muted/50 resize-none outline-none text-sm min-h-[80px]"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-muted">
              Mode: {selectedNarratorMode.name}
            </span>
            <Button onClick={handleGenerate} disabled={isNarrating}>
              {isNarrating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Mic size={16} />
                  Generate Narration
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Generated Narration */}
      <AnimatePresence>
        {(narration || isNarrating) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card
              className="overflow-hidden"
              style={{
                boxShadow: `0 0 40px ${selectedNarratorMode.color}10`,
                borderColor: `${selectedNarratorMode.color}20`,
              }}
            >
              <div
                className="h-1 w-full"
                style={{
                  background: `linear-gradient(90deg, ${selectedNarratorMode.color}, ${selectedNarratorMode.color}60)`,
                }}
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Volume2 size={16} style={{ color: selectedNarratorMode.color }} />
                    <span className="text-sm font-medium" style={{ color: selectedNarratorMode.color }}>
                      {selectedNarratorMode.name} Narration
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopy}
                      disabled={!narration}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied" : "Copy"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleGenerate}
                      disabled={isNarrating}
                    >
                      <RefreshCw size={14} />
                      Regenerate
                    </Button>
                  </div>
                </div>

                {isNarrating ? (
                  <div className="space-y-3">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="h-4 rounded-full animate-shimmer"
                        style={{ width: `${85 - i * 15}%` }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    {narration.split("\n").map((line, i) => {
                      if (line.startsWith("## ")) {
                        return (
                          <h3
                            key={i}
                            className="text-lg font-bold mt-4 mb-2"
                            style={{ color: selectedNarratorMode.color }}
                          >
                            {line.replace("## ", "")}
                          </h3>
                        );
                      }
                      if (line.startsWith("**") && line.endsWith("**")) {
                        return (
                          <p key={i} className="font-semibold text-foreground my-1">
                            {line.replace(/\*\*/g, "")}
                          </p>
                        );
                      }
                      if (line.startsWith("*") && line.endsWith("*")) {
                        return (
                          <p key={i} className="italic text-muted my-1">
                            {line.replace(/\*/g, "")}
                          </p>
                        );
                      }
                      if (line.trim() === "") return <br key={i} />;
                      return (
                        <p key={i} className="text-foreground/90 leading-relaxed my-1">
                          {line}
                        </p>
                      );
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
