/**
 * Dual-mode persistence bridge:
 * - When running locally via Vyutpatti-style Node.js server (start_prakriya.py),
 *   automatically reads & saves state to /api/state (persisted in data/prakriya_state.json).
 * - When opened statically (e.g., GitHub Pages), silently falls back to localStorage.
 */

export interface PersistedSrsRecord {
  ease: number;
  intervalDays: number;
  reps: number;
  nextDue: number;
}

export interface PersistedUserState {
  theme?: 'obsidian' | 'ivory' | 'sepia';
  scriptMode?: 'both' | 'devanagari' | 'iast';
  srsSanskrit?: Record<string, PersistedSrsRecord>;
  ankiFsrs?: Record<string, unknown>;
  learningProgress?: Record<string, unknown>;
  sanskritBootcampCleared?: string[];
  completedUnits?: string[];
  notes?: Record<string, string>;
}

let serverAvailable: boolean | null = null;

export async function fetchLocalState(): Promise<PersistedUserState | null> {
  try {
    const resp = await fetch('./api/state', { headers: { Accept: 'application/json' } });
    if (!resp.ok) {
      serverAvailable = false;
      return null;
    }
    const contentType = resp.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      serverAvailable = false;
      return null;
    }
    serverAvailable = true;
    return (await resp.json()) as PersistedUserState;
  } catch {
    serverAvailable = false;
    return null;
  }
}

export async function saveLocalState(patch: PersistedUserState): Promise<void> {
  if (serverAvailable === false) return;
  try {
    const resp = await fetch('./api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (resp.ok) serverAvailable = true;
  } catch {
    serverAvailable = false;
  }
}
