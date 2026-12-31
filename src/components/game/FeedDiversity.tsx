import { CATEGORIES } from '@/lib/gameData';
import { TOP_SIZE, topTopicCount, type FeedComparison } from '@/lib/recommendation';

export const FeedDiversity = ({ before, after }: FeedComparison) => (
  <section className="bg-card p-4 sm:p-5 rounded-2xl border shadow-sm space-y-3">
    <h2 className="font-bold">첫 {TOP_SIZE}장의 분야 수와 순서</h2>
    {[before, after].map((feed, i) => (
      <div key={i} className="space-y-1.5">
        <div className="flex justify-between items-center text-sm">
          <span>{i === 0 ? '기록 제외' : '기록 반영'}</span>
          <strong>{topTopicCount(feed)}개 분야</strong>
        </div>
        <ol className="grid grid-cols-4 sm:grid-cols-8 gap-1">
          {feed.slice(0, TOP_SIZE).map((card, rank) => {
            const topic = CATEGORIES[card.cat];
            return (
              <li key={card.id} className={`rounded-md py-1.5 text-xs font-semibold text-center ${topic.badgeClass}`}>
                <span className="text-[11px] font-medium mr-1">{rank + 1}</span>{topic.label}
              </li>
            );
          })}
        </ol>
      </div>
    ))}
    <p className="text-sm text-slate-600 leading-relaxed break-keep">
      비슷한 추천이 반복돼 다른 정보를 접하기 어려워지는 현상을 ‘필터 버블’이라고 해요.
      여기서는 가상 카드의 분야 수만 세어요. 실제 필터 버블 발생 확률이나 개인 성향은 알 수 없어요.
    </p>
  </section>
);
