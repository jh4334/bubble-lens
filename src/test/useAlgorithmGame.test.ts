import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useAlgorithmGame } from '@/hooks/useAlgorithmGame';
import { CHOICES } from '@/lib/recommendation';

describe('game transitions', () => {
  it('accepts one click per round, including cards unique to the comparison view', () => {
    const { result } = renderHook(() => useAlgorithmGame());
    expect(result.current.gameState).toBe('intro');
    act(() => result.current.startGame());
    const first = result.current;
    act(() => {
      first.handleCardClick(first.comparison.after[0]);
      first.handleCardClick(first.comparison.after[1]);
    });
    expect(result.current.history).toHaveLength(1);
    const { before, after } = result.current.comparison;
    const extra = before.find(card => !after.includes(card))!;
    act(() => result.current.handleCardClick(extra));
    act(() => result.current.handleCardClick(extra));
    expect(result.current.history).toEqual([first.comparison.after[0], extra]);
  });

  it('stops on the tenth choice and removes all prior choices on replay', () => {
    const { result } = renderHook(() => useAlgorithmGame());
    act(() => result.current.startGame());
    const initial = result.current.comparison;
    for (let i = 0; i < CHOICES; i++) {
      expect(result.current.gameState).toBe('playing');
      act(() => result.current.handleCardClick(result.current.comparison.after[0]));
    }
    expect(result.current.gameState).toBe('finished');
    act(() => result.current.handleCardClick(result.current.comparison.after[0]));
    expect(result.current.history).toHaveLength(CHOICES);
    act(() => result.current.startGame());
    expect(result.current.comparison).toEqual(initial);
    expect(result.current.history).toHaveLength(0);
  });
});
