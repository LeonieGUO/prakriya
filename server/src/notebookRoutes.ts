import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import {
  buildSuggestedQuestions,
  detectNotebookEngines,
  generateStudioArtifact,
  loadNotebookWorkspace,
  runNotebookChatStream,
  sanitizeWorkspaceForClient,
  saveNotebookWorkspace,
  synthesizeAudioOverviewTurn,
  type NotebookEngineMode,
  type NotebookStudioKind,
  type NotebookStudioNote,
} from './notebookService.js';

export function createNotebookRouter(): Router {
  const router = Router();

  // Bootstrap NotebookLM workspace state, engine health & dynamic starter questions
  router.get('/state', async (_req, res) => {
    try {
      const ws = loadNotebookWorkspace();
      const engineStatus = await detectNotebookEngines(ws.settings);
      const suggestedQuestions = buildSuggestedQuestions(ws.selectedDocIds);
      res.json({
        ...sanitizeWorkspaceForClient(ws),
        engineStatus,
        suggestedQuestions,
      });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  // Update selected sources and/or AI engine settings
  router.put('/settings', async (req, res) => {
    try {
      const ws = loadNotebookWorkspace();
      const body = req.body || {};

      if (Array.isArray(body.selectedDocIds)) {
        ws.selectedDocIds = body.selectedDocIds.filter((x: unknown): x is string => typeof x === 'string');
      }
      if (body.settings && typeof body.settings === 'object') {
        const s = body.settings as Record<string, unknown>;
        if (
          s.engineMode === 'auto' ||
          s.engineMode === 'ollama' ||
          s.engineMode === 'gemini' ||
          s.engineMode === 'retrieval'
        ) {
          ws.settings.engineMode = s.engineMode as NotebookEngineMode;
        }
        if (typeof s.ollamaUrl === 'string' && s.ollamaUrl.trim()) {
          ws.settings.ollamaUrl = s.ollamaUrl.trim();
        }
        if (typeof s.ollamaModel === 'string' && s.ollamaModel.trim()) {
          ws.settings.ollamaModel = s.ollamaModel.trim();
        }
        if (typeof s.geminiModel === 'string' && s.geminiModel.trim()) {
          ws.settings.geminiModel = s.geminiModel.trim();
        }
        if (typeof s.geminiApiKey === 'string') {
          ws.settings.geminiApiKey = s.geminiApiKey.trim() || undefined;
        }
      }

      const saved = saveNotebookWorkspace(ws);
      const engineStatus = await detectNotebookEngines(saved.settings);
      const suggestedQuestions = buildSuggestedQuestions(saved.selectedDocIds);
      res.json({
        ...sanitizeWorkspaceForClient(saved),
        engineStatus,
        suggestedQuestions,
      });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  // Streaming Grounded Chat (Server-Sent Events)
  router.post('/chat', async (req, res) => {
    const body = req.body || {};
    const question = String(body.question || '').trim();
    const selectedDocIds = Array.isArray(body.selectedDocIds)
      ? body.selectedDocIds.filter((x: unknown): x is string => typeof x === 'string')
      : loadNotebookWorkspace().selectedDocIds;

    if (!question) {
      res.status(400).json({ error: '請輸入提問內容' });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const writeEvent = (event: string, data: unknown) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    try {
      const ws = loadNotebookWorkspace();
      ws.selectedDocIds = selectedDocIds;

      const userMsg = {
        id: `msg-${uuidv4().slice(0, 8)}`,
        role: 'user' as const,
        content: question,
        createdAt: new Date().toISOString(),
        selectedDocIds,
      };

      const history = ws.chatMessages
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));

      const result = await runNotebookChatStream({
        question,
        selectedDocIds,
        history,
        onDelta: (delta) => writeEvent('delta', { text: delta }),
      });

      const assistantMsg = {
        id: `msg-${uuidv4().slice(0, 8)}`,
        role: 'assistant' as const,
        content: result.answer,
        createdAt: new Date().toISOString(),
        engineUsed: result.engineUsed,
        sourceRefs: result.sourceRefs,
        citationMap: result.citationMap,
        selectedDocIds,
      };

      ws.chatMessages = [...ws.chatMessages, userMsg, assistantMsg].slice(-60);
      saveNotebookWorkspace(ws);

      writeEvent('done', {
        userMessage: userMsg,
        assistantMessage: assistantMsg,
      });
      res.end();
    } catch (err) {
      writeEvent('error', {
        error: err instanceof Error ? err.message : String(err),
      });
      res.end();
    }
  });

  // Clear chat thread
  router.delete('/chat', (_req, res) => {
    const ws = loadNotebookWorkspace();
    ws.chatMessages = [];
    saveNotebookWorkspace(ws);
    res.json({ ok: true });
  });

  // Generate NotebookLM Studio artifact
  router.post('/studio', async (req, res) => {
    try {
      const body = req.body || {};
      const kind = String(body.kind || '') as Exclude<NotebookStudioKind, 'custom_note'>;
      const validKinds = new Set([
        'study_guide',
        'briefing',
        'faq',
        'glossary',
        'mindmap',
        'quiz',
        'audio_overview',
      ]);
      if (!validKinds.has(kind)) {
        res.status(400).json({ error: '不支援的 Studio 生成類型' });
        return;
      }

      const ws = loadNotebookWorkspace();
      const selectedDocIds = Array.isArray(body.selectedDocIds)
        ? body.selectedDocIds.filter((x: unknown): x is string => typeof x === 'string')
        : ws.selectedDocIds;

      if (selectedDocIds.length === 0) {
        res.status(400).json({ error: '請先在左側勾選至少一份教材來源' });
        return;
      }

      const note = await generateStudioArtifact({
        kind,
        selectedDocIds,
        focusTopic: body.focusTopic ? String(body.focusTopic) : undefined,
      });
      res.status(201).json(note);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  // Save custom note or pin chat response to Studio Notes
  router.post('/notes', (req, res) => {
    const body = req.body || {};
    const title = String(body.title || '').trim() || '研究筆記';
    const content = String(body.content || '').trim();
    const ws = loadNotebookWorkspace();
    const now = new Date().toISOString();
    const note: NotebookStudioNote = {
      id: `note-${uuidv4().slice(0, 8)}`,
      kind: 'custom_note',
      title,
      content,
      sourceDocIds: Array.isArray(body.sourceDocIds) ? body.sourceDocIds : ws.selectedDocIds,
      sourceRefs: Array.isArray(body.sourceRefs) ? body.sourceRefs : [],
      citationMap:
        body.citationMap && typeof body.citationMap === 'object' ? body.citationMap : undefined,
      createdAt: now,
      updatedAt: now,
    };
    ws.studioNotes = [note, ...ws.studioNotes].slice(0, 60);
    saveNotebookWorkspace(ws);
    res.status(201).json(note);
  });

  router.patch('/notes/:id', (req, res) => {
    const ws = loadNotebookWorkspace();
    const note = ws.studioNotes.find((n) => n.id === req.params.id);
    if (!note) {
      res.status(404).json({ error: 'Note not found' });
      return;
    }
    if (typeof req.body?.title === 'string' && req.body.title.trim()) {
      note.title = req.body.title.trim();
    }
    if (typeof req.body?.content === 'string') {
      note.content = req.body.content;
    }
    note.updatedAt = new Date().toISOString();
    saveNotebookWorkspace(ws);
    res.json(note);
  });

  router.delete('/notes/:id', (req, res) => {
    const ws = loadNotebookWorkspace();
    const before = ws.studioNotes.length;
    ws.studioNotes = ws.studioNotes.filter((n) => n.id !== req.params.id);
    if (ws.studioNotes.length === before) {
      res.status(404).json({ error: 'Note not found' });
      return;
    }
    saveNotebookWorkspace(ws);
    res.json({ ok: true });
  });

  // Synthesize & stream Audio Overview podcast turn audio (cached M4A)
  router.get('/audio/:noteId/:turnIdx', async (req, res) => {
    try {
      const ws = loadNotebookWorkspace();
      const note = ws.studioNotes.find((n) => n.id === req.params.noteId);
      const idx = Number.parseInt(req.params.turnIdx, 10);
      const turn = note?.audioTurns?.[idx];
      if (!turn) {
        res.status(404).json({ error: 'Audio turn not found' });
        return;
      }
      const audioPath = await synthesizeAudioOverviewTurn(turn.speaker, turn.text);
      if (!audioPath) {
        res.status(503).json({ error: 'Local macOS TTS voice unavailable' });
        return;
      }
      res.setHeader('Content-Type', 'audio/mp4');
      res.sendFile(audioPath);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  return router;
}
