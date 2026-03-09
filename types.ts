
export enum Pillar {
  BODY = 'Corpo',
  MENTE = 'Mente',
  ENERGIA = 'Energia',
  ESPIRITO = 'Espírito'
}

export type ArtifactType = 'treino' | 'cronograma' | 'planilha' | 'estrategia' | 'plano_mestre';
export type PlanType = 'free' | 'soberano';
export type TrophyRarity = 'comum' | 'raro' | 'epico' | 'reliquia';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  audioData?: string;
}

export interface Trophy {
  id: string;
  title: string;
  description: string;
  rarity: TrophyRarity;
  xpValue: number;
  unlockedAt?: string;
  icon: string;
}

export interface LevelTask {
  id: string;
  level: number;
  title: string;
  description: string;
  xpValue: number;
  completed: boolean;
  requiredCount?: number;
  currentCount?: number;
}

export interface StrategyArtifact {
  id: string;
  type: ArtifactType;
  title: string;
  content: string; 
  timestamp: string;
  isActive?: boolean;
}

export interface Mission {
  id: string;
  pillar: Pillar;
  title: string;
  completed: boolean;
  isCustom?: boolean;
  xpValue: number;
}

export interface UserAttributes {
  forca: number;
  consciencia: number;
  energia: number;
  foco: number;
  coragem: number;
  criatividade: number;
}

export type QuestType = 'main' | 'personal';

export interface Quest {
  id: string;
  type: QuestType;
  title: string;
  description: string;
  completed: boolean;
  xpValue: number;
  deadline?: string;
  subtasks?: { id: string; title: string; completed: boolean }[];
  evidenceUrl?: string; // For validation
}

export interface UserStats {
  vitalEnergy: number; 
  integrityLevel: number; 
  streak: number;
  level: number;
  firePoints: number;
  phase: string;
  archetype: string;
  onboarded: boolean;
  hasSeenTour: boolean;
  proofCompleted: boolean;
  plan: PlanType;
  history: { date: string; energy: number; points: number }[];
  lastCheckIn?: string; 
  pendingLevelUp: boolean;
  attributePoints: number;
  attributes: UserAttributes;
  unlockedTrophies: string[]; // IDs
  completedTasks: string[]; // IDs
  retentionDays: number; // For Level 3
  lastCrisisAt?: string;
  crisisCount: number;
}

export interface UserProfile {
  bodyType?: string;
  limitations?: string;
  goal?: string;
  paraísoPessoal?: string;
  sombra?: string; 
  dorPrincipal?: string;
  custoDaInercia?: string;
  xp: number;
}

export interface UserData {
  stats: UserStats;
  missions: Mission[];
  personalQuests: Quest[];
  name: string;
  email?: string;
  target: string;
  sabotagePatterns: string;
  artifacts: StrategyArtifact[];
  profile: UserProfile;
}
