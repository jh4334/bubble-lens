import { ContentItem, CATEGORIES } from '@/lib/gameData';
import { getCategoryIcon } from '@/lib/iconUtils';
import { FeedDiversity } from './FeedDiversity';
import { RankingRule } from './RankingRule';
import { CANDIDATE_SIZE, CLASS_SEED, FEED_SIZE, countTopics, type FeedComparison } from '@/lib/recommendation';
import { TopicTable } from './TopicTable';
import { RefreshCw, Share2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

interface ResultScreenProps {
  history: ContentItem[];
  comparison: FeedComparison;
  onRestart: () => void;
}

export const ResultScreen = ({ history, comparison, onRestart }: ResultScreenProps) => {
  const { before, after } = comparison;
  const category = CATEGORIES[after[0].cat];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView?.({ block: 'start' });
  }, []);
  const firstTopicChoices = countTopics(history)[category.id] ?? 0;
  const TypeIcon = getCategoryIcon(category);
  const captureRef = useRef<HTMLDivElement>(null);
  const [isCopying, setIsCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (!captureRef.current || isCopying) return;

    const target = captureRef.current;
    setIsCopying(true);
    setCopied(false);

    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(target, {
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
          a.download = 'bubble-lens-result.png';
          a.click();
          URL.revokeObjectURL(url);
          toast.success('이미지가 다운로드되었습니다!');
        }
        
        setIsCopying(false);
      }, 'image/png');
    } catch (error) {
      console.error('Capture error:', error);
      toast.error('캡처에 실패했습니다.');
      setIsCopying(false);
    }
  };
  
  return (
    <main className="min-h-screen bg-background p-4 flex flex-col items-center">
      <div className="max-w-xl w-full space-y-4">
        <div ref={captureRef} className="space-y-4 p-4 -mx-4">
          <header className="bg-card rounded-2xl shadow-sm border overflow-hidden break-keep">
            <div className={`${category.bgClass} p-5 flex items-center gap-4`}>
              <div className={`bg-card p-3 rounded-full ${category.textClass}`}>
                <TypeIcon size={28} />
              </div>
              <div>
                <p className="text-xs font-semibold">가상 실험 · 시드 {CLASS_SEED}</p>
                <h1 ref={heading} tabIndex={-1} className="scroll-mt-32 focus:outline-none text-lg sm:text-2xl font-black">
                  {history.length}번 선택한 뒤의 추천
                </h1>
              </div>
            </div>
            <p className="p-4 text-sm leading-relaxed">
              같은 후보 {CANDIDATE_SIZE}장에 선택 기록을 반영했어요.
              다음 추천 1위는 <strong>{category.label}</strong> 카드예요.
              이 분야는 선택 {firstTopicChoices}번에 기본 1표를 더해 총 {1 + firstTopicChoices}표를 받았어요.
            </p>
          </header>
          <FeedDiversity {...comparison} />
          <TopicTable history={history} comparison={comparison} />
        </div>

        <div className="bg-card border rounded-2xl p-4 space-y-3">
          <details className="text-sm">
            <summary className="font-semibold cursor-pointer">다음 추천 {FEED_SIZE}장 제목 비교하기</summary>
            <table className="mt-3 w-full text-xs table-fixed break-keep">
              <thead>
                <tr>
                  <th scope="col" className="w-8">순위</th>
                  <th scope="col">기록 제외</th>
                  <th scope="col">기록 반영</th>
                </tr>
              </thead>
              <tbody>
                {before.map((card, i) => (
                  <tr key={card.id} className="border-t">
                    <th scope="row">{i + 1}</th>
                    {[card, after[i]].map((item, side) => (
                      <td className="p-2 align-top" key={side}>
                        <span className={`block font-bold ${CATEGORIES[item.cat].textClass}`}>{CATEGORIES[item.cat].label}</span>
                        {item.title}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
          <RankingRule />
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
                캡처 중...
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
            disabled={isCopying}
            size="lg"
            className="w-full py-6 font-bold"
          >
            <RefreshCw size={18} className="mr-2" />
            같은 카드로 다시 실험하기
          </Button>
        </div>
      </div>
    </main>
  );
};
