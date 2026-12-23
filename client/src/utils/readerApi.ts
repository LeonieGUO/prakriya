import type {
  ReaderCategory,
  ReaderDocumentRecord,
  ReaderDocumentSummary,
  ReaderFolderRecord,
  ReaderOutlineItem,
  ReaderParagraphItem,
  ReaderReadingProgress,
  ReaderSearchResult,
  ReaderTagRecord,
} from '../types/reader';

export interface ReaderBootstrapResponse {
  folders: ReaderFolderRecord[];
  tags: ReaderTagRecord[];
  documents: ReaderDocumentSummary[];
}

async function req<T>(url: string, init?: RequestInit): Promise<T> {
  const resp = await fetch(url, init);
  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err?.error || `HTTP ${resp.status}`);
  }
  return resp.json() as Promise<T>;
}

export function fetchReaderBootstrap(): Promise<ReaderBootstrapResponse> {
  return req<ReaderBootstrapResponse>('./api/reader/bootstrap');
}

export function fetchReaderDocument(id: string): Promise<ReaderDocumentRecord> {
  return req<ReaderDocumentRecord>(`./api/reader/documents/${encodeURIComponent(id)}`);
}

export function getReaderPdfUrl(id: string, page?: number): string {
  const base = `./api/reader/documents/${encodeURIComponent(id)}/pdf`;
  return page && page > 0 ? `${base}#page=${page}` : base;
}

export function getReaderExportUrl(id: string): string {
  return `./api/reader/documents/${encodeURIComponent(id)}/export`;
}

export function createReaderDocumentApi(payload: {
  title: string;
  authors?: string;
  citation?: string;
  folderId?: string;
  sourceLang?: string;
  category?: ReaderCategory;
  sourceUrl?: string;
  embeddableUrl?: string;
  tags?: string[];
  content?: string;
}): Promise<ReaderDocumentRecord> {
  return req<ReaderDocumentRecord>('./api/reader/documents', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function uploadReaderFileApi(formData: FormData): Promise<ReaderDocumentRecord> {
  return req<ReaderDocumentRecord>('./api/reader/documents/upload', {
    method: 'POST',
    body: formData,
  });
}

export function updateReaderDocumentApi(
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
): Promise<ReaderDocumentRecord> {
  return req<ReaderDocumentRecord>(`./api/reader/documents/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
}

export function deleteReaderDocumentApi(id: string): Promise<{ ok: boolean }> {
  return req<{ ok: boolean }>(`./api/reader/documents/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function updateReaderParagraphApi(
  docId: string,
  paraId: string,
  patch: Partial<
    Pick<
      ReaderParagraphItem,
      'source' | 'translation' | 'bookmarked' | 'userNote' | 'tags' | 'glossMarkdown' | 'pageRange'
    >
  >,
): Promise<ReaderDocumentRecord> {
  return req<ReaderDocumentRecord>(
    `./api/reader/documents/${encodeURIComponent(docId)}/paragraphs/${encodeURIComponent(paraId)}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    },
  );
}

export function deleteReaderParagraphApi(
  docId: string,
  paraId: string,
): Promise<ReaderDocumentRecord> {
  return req<ReaderDocumentRecord>(
    `./api/reader/documents/${encodeURIComponent(docId)}/paragraphs/${encodeURIComponent(paraId)}`,
    {
      method: 'DELETE',
    },
  );
}

export function searchReaderLibraryApi(
  query: string,
  scope: 'all' | 'metadata' | 'fulltext' = 'all',
  folderId = 'all',
): Promise<ReaderSearchResult> {
  const params = new URLSearchParams({ q: query, scope });
  if (folderId && folderId !== 'all') params.set('folderId', folderId);
  return req<ReaderSearchResult>(`./api/reader/search?${params.toString()}`);
}

export function createReaderFolderApi(name: string): Promise<ReaderFolderRecord> {
  return req<ReaderFolderRecord>('./api/reader/folders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
}

export function renameReaderFolderApi(id: string, name: string): Promise<ReaderFolderRecord> {
  return req<ReaderFolderRecord>(`./api/reader/folders/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
}

export function deleteReaderFolderApi(id: string): Promise<{ ok: boolean }> {
  return req<{ ok: boolean }>(`./api/reader/folders/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function addReaderFolderLinkApi(
  folderId: string,
  title: string,
  url: string,
  note?: string,
): Promise<ReaderFolderRecord> {
  return req<ReaderFolderRecord>(`./api/reader/folders/${encodeURIComponent(folderId)}/links`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, url, note }),
  });
}

export function deleteReaderFolderLinkApi(
  folderId: string,
  linkId: string,
): Promise<ReaderFolderRecord> {
  return req<ReaderFolderRecord>(
    `./api/reader/folders/${encodeURIComponent(folderId)}/links/${encodeURIComponent(linkId)}`,
    { method: 'DELETE' },
  );
}
