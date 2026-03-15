"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { generateStrategy } from "@/lib/ai-service";
import { Scoreboard } from "./scoreboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  Loader2,
  Copy,
  Check,
  RefreshCw,
  Target,
  Shield,
  TrendingUp,
  Lightbulb,
  Crosshair,
  BarChart3,
} from "lucide-react";

const QUICK_SCENARIOS = [
  { label: "Death Over Strategy", icon: <Target size={16} />, prompt: "Focus on the last 4 overs — death bowling and batting strategy" },
  { label: "Wicket Just Fell", icon: <Shield size={16} />, prompt: "A wicket just fell — how to capitalize/recover" },
  { label: "Run Chase", icon: <TrendingUp size={16} />, prompt: "Chasing a target — when to accelerate and when to consolidate" },
  { label: "Powerplay Plan", icon: <Crosshair size={16} />, prompt: "Powerplay strategy — field restrictions, bowling options" },
  { label: "Spin vs Pace", icon: <BarChart3 size={16} />, prompt: "When to bring spin vs pace based on conditions and batsman tendencies" },
  { label: "Bold Move", icon: <Lightbulb size={16} />, prompt: "Suggest one unconventional, game-changing tactical move" },
];

export function StrategySection() {
  const {
    match,
    strategyAdvice,
    setStrategyAdvice,
    isAnalyzing,
    setIsAnalyzing,
  } = useAppStore();

  const [copied, setCopied] = useState(false);
  const [customScenario, setCustomScenario] = useState("");

  const handleAnalyze = async (additionalContext?: string) => {
    setIsAnalyzing(true);
    setStrategyAdvice("");
    try {
      const result = await generateStrategy(match);
      setStrategyAdvice(result);
    } catch {
      setStrategyAdvice("Failed to generate strategy. Please try again.");
    }
    setIsAnalyzing(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(strategyAdvice);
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
          <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
            <Brain size={20} className="text-secondary" />
          </div>
          <h2 className="text-3xl font-bold">Captain Strategy Agent</h2>
        </div>
        <p className="text-muted ml-13">
          &quot;What should captain do next?&quot; — AI-powered tactical advice like a chess grandmaster.
        </p>
      </motion.div>

      <Scoreboard />

      {/* Quick Scenarios */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h3 className="text-sm font-semibold text-muted mb-3 uppercase tracking-wider">Quick Scenarios</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_SCENARIOS.map((scenario, i) => (
            <motion.button
              key={i}
              onClick={() => handleAnalyze(scenario.prompt)}
              className="glass rounded-xl p-3 text-left cursor-pointer hover:bg-white/[0.04] transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isAnalyzing}
            >
              <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center mb-2 group-hover:bg-secondary/30 transition-colors">
                <span className="text-secondary">{scenario.icon}</span>
              </div>
              <span className="text-xs font-medium">{scenario.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Custom Scenario Input */}
      <div className="mb-6">
        <div className="glass rounded-2xl p-4">
          <textarea
            value={customScenario}
            onChange={(e) => setCustomScenario(e.target.value)}
            placeholder="Describe the situation you want strategy for... (e.g., 'Need 36 runs in 12 balls with 2 wickets in hand')"
            className="w-full bg-transparent text-foreground placeholder:text-muted/50 resize-none outline-none text-sm min-h-[80px]"
          />
          <div className="flex items-center justify-end mt-3">
            <Button onClick={() => handleAnalyze(customScenario)} disabled={isAnalyzing}>
              {isAnalyzing ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain size={16} />
                  Get Strategy
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Strategy Output */}
      <AnimatePresence>
        {(strategyAdvice || isAnalyzing) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="overflow-hidden glow-secondary">
              <div className="h-1 w-full bg-gradient-to-r from-secondary to-secondary/60" />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Brain size={16} className="text-secondary" />
                    <span className="text-sm font-medium text-secondary">Captain&apos;s Strategy Analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={handleCopy} disabled={!strategyAdvice}>
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied" : "Copy"}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleAnalyze()} disabled={isAnalyzing}>
                      <RefreshCw size={14} />
                    </Button>
                  </div>
                </div>

                {isAnalyzing ? (
                  <div className="space-y-3">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-4 rounded-full animate-shimmer" style={{ width: `${90 - i * 10}%` }} />
                    ))}
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    {strategyAdvice.split("\n").map((line, i) => {
                      if (line.startsWith("## ")) {
                        return <h3 key={i} className="text-lg font-bold text-secondary mt-4 mb-2">{line.replace("## ", "")}</h3>;
                      }
                      if (line.startsWith("**") && line.includes("**")) {
                        const parts = line.split("**");
                        return (
                          <p key={i} className="my-1">
                            {parts.map((part, j) =>
                              j % 2 === 1 ? <strong key={j} className="text-foreground">{part}</strong> : <span key={j} className="text-foreground/80">{part}</span>
                            )}
                          </p>
                        );
                      }
                      if (line.startsWith("- ")) {
                        return <p key={i} className="text-foreground/80 pl-4 my-0.5">• {line.slice(2)}</p>;
                      }
                      if (line.trim() === "") return <br key={i} />;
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
