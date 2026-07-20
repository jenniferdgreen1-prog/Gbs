import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, Reminder } from "../api";

function formatUpcoming(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Dashboard() {
  const { user } = useAuth();
  const [reminders, setReminders] = useState<Reminder[]>([]);

  useEffect(() => {
    api.listReminders().then(setReminders).catch(() => setReminders([]));
  }, []);

  const upcoming = reminders
    .filter((r) => r.isActive)
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
    .slice(0, 3);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-brand-800">Welcome back, {user?.name}</h1>
        <p className="text-brand-600 mt-1">
          Practical ABA techniques you can use at home, one step at a time.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Link
          to="/routines"
          className="bg-white rounded-lg border border-brand-100 p-4 hover:shadow-md transition"
        >
          <h2 className="font-semibold text-brand-700">Guided Routines</h2>
          <p className="text-sm text-brand-600 mt-1">
            Step-by-step walkthroughs for common ABA techniques.
          </p>
        </Link>
        <Link
          to="/progress"
          className="bg-white rounded-lg border border-brand-100 p-4 hover:shadow-md transition"
        >
          <h2 className="font-semibold text-brand-700">Progress Tracker</h2>
          <p className="text-sm text-brand-600 mt-1">Log what happened and see trends over time.</p>
        </Link>
        <Link
          to="/reminders"
          className="bg-white rounded-lg border border-brand-100 p-4 hover:shadow-md transition"
        >
          <h2 className="font-semibold text-brand-700">Reminders</h2>
          <p className="text-sm text-brand-600 mt-1">
            Schedule when to practice specific techniques.
          </p>
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-4">
        <h2 className="font-semibold text-brand-700 mb-3">Upcoming reminders</h2>
        {upcoming.length === 0 ? (
          <p className="text-sm text-brand-500">
            No reminders yet.{" "}
            <Link to="/reminders" className="underline">
              Create one
            </Link>
            .
          </p>
        ) : (
          <ul className="space-y-2">
            {upcoming.map((r) => (
              <li key={r.id} className="flex justify-between text-sm">
                <span>{r.title}</span>
                <span className="text-brand-500">{formatUpcoming(r.scheduledAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-xs text-brand-400">
        This app offers general, parent-friendly information about ABA techniques. It is not a
        substitute for guidance from your child's BCBA or care team.
      </p>
    </div>
  );
}
