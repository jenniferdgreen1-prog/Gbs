import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { api, Child, ProgressLog } from "../api";

interface LocationState {
  routineId?: string;
  routineTitle?: string;
}

function RatingTrendChart({ logs }: { logs: ProgressLog[] }) {
  const rated = logs
    .filter((l) => l.rating != null)
    .slice()
    .sort((a, b) => new Date(a.loggedAt).getTime() - new Date(b.loggedAt).getTime())
    .slice(-14);

  if (rated.length < 2) {
    return (
      <p className="text-sm text-brand-500">
        Log a few entries with a rating to see a trend chart here.
      </p>
    );
  }

  const width = 560;
  const height = 140;
  const padding = 20;
  const maxRating = 5;
  const stepX = (width - padding * 2) / (rated.length - 1);

  const points = rated.map((log, i) => {
    const x = padding + i * stepX;
    const y = height - padding - ((log.rating! - 1) / (maxRating - 1)) * (height - padding * 2);
    return { x, y };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-36">
      <line
        x1={padding}
        y1={height - padding}
        x2={width - padding}
        y2={height - padding}
        stroke="#dcefe8"
      />
      <path d={path} fill="none" stroke="#3f8f77" strokeWidth={2} />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3} fill="#295c4d" />
      ))}
    </svg>
  );
}

export default function Progress() {
  const location = useLocation();
  const state = (location.state as LocationState) || {};

  const [children, setChildren] = useState<Child[]>([]);
  const [logs, setLogs] = useState<ProgressLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterChildId, setFilterChildId] = useState<string>("all");

  const [childId, setChildId] = useState("");
  const [behavior, setBehavior] = useState("");
  const [antecedent, setAntecedent] = useState("");
  const [consequence, setConsequence] = useState("");
  const [rating, setRating] = useState<number>(3);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  function loadLogs() {
    setLoading(true);
    api
      .listProgress()
      .then(setLogs)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    api.listChildren().then((list) => {
      setChildren(list);
      if (list.length > 0) setChildId(list[0].id);
    });
    loadLogs();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await api.createProgress({
        childId,
        behavior,
        antecedent: antecedent || undefined,
        consequence: consequence || undefined,
        rating,
        notes: notes || undefined,
        routineId: state.routineId,
      });
      setBehavior("");
      setAntecedent("");
      setConsequence("");
      setNotes("");
      loadLogs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save log");
    }
  }

  async function handleDelete(id: string) {
    await api.deleteProgress(id);
    setLogs((prev) => prev.filter((l) => l.id !== id));
  }

  const filteredLogs = useMemo(
    () => (filterChildId === "all" ? logs : logs.filter((l) => l.childId === filterChildId)),
    [logs, filterChildId]
  );

  const recentFirst = useMemo(
    () =>
      filteredLogs
        .slice()
        .sort((a, b) => new Date(b.loggedAt).getTime() - new Date(a.loggedAt).getTime()),
    [filteredLogs]
  );

  if (!loading && children.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-semibold text-brand-800 mb-2">Progress Tracker</h1>
        <p className="text-brand-600 mb-4">
          Add a child profile first so logs can be tracked per child.
        </p>
        <Link to="/children" className="bg-brand-600 text-white rounded-md px-4 py-2 inline-block">
          Add a child
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-brand-800">Progress Tracker</h1>
        <p className="text-brand-600 mt-1">
          Quick ABC-style logging: what happened before, the behavior, and what happened after.
        </p>
        {state.routineTitle && (
          <p className="text-sm text-brand-500 mt-1">
            Logging after: <span className="font-medium">{state.routineTitle}</span>
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-brand-100 p-5 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Child</label>
            <select
              required
              value={childId}
              onChange={(e) => setChildId(e.target.value)}
              className="w-full border border-brand-200 rounded-md px-3 py-2"
            >
              {children.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">How did it go? (1-5)</label>
            <input
              type="range"
              min={1}
              max={5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-sm text-brand-600">{rating} / 5</div>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Behavior observed</label>
          <input
            required
            value={behavior}
            onChange={(e) => setBehavior(e.target.value)}
            placeholder="e.g. hit sibling, used words to ask for a break"
            className="w-full border border-brand-200 rounded-md px-3 py-2"
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Antecedent (what happened before)</label>
            <input
              value={antecedent}
              onChange={(e) => setAntecedent(e.target.value)}
              className="w-full border border-brand-200 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Consequence (what happened after)</label>
            <input
              value={consequence}
              onChange={(e) => setConsequence(e.target.value)}
              className="w-full border border-brand-200 rounded-md px-3 py-2"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border border-brand-200 rounded-md px-3 py-2"
            rows={2}
          />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" className="bg-brand-600 text-white rounded-md px-4 py-2 hover:bg-brand-700">
          Save log
        </button>
      </form>

      <div className="bg-white rounded-lg border border-brand-100 p-5">
        <h2 className="font-semibold text-brand-700 mb-2">Rating trend (last 14 entries)</h2>
        <RatingTrendChart logs={filteredLogs} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-brand-700">Recent entries</h2>
          {children.length > 1 && (
            <select
              value={filterChildId}
              onChange={(e) => setFilterChildId(e.target.value)}
              className="border border-brand-200 rounded-md px-2 py-1 text-sm"
            >
              <option value="all">All children</option>
              {children.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
        </div>
        {loading && <p className="text-brand-500">Loading…</p>}
        {!loading && recentFirst.length === 0 && (
          <p className="text-brand-500 text-sm">No entries yet — log your first one above.</p>
        )}
        <ul className="space-y-2">
          {recentFirst.map((log) => (
            <li key={log.id} className="bg-white rounded-lg border border-brand-100 p-3 text-sm">
              <div className="flex justify-between">
                <span className="font-medium">
                  {log.child?.name ?? "Unknown child"} — {log.behavior}
                </span>
                <button
                  onClick={() => handleDelete(log.id)}
                  className="text-brand-400 hover:text-red-600"
                >
                  Delete
                </button>
              </div>
              <div className="text-brand-500 mt-1">
                {new Date(log.loggedAt).toLocaleString()}
                {log.rating != null && ` · rating ${log.rating}/5`}
                {log.routine && ` · ${log.routine.title}`}
              </div>
              {(log.antecedent || log.consequence) && (
                <div className="text-brand-600 mt-1">
                  {log.antecedent && <span>Before: {log.antecedent}. </span>}
                  {log.consequence && <span>After: {log.consequence}.</span>}
                </div>
              )}
              {log.notes && <div className="text-brand-600 mt-1 italic">{log.notes}</div>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
