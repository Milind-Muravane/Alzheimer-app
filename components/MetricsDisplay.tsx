
import React from 'react';
import { Timer, AlertCircle, BarChart } from 'lucide-react';

interface MetricsDisplayProps {
  level: number;
  time: number;
  attempts: number;
}

export const MetricsDisplay: React.FC<MetricsDisplayProps> = ({ level, time, attempts }) => {
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full mb-4 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md flex justify-around items-center text-slate-700 dark:text-slate-200">
      <div className="flex items-center space-x-2">
        <BarChart className="h-6 w-6 text-indigo-500" />
        <div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Level</span>
          <p className="text-xl font-bold">{level}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Timer className="h-6 w-6 text-indigo-500" />
        <div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Time</span>
          <p className="text-xl font-bold">{formatTime(time)}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <AlertCircle className="h-6 w-6 text-indigo-500" />
        <div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Wrong Tries</span>
          <p className="text-xl font-bold">{attempts}</p>
        </div>
      </div>
    </div>
  );
};
