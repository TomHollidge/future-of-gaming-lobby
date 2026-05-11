import { Game, LobbySection, RecentWin } from "@/lib/types";

export const games: Game[] = [
  // ═══ SLOTS ═══
  {
    id: "gates-of-olympus",
    name: "Gates of Olympus",
    provider: "Pragmatic Play",
    category: "slots",
    tags: ["mythology", "ancient", "high-volatility"],
    rtp: 96.5,
    volatility: "high",
    thumbnail: "/images/games/gates-of-olympus.webp",
    videoPreview: "/video/game-previews/gates-of-olympus.mp4",
    themeMusic: "/audio/game-themes/ancient.mp3",
    description:
      "Ascend Mount Olympus where Zeus hurls thunderbolts and multipliers rain from the heavens. Cascading wins build to divine 500x multipliers in this mythological masterpiece.",
    jackpot: 287_450,
  },
  {
    id: "sweet-bonanza",
    name: "Sweet Bonanza",
    provider: "Pragmatic Play",
    category: "slots",
    tags: ["candy", "casual", "tumble"],
    rtp: 96.48,
    volatility: "high",
    thumbnail: "/images/games/sweet-bonanza.webp",
    videoPreview: "/video/game-previews/sweet-bonanza.mp4",
    description:
      "A candy-coated wonderland where lollipops and fruit cascade down the reels. Tumble mechanics mean wins keep falling, and rainbow bombs multiply everything up to 100x.",
  },
  {
    id: "book-of-dead",
    name: "Book of Dead",
    provider: "Play'n GO",
    category: "slots",
    tags: ["egypt", "adventure", "ancient"],
    rtp: 96.21,
    volatility: "high",
    thumbnail: "/images/games/book-of-dead.webp",
    videoPreview: "/video/game-previews/book-of-dead.mp4",
    themeMusic: "/audio/game-themes/ancient.mp3",
    description:
      "Join Rich Wilde on a perilous expedition through Egyptian tombs. The sacred Book of Dead unlocks expanding symbols in free spins, filling entire reels with treasure.",
  },
  {
    id: "starburst",
    name: "Starburst",
    provider: "NetEnt",
    category: "slots",
    tags: ["cosmic", "classic", "gems"],
    rtp: 96.09,
    volatility: "low",
    thumbnail: "/images/games/starburst.webp",
    description:
      "The undisputed king of slots. Dazzling gems explode across both directions while expanding wilds trigger re-spins in this cosmic spectacle of light and sound.",
  },
  {
    id: "gonzos-quest",
    name: "Gonzo's Quest",
    provider: "NetEnt",
    category: "slots",
    tags: ["adventure", "avalanche", "ancient"],
    rtp: 95.97,
    volatility: "medium",
    thumbnail: "/images/games/gonzos-quest.webp",
    videoPreview: "/video/game-previews/gonzos-quest.mp4",
    themeMusic: "/audio/game-themes/adventure.mp3",
    description:
      "Follow the eccentric conquistador Gonzo through Amazonian ruins. Avalanche reels crush and crumble, building multipliers up to 15x on consecutive wins.",
  },
  {
    id: "mega-moolah",
    name: "Mega Moolah",
    provider: "Microgaming",
    category: "jackpot",
    tags: ["safari", "progressive", "jackpot"],
    rtp: 88.12,
    volatility: "medium",
    thumbnail: "/images/games/mega-moolah.webp",
    description:
      "The legendary Millionaire Maker. This African safari slot has paid out over €1 billion in progressive jackpots, with the Mega wheel capable of life-changing wins at any moment.",
    jackpot: 14_283_947,
  },
  {
    id: "reactoonz",
    name: "Reactoonz",
    provider: "Play'n GO",
    category: "slots",
    tags: ["alien", "cluster", "cascade"],
    rtp: 96.51,
    volatility: "high",
    thumbnail: "/images/games/reactoonz.webp",
    description:
      "Quirky alien creatures cluster together on a 7x7 grid. Chain reactions trigger quantum features — Demolition, Alteration, and the mighty Gargantoon that dominates the grid.",
  },
  {
    id: "dead-or-alive-2",
    name: "Dead or Alive 2",
    provider: "NetEnt",
    category: "slots",
    tags: ["western", "high-volatility", "adventure"],
    rtp: 96.8,
    volatility: "high",
    thumbnail: "/images/games/dead-or-alive-2.webp",
    videoPreview: "/video/game-previews/dead-or-alive-2.mp4",
    description:
      "Ride into the Wild West where outlaws and bounty hunters clash. Three free spin modes including the legendary High Noon Saloon with sticky wilds and 2x multipliers.",
  },
  {
    id: "fire-joker",
    name: "Fire Joker",
    provider: "Play'n GO",
    category: "slots",
    tags: ["classic", "fruit", "retro"],
    rtp: 96.15,
    volatility: "low",
    thumbnail: "/images/games/fire-joker.webp",
    description:
      "A sizzling 3-reel classic that burns with modern flair. The Respin of Fire gives second chances, while the Wheel of Multipliers can boost wins up to 10x.",
  },
  {
    id: "buffalo-king",
    name: "Buffalo King Megaways",
    provider: "Pragmatic Play",
    category: "slots",
    tags: ["wildlife", "megaways", "nature"],
    rtp: 96.52,
    volatility: "high",
    thumbnail: "/images/games/buffalo-king.webp",
    description:
      "Thundering herds stampede across 200,704 Megaways. Free spins stack unlimited multipliers as eagles soar and wolves howl across the vast American frontier.",
    jackpot: 523_100,
  },
  {
    id: "jammin-jars",
    name: "Jammin' Jars",
    provider: "Push Gaming",
    category: "slots",
    tags: ["fruit", "cluster", "fun"],
    rtp: 96.83,
    volatility: "high",
    thumbnail: "/images/games/jammin-jars.webp",
    description:
      "Funky fruit preserves bounce and groove on an 8x8 grid. Jam jar wilds collect multipliers as they move, building toward explosive cluster wins that fill the screen.",
  },

  // ═══ CRASH ═══
  {
    id: "aviator",
    name: "Aviator",
    provider: "Spribe",
    category: "crash",
    tags: ["crash", "multiplier", "social"],
    rtp: 97.0,
    volatility: "high",
    thumbnail: "/images/games/aviator.webp",
    description:
      "Watch the plane climb higher and higher — cash out before it flies away! A social multiplier game where timing is everything and every round is a new adrenaline rush.",
  },
  {
    id: "spaceman",
    name: "Spaceman",
    provider: "Pragmatic Play",
    category: "crash",
    tags: ["crash", "space", "multiplier"],
    rtp: 96.5,
    volatility: "high",
    thumbnail: "/images/games/spaceman.webp",
    description:
      "Launch into orbit with Spaceman as the multiplier climbs through the cosmos. Cash out at the perfect moment or watch your bet vanish into the void of space.",
  },
  {
    id: "cash-or-crash",
    name: "Cash or Crash",
    provider: "Evolution",
    category: "crash",
    tags: ["crash", "live", "blimp"],
    rtp: 99.59,
    volatility: "medium",
    thumbnail: "/images/games/cash-or-crash.webp",
    description:
      "Rise aboard a golden blimp in this live game show hybrid. Green balls keep you climbing, red balls end the ride — will you cash out or push for the 50,000x summit?",
  },

  // ═══ GAME SHOWS ═══
  {
    id: "crazy-time",
    name: "Crazy Time",
    provider: "Evolution",
    category: "gameshow",
    tags: ["gameshow", "live", "wheel", "multiplier"],
    rtp: 96.08,
    volatility: "high",
    thumbnail: "/images/games/crazy-time.webp",
    description:
      "The ultimate live game show experience with a giant money wheel and four bonus rounds. Pachinko, Cash Hunt, Coin Flip, and the legendary Crazy Time bonus with up to 25,000x.",
  },
  {
    id: "funky-time",
    name: "Funky Time",
    provider: "Evolution",
    category: "gameshow",
    tags: ["gameshow", "live", "disco", "retro"],
    rtp: 95.49,
    volatility: "high",
    thumbnail: "/images/games/funky-time.webp",
    description:
      "Step into a groovy 70s disco game show. Dance your way through four funky bonus rounds with DJ Mr. Funky spinning the wheel for multipliers up to 10,000x.",
  },
  {
    id: "monopoly-live",
    name: "Monopoly Live",
    provider: "Evolution",
    category: "gameshow",
    tags: ["gameshow", "live", "board-game", "classic"],
    rtp: 96.23,
    volatility: "medium",
    thumbnail: "/images/games/monopoly-live.webp",
    description:
      "The classic board game meets live entertainment. Mr. Monopoly guides you through an augmented reality bonus round where every roll of the dice builds your multiplier fortune.",
  },

  // ═══ LIVE CASINO ═══
  {
    id: "lightning-roulette",
    name: "Lightning Roulette",
    provider: "Evolution",
    category: "live",
    tags: ["roulette", "live-dealer", "multiplier"],
    rtp: 97.3,
    volatility: "medium",
    thumbnail: "/images/games/lightning-roulette.webp",
    description:
      "Evolution's electrifying twist on roulette. Lightning strikes random numbers each round, supercharging them with multipliers up to 500x for heart-stopping straight-up wins.",
  },
  {
    id: "lightning-blackjack",
    name: "Lightning Blackjack",
    provider: "Evolution",
    category: "live",
    tags: ["blackjack", "live-dealer", "multiplier", "cards"],
    rtp: 99.56,
    volatility: "low",
    thumbnail: "/images/games/lightning-blackjack.webp",
    description:
      "Classic blackjack electrified with random multipliers on every hand. Lightning strikes winning hands with multipliers up to 25x, turning standard wins into shocking payouts.",
  },
  {
    id: "immersive-roulette",
    name: "Immersive Roulette",
    provider: "Evolution",
    category: "live",
    tags: ["roulette", "live-dealer", "cinematic"],
    rtp: 97.3,
    volatility: "medium",
    thumbnail: "/images/games/immersive-roulette.webp",
    description:
      "Experience roulette like never before with multi-angle HD cameras and slow-motion replays. Watch the ball dance across the wheel in cinematic detail as anticipation builds.",
  },
  {
    id: "speed-baccarat",
    name: "Speed Baccarat",
    provider: "Evolution",
    category: "live",
    tags: ["baccarat", "live-dealer", "fast-paced", "cards"],
    rtp: 98.94,
    volatility: "low",
    thumbnail: "/images/games/speed-baccarat.webp",
    description:
      "The elegant card game at breakneck speed — each round completes in just 27 seconds. Rapid-fire Player vs Banker action for those who crave non-stop live casino thrills.",
  },

  // ═══ INSTANT WIN ═══
  {
    id: "mines",
    name: "Mines",
    provider: "Spribe",
    category: "instant",
    tags: ["instant", "strategy", "grid"],
    rtp: 97.0,
    volatility: "high",
    thumbnail: "/images/games/mines.webp",
    description:
      "Navigate a 5x5 grid avoiding hidden mines. Each safe tile increases your multiplier — but one wrong click and it's game over. How far will you push your luck?",
  },
  {
    id: "plinko",
    name: "Plinko",
    provider: "Spribe",
    category: "instant",
    tags: ["instant", "casual", "physics"],
    rtp: 97.0,
    volatility: "medium",
    thumbnail: "/images/games/plinko.webp",
    description:
      "Drop the ball and watch it bounce through a field of pegs. Each bounce is pure physics chaos, leading to multipliers from 0.2x to 1,000x at the bottom.",
  },
  {
    id: "hi-lo",
    name: "Hi-Lo",
    provider: "Playtech",
    category: "instant",
    tags: ["instant", "cards", "prediction"],
    rtp: 96.0,
    volatility: "low",
    thumbnail: "/images/games/hi-lo.webp",
    description:
      "Simple yet addictive — predict whether the next card is higher or lower. Build your multiplier with each correct guess in this classic card prediction game.",
  },

  // ═══ TABLE GAMES ═══
  {
    id: "classic-blackjack",
    name: "Classic Blackjack",
    provider: "NetEnt",
    category: "table",
    tags: ["blackjack", "cards", "strategy", "classic"],
    rtp: 99.5,
    volatility: "low",
    thumbnail: "/images/games/classic-blackjack.webp",
    description:
      "The quintessential casino card game rendered in pristine detail. Split, double down, and aim for 21 in this perfectly balanced digital blackjack experience.",
  },
  {
    id: "european-roulette",
    name: "European Roulette",
    provider: "NetEnt",
    category: "table",
    tags: ["roulette", "classic", "strategy"],
    rtp: 97.3,
    volatility: "medium",
    thumbnail: "/images/games/european-roulette.webp",
    description:
      "The single-zero wheel that gives players the best odds. Inside bets, outside bets, and neighbour bets — all the classic roulette action with a premium digital finish.",
  },
];

