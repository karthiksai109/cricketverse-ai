"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { ParticleField } from "@/components/particles";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { NarratorSection } from "@/components/narrator-section";
import { StrategySection } from "@/components/strategy-section";
import { VibesSection } from "@/components/vibes-section";
import { FantasySection } from "@/components/fantasy-section";
import { RamayanSection } from "@/components/ramayan-section";
import { MemesSection } from "@/components/memes-section";
import { Footer } from "@/components/footer";

export default function Home() {
  const { currentSection } = useAppStore();

  const renderSection = () => {
    switch (currentSection) {
      case "home":
        return <Hero />;
      case "narrator":
        return <NarratorSection />;
      case "strategy":
        return <StrategySection />;
      case "vibes":
        return <VibesSection />;
      case "fantasy":
        return <FantasySection />;
      case "ramayan":
        return <RamayanSection />;
      case "memes":
        return <MemesSection />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-animated-gradient relative">
      <ParticleField />
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={currentSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          {renderSection()}
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}
