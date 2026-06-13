import {
  MOOD_WEIGHT,
  STRESS_WEIGHT,
  MAX_STRESS,
  WELLNESS_THRESHOLD,
  OVERSTRESS_TIP,
} from "./constants";
import type { WellnessAssessment } from "./types";

const calculateMoodComponent = (mood: number): number =>
  mood * MOOD_WEIGHT;

const calculateStressComponent = (stress: number): number =>
  (MAX_STRESS - stress) * STRESS_WEIGHT;

const calculateScoreFromMoodOnly = (mood: number): number => mood;

export const calculateWellnessScore = (
  mood: number,
  stressLevel?: number
): number => {
  if (stressLevel === undefined) {
    return calculateScoreFromMoodOnly(mood);
  }

  return calculateMoodComponent(mood) + calculateStressComponent(stressLevel);
};

export const evaluateBudget = (
  mood: number,
  stressLevel?: number
): WellnessAssessment => {
  const score = calculateWellnessScore(mood, stressLevel);
  const withinBudget = score >= WELLNESS_THRESHOLD;

  return {
    withinBudget,
    score,
    tip: withinBudget ? undefined : OVERSTRESS_TIP,
  };
};

export const getMoodWeight = (): number => MOOD_WEIGHT;

export const getStressWeight = (): number => STRESS_WEIGHT;
