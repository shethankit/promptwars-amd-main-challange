"use client";

import { useState } from "react";
import type { MindfulnessExercise as MindfulnessExerciseType } from "@/lib/types";

const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins} min`;
};

interface ExerciseHeaderProps {
  exercise: MindfulnessExerciseType;
  isOpen: boolean;
  onToggle: () => void;
  panelId: string;
}

function ExerciseHeader({ exercise, isOpen, onToggle, panelId }: ExerciseHeaderProps) {
  const difficulty = DIFFICULTY_LABELS[exercise.difficulty] ?? exercise.difficulty;
  return (
    <button
      type="button" onClick={onToggle}
      aria-expanded={isOpen} aria-controls={panelId}
      className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors rounded-t-lg"
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-sm">{exercise.name}</span>
        <span className="text-xs text-gray-500">
          <span aria-hidden="true">⏱ </span>{formatDuration(exercise.duration)}
          {" · "}
          <span>{difficulty}</span>
        </span>
      </div>
      <span aria-hidden="true" className="text-gray-400 text-sm">{isOpen ? "▲" : "▼"}</span>
    </button>
  );
}

interface ExercisePanelProps {
  instructions: string[];
  panelId: string;
}

function ExercisePanel({ instructions, panelId }: ExercisePanelProps) {
  return (
    <div id={panelId} className="px-4 pb-4">
      <ol className="list-decimal list-inside space-y-2 mt-2">
        {instructions.map((step, i) => (
          <li key={i} className="text-sm text-gray-700">{step}</li>
        ))}
      </ol>
    </div>
  );
}

interface MindfulnessExerciseProps {
  exercise: MindfulnessExerciseType;
}

export default function MindfulnessExercise({ exercise }: MindfulnessExerciseProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = "mindfulness-panel";

  return (
    <section aria-label="Mindfulness Exercise" className="border border-indigo-200 rounded-lg bg-indigo-50">
      <h2 className="sr-only">Mindfulness Exercise</h2>
      <ExerciseHeader
        exercise={exercise} isOpen={isOpen} panelId={panelId}
        onToggle={() => setIsOpen((o) => !o)}
      />
      {isOpen && <ExercisePanel instructions={exercise.instructions} panelId={panelId} />}
    </section>
  );
}
