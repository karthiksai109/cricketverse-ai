"use client";

import { motion } from "framer-motion";
import { Zap, Github, Twitter, Heart } from "lucide-react";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="relative z-10 mt-24 border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Zap size={18} className="text-primary" />
              </div>
              <span className="text-lg font-bold text-gradient-primary">CricketVerse AI</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              The smartest and most entertaining AI cricket experience ever built. 
              Experience cricket through epic narration, strategic analysis, and 
              mythological storytelling.
            </p>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="hover:text-foreground transition-colors cursor-pointer">AI Match Narrator</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Captain Strategy Agent</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Vibe Fan Mode</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Fantasy XI Generator</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Ramayan Battle Mode</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Meme & Reel Generator</li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">Built With</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>Next.js 16 + React 19</li>
              <li>TailwindCSS 4 + Framer Motion</li>
              <li>OpenAI GPT-4o-mini</li>
              <li>TypeScript + Zustand</li>
              <li>Radix UI Primitives</li>
              <li>Lucide Icons</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted flex items-center gap-1">
            Made with <Heart size={14} className="text-accent fill-accent" /> by Karthik Sai
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/karthiksai109/cricketverse-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors"
            >
              <Twitter size={20} />
            </a>
          </div>
          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} CricketVerse AI. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
