import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import cors from "cors";
import type { Request, Response } from "firebase-functions/v1";
import { analyzeJournal } from "./gemini";
import { evaluateBudget } from "./budget";
import {
  COLLECTION_ANALYSES,
  GEMINI_MODEL,
  MAX_JOURNAL_LENGTH,
  MIN_JOURNAL_LENGTH,
  MAX_MOOD,
  MIN_MOOD,
} from "./constants";
import type { AnalyzeRequest, AnalysisDocument } from "./types";

admin.initializeApp();
const db = admin.firestore();
const corsMiddleware = cors({ origin: true });

const getGeminiApiKey = (): string => {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  try {
    const cfg = functions.config() as Record<string, Record<string, string>>;
    return cfg.gemini?.api_key ?? "";
  } catch {
    return "";
  }
};

const validateInput = (body: unknown): AnalyzeRequest => {
  if (!body || typeof body !== "object") {
    throw new Error("Request body must be a JSON object");
  }

  const b = body as Record<string, unknown>;

  if (typeof b.entryId !== "string" || !b.entryId.trim()) {
    throw new Error("entryId is required");
  }
  if (typeof b.userId !== "string" || !b.userId.trim()) {
    throw new Error("userId is required");
  }
  if (typeof b.journalText !== "string") throw new Error("journalText is required");
  if (b.journalText.length < MIN_JOURNAL_LENGTH) throw new Error("journalText too short");
  if (b.journalText.length > MAX_JOURNAL_LENGTH) throw new Error("journalText too long");
  if (typeof b.mood !== "number" || b.mood < MIN_MOOD || b.mood > MAX_MOOD) {
    throw new Error(`mood must be a number between ${MIN_MOOD} and ${MAX_MOOD}`);
  }

  return b as unknown as AnalyzeRequest;
};

const writeAnalysis = async (
  req: AnalyzeRequest,
  analysis: Awaited<ReturnType<typeof analyzeJournal>>
): Promise<string> => {
  const doc: AnalysisDocument = {
    ...analysis,
    entryId: req.entryId,
    userId: req.userId,
    createdAt: admin.firestore.Timestamp.now(),
    modelUsed: GEMINI_MODEL,
  };

  const ref = db
    .collection(COLLECTION_ANALYSES)
    .doc(req.userId)
    .collection("items")
    .doc(req.entryId);

  await ref.set(doc);
  return ref.id;
};

const handleAnalyze = async (req: Request, res: Response): Promise<void> => {
  if (req.method !== "POST") {
    res.status(405).json({ success: false, error: "Method not allowed" });
    return;
  }

  let parsed: AnalyzeRequest;
  try {
    parsed = validateInput(req.body);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    res.status(400).json({ success: false, error: message });
    return;
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    functions.logger.error("GEMINI_API_KEY is not configured");
    res.status(500).json({ success: false, error: "Service configuration error" });
    return;
  }

  try {
    const wellness = evaluateBudget(parsed.mood, parsed.stressLevel);
    functions.logger.info("Wellness assessment", { score: wellness.score, withinBudget: wellness.withinBudget });

    const analysis = await analyzeJournal(parsed, apiKey);
    const analysisId = await writeAnalysis(parsed, analysis);

    res.status(200).json({ success: true, data: { analysisId, analysis } });
  } catch (err) {
    functions.logger.error("Analysis failed", { error: err instanceof Error ? err.message : String(err) });
    res.status(500).json({ success: false, error: "Analysis could not be completed. Please try again." });
  }
};

export const analyze = functions.https.onRequest((req, res) => {
  corsMiddleware(req, res, () => {
    void handleAnalyze(req, res);
  });
});
