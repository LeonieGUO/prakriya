import { execFile } from 'node:child_process';
import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { promisify } from 'node:util';
import { v4 as uuidv4 } from 'uuid';
import {
  ensureReaderStorage,
  getReaderDataDir,
  getReaderDocument,
  listReaderDocuments,
} from './readerStorage.js';
import { normalizeForSearch, tokenizeSearchQuery } from './readerSearchNormalize.js';
import type { ReaderDocumentRecord, ReaderParagraphItem } from './readerTypes.js';

const execFileAsync = promisify(execFile);

export type NotebookEngineMode = 'auto' | 'ollama' | 'gemini' | 'retrieval';

export type NotebookStudioKind =
  | 'study_guide'
  | 'briefing'
  | 'faq'
  | 'glossary'
  | 'mindmap'
  | 'quiz'
  | 'audio_overview'
  | 'custom_note';

export interface NotebookSourceRef {
  sourceIndex: number;
  docId: string;
  docTitle: string;
  authors?: string;
}

export interface NotebookRetrievedChunk {
  sourceIndex: number;
  docId: string;
  docTitle: string;
  paragraphId: string;
  paragraphIndex: number;
  pageNumber?: number;
  pageRange?: string;
  source: string;
  translation: string;
  userNote?: string;
  score: number;
}

export interface NotebookCitationMapEntry {
  key: string; // e.g. "S1 §12"
  sourceIndex: number;
  docId: string;
  docTitle: string;
  paragraphId: string;
  paragraphIndex: number;
  pageNumber?: number;
  pageRange?: string;
  snippet: string;
}

export interface NotebookChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  engineUsed?: string;
  sourceRefs?: NotebookSourceRef[];
  citationMap?: Record<string, NotebookCitationMapEntry>;
  selectedDocIds?: string[];
}

export interface NotebookMindMapNode {
  id: string;
  label: string;
  subtitle?: string;
  citation?: string;
  children?: NotebookMindMapNode[];
}

export interface NotebookQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  citation?: string;
  flashcardFront?: string;
  flashcardBack?: string;
}

export interface NotebookAudioTurn {
  speaker: 'A' | 'B';
  speakerName: string;
  text: string;
  citation?: string;
}

export interface NotebookStudioNote {
  id: string;
  kind: NotebookStudioKind;
  title: string;
  content: string;
  sourceDocIds: string[];
  sourceRefs: NotebookSourceRef[];
  citationMap?: Record<string, NotebookCitationMapEntry>;
  mindMap?: NotebookMindMapNode;
  quizItems?: NotebookQuizItem[];
  audioTurns?: NotebookAudioTurn[];
  engineUsed?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotebookSettings {
  engineMode: NotebookEngineMode;
  ollamaUrl: string;
  ollamaModel: string;
  geminiModel: string;
  geminiApiKey?: string;
}

export interface NotebookWorkspaceState {
  selectedDocIds: string[];
  settings: NotebookSettings;
  chatMessages: NotebookChatMessage[];
  studioNotes: NotebookStudioNote[];
  updatedAt: string;
}

const DEFAULT_SETTINGS: NotebookSettings = {
  engineMode: 'auto',
  ollamaUrl: 'http://127.0.0.1:11434',
  ollamaModel: 'gemma4:e2b-it-q4_K_M',
  geminiModel: 'gemini-2.5-flash',
};

function getWorkspacePath(): string {
  return path.join(getReaderDataDir(), 'notebook_workspace.json');
}

function getAudioCacheDir(): string {
  return path.join(getReaderDataDir(), 'audio_overview_cache');
}

function atomicWriteJson(filePath: string, data: unknown): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmp, filePath);
}

export function loadNotebookWorkspace(): NotebookWorkspaceState {
  ensureReaderStorage();
  const p = getWorkspacePath();
  const allDocIds = listReaderDocuments().map((d) => d.id);
  if (!fs.existsSync(p)) {
    return {
      selectedDocIds: allDocIds,
      settings: { ...DEFAULT_SETTINGS },
      chatMessages: [],
      studioNotes: [],
      updatedAt: new Date().toISOString(),
    };
  }
  try {
    const raw = JSON.parse(fs.readFileSync(p, 'utf-8')) as Partial<NotebookWorkspaceState>;
    const validSet = new Set(allDocIds);
    const selected = Array.isArray(raw.selectedDocIds)
      ? raw.selectedDocIds.filter((id) => validSet.has(id))
      : allDocIds;
    return {
      selectedDocIds: selected,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(raw.settings || {}),
      },
      chatMessages: Array.isArray(raw.chatMessages) ? raw.chatMessages : [],
      studioNotes: Array.isArray(raw.studioNotes) ? raw.studioNotes : [],
      updatedAt: raw.updatedAt || new Date().toISOString(),
    };
  } catch {
    return {
      selectedDocIds: allDocIds,
      settings: { ...DEFAULT_SETTINGS },
      chatMessages: [],
      studioNotes: [],
      updatedAt: new Date().toISOString(),
    };
  }
}

export function saveNotebookWorkspace(state: NotebookWorkspaceState): NotebookWorkspaceState {
  const next: NotebookWorkspaceState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  atomicWriteJson(getWorkspacePath(), next);
  return next;
}

