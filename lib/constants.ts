export const EXAM_TYPES = [
  "NEET",
  "JEE",
  "CUET",
  "CAT",
  "GATE",
  "UPSC",
  "BOARD",
] as const;

export const MIN_JOURNAL_LENGTH = 10;
export const MAX_JOURNAL_LENGTH = 5000;
export const MIN_MOOD = 1;
export const MAX_MOOD = 10;
export const MIN_STRESS = 1;
export const MAX_STRESS = 10;

export const WELLNESS_LEVELS = {
  good: { label: "Feeling Good", icon: "✓", colorClass: "text-green-700 bg-green-50 border-green-200" },
  moderate: { label: "Moderate Stress", icon: "!", colorClass: "text-yellow-700 bg-yellow-50 border-yellow-200" },
  high: { label: "High Stress", icon: "⚠", colorClass: "text-red-700 bg-red-50 border-red-200" },
} as const;

export const TIMING_LABELS: Record<string, string> = {
  immediate: "Do Now",
  daily: "Daily Practice",
  weekly: "Weekly Habit",
};

export const SEVERITY_COLORS: Record<string, string> = {
  low: "text-green-700",
  medium: "text-yellow-700",
  high: "text-red-700",
};

export const FIREBASE_PROJECT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "demo-project";

export const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? `http://127.0.0.1:5001/${FIREBASE_PROJECT_ID}/us-central1`
    : "";

export const ANALYZE_PATH = "/analyze";
export const ANALYSES_COLLECTION = "analyses";
export const ITEMS_SUBCOLLECTION = "items";
