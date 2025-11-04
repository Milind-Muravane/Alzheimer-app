export enum CardState {
  HIDDEN,
  VISIBLE,
  MATCHED,
}

export interface CardData {
  id: number;
  symbol: string;
  state: CardState;
}

export interface LevelConfig {
  level: number;
  rows: number;
  cols: number;
}

export interface GameMetrics {
  playerId: string;
  level: number;
  timeTaken: number;
  wrongAttempts: number;
  accuracy: number;
}

export interface PlayerProfile {
  playerId: string;
  age: number | '';
  gender: 'Male' | 'Female' | 'Prefer not to say' | '';
  education: 'Less than high school' | 'Graduate' | 'Postgraduate' | '';
  dementiaHistory: 'Yes' | 'No' | 'Not Sure' | '';
  neurologicalDisorder: 'Yes' | 'No' | '';
}

export enum GameState {
  ONBOARDING,
  MENU,
  PLAYING,
  LEVEL_CLEARED,
  GAME_OVER,
}
