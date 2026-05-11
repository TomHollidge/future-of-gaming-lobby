# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint (flat config, no args needed)
npm start        # Serve production build
```

No test framework is configured.

## Environment Variables

Required in `.env.local` for AI features (app works without them using fallbacks):

- `GOOGLE_AI_API_KEY` — Gemini 2.0 Flash for lobby personalization
- `ELEVENLABS_API_KEY` — Text-to-speech narration
- `ELEVENLABS_VOICE_ID` — Optional, defaults to `21m00Tcm4TlvDq8ikWAM`

## Architecture

**Next.js 16 App Router** with React 19, Tailwind CSS 4, Framer Motion.

This is a demo/workshop app — an AI-powered iGaming casino lobby for the fictional brand "LUXBET". It showcases AI personalization, voice narration, and future concept prototypes. All components include a "not a real gambling product" disclaimer.

### Routes

- `/` — Landing page with navigation to Today/Tomorrow sections
- `/today` — Production-ready AI features: personalized lobby, voice narration, AI banners
- `/tomorrow` — Future concepts: TikTok-style discovery, 3D lobbies, AI concierge, adaptive themes

### API Routes

- `POST /api/personalize` — Sends game catalog + user prompt to Gemini, returns 3 personalized sections. Falls back to `FALLBACK_SCENARIOS` from constants when API key is missing or on error.
- `POST /api/narrate` — Sends game description to ElevenLabs TTS, returns audio/mpeg stream. In-memory cache keyed by gameId.

### Data Flow

Personalization: `PersonalizationPanel` collects user prompt → POST `/api/personalize` → Gemini selects/orders games from catalog → parent page updates `sections` state → `GameSwimlane` components re-render.

Narration: `GameCard` hover (800ms delay) → POST `/api/narrate` → audio plays inline.

### Key Data

- `src/data/games.ts` — Fixed catalog of 12 game titles with metadata (RTP, volatility, tags, category). All game IDs referenced in API responses must exist here.
- `src/lib/constants.ts` — Brand config, nav links, jackpot values, 3 fallback personalization scenarios.
- `src/lib/types.ts` — TypeScript interfaces: `Game`, `LobbySection`, `PersonalizationResponse`, `NarrationRequest`, `RecentWin`.

### Components

Organized by section under `src/components/`:
- `layout/` — `DemoNavbar`, `AiBadge`
- `today/` — Game cards, swimlanes, preview modal, personalization panel, hero banner, jackpot ticker
- `tomorrow/` — TikTok discovery, 3D lobby, AI concierge, adaptive theme, vision timeline

### Styling

Dark casino theme using CSS custom properties in `globals.css`. Key tokens: `--color-neon-purple` (#a855f7), `--color-casino-gold` (#f59e0b). Fonts: Cinzel (headings), Inter (body). Tailwind 4 with `@theme inline` for custom tokens.

### Patterns

- All interactive components are client components (`"use client"`)
- No global state — local `useState` with callback props for parent-child communication
- AI features degrade gracefully: fallback scenarios when API keys are missing, error boundaries on API failures
- Framer Motion handles all animations (staggered reveals, drag gestures, modal transitions)
- Path alias: `@/*` → `./src/*`
