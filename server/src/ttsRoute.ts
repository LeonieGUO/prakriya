import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { Router } from 'express';

const execFileAsync = promisify(execFile);

const CACHE_VERSION = 'v4';

interface SelectedVoice {
  name: string;
  mode: 'telugu' | 'kannada' | 'hindi';
}

let detectedVoicePromise: Promise<SelectedVoice | null> | null = null;

/**
 * Prefer South Indian Brahmic voices (Telugu Geeta / Kannada Soumya) over Hindi (Lekha)
 * for Classical Sanskrit pronunciation:
 * - Zero Hindi schwa deletion: preserves inherent final -a on all Saṃyuktākṣara conjuncts
 *   (त्य, स्त, न्त, म्य, प्त, त्त्व, र्म, र्व, द्ध, द्य, द्व, क्त, क्ष, ह्म) and words (योग, धर्म, बुद्ध, निर्वाण).
 * - Authentic unfronted visarga (कः -> kaha, अग्निः -> agniha, नमः -> namaha) & anusvāra (कं -> kam).
 * - Lossless 1-to-1 ISCII Unicode mapping from Devanāgarī (all 13 vowels, 25 stops × 4 voicing/aspiration, 3 sibilants).
 */
async function detectBestSanskritVoice(): Promise<SelectedVoice | null> {
  if (process.platform !== 'darwin') return null;
  if (!detectedVoicePromise) {
    detectedVoicePromise = (async () => {
      try {
        const { stdout } = await execFileAsync('say', ['-v', '?'], { timeout: 4000 });
        if (/^Geeta\b/m.test(stdout)) return { name: 'Geeta', mode: 'telugu' };
        const teLine = stdout.split('\n').find((l) => /\bte_IN\b/.test(l));
        if (teLine) return { name: teLine.trim().split(/\s+/)[0], mode: 'telugu' };

        if (/^Soumya\b/m.test(stdout)) return { name: 'Soumya', mode: 'kannada' };
        const knLine = stdout.split('\n').find((l) => /\bkn_IN\b/.test(l));
        if (knLine) return { name: knLine.trim().split(/\s+/)[0], mode: 'kannada' };

        if (/^Lekha\b/m.test(stdout)) return { name: 'Lekha', mode: 'hindi' };
        const hiLine = stdout.split('\n').find((l) => /\b(sa_IN|hi_IN)\b/.test(l));
        if (hiLine) return { name: hiLine.trim().split(/\s+/)[0], mode: 'hindi' };
        return null;
      } catch {
        return null;
      }
    })();
  }
  return detectedVoicePromise;
}

/**
 * Lossless ISCII Unicode offset transliteration: Devanāgarī (U+0900) -> Telugu (U+0C00) or Kannada (U+0C80).
 * Maps Sanskrit long guṇa vowels ए/ओ and े/ो directly to South Indian long ē/ō (ఏ/ఓ, ే/ో).
 */
function transliterateDevanagariToSouthBrahmic(input: string, offset: 0x0300 | 0x0380): string {
  let out = '';
  for (const ch of input.normalize('NFC')) {
    const cp = ch.codePointAt(0)!;
    // Map Devanāgarī U+0901..U+094D (anusvāra, visarga, vowels, consonants, mātrās, virāma)
    if (cp >= 0x0901 && cp <= 0x094d) {
      out += String.fromCodePoint(cp + offset);
    } else if (cp >= 0x0960 && cp <= 0x0963) {
      // ॠ ॡ ॢ ॣ
      out += String.fromCodePoint(cp + offset);
    } else {
      out += ch;
    }
  }
  return out;
}

