// Gemini API
export const GEMINI_MODEL = "gemini-2.0-flash";
export const GEMINI_RETRY_LIMIT = 1;
export const GEMINI_TEMPERATURE = 0.7;
export const GEMINI_MAX_OUTPUT_TOKENS = 2048;

// Journal input limits
export const MAX_JOURNAL_LENGTH = 5000;
export const MIN_JOURNAL_LENGTH = 10;
export const MAX_TAGS = 10;

// Mood / stress scale
export const MIN_MOOD = 1;
export const MAX_MOOD = 10;
export const MIN_STRESS = 1;
export const MAX_STRESS = 10;

// Wellness scoring (budget model)
export const MOOD_WEIGHT = 0.6;
export const STRESS_WEIGHT = 0.4;
export const WELLNESS_THRESHOLD = 5;
export const OVERSTRESS_TIP =
  "Your stress levels are high. Take a 10-minute break and try the mindfulness exercise before studying.";

// Mindfulness exercise constraints
export const MIN_MINDFULNESS_DURATION = 60;
export const MAX_MINDFULNESS_DURATION = 1800;

// Allowed enum values
export const EXAM_TYPES = [
  "NEET",
  "JEE",
  "CUET",
  "CAT",
  "GATE",
  "UPSC",
  "BOARD",
] as const;

export const SEVERITY_LEVELS = ["low", "medium", "high"] as const;
export const FREQUENCY_LEVELS = [
  "occasional",
  "recurring",
  "persistent",
] as const;
export const TIMING_OPTIONS = ["immediate", "daily", "weekly"] as const;
export const DIFFICULTY_LEVELS = [
  "beginner",
  "intermediate",
  "advanced",
] as const;

// Firestore collections
export const COLLECTION_USERS = "users";
export const COLLECTION_ENTRIES = "entries";
export const COLLECTION_ANALYSES = "analyses";

// HTTP
export const FUNCTION_REGION = "us-central1";
export const ALLOWED_METHODS = ["POST"] as const;
