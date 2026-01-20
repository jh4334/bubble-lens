import { ContentItem, CATEGORIES } from '@/lib/gameData';
import { getCategoryIcon } from '@/lib/iconUtils';
import { useMemo } from 'react';

interface ContentCardProps {
  item: ContentItem;
  onClick: (item: ContentItem) => void;
  disabled?: boolean;
}

export const ContentCard = ({ item, onClick, disabled = false }: ContentCardProps) => {
  const category = CATEGORIES[item.cat];
  const CatIcon = getCategoryIcon(category);
  
  const viewCount = useMemo(() => Math.floor(Math.random() * 900 + 10), [item.id]);

  return (
    <div 
      onClick={() => !disabled && onClick(item)}
      className={`
        relative overflow-hidden rounded-xl shadow-sm border border-border bg-card
        card-interactive h-full
        ${disabled ? 'disabled opacity-50 cursor-not-allowed' : ''}
      `}
    >
      {/* Category Badge */}
      <div className={`absolute top-3 left-3 px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 ${category.badgeClass}`}>
        <CatIcon size={10} />
        {category.label}
      </div>

      {/* Content */}
      <div className="pt-10 pb-4 px-4 h-full flex flex-col justify-between min-h-[120px]">
        <h3 className="font-semibold text-card-foreground text-sm leading-snug mb-2 break-keep">
          {item.title}
        </h3>
        <div className="flex items-center justify-between mt-auto">
          <div className="text-[10px] text-muted-foreground">
            {viewCount}만회
          </div>
          {/* Intensity Indicators */}
          <div className="flex gap-0.5">
            {[...Array(item.intensity)].map((_, i) => (
              <div 
                key={i} 
                className={`w-1 h-1 rounded-full ${item.intensity >= 4 ? 'intensity-high' : 'intensity-normal'}`} 
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Visual cue for high intensity items */}
      {item.intensity >= 5 && (
        <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500 opacity-50" />
      )}
    </div>
  );
};