function prepareSpeechText(raw: string, mode: SelectedVoice['mode']): string {
  let cleaned = raw
    .normalize('NFC')
    .replace(/[।॥,;!?()\[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Pure halanta consonant (e.g. "क्", "त्") -> demonstrate pure coda release via "अक्"
  if (/^[\u0915-\u0939]\u094D$/.test(cleaned)) {
    cleaned = `अ${cleaned}`;
  }

  if (mode === 'telugu') {
    // Standalone ज्ञ (jña) is clipped in Telugu TTS; ज्न्य renders clear Classical Sanskrit [dʑɲɐ]
    if (cleaned === 'ज्ञ') {
      cleaned = 'ज्न्य';
    }
    return transliterateDevanagariToSouthBrahmic(cleaned, 0x0300);
  }

  if (mode === 'kannada') {
    return transliterateDevanagariToSouthBrahmic(cleaned, 0x0380);
  }

  // Hindi fallback guards (when neither Telugu nor Kannada voice is installed)
  if (cleaned.endsWith('\u0902')) {
    cleaned = `${cleaned.slice(0, -1)}म्`;
  }
  if (!/\s/.test(cleaned) && cleaned.length <= 5) {
    return `«${cleaned}»`;
  }
  return cleaned;
}

export function createTtsRouter(dataDir: string): Router {
  const router = Router();
  const cacheDir = path.join(dataDir, 'tts_cache');
  const inFlight = new Map<string, Promise<string>>();

  router.get('/status', async (_req, res) => {
    const voice = await detectBestSanskritVoice();
    res.json({
      ok: Boolean(voice),
      engine: voice ? `macos-say:${voice.name}:${voice.mode}` : 'unavailable',
      voice: voice?.name || null,
      mode: voice?.mode || null,
      cacheVersion: CACHE_VERSION,
      platform: process.platform,
    });
  });

  router.get('/sanskrit', async (req, res) => {
    const rawText = typeof req.query.text === 'string' ? req.query.text.trim() : '';
    const rawRate = Number(req.query.rate);
    const rate = Number.isFinite(rawRate) ? Math.min(200, Math.max(95, Math.round(rawRate))) : 145;

    if (!rawText || rawText.length > 80) {
      res.status(400).json({ error: 'Invalid text parameter' });
      return;
    }

    const voice = await detectBestSanskritVoice();
    if (!voice) {
      res.status(501).json({ error: 'Local Indic TTS voice is unavailable on this platform' });
      return;
    }

    const speechText = prepareSpeechText(rawText, voice.mode);
    if (!speechText) {
      res.status(400).json({ error: 'Empty text after normalization' });
      return;
    }

    fs.mkdirSync(cacheDir, { recursive: true });
    const cacheKey = crypto
      .createHash('sha256')
      .update(`${CACHE_VERSION}|${voice.name}|${voice.mode}|${rate}|${speechText}`)
      .digest('hex')
      .slice(0, 24);
    const cachedM4a = path.join(cacheDir, `${cacheKey}.m4a`);

    try {
      if (!fs.existsSync(cachedM4a)) {
        let synthPromise = inFlight.get(cacheKey);
        if (!synthPromise) {
          synthPromise = (async () => {
            const tmpAiff = path.join(os.tmpdir(), `prakriya_tts_${cacheKey}_${Date.now()}.aiff`);
            const tmpM4a = `${cachedM4a}.tmp.${Date.now()}.m4a`;
            try {
              await execFileAsync('say', ['-v', voice.name, '-r', String(rate), '-o', tmpAiff, speechText], {
                timeout: 10000,
              });
              await execFileAsync('afconvert', ['-f', 'm4af', '-d', 'aac', tmpAiff, tmpM4a], {
                timeout: 10000,
              });
              fs.renameSync(tmpM4a, cachedM4a);
              return cachedM4a;
            } finally {
              if (fs.existsSync(tmpAiff)) fs.unlinkSync(tmpAiff);
              if (fs.existsSync(tmpM4a)) fs.unlinkSync(tmpM4a);
            }
          })();
          inFlight.set(cacheKey, synthPromise);
          try {
            await synthPromise;
          } finally {
            inFlight.delete(cacheKey);
          }
        } else {
          await synthPromise;
        }
      }

      res.setHeader('Content-Type', 'audio/mp4');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.sendFile(cachedM4a);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  return router;
}
