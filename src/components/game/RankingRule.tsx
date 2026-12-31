import { CANDIDATE_SIZE, CLASS_SEED, FEED_SIZE, PER_TOPIC } from '@/lib/recommendation';

export const RankingRule = () => (
  <details className="text-sm text-slate-700 break-keep">
    <summary className="cursor-pointer font-semibold">추천 순서는 어떻게 정할까요?</summary>
    <div className="pt-2 space-y-2 leading-relaxed">
      <p>
        매번 새 가상 카드 {CANDIDATE_SIZE}장(분야별 {PER_TOPIC}장)을 준비하고, 점수가 높은 {FEED_SIZE}장을 보여 줘요.
        두 화면의 후보와 섞는 순서는 같아요(시드 {CLASS_SEED}).
      </p>
      <p>
        모든 분야가 1표로 시작해요. 기록을 반영하면 고를 때마다 그 분야에 1표를 더해요.
        같은 분야의 카드는 순서대로 표 수를 1, 2, 3, 4로 나눈 점수를 받아요.
      </p>
      <p>
        예를 들어 게임을 2번 고르면 3표예요. 게임 카드 네 장의 점수는 3, 1.5, 1, 0.75예요.
        동점이면 표가 많은 분야, 표도 같으면 처음 섞은 순서가 앞서요.
        가상 조회 수와 제목의 자극 정도(점 표시)는 순위에 쓰지 않아요.
      </p>
    </div>
  </details>
);
