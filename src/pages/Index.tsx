import { useAlgorithmGame } from '@/hooks/useAlgorithmGame';
import { IntroScreen } from '@/components/game/IntroScreen';
import { GameScreen } from '@/components/game/GameScreen';
import { ResultScreen } from '@/components/game/ResultScreen';

const Index = () => {
  const { gameState, history, comparison, startGame, handleCardClick } = useAlgorithmGame();

  if (gameState === 'intro') return <IntroScreen onStart={startGame} />;

  if (gameState === 'finished') {
    return <ResultScreen history={history} comparison={comparison} onRestart={startGame} />;
  }

  return (
    <GameScreen
      key={history.length}
      history={history}
      comparison={comparison}
      onCardClick={handleCardClick}
    />
  );
};

export default Index;
