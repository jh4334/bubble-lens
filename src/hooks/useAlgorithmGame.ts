import { useState, useMemo, useCallback } from 'react';
import { ContentItem, CATEGORIES, FULL_POOL } from '@/lib/gameData';

type GameState = 'intro' | 'playing' | 'finished';

interface Persona {
  title: string;
  desc: string;
  type: string;
  subType: string;
}

export const useAlgorithmGame = () => {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [clicks, setClicks] = useState(0);
  const [history, setHistory] = useState<ContentItem[]>([]);
  const [feed, setFeed] = useState<ContentItem[]>([]);
  const [seenIds, setSeenIds] = useState<Set<number>>(new Set());
  const [weights, setWeights] = useState<Record<string, number>>({});

  // Generate balanced feed - 2 items per category
  const generateFeed = useCallback((currentSeenIds: Set<number>) => {
    const nextFeed: ContentItem[] = [];
    const newPageIds: number[] = [];

    Object.values(CATEGORIES).forEach(cat => {
      const catItems = FULL_POOL.filter(
        item => item.cat === cat.id && !currentSeenIds.has(item.id)
      );
      
      const shuffled = catItems.sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, 2);
      
      selected.forEach(item => {
        nextFeed.push(item);
        newPageIds.push(item.id);
      });
    });

    const finalFeed = nextFeed.sort(() => Math.random() - 0.5);

    setSeenIds(prev => {
      const next = new Set(prev);
      newPageIds.forEach(id => next.add(id));
      return next;
    });

    setFeed(finalFeed);
  }, []);

  // Start game
  const startGame = useCallback(() => {
    setGameState('playing');
    setClicks(0);
    setHistory([]);
    setSeenIds(new Set());
    
    const initialWeights: Record<string, number> = {};
    Object.keys(CATEGORIES).forEach(key => initialWeights[key] = 1.0);
    setWeights(initialWeights);
    
    generateFeed(new Set());
  }, [generateFeed]);

  // Handle card click
  const handleCardClick = useCallback((item: ContentItem) => {
    if (clicks >= 10) return;

    const newHistory = [...history, item];
    setHistory(newHistory);
    
    const newClicks = clicks + 1;
    setClicks(newClicks);

    // Update internal weights
    setWeights(prev => ({
      ...prev,
      [item.cat]: (prev[item.cat] || 1) + 1.0
    }));

    if (newClicks < 10) {
      generateFeed(seenIds);
    } else {
      setTimeout(() => setGameState('finished'), 500);
    }
  }, [clicks, history, seenIds, generateFeed]);

  // Generate persona based on history
  const getPersona = useCallback((): Persona | null => {
    if (history.length === 0) return null;

    const counts: Record<string, number> = {};
    Object.keys(CATEGORIES).forEach(k => counts[k] = 0);
    history.forEach(item => counts[item.cat]++);

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const primaryKey = sorted[0][0];
    const secondaryKey = sorted[1][1] > 0 ? sorted[1][0] : primaryKey;

    const primary = CATEGORIES[primaryKey];
    const secondary = CATEGORIES[secondaryKey];

    let title = "";
    let desc = "";

    if (counts[primaryKey] >= 6) {
      title = `진성 ${primary.noun}`;
      desc = `공정한 선택지 속에서도 당신의 손은 ${primary.label}만을 찾았습니다. 확고한 취향은 좋지만, 정보 편식의 위험이 있습니다.`;
    } else if (counts[primaryKey] <= 2) {
      title = "우유부단한 탐험가";
      desc = "모든 분야를 조금씩 맛보셨군요! 알고리즘이 당신을 분류하기 어려워합니다. 매우 드문 유형입니다.";
      return { title, desc, type: primaryKey, subType: secondaryKey };
    } else if (primaryKey === secondaryKey) {
      title = `${primary.adj} ${primary.noun}`;
      desc = `${primary.label} 분야에 가장 큰 관심을 보이셨습니다. 알고리즘은 이제 당신에게 이 분야의 광고를 집중적으로 노출할 것입니다.`;
    } else {
      title = `${secondary.adj} ${primary.noun}`;
      desc = `${primary.label}와 ${secondary.label}에 관심이 많으시군요. 두 분야의 결합된 정보가 당신의 피드를 채울 것입니다.`;
    }

    return { title, desc, type: primaryKey, subType: secondaryKey };
  }, [history]);

  const persona = useMemo(
    () => gameState === 'finished' ? getPersona() : null, 
    [gameState, getPersona]
  );

  return {
    gameState,
    clicks,
    history,
    feed,
    persona,
    startGame,
    handleCardClick,
  };
};