export const defaultSections: LobbySection[] = [
  {
    id: "trending",
    title: "Trending Now",
    subtitle: "Hot picks across all categories",
    gameIds: [
      "crazy-time",
      "aviator",
      "gates-of-olympus",
      "lightning-roulette",
      "mines",
      "sweet-bonanza",
    ],
  },
  {
    id: "crash-instant",
    title: "Crash & Instant",
    subtitle: "Fast-paced action, instant results",
    gameIds: [
      "aviator",
      "spaceman",
      "cash-or-crash",
      "mines",
      "plinko",
      "hi-lo",
    ],
  },
  {
    id: "live-gameshow",
    title: "Live Casino & Game Shows",
    subtitle: "Real dealers, real excitement",
    gameIds: [
      "crazy-time",
      "lightning-roulette",
      "monopoly-live",
      "funky-time",
      "lightning-blackjack",
      "immersive-roulette",
    ],
  },
  {
    id: "popular-slots",
    title: "Popular Slots",
    subtitle: "Fan favorites that never get old",
    gameIds: [
      "gates-of-olympus",
      "sweet-bonanza",
      "starburst",
      "book-of-dead",
      "reactoonz",
      "dead-or-alive-2",
    ],
  },
  {
    id: "table-games",
    title: "Table Games",
    subtitle: "Classic casino elegance",
    gameIds: [
      "classic-blackjack",
      "european-roulette",
      "speed-baccarat",
      "lightning-blackjack",
    ],
  },
  {
    id: "jackpot-zone",
    title: "Jackpot Zone",
    subtitle: "Life-changing wins await",
    gameIds: [
      "mega-moolah",
      "buffalo-king",
      "gates-of-olympus",
      "gonzos-quest",
      "jammin-jars",
      "fire-joker",
    ],
  },
];

