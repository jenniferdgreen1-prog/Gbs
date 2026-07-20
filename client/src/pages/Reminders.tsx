import { FormEvent, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { api, Child, Reminder } from "../api";

interface LocationState {
  routineId?: string;
  routineTitle?: string;
}

function toLocalInputValue(date: Date) {
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export default function Reminders() {
  const location = useLocation();
  const state = (location.state as LocationState) || {};

  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState(state.routineTitle ? `Practice: ${state.routineTitle}` : "");
  const [notes, setNotes] = useState("");
  const [childId, setChildId] = useState<string>("");
  const [scheduleType, setScheduleType] = useState("once");
  const [scheduledAt, setScheduledAt] = useState(() => {
    const soon = new Date(Date.now() + 60 * 60 * 1000);
    return toLocalInputValue(soon);
  });
  const [error, setError] = useState<string | null>(null);

  function loadReminders() {
    setLoading(true);
    api
      .listReminders()
      .then(setReminders)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    api.listChildren().then(setChildren);
    loadReminders();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await api.createReminder({
        title,
        notes: notes || undefined,
        routineId: state.routineId,
        childId: childId || undefined,
        scheduleType,
        scheduledAt: new Date(scheduledAt).toISOString(),
      });
      setTitle("");
      setNotes("");
      loadReminders();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create reminder");
    }
  }

  async function handleComplete(id: string) {
    await api.completeReminder(id);
    loadReminders();
  }

  async function handleDelete(id: string) {
    await api.deleteReminder(id);
    setReminders((prev) => prev.filter((r) => r.id !== id));
  }

  const now = Date.now();
  const upcoming = reminders
    .filter((r) => r.isActive)
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-brand-800">Reminders</h1>
        <p className="text-brand-600 mt-1">
          Schedule nudges to practice specific techniques at home.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-brand-100 p-5 space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Practice visual schedule at breakfast"
            className="w-full border border-brand-200 rounded-md px-3 py-2"
          />
        </div>
        {children.length > 0 && (
          <div>
            <label className="block text-sm font-medium mb-1">Child (optional)</label>
            <select
              value={childId}
              onChange={(e) => setChildId(e.target.value)}
              className="w-full border border-brand-200 rounded-md px-3 py-2"
            >
              <option value="">General reminder</option>
              {children.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">When</label>
            <input
              type="datetime-local"
              required
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="w-full border border-brand-200 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Repeats</label>
            <select
              value={scheduleType}
              onChange={(e) => setScheduleType(e.target.value)}
              className="w-full border border-brand-200 rounded-md px-3 py-2"
            >
              <option value="once">Just once</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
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
          Create reminder
        </button>
      </form>

      <div>
        <h2 className="font-semibold text-brand-700 mb-3">Upcoming</h2>
        {loading && <p className="text-brand-500">Loading…</p>}
        {!loading && upcoming.length === 0 && (
          <p className="text-brand-500 text-sm">No reminders yet.</p>
        )}
        <ul className="space-y-2">
          {upcoming.map((r) => {
            const due = new Date(r.scheduledAt).getTime() <= now;
            return (
              <li
                key={r.id}
                className={`bg-white rounded-lg border p-3 text-sm ${
                  due ? "border-brand-400" : "border-brand-100"
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <div className="font-medium">{r.title}</div>
                    <div className="text-brand-500">
                      {new Date(r.scheduledAt).toLocaleString()} · {r.scheduleType}
                      {r.child && ` · ${r.child.name}`}
                      {r.routine && ` · ${r.routine.title}`}
                    </div>
                    {r.notes && <div className="text-brand-600 mt-1">{r.notes}</div>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleComplete(r.id)}
                      className="text-brand-700 underline"
                    >
                      Done
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="text-brand-400 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
