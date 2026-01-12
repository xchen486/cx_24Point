
export type Operator = '+' | '-' | '*' | '/';

export interface GameCard {
  id: string;
  value: number;
  label?: string; // e.g., "(4 + 2)"
  originalIds: string[];
}

export enum GameLevel {
  LEVEL_1 = 'LEVEL_1', // Easy, mostly 3x8, 4x6
  LEVEL_2 = 'LEVEL_2', // Simple 3-step logic
  LEVEL_3 = 'LEVEL_3', // Complex, distributive or large division
  LEVEL_4 = 'LEVEL_4'  // The real challenges
}

export interface LevelConfig {
  id: GameLevel;
  title: string;
  description: string;
  problems: number[][];
  color: string;
  rank: number;
}

export interface GameState {
  currentLevel: GameLevel;
  currentStage: number;
  totalStages: number;
  cards: GameCard[];
  history: GameCard[][];
  isWon: boolean;
  target: number;
}
