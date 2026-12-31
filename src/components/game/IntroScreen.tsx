import { ArrowRight, Layers } from 'lucide-react';
import { CATEGORIES } from '@/lib/gameData';
import { CHOICES, CLASS_SEED } from '@/lib/recommendation';
import { getCategoryIcon } from '@/lib/iconUtils';
import { Button } from '@/components/ui/button';

export const IntroScreen = ({ onStart }: { onStart: () => void }) => (
  <main className="min-h-screen bg-background flex items-center justify-center p-4 text-center break-keep">
    <div className="max-w-md w-full bg-card p-6 sm:p-8 rounded-3xl shadow-xl space-y-6 animate-fade-in-up border">
      <div className="w-16 h-16 bg-primary rounded-2xl mx-auto flex items-center justify-center text-primary-foreground shadow-lg -rotate-6">
        <Layers size={34} />
      </div>
      <div className="space-y-3">
        <p className="font-semibold text-sm text-slate-600">필터 버블 실험실</p>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">내 선택이 바꾸는 추천</h1>
        <p className="text-slate-600 leading-relaxed">
          같은 분야를 계속 고르면<br />다음 화면에서 어떤 카드가 밀려날까요?
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {Object.values(CATEGORIES).map(c => {
          const Icon = getCategoryIcon(c);
          return (
            <div key={c.id} className={`flex flex-col items-center p-2 rounded-lg ${c.badgeClass}`}>
              <Icon size={18} className="mb-1" />
              <span className="text-xs font-bold">{c.label}</span>
            </div>
          );
        })}
      </div>
      <div className="space-y-2 text-sm">
        <p>가상 카드를 한 장씩 <strong>{CHOICES}번</strong> 고르세요.<br />같은 후보로 선택 기록 반영 전후를 비교해요.</p>
        <p className="text-xs text-slate-600">고정 시드 {CLASS_SEED} · 다시 해도 같은 후보가 나와요.</p>
      </div>
      <Button onClick={onStart} size="lg" className="w-full py-6 text-lg font-bold">
        실험 시작하기 <ArrowRight size={20} className="ml-2" />
      </Button>
    </div>
  </main>
);
