import type {
  NotebookChatMessage,
  NotebookCitationMapEntry,
  NotebookEngineMode,
  NotebookSourceRef,
  NotebookStudioKind,
  NotebookStudioNote,
  NotebookWorkspaceResponse,
} from '../types/reader';

async function req<T>(url: string, init?: RequestInit): Promise<T> {
  const resp = await fetch(url, init);
  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err?.error || `HTTP ${resp.status}`);
  }
  return resp.json() as Promise<T>;
}

export function fetchNotebookStateApi(): Promise<NotebookWorkspaceResponse> {
  return req<NotebookWorkspaceResponse>('./api/notebook/state');
}

export function updateNotebookSettingsApi(payload: {
  selectedDocIds?: string[];
  settings?: {
    engineMode?: NotebookEngineMode;
    ollamaUrl?: string;
    ollamaModel?: string;
    geminiModel?: string;
    geminiApiKey?: string;
  };
}): Promise<NotebookWorkspaceResponse> {
  return req<NotebookWorkspaceResponse>('./api/notebook/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function streamNotebookChatApi(
  payload: { question: string; selectedDocIds: string[] },
  handlers: {
    onDelta: (text: string) => void;
    onDone: (res: { userMessage: NotebookChatMessage; assistantMessage: NotebookChatMessage }) => void;
    onError: (message: string) => void;
  },
  signal?: AbortSignal,
): Promise<void> {
  const resp = await fetch('./api/notebook/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!resp.ok || !resp.body) {
    const err = await resp.json().catch(() => ({}));
    handlers.onError(err?.error || `HTTP ${resp.status}`);
    return;
  }

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';

  const processBlock = (block: string) => {
    const lines = block.split('\n');
    let eventName = 'message';
    let dataStr = '';
    for (const line of lines) {
      if (line.startsWith('event:')) eventName = line.slice(6).trim();
      else if (line.startsWith('data:')) dataStr += line.slice(5).trim();
    }
    if (!dataStr) return;
    try {
      const parsed = JSON.parse(dataStr);
      if (eventName === 'delta' && typeof parsed.text === 'string') {
        handlers.onDelta(parsed.text);
      } else if (eventName === 'done') {
        handlers.onDone(parsed);
      } else if (eventName === 'error') {
        handlers.onError(String(parsed.error || '對話生成失敗'));
      }
    } catch {
      // ignore malformed SSE chunk
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const parts = buf.split('\n\n');
    buf = parts.pop() || '';
    for (const part of parts) {
      if (part.trim()) processBlock(part);
    }
  }
  if (buf.trim()) processBlock(buf);
}

export function clearNotebookChatApi(): Promise<{ ok: boolean }> {
  return req<{ ok: boolean }>('./api/notebook/chat', { method: 'DELETE' });
}

export function generateStudioArtifactApi(payload: {
  kind: Exclude<NotebookStudioKind, 'custom_note'>;
  selectedDocIds: string[];
  focusTopic?: string;
}): Promise<NotebookStudioNote> {
  return req<NotebookStudioNote>('./api/notebook/studio', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function createNotebookNoteApi(payload: {
  title: string;
  content: string;
  sourceDocIds?: string[];
  sourceRefs?: NotebookSourceRef[];
  citationMap?: Record<string, NotebookCitationMapEntry>;
}): Promise<NotebookStudioNote> {
  return req<NotebookStudioNote>('./api/notebook/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function updateNotebookNoteApi(
  id: string,
  patch: { title?: string; content?: string },
): Promise<NotebookStudioNote> {
  return req<NotebookStudioNote>(`./api/notebook/notes/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
}

export function deleteNotebookNoteApi(id: string): Promise<{ ok: boolean }> {
  return req<{ ok: boolean }>(`./api/notebook/notes/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function getNotebookAudioTurnUrl(noteId: string, turnIdx: number): string {
  return `./api/notebook/audio/${encodeURIComponent(noteId)}/${turnIdx}`;
}

export interface KnowledgeCrossBookLink {
  docId: string;
  bookShort: string;
  page: number;
  section: string;
  roleZh: string;
}

export interface KnowledgeDiscoveryItem {
  id: string;
  monographDocId: string;
  domain: string;
  domainLabel: string;
  titleZh: string;
  titleEn: string;
  taglineZh: string;
  tags: string[];
  keyFindings: string[];
  crossBookLinks: KnowledgeCrossBookLink[];
  starterPrompt: string;
}

export interface KnowledgeConceptNode {
  id: string;
  labelZh: string;
  domain: string;
  summaryZh: string;
  books: Array<{
    docId: string;
    bookShort: string;
    page: number;
    treatmentZh: string;
  }>;
  relations: Array<{
    targetId: string;
    relation: string;
    labelZh: string;
  }>;
}

export interface KnowledgeGraphPayload {
  generatedAt: string;
  version: string;
  stats: {
    totalDiscoveries: number;
    totalConcepts: number;
    totalRelations: number;
    linkedBooks: number;
  };
  discoveries: KnowledgeDiscoveryItem[];
  concepts: KnowledgeConceptNode[];
}

export function fetchKnowledgeGraphApi(): Promise<KnowledgeGraphPayload> {
  return req<KnowledgeGraphPayload>('./api/notebook/discoveries');
}

export function synthesizeDiscoveryToKbApi(payload: {
  selectedDocIds: string[];
  topic?: string;
}): Promise<{
  document: { id: string; title: string };
  engineUsed: string;
}> {
  return req<{ document: { id: string; title: string }; engineUsed: string }>(
    './api/notebook/discover-synthesis',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
  );
}
