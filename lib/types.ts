import { Timestamp } from "firebase/firestore";

// ===== Auth Types =====

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
  examType: ExamType | null;
}

export interface AuthResponse {
  success: boolean;
  data?: AuthUser;
  error?: string;
  code?: string;
}

// ===== User Types =====

export type ExamType = "NEET" | "JEE" | "CUET" | "CAT" | "GATE" | "UPSC" | "BOARD";

export type AITone = "supportive" | "motivational" | "practical";

export interface User {
  uid: string;
  email: string;
  displayName: string;
  examType: ExamType | null;
  preferredTone: AITone;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  streakDays: number;
  totalEntries: number;
}

// ===== Entry Types =====

export interface Entry {
  entryId: string;
  userId: string;
  journalText: string;
  mood: number;
  stressLevel?: number;
  examType?: ExamType | null;
  tags: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
  hasAnalysis: boolean;
  wordCount: number;
}

export interface EntryInput {
  journalText: string;
  mood: number;
  stressLevel?: number;
  examType?: ExamType | null;
  tags?: string[];
}

// ===== Analysis Types =====

export interface StressTrigger {
  trigger: string;
  severity: "low" | "medium" | "high";
  description: string;
}

export interface EmotionalPattern {
  pattern: string;
  frequency: "occasional" | "recurring" | "persistent";
  context: string;
}

export interface CopingStrategy {
  strategy: string;
  description: string;
  timing: "immediate" | "daily" | "weekly";
  effectiveness: string;
}

export interface MindfulnessExercise {
  name: string;
  duration: number;
  instructions: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
}

export interface Analysis {
  entryId: string;
  userId: string;
  stressTriggers: StressTrigger[];
  emotionalPatterns: EmotionalPattern[];
  copingStrategies: CopingStrategy[];
  mindfulnessExercise: MindfulnessExercise;
  motivationalMessage: string;
  keyInsights: string[];
  createdAt: Timestamp;
  modelUsed: string;
}

export interface AnalysisInput {
  entryId: string;
  journalText: string;
  mood: number;
  stressLevel?: number;
  examType?: ExamType | null;
}

// ===== Gemini Response Types =====

export interface GeminiAnalysisResponse {
  stressTriggers: StressTrigger[];
  emotionalPatterns: EmotionalPattern[];
  copingStrategies: CopingStrategy[];
  mindfulnessExercise: MindfulnessExercise;
  motivationalMessage: string;
  keyInsights: string[];
}

// ===== API Request/Response Types =====

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data?: {
    items: T[];
    totalCount: number;
    limit: number;
    offset: number;
  };
  error?: string;
}

// ===== Auth API Types =====

export interface SignupRequest {
  email: string;
  password: string;
  displayName: string;
  examType?: ExamType | null;
}

export interface SigninRequest {
  email: string;
  password: string;
}

// ===== Entry API Types =====

export interface CreateEntryRequest {
  journalText: string;
  mood: number;
  stressLevel?: number;
  examType?: ExamType | null;
  tags?: string[];
}

export interface UpdateEntryRequest {
  journalText?: string;
  mood?: number;
  stressLevel?: number;
  tags?: string[];
}

export interface GetEntriesQuery {
  limit?: number;
  offset?: number;
  sort?: "newest" | "oldest";
}

// ===== Analysis API Types =====

export interface AnalyzeRequest {
  entryId: string;
  journalText: string;
  mood: number;
  stressLevel?: number;
  examType?: ExamType | null;
}

export type AnalyzeResponse = ApiResponse<Analysis>;

// ===== Trends API Types =====

export interface DailyMoodData {
  date: string;
  mood: number;
  entryCount: number;
}

export interface DailyStressData {
  date: string;
  stress: number;
}

export interface TriggerFrequency {
  trigger: string;
  frequency: number;
}

export interface PatternFrequency {
  pattern: string;
  frequency: number;
}

export interface MoodTrend {
  daily: DailyMoodData[];
  average: number;
  min: number;
  max: number;
}

export interface StressTrend {
  daily: DailyStressData[];
  average: number;
}

export interface EntryFrequency {
  daysWithEntries: number;
  totalEntries: number;
  averageEntriesPerDay: number;
}

export interface TrendsResponse {
  success: boolean;
  data?: {
    period: number;
    moodTrend: MoodTrend;
    stressTrend: StressTrend;
    topTriggers: TriggerFrequency[];
    topPatterns: PatternFrequency[];
    entryFrequency: EntryFrequency;
  };
  error?: string;
}

export interface GetTrendsQuery {
  days?: 7 | 14 | 30;
}

// ===== Form State Types =====

export interface FormState<T> {
  values: T;
  errors: Record<keyof T, string | undefined>;
  touched: Record<keyof T, boolean>;
  isDirty: boolean;
  isSubmitting: boolean;
}

// ===== Hook State Types =====

export interface UseAuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface UseEntriesState {
  entries: Entry[];
  isLoading: boolean;
  error: string | null;
  totalCount: number;
}

export interface UseAnalysisState {
  analysis: Analysis | null;
  isLoading: boolean;
  error: string | null;
}

export interface UseTrendsState {
  trends: TrendsResponse["data"] | null;
  isLoading: boolean;
  error: string | null;
}
