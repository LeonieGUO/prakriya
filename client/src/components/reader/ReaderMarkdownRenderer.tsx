import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { GlossBlock } from '../GlossBlock';
import { isSafeBareFootnoteMatch } from '../../utils/readerHelpers';

interface ReaderMarkdownRendererProps {
  content: string;
  className?: string;
  knownNoteIds?: Set<string>;
  activeNoteId?: string | null;
  onFootnoteClick?: (noteId: string) => void;
  onOpenWebUrl?: (url: string) => void;
}

const CIRCLED_NUM_MAP: Record<string, string> = {
  '①': '1', '②': '2', '③': '3', '④': '4', '⑤': '5',
  '⑥': '6', '⑦': '7', '⑧': '8', '⑨': '9', '⑩': '10',
  '⑪': '11', '⑫': '12', '⑬': '13', '⑭': '14', '⑮': '15',
  '⑯': '16', '⑰': '17', '⑱': '18', '⑲': '19', '⑳': '20',
};

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
};

function preprocessFootnoteRefs(markdown: string, knownNoteIds?: Set<string>): string {
  if (!markdown) return markdown;
  const segments = markdown.split(/(```[\s\S]*?```|`[^`\n]+`)/g);
  return segments
    .map((seg, idx) => {
      if (idx % 2 === 1) return seg;
      let out = seg.replace(/\[\^([A-Za-z0-9_*†‡-]+)\](?!:)/g, (_m, id: string) => {
        return `[${id}](#prakriya-fn-${encodeURIComponent(id)})`;
      });

      out = out.replace(/(?<!\[)\^([A-Za-z]?\d{1,3})\b/g, (m, id: string) => {
        if (!knownNoteIds || knownNoteIds.size === 0 || knownNoteIds.has(id)) {
          return `[${id}](#prakriya-fn-${encodeURIComponent(id)})`;
        }
        return m;
      });

      if (knownNoteIds && knownNoteIds.size > 0) {
        out = out.replace(/(?<!\[)\[(\d{1,3})\](?![(:])/g, (m, num: string) => {
          if (knownNoteIds.has(num)) {
            return `[${num}](#prakriya-fn-${encodeURIComponent(num)})`;
          }
          return m;
        });

        out = out.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]{1,3}/g, (m) => {
          const ascii = Array.from(m)
            .map((ch) => SUPERSCRIPT_DIGITS[ch] ?? '')
            .join('');
          if (ascii && knownNoteIds.has(ascii)) {
            return `[${ascii}](#prakriya-fn-${encodeURIComponent(ascii)})`;
          }
          return m;
        });

        out = out.replace(/[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳]/g, (ch) => {
          const ascii = CIRCLED_NUM_MAP[ch];
          if (ascii && knownNoteIds.has(ascii)) {
            return `[${ascii}](#prakriya-fn-${encodeURIComponent(ascii)})`;
          }
          return ch;
        });

        const linkParts = out.split(/(\[[^\]]*\]\([^)]*\))/g);
        out = linkParts
          .map((part, pIdx) => {
            if (pIdx % 2 === 1) return part;
            return part.replace(
              /(?<=[.,;:?!\u201d\u2019\)\]。，；：？！？」』）\*])(\d{1,3})(?=(?:\s|$|[.,;:?!，。；：、\u201d\u2019」』）\)\]]))/g,
              (m, num: string, offset: number, full: string) => {
                if (isSafeBareFootnoteMatch(full, offset, offset + num.length, num, knownIdsOrEmpty(knownNoteIds))) {
                  return `[${num}](#prakriya-fn-${encodeURIComponent(num)})`;
                }
                return m;
              },
            );
          })
          .join('');
      }
      return out;
    })
    .join('');
}

function knownIdsOrEmpty(set?: Set<string>): Set<string> {
  return set ?? new Set<string>();
}

export function ReaderMarkdownRenderer({
  content,
  className = '',
  knownNoteIds,
  activeNoteId,
  onFootnoteClick,
  onOpenWebUrl,
}: ReaderMarkdownRendererProps) {
  const processedContent = useMemo(() => {
    return onFootnoteClick ? preprocessFootnoteRefs(content, knownNoteIds) : content;
  }, [content, knownNoteIds, onFootnoteClick]);

  return (
    <div className={`prose-scholar ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className: codeClass, children, ...props }) {
            const match = /language-(\w+)/.exec(codeClass || '');
            const lang = match?.[1]?.toLowerCase();
            const text = String(children).replace(/\n$/, '');
            if (lang === 'gloss') {
              return <GlossBlock raw={text} />;
            }
            if (match) {
              return (
                <pre>
                  <code className={codeClass} {...props}>
                    {children}
                  </code>
                </pre>
              );
            }
            return (
              <code className={codeClass} {...props}>
                {children}
              </code>
            );
          },
          pre({ children }) {
            return <>{children}</>;
          },
          table({ children }) {
            return (
              <div className="scholar-table-wrap">
                <table>{children}</table>
              </div>
            );
          },
          a({ href, children, ...props }) {
            if (href?.startsWith('#prakriya-fn-')) {
              const noteId = decodeURIComponent(href.slice('#prakriya-fn-'.length));
              const isSelected = activeNoteId === noteId;
              return (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFootnoteClick?.(noteId);
                  }}
                  className="inline-flex items-center justify-center align-super text-[0.72em] font-semibold px-1.5 py-0.2 mx-0.5 rounded-full cursor-pointer transition-colors"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent)' : 'var(--accent-soft)',
                    color: isSelected ? '#0b0b0d' : 'var(--accent)',
                    border: '1px solid var(--border-accent)',
                  }}
                  title={`查看腳註 ${noteId}`}
                >
                  {children}
                </button>
              );
            }
            const isEmbeddable =
              href &&
              onOpenWebUrl &&
              (href.includes('introductory-sanskrit.com') ||
                href.includes('ubcsanskrit.ca') ||
                href.includes('learnsanskrit.org'));
            if (isEmbeddable && href) {
              return (
                <span className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenWebUrl(href);
                    }}
                    className="underline underline-offset-2 cursor-pointer bg-transparent border-0 p-0 font-inherit"
                    style={{ color: 'var(--accent)' }}
                    title="在內嵌網頁預覽中開啟此頁面"
                  >
                    {children}
                  </button>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[0.8em] opacity-65 hover:opacity-100 no-underline"
                    title="在新分頁開啟外部連結"
                  >
                    ↗
                  </a>
                </span>
              );
            }
            return (
              <a href={href} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} {...props}>
                {children}
              </a>
            );
          },
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  );
}
