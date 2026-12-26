/**
 * Unified 3-Tier Sanskrit Pronunciation Engine
 *  Tier 1: Authentic human recordings (46 UBC single letters + 722 Bandeng lexicon MP3s)
 *  Tier 2: Local Prakriyā server TTS cache (/api/tts/sanskrit via macOS Lekha hi_IN)
 *  Tier 3: Browser Web Speech API fallback (sa-IN / hi-IN)
 */
import lexiconData from '../data/sanskrit_lexicon.json';
import { DEVANAGARI_AUDIO_MAP } from '../data/sanskrit_lessons_content';
import { assetUrl } from './assetUrl';

export type SanskritAudioSource = 'human-ubc' | 'neural-vagdhenu' | 'human-lexicon' | 'local-tts' | 'webspeech';

// Lazy-loaded offline Vāgdhenu (IISc Bengaluru, Apache-2.0) Classical Sanskrit Paṇḍit audio manifest
const VAGDHENU_AUDIO_VERSION = '2.4.1';
let vagdhenuManifest: Record<string, string> | null = null;
let vagdhenuManifestPromise: Promise<Record<string, string>> | null = null;

function loadVagdhenuManifest(): Promise<Record<string, string>> {
  if (vagdhenuManifest) return Promise.resolve(vagdhenuManifest);
  if (!vagdhenuManifestPromise && typeof fetch === 'function') {
    vagdhenuManifestPromise = fetch(assetUrl(`/audio/sanskrit_neural/manifest.json?v=${VAGDHENU_AUDIO_VERSION}`))
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => {
        vagdhenuManifest = data && typeof data === 'object' ? (data as Record<string, string>) : {};
        return vagdhenuManifest;
      })
      .catch(() => {
        vagdhenuManifest = {};
        return vagdhenuManifest;
      });
  }
  return vagdhenuManifestPromise || Promise.resolve({});
}

// Preload manifest eagerly on client startup so clicks have 0ms latency
if (typeof window !== 'undefined') {
  void loadVagdhenuManifest();
}

// Index 722 human lexicon MP3s by clean Devanāgarī headword
const HUMAN_LEXICON_AUDIO_MAP: Record<string, string> = {};
for (const entry of lexiconData.entries as Array<{
  devanagari?: string;
  audio?: Array<{ src: string }>;
}>) {
  const src = entry.audio?.[0]?.src;
  if (!src || !entry.devanagari) continue;
  const cleaned = entry.devanagari
    .replace(/[;।॥√,()\[\]]/g, '')
    .trim();
  if (!cleaned || /\s/.test(cleaned)) continue;
  if (!HUMAN_LEXICON_AUDIO_MAP[cleaned]) {
    HUMAN_LEXICON_AUDIO_MAP[cleaned] = src;
  }
  const stem = cleaned.replace(/[ःं]$/, '');
  if (stem && stem.length >= 2 && !HUMAN_LEXICON_AUDIO_MAP[stem]) {
    HUMAN_LEXICON_AUDIO_MAP[stem] = src;
  }
}

export function resolveHumanSanskritAudio(
  dev: string,
): { src: string; source: 'human-ubc' | 'neural-vagdhenu' | 'human-lexicon' } | null {
  const key = dev.normalize('NFC').trim();
  if (!key) return null;
  if (DEVANAGARI_AUDIO_MAP[key]) {
    return { src: assetUrl(DEVANAGARI_AUDIO_MAP[key]), source: 'human-ubc' };
  }
  const cleanKey = key.replace(/[।॥,;!?]/g, '').trim();
  if (vagdhenuManifest && vagdhenuManifest[cleanKey]) {
    const rawPath = vagdhenuManifest[cleanKey];
    const sep = rawPath.includes('?') ? '&' : '?';
    return { src: assetUrl(`${rawPath}${sep}v=${VAGDHENU_AUDIO_VERSION}`), source: 'neural-vagdhenu' };
  }
  if (HUMAN_LEXICON_AUDIO_MAP[cleanKey]) {
    return { src: assetUrl(HUMAN_LEXICON_AUDIO_MAP[cleanKey]), source: 'human-lexicon' };
  }
  return null;
}

let activeAudioEl: HTMLAudioElement | null = null;
let activePlayId = 0;

export function stopSanskritAudio(): void {
  activePlayId += 1;
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakWithWebSpeech(dev: string, onEnd: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const trimmed = dev.trim();
    const spoken = /^[\u0915-\u0939]\u094D$/.test(trimmed)
      ? `अ${trimmed}`
      : trimmed.endsWith('\u0902')
        ? `${trimmed.slice(0, -1)}म्`
        : trimmed;
    const utter = new SpeechSynthesisUtterance(spoken);
    const voices = window.speechSynthesis.getVoices();
    const picked =
      voices.find((v) => /^sa([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /^hi([-_]|$)/i.test(v.lang)) ||
      voices.find((v) => /lekha|hindi|sanskrit/i.test(v.name));
    if (picked) {
      utter.voice = picked;
      utter.lang = picked.lang;
    } else {
      utter.lang = 'hi-IN';
    }
    utter.rate = 0.82;
    utter.onend = onEnd;
    utter.onerror = onEnd;
    window.speechSynthesis.speak(utter);
  } catch {
    onEnd();
  }
}

export function playSanskritPronunciation(
  dev: string,
  callbacks?: {
    onStart?: (source: SanskritAudioSource) => void;
    onEnd?: () => void;
    rate?: number;
  },
): void {
  const text = dev.normalize('NFC').trim();
  if (!text) return;

  stopSanskritAudio();
  const playId = ++activePlayId;
  const finish = () => {
    if (playId === activePlayId) {
      callbacks?.onEnd?.();
    }
  };

  // Tier 1: Human recording (46 UBC letters + 722 Bandeng words)
  const human = resolveHumanSanskritAudio(text);
  if (human) {
    const audio = new Audio(human.src);
    activeAudioEl = audio;
    callbacks?.onStart?.(human.source);
    audio.onended = finish;
    audio.onerror = () => {
      if (playId !== activePlayId) return;
      // Fallback to local TTS if asset failed
      playViaLocalTts(text, playId, callbacks?.rate, callbacks?.onStart, finish);
    };
    void audio.play().catch(() => {
      if (playId === activePlayId) {
        playViaLocalTts(text, playId, callbacks?.rate, callbacks?.onStart, finish);
      }
    });
    return;
  }

  // Tier 2: Local Prakriyā server TTS cache (/api/tts/sanskrit) -> Tier 3 Web Speech
  playViaLocalTts(text, playId, callbacks?.rate, callbacks?.onStart, finish);
}

function playViaLocalTts(
  text: string,
  playId: number,
  rate: number | undefined,
  onStart: ((source: SanskritAudioSource) => void) | undefined,
  finish: () => void,
): void {
  const qs = new URLSearchParams({ text, v: '4' });
  if (rate) qs.set('rate', String(rate));
  const url = `./api/tts/sanskrit?${qs.toString()}`;
  const audio = new Audio(url);
  activeAudioEl = audio;
  onStart?.('local-tts');
  audio.onended = finish;
  audio.onerror = () => {
    if (playId !== activePlayId) return;
    onStart?.('webspeech');
    speakWithWebSpeech(text, finish);
  };
  void audio.play().catch(() => {
    if (playId !== activePlayId) return;
    onStart?.('webspeech');
    speakWithWebSpeech(text, finish);
  });
}
