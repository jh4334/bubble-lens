// Algorithm Literacy Game - Main Entry Point
import { useAlgorithmGame } from '@/hooks/useAlgorithmGame';
import { IntroScreen } from '@/components/game/IntroScreen';
import { GameScreen } from '@/components/game/GameScreen';
import { ResultScreen } from '@/components/game/ResultScreen';

const Index = () => {
  const {
    gameState,
    clicks,
    history,
    feed,
    persona,
    startGame,
    handleCardClick,
  } = useAlgorithmGame();

  if (gameState === 'intro') {
    return <IntroScreen onStart={startGame} />;
  }

  if (gameState === 'finished' && persona) {
    return (
      <ResultScreen 
        history={history} 
        persona={persona} 
        onRestart={startGame} 
      />
    );
  }

  return (
    <GameScreen 
      feed={feed} 
      clicks={clicks} 
      onCardClick={handleCardClick} 
    />
  );
};

export default Index;
