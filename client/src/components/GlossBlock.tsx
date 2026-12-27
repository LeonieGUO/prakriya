import { useState, type ReactNode } from 'react';
import { Check, Code2, Copy, FileCode } from 'lucide-react';

export interface ParsedGloss {
  num: string;
  ex: string;
  glaTokens: string[];
  glbTokens: string[];
  glcTokens: string[];
  ft: string;
}

const LEIPZIG_ABBR_RE =
  /(^|[-.:=\s(])(1SG|2SG|3SG|1PL|2PL|3PL|1DU|2DU|3DU|12PL|NOM|ACC|GEN|DAT|LOC|INE|ABL|ALL|ERG|ABS|OBJ|PAT|INST|INS|COM|CMPR|VOC|TERM|TOP|FOC|DIR1|DIR2|DIR|APPL|APPR|CAUS|IMP|IND|OPT|SUBJ|POT|PROH|NEC|IFR|PROG|DUR|PRS|PST|FUT|PFV|IPFV|IMPF|AOR|PRF|ACT|MID|PASS|PPP|PTCP|CVB|CONV|INF|AUX|COP|LV|NVOL|VOL|INTR|TR|RCP|REFL|REL|NMLZ|COMP|COND|CONC|QUOT|INDF|EXCL|INCL|CLF|ORD|SFP|FNL|SEQ|COORD|CONJ|NEG|DEM|HON|ADV|ADJ|PART|PN|PL|SG|DU|Q|M|F|N)(?=$|[-.:=\s),/;])/g;

const TANGUT_CHAR_RE = /[\u{17000}-\u{18AFF}]/u;

function renderLeipzigGlossText(raw: string): ReactNode {
  if (!raw) return '—';
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  LEIPZIG_ABBR_RE.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = LEIPZIG_ABBR_RE.exec(raw)) !== null) {
    const prefix = match[1];
    const abbr = match[2];
    const abbrStart = match.index + prefix.length;
    if (abbrStart > lastIndex) {
      parts.push(raw.slice(lastIndex, abbrStart));
    }
    parts.push(
      <span key={key++} className="leipzig-tag">
        {abbr}
      </span>,
    );
    lastIndex = abbrStart + abbr.length;
  }
  if (lastIndex < raw.length) {
    parts.push(raw.slice(lastIndex));
  }
  return parts.length > 0 ? parts : raw;
}

function parseTokens(raw: string): string[] {
  const cleaned = raw.replace(/\u00a0/g, ' ').trim();
  if (!cleaned) return [];
  const items: string[] = [];
  let i = 0;
  const n = cleaned.length;
  while (i < n) {
    while (i < n && /\s/.test(cleaned[i])) i += 1;
    if (i >= n) break;
    if (cleaned[i] === '[') {
      let depth = 1;
      const start = i + 1;
      i += 1;
      while (i < n && depth > 0) {
        if (cleaned[i] === '[') depth += 1;
        else if (cleaned[i] === ']') depth -= 1;
        i += 1;
      }
      const inside = depth === 0 ? cleaned.slice(start, i - 1).trim() : cleaned.slice(start).trim();
      if (inside) items.push(inside);
    } else {
      const start = i;
      while (i < n && !/\s/.test(cleaned[i])) i += 1;
      const tok = cleaned.slice(start, i).trim();
      if (tok) items.push(tok);
    }
  }
  return items;
}

export function parseGlossContent(raw: string): ParsedGloss {
  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  let num = '';
  let ex = '';
  let gla = '';
  let glb = '';
  let glc = '';
  let ft = '';

  for (const line of lines) {
    if (line.startsWith('\\num')) num = line.replace(/^\\num\s*/, '');
    else if (line.startsWith('\\ex')) ex = line.replace(/^\\ex\s*/, '');
    else if (line.startsWith('\\gla')) gla = line.replace(/^\\gla\s*/, '');
    else if (line.startsWith('\\glb')) glb = line.replace(/^\\glb\s*/, '');
    else if (line.startsWith('\\glc')) glc = line.replace(/^\\glc\s*/, '');
    else if (line.startsWith('\\ft')) ft = line.replace(/^\\ft\s*/, '');
  }

  return {
    num,
    ex,
    glaTokens: parseTokens(gla),
    glbTokens: parseTokens(glb),
    glcTokens: parseTokens(glc),
    ft,
  };
}

