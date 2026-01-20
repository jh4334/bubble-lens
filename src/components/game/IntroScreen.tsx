import { Sparkles, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/gameData';
import { getCategoryIcon } from '@/lib/iconUtils';
import { Button } from '@/components/ui/button';

interface IntroScreenProps {
  onStart: () => void;
}

export const IntroScreen = ({ onStart }: IntroScreenProps) => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-card p-8 rounded-3xl shadow-xl space-y-8 animate-fade-in-up border border-border">
        <div className="w-20 h-20 bg-primary rounded-2xl mx-auto flex items-center justify-center text-primary-foreground shadow-xl rotate-3 hover:rotate-6 transition-transform animate-bounce-subtle">
          <Sparkles size={40} />
        </div>
        
        <div>
          <h1 className="text-3xl font-black text-foreground leading-tight mb-3">
            알고리즘<br/>성향 테스트
          </h1>
          <p className="text-muted-foreground text-lg">
            매번 공평하게 주어지는 정보 속에서<br/>
            나의 <strong className="text-foreground">선택 편향성</strong> 확인하기
          </p>
        </div>
       
        <div className="grid grid-cols-4 gap-2 py-4">
          {Object.values(CATEGORIES).map(c => {
            const Icon = getCategoryIcon(c);
            return (
              <div 
                key={c.id} 
                className={`flex flex-col items-center justify-center p-2 rounded-lg ${c.badgeClass} opacity-80 hover:opacity-100 transition-opacity`}
              >
                <Icon size={16} className="mb-1" />
                <span className="text-[10px] font-bold">{c.label}</span>
              </div>
            );
          })}
        </div>
        
        <Button 
          onClick={onStart}
          size="lg"
          className="w-full py-6 text-lg font-bold group"
        >
          시작하기 
          <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
};
