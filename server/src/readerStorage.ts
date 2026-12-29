import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { v4 as uuidv4 } from 'uuid';
import { exportBilingualMarkdown } from './readerBilingualParser.js';
import {
  extractMatchSnippet,
  normalizeForSearch,
  tokenizeSearchQuery,
} from './readerSearchNormalize.js';
import { getSeedDocuments, getSeedFolders, getSeedTags } from './readerSeedData.js';
import type {
  ReaderBookmarkLink,
  ReaderDocMetaHit,
  ReaderDocPassageGroup,
  ReaderDocumentRecord,
  ReaderDocumentSummary,
  ReaderFolderRecord,
  ReaderOutlineItem,
  ReaderParagraphItem,
  ReaderPassageHit,
  ReaderReadingProgress,
  ReaderSearchResult,
  ReaderTagRecord,
} from './readerTypes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '../..');

export function getReaderDataDir(): string {
  const base = process.env.PRAKRIYA_DATA_DIR
    ? path.resolve(process.env.PRAKRIYA_DATA_DIR)
    : path.resolve(PROJECT_ROOT, 'data');
  return path.join(base, 'reader_library');
}

export function getRawMaterialsDir(): string {
  return path.join(PROJECT_ROOT, 'raw_materials');
}

function getDocsDir(): string {
  return path.join(getReaderDataDir(), 'documents');
}

export function getUploadsDir(): string {
  return path.join(getReaderDataDir(), 'uploads');
}

function getFoldersPath(): string {
  return path.join(getReaderDataDir(), 'folders.json');
}

function getTagsPath(): string {
  return path.join(getReaderDataDir(), 'tags.json');
}

function safeDocId(id: string): string {
  const cleaned = id.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!cleaned) throw new Error('Invalid document id');
  return cleaned;
}

function docDir(id: string): string {
  return path.join(getDocsDir(), safeDocId(id));
}

function atomicWriteJson(filePath: string, data: unknown): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmp, filePath);
}

/**
 * Safely resolves a document's local PDF path. Only permits files inside
 * `PROJECT_ROOT/raw_materials` or `data/reader_library/uploads`.
 */
export function resolvePdfFilePath(relPath?: string): string | null {
  if (!relPath || !relPath.trim()) return null;
  const cleaned = relPath.replace(/^\/+/, '');
  const roots = [getRawMaterialsDir(), getUploadsDir()];

  for (const root of roots) {
    const candidate = path.resolve(root, cleaned);
    if (
      (candidate === root || candidate.startsWith(root + path.sep)) &&
      fs.existsSync(candidate) &&
      fs.statSync(candidate).isFile()
    ) {
      return candidate;
    }
  }
  return null;
}

