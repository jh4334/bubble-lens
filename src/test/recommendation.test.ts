import { describe, expect, it } from 'vitest';
import { CATEGORIES, type ContentItem } from '@/lib/gameData';
import {
  buildRounds, CHOICES, CLASS_SEED, compareFeeds, countTopics, FEED_SIZE,
  PER_TOPIC, rankFeed, topTopicCount,
} from '@/lib/recommendation';

const topics = Object.keys(CATEGORIES);
const rounds = buildRounds(CLASS_SEED);

describe('classroom recommendations', () => {
  it('deals reproducible, disjoint candidates through the held-out result round', () => {
    expect(buildRounds(CLASS_SEED)).toEqual(rounds);
    expect(buildRounds(CLASS_SEED + 1)[0]).not.toEqual(rounds[0]);
    expect(rounds).toHaveLength(CHOICES + 1);
    const cards = rounds.flat();
    expect(new Set(cards.map(card => card.id)).size).toBe(cards.length);
    expect(new Set(cards.map(card => card.title)).size).toBe(cards.length);
    for (const round of rounds) {
      expect(countTopics(round)).toEqual(Object.fromEntries(topics.map(cat => [cat, PER_TOPIC])));
      const baseline = rankFeed(round, []);
      expect(countTopics(baseline)).toEqual(Object.fromEntries(topics.map(cat => [cat, 2])));
      expect(topTopicCount(baseline)).toBe(8);
    }
    expect(compareFeeds([]).before).toEqual(compareFeeds([]).after);
  });

  it('changes the next order and exposure when only the chosen topic changes', () => {
    const [first, second] = compareFeeds([]).after;
    const a = compareFeeds([first]);
    const b = compareFeeds([second]);
    expect(a.before).toEqual(b.before);
    expect(a.after[0].cat).toBe(first.cat);
    expect(b.after[0].cat).toBe(second.cat);
    expect(countTopics(a.after)[first.cat]).toBeGreaterThan(2);
    expect(topTopicCount(a.after)).toBe(7);
    expect(a.after.every(card => rounds[1].includes(card))).toBe(true);
  });

  it.each(topics)('supports ten consecutive %s choices without repeats', cat => {
    const history: ContentItem[] = [];
    const shown = new Set<number>();
    for (let i = 0; i <= CHOICES; i++) {
      const { before, after } = compareFeeds(history);
      expect(after).toHaveLength(FEED_SIZE);
      expect(before).toEqual(rankFeed(rounds[i], []));
      for (const card of after) {
        expect(shown.has(card.id)).toBe(false);
        shown.add(card.id);
      }
      if (i) {
        expect(after[0].cat).toBe(cat);
        expect(topTopicCount(after)).toBe(9 - Math.min(i + 1, 4));
      }
      if (i < CHOICES) history.push(after.find(card => card.cat === cat)!);
    }
    expect(compareFeeds(history).after.slice(0, 4).every(card => card.cat === cat)).toBe(true);
  });

  it('restores the neutral order at equal counts and uses the tenth choice', () => {
    const history: ContentItem[] = [];
    for (const cat of topics) {
      history.push(compareFeeds(history).after.find(card => card.cat === cat)!);
    }
    const equal = compareFeeds(history);
    expect(equal.after).toEqual(equal.before);
    history.push(equal.after[0]);
    const next = compareFeeds(history).after;
    const repeated = compareFeeds([...history, next[0]]);
    const varied = compareFeeds([...history, next.find(card => card.cat !== next[0].cat)!]);
    expect(repeated.before).toEqual(varied.before);
    expect(repeated.after).not.toEqual(varied.after);
    expect(topTopicCount(varied.after)).toBe(8);
  });
});
