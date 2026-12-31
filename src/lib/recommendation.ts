import { CATEGORIES, FULL_POOL, type ContentItem } from './gameData';

export const CLASS_SEED = 2026;
export const CHOICES = 10;
export const FEED_SIZE = 16;
export const TOP_SIZE = 8;
export const PER_TOPIC = 4;
export const CANDIDATE_SIZE = PER_TOPIC * Object.keys(CATEGORIES).length;

// Shuffle once per lesson, independently of all choices. The final round
// is held out to show what would be recommended after the tenth choice.
export function buildRounds(seed: number) {
  let state = seed;
  function shuffle<T>(input: T[]) {
    const items = input.slice();
    for (let i = items.length - 1; i > 0; i--) {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      const j = Math.floor((state / 2 ** 32) * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  const topics = Object.keys(CATEGORIES).map(cat => {
    const cards = FULL_POOL.filter(card => card.cat === cat);
    if (cards.length < PER_TOPIC * (CHOICES + 1)) {
      throw new Error(`Not enough cards for ${cat}`);
    }
    return shuffle(cards);
  });
  return Array.from({ length: CHOICES + 1 }, (_, round) =>
    shuffle(topics).flatMap(cards => cards.slice(round * PER_TOPIC, (round + 1) * PER_TOPIC))
  );
}

export function countTopics(cards: readonly ContentItem[]) {
  const counts: Record<string, number> = {};
  for (const card of cards) counts[card.cat] = (counts[card.cat] ?? 0) + 1;
  return counts;
}

// Each topic starts with one vote. Successive cards from the same topic
// receive 1, 1/2, 1/3 and 1/4 of its votes. Equal scores favor more votes,
// then stable sort retains the seeded topic order.
export function rankFeed(candidates: readonly ContentItem[], history: readonly ContentItem[]) {
  const counts = countTopics(history);
  const seen: Record<string, number> = {};
  return candidates.map(card => {
    const votes = 1 + (counts[card.cat] ?? 0);
    const position = (seen[card.cat] ?? 0) + 1;
    seen[card.cat] = position;
    return { card, votes, score: votes / position };
  })
    .sort((a, b) => b.score - a.score || b.votes - a.votes)
    .slice(0, FEED_SIZE)
    .map(({ card }) => card);
}

const rounds = buildRounds(CLASS_SEED);

export function compareFeeds(history: readonly ContentItem[]) {
  const candidates = rounds[history.length];
  return {
    before: rankFeed(candidates, []),
    after: rankFeed(candidates, history),
  };
}

export type FeedComparison = ReturnType<typeof compareFeeds>;

export function topTopicCount(cards: readonly ContentItem[]) {
  return new Set(cards.slice(0, TOP_SIZE).map(card => card.cat)).size;
}
