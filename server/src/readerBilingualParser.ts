import { v4 as uuidv4 } from 'uuid';
import type { ParagraphKind, ReaderDocumentRecord, ReaderParagraphItem } from './readerTypes.js';

export function isChineseText(text: string): boolean {
  const clean = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[*_#>\-\[\]()0-9\s.,;:!?'"—–“”‘’]/g, '');

  if (!clean.length) return false;
  const cjkMatches = clean.match(/[\u4E00-\u9FFF\u3400-\u4DBF]/g) || [];
  const kanaMatches = clean.match(/[\u3040-\u309F\u30A0-\u30FF]/g) || [];
  if (kanaMatches.length >= 2 || (kanaMatches.length >= 1 && clean.length <= 24)) {
    return false;
  }
  return cjkMatches.length / clean.length >= 0.35;
}

const PAGE_MARKER_RE = /^<!--PAGE:(.+?)-->$/;

export function normalizePageLabel(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (/^(?:約)?第\s*\d+/.test(trimmed)) return trimmed;
  const rangeM = trimmed.match(/^(?:pp?\.?\s*)?(\d+)\s*[-–—]\s*(\d+)$/i);
  if (rangeM) {
    return rangeM[1] === rangeM[2] ? `第 ${rangeM[1]} 頁` : `第 ${rangeM[1]}–${rangeM[2]} 頁`;
  }
  const singleM = trimmed.match(/^(?:pp?\.?\s*)?(\d+)$/i);
  if (singleM) {
    return `第 ${singleM[1]} 頁`;
  }
  return trimmed;
}

function extractFirstPageNumber(raw?: string): number | undefined {
  if (!raw) return undefined;
  const m = raw.match(/(\d+)/);
  return m ? Number.parseInt(m[1], 10) : undefined;
}

function classifyBlock(block: string): { kind: ParagraphKind; headingLevel?: number } {
  const trimmed = block.trim();
  if (/^```gloss/i.test(trimmed)) return { kind: 'gloss' };
  const hm = trimmed.match(/^(#{1,6})\s+/);
  if (hm) return { kind: 'heading', headingLevel: hm[1].length };
  if (/^>\s*/.test(trimmed)) return { kind: 'blockquote' };
  if (/^\[\^[^\]]+\]:/.test(trimmed)) return { kind: 'footnote' };
  if (/^(?:[-*+]|\d+\.)\s+/.test(trimmed)) return { kind: 'list' };
  return { kind: 'paragraph' };
}

function splitMarkdownBlocks(markdown: string): string[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: string[] = [];
  let current: string[] = [];
  let inFence = false;

  const flush = () => {
    const joined = current.join('\n').trim();
    if (joined) blocks.push(joined);
    current = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      if (!inFence && current.length > 0) flush();
      inFence = !inFence;
      current.push(line);
      if (!inFence) flush();
      continue;
    }
    if (inFence) {
      current.push(line);
      continue;
    }
    if (PAGE_MARKER_RE.test(trimmed)) {
      flush();
      blocks.push(trimmed);
      continue;
    }
    if (!trimmed) {
      flush();
      continue;
    }
    if (/^#{1,6}\s+/.test(trimmed)) {
      flush();
      blocks.push(trimmed);
      continue;
    }
    current.push(line);
  }
  flush();
  return blocks;
}

/**
 * Parses bilingual or monolingual Markdown into Vyutpatti-style ParagraphItems.
 * Automatically pairs adjacent non-Chinese + Chinese blocks (e.g. English/German/Sanskrit + Chinese translation).
 */
export function parseBilingualMarkdown(
  markdown: string,
  options?: { startIndex?: number; defaultPageRange?: string },
): ReaderParagraphItem[] {
  const blocks = splitMarkdownBlocks(markdown);
  const items: ReaderParagraphItem[] = [];
  let idx = options?.startIndex ?? 0;
  let currentPage = normalizePageLabel(options?.defaultPageRange);

  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];
    const pm = block.match(PAGE_MARKER_RE);
    if (pm) {
      currentPage = normalizePageLabel(pm[1]);
      i += 1;
      continue;
    }

    const { kind, headingLevel } = classifyBlock(block);

    if (kind === 'gloss') {
      items.push({
        id: `p-${uuidv4().slice(0, 8)}`,
        index: idx++,
        kind: 'gloss',
        source: block,
        translation: '',
        glossMarkdown: block,
        pageRange: currentPage,
        pageNumber: extractFirstPageNumber(currentPage),
      });
      i += 1;
      continue;
    }

    // Check if current block is foreign text and the next block is its Chinese translation
    const nextBlock = blocks[i + 1];
    if (
      nextBlock &&
      !PAGE_MARKER_RE.test(nextBlock) &&
      !isChineseText(block) &&
      isChineseText(nextBlock)
    ) {
      const nextKind = classifyBlock(nextBlock);
      if (kind === nextKind.kind || (kind === 'paragraph' && nextKind.kind === 'paragraph')) {
        const fnMatch = block.match(/^\[\^([^\]]+)\]:/);
        items.push({
          id: `p-${uuidv4().slice(0, 8)}`,
          index: idx++,
          kind,
          headingLevel,
          source: block,
          translation: nextBlock,
          pageRange: currentPage,
          pageNumber: extractFirstPageNumber(currentPage),
          noteId: fnMatch ? fnMatch[1] : undefined,
          noteType: fnMatch ? (/^e\d+/i.test(fnMatch[1]) ? 'endnote' : 'footnote') : undefined,
        });
        i += 2;
        continue;
      }
    }

    const fnMatch = block.match(/^\[\^([^\]]+)\]:/);
    items.push({
      id: `p-${uuidv4().slice(0, 8)}`,
      index: idx++,
      kind,
      headingLevel,
      source: block,
      translation: isChineseText(block) ? block : '',
      pageRange: currentPage,
      pageNumber: extractFirstPageNumber(currentPage),
      noteId: fnMatch ? fnMatch[1] : undefined,
      noteType: fnMatch ? (/^e\d+/i.test(fnMatch[1]) ? 'endnote' : 'footnote') : undefined,
    });
    i += 1;
  }

  return items;
}

export function exportBilingualMarkdown(doc: ReaderDocumentRecord): string {
  const lines: string[] = [
    `# ${doc.title}`,
    '',
  ];
  if (doc.authors) lines.push(`> **Authors:** ${doc.authors}`);
  if (doc.citation) lines.push(`> **Citation:** ${doc.citation}`);
  if (doc.sourceUrl) lines.push(`> **Source URL:** ${doc.sourceUrl}`);
  lines.push('');

  let lastPage = '';
  for (const p of doc.paragraphs) {
    if (p.pageRange && p.pageRange !== lastPage) {
      lines.push(`<!--PAGE:${p.pageRange}-->`);
      lines.push('');
      lastPage = p.pageRange;
    }
    if (p.source?.trim()) {
      lines.push(p.source.trim());
      lines.push('');
    }
    if (p.translation?.trim() && p.translation.trim() !== p.source?.trim()) {
      lines.push(p.translation.trim());
      lines.push('');
    }
    if (p.glossMarkdown?.trim() && p.kind !== 'gloss') {
      lines.push(p.glossMarkdown.trim());
      lines.push('');
    }
    if (p.userNote?.trim()) {
      lines.push(`> **學習筆記：** ${p.userNote.trim()}`);
      lines.push('');
    }
  }
  return lines.join('\n').trim() + '\n';
}
