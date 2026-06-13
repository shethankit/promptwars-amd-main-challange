import type { StressTrigger } from "@/lib/types";
import { WELLNESS_LEVELS, SEVERITY_COLORS } from "@/lib/constants";

type WellnessLevel = "good" | "moderate" | "high";

const computeWellnessLevel = (triggers: StressTrigger[]): WellnessLevel => {
  if (triggers.some((t) => t.severity === "high")) return "high";
  if (triggers.some((t) => t.severity === "medium")) return "moderate";
  return "good";
};

interface WellnessBadgeProps {
  level: WellnessLevel;
}

function WellnessBadge({ level }: WellnessBadgeProps) {
  const config = WELLNESS_LEVELS[level];
  return (
    <div role="status" aria-live="polite" aria-atomic="true"
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-semibold ${config.colorClass}`}>
      <span aria-hidden="true">{config.icon}</span>
      <span>{config.label}</span>
    </div>
  );
}

interface TriggerTableProps {
  triggers: StressTrigger[];
}

function TriggerTable({ triggers }: TriggerTableProps) {
  if (triggers.length === 0) return null;
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-gray-50 text-left">
          <th scope="col" className="px-3 py-2 font-semibold border border-gray-200">Trigger</th>
          <th scope="col" className="px-3 py-2 font-semibold border border-gray-200">Severity</th>
          <th scope="col" className="px-3 py-2 font-semibold border border-gray-200">Description</th>
        </tr>
      </thead>
      <tbody>
        {triggers.map((t, i) => (
          <tr key={i} className="border-b border-gray-100">
            <td className="px-3 py-2 border border-gray-200">{t.trigger}</td>
            <td className={`px-3 py-2 border border-gray-200 font-medium ${SEVERITY_COLORS[t.severity]}`}>
              <span aria-hidden="true">{t.severity === "high" ? "⚠ " : t.severity === "medium" ? "! " : "✓ "}</span>
              {t.severity}
            </td>
            <td className="px-3 py-2 border border-gray-200 text-gray-600">{t.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface WellnessSummaryProps {
  stressTriggers: StressTrigger[];
  keyInsights: string[];
}

export default function WellnessSummary({ stressTriggers, keyInsights }: WellnessSummaryProps) {
  const level = computeWellnessLevel(stressTriggers);
  return (
    <section aria-label="Wellness Summary" className="flex flex-col gap-4 border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="font-semibold text-base">Wellness Summary</h2>
        <WellnessBadge level={level} />
      </div>

      {stressTriggers.length > 0 && (
        <div className="overflow-x-auto">
          <TriggerTable triggers={stressTriggers} />
        </div>
      )}

      {keyInsights.length > 0 && (
        <div>
          <h3 className="font-semibold text-sm mb-2">Key Insights</h3>
          <ul className="list-disc list-inside space-y-1">
            {keyInsights.map((insight, i) => (
              <li key={i} className="text-sm text-gray-700">{insight}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
