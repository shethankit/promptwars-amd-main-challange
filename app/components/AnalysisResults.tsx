import type { GeminiAnalysisResponse } from "@/lib/types";
import AnalysisCard from "./AnalysisCard";
import CopingStrategiesList from "./CopingStrategiesList";
import WellnessSummary from "./WellnessSummary";
import MindfulnessExercise from "./MindfulnessExercise";

interface ShareButtonProps {
  analysisId: string;
}

function ShareButton({ analysisId }: ShareButtonProps) {
  return (
    <a
      href={`/analysis?id=${analysisId}`}
      className="text-sm text-indigo-600 underline hover:text-indigo-800"
      aria-label="Link to this analysis"
    >
      View full analysis →
    </a>
  );
}

interface AnalysisResultsProps {
  analysis: GeminiAnalysisResponse;
  analysisId: string;
  onReset: () => void;
}

export default function AnalysisResults({ analysis, analysisId, onReset }: AnalysisResultsProps) {
  return (
    <section aria-label="Analysis Results" className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-lg font-semibold">Your Wellness Insights</h2>
        <div className="flex items-center gap-4">
          <ShareButton analysisId={analysisId} />
          <button
            type="button" onClick={onReset}
            className="text-sm text-gray-600 underline hover:text-gray-800"
          >
            New entry
          </button>
        </div>
      </div>

      <WellnessSummary
        stressTriggers={analysis.stressTriggers}
        keyInsights={analysis.keyInsights}
      />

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
