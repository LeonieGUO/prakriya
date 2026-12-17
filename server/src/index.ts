import compression from 'compression';
import cors from 'cors';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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

export interface PrakriyaUserState {
  theme: 'obsidian' | 'ivory' | 'sepia';
  scriptMode: 'both' | 'devanagari' | 'iast';
  srsSanskrit: Record<string, { ease: number; intervalDays: number; reps: number; nextDue: number }>;
  completedUnits: string[];
  notes: Record<string, string>;
  updatedAt: string;
}

const DEFAULT_STATE: PrakriyaUserState = {
  theme: 'obsidian',
  scriptMode: 'both',
  srsSanskrit: {},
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

// Health check endpoint (exact same contract as Vyutpatti's start_vyutpatti.py)
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    app: 'prakriya',
    version: APP_VERSION,
    port: PORT,
    dataDir: DATA_DIR,
  });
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

app.listen(PORT, HOST, () => {
  console.log(`[Prakriyā v${APP_VERSION}] Local server listening at http://${HOST}:${PORT}`);
  console.log(`[Prakriyā] State storage: ${STATE_FILE}`);
});
