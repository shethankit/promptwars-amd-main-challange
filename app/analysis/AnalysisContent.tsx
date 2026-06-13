"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { fetchAnalysis } from "@/lib/api";
import type { GeminiAnalysisResponse } from "@/lib/types";
import AnalysisCard from "../components/AnalysisCard";
import CopingStrategiesList from "../components/CopingStrategiesList";
import WellnessSummary from "../components/WellnessSummary";
import MindfulnessExercise from "../components/MindfulnessExercise";

const ANONYMOUS_USER_ID = "anonymous";

function LoadingState() {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="py-16 text-center">
      <span aria-hidden="true" className="text-3xl block mb-3">⏳</span>
      <p className="text-gray-600">Loading your analysis…</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
      <p className="text-red-700 text-sm"><span aria-hidden="true">⚠ </span>{message}</p>
      <Link href="/" className="mt-3 inline-block text-sm text-indigo-600 underline">
        Back to home
      </Link>
    </div>
  );
}

export default function AnalysisContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [analysis, setAnalysis] = useState<GeminiAnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const load = async (): Promise<void> => {
      try {
        const data = await fetchAnalysis(ANONYMOUS_USER_ID, id);
        setAnalysis(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load analysis.");
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [id]);

  if (!id) return <ErrorState message="No analysis ID in URL. Please go back and generate a new entry." />;
  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!analysis) return null;

  return (
    <section aria-label="Saved Analysis" className="flex flex-col gap-6">
      <WellnessSummary stressTriggers={analysis.stressTriggers} keyInsights={analysis.keyInsights} />
      <AnalysisCard
        stressTriggers={analysis.stressTriggers}
        emotionalPatterns={analysis.emotionalPatterns}
        motivationalMessage={analysis.motivationalMessage}
      />
      <CopingStrategiesList strategies={analysis.copingStrategies} />
      <MindfulnessExercise exercise={analysis.mindfulnessExercise} />
    </section>
  );
}
