import type { GeoLocation } from "@growler/common";

/** Where saved cities live on disk. */
const DIR = `${process.env.HOME ?? process.env.USERPROFILE ?? "."}/.config/growler`;
const FILE = `${DIR}/favorites.json`;

/** Load saved cities; returns an empty list if the file is missing or corrupt. */
export async function loadFavorites(): Promise<GeoLocation[]> {
  try {
    const file = Bun.file(FILE);
    if (!(await file.exists())) return [];
    const data: unknown = await file.json();
    return Array.isArray(data) ? (data as GeoLocation[]) : [];
  } catch {
    return [];
  }
}

/** Persist the favorites list (best-effort; Bun.write creates parent dirs). */
export async function saveFavorites(favorites: GeoLocation[]): Promise<void> {
  try {
    await Bun.write(FILE, JSON.stringify(favorites, null, 2));
  } catch {
    // Persistence is a nicety — never crash the UI over a failed write.
  }
}