export const recentWins: RecentWin[] = [
  { player: "Alex M.", game: "Gates of Olympus", amount: 12_480, timestamp: "2 min ago" },
  { player: "Sarah K.", game: "Mega Moolah", amount: 287_350, timestamp: "5 min ago" },
  { player: "James R.", game: "Aviator", amount: 8_920, timestamp: "6 min ago" },
  { player: "Emma L.", game: "Lightning Roulette", amount: 18_900, timestamp: "8 min ago" },
  { player: "Chris P.", game: "Crazy Time", amount: 42_100, timestamp: "10 min ago" },
  { player: "Maria G.", game: "Mines", amount: 6_340, timestamp: "12 min ago" },
  { player: "David W.", game: "Book of Dead", amount: 52_800, timestamp: "15 min ago" },
  { player: "Sophie T.", game: "Spaceman", amount: 15_750, timestamp: "18 min ago" },
  { player: "Ryan B.", game: "Buffalo King", amount: 67_300, timestamp: "22 min ago" },
  { player: "Lisa H.", game: "Monopoly Live", amount: 23_400, timestamp: "25 min ago" },
];

export function getGameById(id: string): Game | undefined {
  return games.find((g) => g.id === id);
}

export function getGamesByIds(ids: string[]): Game[] {
  return ids.map((id) => getGameById(id)).filter(Boolean) as Game[];
}
