// Small event bus and storage for the easter eggs. Theme: the people who live on the site.

import { HIDDEN_IDS, type HiddenId } from "@/content/site";

const HUNT_KEY = "hnk-people-found";
export const HUNT_TOTAL = HIDDEN_IDS.length;

export function readFound(): HiddenId[] {
  try {
    const raw = window.localStorage.getItem(HUNT_KEY);
    const list = raw ? (JSON.parse(raw) as string[]) : [];
    return list.filter((id): id is HiddenId => (HIDDEN_IDS as readonly string[]).includes(id));
  } catch {
    return [];
  }
}

/** Mark a hidden person as found. Returns the new count. */
export function findPerson(id: HiddenId): { count: number; isNew: boolean } {
  const list = readFound();
  const isNew = !list.includes(id);
  if (isNew) {
    list.push(id);
    try {
      window.localStorage.setItem(HUNT_KEY, JSON.stringify(list));
    } catch {
      /* storage can be off; the count still updates for this visit */
    }
  }
  window.dispatchEvent(new CustomEvent("hnk:found", { detail: { id, count: list.length, isNew } }));
  if (isNew && list.length === HUNT_TOTAL) window.setTimeout(openSnake, 900);
  return { count: list.length, isNew };
}

export function resetHunt() {
  try {
    window.localStorage.removeItem(HUNT_KEY);
  } catch {}
  window.dispatchEvent(new CustomEvent("hnk:found", { detail: { id: null, count: 0, isNew: false } }));
}

export function openSnake() {
  window.dispatchEvent(new Event("hnk:snake"));
}

export function toast(text: string) {
  window.dispatchEvent(new CustomEvent("hnk:toast", { detail: text }));
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
