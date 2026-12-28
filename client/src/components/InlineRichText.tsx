import { Fragment } from 'react';

/**
 * Lightweight, XSS-safe inline formatter for scholarly prose strings containing
 * `**bold**` and `` `code` `` spans (preserves newlines via parent whitespace-pre-line).
 */
function renderCodeRuns(text: string, keyPrefix: string) {
  const codeParts = text.split(/(`[^`]+`)/g);
  return codeParts.map((cp, ci) => {
    if (cp.startsWith('`') && cp.endsWith('`') && cp.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c${ci}`}
          className="font-mono text-[0.9em] px-1.5 py-0.5 rounded mx-0.5 script-safe"
          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}
        >
          {cp.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={`${keyPrefix}-t${ci}`}>{cp}</Fragment>;
  });
}

export function InlineRichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {renderCodeRuns(part.slice(2, -2), `b${idx}`)}
            </strong>
          );
        }
        return <Fragment key={idx}>{renderCodeRuns(part, `p${idx}`)}</Fragment>;
      })}
    </>
  );
}