export function buildDocumentSummary(doc: ReaderDocumentRecord): ReaderDocumentSummary {
  const userNoteCount = doc.paragraphs.filter((p) => Boolean(p.userNote?.trim())).length;
  const bookmarkCount = doc.paragraphs.filter((p) => p.bookmarked).length;
  const translatedCount = doc.paragraphs.filter(
    (p) => Boolean(p.translation?.trim() && p.translation.trim() !== p.source?.trim()),
  ).length;
  const hasPdf = Boolean(doc.pdfMeta?.relPath && resolvePdfFilePath(doc.pdfMeta.relPath));

  return {
    id: doc.id,
    title: doc.title,
    authors: doc.authors,
    citation: doc.citation,
    sourceLang: doc.sourceLang,
    category: doc.category,
    originType: doc.originType,
    folderId: doc.folderId,
    sortOrder: doc.sortOrder,
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    sourceUrl: doc.sourceUrl,
    embeddableUrl: doc.embeddableUrl,
    imageUrl: doc.imageUrl,
    hasPdf,
    pdfMeta: doc.pdfMeta,
    paragraphCount: doc.paragraphs.length,
    translatedCount,
    userNoteCount,
    bookmarkCount,
    readingProgress: doc.readingProgress,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

let seeded = false;

export function ensureReaderStorage(): void {
  fs.mkdirSync(getDocsDir(), { recursive: true });
  fs.mkdirSync(getUploadsDir(), { recursive: true });

  if (!seeded) {
    seeded = true;
    // Seed folders (add missing default folders without overwriting user folders)
    const foldersPath = getFoldersPath();
    const existingFolders: ReaderFolderRecord[] = fs.existsSync(foldersPath)
      ? JSON.parse(fs.readFileSync(foldersPath, 'utf-8'))
      : [];
    const existingFolderIds = new Set(existingFolders.map((f) => f.id));
    let foldersDirty = !fs.existsSync(foldersPath);
    for (const sf of getSeedFolders()) {
      if (!existingFolderIds.has(sf.id)) {
        existingFolders.push(sf);
        foldersDirty = true;
      }
    }
    if (foldersDirty) {
      atomicWriteJson(foldersPath, existingFolders);
    }

    // Seed tags
    const tagsPath = getTagsPath();
    if (!fs.existsSync(tagsPath)) {
      atomicWriteJson(tagsPath, getSeedTags());
    }

    // Seed public online resource documents if not yet present
    for (const sdoc of getSeedDocuments()) {
      const target = path.join(docDir(sdoc.id), 'doc.json');
      if (!fs.existsSync(target)) {
        saveReaderDocument(sdoc);
      }
    }
  }
}

export function listReaderFolders(): ReaderFolderRecord[] {
  ensureReaderStorage();
  try {
    const raw = JSON.parse(fs.readFileSync(getFoldersPath(), 'utf-8'));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveReaderFolders(folders: ReaderFolderRecord[]): ReaderFolderRecord[] {
  ensureReaderStorage();
  atomicWriteJson(getFoldersPath(), folders);
  return folders;
}

export function createReaderFolder(name: string, description?: string): ReaderFolderRecord {
  const folders = listReaderFolders();
  const folder: ReaderFolderRecord = {
    id: `folder-${uuidv4().slice(0, 8)}`,
    name: name.trim() || '新建資料夾',
    description: description?.trim() || undefined,
    icon: 'folder',
    links: [],
    createdAt: new Date().toISOString(),
  };
  folders.push(folder);
  saveReaderFolders(folders);
  return folder;
}

export function renameReaderFolder(id: string, name: string): ReaderFolderRecord | null {
  const folders = listReaderFolders();
  const target = folders.find((f) => f.id === id);
  if (!target) return null;
  target.name = name.trim() || target.name;
  saveReaderFolders(folders);
  return target;
}

export function deleteReaderFolder(id: string): boolean {
  const folders = listReaderFolders();
  const next = folders.filter((f) => f.id !== id);
  if (next.length === folders.length) return false;
  saveReaderFolders(next);
  // Move orphaned documents to uncategorized
  for (const summary of listReaderDocuments()) {
    if (summary.folderId === id) {
      const doc = getReaderDocument(summary.id);
      if (doc) {
        doc.folderId = undefined;
        saveReaderDocument(doc);
      }
    }
  }
  return true;
}

export function addFolderLink(
  folderId: string,
  title: string,
  url: string,
  note?: string,
): ReaderFolderRecord | null {
  const folders = listReaderFolders();
  const target = folders.find((f) => f.id === folderId);
  if (!target) return null;
  const link: ReaderBookmarkLink = {
    id: `link-${uuidv4().slice(0, 8)}`,
    title: title.trim() || url.trim(),
    url: url.trim(),
    note: note?.trim() || undefined,
    embeddable: false,
    createdAt: new Date().toISOString(),
  };
  target.links = [...(target.links || []), link];
  saveReaderFolders(folders);
  return target;
}

export function deleteFolderLink(folderId: string, linkId: string): ReaderFolderRecord | null {
  const folders = listReaderFolders();
  const target = folders.find((f) => f.id === folderId);
  if (!target) return null;
  target.links = (target.links || []).filter((l) => l.id !== linkId);
  saveReaderFolders(folders);
  return target;
}

export function listReaderTags(): ReaderTagRecord[] {
  ensureReaderStorage();
  try {
    const raw = JSON.parse(fs.readFileSync(getTagsPath(), 'utf-8'));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function getReaderDocument(id: string): ReaderDocumentRecord | null {
  ensureReaderStorage();
  try {
    const p = path.join(docDir(id), 'doc.json');
    if (!fs.existsSync(p)) return null;
    return JSON.parse(fs.readFileSync(p, 'utf-8')) as ReaderDocumentRecord;
  } catch {
    return null;
  }
}

export function saveReaderDocument(doc: ReaderDocumentRecord): ReaderDocumentRecord {
  const dir = docDir(doc.id);
  fs.mkdirSync(dir, { recursive: true });
  const updated: ReaderDocumentRecord = {
    ...doc,
    updatedAt: new Date().toISOString(),
  };
  atomicWriteJson(path.join(dir, 'doc.json'), updated);
  try {
    fs.writeFileSync(path.join(dir, 'bilingual.md'), exportBilingualMarkdown(updated), 'utf-8');
  } catch {
    // non-fatal
  }
  return updated;
}

export function deleteReaderDocument(id: string): boolean {
  ensureReaderStorage();
  try {
    const dir = docDir(id);
    if (!fs.existsSync(dir)) return false;
    fs.rmSync(dir, { recursive: true, force: true });
    return true;
  } catch {
    return false;
  }
}

export function listReaderDocuments(): ReaderDocumentSummary[] {
  ensureReaderStorage();
  const docsDir = getDocsDir();
  if (!fs.existsSync(docsDir)) return [];
  const entries = fs.readdirSync(docsDir, { withFileTypes: true });
  const list: ReaderDocumentSummary[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const docPath = path.join(docsDir, entry.name, 'doc.json');
    if (!fs.existsSync(docPath)) continue;
    try {
      const doc = JSON.parse(fs.readFileSync(docPath, 'utf-8')) as ReaderDocumentRecord;
      list.push(buildDocumentSummary(doc));
    } catch {
      // skip corrupt record
    }
  }
  list.sort((a, b) => {
    const oa = a.sortOrder ?? 9999;
    const ob = b.sortOrder ?? 9999;
    if (oa !== ob) return oa - ob;
    return a.title.localeCompare(b.title, 'zh-Hant');
  });
  return list;
}

export function updateReaderDocumentMeta(
  id: string,
  patch: {
    title?: string;
    authors?: string;
    citation?: string;
    folderId?: string | null;
    tags?: string[];
    outline?: ReaderOutlineItem[];
    outlineManuallyEdited?: boolean;
    readingProgress?: ReaderReadingProgress;
  },
): ReaderDocumentRecord | null {
  const doc = getReaderDocument(id);
  if (!doc) return null;
  if (typeof patch.title === 'string' && patch.title.trim()) doc.title = patch.title.trim();
  if (typeof patch.authors === 'string') doc.authors = patch.authors.trim();
  if (typeof patch.citation === 'string') doc.citation = patch.citation.trim();
  if (patch.folderId !== undefined) doc.folderId = patch.folderId || undefined;
  if (Array.isArray(patch.tags)) doc.tags = patch.tags;
  if (Array.isArray(patch.outline)) {
    doc.outline = patch.outline;
    if (patch.outlineManuallyEdited !== undefined) {
      doc.outlineManuallyEdited = patch.outlineManuallyEdited;
    }
  }
  if (patch.readingProgress) {
    doc.readingProgress = patch.readingProgress;
  }
  return saveReaderDocument(doc);
}

export function updateReaderParagraph(
  docId: string,
  paraId: string,
  patch: Partial<
    Pick<
      ReaderParagraphItem,
      'source' | 'translation' | 'bookmarked' | 'userNote' | 'tags' | 'glossMarkdown' | 'pageRange'
    >
  >,
): ReaderDocumentRecord | null {
  const doc = getReaderDocument(docId);
  if (!doc) return null;
  const para = doc.paragraphs.find((p) => p.id === paraId);
  if (!para) return null;

  if (typeof patch.source === 'string') para.source = patch.source;
  if (typeof patch.translation === 'string') para.translation = patch.translation;
  if (typeof patch.bookmarked === 'boolean') para.bookmarked = patch.bookmarked;
  if (typeof patch.userNote === 'string') {
    para.userNote = patch.userNote;
    para.userNoteUpdatedAt = new Date().toISOString();
  }
  if (Array.isArray(patch.tags)) para.tags = patch.tags;
  if (typeof patch.glossMarkdown === 'string') para.glossMarkdown = patch.glossMarkdown;
  if (typeof patch.pageRange === 'string') para.pageRange = patch.pageRange || undefined;

  return saveReaderDocument(doc);
}

export function deleteReaderParagraph(docId: string, paraId: string): ReaderDocumentRecord | null {
  const doc = getReaderDocument(docId);
  if (!doc) return null;
  const before = doc.paragraphs.length;
  doc.paragraphs = doc.paragraphs
    .filter((p) => p.id !== paraId)
    .map((p, i) => ({ ...p, index: i }));
  if (doc.paragraphs.length === before) return null;
  if (doc.outline) {
    doc.outline = doc.outline.filter((o) => o.paragraphId !== paraId);
  }
  return saveReaderDocument(doc);
}

export function searchReaderLibrary(
  query: string,
  options?: { scope?: 'all' | 'metadata' | 'fulltext'; folderId?: string },
): ReaderSearchResult {
  ensureReaderStorage();
  const scope = options?.scope || 'all';
  const folderId = options?.folderId && options.folderId !== 'all' ? options.folderId : undefined;
  const terms = tokenizeSearchQuery(query);
  if (terms.length === 0) {
    return {
      query,
      normalizedTerms: [],
      metadataHits: [],
      passageGroups: [],
      totalMetadataHits: 0,
      totalPassageMatches: 0,
      scannedDocs: 0,
    };
  }

  const summaries = listReaderDocuments().filter((s) => !folderId || s.folderId === folderId);
  const metadataHits: ReaderDocMetaHit[] = [];
  const passageGroups: ReaderDocPassageGroup[] = [];
  let totalPassageMatches = 0;

  for (const s of summaries) {
    const doc = getReaderDocument(s.id);
    if (!doc) continue;

    if (scope === 'all' || scope === 'metadata') {
      const matchedFields: ReaderDocMetaHit['matchedFields'] = [];
      let score = 0;

      const normTitle = normalizeForSearch(doc.title);
      const normAuthors = normalizeForSearch(doc.authors || '');
      const normCitation = normalizeForSearch(doc.citation || '');
      const normTags = normalizeForSearch((doc.tags || []).join(' '));

      if (terms.every((t) => normTitle.includes(t))) {
        matchedFields.push('title');
        score += 100;
      } else if (terms.some((t) => normTitle.includes(t))) {
        matchedFields.push('title');
        score += 40;
      }
      if (terms.some((t) => normAuthors.includes(t))) {
        matchedFields.push('authors');
        score += 55;
      }
      if (terms.some((t) => normCitation.includes(t))) {
        matchedFields.push('citation');
        score += 30;
      }
      if (terms.some((t) => normTags.includes(t))) {
        matchedFields.push('tags');
        score += 35;
      }

      const matchedHeadings: ReaderDocMetaHit['matchedHeadings'] = [];
      for (const ol of doc.outline || []) {
        const hay = normalizeForSearch(`${ol.title} ${ol.sourceTitle || ''}`);
        if (terms.every((t) => hay.includes(t))) {
          matchedHeadings.push({
            title: ol.title,
            paragraphId: ol.paragraphId,
            paragraphIndex: ol.paragraphIndex,
          });
          if (matchedHeadings.length >= 6) break;
        }
      }
      if (matchedHeadings.length > 0) {
        matchedFields.push('outline');
        score += 45 + matchedHeadings.length * 5;
      }

      if (matchedFields.length > 0) {
        metadataHits.push({
          docId: doc.id,
          title: doc.title,
          authors: doc.authors,
          citation: doc.citation,
          folderId: doc.folderId,
          tags: doc.tags || [],
          matchedFields,
          matchedHeadings,
          score,
        });
      }
    }

    if (scope === 'all' || scope === 'fulltext') {
      const matches: ReaderPassageHit[] = [];
      let docTotal = 0;

      for (const p of doc.paragraphs) {
        const candidates: Array<{ field: ReaderPassageHit['matchIn']; text: string; boost: number }> = [
          { field: 'user_note', text: p.userNote || '', boost: 30 },
          { field: 'translation', text: p.translation || '', boost: 20 },
          { field: 'source', text: p.source || '', boost: 18 },
          { field: 'gloss', text: p.glossMarkdown || '', boost: 22 },
        ];
        for (const c of candidates) {
          if (!c.text.trim()) continue;
          const norm = normalizeForSearch(c.text);
          if (terms.every((t) => norm.includes(t))) {
            docTotal += 1;
            if (matches.length < 10) {
              matches.push({
                paragraphId: p.id,
                paragraphIndex: p.index,
                pageRange: p.pageRange,
                matchIn: c.field,
                snippet: extractMatchSnippet(c.text, terms),
                score: c.boost + (p.bookmarked ? 8 : 0),
              });
            }
            break;
          }
        }
      }

      if (docTotal > 0) {
        totalPassageMatches += docTotal;
        passageGroups.push({
          docId: doc.id,
          title: doc.title,
          authors: doc.authors,
          folderId: doc.folderId,
          totalMatches: docTotal,
          matches,
          bestScore: Math.max(...matches.map((m) => m.score)),
        });
      }
    }
  }

  metadataHits.sort((a, b) => b.score - a.score);
  passageGroups.sort((a, b) => b.totalMatches - a.totalMatches || b.bestScore - a.bestScore);

  return {
    query,
    normalizedTerms: terms,
    metadataHits: metadataHits.slice(0, 40),
    passageGroups: passageGroups.slice(0, 30),
    totalMetadataHits: metadataHits.length,
    totalPassageMatches,
    scannedDocs: summaries.length,
  };
}
