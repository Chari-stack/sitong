
import React from 'react';

export enum GameStage {
  Intro = 0,
  Dress = 1,
  Eat = 2,
  Play = 3,
  Sleep = 4,
  Finished = 5
}

export type Language = 'zh' | 'en' | 'ko' | 'ja';

export type Category = 'hair' | 'outfit' | 'accessory' | 'action' | 'food' | 'place' | 'story';

export interface Stats {
  mood: number;
  energy: number;
}

export interface Choice {
  id: string;
  label: string; // Changed from labelKey to match usage
  icon: React.ReactNode;
  category?: Category;
  promptSuffix: string; 
  narrativePrompt: string;
  statsEffect?: Partial<Stats>;
}

export interface GameState {
  stage: GameStage;
  language: Language;
  stats: Stats;
  history: string[]; 
  dressSelection: Record<string, Choice>; // category -> Choice
  currentImageUrl: string | null;
  narrative: string;
  isLoading: boolean;
  error: string | null;
  reaction: string | null; // For CSS animations like 'shake', 'bounce'
}

export interface StageConfig {
  title: string; // Changed from titleKey to match usage
  description: string; // Changed from descriptionKey to match usage
  choices: Choice[];
  multiSelect?: boolean; 
}