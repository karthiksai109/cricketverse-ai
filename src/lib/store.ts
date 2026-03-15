"use client";

import { create } from "zustand";
import { AppSection, MatchState, VibeMode, NarratorMode } from "./types";
import { MOCK_MATCH, NARRATOR_MODES, VIBE_MODES } from "./cricket-data";

interface AppStore {
  currentSection: AppSection;
  setSection: (section: AppSection) => void;

  match: MatchState;
  setMatch: (match: MatchState) => void;

  selectedNarratorMode: NarratorMode;
  setNarratorMode: (mode: NarratorMode) => void;

  selectedVibeMode: VibeMode;
  setVibeMode: (mode: VibeMode) => void;

  narration: string;
  setNarration: (text: string) => void;
  isNarrating: boolean;
  setIsNarrating: (v: boolean) => void;

  strategyAdvice: string;
  setStrategyAdvice: (text: string) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (v: boolean) => void;

  generatedMeme: string;
  setGeneratedMeme: (text: string) => void;
  isGeneratingMeme: boolean;
  setIsGeneratingMeme: (v: boolean) => void;

  ramayanNarration: string;
  setRamayanNarration: (text: string) => void;
  isRamayanMode: boolean;
  setIsRamayanMode: (v: boolean) => void;

  fantasyAnalysis: string;
  setFantasyAnalysis: (text: string) => void;
  isFantasyLoading: boolean;
  setIsFantasyLoading: (v: boolean) => void;

  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (v: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  currentSection: "home",
  setSection: (section) => set({ currentSection: section }),

  match: MOCK_MATCH,
  setMatch: (match) => set({ match }),

  selectedNarratorMode: NARRATOR_MODES[0],
  setNarratorMode: (mode) => set({ selectedNarratorMode: mode }),

  selectedVibeMode: VIBE_MODES[0],
  setVibeMode: (mode) => set({ selectedVibeMode: mode }),

  narration: "",
  setNarration: (text) => set({ narration: text }),
  isNarrating: false,
  setIsNarrating: (v) => set({ isNarrating: v }),

  strategyAdvice: "",
  setStrategyAdvice: (text) => set({ strategyAdvice: text }),
  isAnalyzing: false,
  setIsAnalyzing: (v) => set({ isAnalyzing: v }),

  generatedMeme: "",
  setGeneratedMeme: (text) => set({ generatedMeme: text }),
  isGeneratingMeme: false,
  setIsGeneratingMeme: (v) => set({ isGeneratingMeme: v }),

  ramayanNarration: "",
  setRamayanNarration: (text) => set({ ramayanNarration: text }),
  isRamayanMode: false,
  setIsRamayanMode: (v) => set({ isRamayanMode: v }),

  fantasyAnalysis: "",
  setFantasyAnalysis: (text) => set({ fantasyAnalysis: text }),
  isFantasyLoading: false,
  setIsFantasyLoading: (v) => set({ isFantasyLoading: v }),

  isMobileMenuOpen: false,
  setIsMobileMenuOpen: (v) => set({ isMobileMenuOpen: v }),
}));
