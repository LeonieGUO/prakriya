import { AlertTriangle } from 'lucide-react';
import { InlineRichText } from './InlineRichText';

type ProseNode =
  | { kind: 'paragraph'; text: string }
  | { kind: 'numbered'; num: string; text: string; bullets: string[] }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'warning'; title: string; items: string[] };

/**
 * Parses structured scholarly Chinese grammar prose (numbered rules `1. ...`,
 * bullet items `• ...` / `- ...`, and `⚠️ ...` warnings) into textbook-grade
 * visual hierarchy instead of a raw `whitespace-pre-line` wall of text.
 */
function parseTextbookProse(raw: string): ProseNode[] {
  const lines = raw.split('\n');
  const nodes: ProseNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i++;
      continue;
    }

    // Warning / Register Pitfall callout block (starts with ⚠️)
    if (trimmed.startsWith('⚠️')) {
      const title = trimmed.replace(/^⚠️\s*/, '');
      const items: string[] = [];
      i++;
      while (i < lines.length) {
        const nextTrim = lines[i].trim();
        if (!nextTrim) {
          i++;
          break;
        }
        if (/^[•\-–]\s+/.test(nextTrim)) {
          items.push(nextTrim.replace(/^[•\-–]\s+/, ''));
          i++;
        } else if (/^\d+\.\s+/.test(nextTrim) || nextTrim.startsWith('⚠️')) {
          break;
        } else {
          items.push(nextTrim);
          i++;
        }
      }
      nodes.push({ kind: 'warning', title, items });
      continue;
    }

    // Numbered grammar rule (`1. ...`) with optional nested sub-bullets
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numMatch) {
      const num = numMatch[1];
      const text = numMatch[2];
      const bullets: string[] = [];
      i++;
      while (i < lines.length) {
        const nextTrim = lines[i].trim();
        if (!nextTrim) {
          i++;
          break;
        }
        if (/^[•\-–]\s+/.test(nextTrim)) {
          bullets.push(nextTrim.replace(/^[•\-–]\s+/, ''));
          i++;
        } else {
          break;
        }
      }
      nodes.push({ kind: 'numbered', num, text, bullets });
      continue;
    }

    // Top-level bullet group (`• ...` or `- ...`)
    if (/^[•\-–]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const nextTrim = lines[i].trim();
        if (/^[•\-–]\s+/.test(nextTrim)) {
          items.push(nextTrim.replace(/^[•\-–]\s+/, ''));
          i++;
        } else {
          break;
        }
      }
      nodes.push({ kind: 'bullets', items });
      continue;
    }

    // Plain introductory or explanatory paragraph
    nodes.push({ kind: 'paragraph', text: trimmed });
    i++;
  }

  return nodes;
}

export function TextbookProse({
  text,
  accentColor = 'var(--accent)',
}: {
  text: string;
  accentColor?: string;
}) {
  const nodes = parseTextbookProse(text);

  return (
    <div className="space-y-3 text-[13.5px] leading-[1.75]" style={{ color: 'var(--text-secondary)' }}>
      {nodes.map((node, idx) => {
        if (node.kind === 'paragraph') {
          return (
            <p key={idx} className="m-0">
              <InlineRichText text={node.text} />
            </p>
          );
        }

        if (node.kind === 'numbered') {
          return (
            <div
              key={idx}
              className="rounded-xl px-4 py-3 space-y-2"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className="font-mono text-[11px] font-bold w-5 h-5 rounded-md inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                  style={{ backgroundColor: 'var(--bg-card)', color: accentColor, border: '1px solid var(--border-hairline)' }}
                >
                  {node.num}
                </span>
                <div className="flex-1 min-w-0">
                  <InlineRichText text={node.text} />
                </div>
              </div>
              {node.bullets.length > 0 && (
                <ul className="m-0 pl-7 space-y-1.5 list-none">
                  {node.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0 mt-2.5"
                        style={{ backgroundColor: accentColor, opacity: 0.7 }}
                      />
                      <span className="flex-1 min-w-0">
                        <InlineRichText text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }

        if (node.kind === 'bullets') {
          return (
            <ul key={idx} className="m-0 pl-0 space-y-1.5 list-none">
              {node.items.map((item, ii) => (
                <li key={ii} className="flex items-start gap-2.5 pl-1">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 mt-2.5"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span className="flex-1 min-w-0">
                    <InlineRichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        // Warning / Register Pitfall callout
        return (
          <div
            key={idx}
            className="rounded-xl px-4 py-3 space-y-1.5"
            style={{
              backgroundColor: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.28)',
              borderLeft: '3px solid #f59e0b',
            }}
          >
            <div className="flex items-start gap-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              <AlertTriangle className="w-4 h-4 shrink-0 mt-1" style={{ color: '#f59e0b' }} />
              <div className="flex-1 min-w-0">
                <InlineRichText text={node.title} />
              </div>
            </div>
            {node.items.length > 0 && (
              <ul className="m-0 pl-6 space-y-1 list-none text-[13px]">
                {node.items.map((item, ii) => (
                  <li key={ii} className="flex items-start gap-2">
                    <span className="shrink-0 mt-0.5" style={{ color: '#f59e0b' }}>
                      •
                    </span>
                    <span className="flex-1 min-w-0">
                      <InlineRichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
