import { useEffect, useState } from 'react';
import { getUnitTextbookBundle } from '../data/textbook_matched_index';
import type {
  CorpusManifest,
  MatchedKnowledgeExample,
  MatchedTextbookExercise,
  MatchedTextbookReading,
  TextbookVocabEntry,
  UnitTextbookBundle,
} from '../data/textbook_matched_types';

const corpusCache = new Map<string, UnitTextbookBundle | null>();
const inflightRequests = new Map<string, Promise<UnitTextbookBundle | null>>();
let manifestCache: CorpusManifest | null = null;
let manifestPromise: Promise<CorpusManifest | null> | null = null;

function mergeById<T extends { id: string }>(base: T[], extra: T[]): T[] {
  if (extra.length === 0) return base;
  if (base.length === 0) return extra;
  const seen = new Set(base.map((x) => x.id));
  const merged = [...base];
  for (const item of extra) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      merged.push(item);
    }
  }
  return merged;
}

function mergeBundles(
  unitId: string,
  base: UnitTextbookBundle | undefined,
  extra: UnitTextbookBundle | null,
): UnitTextbookBundle {
  return {
    unitId,
    examples: mergeById<MatchedKnowledgeExample>(base?.examples || [], extra?.examples || []),
    readings: mergeById<MatchedTextbookReading>(base?.readings || [], extra?.readings || []),
    exercises: mergeById<MatchedTextbookExercise>(base?.exercises || [], extra?.exercises || []),
    vocab: mergeById<TextbookVocabEntry>(base?.vocab || [], extra?.vocab || []),
  };
}

export async function fetchUnitTextbookCorpus(unitId: string): Promise<UnitTextbookBundle | null> {
  if (corpusCache.has(unitId)) return corpusCache.get(unitId) ?? null;
  const existing = inflightRequests.get(unitId);
  if (existing) return existing;

  const p = fetch(`./textbook_corpora/${encodeURIComponent(unitId)}.json`)
    .then(async (res) => {
      if (!res.ok) {
        corpusCache.set(unitId, null);
        return null;
      }
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('json')) {
        corpusCache.set(unitId, null);
        return null;
      }
      const data = (await res.json()) as UnitTextbookBundle;
      corpusCache.set(unitId, data);
      return data;
    })
    .catch(() => {
      corpusCache.set(unitId, null);
      return null;
    })
    .finally(() => {
      inflightRequests.delete(unitId);
    });

  inflightRequests.set(unitId, p);
  return p;
}

export async function fetchCorpusManifest(): Promise<CorpusManifest | null> {
  if (manifestCache) return manifestCache;
  if (manifestPromise) return manifestPromise;
  manifestPromise = fetch('./textbook_corpora/index.json')
    .then(async (res) => {
      if (!res.ok) return null;
      const data = (await res.json()) as CorpusManifest;
      manifestCache = data;
      return data;
    })
    .catch(() => null);
  return manifestPromise;
}

/**
 * React hook that returns the merged static + lazy-loaded exhaustive textbook corpus
 * for any unitId across all 6 learning pillars.
 */
export function useUnitTextbookCorpus(unitId: string | undefined): {
  bundle: UnitTextbookBundle;
  loading: boolean;
} {
  const staticBundle = unitId ? getUnitTextbookBundle(unitId) : undefined;
  const [extra, setExtra] = useState<UnitTextbookBundle | null>(() =>
    unitId && corpusCache.has(unitId) ? (corpusCache.get(unitId) ?? null) : null,
  );
  const [loading, setLoading] = useState<boolean>(() =>
    Boolean(unitId && !corpusCache.has(unitId)),
  );

  useEffect(() => {
    if (!unitId) {
      setExtra(null);
      setLoading(false);
      return;
    }
    if (corpusCache.has(unitId)) {
      setExtra(corpusCache.get(unitId) ?? null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    void fetchUnitTextbookCorpus(unitId).then((data) => {
      if (!cancelled) {
        setExtra(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [unitId]);

  const bundle = mergeBundles(unitId || '', staticBundle, extra);
  return { bundle, loading };
}
