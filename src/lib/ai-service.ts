import { MatchState, NarratorMode } from "./types";

const SYSTEM_PROMPT = `You are CricketVerse AI — the world's most entertaining, knowledgeable, and creative cricket AI narrator and analyst. You combine deep cricket knowledge with cinematic storytelling, strategic genius, and cultural richness. You know every player, every stat, every historic moment. Your responses are vivid, immersive, and unforgettable.`;

export async function generateNarration(
  match: MatchState,
  mode: NarratorMode,
  customPrompt?: string
): Promise<string> {
  const matchContext = buildMatchContext(match);
  const prompt = customPrompt || `${mode.prompt}\n\nMatch Context:\n${matchContext}\n\nGenerate a vivid, engaging narration of the current match situation. Make it 3-4 paragraphs, rich with imagery and emotion.`;

  return callAI(prompt);
}

export async function generateStrategy(match: MatchState): Promise<string> {
  const matchContext = buildMatchContext(match);
  const prompt = `You are the ultimate cricket strategist. Analyze this match situation and provide captain-level advice.

Match Context:
${matchContext}

Provide:
1. **Current Situation Assessment** — What's happening and why it matters
2. **Immediate Recommendation** — What the captain should do RIGHT NOW
3. **Field Placement** — Exact field positions with reasoning  
4. **Bowling Strategy** — Who to bowl, what length, what variation
5. **Batting Approach** — Target areas, risk assessment, partnership strategy
6. **Game Theory** — Probability analysis, momentum shifts, psychological factors
7. **Bold Move** — One unconventional play that could change the game

Be specific with names, numbers, and tactics. Think like MS Dhoni meets a chess grandmaster.`;

  return callAI(prompt);
}

export async function generateRamayanBattle(
  player1: string,
  player2: string,
  matchContext: string
): Promise<string> {
  const prompt = `Transform this cricket confrontation into an EPIC Ramayan-style battle narrative.

WARRIORS:
- ${player1} (The Hero/Batsman)
- ${player2} (The Challenger/Bowler)

Match Context: ${matchContext}

Write this as a mythological battle scene from the Ramayan/Mahabharata. Include:
1. **The Arena** — Describe the stadium as an ancient battlefield with divine elements
2. **The Warriors** — Give each player a mythological avatar, divine weapon, and celestial power
3. **The Confrontation** — The battle itself, blow by blow, with cosmic imagery
4. **The Divine Commentary** — As if the gods themselves are watching from the heavens
5. **The Dharma Lesson** — What spiritual/life lesson this cricket moment teaches us

Use Sanskrit-inspired language mixed with cricket terms. Make it feel LEGENDARY.
Include dramatic pauses, cosmic imagery, and references to divine weapons.
Make it 4-5 paragraphs of pure epic storytelling.`;

  return callAI(prompt);
}

export async function generateMeme(
  template: string,
  matchContext: string
): Promise<string> {
  const prompt = `You are a viral cricket meme creator. Generate content based on this template and match context.

Template: ${template}
Match Context: ${matchContext}

Create:
1. **Meme Caption** — A hilarious, shareable caption (2-3 lines max)
2. **Twitter Post** — A viral tweet about this moment (280 chars)  
3. **Instagram Story Text** — Overlay text for a story post
4. **Reel Script** — A 15-second reel narration script
5. **Fan Reaction** — Write 3 different fan reactions (Indian uncle, Gen Z fan, cricket expert)

Make it genuinely funny, culturally relevant, and viral-worthy. Use cricket slang, Hinglish where natural, and current meme formats.`;

  return callAI(prompt);
}

export async function generateFantasyAdvice(
  players: string[],
  matchContext: string
): Promise<string> {
  const prompt = `You are the ultimate AI fantasy cricket advisor. Analyze these players and the match context.

Players being considered: ${players.join(", ")}
Match Context: ${matchContext}

Provide:
1. **Dream XI** — Your recommended 11 with roles (batsmen, bowlers, all-rounders, keeper)
2. **Captain Pick** — Who and why (with 2x multiplier reasoning)
3. **Vice Captain Pick** — Who and why (with 1.5x multiplier reasoning)
4. **Differential Pick** — An under-the-radar player who could dominate
5. **Matchup Analysis** — Key player vs player matchups to exploit
6. **Risk Assessment** — Players to avoid and why
7. **Points Projection** — Expected fantasy points for top 5 picks

Be data-driven but also consider current form, conditions, and gut instincts.`;

  return callAI(prompt);
}