export function sanitizeWorkspaceForClient(state: NotebookWorkspaceState) {
  const hasGeminiKey = Boolean(state.settings.geminiApiKey?.trim() || process.env.GEMINI_API_KEY?.trim());
  return {
    selectedDocIds: state.selectedDocIds,
    settings: {
      engineMode: state.settings.engineMode,
      ollamaUrl: state.settings.ollamaUrl,
      ollamaModel: state.settings.ollamaModel,
      geminiModel: state.settings.geminiModel,
      hasGeminiKey,
    },
    chatMessages: state.chatMessages,
    studioNotes: state.studioNotes,
    updatedAt: state.updatedAt,
  };
}

export async function detectNotebookEngines(settings: NotebookSettings): Promise<{
  ollamaAvailable: boolean;
  ollamaModels: string[];
  geminiConfigured: boolean;
  activeEngine: 'gemini' | 'ollama' | 'retrieval';
  activeLabel: string;
}> {
  const geminiConfigured = Boolean(
    settings.geminiApiKey?.trim() || process.env.GEMINI_API_KEY?.trim(),
  );
  let ollamaAvailable = false;
  let ollamaModels: string[] = [];

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1600);
    const resp = await fetch(`${settings.ollamaUrl.replace(/\/$/, '')}/api/tags`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (resp.ok) {
      const data = (await resp.json()) as { models?: Array<{ name?: string }> };
      ollamaModels = (data.models || [])
        .map((m) => String(m.name || '').trim())
        .filter(Boolean);
      ollamaAvailable = ollamaModels.length > 0;
    }
  } catch {
    ollamaAvailable = false;
  }

  let activeEngine: 'gemini' | 'ollama' | 'retrieval' = 'retrieval';
  if (settings.engineMode === 'gemini' && geminiConfigured) {
    activeEngine = 'gemini';
  } else if (settings.engineMode === 'ollama' && ollamaAvailable) {
    activeEngine = 'ollama';
  } else if (settings.engineMode === 'retrieval') {
    activeEngine = 'retrieval';
  } else {
    // auto
    if (geminiConfigured) activeEngine = 'gemini';
    else if (ollamaAvailable) activeEngine = 'ollama';
    else activeEngine = 'retrieval';
  }

  const chosenOllama = ollamaModels.includes(settings.ollamaModel)
    ? settings.ollamaModel
    : ollamaModels[0] || settings.ollamaModel;

  const activeLabel =
    activeEngine === 'gemini'
      ? `Gemini (${settings.geminiModel})`
      : activeEngine === 'ollama'
        ? `本機 Ollama (${chosenOllama})`
        : '本機語料檢索整合引擎';

  return {
    ollamaAvailable,
    ollamaModels,
    geminiConfigured,
    activeEngine,
    activeLabel,
  };
}

export function buildSuggestedQuestions(selectedDocIds: string[]): string[] {
  const docs = selectedDocIds
    .map((id) => getReaderDocument(id))
    .filter((d): d is ReaderDocumentRecord => Boolean(d));

  const cats = new Set(docs.map((d) => d.category));
  const suggestions: string[] = [];

  if (cats.has('sanskrit')) {
    suggestions.push('比較已選梵語教材對「連音（Sandhi）」與「格變系統」的教學順序與重點差異');
    suggestions.push('整理已選教材中梵語動詞現在時十類（gaṇa）或分詞的核心構詞規則，附出處頁碼');
  }
  if (cats.has('tibetan_classical')) {
    suggestions.push('綜合 Bialek 與 Hahn 的論述，對比古典藏語作格（ergative）助詞與動詞四時詞幹的用法');
    suggestions.push('整理已選古典藏語教材中最關鍵的格助詞（la-don、byed-sgra、\'brel-sgra）例句');
  }
  if (cats.has('tibetan_spoken')) {
    suggestions.push('比較 Tournadre、Samuels 與 Gawne & Hill 對拉薩藏語據素系統（egophoric / evidential）的分類與例句');
    suggestions.push('整理拉薩口語教材中的高調／低調拼讀規則與日常高頻會話句型');
  }
  if (suggestions.length < 4) {
    suggestions.push('為目前已勾選的教材製作一份跨書目核心概念總覽，並標註關鍵段落出處');
    suggestions.push('從已選教材中提煉最適合初學者的三階段精讀路徑與必背術語清單');
  }
  return suggestions.slice(0, 4);
}

/**
 * Retrieves the most relevant grounded bilingual passages across selected textbooks.
 */
