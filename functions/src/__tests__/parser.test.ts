import { parsePlan } from "../parser";
import type { GeminiAnalysisResponse } from "../types";

const validPlan: GeminiAnalysisResponse = {
  stressTriggers: [
    { trigger: "Exam in 3 days", severity: "high", description: "Time pressure" },
  ],
  emotionalPatterns: [
    { pattern: "Procrastination spiral", frequency: "recurring", context: "Evening study sessions" },
  ],
  copingStrategies: [
    { strategy: "Pomodoro technique", description: "25-min focused blocks", timing: "immediate", effectiveness: "Reduces overwhelm" },
  ],
  mindfulnessExercise: {
    name: "Box Breathing",
    duration: 300,
    instructions: ["Inhale 4 counts", "Hold 4 counts", "Exhale 4 counts"],
    difficulty: "beginner",
  },
  motivationalMessage: "You are making progress every day.",
  keyInsights: ["Stress peaks at night", "Short breaks help retention"],
};

describe("parsePlan", () => {
  it("accepts a valid plan", () => {
    expect(() => parsePlan(validPlan)).not.toThrow();
    const result = parsePlan(validPlan);
    expect(result.motivationalMessage).toBe(validPlan.motivationalMessage);
  });

  it("throws when motivationalMessage is missing", () => {
    const { motivationalMessage: _omitted, ...rest } = validPlan;
    expect(() => parsePlan(rest)).toThrow(/motivationalMessage/i);
  });

  it("throws when mindfulnessExercise is missing", () => {
    const { mindfulnessExercise: _omitted, ...rest } = validPlan;
    expect(() => parsePlan(rest)).toThrow(/mindfulnessExercise/i);
  });

  it("throws when stressTriggers entry has invalid severity", () => {
    const bad = {
      ...validPlan,
      stressTriggers: [{ trigger: "x", severity: "critical", description: "y" }],
    };
    expect(() => parsePlan(bad)).toThrow();
  });

  it("throws when mindfulnessExercise has negative duration", () => {
    const bad = {
      ...validPlan,
      mindfulnessExercise: { ...validPlan.mindfulnessExercise, duration: -60 },
    };
    expect(() => parsePlan(bad)).toThrow(/duration/i);
  });

  it("throws when mindfulnessExercise has zero duration", () => {
    const bad = {
      ...validPlan,
      mindfulnessExercise: { ...validPlan.mindfulnessExercise, duration: 0 },
    };
    expect(() => parsePlan(bad)).toThrow(/duration/i);
  });

  it("throws when null is passed", () => {
    expect(() => parsePlan(null)).toThrow();
  });

  it("throws when non-object is passed", () => {
    expect(() => parsePlan("not an object")).toThrow();
    expect(() => parsePlan(42)).toThrow();
  });

  it("accepts empty arrays for optional list fields", () => {
    const plan = {
      ...validPlan,
      stressTriggers: [],
      emotionalPatterns: [],
      copingStrategies: [],
      keyInsights: [],
    };
    expect(() => parsePlan(plan)).not.toThrow();
    const result = parsePlan(plan);
    expect(result.stressTriggers).toHaveLength(0);
    expect(result.keyInsights).toHaveLength(0);
  });

  it("throws when copingStrategy has invalid timing", () => {
    const bad = {
      ...validPlan,
      copingStrategies: [
        { strategy: "x", description: "y", timing: "monthly", effectiveness: "z" },
      ],
    };
    expect(() => parsePlan(bad)).toThrow();
  });

  it("throws when emotionalPattern has invalid frequency", () => {
    const bad = {
      ...validPlan,
      emotionalPatterns: [
        { pattern: "x", frequency: "always", context: "y" },
      ],
    };
    expect(() => parsePlan(bad)).toThrow();
  });
});