export async function generateVibeCommentary(
  match: MatchState,
  vibeStyle: string
): Promise<string> {
  const matchContext = buildMatchContext(match);
  const prompt = `You are a cricket commentator with this specific vibe: ${vibeStyle}

Match Context:
${matchContext}

Give a 2-3 paragraph commentary in this exact vibe. Stay completely in character. Make it feel like a real person with this personality is watching the match and reacting in real-time.`;

  return callAI(prompt);
}

function buildMatchContext(match: MatchState): string {
  return `
Format: ${match.format} | Venue: ${match.venue}
${match.team1.name} ${match.team1.score}/${match.team1.wickets} (${match.team1.overs} ov)
Current Batsman: ${match.currentBatsman}
Current Bowler: ${match.currentBowler}
Run Rate: ${match.currentRunRate}
Partnership: ${match.partnership.runs} runs off ${match.partnership.balls} balls
Last Wicket: ${match.lastWicket || "None"}
Toss: ${match.toss}
Recent balls: ${match.currentOver.map(b => b.type === "six" ? "6" : b.type === "boundary" ? "4" : b.type === "wicket" ? "W" : b.type === "dot" ? "." : String(b.runs)).join(" ")}
  `.trim();
}

async function callAI(prompt: string): Promise<string> {
  try {
    const response = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, systemPrompt: SYSTEM_PROMPT }),
    });

    if (!response.ok) {
      throw new Error(`AI request failed: ${response.status}`);
    }

    const data = await response.json();
    return data.content;
  } catch (error) {
    console.error("AI Service Error:", error);
    return generateFallbackResponse(prompt);
  }
}

