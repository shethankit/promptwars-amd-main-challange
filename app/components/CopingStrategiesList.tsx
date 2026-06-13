"use client";

import { useState } from "react";
import type { CopingStrategy } from "@/lib/types";
import { TIMING_LABELS } from "@/lib/constants";

const TIMING_ORDER = ["immediate", "daily", "weekly"] as const;
type Timing = (typeof TIMING_ORDER)[number];

interface StrategyItemProps {
  strategy: CopingStrategy;
  groupId: string;
  index: number;
}

function StrategyItem({ strategy, groupId, index }: StrategyItemProps) {
  const [checked, setChecked] = useState(false);
  const id = `strategy-${groupId}-${index}`;
  return (
    <li className={`flex gap-3 py-2 ${checked ? "opacity-60" : ""}`}>
      <input
        type="checkbox" id={id} checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        aria-label={`Mark "${strategy.strategy}" as practiced`}
        className="mt-0.5 h-4 w-4 accent-indigo-600 flex-shrink-0"
      />
      <label htmlFor={id} className="flex flex-col gap-0.5 cursor-pointer">
        <span className="font-medium text-sm">{strategy.strategy}</span>
        <span className="text-sm text-gray-600">{strategy.description}</span>
        <span className="text-xs text-gray-400">{strategy.effectiveness}</span>
      </label>
    </li>
  );
}

interface CopingStrategiesListProps {
  strategies: CopingStrategy[];
}

export default function CopingStrategiesList({ strategies }: CopingStrategiesListProps) {
  if (strategies.length === 0) return null;

  const grouped = TIMING_ORDER.reduce<Record<Timing, CopingStrategy[]>>(
    (acc, timing) => {
      acc[timing] = strategies.filter((s) => s.timing === timing);
      return acc;
    },
    { immediate: [], daily: [], weekly: [] }
  );

  return (
    <section aria-label="Coping Strategies" className="flex flex-col gap-4">
      <h2 className="font-semibold text-base">Coping Strategies</h2>
      {TIMING_ORDER.filter((t) => grouped[t].length > 0).map((timing) => (
        <fieldset key={timing} className="border border-gray-200 rounded-lg px-4 py-3">
          <legend className="text-sm font-semibold px-1 text-indigo-700">
            {TIMING_LABELS[timing] ?? timing}
          </legend>
          <ul className="divide-y divide-gray-100 mt-1">
            {grouped[timing].map((s, i) => (
              <StrategyItem key={i} strategy={s} groupId={timing} index={i} />
            ))}
          </ul>
        </fieldset>
      ))}
    </section>
  );
}