export function retrieveGroundedContext(params: {
  selectedDocIds: string[];
  query: string;
  maxChunks?: number;
  maxChars?: number;
}): {
  sourceRefs: NotebookSourceRef[];
  chunks: NotebookRetrievedChunk[];
  citationMap: Record<string, NotebookCitationMapEntry>;
  contextText: string;
} {
  const maxChunks = params.maxChunks ?? 16;
  const maxChars = params.maxChars ?? 16_000;

  const docs: ReaderDocumentRecord[] = [];
  for (const id of params.selectedDocIds) {
    const d = getReaderDocument(id);
    if (d && d.paragraphs.length > 0) docs.push(d);
  }

  const sourceRefs: NotebookSourceRef[] = docs.map((d, idx) => ({
    sourceIndex: idx + 1,
    docId: d.id,
    docTitle: d.title,
    authors: d.authors,
  }));

  if (docs.length === 0) {
    return { sourceRefs: [], chunks: [], citationMap: {}, contextText: '' };
  }

  const rawTerms = tokenizeSearchQuery(params.query);
  // Also extract 2-char CJK bigrams for Chinese queries so conceptual questions match richly
  const expandedTerms = new Set<string>(rawTerms);
  const cjkRuns = params.query.match(/[\u4e00-\u9fff]{2,}/g) || [];
  for (const run of cjkRuns) {
    const normRun = normalizeForSearch(run);
    if (normRun.length >= 2) expandedTerms.add(normRun);
    for (let i = 0; i <= normRun.length - 2; i++) {
      const bg = normRun.slice(i, i + 2);
      if (!/^(什麼|哪些|如何|怎麼|可以|這個|那個|比較|整理|以及|關於|對於|我們|他們|之間|進行|提供)$/.test(bg)) {
        expandedTerms.add(bg);
      }
    }
  }
  const terms = Array.from(expandedTerms).filter((t) => t.length >= 2).slice(0, 32);

  const scoredAll: NotebookRetrievedChunk[] = [];
  const perDocTopCap = Math.max(2, Math.ceil(maxChunks / Math.min(docs.length, 6)) + 1);

  docs.forEach((doc, idx) => {
    const sNum = idx + 1;
    const docNormMeta = normalizeForSearch(`${doc.title} ${doc.authors || ''} ${(doc.tags || []).join(' ')}`);
    let metaBonus = 0;
    for (const t of rawTerms) {
      if (t.length >= 2 && docNormMeta.includes(t)) metaBonus += 4;
    }

    const docCandidates: NotebookRetrievedChunk[] = [];

    for (const p of doc.paragraphs) {
      if (p.id.endsWith('-intro') && doc.paragraphs.length > 3) continue;
      const combined = `${p.source || ''}\n${p.translation || ''}\n${p.userNote || ''}`;
      if (combined.trim().length < 20) continue;

      const norm = normalizeForSearch(combined);
      let score = metaBonus;
      let matchedDistinct = 0;

      for (const t of terms) {
        if (norm.includes(t)) {
          matchedDistinct += 1;
          score += rawTerms.includes(t) ? 7 : 3;
        }
      }

      if (p.userNote?.trim()) score += 5;
      if (p.bookmarked) score += 4;
      if (p.kind === 'heading' && matchedDistinct > 0) score += 3;

      // For overview / studio requests with few keyword hits, sample representative early & outline paragraphs
      if (terms.length === 0 || matchedDistinct === 0) {
        if (p.index <= 4 || p.kind === 'heading') {
          score += 2.5 - Math.min(2, p.index * 0.01);
        } else if (p.index % Math.max(1, Math.floor(doc.paragraphs.length / 8)) === 0) {
          score += 1.5;
        } else {
          continue;
        }
      } else {
        // Bonus for multiple term co-occurrence
        score += matchedDistinct * 2.2;
      }

      docCandidates.push({
        sourceIndex: sNum,
        docId: doc.id,
        docTitle: doc.title,
        paragraphId: p.id,
        paragraphIndex: p.index,
        pageNumber: p.pageNumber,
        pageRange: p.pageRange,
        source: p.source,
        translation: p.translation,
        userNote: p.userNote,
        score,
      });
    }

    docCandidates.sort((a, b) => b.score - a.score || a.paragraphIndex - b.paragraphIndex);
    scoredAll.push(...docCandidates.slice(0, perDocTopCap));
  });

  scoredAll.sort((a, b) => b.score - a.score);

  // Ensure diverse representation across selected docs, up to maxChunks & maxChars
  const picked: NotebookRetrievedChunk[] = [];
  const usedKeys = new Set<string>();
  let totalChars = 0;

  // First pass: guarantee top 1 chunk from each doc that had candidates (up to maxChunks)
  const seenDocs = new Set<string>();
  for (const c of scoredAll) {
    if (picked.length >= maxChunks) break;
    if (seenDocs.has(c.docId)) continue;
    seenDocs.add(c.docId);
    const estLen = Math.min(1100, c.source.length + c.translation.length + 120);
    if (totalChars + estLen > maxChars && picked.length > 0) continue;
    picked.push(c);
    usedKeys.add(`${c.docId}:${c.paragraphId}`);
    totalChars += estLen;
  }

  // Second pass: fill remaining budget by highest score
  for (const c of scoredAll) {
    if (picked.length >= maxChunks) break;
    const k = `${c.docId}:${c.paragraphId}`;
    if (usedKeys.has(k)) continue;
    const estLen = Math.min(1100, c.source.length + c.translation.length + 120);
    if (totalChars + estLen > maxChars && picked.length >= 4) break;
    picked.push(c);
    usedKeys.add(k);
    totalChars += estLen;
  }

  picked.sort((a, b) => a.sourceIndex - b.sourceIndex || a.paragraphIndex - b.paragraphIndex);

  const citationMap: Record<string, NotebookCitationMapEntry> = {};
  const blocks: string[] = [];

  for (const c of picked) {
    const key = `S${c.sourceIndex} §${c.paragraphIndex + 1}`;
    const srcTrim = c.source.slice(0, 620).trim();
    const trTrim = c.translation.slice(0, 520).trim();
    citationMap[key] = {
      key,
      sourceIndex: c.sourceIndex,
      docId: c.docId,
      docTitle: c.docTitle,
      paragraphId: c.paragraphId,
      paragraphIndex: c.paragraphIndex,
      pageNumber: c.pageNumber,
      pageRange: c.pageRange,
      snippet: (trTrim || srcTrim).replace(/\s+/g, ' ').slice(0, 220),
    };
    const pageTag = c.pageRange ? ` · ${c.pageRange}` : '';
    const noteLine = c.userNote?.trim() ? `\n[筆記] ${c.userNote.trim()}` : '';
    blocks.push(
      `[${key}] 《${c.docTitle}》(${pageTag.replace(/^ · /, '') || `§${c.paragraphIndex + 1}`})\n原文：${srcTrim}${
        trTrim ? `\n譯文：${trTrim}` : ''
      }${noteLine}`,
    );
  }

  const catalogHeader = sourceRefs
    .map((r) => `- [S${r.sourceIndex}] ${r.docTitle}${r.authors ? ` — ${r.authors}` : ''}`)
    .join('\n');

  const contextText = `【已勾選來源目錄 (${sourceRefs.length} 份)】\n${catalogHeader}\n\n【精選雙語出處段落 (${picked.length} 段)】\n\n${blocks.join('\n\n---\n\n')}`;

  return { sourceRefs, chunks: picked, citationMap, contextText };
}

