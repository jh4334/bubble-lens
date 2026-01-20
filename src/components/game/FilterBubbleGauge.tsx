import { ContentItem, CATEGORIES } from '@/lib/gameData';
import { AlertTriangle } from 'lucide-react';

interface FilterBubbleGaugeProps {
  history: ContentItem[];
}

export const FilterBubbleGauge = ({ history }: FilterBubbleGaugeProps) => {
  const total = history.length;
  if (total === 0) return null;

  const counts = history.reduce((acc, item) => {
    acc[item.cat] = (acc[item.cat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Calculate Concentration Score (Herfindahl-Hirschman Index simplified)
  const sumSquares = Object.values(counts).reduce((acc, count) => acc + Math.pow(count/total, 2), 0);
  
  // Normalized Risk Score (0 to 100)
  const categoryCount = Object.keys(CATEGORIES).length;
  const minSumSquares = 1 / categoryCount;
  let riskScore = Math.round(((sumSquares - minSumSquares) / (1 - minSumSquares)) * 100);
  riskScore = Math.max(0, Math.min(100, riskScore));

  let riskLabel = "안전";
  let riskColorClass = "text-safe";
  let barColorClass = "gauge-safe";
  let desc = "다양한 주제에 관심을 보이며 균형 잡힌 정보 소비를 하고 있습니다.";

  if (riskScore > 70) {
    riskLabel = "위험";
    riskColorClass = "text-danger";
    barColorClass = "gauge-danger";
    desc = "특정 주제에만 극도로 편향되어 있습니다. '필터 버블'에 갇힐 확률이 매우 높습니다.";
  } else if (riskScore > 40) {
    riskLabel = "주의";
    riskColorClass = "text-warning";
    barColorClass = "gauge-warning";
    desc = "관심사가 한쪽으로 쏠리고 있습니다. 알고리즘이 당신을 특정 유형으로 분류하기 시작했습니다.";
  }

  return (
    <div className="bg-card p-5 rounded-2xl border border-border shadow-sm space-y-3">
      <div className="flex justify-between items-end">
        <h3 className="font-bold text-card-foreground text-sm flex items-center gap-2">
          <AlertTriangle size={16} className="text-muted-foreground"/>
          필터 버블 위험도
        </h3>
        <div className={`font-black text-xl ${riskColorClass}`}>
          {riskLabel} ({riskScore}점)
        </div>
      </div>
      
      <div className="h-4 w-full bg-muted rounded-full overflow-hidden">
        <div 
          className={`h-full ${barColorClass} transition-all duration-1000 ease-out`} 
          style={{ width: `${riskScore}%` }}
        />
      </div>
      
      <p className="text-xs text-muted-foreground leading-snug pt-1">
        {desc}
      </p>
    </div>
  );
};
