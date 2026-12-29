export type ParagraphKind =
  | 'heading'
  | 'paragraph'
  | 'blockquote'
  | 'gloss'
  | 'footnote'
  | 'list';

export type ReaderCategory =
  | 'sanskrit'
  | 'tibetan_classical'
  | 'tibetan_spoken'
  | 'online_resource'
  | 'chart'
  | 'custom';

export type ReaderOriginType = 'pdf' | 'online' | 'markdown' | 'image';

export type ReaderLayoutMode = 'vertical' | 'split' | 'source' | 'translation';

export type ReaderViewMode = 'text' | 'pdf' | 'split_pdf' | 'web';

export interface ReaderParagraphItem {
  id: string;
  index: number;
  kind: ParagraphKind;
  headingLevel?: number;
  source: string;
  translation: string;
  bookmarked?: boolean;
  userNote?: string;
  userNoteUpdatedAt?: string;
  tags?: string[];
  glossMarkdown?: string;
  pageRange?: string;
  pageNumber?: number;
  noteId?: string;
  noteType?: 'footnote' | 'endnote';
  webUrl?: string;
}

export interface ReaderFootnoteEntry {
  paragraphId: string;
  paragraphIndex: number;
  noteId: string;
  noteType: 'footnote' | 'endnote';
  source: string;
  translation: string;
  pageRange?: string;
  referencedByParaIds: string[];
  referencedByParaIndices: number[];
}

export interface ReaderOutlineItem {
  id: string;
  paragraphId: string;
  paragraphIndex: number;
  title: string;
  sourceTitle?: string;
  level: 1 | 2 | 3 | 4;
  page?: number;
  webUrl?: string;
  source?: 'heuristic' | 'pdf_toc' | 'manual' | 'curated';
}

export interface ReaderReadingProgress {
  paragraphId: string;
  paragraphIndex: number;
  scrollRatio?: number;
  pdfPage?: number;
  updatedAt: string;
}

export interface ReaderPdfMeta {
  filename: string;
  relPath: string;
  totalPages: number;
  needsOcr?: boolean;
  sizeMb?: number;
}

export interface ReaderBookmarkLink {
  id: string;
  title: string;
  url: string;
  note?: string;
  embeddable?: boolean;
  createdAt: string;
}

export interface ReaderFolderRecord {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  links: ReaderBookmarkLink[];
  createdAt: string;
}

export interface ReaderTagRecord {
  id: string;
  name: string;
  color?: string;
  createdAt: string;
}

export interface ReaderDocumentRecord {
  id: string;
  title: string;
  authors?: string;
  citation?: string;
  sourceLang: string;
  category: ReaderCategory;
  originType: ReaderOriginType;
  folderId?: string;
  sortOrder?: number;
  tags: string[];
  sourceUrl?: string;
  embeddableUrl?: string;
  imageUrl?: string;
  hasPdf?: boolean;
  pdfMeta?: ReaderPdfMeta;
  paragraphs: ReaderParagraphItem[];
  outline?: ReaderOutlineItem[];
  outlineManuallyEdited?: boolean;
  readingProgress?: ReaderReadingProgress;
  createdAt: string;
  updatedAt: string;
}

export interface ReaderDocumentSummary {
  id: string;
  title: string;
  authors?: string;
  citation?: string;
  sourceLang: string;
  category: ReaderCategory;
  originType: ReaderOriginType;
  folderId?: string;
  sortOrder?: number;
  tags: string[];
  sourceUrl?: string;
  embeddableUrl?: string;
  imageUrl?: string;
  hasPdf: boolean;
  pdfMeta?: ReaderPdfMeta;
  paragraphCount: number;
  translatedCount?: number;
  userNoteCount: number;
  bookmarkCount: number;
  readingProgress?: ReaderReadingProgress;
  createdAt: string;
  updatedAt: string;
}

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

export interface NotebookCitationMapEntry {
  key: string;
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

export interface NotebookEngineStatus {
  ollamaAvailable: boolean;
  ollamaModels: string[];
  geminiConfigured: boolean;
  activeEngine: 'gemini' | 'ollama' | 'retrieval';
  activeLabel: string;
}

export interface NotebookWorkspaceResponse {
  selectedDocIds: string[];
  settings: {
    engineMode: NotebookEngineMode;
    ollamaUrl: string;
    ollamaModel: string;
    geminiModel: string;
    hasGeminiKey: boolean;
  };
  chatMessages: NotebookChatMessage[];
  studioNotes: NotebookStudioNote[];
  engineStatus: NotebookEngineStatus;
  suggestedQuestions: string[];
  updatedAt: string;
}

export interface ReaderDocMetaHit {
  docId: string;
  title: string;
  authors?: string;
  citation?: string;
  folderId?: string;
  tags: string[];
  matchedFields: Array<'authors' | 'title' | 'citation' | 'tags' | 'outline'>;
  matchedHeadings: Array<{
    title: string;
    paragraphId: string;
    paragraphIndex: number;
  }>;
  score: number;
}

export interface ReaderPassageHit {
  paragraphId: string;
  paragraphIndex: number;
  pageRange?: string;
  matchIn: 'source' | 'translation' | 'gloss' | 'user_note';
  snippet: string;
  score: number;
}

export interface ReaderDocPassageGroup {
  docId: string;
  title: string;
  authors?: string;
  folderId?: string;
  totalMatches: number;
  matches: ReaderPassageHit[];
  bestScore: number;
}

export interface ReaderSearchResult {
  query: string;
  normalizedTerms: string[];
  metadataHits: ReaderDocMetaHit[];
  passageGroups: ReaderDocPassageGroup[];
  totalMetadataHits: number;
  totalPassageMatches: number;
  scannedDocs: number;
}
