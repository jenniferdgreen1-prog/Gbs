const TOKEN_KEY = "aba_home_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, { ...options, headers });
  if (res.status === 204) return undefined as T;

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }
  return body as T;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface RoutineSummary {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  whenToUse: string;
}

export interface RoutineStep {
  id: string;
  order: number;
  title: string;
  instruction: string;
}

export interface RoutineDetail extends RoutineSummary {
  steps: RoutineStep[];
}

export interface ProgressLog {
  id: string;
  childName: string;
  behavior: string;
  antecedent: string | null;
  consequence: string | null;
  rating: number | null;
  notes: string | null;
  loggedAt: string;
  routineId: string | null;
  routine: { title: string; slug: string } | null;
}

export interface Reminder {
  id: string;
  title: string;
  notes: string | null;
  scheduleType: "once" | "daily" | "weekly";
  scheduledAt: string;
  daysOfWeek: string | null;
  isActive: boolean;
  lastCompletedAt: string | null;
  routine: { title: string; slug: string } | null;
}

export const api = {
  register: (email: string, password: string, name: string) =>
    request<{ token: string; user: User }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    }),
  login: (email: string, password: string) =>
    request<{ token: string; user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  listRoutines: () => request<RoutineSummary[]>("/routines"),
  getRoutine: (slug: string) => request<RoutineDetail>(`/routines/${slug}`),
  listProgress: () => request<ProgressLog[]>("/progress"),
  createProgress: (data: Partial<ProgressLog> & { childName: string; behavior: string }) =>
    request<ProgressLog>("/progress", { method: "POST", body: JSON.stringify(data) }),
  deleteProgress: (id: string) => request<void>(`/progress/${id}`, { method: "DELETE" }),
  listReminders: () => request<Reminder[]>("/reminders"),
  createReminder: (data: {
    title: string;
    notes?: string;
    routineId?: string;
    scheduleType: string;
    scheduledAt: string;
  }) => request<Reminder>("/reminders", { method: "POST", body: JSON.stringify(data) }),
  completeReminder: (id: string) => request<Reminder>(`/reminders/${id}/complete`, { method: "POST" }),
  deleteReminder: (id: string) => request<void>(`/reminders/${id}`, { method: "DELETE" }),
};
