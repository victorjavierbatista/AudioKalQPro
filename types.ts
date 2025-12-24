
export enum AppView {
  HOME = 'home',
  AMPLIFIERS = 'amplifiers',
  ACOUSTIC = 'acoustic',
  CROSSOVER = 'crossover',
  FORMULAS = 'formulas',
  CABLE_GAUGE = 'cable_gauge',
  PROTECTION = 'protection',
  SETTINGS = 'settings',
  PROJECTS = 'projects',
  CHAT = 'chat',
  POWER_SUPPLY = 'power_supply'
}

export interface Formula {
  id: string;
  name: string;
  category: string;
  description: string;
  equation: string;
  icon: string;
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
