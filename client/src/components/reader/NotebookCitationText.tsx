import type { ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { NotebookCitationMapEntry, NotebookSourceRef } from '../../types/reader';

interface NotebookCitationTextProps {
  content: string;
  citationMap?: Record<string, NotebookCitationMapEntry>;
  sourceRefs?: NotebookSourceRef[];
  onJumpCitation: (entry: NotebookCitationMapEntry) => void;
  onJumpDoc?: (docId: string) => void;
}

const CITATION_TOKEN_RE = /\[(S\d+\s*§\s*\d+(?:\s*[;；,，]\s*S\d+\s*§\s*\d+)*|S\d+)\]/g;

function normalizeKey(raw: string): string {
  return raw.replace(/\s+/g, ' ').replace(/§\s+/, '§').trim();
}

export function NotebookCitationText({
  content,
  citationMap,
  sourceRefs,
  onJumpCitation,
  onJumpDoc,
}: NotebookCitationTextProps) {
  const resolveEntry = (token: string): NotebookCitationMapEntry | null => {
    if (!citationMap) return null;
    const norm = normalizeKey(token);
    if (citationMap[norm]) return citationMap[norm];
    // Try matching same source index if exact paragraph differs slightly
    const m = norm.match(/^S(\d+)/);
    if (m) {
      const sNum = Number(m[1]);
      const fallback = Object.values(citationMap).find((e) => e.sourceIndex === sNum);
      if (fallback) return fallback;
    }
    return null;
  };

  const renderInlineCitations = (text: string): ReactNode => {
    if (!text.includes('[')) return text;
    const parts: ReactNode[] = [];
    let last = 0;
    let match: RegExpExecArray | null;
    CITATION_TOKEN_RE.lastIndex = 0;

    while ((match = CITATION_TOKEN_RE.exec(text)) !== null) {
      if (match.index > last) {
        parts.push(text.slice(last, match.index));
      }
      const inner = match[1];
      const subTokens = inner.split(/[;；,，]/).map((s) => s.trim()).filter(Boolean);

      subTokens.forEach((tok, idx) => {
        const entry = resolveEntry(tok);
        const sMatch = tok.match(/^S(\d+)/);
        const srcRef = sMatch
          ? sourceRefs?.find((r) => r.sourceIndex === Number(sMatch[1]))
          : undefined;

        if (entry) {
          parts.push(
            <button
              key={`${match!.index}-${idx}-${tok}`}
              type="button"
              onClick={() => onJumpCitation(entry)}
              className="inline-flex items-center gap-0.5 mx-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-mono font-semibold align-baseline cursor-pointer transition-transform hover:scale-105"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--border-accent)',
              }}
              title={`${entry.docTitle}${entry.pageRange ? ` · ${entry.pageRange}` : ''}\n點擊跳轉至原書雙語段落`}
            >
              {tok}
            </button>,
          );
        } else if (srcRef && onJumpDoc) {
          parts.push(
            <button
              key={`${match!.index}-${idx}-${tok}`}
              type="button"
              onClick={() => onJumpDoc(srcRef.docId)}
              className="inline-flex items-center gap-0.5 mx-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-mono font-semibold align-baseline cursor-pointer transition-transform hover:scale-105"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--border-accent)',
              }}
              title={`開啟教材：${srcRef.docTitle}`}
            >
              {tok}
            </button>,
          );
        } else {
          parts.push(
            <span
              key={`${match!.index}-${idx}-${tok}`}
              className="inline-flex items-center mx-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-mono"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {tok}
            </span>,
          );
        }
      });

      last = match.index + match[0].length;
    }

    if (last < text.length) {
      parts.push(text.slice(last));
    }
    return parts.length > 0 ? parts : text;
  };

  const mapChildren = (children: ReactNode): ReactNode => {
    if (typeof children === 'string') return renderInlineCitations(children);
    if (Array.isArray(children)) {
      return children.map((child, i) =>
        typeof child === 'string' ? (
          <span key={i}>{renderInlineCitations(child)}</span>
        ) : (
          child
        ),
      );
    }
    return children;
  };

  return (
    <div className="reader-markdown text-[13.5px] leading-relaxed space-y-2.5">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="m-0 leading-[1.75]">{mapChildren(children)}</p>,
          li: ({ children }) => <li className="leading-[1.7]">{mapChildren(children)}</li>,
          h1: ({ children }) => (
            <h1 className="text-[17px] font-semibold mt-3 mb-1.5" style={{ color: 'var(--text-primary)' }}>
              {mapChildren(children)}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-[15.5px] font-semibold mt-3 mb-1.5" style={{ color: 'var(--text-primary)' }}>
              {mapChildren(children)}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-[14px] font-semibold mt-2.5 mb-1" style={{ color: 'var(--accent)' }}>
              {mapChildren(children)}
            </h3>
          ),
          blockquote: ({ children }) => (
            <blockquote
              className="m-0 pl-3 py-1 border-l-2 italic text-[13px]"
              style={{ borderColor: 'var(--accent)', color: 'var(--text-secondary)' }}
            >
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-2 rounded-xl border" style={{ borderColor: 'var(--border-hairline)' }}>
              <table className="w-full text-[12.5px] border-collapse">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th
              className="text-left px-3 py-2 font-semibold border-b"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              {mapChildren(children)}
            </th>
          ),
          td: ({ children }) => (
            <td
              className="px-3 py-2 border-b align-top"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
            >
              {mapChildren(children)}
            </td>
          ),
          code: ({ children }) => (
            <code
              className="px-1.5 py-0.5 rounded text-[12px] font-mono"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}
            >
              {children}
            </code>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
