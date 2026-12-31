import { type ContentItem, CATEGORIES } from '@/lib/gameData';
import { getCategoryIcon } from '@/lib/iconUtils';

interface ContentCardProps {
  item: ContentItem;
  rank: number;
  onClick: (item: ContentItem) => void;
}

export const ContentCard = ({ item, rank, onClick }: ContentCardProps) => {
  const category = CATEGORIES[item.cat];
  const CatIcon = getCategoryIcon(category);
  // Keep the same fictional view count in both views and across replays.
  const viewCount = (item.id * 137) % 900 + 10;

  return (
    <button
      type="button"
      onClick={() => onClick(item)}
      aria-label={`${rank}위 ${category.label} · ${item.title}`}
      className="card-interactive relative overflow-hidden rounded-xl shadow-sm border bg-card p-3 flex flex-col gap-2 min-h-32 text-left focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span className="flex justify-between items-center w-full">
        <span className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 ${category.badgeClass}`}>
          <CatIcon size={12} />
          {category.label}
        </span>
        <span className="text-xs font-bold text-slate-500 tabular-nums">{rank}위</span>
      </span>
      <span className="font-semibold text-card-foreground text-sm leading-snug break-keep">
        {item.title}
      </span>
      <span className="flex flex-wrap items-center justify-between gap-1 mt-auto w-full">
        <span className="text-[11px] text-slate-600">가상 조회 {viewCount}만</span>
        <span className="flex gap-0.5" title="제목의 자극적인 정도를 나타낸 가상 표시">
          {Array.from({ length: item.intensity }, (_, i) => (
            <span key={i} className={`w-1 h-1 rounded-full ${item.intensity >= 4 ? 'intensity-high' : 'intensity-normal'}`} />
          ))}
        </span>
      </span>
      {item.intensity >= 5 && (
        <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500 opacity-50" />
      )}
    </button>
  );
};
