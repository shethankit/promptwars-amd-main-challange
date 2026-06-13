import { evaluateBudget, calculateWellnessScore, getMoodWeight, getStressWeight } from "../budget";
import { MOOD_WEIGHT, STRESS_WEIGHT, WELLNESS_THRESHOLD, OVERSTRESS_TIP } from "../constants";

describe("evaluateBudget", () => {
  it("returns withinBudget:true when wellness score is above threshold", () => {
    // mood=8, stress=3 → 8×0.6 + (10-3)×0.4 = 4.8 + 2.8 = 7.6
    const result = evaluateBudget(8, 3);
    expect(result.withinBudget).toBe(true);
    expect(result.score).toBeCloseTo(7.6);
    expect(result.tip).toBeUndefined();
  });

  it("returns withinBudget:false and prepends tip when over budget", () => {
    // mood=2, stress=9 → 2×0.6 + (10-9)×0.4 = 1.2 + 0.4 = 1.6
    const result = evaluateBudget(2, 9);
    expect(result.withinBudget).toBe(false);
    expect(result.score).toBeCloseTo(1.6);
    expect(result.tip).toBe(OVERSTRESS_TIP);
  });

  it("falls back to mood-only baseline when no stress level provided", () => {
    // no stressLevel → score = mood = 7
    const result = evaluateBudget(7);
    expect(result.withinBudget).toBe(true);
    expect(result.score).toBe(7);
    expect(result.tip).toBeUndefined();
  });

  it("falls back to mood-only and returns false when mood is low", () => {
    // no stressLevel → score = mood = 3
    const result = evaluateBudget(3);
    expect(result.withinBudget).toBe(false);
    expect(result.score).toBe(3);
    expect(result.tip).toBe(OVERSTRESS_TIP);
  });

  it("returns withinBudget:true when score is exactly at threshold", () => {
    // mood=5, stress=5 → 5×0.6 + (10-5)×0.4 = 3 + 2 = 5.0
    const result = evaluateBudget(5, 5);
    expect(result.withinBudget).toBe(true);
    expect(result.score).toBeCloseTo(WELLNESS_THRESHOLD);
  });

  it("returns withinBudget:false when score is just below threshold", () => {
    // mood=4, stress=6 → 4×0.6 + (10-6)×0.4 = 2.4 + 1.6 = 4.0
    const result = evaluateBudget(4, 6);
    expect(result.withinBudget).toBe(false);
    expect(result.score).toBeCloseTo(4.0);
  });
});

describe("calculateWellnessScore", () => {
  it("applies mood and stress split ratios correctly", () => {
    const mood = 8;
    const stress = 4;
    const expected = mood * MOOD_WEIGHT + (10 - stress) * STRESS_WEIGHT;
    expect(calculateWellnessScore(mood, stress)).toBeCloseTo(expected);
  });

  it("returns mood value directly when no stress provided", () => {
    expect(calculateWellnessScore(6)).toBe(6);
    expect(calculateWellnessScore(10)).toBe(10);
    expect(calculateWellnessScore(1)).toBe(1);
  });
});

describe("weight constants", () => {
  it("mood weight is 0.6", () => {
    expect(getMoodWeight()).toBe(MOOD_WEIGHT);
    expect(getMoodWeight()).toBe(0.6);
  });

  it("stress weight is 0.4", () => {
    expect(getStressWeight()).toBe(STRESS_WEIGHT);
    expect(getStressWeight()).toBe(0.4);
  });

  it("weights sum to 1.0", () => {
    expect(getMoodWeight() + getStressWeight()).toBeCloseTo(1.0);
  });
});
