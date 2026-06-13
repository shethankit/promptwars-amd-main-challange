import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  GEMINI_MODEL,
  GEMINI_RETRY_LIMIT,
  GEMINI_TEMPERATURE,
  GEMINI_MAX_OUTPUT_TOKENS,
} from "./constants";
import { parsePlan } from "./parser";
import type { AnalyzeRequest, GeminiAnalysisResponse } from "./types";

const SYSTEM_INSTRUCTION = `You are an empathetic mental wellness companion for students preparing for competitive exams.
Analyze the journal entry and respond ONLY with valid JSON matching this exact schema:
{
  "stressTriggers": [{ "trigger": string, "severity": "low"|"medium"|"high", "description": string }],
  "emotionalPatterns": [{ "pattern": string, "frequency": "occasional"|"recurring"|"persistent", "context": string }],
  "copingStrategies": [{ "strategy": string, "description": string, "timing": "immediate"|"daily"|"weekly", "effectiveness": string }],
  "mindfulnessExercise": { "name": string, "duration": number, "instructions": [string], "difficulty": "beginner"|"intermediate"|"advanced" },
  "motivationalMessage": string,
  "keyInsights": [string]
}
Keep stressTriggers to max 3, copingStrategies to max 3, keyInsights to max 3. duration is in seconds (min 60).`;

const buildUserPrompt = (req: AnalyzeRequest): string =>
  `Student preparing for: ${req.examType ?? "competitive exams"}
Current mood: ${req.mood}/10${req.stressLevel !== undefined ? `\nStress level: ${req.stressLevel}/10` : ""}

Journal entry:
${req.journalText}`;

const parseGeminiText = (text: string): unknown => {
  const cleaned = text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
  return JSON.parse(cleaned) as unknown;
};

const callOnce = async (
  model: ReturnType<GoogleGenerativeAI["getGenerativeModel"]>,
  prompt: string
): Promise<unknown> => {
  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: GEMINI_TEMPERATURE,
      maxOutputTokens: GEMINI_MAX_OUTPUT_TOKENS,
    },
  });

  const text = result.response.text();
  return parseGeminiText(text);
};

const callWithRetry = async (
  model: ReturnType<GoogleGenerativeAI["getGenerativeModel"]>,
  prompt: string,
  attempt: number
): Promise<unknown> => {
  try {
    return await callOnce(model, prompt);
  } catch (err) {
    if (attempt >= GEMINI_RETRY_LIMIT) throw err;
    return callWithRetry(model, prompt, attempt + 1);
  }
};

export const analyzeJournal = async (
  req: AnalyzeRequest,
  apiKey: string
): Promise<GeminiAnalysisResponse> => {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: GEMINI_MODEL,
    systemInstruction: SYSTEM_INSTRUCTION,
  });

  const prompt = buildUserPrompt(req);
  const raw = await callWithRetry(model, prompt, 0);
  return parsePlan(raw);
};
