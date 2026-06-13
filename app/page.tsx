"use client";

import { useState } from "react";
import { analyzeJournal, type JournalInput, type AnalyzeResult } from "@/lib/api";
import JournalForm from "./components/JournalForm";
import AnalysisResults from "./components/AnalysisResults";

type PageView = "form" | "results";

const ANONYMOUS_USER_ID = "anonymous";

export default function HomePage() {
  const [view, setView] = useState<PageView>("form");
  const [result, setResult] = useState<AnalyzeResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (input: JournalInput): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeJournal(input, ANONYMOUS_USER_ID);
      setResult(data);
      setView("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = (): void => {
    setView("form");
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-xl font-bold text-indigo-700">Mental Wellness Tracker</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            AI-powered support for exam preparation stress
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div aria-busy={isLoading} aria-live="polite">
          {view === "form" && (
            <section aria-label="Journal Entry">
              <h2 className="text-base font-semibold mb-4">Today&apos;s Entry</h2>
              <JournalForm onSubmit={handleSubmit} isLoading={isLoading} error={error} />
            </section>
          )}

          {view === "results" && result && (
            <AnalysisResults
              analysis={result.analysis}
              analysisId={result.analysisId}
              onReset={handleReset}
            />
          )}
        </div>
      </main>
    </div>
  );
}
