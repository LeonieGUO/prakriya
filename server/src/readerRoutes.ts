import { Router } from 'express';
import * as fs from 'node:fs';
import * as path from 'node:path';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { exportBilingualMarkdown, parseBilingualMarkdown } from './readerBilingualParser.js';
import {
  addFolderLink,
  createReaderFolder,
  deleteFolderLink,
  deleteReaderDocument,
  deleteReaderFolder,
  deleteReaderParagraph,
  ensureReaderStorage,
  getReaderDocument,
  getUploadsDir,
  listReaderDocuments,
  listReaderFolders,
  listReaderTags,
  renameReaderFolder,
  resolvePdfFilePath,
  saveReaderDocument,
  searchReaderLibrary,
  updateReaderDocumentMeta,
  updateReaderParagraph,
} from './readerStorage.js';
import type { ReaderCategory, ReaderDocumentRecord, ReaderParagraphItem } from './readerTypes.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 150 * 1024 * 1024 },
});

function createParagraphsFromPdfPages(pages: string[]): ReaderParagraphItem[] {
  const paragraphs: ReaderParagraphItem[] = [];
  let idx = 0;
  for (let pno = 0; pno < pages.length; pno++) {
    const raw = (pages[pno] || '').replace(/\r\n/g, '\n').trim();
    const pageNum = pno + 1;
    const pageLabel = `第 ${pageNum} 頁`;
    if (!raw) continue;
    const chunks = raw
      .split(/\n{2,}/)
      .map((c) => c.trim())
      .filter((c) => c.length > 0);
    for (const chunk of chunks) {
      paragraphs.push({
        id: `p-${uuidv4().slice(0, 8)}`,
        index: idx++,
        kind: chunk.length <= 90 && !/[.!?。！？]$/.test(chunk) && chunks.indexOf(chunk) === 0 ? 'heading' : 'paragraph',
        headingLevel: 2,
        source: chunk,
        translation: '',
        pageRange: pageLabel,
        pageNumber: pageNum,
      });
    }
  }
  return paragraphs;
}

