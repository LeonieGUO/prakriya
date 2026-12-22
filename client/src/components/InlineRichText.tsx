import { Fragment } from 'react';

/**
 * Lightweight, XSS-safe inline formatter for scholarly prose strings containing
 * `**bold**` and `` `code` `` spans (preserves newlines via parent whitespace-pre-line).
 */
export function InlineRichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="font-mono text-[0.9em] px-1.5 py-0.5 rounded mx-0.5"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
