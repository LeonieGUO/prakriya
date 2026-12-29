import compression from 'compression';
import cors from 'cors';
import express from 'express';
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createNotebookRouter } from './notebookRoutes.js';
import { createReaderRouter } from './readerRoutes.js';
import { createTtsRouter } from './ttsRoute.js';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');
const CLIENT_DIST = path.resolve(PROJECT_ROOT, 'client/dist');
const DATA_DIR = process.env.PRAKRIYA_DATA_DIR
  ? path.resolve(process.env.PRAKRIYA_DATA_DIR)
  : path.resolve(PROJECT_ROOT, 'data');
const STATE_FILE = path.join(DATA_DIR, 'prakriya_state.json');

const PORT = Number(process.env.PORT) || 3199;
const HOST = process.env.HOST || '127.0.0.1';

function readAppVersion(): string {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'package.json'), 'utf-8'));
    return String(pkg.version || '1.0.0');
  } catch {
    return '1.0.0';
  }
}

const APP_VERSION = readAppVersion();

function buildCmdEnv(): NodeJS.ProcessEnv {
  const nodeDir = path.dirname(process.execPath);
  return {
    ...process.env,
    PATH: `${nodeDir}:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:${process.env.PATH || ''}`,
    GIT_TERMINAL_PROMPT: '0',
  };
}

function findNpmBin(): string {
  const sibling = path.join(path.dirname(process.execPath), 'npm');
  if (fs.existsSync(sibling)) return sibling;
  return 'npm';
}

export interface PrakriyaUserState {
  theme: 'obsidian' | 'ivory' | 'sepia';
  scriptMode: 'both' | 'devanagari' | 'iast';
  srsSanskrit: Record<string, { ease: number; intervalDays: number; reps: number; nextDue: number }>;
  ankiFsrs: Record<string, unknown>;
  learningProgress: Record<string, unknown>;
  sanskritBootcampCleared: string[];
  completedUnits: string[];
  notes: Record<string, string>;
  updatedAt: string;
}

const DEFAULT_STATE: PrakriyaUserState = {
  theme: 'obsidian',
  scriptMode: 'both',
  srsSanskrit: {},
  ankiFsrs: {},
  learningProgress: {},
  sanskritBootcampCleared: [],
  completedUnits: [],
  notes: {},
  updatedAt: new Date().toISOString(),
};

