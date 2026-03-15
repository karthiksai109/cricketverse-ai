"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Circle, TrendingUp, Target, Zap } from "lucide-react";

export function Scoreboard() {
  const { match } = useAppStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-2xl p-4 sm:p-6 mb-8"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Team 1 */}
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold"
            style={{ backgroundColor: `${match.team1.color}20`, color: match.team1.color }}
          >
            {match.team1.shortName}
          </div>
          <div>
            <p className="text-2xl font-bold">
              {match.team1.score}<span className="text-muted">/{match.team1.wickets}</span>
            </p>
            <p className="text-sm text-muted">{match.team1.overs} overs</p>
          </div>
        </div>

        {/* Match Info */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <Circle size={8} className="text-danger fill-danger animate-pulse" />
            <span className="text-xs font-semibold text-danger uppercase tracking-wider">LIVE</span>
          </div>
          <p className="text-xs text-muted">{match.format} • {match.venue}</p>
        </div>

        {/* Team 2 */}
        <div className="flex items-center gap-4">
          <div>
            <p className="text-2xl font-bold text-right">
              {match.team2.score}<span className="text-muted">/{match.team2.wickets}</span>
            </p>
            <p className="text-sm text-muted text-right">{match.team2.overs} overs</p>
          </div>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold"
            style={{ backgroundColor: `${match.team2.color}20`, color: match.team2.color }}
          >
            {match.team2.shortName}
          </div>
        </div>
      </div>

      {/* Match Details Bar */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm">
          <TrendingUp size={14} className="text-success" />
          <span className="text-muted">CRR:</span>
          <span className="font-semibold">{match.currentRunRate}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Target size={14} className="text-primary" />
          <span className="text-muted">Partnership:</span>
          <span className="font-semibold">{match.partnership.runs}({match.partnership.balls})</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Zap size={14} className="text-accent-gold" />
          <span className="text-muted">Batsman:</span>
          <span className="font-semibold">{match.currentBatsman}</span>
        </div>

        {/* Current Over */}
        <div className="flex items-center gap-1.5">
          {match.currentOver.map((ball, i) => (
            <span
              key={i}
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                ball.type === "six"
                  ? "bg-accent-gold/20 text-accent-gold"
                  : ball.type === "boundary"
                  ? "bg-primary/20 text-primary"
                  : ball.type === "wicket"
                  ? "bg-danger/20 text-danger"
                  : ball.type === "dot"
                  ? "bg-white/5 text-muted"
                  : "bg-white/10 text-foreground"
              }`}
            >
              {ball.type === "six" ? "6" : ball.type === "boundary" ? "4" : ball.type === "wicket" ? "W" : ball.type === "dot" ? "•" : ball.runs}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
