import { LevelConfig } from './types';

export const SYMBOLS: string[] = [
  '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯',
  '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆',
  '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋',
  '🐌', '🐞', '🐜', '🦟', '🦗', '🕷️', '🐢', '🐍', '🦎', '🐙',
];

export const LEVELS: LevelConfig[] = [
  { level: 1, rows: 2, cols: 2 }, // 2 pairs
  { level: 2, rows: 3, cols: 2 }, // 3 pairs
  { level: 3, rows: 4, cols: 3 }, // 6 pairs
  { level: 4, rows: 4, cols: 4 }, // 8 pairs
  { level: 5, rows: 4, cols: 5 }, // 10 pairs
];
