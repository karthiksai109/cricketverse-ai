"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { MEME_TEMPLATES } from "@/lib/cricket-data";
import { generateMeme } from "@/lib/ai-service";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  ImageIcon,
  Loader2,
  Copy,
  Check,
  Share2,
  RefreshCw,
  Sparkles,
  Trophy,
  Target,
  Flame,
  Laugh,
  Zap,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  celebration: <Trophy size={20} />,
  wicket: <Target size={20} />,
  controversy: <Flame size={20} />,
  meme: <Laugh size={20} />,
  epic: <Zap size={20} />,
  boundary: <Sparkles size={20} />,
};

export function MemesSection() {
  const { match, generatedMeme, setGeneratedMeme, isGeneratingMeme, setIsGeneratingMeme } = useAppStore();
  const [selectedTemplate, setSelectedTemplate] = useState(MEME_TEMPLATES[0]);
  const [customContext, setCustomContext] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setIsGeneratingMeme(true);
    setGeneratedMeme("");
    try {
      const matchContext = customContext || `${match.team1.name} ${match.team1.score}/${match.team1.wickets} (${match.team1.overs} ov) vs ${match.team2.name}. ${match.currentBatsman} batting, ${match.currentBowler} bowling. Last ball: ${match.currentOver[match.currentOver.length - 1]?.type || "normal"}`;
      const result = await generateMeme(selectedTemplate.prompt, matchContext);
      setGeneratedMeme(result);
    } catch {
      setGeneratedMeme("Meme generation failed. Even the meme gods need a break sometimes!");
    }
    setIsGeneratingMeme(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMeme);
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
          <div className="w-10 h-10 rounded-xl bg-danger/20 flex items-center justify-center">
            <ImageIcon size={20} className="text-danger" />
          </div>
          <h2 className="text-3xl font-bold">AI Meme & Reel Generator</h2>
        </div>
        <p className="text-muted ml-13">
          AI-generated viral cricket content — memes, tweets, reel scripts, and fan reactions.
        </p>
      </motion.div>

      {/* Meme Template Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-3">Choose a Template</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MEME_TEMPLATES.map((template, i) => (
            <motion.button
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              className={cn(
                "flex flex-col items-center gap-3 p-4 rounded-2xl cursor-pointer transition-all duration-300",
                selectedTemplate.id === template.id ? "glass-strong" : "glass hover:bg-white/[0.04]"
              )}
              style={{
                boxShadow: selectedTemplate.id === template.id ? `0 0 25px ${template.bgColor}25` : "none",
              }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${template.bgColor}20`, color: template.bgColor }}
              >
                {CATEGORY_ICONS[template.category] || <ImageIcon size={20} />}
              </div>
              <span className="text-xs font-semibold text-center">{template.name}</span>
              <span
                className="text-[10px] px-2 py-0.5 rounded-full capitalize"
                style={{ backgroundColor: `${template.bgColor}15`, color: template.bgColor }}
              >
                {template.category}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Custom Context Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <div className="glass rounded-2xl p-4">
          <textarea
            value={customContext}
            onChange={(e) => setCustomContext(e.target.value)}
            placeholder="Optional: Describe the specific moment... (e.g., 'Kohli just hit 3 sixes in a row against Cummins in the 19th over')"
            className="w-full bg-transparent text-foreground placeholder:text-muted/50 resize-none outline-none text-sm min-h-[80px]"
          />
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span
                className="text-xs px-3 py-1 rounded-full"
                style={{ backgroundColor: `${selectedTemplate.bgColor}15`, color: selectedTemplate.bgColor }}
              >
                {selectedTemplate.name}
              </span>
            </div>
            <Button
              onClick={handleGenerate}
              disabled={isGeneratingMeme}
              style={{ backgroundColor: `${selectedTemplate.bgColor}25`, color: selectedTemplate.bgColor, borderColor: `${selectedTemplate.bgColor}40` }}
              className="border"
            >
              {isGeneratingMeme ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating Viral Content...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate Content
                </>
              )}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Generated Content */}
      <AnimatePresence>
        {(generatedMeme || isGeneratingMeme) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="overflow-hidden">
              <div
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${selectedTemplate.bgColor}, ${selectedTemplate.bgColor}60, ${selectedTemplate.bgColor})`,
                }}
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span style={{ color: selectedTemplate.bgColor }}>
                      {CATEGORY_ICONS[selectedTemplate.category]}
                    </span>
                    <span className="text-sm font-medium" style={{ color: selectedTemplate.bgColor }}>
                      {selectedTemplate.name} — Generated Content
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {generatedMeme && (
                      <>
                        <Button variant="ghost" size="sm" onClick={handleCopy}>
                          {copied ? <Check size={14} /> : <Copy size={14} />}
                          {copied ? "Copied" : "Copy"}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 size={14} />
                          Share
                        </Button>
                      </>
                    )}
                    <Button variant="ghost" size="sm" onClick={handleGenerate} disabled={isGeneratingMeme}>
                      <RefreshCw size={14} />
                    </Button>
                  </div>
                </div>

                {isGeneratingMeme ? (
                  <div className="space-y-3">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="h-4 rounded-full animate-shimmer" style={{ width: `${90 - i * 8}%` }} />
                    ))}
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    {generatedMeme.split("\n").map((line, i) => {
                      if (line.startsWith("## ")) {
                        return (
                          <h3 key={i} className="text-lg font-bold mt-5 mb-2" style={{ color: selectedTemplate.bgColor }}>
                            {line.replace("## ", "")}
                          </h3>
                        );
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
                      if (line.startsWith("*[") || line.startsWith("*")) {
                        return <p key={i} className="italic text-muted my-1 text-sm">{line.replace(/\*/g, "")}</p>;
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