function toLatexExpex(parsed: ParsedGloss): string {
  const lines = ['\\ex'];
  if (parsed.ex) lines.push(`% ${parsed.ex}`);
  lines.push('\\begingl');
  if (parsed.glaTokens.length) lines.push(`\\gla ${parsed.glaTokens.join(' ')} //`);
  if (parsed.glbTokens.length) lines.push(`\\glb ${parsed.glbTokens.join(' ')} //`);
  if (parsed.glcTokens.length) {
    lines.push(
      `\\glc ${parsed.glcTokens.map((t) => (/\s/.test(t) ? `{${t}}` : t)).join(' ')} //`,
    );
  }
  if (parsed.ft) lines.push(`\\glft 「${parsed.ft.replace(/^[“「]|[”」]$/g, '')}」 //`);
  lines.push('\\endgl');
  lines.push('\\xe');
  return lines.join('\n');
}

function toTypstLeipzig(parsed: ParsedGloss): string {
  const esc = (s: string) => s.replace(/([\\#$*_<>@[\]`])/g, '\\$1');
  const lines = ['#import "@preview/leipzig-glossing:0.5.0": example', '', '#example(('];
  if (parsed.ex) lines.push(`  header: [${esc(parsed.ex)}],`);
  if (parsed.glaTokens.length) {
    lines.push(`  source: (${parsed.glaTokens.map((t) => `[${esc(t)}]`).join(', ')}),`);
  }
  if (parsed.glbTokens.length) {
    lines.push(`  transliteration: (${parsed.glbTokens.map((t) => `[${esc(t)}]`).join(', ')}),`);
  }
  if (parsed.glcTokens.length) {
    lines.push(`  morphemes: (${parsed.glcTokens.map((t) => `[${esc(t)}]`).join(', ')}),`);
  }
  if (parsed.ft) lines.push(`  translation: [“${esc(parsed.ft)}”],`);
  lines.push('))');
  return lines.join('\n');
}

export function GlossBlock({
  raw,
  scriptMode = 'both',
  tibetanClass = '',
}: {
  raw: string;
  scriptMode?: 'devanagari' | 'iast' | 'both';
  tibetanClass?: string;
}) {
  const [copied, setCopied] = useState<'latex' | 'typst' | null>(null);
  const parsed = parseGlossContent(raw);
  const colCount = Math.max(parsed.glaTokens.length, parsed.glbTokens.length, parsed.glcTokens.length);

  const handleCopy = (kind: 'latex' | 'typst') => {
    const text = kind === 'latex' ? toLatexExpex(parsed) : toTypstLeipzig(parsed);
    void navigator.clipboard.writeText(text);
    setCopied(kind);
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <div
      className="leipzig-gloss-ex rounded-xl p-4 sm:p-5 space-y-3"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="flex items-center gap-2 text-xs">
          {parsed.num && (
            <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
              {parsed.num}
            </span>
          )}
          {parsed.ex && (
            <span className="script-safe" style={{ color: 'var(--text-secondary)' }}>
              {parsed.ex}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleCopy('latex')}
            className="ghost-btn inline-flex items-center gap-1 px-2 py-1 text-[11px] cursor-pointer"
            title="複製為 LaTeX expex 格式"
          >
            {copied === 'latex' ? <Check className="w-3 h-3" style={{ color: 'var(--emerald)' }} /> : <Code2 className="w-3 h-3" />}
            <span>LaTeX</span>
          </button>
          <button
            type="button"
            onClick={() => handleCopy('typst')}
            className="ghost-btn inline-flex items-center gap-1 px-2 py-1 text-[11px] cursor-pointer"
            title="複製為 Typst leipzig-glossing 格式"
          >
            {copied === 'typst' ? <Check className="w-3 h-3" style={{ color: 'var(--emerald)' }} /> : <FileCode className="w-3 h-3" />}
            <span>Typst</span>
          </button>
        </div>
      </div>

      <div className="leipzig-gloss-grid">
        {Array.from({ length: colCount }).map((_, idx) => {
          const glaTok = parsed.glaTokens[idx];
          const isTangutTok = Boolean(glaTok && TANGUT_CHAR_RE.test(glaTok));
          return (
            <div key={idx} className="leipzig-gloss-col">
              {(scriptMode === 'both' || scriptMode === 'devanagari') && glaTok && (
                <span className={`leipzig-gla ${isTangutTok ? 'tangut-text text-[19px]' : tibetanClass}`}>
                  {glaTok}
                </span>
              )}
              {(scriptMode === 'both' || scriptMode === 'iast') && parsed.glbTokens[idx] && (
                <span className="leipzig-glb">{parsed.glbTokens[idx]}</span>
              )}
              {parsed.glcTokens[idx] && (
                <span className="leipzig-glc">{renderLeipzigGlossText(parsed.glcTokens[idx])}</span>
              )}
            </div>
          );
        })}
      </div>

      {parsed.ft && (
        <div className="leipzig-ft pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          「{parsed.ft}」
        </div>
      )}
    </div>
  );
}
