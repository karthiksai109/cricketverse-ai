"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { PLAYERS, RAMAYAN_MAPPINGS } from "@/lib/cricket-data";
import { generateRamayanBattle } from "@/lib/ai-service";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Swords,
  Loader2,
  Copy,
  Check,
  Shield,
  Flame,
  Crown,
  Sparkles,
  RefreshCw,
} from "lucide-react";

export function RamayanSection() {
  const {
    match,
    ramayanNarration,
    setRamayanNarration,
    isRamayanMode,
    setIsRamayanMode,
  } = useAppStore();

  const [warrior1, setWarrior1] = useState("Virat Kohli");
  const [warrior2, setWarrior2] = useState("Jasprit Bumrah");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setIsRamayanMode(true);
    setRamayanNarration("");
    try {
      const matchContext = `${match.team1.name} ${match.team1.score}/${match.team1.wickets} (${match.team1.overs} ov) at ${match.venue}, ${match.format}`;
      const result = await generateRamayanBattle(warrior1, warrior2, matchContext);
      setRamayanNarration(result);
    } catch {
      setRamayanNarration("The cosmic forces prevented the battle narration. Try again, warrior.");
    }
    setIsRamayanMode(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(ramayanNarration);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMapping = (name: string) => RAMAYAN_MAPPINGS[name] || { warrior: "Unknown Warrior", weapon: "Divine Weapon", title: "The Mysterious One" };

  const playersWithMappings = PLAYERS.filter((p) => RAMAYAN_MAPPINGS[p.name]);

  return (
    <section className="min-h-screen pt-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4"
          animate={{ boxShadow: ["0 0 20px rgba(253,203,110,0.1)", "0 0 40px rgba(253,203,110,0.2)", "0 0 20px rgba(253,203,110,0.1)"] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Swords size={16} className="text-accent-gold" />
          <span className="text-sm text-accent-gold font-medium">Epic Mythological Mode</span>
        </motion.div>

        <h2 className="text-4xl sm:text-5xl font-bold mb-3">
          <span className="text-gradient-epic">Ramayan Battle</span>
          <br />
          <span className="text-foreground">Commentary</span>
        </h2>
        <p className="text-muted max-w-xl mx-auto">
          Cricket reimagined as an ancient mythological battle. Choose your warriors
          and witness the cosmic clash unfold.
        </p>
      </motion.div>

      {/* Warrior Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
      >
        {/* Warrior 1 */}
        <div>
          <h3 className="text-sm font-semibold text-accent-gold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Shield size={14} />
            The Hero (Batsman)
          </h3>
          <div className="space-y-2">
            {playersWithMappings.filter((p) => p.role === "batsman" || p.role === "all-rounder" || p.role === "wicket-keeper").map((player) => {
              const mapping = getMapping(player.name);
              const isSelected = warrior1 === player.name;

              return (
                <motion.button
                  key={player.id}
                  onClick={() => setWarrior1(player.name)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 text-left",
                    isSelected ? "glass-strong" : "glass hover:bg-white/[0.04]"
                  )}
                  style={{
                    boxShadow: isSelected ? "0 0 25px rgba(253,203,110,0.15)" : "none",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                    isSelected ? "bg-accent-gold/20" : "bg-white/5"
                  )}>
                    <Crown size={18} className={isSelected ? "text-accent-gold" : "text-muted"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{player.name}</p>
                    <p className="text-xs text-accent-gold/70 truncate">{mapping.warrior} — {mapping.title}</p>
                  </div>
                  {isSelected && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <Flame size={16} className="text-accent-gold" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* VS Center */}
        <div className="flex items-center justify-center">
          <motion.div
            className="relative"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="w-32 h-32 rounded-full glass-strong flex items-center justify-center glow-gold">
              <div className="text-center">
                <Swords size={36} className="text-accent-gold mx-auto mb-1" />
                <span className="text-lg font-bold text-accent-gold">VS</span>
              </div>
            </div>

            {/* Decorative orbiting elements */}
            <motion.div
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent-gold/20 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={10} className="text-accent-gold" />
            </motion.div>
          </motion.div>
        </div>

        {/* Warrior 2 */}
        <div>
          <h3 className="text-sm font-semibold text-danger uppercase tracking-wider mb-3 flex items-center gap-2">
            <Flame size={14} />
            The Challenger (Bowler)
          </h3>
          <div className="space-y-2">
            {playersWithMappings.filter((p) => p.role === "bowler" || p.role === "all-rounder").map((player) => {
              const mapping = getMapping(player.name);
              const isSelected = warrior2 === player.name;

              return (
                <motion.button
                  key={player.id}
                  onClick={() => setWarrior2(player.name)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 text-left",
                    isSelected ? "glass-strong" : "glass hover:bg-white/[0.04]"
                  )}
                  style={{
                    boxShadow: isSelected ? "0 0 25px rgba(255,107,107,0.15)" : "none",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                    isSelected ? "bg-danger/20" : "bg-white/5"
                  )}>
                    <Swords size={18} className={isSelected ? "text-danger" : "text-muted"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{player.name}</p>
                    <p className="text-xs text-danger/70 truncate">{mapping.warrior} — {mapping.title}</p>
                  </div>
                  {isSelected && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <Flame size={16} className="text-danger" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Battle Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-strong rounded-2xl p-6 mb-6 text-center"
      >
        <div className="flex items-center justify-center gap-8 mb-4">
          <div className="text-right">
            <p className="text-lg font-bold">{warrior1}</p>
            <p className="text-sm text-accent-gold">{getMapping(warrior1).warrior}</p>
            <p className="text-xs text-muted">{getMapping(warrior1).weapon}</p>
          </div>
          <div className="text-2xl font-bold text-accent-gold animate-pulse-glow">⚔️</div>
          <div className="text-left">
            <p className="text-lg font-bold">{warrior2}</p>
            <p className="text-sm text-danger">{getMapping(warrior2).warrior}</p>
            <p className="text-xs text-muted">{getMapping(warrior2).weapon}</p>
          </div>
        </div>

        <Button
          size="lg"
          onClick={handleGenerate}
          disabled={isRamayanMode}
          className="bg-accent-gold/20 border border-accent-gold/40 text-accent-gold hover:bg-accent-gold/30"
        >
          {isRamayanMode ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              The Gods Are Writing...
            </>
          ) : (
            <>
              <Swords size={18} />
              Begin the Epic Battle
            </>
          )}
        </Button>
      </motion.div>

      {/* Battle Narration Output */}
      <AnimatePresence>
        {(ramayanNarration || isRamayanMode) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="overflow-hidden">
              <div className="h-2 w-full bg-gradient-to-r from-accent-gold via-danger to-accent-gold" />
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Swords size={18} className="text-accent-gold" />
                    <span className="text-sm font-semibold text-accent-gold">Epic Battle Narration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {ramayanNarration && (
                      <Button variant="ghost" size="sm" onClick={handleCopy}>
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? "Copied" : "Copy"}
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={handleGenerate} disabled={isRamayanMode}>
                      <RefreshCw size={14} />
                    </Button>
                  </div>
                </div>

                {isRamayanMode ? (
                  <div className="space-y-4">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-4 rounded-full animate-shimmer" style={{ width: `${95 - i * 10}%` }} />
                    ))}
                    <p className="text-center text-sm text-accent-gold/60 italic mt-6">
                      The celestial scribes are composing the battle narrative...
                    </p>
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none prose-lg">
                    {ramayanNarration.split("\n").map((line, i) => {
                      if (line.startsWith("## ")) {
                        return (
                          <motion.h3
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="text-xl font-bold text-accent-gold mt-6 mb-3"
                          >
                            {line.replace("## ", "")}
                          </motion.h3>
                        );
                      }
                      if (line.startsWith("**") && line.includes("**")) {
                        const parts = line.split("**");
                        return (
                          <motion.p
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.03 }}
                            className="my-2 text-base"
                          >
                            {parts.map((part, j) =>
                              j % 2 === 1 ? <strong key={j} className="text-accent-gold">{part}</strong> : <span key={j} className="text-foreground/85">{part}</span>
                            )}
                          </motion.p>
                        );
                      }
                      if (line.startsWith("*") && line.endsWith("*")) {
                        return (
                          <motion.p
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.03 }}
                            className="italic text-accent-gold/60 my-2 text-center text-base"
                          >
                            {line.replace(/\*/g, "")}
                          </motion.p>
                        );
                      }
                      if (line.trim() === "") return <br key={i} />;
                      return (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.03 }}
                          className="text-foreground/85 leading-relaxed my-2 text-base"
                        >
                          {line}
                        </motion.p>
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
