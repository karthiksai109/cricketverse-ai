export interface Player {
  id: string;
  name: string;
  team: string;
  role: "batsman" | "bowler" | "all-rounder" | "wicket-keeper";
  battingStyle: string;
  bowlingStyle?: string;
  stats: PlayerStats;
  image?: string;
  country: string;
  isCaptain?: boolean;
}

export interface PlayerStats {
  matches: number;
  runs: number;
  wickets: number;
  average: number;
  strikeRate: number;
  economy?: number;
  highScore: number;
  centuries: number;
  fifties: number;
  bestBowling?: string;
}

export interface MatchState {
  id: string;
  team1: TeamState;
  team2: TeamState;
  currentInnings: 1 | 2;
  overs: number;
  totalOvers: number;
  currentOver: BallEvent[];
  recentOvers: OverSummary[];
  venue: string;
  format: "T20" | "ODI" | "Test";
  status: "live" | "completed" | "upcoming";
  toss: string;
  currentBatsman: string;
  currentBowler: string;
  requiredRunRate?: number;
  currentRunRate: number;
  partnership: { runs: number; balls: number };
  lastWicket?: string;
  target?: number;
}

export interface TeamState {
  name: string;
  shortName: string;
  score: number;
  wickets: number;
  overs: number;
  players: Player[];
  color: string;
  logo?: string;
}

export interface BallEvent {
  ball: number;
  runs: number;
  type: "normal" | "wide" | "no-ball" | "wicket" | "boundary" | "six" | "dot" | "bye" | "leg-bye";
  commentary?: string;
  batsman: string;
  bowler: string;
}

export interface OverSummary {
  overNumber: number;
  runs: number;
  wickets: number;
  events: BallEvent[];
  bowler: string;
}

export interface NarratorMode {
  id: string;
  name: string;
  description: string;
  icon: string;
  style: "epic" | "tactical" | "casual" | "ramayan" | "hype" | "poetic";
  prompt: string;
  color: string;
}

export interface StrategyAdvice {
  situation: string;
  recommendation: string;
  reasoning: string;
  confidence: number;
  alternatives: string[];
  fieldPlacement?: string;
  bowlingChange?: string;
  battingOrder?: string;
}

export interface VibeMode {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  bgGradient: string;
  commentaryStyle: string;
}

export interface FantasyPlayer {
  player: Player;
  points: number;
  captainMultiplier: number;
  selected: boolean;
  isCaptain: boolean;
  isViceCaptain: boolean;
  matchup: string;
  prediction: string;
  aiScore: number;
}

export interface FantasyLineup {
  id: string;
  name: string;
  players: FantasyPlayer[];
  totalPoints: number;
  captain: string;
  viceCaptain: string;
  strategy: string;
  matchId: string;
}

export interface MemeTemplate {
  id: string;
  name: string;
  category: "celebration" | "wicket" | "boundary" | "controversy" | "meme" | "epic";
  prompt: string;
  bgColor: string;
}

export interface GeneratedContent {
  id: string;
  type: "meme" | "reel-script" | "story-card" | "commentary-clip";
  content: string;
  image?: string;
  timestamp: Date;
  matchContext: string;
  shareUrl?: string;
}

export interface RamayanBattleState {
  warrior1: { name: string; weapon: string; power: number; title: string };
  warrior2: { name: string; weapon: string; power: number; title: string };
  battleNarration: string;
  epicMoment: string;
  dharmaLesson: string;
}

export type AppSection = 
  | "home" 
  | "narrator" 
  | "strategy" 
  | "vibes" 
  | "fantasy" 
  | "ramayan" 
  | "memes"
  | "about";
