import { FormEvent, useEffect, useState } from "react";
import { api, Child } from "../api";

export default function Children() {
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  function load() {
    setLoading(true);
    api
      .listChildren()
      .then(setChildren)
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await api.createChild({ name, notes: notes || undefined });
      setName("");
      setNotes("");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add child");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this child profile? Their progress logs and reminders will be deleted too.")) {
      return;
    }
    await api.deleteChild(id);
    setChildren((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-brand-800">Children</h1>
        <p className="text-brand-600 mt-1">
          Add a profile for each child so progress and reminders stay separate.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-brand-100 p-5 space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Child's name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-brand-200 rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. age, current goals"
            className="w-full border border-brand-200 rounded-md px-3 py-2"
            rows={2}
          />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" className="bg-brand-600 text-white rounded-md px-4 py-2 hover:bg-brand-700">
          Add child
        </button>
      </form>

      <div>
        {loading && <p className="text-brand-500">Loading…</p>}
        {!loading && children.length === 0 && (
          <p className="text-brand-500 text-sm">No children added yet — add one above.</p>
        )}
        <ul className="space-y-2">
          {children.map((c) => (
            <li
              key={c.id}
              className="bg-white rounded-lg border border-brand-100 p-3 flex justify-between items-start"
            >
              <div>
                <div className="font-medium">{c.name}</div>
                {c.notes && <div className="text-sm text-brand-600 mt-1">{c.notes}</div>}
              </div>
              <button onClick={() => handleDelete(c.id)} className="text-brand-400 hover:text-red-600 text-sm">
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