async function callOllamaStream(params: {
  ollamaUrl: string;
  model: string;
  systemPrompt: string;
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  onDelta?: (text: string) => void;
  maxTokens?: number;
}): Promise<string> {
  const url = `${params.ollamaUrl.replace(/\/$/, '')}/api/chat`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: params.model,
      stream: Boolean(params.onDelta),
      think: false,
      options: {
        temperature: 0.25,
        num_predict: params.maxTokens ?? 2048,
      },
      messages: [
        { role: 'system', content: params.systemPrompt },
        ...params.messages,
      ],
    }),
  });

  if (!resp.ok) {
    throw new Error(`Ollama HTTP ${resp.status}: ${await resp.text()}`);
  }

  if (!params.onDelta || !resp.body) {
    const json = (await resp.json()) as { message?: { content?: string } };
    return (json.message?.content || '').trim();
  }

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let full = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      try {
        const obj = JSON.parse(trimmed) as { message?: { content?: string } };
        const chunk = obj.message?.content || '';
        if (chunk) {
          full += chunk;
          params.onDelta(chunk);
        }
      } catch {
        // ignore partial json
      }
    }
  }
  return full.trim();
}

async function callGeminiStream(params: {
  apiKey: string;
  model: string;
  systemPrompt: string;
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  onDelta?: (text: string) => void;
}): Promise<string> {
  const contents = params.messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    params.model,
  )}:${params.onDelta ? 'streamGenerateContent?alt=sse&' : 'generateContent?'}key=${encodeURIComponent(
    params.apiKey,
  )}`;

  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: params.systemPrompt }] },
      contents,
      generationConfig: { temperature: 0.25 },
    }),
  });

  if (!resp.ok) {
    throw new Error(`Gemini API HTTP ${resp.status}: ${(await resp.text()).slice(0, 240)}`);
  }

  if (!params.onDelta || !resp.body) {
    const json = (await resp.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    return (
      json.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || ''
    ).trim();
  }

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  let full = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const obj = JSON.parse(payload) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text =
          obj.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        if (text) {
          full += text;
          params.onDelta(text);
        }
      } catch {
        // ignore
      }
    }
  }
  return full.trim();
}

function buildRetrievalFallbackAnswer(
  question: string,
  chunks: NotebookRetrievedChunk[],
  sourceRefs: NotebookSourceRef[],
): string {
  if (chunks.length === 0) {
    return `在目前已勾選的 ${sourceRefs.length} 份教材來源中，暫未檢索到與「${question}」直接相符的段落。請嘗試勾選更多教材，或改用梵文 IAST／藏文轉寫／中英文關鍵詞重新提問。`;
  }
  const lines: string[] = [
    `### 基於已選 ${sourceRefs.length} 份教材的檢索彙整`,
    '',
    `針對「**${question}**」，從目前知識庫檢索到 **${chunks.length}** 處高度相關雙語段落（點擊下方引文徽章可直接跳轉至原書段落與 PDF 頁碼）：`,
    '',
  ];
  for (const c of chunks.slice(0, 8)) {
    const key = `S${c.sourceIndex} §${c.paragraphIndex + 1}`;
    const pageInfo = c.pageRange ? `（${c.pageRange}）` : '';
    const preview = (c.translation || c.source).replace(/\s+/g, ' ').slice(0, 260);
    lines.push(`- **《${c.docTitle}》${pageInfo}** [${key}]：${preview}…`);
  }
  lines.push(
    '',
    '> 提示：若啟動本機 Ollama（`gemma4`）或在知識庫設定中填入 Gemini API Key，將自動啟用 NotebookLM 深度綜合推論與語音播客腳本生成。',
  );
  return lines.join('\n');
}

