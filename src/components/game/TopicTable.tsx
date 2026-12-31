import { CATEGORIES, type ContentItem } from '@/lib/gameData';
import { FEED_SIZE, TOP_SIZE, countTopics, type FeedComparison } from '@/lib/recommendation';

interface TopicTableProps {
  history: ContentItem[];
  comparison: FeedComparison;
}

export const TopicTable = ({ history, comparison: { before, after } }: TopicTableProps) => {
  const clicks = countTopics(history);
  const firstBefore = countTopics(before.slice(0, TOP_SIZE));
  const firstAfter = countTopics(after.slice(0, TOP_SIZE));
  const allBefore = countTopics(before);
  const allAfter = countTopics(after);

  return (
    <section className="bg-card p-4 sm:p-5 rounded-2xl border shadow-sm">
      <h2 className="font-bold">선택 횟수와 추천 장수</h2>
      <p className="text-sm text-slate-600 mt-1 mb-3">화살표는 기록 제외 → 반영 순서예요.</p>
      <table className="w-full text-center text-xs sm:text-sm tabular-nums" aria-label="분야별 선택과 추천">
        <thead className="text-slate-600">
          <tr>
            <th scope="col" className="text-left py-2">분야</th>
            <th scope="col">선택</th>
            <th scope="col">첫 {TOP_SIZE}장</th>
            <th scope="col">전체 {FEED_SIZE}장</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(CATEGORIES).map(({ id, label, badgeClass }) => (
            <tr key={id} className="border-t">
              <th scope="row" className="text-left py-2">
                <span className={`px-2 py-1 rounded-md ${badgeClass}`}>{label}</span>
              </th>
              <td>{clicks[id] ?? 0}회</td>
              <td>{firstBefore[id]} → <strong>{firstAfter[id] ?? 0}</strong></td>
              <td>{allBefore[id]} → <strong>{allAfter[id] ?? 0}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
