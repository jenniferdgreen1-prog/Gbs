import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, RoutineSummary } from "../api";

export default function Routines() {
  const [routines, setRoutines] = useState<RoutineSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listRoutines()
      .then(setRoutines)
      .finally(() => setLoading(false));
  }, []);

  const grouped = routines.reduce<Record<string, RoutineSummary[]>>((acc, r) => {
    (acc[r.category] ||= []).push(r);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-brand-800 mb-1">Guided Routines</h1>
      <p className="text-brand-600 mb-6">
        Step-by-step walkthroughs for common ABA techniques you can follow in the moment.
      </p>

      {loading && <p className="text-brand-500">Loading…</p>}

      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} className="mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-500 mb-2">
            {category}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {items.map((r) => (
              <Link
                key={r.id}
                to={`/routines/${r.slug}`}
                className="bg-white rounded-lg border border-brand-100 p-4 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-brand-700">{r.title}</h3>
                <p className="text-sm text-brand-600 mt-1">{r.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
