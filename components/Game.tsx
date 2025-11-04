import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { CardData, CardState, LevelConfig, GameMetrics } from '../types';
import { createShuffledGrid } from '../utils/gameUtils';
import { Card } from './Card';
import { MetricsDisplay } from './MetricsDisplay';

interface GameProps {
  levelConfig: LevelConfig;
  playerId: string;
  onLevelComplete: (metrics: GameMetrics) => void;
}

export const Game: React.FC<GameProps> = ({ levelConfig, playerId, onLevelComplete }) => {
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCardIndices, setFlippedCardIndices] = useState<number[]>([]);
  const [time, setTime] = useState<number>(0);
  const [wrongAttempts, setWrongAttempts] = useState<number>(0);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [isChecking, setIsChecking] = useState<boolean>(false);

  const totalPairs = useMemo(() => (levelConfig.rows * levelConfig.cols) / 2, [levelConfig]);

  useEffect(() => {
    setCards(createShuffledGrid(levelConfig.rows, levelConfig.cols));
    const timer = setInterval(() => {
      setTime(prevTime => prevTime + 1);
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelConfig]);

  const handleLevelCompletion = useCallback(() => {
    const totalAttempts = wrongAttempts + totalPairs;
    const accuracy = totalAttempts > 0 ? (totalPairs / totalAttempts) * 100 : 0;
    onLevelComplete({
      playerId,
      level: levelConfig.level,
      timeTaken: time,
      wrongAttempts,
      accuracy: parseFloat(accuracy.toFixed(2)),
    });
  }, [totalPairs, wrongAttempts, onLevelComplete, playerId, levelConfig.level, time]);
  
  useEffect(() => {
    if (matchedPairs === totalPairs && totalPairs > 0) {
      // Added a small delay to allow the last card match animation to complete
      const timeoutId = setTimeout(() => handleLevelCompletion(), 500);
      return () => clearTimeout(timeoutId);
    }
  }, [matchedPairs, totalPairs, handleLevelCompletion]);


  const resetFlippedCards = useCallback(() => {
    setCards(prevCards =>
      prevCards.map((card, index) =>
        flippedCardIndices.includes(index) ? { ...card, state: CardState.HIDDEN } : card
      )
    );
    setFlippedCardIndices([]);
    setIsChecking(false);
  }, [flippedCardIndices]);
  
  useEffect(() => {
    if (flippedCardIndices.length === 2) {
      setIsChecking(true);
      const [firstIndex, secondIndex] = flippedCardIndices;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (firstCard.symbol === secondCard.symbol) {
        setCards(prevCards =>
          prevCards.map((card, index) =>
            index === firstIndex || index === secondIndex
              ? { ...card, state: CardState.MATCHED }
              : card
          )
        );
        setMatchedPairs(prev => prev + 1);
        setFlippedCardIndices([]);
        setIsChecking(false);
      } else {
        setWrongAttempts(prev => prev + 1);
        setTimeout(resetFlippedCards, 1000);
      }
    }
  }, [flippedCardIndices, cards, resetFlippedCards]);

  const handleCardFlip = (cardId: number) => {
    if (isChecking || flippedCardIndices.length === 2) return;

    const cardIndex = cards.findIndex(c => c.id === cardId);
    if (cardIndex === -1 || cards[cardIndex].state !== CardState.HIDDEN || flippedCardIndices.includes(cardIndex)) return;
    
    setCards(prevCards =>
      prevCards.map((card, index) =>
        index === cardIndex ? { ...card, state: CardState.VISIBLE } : card
      )
    );
    setFlippedCardIndices(prev => [...prev, cardIndex]);
  };

  const gridStyle = {
    gridTemplateColumns: `repeat(${levelConfig.cols}, minmax(0, 1fr))`,
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
      <MetricsDisplay level={levelConfig.level} time={time} attempts={wrongAttempts} />
      <div
        className="grid gap-2 md:gap-4 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-lg w-full"
        style={gridStyle}
      >
        {cards.map(card => (
          <Card key={card.id} card={card} onFlip={handleCardFlip} />
        ))}
      </div>
    </div>
  );
};