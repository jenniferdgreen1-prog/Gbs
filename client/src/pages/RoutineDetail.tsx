import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, RoutineDetail as RoutineDetailType } from "../api";

export default function RoutineDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [routine, setRoutine] = useState<RoutineDetailType | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    api
      .getRoutine(slug)
      .then((r) => {
        setRoutine(r);
        setStepIndex(0);
      })
      .catch(() => setError("Routine not found"));
  }, [slug]);

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p className="text-red-600">{error}</p>
        <Link to="/routines" className="underline text-brand-700">
          Back to routines
        </Link>
      </div>
    );
  }

  if (!routine) {
    return <div className="max-w-2xl mx-auto px-4 py-8 text-brand-500">Loading…</div>;
  }

  const step = routine.steps[stepIndex];
  const isLast = stepIndex === routine.steps.length - 1;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link to="/routines" className="text-sm text-brand-600 underline">
        ← Back to routines
      </Link>
      <h1 className="text-2xl font-semibold text-brand-800 mt-2">{routine.title}</h1>
      <p className="text-brand-600 mt-1">{routine.summary}</p>

      <div className="bg-brand-100 rounded-md p-3 mt-4 text-sm text-brand-800">
        <span className="font-semibold">When to use this: </span>
        {routine.whenToUse}
      </div>

      <div className="mt-6 bg-white rounded-lg border border-brand-100 p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-500">
            Step {stepIndex + 1} of {routine.steps.length}
          </span>
          <div className="flex gap-1">
            {routine.steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 w-6 rounded-full ${
                  i <= stepIndex ? "bg-brand-600" : "bg-brand-100"
                }`}
              />
            ))}
          </div>
        </div>
        <h2 className="text-lg font-semibold text-brand-800">{step.title}</h2>
        <p className="text-brand-700 mt-2 leading-relaxed">{step.instruction}</p>

        <div className="flex justify-between mt-6">
          <button
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            disabled={stepIndex === 0}
            className="px-4 py-2 rounded-md border border-brand-200 disabled:opacity-40"
          >
            Back
          </button>
          {!isLast ? (
            <button
              onClick={() => setStepIndex((i) => Math.min(routine.steps.length - 1, i + 1))}
              className="px-4 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700"
            >
              Next step
            </button>
          ) : (
            <button
              onClick={() =>
                navigate("/progress", { state: { routineId: routine.id, routineTitle: routine.title } })
              }
              className="px-4 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700"
            >
              Done — log how it went
            </button>
          )}
        </div>
      </div>

      <div className="mt-4">
        <button
          onClick={() =>
            navigate("/reminders", { state: { routineId: routine.id, routineTitle: routine.title } })
          }
          className="text-sm text-brand-700 underline"
        >
          Set a reminder to practice this
        </button>
      </div>
    </div>
  );
}
