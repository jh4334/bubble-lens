import { ContentItem, CATEGORIES } from '@/lib/gameData';
import { BarChart2, CheckCircle, XCircle } from 'lucide-react';

interface TendencyTableProps {
  history: ContentItem[];
}

export const TendencyTable = ({ history }: TendencyTableProps) => {
  const counts = history.reduce((acc, item) => {
    acc[item.cat] = (acc[item.cat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedCats = Object.values(CATEGORIES).sort(
    (a, b) => (counts[b.id] || 0) - (counts[a.id] || 0)
  );
  const lovedCats = sortedCats.filter(c => (counts[c.id] || 0) > 0);
  const ignoredCats = sortedCats.filter(c => (counts[c.id] || 0) === 0);

  return (
    <div className="bg-card p-5 rounded-2xl border border-border shadow-sm space-y-4">
      <h3 className="font-bold text-card-foreground text-sm flex items-center gap-2">
        <BarChart2 size={16} className="text-muted-foreground"/>
        소비 경향성 분석
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {/* Liked Topics */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-safe flex items-center gap-1">
            <CheckCircle size={12} /> 선호 분야
          </div>
          <div className="space-y-1">
            {lovedCats.slice(0, 3).map(cat => (
              <div 
                key={cat.id} 
                className={`flex items-center justify-between px-2 py-1.5 rounded text-xs ${cat.badgeClass}`}
              >
                <span className="font-medium">{cat.label}</span>
                <span className="font-bold">{counts[cat.id]}회</span>
              </div>
            ))}
            {lovedCats.length === 0 && (
              <div className="text-xs text-muted-foreground">데이터 없음</div>
            )}
          </div>
        </div>

        {/* Ignored Topics */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-danger flex items-center gap-1">
            <XCircle size={12} /> 외면한 분야
          </div>
          <div className="flex flex-wrap gap-1">
            {ignoredCats.map(cat => (
              <span 
                key={cat.id} 
                className="px-2 py-1 bg-destructive/10 text-destructive text-[10px] rounded border border-destructive/20 font-medium"
              >
                {cat.label}
              </span>
            ))}
            {ignoredCats.length === 0 && (
              <div className="text-xs text-muted-foreground">모든 분야를 골고루 선택함</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
