import { doc, getDoc } from "firebase/firestore";
import { getFirebaseDb } from "./firebase";
import {
  API_BASE_URL,
  ANALYZE_PATH,
  ANALYSES_COLLECTION,
  ITEMS_SUBCOLLECTION,
} from "./constants";
import type {
  GeminiAnalysisResponse,
  ExamType,
  AnalyzeRequest,
} from "./types";

export interface JournalInput {
  journalText: string;
  mood: number;
  stressLevel?: number;
  examType?: ExamType | null;
}

export interface AnalyzeResult {
  analysisId: string;
  analysis: GeminiAnalysisResponse;
}

const buildRequest = (input: JournalInput, userId: string): AnalyzeRequest => ({
  ...input,
  entryId: crypto.randomUUID(),
  userId,
});

const parseErrorMessage = async (res: Response): Promise<string> => {
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  return data.error ?? "Something went wrong. Please try again.";
};

export const analyzeJournal = async (
  input: JournalInput,
  userId: string
): Promise<AnalyzeResult> => {
  const body = buildRequest(input, userId);
  const res = await fetch(`${API_BASE_URL}${ANALYZE_PATH}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const message = await parseErrorMessage(res);
    throw new Error(message);
  }

  const data = (await res.json()) as { success: true; data: AnalyzeResult };
  return data.data;
};

export const fetchAnalysis = async (
  userId: string,
  analysisId: string
): Promise<GeminiAnalysisResponse> => {
  const db = getFirebaseDb();
  const ref = doc(db, ANALYSES_COLLECTION, userId, ITEMS_SUBCOLLECTION, analysisId);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    throw new Error("Analysis not found. It may have been deleted.");
  }

  return snap.data() as GeminiAnalysisResponse;
};
