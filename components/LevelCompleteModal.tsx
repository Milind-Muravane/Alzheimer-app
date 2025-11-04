
import React from 'react';
import { GameMetrics } from '../types';
import { CheckCircle, Trophy, Download, ArrowRight, RotateCw } from 'lucide-react';

interface LevelCompleteModalProps {
  metrics: GameMetrics;
  onNextLevel: () => void;
  onDownload: (format: 'json' | 'csv') => void;
  isGameOver: boolean;
}

export const LevelCompleteModal: React.FC<LevelCompleteModalProps> = ({ metrics, onNextLevel, onDownload, isGameOver }) => {
  const title = isGameOver ? 'Game Complete!' : `Level ${metrics.level} Complete!`;
  const Icon = isGameOver ? Trophy : CheckCircle;
  const nextActionText = isGameOver ? 'Play Again' : 'Next Level';
  const NextIcon = isGameOver ? RotateCw : ArrowRight;

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center animate-fade-in">
      <Icon className="mx-auto h-20 w-20 text-green-500" strokeWidth={1.5} />
      <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-4">{title}</h2>
      
      <div className="my-6 text-left space-y-3">
        <div className="flex justify-between items-baseline p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <span className="text-slate-500 dark:text-slate-300 font-medium">Time Taken</span>
          <span className="text-slate-800 dark:text-white font-semibold text-lg">{metrics.timeTaken}s</span>
        </div>
        <div className="flex justify-between items-baseline p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <span className="text-slate-500 dark:text-slate-300 font-medium">Wrong Attempts</span>
          <span className="text-slate-800 dark:text-white font-semibold text-lg">{metrics.wrongAttempts}</span>
        </div>
        <div className="flex justify-between items-baseline p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <span className="text-slate-500 dark:text-slate-300 font-medium">Accuracy</span>
          <span className="text-slate-800 dark:text-white font-semibold text-lg">{metrics.accuracy}%</span>
        </div>
      </div>

      <div className="flex flex-col space-y-3">
        <button
          onClick={onNextLevel}
          className="w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105 flex items-center justify-center space-x-2"
        >
          <span>{nextActionText}</span>
          <NextIcon className="h-5 w-5" />
        </button>
        <div className="flex space-x-3">
          <button
            onClick={() => onDownload('json')}
            className="w-full bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition flex items-center justify-center space-x-2"
          >
             <Download className="h-4 w-4" />
            <span>JSON</span>
          </button>
          <button
            onClick={() => onDownload('csv')}
            className="w-full bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition flex items-center justify-center space-x-2"
          >
             <Download className="h-4 w-4" />
            <span>CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
};
