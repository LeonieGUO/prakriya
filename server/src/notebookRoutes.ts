import * as fs from 'node:fs';
import * as path from 'node:path';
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
import { PROJECT_ROOT, saveReaderDocument } from './readerStorage.js';
import type { ReaderDocumentRecord } from './readerTypes.js';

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

  // Serve structured cross-textbook Knowledge Graph & Discoveries registry
  router.get('/discoveries', (_req, res) => {
    try {
      const candidates = [
        path.join(PROJECT_ROOT, 'client/dist/textbook_corpora/knowledge_graph.json'),
        path.join(PROJECT_ROOT, 'client/public/textbook_corpora/knowledge_graph.json'),
      ];
      for (const p of candidates) {
        if (fs.existsSync(p)) {
          res.json(JSON.parse(fs.readFileSync(p, 'utf-8')));
          return;
        }
      }
      res.status(404).json({ error: 'knowledge_graph.json not found' });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  // Run cross-textbook association synthesis on selected sources AND persist back into Knowledge Base as a permanent source!
  router.post('/discover-synthesis', async (req, res) => {
    try {
      const body = req.body || {};
      const ws = loadNotebookWorkspace();
      const selectedDocIds = Array.isArray(body.selectedDocIds)
        ? body.selectedDocIds.filter((x: unknown): x is string => typeof x === 'string')
        : ws.selectedDocIds;
      const focusTopic = String(body.topic || '').trim();

      if (selectedDocIds.length === 0) {
        res.status(400).json({ error: '請先在左側勾選至少一份教材來源' });
        return;
      }

      const synthPrompt = focusTopic
        ? `請深度整理並結構化已勾選來源中有關「${focusTopic}」的跨教材關聯、術語異同、歷時演化或教學互補發現，提出 3–5 點具體且附 [S# §#] 出處的新洞見與對照表。`
        : '請深度掃描已勾選的多部教材來源，發掘其中跨書的結構關聯、學者觀點分歧、術語對應與歷時演化線索，整理出 3–5 點附精確 [S# §#] 出處的新研究發現。';

      const result = await runNotebookChatStream({
        question: synthPrompt,
        selectedDocIds,
        onDelta: () => {},
      });

      const now = new Date().toISOString();
      const docId = `kb-discovery-custom-${uuidv4().slice(0, 8)}`;
      const titleCore =
        focusTopic ||
        result.sourceRefs
          .slice(0, 2)
          .map((s) => s.docTitle.split(/[:：(（]/)[0].trim())
          .join(' × ');
      const docTitle = `【知識庫新發現】${titleCore}`;

      // Split markdown response into structured paragraphs
      const sections = result.answer
        .split(/\n{2,}/)
        .map((s) => s.trim())
        .filter(Boolean);

      const paragraphs = [
        {
          id: `${docId}-intro`,
          index: 0,
          kind: 'paragraph' as const,
          source: `**${docTitle}**\n\n由雲端教材知識庫對 **${result.sourceRefs.length} 份原典來源**（${result.sourceRefs
            .slice(0, 5)
            .map((r) => `《${r.docTitle}》`)
            .join('、')}）進行跨書結構化發掘生成，並已自動回補入知識庫作為永久可檢索來源。`,
          translation: `Structured cross-textbook discovery synthesized from ${result.sourceRefs.length} library sources (${result.engineUsed}) and indexed back into the Knowledge Base.`,
          pageRange: '發現總覽',
          pageNumber: 1,
        },
        ...sections.map((sec, i) => ({
          id: `${docId}-p-${i + 1}`,
          index: i + 1,
          kind: sec.startsWith('#') ? ('heading' as const) : ('paragraph' as const),
          headingLevel: sec.startsWith('###') ? 3 : sec.startsWith('#') ? 2 : undefined,
          source: sec,
          translation: '',
          pageRange: `發現 §${i + 1}`,
          pageNumber: i + 2,
        })),
      ];

      const newDoc: ReaderDocumentRecord = {
        id: docId,
        title: docTitle,
        authors: `Prakriyā 知識庫發現引擎（${result.engineUsed}）`,
        citation: `跨書結構化新發現 · 整合 ${result.sourceRefs.length} 份教材來源（${new Date().toLocaleDateString('zh-TW')}）。`,
        sourceLang: 'zh',
        category: 'online_resource',
        originType: 'markdown',
        folderId: 'folder-kb-discoveries',
        tags: ['知識庫發現', '跨書對勘', 'AI 結構化'],
        paragraphs,
        createdAt: now,
        updatedAt: now,
      };

      const savedDoc = saveReaderDocument(newDoc);

      // Automatically add newly created discovery back into active NotebookLM sources!
      const freshWs = loadNotebookWorkspace();
      if (!freshWs.selectedDocIds.includes(savedDoc.id)) {
        freshWs.selectedDocIds = [savedDoc.id, ...freshWs.selectedDocIds];
        saveNotebookWorkspace(freshWs);
      }

      res.status(201).json({
        document: savedDoc,
        engineUsed: result.engineUsed,
        sourceRefs: result.sourceRefs,
      });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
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
