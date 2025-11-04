import React from 'react';
import { CardData, CardState } from '../types';

interface CardProps {
  card: CardData;
  onFlip: (id: number) => void;
}

export const Card: React.FC<CardProps> = ({ card, onFlip }) => {
  const isFlippable = card.state === CardState.HIDDEN;

  const handleClick = () => {
    if (isFlippable) {
      onFlip(card.id);
    }
  };

  const baseClasses = "relative aspect-square rounded-lg shadow-md flex items-center justify-center cursor-pointer transition-all duration-500 [transform-style:preserve-3d]";
  const stateClasses = {
    [CardState.HIDDEN]: "bg-indigo-500 hover:bg-indigo-600",
    [CardState.VISIBLE]: "bg-slate-200 dark:bg-slate-700 [transform:rotateY(180deg)]",
    [CardState.MATCHED]: "bg-green-400 dark:bg-green-600 [transform:rotateY(180deg)] cursor-default",
  };

  return (
    <div className="[perspective:1000px]" onClick={handleClick}>
      <div className={`${baseClasses} ${stateClasses[card.state]}`}>
        <div className="absolute [backface-visibility:hidden]">
          {/* Back of the card - can be empty or have a pattern */}
        </div>
        <div className="absolute [transform:rotateY(180deg)] [backface-visibility:hidden]">
           <span className="text-3xl md:text-4xl select-none">
            {card.symbol}
          </span>
        </div>
      </div>
    </div>
  );
};