import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { Router } from 'express';

const execFileAsync = promisify(execFile);

const CACHE_VERSION = 'v3';
const SAMPLE_RATE = 22050;
const PREFERRED_VOICES = ['Lekha', 'Neel', 'Rishi'];
let detectedVoicePromise: Promise<string | null> | null = null;

async function detectMacVoice(): Promise<string | null> {
  if (process.platform !== 'darwin') return null;
  if (!detectedVoicePromise) {
    detectedVoicePromise = (async () => {
      try {
        const { stdout } = await execFileAsync('say', ['-v', '?'], { timeout: 4000 });
        for (const candidate of PREFERRED_VOICES) {
          const re = new RegExp(`^${candidate}\\b`, 'm');
          if (re.test(stdout)) return candidate;
        }
        const line = stdout.split('\n').find((l) => /\b(sa_IN|hi_IN)\b/.test(l));
        if (line) return line.trim().split(/\s+/)[0] || null;
        return null;
      } catch {
        return null;
      }
    })();
  }
  return detectedVoicePromise;
}

/**
 * Normalize Sanskrit Devanāgarī for accurate pronunciation by an Indic Devanāgarī voice:
 * 1. Pure halanta consonant (e.g. "क्") -> "अक्" to demonstrate pure coda consonant release.
 * 2. Word-final anusvāra (e.g. "कं", "तं", "अं") -> explicit "म्" ("कम्", "तम्", "अम्"),
 *    preventing Hindi TTS abbreviation expansion (e.g. "कं" -> "कंपनी") and dental drift ("तं" -> "तन").
 */
function prepareSanskritSpeechText(raw: string): string {
  const cleaned = raw
    .normalize('NFC')
    .replace(/[।॥,;!?()\[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Single consonant + virāma (halanta)
  if (/^[\u0915-\u0939]\u094D$/.test(cleaned)) {
    return `अ${cleaned}`;
  }

  // Word-final anusvāra (ं) -> explicit म् (Sanskrit citation / pausal anusvāra = -m)
  if (cleaned.endsWith('\u0902')) {
    return `${cleaned.slice(0, -1)}म्`;
  }

  return cleaned;
}

/**
 * Determine the traditional Sanskrit visarga echo syllable (h + faint echo of preceding vowel):
 * - after a / ā / ṛ -> ह ([hɐ])
 * - after i / ī / e / ai -> हि ([hɪ])
 * - after u / ū / o / au -> हु ([hʊ])
 */
function pickVisargaEchoSyllable(stem: string): string {
  const last = stem.slice(-1);
  if (['ि', 'ी', 'े', 'ै', 'इ', 'ई', 'ए', 'ऐ'].includes(last)) return 'हि';
  if (['ु', 'ू', 'ो', 'ौ', 'उ', 'ऊ', 'ओ', 'औ'].includes(last)) return 'हु';
  return 'ह';
}

function readPcmSamplesFromWav(wavPath: string): Int16Array {
  const buf = fs.readFileSync(wavPath);
  // Locate the 'data' chunk in standard RIFF/WAVE header
  let offset = 12;
  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === 'data') {
      const start = offset + 8;
      const end = Math.min(buf.length, start + chunkSize);
      const sampleCount = Math.floor((end - start) / 2);
      const out = new Int16Array(sampleCount);
      for (let i = 0; i < sampleCount; i += 1) {
        out[i] = buf.readInt16LE(start + i * 2);
      }
      return out;
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }
  return new Int16Array(0);
}

function writePcmSamplesToWav(wavPath: string, samples: Int16Array): void {
  const dataBytes = samples.length * 2;
  const header = Buffer.alloc(44 + dataBytes);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + dataBytes, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20); // PCM format
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 2, 28); // byte rate
  header.writeUInt16LE(2, 32); // block align
  header.writeUInt16LE(16, 34); // bits per sample
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < samples.length; i += 1) {
    header.writeInt16LE(samples[i], 44 + i * 2);
  }
  fs.writeFileSync(wavPath, header);
}

function trimSilence(samples: Int16Array, threshold = 320, pad = 220): Int16Array {
  const n = samples.length;
  let start = 0;
  while (start < n && Math.abs(samples[start]) < threshold) start += 1;
  let end = n - 1;
  while (end > start && Math.abs(samples[end]) < threshold) end -= 1;
  if (start >= end) return samples;
  return samples.subarray(Math.max(0, start - pad), Math.min(n, end + pad));
}

/**
 * Wrap single-token Devanāgarī syllables in guillemets («...») to prevent macOS Hindi TTS
 * from expanding abbreviations (e.g. पु -> पुरुष, मी -> मीटर, तृ -> तृतीय, कं -> कंपनी).
 */
function guardAgainstAbbrevExpansion(text: string): string {
  if (!/\s/.test(text) && text.length <= 5) {
    return `«${text}»`;
  }
  return text;
}

async function synthesizePcmViaSay(voice: string, rate: number, text: string, tmpTag: string): Promise<Int16Array> {
  const tmpWav = path.join(os.tmpdir(), `prakriya_pcm_${tmpTag}_${Date.now()}.wav`);
  try {
    await execFileAsync(
      'say',
      ['-v', voice, '-r', String(rate), `--data-format=LEI16@${SAMPLE_RATE}`, '-o', tmpWav, guardAgainstAbbrevExpansion(text)],
      { timeout: 10000 },
    );
    return readPcmSamplesFromWav(tmpWav);
  } finally {
    if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
  }
}

/**
 * Synthesize authentic Sanskrit visarga (e.g. कः -> [kɐhɐ], अग्निः -> [ɐɡnihɪ]) by
 * crossfading the pure unfronted Sanskrit stem with an attenuated breathy echo syllable.
 * Avoids Hindi TTS a->ɛ fronting ("कः" -> "keh").
 */