function readState(): PrakriyaUserState {
  try {
    if (!fs.existsSync(STATE_FILE)) return { ...DEFAULT_STATE };
    const raw = JSON.parse(fs.readFileSync(STATE_FILE, 'utf-8'));
    return {
      ...DEFAULT_STATE,
      ...raw,
      srsSanskrit: raw?.srsSanskrit && typeof raw.srsSanskrit === 'object' ? raw.srsSanskrit : {},
      ankiFsrs: raw?.ankiFsrs && typeof raw.ankiFsrs === 'object' ? raw.ankiFsrs : {},
      learningProgress:
        raw?.learningProgress && typeof raw.learningProgress === 'object' ? raw.learningProgress : {},
      sanskritBootcampCleared: Array.isArray(raw?.sanskritBootcampCleared)
        ? raw.sanskritBootcampCleared
        : [],
      completedUnits: Array.isArray(raw?.completedUnits) ? raw.completedUnits : [],
      notes: raw?.notes && typeof raw.notes === 'object' ? raw.notes : {},
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function writeState(next: Partial<PrakriyaUserState>): PrakriyaUserState {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const current = readState();
  const merged: PrakriyaUserState = {
    ...current,
    ...next,
    srsSanskrit: next.srsSanskrit ? { ...current.srsSanskrit, ...next.srsSanskrit } : current.srsSanskrit,
    ankiFsrs: next.ankiFsrs ? { ...current.ankiFsrs, ...next.ankiFsrs } : current.ankiFsrs,
    learningProgress: next.learningProgress
      ? { ...current.learningProgress, ...next.learningProgress }
      : current.learningProgress,
    sanskritBootcampCleared: Array.isArray(next.sanskritBootcampCleared)
      ? next.sanskritBootcampCleared
      : current.sanskritBootcampCleared,
    notes: next.notes ? { ...current.notes, ...next.notes } : current.notes,
    updatedAt: new Date().toISOString(),
  };
  const tmpFile = `${STATE_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(merged, null, 2), 'utf-8');
  fs.renameSync(tmpFile, STATE_FILE);
  return merged;
}

const app = express();
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '4mb' }));

let serverInstance: ReturnType<typeof app.listen> | null = null;
let updateInProgress = false;

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    app: 'prakriya',
    version: APP_VERSION,
    port: PORT,
    dataDir: DATA_DIR,
  });
});

// Check GitHub origin/main for newer commits
app.get('/api/update-check', async (_req, res) => {
  const env = buildCmdEnv();
  try {
    if (!fs.existsSync(path.join(PROJECT_ROOT, '.git'))) {
      res.json({ ok: false, currentVersion: APP_VERSION, hasUpdate: false, error: 'not a git repository' });
      return;
    }
    await execFileAsync('git', ['fetch', 'origin'], { cwd: PROJECT_ROOT, env, timeout: 15000 });
    const { stdout: localOut } = await execFileAsync('git', ['rev-parse', 'HEAD'], { cwd: PROJECT_ROOT, env });
    const { stdout: remoteOut } = await execFileAsync('git', ['rev-parse', 'origin/main'], { cwd: PROJECT_ROOT, env });
    const { stdout: behindOut } = await execFileAsync('git', ['rev-list', '--count', 'HEAD..origin/main'], {
      cwd: PROJECT_ROOT,
      env,
    });
    const localSha = localOut.trim();
    const remoteSha = remoteOut.trim();
    const behindCount = Number.parseInt(behindOut.trim(), 10) || 0;

    let remoteVersion = APP_VERSION;
    try {
      const { stdout: pkgRaw } = await execFileAsync('git', ['show', 'origin/main:package.json'], {
        cwd: PROJECT_ROOT,
        env,
      });
      const parsed = JSON.parse(pkgRaw);
      if (parsed?.version) remoteVersion = String(parsed.version);
    } catch {
      // ignore
    }

    res.json({
      ok: true,
      currentVersion: APP_VERSION,
      remoteVersion,
      behindCount,
      hasUpdate: behindCount > 0 || (Boolean(remoteSha) && localSha !== remoteSha),
      localSha: localSha.slice(0, 7),
      remoteSha: remoteSha.slice(0, 7),
    });
  } catch (err) {
    res.json({
      ok: false,
      currentVersion: APP_VERSION,
      hasUpdate: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
});

// One-click in-app update: git pull --ff-only + npm run build + seamless server restart
app.post('/api/update', async (_req, res) => {
  if (updateInProgress) {
    res.status(409).json({ ok: false, error: '已有更新正在執行中，請稍候。' });
    return;
  }
  updateInProgress = true;
  const env = buildCmdEnv();
  const npmBin = findNpmBin();
  try {
    await execFileAsync('git', ['fetch', 'origin'], { cwd: PROJECT_ROOT, env, timeout: 20000 });
    const { stdout: beforeSha } = await execFileAsync('git', ['rev-parse', 'HEAD'], { cwd: PROJECT_ROOT, env });
    const { stdout: afterSha } = await execFileAsync('git', ['rev-parse', 'origin/main'], { cwd: PROJECT_ROOT, env });
    const { stdout: diffOut } = await execFileAsync(
      'git',
      ['diff', '--name-only', `${beforeSha.trim()}..${afterSha.trim()}`],
      { cwd: PROJECT_ROOT, env },
    );
    const changedFiles = diffOut.split('\n').map((s) => s.trim()).filter(Boolean);

    // Clear auto-generated lockfiles & TS build caches so macOS npm lock diffs never block git pull --ff-only
    const autoGeneratedPaths = [
      'client/package-lock.json',
      'server/package-lock.json',
      'client/tsconfig.tsbuildinfo',
      'server/tsconfig.tsbuildinfo',
    ];
    for (const rel of autoGeneratedPaths) {
      try {
        await execFileAsync('git', ['checkout', '--', rel], { cwd: PROJECT_ROOT, env });
      } catch {
        // ignore if untracked or absent
      }
    }

    await execFileAsync('git', ['pull', '--ff-only', 'origin', 'main'], { cwd: PROJECT_ROOT, env, timeout: 45000 });

    if (changedFiles.some((f) => f === 'client/package.json' || f === 'client/package-lock.json')) {
      await execFileAsync(npmBin, ['--prefix', 'client', 'install', '--no-audit', '--no-fund'], {
        cwd: PROJECT_ROOT,
        env,
        timeout: 120000,
      });
    }
    if (changedFiles.some((f) => f === 'server/package.json' || f === 'server/package-lock.json')) {
      await execFileAsync(npmBin, ['--prefix', 'server', 'install', '--no-audit', '--no-fund'], {
        cwd: PROJECT_ROOT,
        env,
        timeout: 120000,
      });
    }

    // Keep git working tree clean if platform-specific npm install tweaked lockfiles
    for (const lockRel of ['client/package-lock.json', 'server/package-lock.json']) {
      try {
        await execFileAsync('git', ['checkout', '--', lockRel], { cwd: PROJECT_ROOT, env });
      } catch {
        // ignore
      }
    }

    await execFileAsync(npmBin, ['run', 'build'], { cwd: PROJECT_ROOT, env, timeout: 120000 });

    const newVersion = readAppVersion();
    res.json({ ok: true, updated: true, version: newVersion, restarting: true });

    // Gracefully close current listener and spawn the freshly built server on the same port
    setTimeout(() => {
      const respawn = () => {
        const child = spawn(process.execPath, [path.join(PROJECT_ROOT, 'server/dist/index.js')], {
          cwd: PROJECT_ROOT,
          env: { ...env, PORT: String(PORT), HOST },
          detached: true,
          stdio: 'ignore',
        });
        child.unref();
        process.exit(0);
      };
      if (serverInstance) {
        serverInstance.close(() => respawn());
        setTimeout(() => respawn(), 1500);
      } else {
        respawn();
      }
    }, 200);
  } catch (err) {
    updateInProgress = false;
    res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
});

// Graceful shutdown endpoint (used by start_prakriya.py during version restarts)
app.post('/api/shutdown', (_req, res) => {
  res.json({ ok: true, shuttingDown: true });
  setTimeout(() => process.exit(0), 120);
});

// Local disk persistence for SRS progress, theme, notes, and completed units
app.get('/api/state', (_req, res) => {
  res.json(readState());
});

app.put('/api/state', (req, res) => {
  try {
    const saved = writeState(req.body || {});
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// Migrated Vyutpatti Textbook & Online Resources Reader API
app.use('/api/reader', createReaderRouter());

// Google NotebookLM-Style Cloud Textbook Knowledge Base API (Grounded Chat + Studio + Audio Overview)
app.use('/api/notebook', createNotebookRouter());

// Local-first Sanskrit Devanāgarī Pronunciation Synthesis API (cached macOS Lekha)
app.use('/api/tts', createTtsRouter(DATA_DIR));

// Local Spoken Lhasa Tibetan Companion Audio API (serves optional user-downloaded MP3s from data/lhasa_audio/samuels/)
const SAMUELS_AUDIO_DIR = path.join(DATA_DIR, 'lhasa_audio', 'samuels');
app.get('/api/lhasa-audio/status', (_req, res) => {
  try {
    if (!fs.existsSync(SAMUELS_AUDIO_DIR)) {
      res.json({ ok: true, dir: 'data/lhasa_audio/samuels', files: [] });
      return;
    }
    const files = fs
      .readdirSync(SAMUELS_AUDIO_DIR)
      .filter((f) => /\.(mp3|m4a|wav|ogg)$/i.test(f))
      .sort();
    res.json({ ok: true, dir: 'data/lhasa_audio/samuels', files });
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err) });
  }
});

app.get('/api/lhasa-audio/samuels/:filename', (req, res) => {
  const safeName = path.basename(String(req.params.filename || ''));
  const target = path.join(SAMUELS_AUDIO_DIR, safeName);
  if (!safeName || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
    res.status(404).json({ ok: false, error: 'Audio file not found' });
    return;
  }
  res.sendFile(target);
});

// Serve built client static files
if (fs.existsSync(CLIENT_DIST)) {
  app.use(
    express.static(CLIENT_DIST, {
      maxAge: '1h',
      setHeaders(res, filePath) {
        if (filePath.endsWith('index.html') || filePath.endsWith('manifest.webmanifest')) {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    }),
  );

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
}

serverInstance = app.listen(PORT, HOST, () => {
  console.log(`[Prakriyā v${APP_VERSION}] Local server listening at http://${HOST}:${PORT}`);
  console.log(`[Prakriyā] State storage: ${STATE_FILE}`);
});
