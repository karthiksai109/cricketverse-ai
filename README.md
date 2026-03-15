<div align="center">

# CricketVerse AI

### The Smartest and Most Entertaining AI Cricket Experience Ever Built

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0050?logo=framer)](https://www.framer.com/motion/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?logo=openai)](https://openai.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**AI Match Narrator** · **Captain Strategy Agent** · **Ramayan Battle Mode** · **Vibe Fan Mode** · **Fantasy XI Generator** · **Meme & Reel Creator**

[Live Demo](#) · [Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Architecture](#-architecture)

</div>

---

## The Vision

CricketVerse AI reimagines cricket through the lens of artificial intelligence, transforming every ball, every boundary, and every wicket into an immersive, cinematic, and emotionally rich experience. This is not another stats dashboard — it's a living, breathing cricket universe where AI meets storytelling, strategy meets mythology, and data meets delight.

> *"Virat vs Bumrah reimagined as an epic war scene with tactical breakdown."*  
> — That's not a dream. That's a feature.

---

## Features

### 1. AI Match Narrator
Transform every ball into a story. Choose from 6 distinct narration styles:

| Mode | Description |
|------|-------------|
| **Epic Cinematic** | Hollywood-style dramatic narration with slow-motion moments |
| **Tactical Analysis** | Deep strategic breakdown like a chess grandmaster |
| **Ramayan Battle** | Mythological war commentary with divine parallels |
| **Hype Mode** | Maximum energy, stadium DJ vibes |
| **Poetic Verse** | Beautiful lyrical narration |
| **Gully Cricket** | Desi street commentary in Hinglish |

### 2. Captain Strategy Agent
*"What should the captain do next?"* — AI-powered tactical advice that thinks like MS Dhoni meets a chess grandmaster.

- Real-time situation assessment
- Field placement recommendations with reasoning
- Bowling and batting strategy
- Probability analysis and momentum shifts
- Bold unconventional plays
- Quick scenario presets (Death Overs, Wicket Fell, Run Chase, etc.)

### 3. Vibe Fan Mode
Choose your energy. The match adapts to YOUR vibe:

- **Hype Beast** — Pure adrenaline, every ball is a moment
- **Chill Analyst** — Relaxed but sharp, coffee and cricket
- **Emotional Fan** — You cry when India wins AND loses
- **Meme Lord** — Everything is a meme, Twitter is life
- **Armchair Captain** — You know better than the actual captain
- **Cricket Philosopher** — Cricket is life, life is cricket

### 4. Fantasy XI Generator
AI-powered dream lineup builder with data-driven analysis:

- Interactive player selection with stats
- Captain and Vice-Captain recommendations
- Matchup analysis and differential picks
- Points projection and risk assessment
- Player role categorization (Batsman, Bowler, All-rounder, Keeper)

### 5. Ramayan Battle Commentary Mode
**The crown jewel.** Cricket reimagined as an ancient mythological battle:

- Every player mapped to a mythological warrior (Kohli = Arjuna, Bumrah = Hanuman, etc.)
- Divine weapons for cricket shots (Cover Drive = Gandiva, Yorker = Vajra)
- Epic battlefield descriptions with cosmic imagery
- Dharma lessons from cricket moments
- Sanskrit-inspired language with cricket terms
- Interactive warrior selection for custom battles

### 6. Meme & Reel Generator
AI-generated viral cricket content:

- Meme captions for every situation
- Twitter-ready viral tweets
- Instagram Story overlay text
- 15-second reel narration scripts
- Multi-persona fan reactions (Indian Uncle, Gen Z, Expert)
- 6 template categories (Celebration, Wicket, Boundary, Controversy, Meme, Epic)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16.1 (App Router, Turbopack) |
| **UI Library** | React 19.2 |
| **Language** | TypeScript 5.0 |
| **Styling** | TailwindCSS 4.0 + Custom CSS Animations |
| **Animations** | Framer Motion 12 |
| **State Management** | Zustand 5 |
| **AI Engine** | OpenAI GPT-4o-mini (with rich fallback) |
| **UI Components** | Radix UI Primitives |
| **Icons** | Lucide React |
| **Fonts** | Geist Sans + Geist Mono |

### Design System
- **Dark Theme** — Premium deep space background (#050510)
- **Glassmorphism** — Frosted glass cards with backdrop blur
- **Particle System** — Canvas-based connected particle network
- **Glow Effects** — Color-coded neon glows per feature
- **Animated Gradients** — Smooth shifting background
- **Cricket-themed Animations** — Ball spin, stadium flicker, seam texture

---

## Architecture

```
cricketverse-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── ai/
│   │   │       └── route.ts          # AI API endpoint (OpenAI + fallback)
│   │   ├── globals.css               # Design system + animations + utilities
│   │   ├── layout.tsx                # Root layout with metadata + fonts
│   │   └── page.tsx                  # Main SPA with section routing
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx            # Variant button system (8 variants)
│   │   │   └── card.tsx              # Glass card components
│   │   ├── particles.tsx             # Canvas particle field animation
│   │   ├── navbar.tsx                # Responsive nav with section routing
│   │   ├── hero.tsx                  # Cinematic landing page
│   │   ├── scoreboard.tsx            # Live match scoreboard
│   │   ├── narrator-section.tsx      # AI narration with 6 modes
│   │   ├── strategy-section.tsx      # Captain strategy advisor
│   │   ├── vibes-section.tsx         # Vibe-based fan mode
│   │   ├── fantasy-section.tsx       # Fantasy XI builder
│   │   ├── ramayan-section.tsx       # Mythological battle commentary
│   │   ├── memes-section.tsx         # Meme & reel generator
│   │   └── footer.tsx                # Footer with links
│   └── lib/
│       ├── types.ts                  # TypeScript interfaces & types
│       ├── cricket-data.ts           # Player data, match state, templates
│       ├── store.ts                  # Zustand global state
│       ├── ai-service.ts             # AI integration layer + fallbacks
│       └── utils.ts                  # Utility functions (cn)
├── .env.example                      # Environment template
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

### Data Flow

```
User Interaction
       │
       ▼
   Zustand Store ◄──── Section Router (page.tsx)
       │
       ▼
  AI Service Layer
       │
       ├── API Route (/api/ai)
       │       │
       │       ├── OpenAI GPT-4o-mini (if API key present)
       │       └── Rich Fallback Content (no key needed)
       │
       └── Generated Content
               │
               ▼
        Rendered in Feature Component
        (with Framer Motion animations)
```

### Key Design Decisions

1. **SPA with Section Routing** — Single page app with Zustand-driven navigation for instant transitions with Framer Motion page animations
2. **AI with Graceful Fallback** — App works beautifully without an API key using pre-built rich fallback content for each feature
3. **Canvas Particles** — Lightweight particle system for ambient visual depth without heavy 3D libraries
4. **Glassmorphism Design** — Modern frosted glass aesthetic with dynamic color coding per feature
5. **Cricket-first Data Model** — Comprehensive TypeScript types for players, matches, events, and AI modes

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/karthiksai109/cricketverse-ai.git
cd cricketverse-ai

# Install dependencies
npm install

# Copy environment file (optional — app works without API key)
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Optional | OpenAI API key for live AI generation. Without it, the app uses rich pre-built fallback content. |

### Build for Production

```bash
npm run build
npm start
```

---

## Player Database

The app includes profiles for cricket legends with full stats:

| Player | Team | Role | Mythological Avatar |
|--------|------|------|-------------------|
| Virat Kohli | India | Batsman | Arjuna — The Relentless Warrior |
| Jasprit Bumrah | India | Bowler | Hanuman — The Wind God's Gift |
| Rohit Sharma | India | Batsman | Rama — The Righteous King |
| MS Dhoni | India | Wicket-keeper | Krishna — The Supreme Strategist |
| Pat Cummins | Australia | Bowler | Ravana — The Ten-Headed King |
| Ben Stokes | England | All-rounder | Bhima — The Mighty Warrior |
| Babar Azam | Pakistan | Batsman | Karna — The Elegant Warrior |
| Rashid Khan | Afghanistan | Bowler | Narada — The Cosmic Trickster |
| Suryakumar Yadav | India | Batsman | Surya Dev — The Sun God's Avatar |
| Hardik Pandya | India | All-rounder | Indra — The Storm Bringer |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Performance

- **Turbopack** — Next.js 16 Turbopack for instant dev builds
- **React 19** — Latest React with compiler optimizations
- **Static Generation** — Landing page statically generated at build
- **Code Splitting** — Automatic per-route code splitting
- **Optimized Fonts** — next/font with Geist typeface
- **Lightweight Particles** — Canvas-based, no heavy 3D deps

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## Author

**Karthik Sai**

- GitHub: [@karthiksai109](https://github.com/karthiksai109)

---

<div align="center">

**CricketVerse AI** — Where Cricket Meets Imagination

*Built with passion for the game and powered by AI*

</div>
