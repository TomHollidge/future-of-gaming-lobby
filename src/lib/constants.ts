export const BRAND = {
  name: "LUXBET",
  tagline: "AI-Powered Gaming Experience",
} as const;

export const NAV_LINKS = [
  { label: "Today", href: "/today" },
  { label: "Tomorrow", href: "/tomorrow" },
] as const;

export const ELEVENLABS_VOICE_ID =
  process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM";

export const JACKPOTS = {
  mega: { label: "Mega Jackpot", base: 2_847_392.47, rate: 0.73 },
  major: { label: "Major Jackpot", base: 148_291.83, rate: 0.31 },
  minor: { label: "Minor Jackpot", base: 4_872.19, rate: 0.08 },
} as const;

export const FALLBACK_SCENARIOS = [
  {
    label: "🗡️ Adventure Lover",
    prompt: "I love adventure and mythology themed games with big wins",
    response: {
      greeting:
        "Ready for an epic quest? I've curated a mythological adventure for you!",
      sections: [
        {
          title: "Epic Adventures",
          subtitle: "Mythological quests with massive win potential",
          gameIds: [
            "gates-of-olympus",
            "book-of-dead",
            "gonzos-quest",
            "dead-or-alive-2",
          ],
        },
        {
          title: "High-Risk Thrills",
          subtitle: "Crash games and instant action for the brave",
          gameIds: [
            "aviator",
            "spaceman",
            "cash-or-crash",
            "mines",
          ],
        },
        {
          title: "Hidden Gems",
          subtitle: "Discover your next favorite game",
          gameIds: [
            "crazy-time",
            "plinko",
            "buffalo-king",
            "jammin-jars",
          ],
        },
      ],
    },
  },
  {
    label: "🎰 Casual Player",
    prompt: "Something fun and relaxing, not too intense",
    response: {
      greeting:
        "Time to unwind! Here are some fun, easy-going games to enjoy at your pace.",
      sections: [
        {
          title: "Chill & Spin",
          subtitle: "Relaxing games with frequent small wins",
          gameIds: [
            "starburst",
            "plinko",
            "hi-lo",
            "fire-joker",
          ],
        },
        {
          title: "Game Show Fun",
          subtitle: "Live entertainment at its best",
          gameIds: [
            "monopoly-live",
            "crazy-time",
            "funky-time",
            "lightning-roulette",
          ],
        },
        {
          title: "Quick & Easy",
          subtitle: "Instant entertainment, instant rewards",
          gameIds: [
            "mines",
            "sweet-bonanza",
            "jammin-jars",
            "classic-blackjack",
          ],
        },
      ],
    },
  },
  {
    label: "💎 High Roller",
    prompt: "I want premium high-stakes games with the best jackpots",
    response: {
      greeting:
        "Welcome to the VIP lounge. Only the highest stakes and biggest jackpots for you.",
      sections: [
        {
          title: "VIP Jackpots",
          subtitle: "Progressive jackpots worth millions",
          gameIds: [
            "mega-moolah",
            "gates-of-olympus",
            "buffalo-king",
            "aviator",
          ],
        },
        {
          title: "Premium Live Tables",
          subtitle: "The most exclusive live dealer experiences",
          gameIds: [
            "lightning-roulette",
            "lightning-blackjack",
            "immersive-roulette",
            "speed-baccarat",
          ],
        },
        {
          title: "High Volatility Elite",
          subtitle: "Maximum risk, maximum reward",
          gameIds: [
            "spaceman",
            "crazy-time",
            "dead-or-alive-2",
            "reactoonz",
          ],
        },
      ],
    },
  },
] as const;
