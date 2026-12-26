import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { Router } from 'express';

const execFileAsync = promisify(execFile);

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
        // Fallback: any hi_IN or sa_IN voice
        const line = stdout
          .split('\n')
          .find((l) => /\b(sa_IN|hi_IN)\b/.test(l));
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
 * Normalize Sanskrit Devanāgarī for clearer pronunciation by an Indic Devanāgarī TTS voice:
 * - Pure halanta consonant (e.g. "क्", "त्") is pronounced as coda in "अक्" so the listener hears
 *   the vowel-less consonant release instead of default inherent "-a".
 * - Preserves CV mātrās (का, कि, की, कु, कू, कृ, के, कै, को, कौ, कं, कः) and conjuncts verbatim.
 */
function prepareSanskritSpeechText(raw: string): string {
  const cleaned = raw
    .normalize('NFC')
    .replace(/[।॥,;!?()\[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Single consonant + virāma (halanta) -> prepend short अ so TTS demonstrates pure coda consonant
  if (/^[\u0915-\u0939]\u094D$/.test(cleaned)) {
    return `अ${cleaned}`;
  }
  return cleaned;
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

    const speechText = prepareSanskritSpeechText(rawText);
    if (!speechText) {
      res.status(400).json({ error: 'Empty text after normalization' });
      return;
    }

    fs.mkdirSync(cacheDir, { recursive: true });
    const cacheKey = crypto
      .createHash('sha256')
      .update(`v1|${voice}|${rate}|${speechText}`)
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
              await execFileAsync('say', ['-v', voice, '-r', String(rate), '-o', tmpAiff, speechText], {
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
