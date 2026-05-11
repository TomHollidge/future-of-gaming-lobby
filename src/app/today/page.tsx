"use client";

import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DemoNavbar from "@/components/layout/DemoNavbar";
import JackpotTicker from "@/components/today/JackpotTicker";
import HeroBanner from "@/components/today/HeroBanner";
import PersonalizationPanel from "@/components/today/PersonalizationPanel";
import CategoryFilter from "@/components/today/CategoryFilter";
import GameSwimlane from "@/components/today/GameSwimlane";
import VoiceNarration from "@/components/today/VoiceNarration";
import GamePreviewModal from "@/components/today/GamePreviewModal";
import RecentWinsFeed from "@/components/today/RecentWinsFeed";
import LobbyMusicPlayer from "@/components/today/LobbyMusicPlayer";
import AssetGeneratorPanel from "@/components/today/AssetGeneratorPanel";
import AiBadge from "@/components/layout/AiBadge";
import NpcGuide from "@/components/shared/NpcGuide";
import { defaultSections, getGamesByIds, games } from "@/data/games";
import { Game, GameCategory, LobbySection, PersonalizationResponse } from "@/lib/types";

export default function TodayPage() {
  const [sections, setSections] = useState<LobbySection[]>(defaultSections);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isPersonalized, setIsPersonalized] = useState(false);
  const [activeCategory, setActiveCategory] = useState<GameCategory | "all">("all");

  const handlePersonalize = useCallback(
    (response: PersonalizationResponse) => {
      const newSections: LobbySection[] = response.sections.map(
        (section, i) => ({
          id: `personalized-${i}`,
          title: section.title,
          subtitle: section.subtitle,
          gameIds: section.gameIds,
        })
      );
      setSections(newSections);
      setIsPersonalized(true);
    },
    []
  );

  const handleReset = useCallback(() => {
    setSections(defaultSections);
    setIsPersonalized(false);
  }, []);

  // Filter sections by category
  const filteredSections = useMemo(() => {
    if (activeCategory === "all") return sections;

    // Build a set of game IDs that match the active category
    const categoryGameIds = new Set(
      games.filter((g) => g.category === activeCategory).map((g) => g.id)
    );

    return sections
      .map((section) => ({
        ...section,
        gameIds: section.gameIds.filter((id) => categoryGameIds.has(id)),
      }))
      .filter((section) => section.gameIds.length > 0);
  }, [sections, activeCategory]);

  return (
    <>
      <DemoNavbar />

      <main className="pt-16 pb-20 space-y-8">
        {/* Jackpot ticker */}
        <JackpotTicker />

        {/* Hero banner carousel */}
        <HeroBanner />

        {/* AI Personalization — headline feature */}
        <PersonalizationPanel
          onPersonalize={handlePersonalize}
          onReset={handleReset}
        />

        {/* Category filter — hidden when personalization is active */}
        <CategoryFilter
          activeCategory={activeCategory}
          onChange={setActiveCategory}
          hidden={isPersonalized}
        />

        {/* Voice narration hint */}
        <VoiceNarration />

        {/* Game swimlanes */}
        <div className="space-y-8">
          <AnimatePresence mode="wait">
            {filteredSections.map((section) => {
              const sectionGames = getGamesByIds(section.gameIds);
              if (sectionGames.length === 0) return null;
              return (
                <motion.div
                  key={section.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <GameSwimlane
                    title={section.title}
                    subtitle={section.subtitle}
                    games={sectionGames}
                    onGameClick={setSelectedGame}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Narration badge */}
        <div className="px-4 sm:px-6 flex gap-3">
          <AiBadge tool="ElevenLabs" label="Voice narration on hover" />
          <AiBadge tool="Gemini" label="AI-generated thumbnails" />
        </div>

        {/* Recent wins marquee */}
        <RecentWinsFeed />
      </main>

      {/* Game preview modal */}
      <GamePreviewModal
        game={selectedGame}
        onClose={() => setSelectedGame(null)}
      />

      {/* Fixed music player */}
      <LobbyMusicPlayer />

      {/* Asset generator panel */}
      <AssetGeneratorPanel />

      {/* NPC guide */}
      <NpcGuide />
    </>
  );
}
