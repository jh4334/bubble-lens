import { useState } from 'react';
import type { ContentItem } from '@/lib/gameData';
import { CHOICES, compareFeeds } from '@/lib/recommendation';

export const useAlgorithmGame = () => {
  const [history, setHistory] = useState<ContentItem[] | null>(null);
  const comparison = compareFeeds(history ?? []);

  const startGame = () => setHistory([]);
  const handleCardClick = (item: ContentItem) => {
    if (!history || history.length >= CHOICES) return;
    if (!comparison.before.includes(item) && !comparison.after.includes(item)) return;
    // Accept either comparison view, but only one choice from this round.
    setHistory(current => current === history ? [...history, item] : current);
  };

  return {
    gameState: !history ? 'intro' : history.length === CHOICES ? 'finished' : 'playing',
    history: history ?? [],
    comparison,
    startGame,
    handleCardClick,
  };
};