function generateFallbackResponse(prompt: string): string {
  if (prompt.includes("Ramayan") || prompt.includes("mythological")) {
    return `## The Arena Trembles

As the stadium lights blaze like a thousand suns, the ancient battlefield of the Melbourne Cricket Ground transforms into Kurukshetra itself. The 90,000 souls gathered are not mere spectators — they are celestial beings, apsaras, and devas, gathered to witness a confrontation written in the stars.

## The Warriors Stand

**Virat Kohli**, avatar of Arjuna himself, stands at the crease. His bat — the legendary Gandiva — glows with the fire of a hundred centuries. His eyes, focused like Arjuna's during the Chakravyuha, see only the ball. Nothing else exists. His cover drive is his Brahmastra, his pull shot his Sudarshana Chakra.

Charging in from the pavilion end comes **Jasprit Bumrah**, blessed by Vayu the Wind God himself. His run-up is the dance of Shiva — Tandava in motion. His yorker, the Vajra of Indra, has shattered stumps across all three worlds. His slower ball is Maya — the cosmic illusion that deceives even the gods.

## The Celestial Clash

The first delivery whistles through like Rama's arrow aimed at Lanka. Kohli's bat comes down in a flash — a straight drive that parts the field like the ocean before Rama's army. The ball races to the boundary as thunder echoes through the heavens. Lord Brahma himself pauses his creation to watch this magnificent display.

Bumrah returns, unfazed. Like Ravana rising after each blow, he loads another thunderbolt. The bouncer rises like Hanuman leaping toward the sun. Kohli, channeling the wisdom of Krishna on the battlefield, ducks beneath it with the grace of a celestial dancer.

## The Dharma of Cricket

And so the eternal battle continues — bat against ball, warrior against warrior, dharma against adharma. In every boundary lies the lesson of courage. In every dot ball, the teaching of patience. The cricket field is no different from Kurukshetra, and every player walks the path of their own dharma.

*"Karmanye vadhikaraste, Ma phaleshu kadachan"* — Focus on the action, not the fruit. This is the eternal lesson, whether on the battlefield of Lanka or the green fields of the MCG.`;
  }

  if (prompt.includes("strategy") || prompt.includes("captain")) {
    return `## Situation Assessment

India at 187/4 in 16.3 overs is in a commanding position. With Virat Kohli still at the crease and 3.3 overs remaining, the target should be 210+. The current run rate of 11.33 is excellent, but the death overs will bring Australia's best bowlers.

## Immediate Recommendation

**Keep Kohli on strike for Pat Cummins.** The matchup data shows Kohli averages 45+ against right-arm fast in the death overs. He's seeing the ball well — the six over long-on confirms his timing is locked in.

## Field Placement Analysis

Cummins should go with:
- **Deep fine leg + Deep square leg** — Protecting the leg side boundary
- **Long-off + Long-on** — Cutting off the straight hits
- **Third man back** — Kohli loves the late cut against pace
- **Point in the ring** — For the singles

## Bowling Strategy

- Cummins should target **off-stump yorkers** — Kohli's weakness zone in the death
- Mix in **slower bouncers** every 3rd ball — disrupt the rhythm
- **NO short balls** on leg stump — that's Kohli's scoring zone
- Consider bringing **Adam Zampa** for one surprise over — left-right combo disruption

## The Bold Move

Bring in a **part-timer for one over** to break Kohli's rhythm. Sometimes the unexpected is the best strategy. Kohli often struggles against medium-pace dobbers who give him nothing to hit.`;
  }

  if (prompt.includes("meme") || prompt.includes("viral")) {
    return `## Meme Caption
"When Kohli hits a six and you look at your friend who said 'Kohli is finished'"
*[Insert Drake meme — rejecting 'Kohli is finished era' / accepting 'King is back era']*

## Twitter Post
kohli just hit that six and somewhere in australia, a grown man is crying into his vegemite. the king doesn't retire, he reloads. 187/4 and counting. #INDvAUS #ViratKohli

## Instagram Story Text
KOHLI MODE: ACTIVATED
That six had ZERO respect for gravity
187/4 | 16.3 overs | Chase THIS

## Reel Script (15 sec)
*[Slow motion of six]* 
"They said he was done..."
*[Cut to crowd going wild]*
"They said his time was over..."
*[Cut to Kohli's celebration]*
"But legends don't fade... they RELOAD"
*[Bass drop — score flashes: 187/4]*

## Fan Reactions

**Indian Uncle:** "Dekho beta, ye hai cricket! When I was young, Sachin used to... actually forget Sachin, KOHLI IS THE GOAT!"

**Gen Z Fan:** "bro that six was literally giving main character energy no cap. kohli said ratio to the entire australian team im deceased"

**Cricket Expert:** "Exceptional shot selection. Kohli identified the length early, got into position, and dispatched it with clinical precision. The wrist position at impact was textbook."`;
  }

  if (prompt.includes("fantasy")) {
    return `## Dream XI Recommendation

### Batsmen (4)
1. **Virat Kohli** — Current form is scorching. 187/4 situation shows he's in the zone.
2. **Rohit Sharma** — The captain advantage + he loves MCG conditions.
3. **Suryakumar Yadav** — T20 specialist, 360-degree scoring ability.
4. **Babar Azam** — Consistent scorer, elegant technique.

### All-Rounders (3)  
5. **Ben Stokes** — Impact player who can swing games with bat OR ball.
6. **Hardik Pandya** — Pace + power hitting in death overs = double points.
7. **Rashid Khan** — Economy rate maestro + handy lower-order bat.

### Bowlers (3)
8. **Jasprit Bumrah** — Death bowling specialist, expect 2-3 wickets.
9. **Pat Cummins** — Australian conditions expert, consistent wicket-taker.
10. **Trent Boult** — New ball swing king, powerplay wickets likely.

### Wicket-keeper (1)
11. **MS Dhoni** — Okay he's retired, but in our fantasy world, Thala for a reason.

## Captain Pick: Virat Kohli (2x)
Current form + MCG record + death over hitting = MAXIMUM POINTS

## Vice Captain: Jasprit Bumrah (1.5x)
Death bowling mastery + dot ball bonus + likely 3+ wickets

## Differential Pick: Rashid Khan
Low ownership, but his economy rate in T20s is unmatched. Could be the sneaky points machine.`;
  }

  return `## The Stage is Set

Under the blazing lights of the Melbourne Cricket Ground, 90,000 hearts beat as one. India, magnificent India, stand at 187 for 4 with 3.3 overs remaining in this T20 clash against Australia.

At the crease stands the indomitable **Virat Kohli**, his blade singing songs of centuries past. Every muscle tensed, every nerve alive, he watches Pat Cummins steam in from the Pavilion End. The air crackles with anticipation.

The last over told the story: a single, a boundary that raced like a tracer bullet to the cover fence, a dot ball that built tension like a drumroll, and then — THE SIX. Oh, what a six! Over long-on, into the second tier, into cricket immortality. The MCG erupted. Children screamed. Grown men wept.

## The Battle Intensifies

Cummins, the Australian captain, wipes sweat from his brow. His figures read 3.3-0-38-1, but those numbers don't capture the war he's fighting. Every delivery is a chess move, every ball a question that demands an answer. And right now, Kohli has ALL the answers.

The partnership between Kohli and Suryakumar Yadav has yielded 67 runs off just 38 balls — a brutal, beautiful assault that has turned this match on its head. India's eyes are on 210, and with these two warriors at the crease, even 220 isn't impossible.

## What Happens Next

The cricketing world holds its breath. The next 21 balls will write history. Will Kohli reach his fifty? Will Cummins find the breakthrough? Will the MCG witness something we'll talk about for decades?

Stay tuned. The best is yet to come.`;
}
