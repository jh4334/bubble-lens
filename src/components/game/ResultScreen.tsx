import { ContentItem, CATEGORIES } from '@/lib/gameData';
import { FilterBubbleGauge } from './FilterBubbleGauge';
import { TendencyTable } from './TendencyTable';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Persona {
  title: string;
  desc: string;
  type: string;
  subType: string;
}

interface ResultScreenProps {
  history: ContentItem[];
  persona: Persona;
  onRestart: () => void;
}

export const ResultScreen = ({ history, persona, onRestart }: ResultScreenProps) => {
  const category = CATEGORIES[persona.type];
  const TypeIcon = category.icon;
  
  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-4 animate-fade-in-up">
        
        {/* Main Result Card */}
        <div className="bg-card rounded-3xl shadow-xl overflow-hidden border border-border">
          <div className={`${category.bgClass} p-8 text-center relative overflow-hidden`}>
            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-20 h-20 bg-card rounded-full flex items-center justify-center shadow-lg mb-4 ${category.textClass}`}>
                <TypeIcon size={40} />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider bg-card/60 px-3 py-1 rounded-full mb-2 text-card-foreground">
                Your Persona
              </div>
              <h2 className="text-2xl font-black text-foreground mb-1 break-keep">
                {persona.title}
              </h2>
            </div>
          </div>
          <div className="p-6 text-center text-muted-foreground text-sm leading-relaxed font-medium">
            {persona.desc}
          </div>
        </div>

        {/* Analysis Section */}
        <FilterBubbleGauge history={history} />
        <TendencyTable history={history} />

        <div className="pt-2">
          <Button 
            onClick={onRestart}
            size="lg"
            className="w-full py-6 font-bold"
          >
            <RefreshCw size={18} className="mr-2" />
            다시 테스트하기
          </Button>
        </div>
      </div>
    </div>
  );
};
