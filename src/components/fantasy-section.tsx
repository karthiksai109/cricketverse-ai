"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { PLAYERS } from "@/lib/cricket-data";
import { generateFantasyAdvice } from "@/lib/ai-service";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Users,
  Loader2,
  Copy,
  Check,
  Star,
  Shield,
  Crosshair,
  Zap,
  TrendingUp,
  Crown,
} from "lucide-react";

export function FantasySection() {
  const {
    match,
    fantasyAnalysis,
    setFantasyAnalysis,
    isFantasyLoading,
    setIsFantasyLoading,
  } = useAppStore();

  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const togglePlayer = (name: string) => {
    setSelectedPlayers((prev) =>
      prev.includes(name)
        ? prev.filter((p) => p !== name)
        : prev.length < 11
        ? [...prev, name]
        : prev
    );
  };

  const handleGenerate = async () => {
    setIsFantasyLoading(true);
    setFantasyAnalysis("");
    try {
      const players = selectedPlayers.length > 0 ? selectedPlayers : PLAYERS.map((p) => p.name);
      const matchContext = `${match.team1.name} vs ${match.team2.name}, ${match.format} at ${match.venue}. ${match.team1.score}/${match.team1.wickets} in ${match.team1.overs} overs.`;
      const result = await generateFantasyAdvice(players, matchContext);
      setFantasyAnalysis(result);
    } catch {
      setFantasyAnalysis("Failed to generate fantasy advice. Try again!");
    }
    setIsFantasyLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(fantasyAnalysis);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "batsman": return <Crosshair size={14} />;
      case "bowler": return <Zap size={14} />;
      case "all-rounder": return <Star size={14} />;
      case "wicket-keeper": return <Shield size={14} />;
      default: return <Users size={14} />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "batsman": return "#6c5ce7";
      case "bowler": return "#ff6b6b";
      case "all-rounder": return "#00cec9";
      case "wicket-keeper": return "#fdcb6e";
      default: return "#a29bfe";
    }
  };

  return (
    <section className="min-h-screen pt-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
            <Users size={20} className="text-success" />
          </div>
          <h2 className="text-3xl font-bold">AI Fantasy XI Generator</h2>
        </div>
        <p className="text-muted ml-13">
          Select players and let AI build your dream fantasy lineup with data-driven analysis.
        </p>
      </motion.div>

      {/* Player Selection Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">
            Select Players ({selectedPlayers.length}/11)
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedPlayers([])}
            className="text-xs"
          >
            Clear All
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {PLAYERS.map((player, i) => {
            const isSelected = selectedPlayers.includes(player.name);
            const roleColor = getRoleColor(player.role);

            return (
              <motion.button
                key={player.id}
                onClick={() => togglePlayer(player.name)}
                className={cn(
                  "relative rounded-2xl p-4 text-left cursor-pointer transition-all duration-300",
                  isSelected ? "glass-strong" : "glass hover:bg-white/[0.04]"
                )}
                style={{
                  boxShadow: isSelected ? `0 0 20px ${roleColor}20, inset 0 0 20px ${roleColor}08` : "none",
                  borderColor: isSelected ? `${roleColor}40` : undefined,
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${roleColor}30` }}
                  >
                    <Check size={12} style={{ color: roleColor }} />
                  </motion.div>
                )}

                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${roleColor}20`, color: roleColor }}
                  >
                    {getRoleIcon(player.role)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-tight">{player.name}</p>
                    <p className="text-xs text-muted">{player.country}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <TrendingUp size={10} />
                    {player.stats.average}
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap size={10} />
                    SR {player.stats.strikeRate}
                  </span>
                  {player.isCaptain && (
                    <span className="flex items-center gap-1 text-accent-gold">
                      <Crown size={10} />
                      C
                    </span>
                  )}
                </div>

                <div className="mt-2">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full capitalize"
                    style={{ backgroundColor: `${roleColor}15`, color: roleColor }}
                  >
                    {player.role}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Generate Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center mb-8"
      >
        <Button size="lg" onClick={handleGenerate} disabled={isFantasyLoading} className="bg-success/30 border border-success/50 text-success hover:bg-success/40">
          {isFantasyLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Building Dream XI...
            </>
          ) : (
            <>
              <Users size={18} />
              Generate AI Fantasy XI
            </>
          )}
        </Button>
      </motion.div>

      {/* Fantasy Analysis Output */}
      <AnimatePresence>
        {(fantasyAnalysis || isFantasyLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="overflow-hidden glow-secondary">
              <div className="h-1 w-full bg-gradient-to-r from-success to-success/60" />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Crown size={16} className="text-accent-gold" />
                    <span className="text-sm font-medium text-success">AI Fantasy Analysis</span>
                  </div>
                  {fantasyAnalysis && (
                    <Button variant="ghost" size="sm" onClick={handleCopy}>
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied" : "Copy"}
                    </Button>
                  )}
                </div>

                {isFantasyLoading ? (
                  <div className="space-y-3">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="h-4 rounded-full animate-shimmer" style={{ width: `${90 - i * 8}%` }} />
                    ))}
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    {fantasyAnalysis.split("\n").map((line, i) => {
                      if (line.startsWith("## ")) {
                        return <h3 key={i} className="text-lg font-bold text-success mt-4 mb-2">{line.replace("## ", "")}</h3>;
                      }
                      if (line.startsWith("### ")) {
                        return <h4 key={i} className="text-base font-semibold text-accent-gold mt-3 mb-1">{line.replace("### ", "")}</h4>;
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
                      if (line.startsWith("- ")) return <p key={i} className="text-foreground/80 pl-4 my-0.5">• {line.slice(2)}</p>;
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
