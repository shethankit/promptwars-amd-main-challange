"use client";

import { useState, type FormEvent } from "react";
import type { JournalInput } from "@/lib/api";
import type { ExamType } from "@/lib/types";
import {
  EXAM_TYPES,
  MIN_JOURNAL_LENGTH,
  MAX_JOURNAL_LENGTH,
  MIN_MOOD,
  MAX_MOOD,
  MIN_STRESS,
  MAX_STRESS,
} from "@/lib/constants";

interface JournalFormProps {
  onSubmit: (input: JournalInput) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const INITIAL: JournalInput = { journalText: "", mood: 5, stressLevel: 5, examType: null };

function MoodRangeInput({ id, label, value, min, max, onChange }: {
  id: string; label: string; value: number; min: number; max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-medium text-sm">
        {label}: <strong aria-live="polite">{value}</strong> / {max}
      </label>
      <input
        type="range" id={id} min={min} max={max} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-indigo-600"
      />
    </div>
  );
}

function ExamTypeSelect({ id, value, onChange }: {
  id: string; value: ExamType | "" | null;
  onChange: (v: ExamType | null) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-medium text-sm">Exam Type (optional)</label>
      <select
        id={id} value={value ?? ""}
        onChange={(e) => onChange((e.target.value as ExamType) || null)}
        className="border border-gray-300 rounded px-3 py-2 text-sm"
      >
        <option value="">Select your exam…</option>
        {EXAM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
    </div>
  );
}

export default function JournalForm({ onSubmit, isLoading, error }: JournalFormProps) {
  const [values, setValues] = useState<JournalInput>(INITIAL);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit(values);
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-1">
        <label htmlFor="journalText" className="font-medium text-sm">
          How are you feeling today? <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="journalText" required
          minLength={MIN_JOURNAL_LENGTH} maxLength={MAX_JOURNAL_LENGTH}
          rows={6} value={values.journalText}
          onChange={(e) => setValues((v) => ({ ...v, journalText: e.target.value }))}
          placeholder="Write freely about your day, thoughts, stress…"
          className="border border-gray-300 rounded px-3 py-2 text-sm resize-y"
          aria-describedby={error ? "form-error" : undefined}
        />
        <span className="text-xs text-gray-500 text-right">
          {values.journalText.length} / {MAX_JOURNAL_LENGTH}
        </span>
      </div>

      <MoodRangeInput id="mood" label="Mood" value={values.mood} min={MIN_MOOD} max={MAX_MOOD}
        onChange={(v) => setValues((prev) => ({ ...prev, mood: v }))} />
      <MoodRangeInput id="stressLevel" label="Stress Level" value={values.stressLevel ?? MIN_STRESS}
        min={MIN_STRESS} max={MAX_STRESS}
        onChange={(v) => setValues((prev) => ({ ...prev, stressLevel: v }))} />
      <ExamTypeSelect id="examType" value={values.examType}
        onChange={(v) => setValues((prev) => ({ ...prev, examType: v }))} />

      {error && (
        <p id="form-error" role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
          <span aria-hidden="true">⚠ </span>{error}
        </p>
      )}

      <button type="submit" disabled={isLoading} aria-busy={isLoading}
        className="bg-indigo-600 text-white font-medium rounded py-2 px-6 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors">
        {isLoading ? "Analysing…" : "Get Wellness Insights"}
      </button>
    </form>
  );
}