export async function runNotebookChatStream(params: {
  question: string;
  selectedDocIds: string[];
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
  onDelta: (chunk: string) => void;
}): Promise<{
  answer: string;
  engineUsed: string;
  sourceRefs: NotebookSourceRef[];
  citationMap: Record<string, NotebookCitationMapEntry>;
}> {
  const workspace = loadNotebookWorkspace();
  const engine = await detectNotebookEngines(workspace.settings);

  const retrieval = retrieveGroundedContext({
    selectedDocIds: params.selectedDocIds,
    query: params.question,
    maxChunks: engine.activeEngine === 'gemini' ? 24 : 12,
    maxChars: engine.activeEngine === 'gemini' ? 42_000 : 12_500,
  });

  const systemPrompt = `你是 Prakriyā「雲端教材知識庫」（Google NotebookLM 風格）的專屬學術語文學助手，精通梵語、古典藏語、古藏語、拉薩口語、西夏語與歷史語言學。

## 嚴格回答規範
1. **嚴格依據已勾選來源作答**：你的回答必須紮根於下方提供的雙語教材出處段落。每當引用某項規則、例句或學者觀點時，務必在句末使用精確的方括號引文格式，例如 \`[S1 §12]\` 或 \`[S2 §45]\`（引文編號必須完全對應下方提供的 \`[S# §#]\` 標籤，以便前端生成可點擊跳轉徽章）。
2. **全程使用繁體中文**，精準保留梵文天城體／IAST（ā ī ū ṛ ṃ ḥ ś ṣ ṇ ṭ ḍ ñ ṅ）、藏文 Unicode／Wylie 轉寫與專業語法術語。
3. **跨教材整合比較**：主動指出不同學者或教材（如 Goldman vs Maurer、Bialek vs Hahn、Tournadre vs Samuels）的異同與教學脈絡。
4. **誠實標界**：若所問細節未出現在已勾選段落中，請先明確指出「目前勾選的教材段落未直接涵蓋此細節」，再作補充，切勿捏造引文編號。`;

  const recentHistory = (params.history || []).slice(-4);
  const userTurn = `${retrieval.contextText}\n\n【使用者提問】\n${params.question}`;
  const messages: Array<{ role: 'user' | 'assistant'; content: string }> = [
    ...recentHistory,
    { role: 'user', content: userTurn },
  ];

  let answer = '';
  let engineUsed = engine.activeLabel;

  try {
    if (engine.activeEngine === 'gemini') {
      const apiKey = (
        workspace.settings.geminiApiKey ||
        process.env.GEMINI_API_KEY ||
        ''
      ).trim();
      answer = await callGeminiStream({
        apiKey,
        model: workspace.settings.geminiModel,
        systemPrompt,
        messages,
        onDelta: params.onDelta,
      });
    } else if (engine.activeEngine === 'ollama') {
      const model = engine.ollamaModels.includes(workspace.settings.ollamaModel)
        ? workspace.settings.ollamaModel
        : engine.ollamaModels[0] || workspace.settings.ollamaModel;
      answer = await callOllamaStream({
        ollamaUrl: workspace.settings.ollamaUrl,
        model,
        systemPrompt,
        messages,
        onDelta: params.onDelta,
      });
    } else {
      answer = buildRetrievalFallbackAnswer(params.question, retrieval.chunks, retrieval.sourceRefs);
      params.onDelta(answer);
    }
  } catch (err) {
    const fallback = buildRetrievalFallbackAnswer(
      params.question,
      retrieval.chunks,
      retrieval.sourceRefs,
    );
    answer = `${fallback}\n\n（註：模型推論暫時不可用：${err instanceof Error ? err.message : String(err)}）`;
    params.onDelta(answer);
    engineUsed = '本機語料檢索整合引擎（降級）';
  }

  return {
    answer,
    engineUsed,
    sourceRefs: retrieval.sourceRefs,
    citationMap: retrieval.citationMap,
  };
}

async function runSingleLlmPrompt(
  workspace: NotebookWorkspaceState,
  systemPrompt: string,
  userPrompt: string,
  maxTokens = 2400,
): Promise<{ text: string; engineUsed: string }> {
  const engine = await detectNotebookEngines(workspace.settings);
  if (engine.activeEngine === 'gemini') {
    const apiKey = (
      workspace.settings.geminiApiKey ||
      process.env.GEMINI_API_KEY ||
      ''
    ).trim();
    const text = await callGeminiStream({
      apiKey,
      model: workspace.settings.geminiModel,
      systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    });
    return { text, engineUsed: engine.activeLabel };
  }
  if (engine.activeEngine === 'ollama') {
    const model = engine.ollamaModels.includes(workspace.settings.ollamaModel)
      ? workspace.settings.ollamaModel
      : engine.ollamaModels[0] || workspace.settings.ollamaModel;
    const text = await callOllamaStream({
      ollamaUrl: workspace.settings.ollamaUrl,
      model,
      systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
      maxTokens,
    });
    return { text, engineUsed: engine.activeLabel };
  }
  return { text: '', engineUsed: '本機語料檢索整合引擎' };
}

function extractJsonFromLlm<T>(raw: string): T | null {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = (fenced ? fenced[1] : raw).trim();
  const objMatch = candidate.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
  if (!objMatch) return null;
  try {
    return JSON.parse(objMatch[1]) as T;
  } catch {
    return null;
  }
}

