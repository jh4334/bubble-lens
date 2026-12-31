import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, type ContentItem } from '@/lib/gameData';
import {
  CANDIDATE_SIZE, CHOICES, FEED_SIZE, TOP_SIZE, countTopics, topTopicCount, type FeedComparison,
} from '@/lib/recommendation';
import { ContentCard } from './ContentCard';
import { RankingRule } from './RankingRule';

interface GameScreenProps {
  history: ContentItem[];
  comparison: FeedComparison;
  onCardClick: (item: ContentItem) => void;
}

export const GameScreen = ({ history, comparison, onCardClick }: GameScreenProps) => {
  const [showBefore, setShowBefore] = useState(false);
  const { before, after } = comparison;
  const feed = showBefore ? before : after;
  const last = history[history.length - 1];
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView?.({ block: 'start' });
  }, []);

  return (
    <main className="min-h-screen bg-background p-3 sm:p-5">
      <div className="max-w-3xl mx-auto space-y-4">
        <header className="bg-card p-4 sm:p-5 rounded-2xl shadow-sm border space-y-3 break-keep">
          <div className="flex justify-between items-center gap-2">
            <h1 ref={heading} tabIndex={-1} className="scroll-mt-10 focus:outline-none font-bold text-lg sm:text-xl">
              {history.length === 0 ? '첫 ' : history.length + 1}번째 카드를 고르세요
            </h1>
            <span className="text-sm text-slate-600 tabular-nums shrink-0">선택 {history.length}/{CHOICES}</span>
          </div>
          <p className="text-sm text-slate-700">
            {last ? (
              <>
                지금까지 <strong>{CATEGORIES[last.cat].label} {countTopics(history)[last.cat]}회</strong> 선택.
                기록을 반영하면 첫 {TOP_SIZE}장에 이 분야가{' '}
                <strong>{countTopics(after.slice(0, TOP_SIZE))[last.cat] ?? 0}장</strong> 보여요.
              </>
            ) : '첫 화면은 8개 분야가 두 장씩 나와요. 한 장을 고르면 다음 추천에 반영돼요.'}
          </p>
          <RankingRule />
        </header>
        {last && (
          <div className="space-y-2">
            <div role="group" aria-label="같은 후보에서 선택 기록 비교" className="grid grid-cols-2 gap-1 rounded-xl border bg-card p-1">
              {[true, false].map(isBefore => (
                <button
                  type="button"
                  key={String(isBefore)}
                  aria-pressed={showBefore === isBefore}
                  className="rounded-lg py-2 px-1 text-sm font-bold text-slate-600 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  onClick={() => setShowBefore(isBefore)}
                >
                  {isBefore ? '기록 제외' : '기록 반영'}
                  <span className="block text-xs font-medium mt-0.5">
                    첫 {TOP_SIZE}장 · {topTopicCount(isBefore ? before : after)}개 분야
                  </span>
                </button>
              ))}
            </div>
            <p className="text-xs text-center text-slate-600 break-keep">
              같은 후보 {CANDIDATE_SIZE}장 중 상위 {FEED_SIZE}장이에요. 어느 쪽에서 골라도 다음 추천에 반영돼요.
            </p>
          </div>
        )}
        {[0, TOP_SIZE].map(start => (
          <section key={start} aria-label={start === 0 ? '첫 8장' : '다음 8장'} className="space-y-2">
            <h2 className="text-sm font-bold text-slate-700" aria-live="polite">
              {!last ? '처음 추천' : showBefore ? '기록 제외' : '기록 반영'} · {start + 1}~{start + TOP_SIZE}위
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {feed.slice(start, start + TOP_SIZE).map((item, index) => (
                <ContentCard key={item.id} rank={start + index + 1} item={item} onClick={onCardClick} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
};
