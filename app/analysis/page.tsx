import { Suspense } from "react";
import Link from "next/link";
import AnalysisContent from "./AnalysisContent";

function LoadingFallback() {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="py-16 text-center text-gray-500">
      <span aria-hidden="true" className="text-3xl block mb-3">⏳</span>
      <p>Loading analysis…</p>
    </div>
  );
}

export default function AnalysisPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <Link href="/" className="text-sm text-indigo-600 hover:underline" aria-label="Back to home">
            ← Home
          </Link>
          <h1 className="text-xl font-bold text-indigo-700">Wellness Analysis</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <Suspense fallback={<LoadingFallback />}>
          <AnalysisContent />
        </Suspense>
      </main>
    </div>
  );
}