export function createReaderRouter(): Router {
  const router = Router();

  router.get('/bootstrap', (_req, res) => {
    ensureReaderStorage();
    res.json({
      folders: listReaderFolders(),
      tags: listReaderTags(),
      documents: listReaderDocuments(),
    });
  });

  router.get('/search', (req, res) => {
    const q = String(req.query.q || '');
    const scopeRaw = String(req.query.scope || 'all');
    const scope =
      scopeRaw === 'metadata' || scopeRaw === 'fulltext' ? scopeRaw : 'all';
    const folderId = req.query.folderId ? String(req.query.folderId) : undefined;
    res.json(searchReaderLibrary(q, { scope, folderId }));
  });

  router.get('/documents/:id', (req, res) => {
    const doc = getReaderDocument(req.params.id);
    if (!doc) {
      res.status(404).json({ error: 'Document not found' });
      return;
    }
    const hasPdf = Boolean(doc.pdfMeta?.relPath && resolvePdfFilePath(doc.pdfMeta.relPath));
    res.json({ ...doc, hasPdf });
  });

  // Stream local original PDF with Range support for fast in-browser PDF viewer
  router.get('/documents/:id/pdf', (req, res) => {
    const doc = getReaderDocument(req.params.id);
    if (!doc || !doc.pdfMeta?.relPath) {
      res.status(404).json({ error: 'PDF not available for this document' });
      return;
    }
    const pdfPath = resolvePdfFilePath(doc.pdfMeta.relPath);
    if (!pdfPath) {
      res.status(404).json({ error: 'Local PDF file not found on disk' });
      return;
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${encodeURIComponent(doc.pdfMeta.filename || 'textbook.pdf')}"`,
    );
    res.sendFile(pdfPath);
  });

  // Export clean bilingual Markdown
  router.get('/documents/:id/export', (req, res) => {
    const doc = getReaderDocument(req.params.id);
    if (!doc) {
      res.status(404).json({ error: 'Document not found' });
      return;
    }
    const md = exportBilingualMarkdown(doc);
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${encodeURIComponent(doc.id)}.md"`,
    );
    res.send(md);
  });

  // Create document from pasted Markdown / text / online link
  router.post('/documents', (req, res) => {
    try {
      ensureReaderStorage();
      const body = req.body || {};
      const title = String(body.title || '').trim() || '未命名教材文獻';
      const authors = body.authors ? String(body.authors).trim() : undefined;
      const citation = body.citation ? String(body.citation).trim() : undefined;
      const folderId = body.folderId ? String(body.folderId) : undefined;
      const sourceLang = String(body.sourceLang || 'en');
      const category = (body.category || 'custom') as ReaderCategory;
      const sourceUrl = body.sourceUrl ? String(body.sourceUrl).trim() : undefined;
      const embeddableUrl = body.embeddableUrl ? String(body.embeddableUrl).trim() : undefined;
      const tags = Array.isArray(body.tags)
        ? body.tags.filter((x: unknown): x is string => typeof x === 'string')
        : [];
      const content = String(body.content || '').trim();

      const paragraphs = content
        ? parseBilingualMarkdown(content)
        : [
            {
              id: `p-${uuidv4().slice(0, 8)}`,
              index: 0,
              kind: 'paragraph' as const,
              source: sourceUrl ? `線上資源連結：[${title}](${sourceUrl})` : '空白文獻，可點擊編輯新增段落。',
              translation: '',
              webUrl: sourceUrl,
            },
          ];

      const now = new Date().toISOString();
      const doc: ReaderDocumentRecord = {
        id: `doc-${uuidv4().slice(0, 8)}`,
        title,
        authors,
        citation,
        sourceLang,
        category,
        originType: sourceUrl && !content ? 'online' : 'markdown',
        folderId,
        tags,
        sourceUrl,
        embeddableUrl: embeddableUrl || (sourceUrl && !content ? sourceUrl : undefined),
        paragraphs,
        createdAt: now,
        updatedAt: now,
      };
      const saved = saveReaderDocument(doc);
      res.status(201).json(saved);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  // Upload local PDF / Markdown / TXT file
  router.post('/documents/upload', upload.single('file'), async (req, res) => {
    try {
      ensureReaderStorage();
      const file = req.file;
      if (!file) {
        res.status(400).json({ error: '請選擇要匯入的檔案（PDF / Markdown / TXT）' });
        return;
      }

      const origName = Buffer.from(file.originalname, 'latin1').toString('utf8');
      const ext = path.extname(origName).toLowerCase();
      const baseName = path.basename(origName, ext);
      const title = String(req.body?.title || '').trim() || baseName;
      const authors = req.body?.authors ? String(req.body.authors).trim() : undefined;
      const folderId = req.body?.folderId ? String(req.body.folderId) : undefined;
      const sourceLang = String(req.body?.sourceLang || 'en');
      const category = (req.body?.category || 'custom') as ReaderCategory;
      const docId = `doc-${uuidv4().slice(0, 8)}`;
      const now = new Date().toISOString();

      if (ext === '.pdf') {
        const uploadsDir = getUploadsDir();
        fs.mkdirSync(uploadsDir, { recursive: true });
        const storedFilename = `${docId}.pdf`;
        const storedPath = path.join(uploadsDir, storedFilename);
        fs.writeFileSync(storedPath, file.buffer);

        let pages: string[] = [];
        let totalPages = 0;
        try {
          const { extractText } = await import('unpdf');
          const extracted = await extractText(new Uint8Array(file.buffer), { mergePages: false });
          pages = Array.isArray(extracted.text) ? extracted.text : [String(extracted.text || '')];
          totalPages = extracted.totalPages || pages.length;
        } catch {
          pages = [];
          totalPages = 1;
        }

        const paragraphs = createParagraphsFromPdfPages(pages);
        const needsOcr = paragraphs.length < Math.max(1, Math.floor(totalPages * 0.25));
        if (paragraphs.length === 0) {
          paragraphs.push({
            id: `p-${uuidv4().slice(0, 8)}`,
            index: 0,
            kind: 'paragraph',
            source:
              '此 PDF 為掃描圖像版（不含內嵌文字層）。請切換至上方「原書 PDF」模式直接閱讀高清原頁，或於本區記錄逐頁閱讀筆記與書籤。',
            translation:
              'This PDF is image-based (no embedded text layer). Switch to the Original PDF view above to read every page directly, and use this pane for personal study notes.',
            pageRange: '第 1 頁',
            pageNumber: 1,
          });
        }

        const doc: ReaderDocumentRecord = {
          id: docId,
          title,
          authors,
          sourceLang,
          category,
          originType: 'pdf',
          folderId,
          tags: ['匯入 PDF'],
          pdfMeta: {
            filename: origName,
            relPath: storedFilename,
            totalPages: Math.max(1, totalPages),
            needsOcr,
            sizeMb: Number((file.size / 1048576).toFixed(2)),
          },
          paragraphs,
          createdAt: now,
          updatedAt: now,
        };
        const saved = saveReaderDocument(doc);
        res.status(201).json({ ...saved, hasPdf: true });
        return;
      }

      // Markdown / TXT
      const text = file.buffer.toString('utf-8');
      const paragraphs = parseBilingualMarkdown(text);
      const doc: ReaderDocumentRecord = {
        id: docId,
        title,
        authors,
        sourceLang,
        category,
        originType: 'markdown',
        folderId,
        tags: ['匯入文本'],
        paragraphs,
        createdAt: now,
        updatedAt: now,
      };
      const saved = saveReaderDocument(doc);
      res.status(201).json({ ...saved, hasPdf: false });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  router.patch('/documents/:id', (req, res) => {
    const updated = updateReaderDocumentMeta(req.params.id, req.body || {});
    if (!updated) {
      res.status(404).json({ error: 'Document not found' });
      return;
    }
    res.json(updated);
  });

  router.delete('/documents/:id', (req, res) => {
    const ok = deleteReaderDocument(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'Document not found' });
      return;
    }
    res.json({ ok: true });
  });

  router.patch('/documents/:id/paragraphs/:paraId', (req, res) => {
    const updated = updateReaderParagraph(req.params.id, req.params.paraId, req.body || {});
    if (!updated) {
      res.status(404).json({ error: 'Document or paragraph not found' });
      return;
    }
    res.json(updated);
  });

  router.delete('/documents/:id/paragraphs/:paraId', (req, res) => {
    const updated = deleteReaderParagraph(req.params.id, req.params.paraId);
    if (!updated) {
      res.status(404).json({ error: 'Document or paragraph not found' });
      return;
    }
    res.json(updated);
  });

  // Folders & Web Bookmark Links
  router.post('/folders', (req, res) => {
    const folder = createReaderFolder(String(req.body?.name || ''), req.body?.description);
    res.status(201).json(folder);
  });

  router.patch('/folders/:id', (req, res) => {
    const updated = renameReaderFolder(req.params.id, String(req.body?.name || ''));
    if (!updated) {
      res.status(404).json({ error: 'Folder not found' });
      return;
    }
    res.json(updated);
  });

  router.delete('/folders/:id', (req, res) => {
    const ok = deleteReaderFolder(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'Folder not found' });
      return;
    }
    res.json({ ok: true });
  });

  router.post('/folders/:id/links', (req, res) => {
    const updated = addFolderLink(
      req.params.id,
      String(req.body?.title || ''),
      String(req.body?.url || ''),
      req.body?.note ? String(req.body.note) : undefined,
    );
    if (!updated) {
      res.status(404).json({ error: 'Folder not found' });
      return;
    }
    res.json(updated);
  });

  router.delete('/folders/:id/links/:linkId', (req, res) => {
    const updated = deleteFolderLink(req.params.id, req.params.linkId);
    if (!updated) {
      res.status(404).json({ error: 'Folder or link not found' });
      return;
    }
    res.json(updated);
  });

  return router;
}
