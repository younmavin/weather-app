const HISTORY_KEY = "weatherHistory";
const LAST_CITY_KEY = "lastCity";

export function saveHistory(keyword: string) {
  if (typeof window === "undefined") return;

  const raw = localStorage.getItem(HISTORY_KEY);
  const history: string[] = raw ? JSON.parse(raw) : [];

  const updated = [keyword, ...history.filter((v) => v !== keyword)].slice(0, 5);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}

export function getHistory(): string[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(HISTORY_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveLastCity(keyword: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LAST_CITY_KEY, keyword);
}

export function getLastCity(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(LAST_CITY_KEY);
}
