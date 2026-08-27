export interface SavedLocation {
  id: string; // `${lat},${lon}`
  name: string;
  lat: number;
  lon: number;
}

const LOCATIONS_KEY = "weatherLocations";
const ACTIVE_KEY = "activeLocationId";

function makeId(lat: number, lon: number): string {
  return `${lat.toFixed(3)},${lon.toFixed(3)}`;
}

export function getSavedLocations(): SavedLocation[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(LOCATIONS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function addSavedLocation(name: string, lat: number, lon: number): SavedLocation {
  const locations = getSavedLocations();
  const id = makeId(lat, lon);

  const existing = locations.find((l) => l.id === id);
  if (existing) return existing;

  const newLocation: SavedLocation = { id, name, lat, lon };
  localStorage.setItem(LOCATIONS_KEY, JSON.stringify([...locations, newLocation]));
  return newLocation;
}

export function removeSavedLocation(id: string) {
  const locations = getSavedLocations().filter((l) => l.id !== id);
  localStorage.setItem(LOCATIONS_KEY, JSON.stringify(locations));
}

export function getActiveLocationId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACTIVE_KEY);
}

export function setActiveLocationId(id: string) {
  localStorage.setItem(ACTIVE_KEY, id);
}

export { makeId };
