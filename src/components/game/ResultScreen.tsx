import { ContentItem, CATEGORIES } from '@/lib/gameData';
import { getCategoryIcon } from '@/lib/iconUtils';
import { FilterBubbleGauge } from './FilterBubbleGauge';
import { TendencyTable } from './TendencyTable';
import { RefreshCw, Share2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';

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
  const TypeIcon = getCategoryIcon(category);
  const captureRef = useRef<HTMLDivElement>(null);
  const [isCopying, setIsCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (!captureRef.current || isCopying) return;

    setIsCopying(true);
    setCopied(false);

    try {
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: '#f4f5f7',
        scale: 2,
        useCORS: true,
        logging: false,
      });

      canvas.toBlob(async (blob) => {
        if (!blob) {
          toast.error('이미지 생성에 실패했습니다.');
          setIsCopying(false);
          return;
        }

        try {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ]);
          setCopied(true);
          toast.success('클립보드에 복사되었습니다! Ctrl+V로 붙여넣기 하세요.');
          
          setTimeout(() => setCopied(false), 3000);
        } catch {
          // Fallback: Download the image
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'algorithm-test-result.png';
          a.click();
          URL.revokeObjectURL(url);
          toast.success('이미지가 다운로드되었습니다!');
        }
        
        setIsCopying(false);
      }, 'image/png');
    } catch (error) {
      console.error('Capture error:', error);
      toast.error('캡쳐에 실패했습니다.');
      setIsCopying(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-4 animate-fade-in-up">
        
        {/* Capturable Area */}
        <div ref={captureRef} className="space-y-4 p-4 -m-4">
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
        </div>

        {/* Action Buttons */}
        <div className="pt-2 space-y-3">
          <Button 
            onClick={handleShare}
            variant="outline"
            size="lg"
            disabled={isCopying}
            className="w-full py-6 font-bold"
          >
            {copied ? (
              <>
                <Check size={18} className="mr-2 text-safe" />
                복사 완료! Ctrl+V로 붙여넣기
              </>
            ) : isCopying ? (
              <>
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                캡쳐 중...
              </>
            ) : (
              <>
                <Share2 size={18} className="mr-2" />
                결과 공유하기
              </>
            )}
          </Button>
          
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
