import type { Assessment } from '../types/assessment';

const KEY = 'nwlif_assessments';

export function saveAssessment(a: Assessment): void {
  const list = loadAssessments();
  const idx = list.findIndex(x => x.id === a.id);
  if (idx >= 0) list[idx] = a; else list.unshift(a);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function loadAssessments(): Assessment[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}

export function clearAssessments(): void {
  localStorage.removeItem(KEY);
}
