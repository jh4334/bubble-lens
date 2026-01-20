import { ContentItem } from '@/lib/gameData';
import { ContentCard } from './ContentCard';

interface GameScreenProps {
  feed: ContentItem[];
  clicks: number;
  onCardClick: (item: ContentItem) => void;
}

export const GameScreen = ({ feed, clicks, onCardClick }: GameScreenProps) => {
  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center">
      <div className="max-w-xl w-full space-y-4">
        {/* Header */}
        <div className="flex justify-between items-center bg-card p-4 rounded-2xl shadow-sm border border-border sticky top-2 z-20">
          <div>
            <h2 className="font-bold text-card-foreground text-sm">무엇을 보시겠습니까?</h2>
            <div className="text-xs text-muted-foreground">8개 분야의 정보가 균등하게 제공됩니다</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-2xl font-black text-foreground font-mono">
              {clicks}<span className="text-muted-foreground text-base">/10</span>
            </div>
          </div>
        </div>

        {/* Feed Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-10" key={clicks}>
          {feed.map((item, index) => (
            <div 
              key={`${item.id}-${clicks}`} 
              className="aspect-[4/5] card-stagger"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <ContentCard item={item} onClick={onCardClick} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
