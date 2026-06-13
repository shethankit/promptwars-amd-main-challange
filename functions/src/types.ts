import type { Timestamp } from "firebase-admin/firestore";

// ===== Shared Enum Types =====

export type ExamType =
  | "NEET"
  | "JEE"
  | "CUET"
  | "CAT"
  | "GATE"
  | "UPSC"
  | "BOARD";

export type SeverityLevel = "low" | "medium" | "high";
export type FrequencyLevel = "occasional" | "recurring" | "persistent";
export type TimingOption = "immediate" | "daily" | "weekly";
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

// ===== Gemini Analysis Types =====

export interface StressTrigger {
  trigger: string;
  severity: SeverityLevel;
  description: string;
}

export interface EmotionalPattern {
  pattern: string;
  frequency: FrequencyLevel;
  context: string;
}

export interface CopingStrategy {
  strategy: string;
  description: string;
  timing: TimingOption;
  effectiveness: string;
}

export interface MindfulnessExercise {
  name: string;
  duration: number;
  instructions: string[];
  difficulty: DifficultyLevel;
}

export interface GeminiAnalysisResponse {
  stressTriggers: StressTrigger[];
  emotionalPatterns: EmotionalPattern[];
  copingStrategies: CopingStrategy[];
  mindfulnessExercise: MindfulnessExercise;
  motivationalMessage: string;
  keyInsights: string[];
}

// ===== Request / Response Types =====

export interface AnalyzeRequest {
  entryId: string;
  userId: string;
  journalText: string;
  mood: number;
  stressLevel?: number;
  examType?: ExamType | null;
}

export interface AnalyzeHttpResponse {
  success: true;
  data: {
    analysisId: string;
    analysis: GeminiAnalysisResponse;
  };
}

export interface ErrorHttpResponse {
  success: false;
  error: string;
}

// ===== Firestore Document Types =====

export interface AnalysisDocument extends GeminiAnalysisResponse {
  entryId: string;
  userId: string;
  createdAt: Timestamp;
  modelUsed: string;
}

// ===== Wellness Budget Types =====

export interface WellnessAssessment {
  withinBudget: boolean;
  score: number;
  tip?: string;
}
