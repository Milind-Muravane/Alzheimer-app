import React, { useState, useCallback } from 'react';
import { Game } from './components/Game';
import { LevelCompleteModal } from './components/LevelCompleteModal';
import { Onboarding } from './components/Onboarding';
import { GameMetrics, GameState, PlayerProfile } from './types';
import { LEVELS } from './constants';
import { downloadFile } from './utils/gameUtils';
import { BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.ONBOARDING);
  const [playerProfile, setPlayerProfile] = useState<PlayerProfile | null>(null);
  const [currentLevel, setCurrentLevel] = useState<number>(0);
  const [gameHistory, setGameHistory] = useState<GameMetrics[]>([]);

  const handleOnboardingComplete = (profile: PlayerProfile) => {
    setPlayerProfile(profile);
    setGameState(GameState.MENU);
  };

  const startGame = () => {
    if (!playerProfile) return;
    setCurrentLevel(0);
    setGameHistory([]);
    setGameState(GameState.PLAYING);
  };

  const handleLevelComplete = useCallback((metrics: GameMetrics) => {
    setGameHistory(prev => [...prev, metrics]);
    if (currentLevel < LEVELS.length - 1) {
      setGameState(GameState.LEVEL_CLEARED);
    } else {
      setGameState(GameState.GAME_OVER);
    }
  }, [currentLevel]);

  const handleNextLevel = () => {
    setCurrentLevel(prev => prev + 1);
    setGameState(GameState.PLAYING);
  };

  const handleDownload = (format: 'json' | 'csv') => {
    if (!playerProfile) return;
    downloadFile(gameHistory, playerProfile, format, `cognimatch_data_${playerProfile.playerId}`);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.ONBOARDING:
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case GameState.PLAYING:
        return (
          <Game
            key={currentLevel}
            levelConfig={LEVELS[currentLevel]}
            playerId={playerProfile!.playerId}
            onLevelComplete={handleLevelComplete}
          />
        );
      case GameState.LEVEL_CLEARED:
        return (
          <LevelCompleteModal
            metrics={gameHistory[gameHistory.length - 1]}
            onNextLevel={handleNextLevel}
            onDownload={handleDownload}
            isGameOver={false}
          />
        );
      case GameState.GAME_OVER:
         return (
          <LevelCompleteModal
            metrics={gameHistory[gameHistory.length - 1]}
            onNextLevel={startGame}
            onDownload={handleDownload}
            isGameOver={true}
          />
        );
      case GameState.MENU:
      default:
        return (
          <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center">
            <BrainCircuit className="mx-auto h-20 w-20 text-indigo-500" strokeWidth={1.5} />
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white mt-4">CogniMatch</h1>
            <p className="text-slate-600 dark:text-slate-300 mt-2 mb-8">A memory game to test and track cognitive performance.</p>
            <button
              onClick={startGame}
              className="w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
            >
              Start Game
            </button>
          </div>
        );
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-900 font-sans">
      {renderContent()}
    </main>
  );
};

export default App;