function buildFallbackMindMap(
  sourceRefs: NotebookSourceRef[],
  chunks: NotebookRetrievedChunk[],
): NotebookMindMapNode {
  return {
    id: 'root',
    label: `雲端教材知識圖譜 (${sourceRefs.length} 份來源)`,
    subtitle: '點擊任一節點可立即向知識庫深入提問',
    children: sourceRefs.slice(0, 8).map((src) => {
      const docChunks = chunks.filter((c) => c.docId === src.docId).slice(0, 3);
      return {
        id: `doc-${src.sourceIndex}`,
        label: src.docTitle.slice(0, 36),
        subtitle: src.authors,
        citation: `S${src.sourceIndex} §1`,
        children: docChunks.map((c, idx) => ({
          id: `c-${src.sourceIndex}-${idx}`,
          label: (c.translation || c.source).split('\n')[0].replace(/^#+\s*/, '').slice(0, 34),
          subtitle: c.pageRange,
          citation: `S${c.sourceIndex} §${c.paragraphIndex + 1}`,
        })),
      };
    }),
  };
}

function buildFallbackQuiz(chunks: NotebookRetrievedChunk[]): NotebookQuizItem[] {
  return chunks.slice(0, 5).map((c, idx) => {
    const key = `S${c.sourceIndex} §${c.paragraphIndex + 1}`;
    const snippet = (c.translation || c.source).replace(/\s+/g, ' ').slice(0, 140);
    return {
      id: `q-${idx + 1}`,
      question: `以下哪一部教材在 ${c.pageRange || `§${c.paragraphIndex + 1}`} 討論了：「${snippet.slice(0, 68)}…」？`,
      options: [
        c.docTitle,
        'Pāṇini Aṣṭādhyāyī (古印度語法經)',
        'Mahāvyutpatti (翻譯名義大集)',
        '以上皆非',
      ],
      correctIndex: 0,
      explanation: `此段落出自《${c.docTitle}》[${key}]。`,
      citation: key,
      flashcardFront: `《${c.docTitle}》${c.pageRange || ''} 核心要點 [${key}]`,
      flashcardBack: snippet,
    };
  });
}

function buildFallbackAudioTurns(
  sourceRefs: NotebookSourceRef[],
  chunks: NotebookRetrievedChunk[],
): NotebookAudioTurn[] {
  const titles = sourceRefs.slice(0, 3).map((s) => `《${s.docTitle}》`).join('、');
  const turns: NotebookAudioTurn[] = [
    {
      speaker: 'A',
      speakerName: '主持人 美佳',
      text: `歡迎收聽 Prakriyā 雲端教材知識庫語音總覽！今天我們一起導讀您所勾選的 ${sourceRefs.length} 份核心教材，包括 ${titles}。`,
    },
    {
      speaker: 'B',
      speakerName: '語文學導師 艾迪',
      text: `沒錯！這批教材涵蓋了原典語法、語音系統與對照讀本。我們先從最關鍵的段落脈絡切入。`,
    },
  ];
  chunks.slice(0, 4).forEach((c, i) => {
    const key = `S${c.sourceIndex} §${c.paragraphIndex + 1}`;
    const summary = (c.translation || c.source).replace(/[#*`]/g, '').replace(/\s+/g, ' ').slice(0, 130);
    turns.push({
      speaker: i % 2 === 0 ? 'A' : 'B',
      speakerName: i % 2 === 0 ? '主持人 美佳' : '語文學導師 艾迪',
      text: `在《${c.docTitle}》${c.pageRange || ''} 中可以看到：${summary}。這對理解整體語法結構非常有幫助。`,
      citation: key,
    });
  });
  turns.push({
    speaker: 'A',
    speakerName: '主持人 美佳',
    text: '以上就是本次的知識庫語音導讀，歡迎隨時在左側對話區點擊引文徽章深入精讀原文與雙語對照！',
  });
  return turns;
}

export async function generateStudioArtifact(params: {
  kind: Exclude<NotebookStudioKind, 'custom_note'>;
  selectedDocIds: string[];
  focusTopic?: string;
}): Promise<NotebookStudioNote> {
  const workspace = loadNotebookWorkspace();
  const focus = (params.focusTopic || '').trim();
  const queryHint =
    focus ||
    (params.kind === 'glossary'
      ? 'grammar phonology verb case sandhi evidential 語法 音韻 動詞 格助詞 連音 據素'
      : params.kind === 'faq'
        ? 'introduction rules grammar structure 介紹 規則 語法 結構'
        : 'overview introduction chapter lesson 概論 導論 語法 核心');

  const retrieval = retrieveGroundedContext({
    selectedDocIds: params.selectedDocIds,
    query: queryHint,
    maxChunks: 14,
    maxChars: 13_500,
  });

  const titlesShort = retrieval.sourceRefs
    .slice(0, 2)
    .map((s) => s.docTitle.split(/[:：(（]/)[0].trim())
    .join(' × ');
  const suffix =
    retrieval.sourceRefs.length > 2 ? ` 等 ${retrieval.sourceRefs.length} 本` : '';

  const kindMeta: Record<
    Exclude<NotebookStudioKind, 'custom_note'>,
    { title: string; instruction: string }
  > = {
    study_guide: {
      title: `學習指南 · ${focus || titlesShort}${suffix}`,
      instruction: `請根據提供的雙語教材來源，撰寫一份結構嚴謹的繁體中文【學習指南 Study Guide】（Markdown 格式），必須包含：
1. **核心知識地圖**（條列 4–6 個關鍵主題並附 \`[S# §#]\` 出處）
2. **重要語法與音韻規則整理**
3. **5 題簡答研讀思考題（附參考解答與出處）**
4. **必備術語小辭典**（保留梵文 IAST / 藏文轉寫）`,
    },
    briefing: {
      title: `精要簡報 · ${focus || titlesShort}${suffix}`,
      instruction: `請根據提供的教材來源，撰寫一份繁體中文【精要簡報 Briefing Document】（Markdown 格式），包含：
1. **核心摘要（Executive Summary）**
2. **各教材定位與核心論點比較**（附 \`[S# §#]\` 出處）
3. **關鍵實例與重點引文**
4. **建議精讀順序與延伸研究方向**`,
    },
    faq: {
      title: `常見問題 FAQ · ${focus || titlesShort}${suffix}`,
      instruction: `請根據提供的教材來源，生成 6–8 題高品質的繁體中文【常見問題 FAQ】（Markdown 格式），每題使用 \`### Q1. ...\` 標題，回答深入清楚且標註 \`[S# §#]\` 出處。`,
    },
    glossary: {
      title: `術語與語法對照表 · ${focus || titlesShort}${suffix}`,
      instruction: `請根據提供的教材來源，整理一份繁體中文【術語與語法對照矩陣表】（Markdown 表格），欄位為：\`| 術語／語法項目 | 原文（梵／藏／英） | 核心定義與用法 | 教材出處 |\`，至少列出 12–18 條，並在表格後補充 3 點跨教材術語對勘說明。`,
    },
    mindmap: {
      title: `互動心智圖 · ${focus || titlesShort}${suffix}`,
      instruction: `請根據提供的教材來源，輸出一個繁體中文心智圖的**純 JSON 物件**（不要加其他說明文字），結構如下：
{
  "id": "root",
  "label": "核心主題名稱",
  "subtitle": "一句話總覽",
  "children": [
    {
      "id": "b1",
      "label": "主分支 1",
      "citation": "S1 §5",
      "children": [
        { "id": "b1-1", "label": "子概念 1", "subtitle": "精要說明", "citation": "S1 §5" }
      ]
    }
  ]
}
請建立 4–5 個主分支，每個主分支下 2–4 個子節點，節點標籤精練（≤ 18 字），盡量標註真實的 \`S# §#\` 出處。`,
    },
    quiz: {
      title: `互動測驗與閃卡 · ${focus || titlesShort}${suffix}`,
      instruction: `請根據提供的教材來源，輸出 6 題繁體中文互動測驗與記憶閃卡的**純 JSON 陣列**（不要加其他說明文字），格式如下：
[
  {
    "id": "q1",
    "question": "清晰的語法或文獻問題",
    "options": ["選項 A", "選項 B", "選項 C", "選項 D"],
    "correctIndex": 0,
    "explanation": "解析說明並附出處 [S1 §5]",
    "citation": "S1 §5",
    "flashcardFront": "閃卡正面問題／術語",
    "flashcardBack": "閃卡背面精準解釋"
  }
]`,
    },
    audio_overview: {
      title: `語音總覽播客 · ${focus || titlesShort}${suffix}`,
      instruction: `請像 Google NotebookLM 的 Audio Overview 一樣，根據提供的教材來源，創作一段生動自然、深入淺出的**雙主持人繁體中文學術播客對話腳本**（8–10 個輪次，兩位主持人分別為 A「主持人 美佳」與 B「語文學導師 艾迪」），討論教材的核心洞見、跨書比較與學習訣竅。請只輸出**純 JSON 陣列**：
[
  { "speaker": "A", "speakerName": "主持人 美佳", "text": "口語自然、適合語音朗讀的繁體中文對白（50-110字）", "citation": "S1 §5" },
  { "speaker": "B", "speakerName": "語文學導師 艾迪", "text": "...", "citation": "S2 §12" }
]`,
    },
  };

  const meta = kindMeta[params.kind];
  const systemPrompt =
    '你是 Prakriyā「雲端教材知識庫」Studio 內容生成引擎，專門將多部梵語／藏語原典教材轉化為 NotebookLM 級別的結構化學習成品。請嚴格遵循格式要求並全程使用繁體中文。';
  const userPrompt = `${retrieval.contextText}\n\n${
    focus ? `【聚焦主題】${focus}\n\n` : ''
  }【任務要求】\n${meta.instruction}`;

  let llmText = '';
  let engineUsed = '本機語料檢索整合引擎';
  try {
    const res = await runSingleLlmPrompt(workspace, systemPrompt, userPrompt, 2600);
    llmText = res.text;
    engineUsed = res.engineUsed;
  } catch {
    llmText = '';
  }

  let content = llmText;
  let mindMap: NotebookMindMapNode | undefined;
  let quizItems: NotebookQuizItem[] | undefined;
  let audioTurns: NotebookAudioTurn[] | undefined;

  if (params.kind === 'mindmap') {
    const parsed = llmText ? extractJsonFromLlm<NotebookMindMapNode>(llmText) : null;
    mindMap =
      parsed && parsed.label && Array.isArray(parsed.children) && parsed.children.length > 0
        ? parsed
        : buildFallbackMindMap(retrieval.sourceRefs, retrieval.chunks);
    content = `已生成包含 ${mindMap.children?.length || 0} 大主分支的互動知識心智圖。`;
  } else if (params.kind === 'quiz') {
    const parsed = llmText ? extractJsonFromLlm<NotebookQuizItem[]>(llmText) : null;
    quizItems =
      Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.question
        ? parsed.map((q, i) => ({
            id: q.id || `q-${i + 1}`,
            question: String(q.question || ''),
            options: Array.isArray(q.options) && q.options.length >= 2 ? q.options.map(String) : ['是', '否'],
            correctIndex:
              typeof q.correctIndex === 'number' && q.correctIndex >= 0 ? q.correctIndex : 0,
            explanation: String(q.explanation || ''),
            citation: q.citation ? String(q.citation) : undefined,
            flashcardFront: q.flashcardFront ? String(q.flashcardFront) : String(q.question || ''),
            flashcardBack: q.flashcardBack ? String(q.flashcardBack) : String(q.explanation || ''),
          }))
        : buildFallbackQuiz(retrieval.chunks);
    content = `已生成 ${quizItems.length} 題互動測驗與記憶閃卡。`;
  } else if (params.kind === 'audio_overview') {
    const parsed = llmText ? extractJsonFromLlm<NotebookAudioTurn[]>(llmText) : null;
    audioTurns =
      Array.isArray(parsed) && parsed.length >= 2 && parsed[0]?.text
        ? parsed.map((t, i) => ({
            speaker: t.speaker === 'B' ? 'B' : i % 2 === 1 && t.speaker !== 'A' ? 'B' : 'A',
            speakerName:
              t.speakerName || (t.speaker === 'B' ? '語文學導師 艾迪' : '主持人 美佳'),
            text: String(t.text || '').replace(/\[S\d+[^\]]*\]/g, '').trim(),
            citation: t.citation ? String(t.citation) : undefined,
          }))
        : buildFallbackAudioTurns(retrieval.sourceRefs, retrieval.chunks);
    content = audioTurns.map((t) => `**${t.speakerName}**：${t.text}`).join('\n\n');
  } else if (!content.trim()) {
    content = buildRetrievalFallbackAnswer(
      focus || meta.title,
      retrieval.chunks,
      retrieval.sourceRefs,
    );
  }

  const now = new Date().toISOString();
  const note: NotebookStudioNote = {
    id: `note-${uuidv4().slice(0, 8)}`,
    kind: params.kind,
    title: meta.title,
    content,
    sourceDocIds: params.selectedDocIds,
    sourceRefs: retrieval.sourceRefs,
    citationMap: retrieval.citationMap,
    mindMap,
    quizItems,
    audioTurns,
    engineUsed,
    createdAt: now,
    updatedAt: now,
  };

  workspace.studioNotes = [note, ...workspace.studioNotes].slice(0, 60);
  saveNotebookWorkspace(workspace);
  return note;
}

/**
 * Synthesizes an Audio Overview podcast turn to a cached M4A file via macOS `say` + `afconvert`.
 * Uses two distinct Taiwan Mandarin voices (Meijia for Host A, Eddy for Host B).
 */
export async function synthesizeAudioOverviewTurn(
  speaker: 'A' | 'B',
  text: string,
): Promise<string | null> {
  if (process.platform !== 'darwin') return null;
  const cleaned = text.replace(/[*#`\[\]]/g, '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return null;

  const cacheDir = getAudioCacheDir();
  fs.mkdirSync(cacheDir, { recursive: true });
  const hash = crypto
    .createHash('sha1')
    .update(`v1:${speaker}:${cleaned}`)
    .digest('hex')
    .slice(0, 16);
  const outM4a = path.join(cacheDir, `${speaker}_${hash}.m4a`);
  if (fs.existsSync(outM4a) && fs.statSync(outM4a).size > 512) {
    return outM4a;
  }

  const tmpAiff = path.join(cacheDir, `${speaker}_${hash}.aiff`);
  const voiceCandidates =
    speaker === 'A'
      ? ['Meijia', 'Meijia (中文（台灣）)', 'Tingting']
      : ['Eddy (中文（台灣）)', 'Flo (中文（台灣）)', 'Meijia'];
  const rate = speaker === 'A' ? '188' : '182';

  try {
    let synthesized = false;
    for (const voice of voiceCandidates) {
      try {
        await execFileAsync('say', ['-v', voice, '-r', rate, '-o', tmpAiff, cleaned], {
          timeout: 30_000,
        });
        if (fs.existsSync(tmpAiff) && fs.statSync(tmpAiff).size > 512) {
          synthesized = true;
          break;
        }
      } catch {
        // try next voice
      }
    }
    if (!synthesized) {
      await execFileAsync('say', ['-r', rate, '-o', tmpAiff, cleaned], { timeout: 30_000 });
    }
    await execFileAsync('afconvert', ['-f', 'm4af', '-d', 'aac', tmpAiff, outM4a], {
      timeout: 20_000,
    });
    try {
      fs.unlinkSync(tmpAiff);
    } catch {
      // ignore
    }
    return fs.existsSync(outM4a) && fs.statSync(outM4a).size > 256 ? outM4a : null;
  } catch {
    try {
      if (fs.existsSync(tmpAiff)) fs.unlinkSync(tmpAiff);
    } catch {
      // ignore
    }
    return null;
  }
}

export function getDocumentParagraphPreview(
  docId: string,
  paragraphId: string,
): { docTitle: string; paragraph: ReaderParagraphItem } | null {
  const doc = getReaderDocument(docId);
  if (!doc) return null;
  const p = doc.paragraphs.find((x) => x.id === paragraphId);
  if (!p) return null;
  return { docTitle: doc.title, paragraph: p };
}
