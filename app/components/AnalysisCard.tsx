import type { StressTrigger, EmotionalPattern } from "@/lib/types";
import { SEVERITY_COLORS } from "@/lib/constants";

interface TriggerItemProps {
  trigger: StressTrigger;
}

function TriggerItem({ trigger }: TriggerItemProps) {
  const colorClass = SEVERITY_COLORS[trigger.severity] ?? "text-gray-700";
  return (
    <li className="flex flex-col gap-1 py-2 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className={`text-xs font-bold uppercase ${colorClass}`}>
          {trigger.severity}
        </span>
        <span className="font-medium text-sm">{trigger.trigger}</span>
      </div>
      <p className="text-sm text-gray-600">{trigger.description}</p>
    </li>
  );
}

interface PatternItemProps {
  pattern: EmotionalPattern;
}

function PatternItem({ pattern }: PatternItemProps) {
  return (
    <li className="flex flex-col gap-1 py-2 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="text-xs font-bold uppercase text-indigo-600">
          {pattern.frequency}
        </span>
        <span className="font-medium text-sm">{pattern.pattern}</span>
      </div>
      <p className="text-sm text-gray-600">{pattern.context}</p>
    </li>
  );
}

interface AnalysisCardProps {
  stressTriggers: StressTrigger[];
  emotionalPatterns: EmotionalPattern[];
  motivationalMessage: string;
}

export default function AnalysisCard({ stressTriggers, emotionalPatterns, motivationalMessage }: AnalysisCardProps) {
  return (
    <article className="border border-gray-200 rounded-lg overflow-hidden">
      <blockquote className="bg-indigo-50 border-l-4 border-indigo-400 px-4 py-3 italic text-sm text-indigo-900">
        {motivationalMessage}
      </blockquote>

      {stressTriggers.length > 0 && (
        <section aria-label="Stress Triggers" className="px-4 py-3">
          <h3 className="font-semibold text-sm mb-2">Stress Triggers</h3>
          <ul className="divide-y divide-gray-100">
            {stressTriggers.map((t, i) => <TriggerItem key={i} trigger={t} />)}
          </ul>
        </section>
      )}

      {emotionalPatterns.length > 0 && (
        <section aria-label="Emotional Patterns" className="px-4 py-3 border-t border-gray-100">
          <h3 className="font-semibold text-sm mb-2">Emotional Patterns</h3>
          <ul>
            {emotionalPatterns.map((p, i) => <PatternItem key={i} pattern={p} />)}
          </ul>
        </section>
      )}
    </article>
  );
}