async function synthesizeVisargaM4a(
  voice: string,
  rate: number,
  stem: string,
  cacheKey: string,
  outM4a: string,
): Promise<void> {
  const cleanStem = prepareSanskritSpeechText(stem);
  const echoSyllable = pickVisargaEchoSyllable(cleanStem);

  const [rawStem, rawEcho] = await Promise.all([
    synthesizePcmViaSay(voice, rate, cleanStem, `${cacheKey}_stem`),
    synthesizePcmViaSay(voice, Math.min(210, rate + 55), echoSyllable, `${cacheKey}_echo`),
  ]);

  const s1 = trimSilence(rawStem, 300, 180);
  const s2Full = trimSilence(rawEcho, 240, 140);
  // Attenuate visarga breath echo (~50% gain) and keep crisp length
  const s2Len = Math.max(1, Math.floor(s2Full.length * 0.85));
  const s2 = new Int16Array(s2Len);
  for (let i = 0; i < s2Len; i += 1) {
    s2[i] = Math.round(s2Full[i] * 0.5);
  }

  const overlap = Math.min(900, Math.floor(s1.length / 3), Math.floor(s2.length / 3));
  const totalLen = Math.max(1, s1.length + s2.length - overlap);
  const merged = new Int16Array(totalLen);

  // Copy prefix of stem
  const prefixLen = s1.length - overlap;
  merged.set(s1.subarray(0, prefixLen), 0);

  // Smooth overlap-add crossfade from vowel into breathy visarga
  for (let i = 0; i < overlap; i += 1) {
    const t = i / Math.max(1, overlap);
    const val = Math.round(s1[prefixLen + i] * (1 - t) + s2[i] * t);
    merged[prefixLen + i] = Math.max(-32768, Math.min(32767, val));
  }

  // Copy remaining visarga tail with gentle fadeout
  const tailStart = prefixLen + overlap;
  for (let i = overlap; i < s2.length; i += 1) {
    merged[tailStart + (i - overlap)] = s2[i];
  }
  const fadeLen = Math.min(600, merged.length);
  for (let i = 0; i < fadeLen; i += 1) {
    const idx = merged.length - fadeLen + i;
    merged[idx] = Math.round(merged[idx] * (1 - i / fadeLen));
  }

  const tmpWav = path.join(os.tmpdir(), `prakriya_vis_${cacheKey}_${Date.now()}.wav`);
  const tmpM4a = `${outM4a}.tmp.${Date.now()}.m4a`;
  try {
    writePcmSamplesToWav(tmpWav, merged);
    await execFileAsync('afconvert', ['-f', 'm4af', '-d', 'aac', tmpWav, tmpM4a], { timeout: 10000 });
    fs.renameSync(tmpM4a, outM4a);
  } finally {
    if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
    if (fs.existsSync(tmpM4a)) fs.unlinkSync(tmpM4a);
  }
}

export function createTtsRouter(dataDir: string): Router {
  const router = Router();
  const cacheDir = path.join(dataDir, 'tts_cache');
  const inFlight = new Map<string, Promise<string>>();

  router.get('/status', async (_req, res) => {
    const voice = await detectMacVoice();
    res.json({
      ok: Boolean(voice),
      engine: voice ? `macos-say:${voice}` : 'unavailable',
      voice: voice || null,
      cacheVersion: CACHE_VERSION,
      platform: process.platform,
    });
  });

  router.get('/sanskrit', async (req, res) => {
    const rawText = typeof req.query.text === 'string' ? req.query.text.trim() : '';
    const rawRate = Number(req.query.rate);
    const rate = Number.isFinite(rawRate) ? Math.min(200, Math.max(95, Math.round(rawRate))) : 140;

    if (!rawText || rawText.length > 80) {
      res.status(400).json({ error: 'Invalid text parameter' });
      return;
    }

    const voice = await detectMacVoice();
    if (!voice) {
      res.status(501).json({ error: 'Local Devanāgarī TTS voice is unavailable on this platform' });
      return;
    }

    const normalizedRaw = rawText
      .normalize('NFC')
      .replace(/[।॥,;!?()\[\]{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!normalizedRaw) {
      res.status(400).json({ error: 'Empty text after normalization' });
      return;
    }

    const isFinalVisarga = normalizedRaw.endsWith('\u0903') && normalizedRaw.length >= 2;
    const speechText = isFinalVisarga ? normalizedRaw : prepareSanskritSpeechText(normalizedRaw);

    fs.mkdirSync(cacheDir, { recursive: true });
    const cacheKey = crypto
      .createHash('sha256')
      .update(`${CACHE_VERSION}|${voice}|${rate}|${speechText}`)
      .digest('hex')
      .slice(0, 24);
    const cachedM4a = path.join(cacheDir, `${cacheKey}.m4a`);

    try {
      if (!fs.existsSync(cachedM4a)) {
        let synthPromise = inFlight.get(cacheKey);
        if (!synthPromise) {
          synthPromise = (async () => {
            if (isFinalVisarga) {
              await synthesizeVisargaM4a(voice, rate, normalizedRaw.slice(0, -1), cacheKey, cachedM4a);
              return cachedM4a;
            }
            const tmpAiff = path.join(os.tmpdir(), `prakriya_tts_${cacheKey}_${Date.now()}.aiff`);
            const tmpM4a = `${cachedM4a}.tmp.${Date.now()}.m4a`;
            try {
              await execFileAsync('say', ['-v', voice, '-r', String(rate), '-o', tmpAiff, guardAgainstAbbrevExpansion(speechText)], {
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
