import { z } from "zod";
import {
  SEVERITY_LEVELS,
  FREQUENCY_LEVELS,
  TIMING_OPTIONS,
  DIFFICULTY_LEVELS,
  MIN_MINDFULNESS_DURATION,
} from "./constants";
import type { GeminiAnalysisResponse } from "./types";

const stressTriggerSchema = z.object({
  trigger: z.string().min(1, "Trigger text required"),
  severity: z.enum(SEVERITY_LEVELS),
  description: z.string().min(1, "Description required"),
});

const emotionalPatternSchema = z.object({
  pattern: z.string().min(1, "Pattern text required"),
  frequency: z.enum(FREQUENCY_LEVELS),
  context: z.string().min(1, "Context required"),
});

const copingStrategySchema = z.object({
  strategy: z.string().min(1, "Strategy name required"),
  description: z.string().min(1, "Description required"),
  timing: z.enum(TIMING_OPTIONS),
  effectiveness: z.string().min(1, "Effectiveness required"),
});

const mindfulnessExerciseSchema = z.object({
  name: z.string().min(1, "Exercise name required"),
  duration: z
    .number()
    .positive("Duration must be positive")
    .min(MIN_MINDFULNESS_DURATION, "Duration too short"),
  instructions: z
    .array(z.string().min(1))
    .min(1, "At least one instruction required"),
  difficulty: z.enum(DIFFICULTY_LEVELS),
});

const analysisResponseSchema = z.object({
  stressTriggers: z.array(stressTriggerSchema),
  emotionalPatterns: z.array(emotionalPatternSchema),
  copingStrategies: z.array(copingStrategySchema),
  mindfulnessExercise: mindfulnessExerciseSchema,
  motivationalMessage: z.string().min(1, "Motivational message required"),
  keyInsights: z.array(z.string()),
});

export const parsePlan = (raw: unknown): GeminiAnalysisResponse => {
  const result = analysisResponseSchema.safeParse(raw);

  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Invalid Gemini response schema — ${issues}`);
  }

  return result.data;
};
