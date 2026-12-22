import { useMemo, useState } from 'react';
import { ArrowRight, Database, ExternalLink, GitBranch, Music2 } from 'lucide-react';
import corpusData from '../data/sanskrit_corpus_treebank.json';
import { toDevanagari, toIast } from '../utils/sanskritScript';

export interface TreebankToken {
  id: number;
  form: string;
  lemma: string;
  upos: string;
  feats: string;
  head: number;
  deprel: string;
  translit?: string;
  ltranslit?: string;
  gloss?: string;
  unsandhied?: string;
  lemmaId?: string;
}

export interface TreebankEntry {
  id: string;
  corpus: 'DCS' | 'UD_Sanskrit-UFAL' | 'UD_Sanskrit-Vedic';
  repo: string;
  repoUrl: string;
  sourceWork: string;
  sentId: string;
  unitId: string;
  text: string;
  translit: string;
  translation: string;
  hasDependencies: boolean;
  tokens: TreebankToken[];
}

export const ALL_TREEBANK_ENTRIES: TreebankEntry[] = (corpusData.entries || []) as TreebankEntry[];

const UPOS_ZH: Record<string, string> = {
  NOUN: '名詞 (NOUN)',
  PROPN: '專有名詞 (PROPN)',
  VERB: '動詞 (VERB)',
  ADJ: '形容詞 (ADJ)',
  ADV: '副詞 (ADV)',
  PRON: '代詞 (PRON)',
  DET: '限定詞 (DET)',
  ADP: '介詞／後置詞 (ADP)',
  CCONJ: '並列連詞 (CCONJ)',
  SCONJ: '從屬連詞 (SCONJ)',
  PART: '語氣／不變詞 (PART)',
  NUM: '數詞 (NUM)',
  INTJ: '感嘆詞 (INTJ)',
  AUX: '助動詞 (AUX)',
  PUNCT: '標點 (PUNCT)',
};

const DEPREL_ZH: Record<string, string> = {
  root: '全句核心謂語 (root)',
  nsubj: '主語 (nsubj)',
  'nsubj:pass': '被動句主語 (nsubj:pass)',
  obj: '直接賓語 (obj)',
  iobj: '間接賓語 (iobj)',
  obl: '斜格補語／狀語 (obl)',
  'obl:agent': '施事具格 (obl:agent)',
  'obl:tmod': '時間狀語 (obl:tmod)',
  nmod: '名詞定語／屬格修飾 (nmod)',
  amod: '形容詞定語 (amod)',
  advmod: '副詞修飾語 (advmod)',
  advcl: '狀語從句／絕對分詞句 (advcl)',
  'advcl:ccomp': '引語／從句 (advcl:ccomp)',
  acl: '定語從句／分詞修飾 (acl)',
  cc: '並列連詞 (cc)',
  conj: '並列成分 (conj)',
  case: '格標記／後置詞 (case)',
  mark: '從句標記如 iti / yad (mark)',
  det: '限定詞 (det)',
  nummod: '數詞修飾 (nummod)',
  vocative: '呼格 (vocative)',
  discourse: '話語標記 (discourse)',
  cop: '繫動詞 (cop)',
  aux: '助動詞 (aux)',
  compound: '複合詞成分 (compound)',
  xcomp: '開放補語 (xcomp)',
  ccomp: '補語從句 (ccomp)',
  flat: '並列短語 (flat)',
  appos: '同位語 (appos)',
  punct: '標點 (punct)',
};

const FEAT_ZH: Record<string, Record<string, string>> = {
  Case: {
    Nom: '主格 (Nom)',
    Acc: '業格 (Acc)',
    Ins: '具格 (Ins)',
    Dat: '與格 (Dat)',
    Abl: '從格 (Abl)',
    Gen: '屬格 (Gen)',
    Loc: '處格 (Loc)',
    Voc: '呼格 (Voc)',
    Cpd: '複合詞幹 (Cpd)',
  },
  Gender: { Masc: '陽性', Fem: '陰性', Neut: '中性' },
  Number: { Sing: '單數', Dual: '雙數', Plur: '複數' },
  Person: { '1': '第一人稱', '2': '第二人稱', '3': '第三人稱' },
  Tense: { Pres: '現在時', Past: '過去時', Imp: '未完成過去時', Fut: '將來時', Perf: '完成時', Aor: '不定過去時' },
  Mood: { Ind: '陳述語氣', Imp: '祈使語氣', Opt: '願望語氣', Sub: '虛擬語氣', Jus: '禁戒語氣' },
  Voice: { Act: '為他言/主動', Mid: '為自言/關身', Pass: '被動' },
  VerbForm: { Fin: '限定動詞', Part: '分詞', Conv: '絕對分詞 (Gerund)', Inf: '不定式', Gdv: '必動分詞 (Gerundive)' },
  Compound: { Yes: '複合詞前項' },
};

function formatMorphFeatures(feats: string): string[] {
  if (!feats || feats === '_') return [];
  return feats.split('|').map((kv) => {
    const [k, v] = kv.split('=');
    const translated = FEAT_ZH[k]?.[v];
    return translated ? `${translated}` : kv;
  });
}

function getTokenDisplay(tok: TreebankToken): { dev: string; iast: string; lemmaDev: string; lemmaIast: string } {
  const isFormDev = /[\u0900-\u097F]/.test(tok.form);
  const dev = isFormDev ? tok.form : toDevanagari(tok.form, 'iast');
  const iast = tok.translit || (isFormDev ? toIast(tok.form, 'devanagari') : tok.form);

  const isLemmaDev = /[\u0900-\u097F]/.test(tok.lemma);
  const lemmaDev = isLemmaDev ? tok.lemma : toDevanagari(tok.lemma, 'iast');
  const lemmaIast = tok.ltranslit || (isLemmaDev ? toIast(tok.lemma, 'devanagari') : tok.lemma);

  return { dev, iast, lemmaDev, lemmaIast };
}

function getSentenceDisplay(entry: TreebankEntry): { dev: string; iast: string } {
  const isDev = /[\u0900-\u097F]/.test(entry.text);
  return {
    dev: isDev ? entry.text : toDevanagari(entry.text, 'iast'),
    iast: entry.translit || (isDev ? toIast(entry.text, 'devanagari') : entry.text),
  };
}

export function CorpusTreebankView({
  scriptMode = 'both',
  unitId,
  compact = false,
  onSendToChandas,
  onJumpUnit,
}: {
  scriptMode?: 'devanagari' | 'iast' | 'both';
  unitId?: string;
  compact?: boolean;
  onSendToChandas?: (verseText: string) => void;
  onJumpUnit?: (unitId: string) => void;
}) {
  const [corpusFilter, setCorpusFilter] = useState<'all' | 'DCS' | 'UD_Sanskrit-UFAL' | 'UD_Sanskrit-Vedic'>('all');
  const [selectedTokenByEntry, setSelectedTokenByEntry] = useState<Record<string, number>>({});

  const visibleEntries = useMemo(() => {
    return ALL_TREEBANK_ENTRIES.filter((e) => {
      if (unitId && e.unitId !== unitId) return false;
      if (!unitId && corpusFilter !== 'all' && e.corpus !== corpusFilter) return false;
      return true;
    });
  }, [unitId, corpusFilter]);

  const corpusCounts = useMemo(
    () => ({
      all: ALL_TREEBANK_ENTRIES.length,
      DCS: ALL_TREEBANK_ENTRIES.filter((e) => e.corpus === 'DCS').length,
      'UD_Sanskrit-UFAL': ALL_TREEBANK_ENTRIES.filter((e) => e.corpus === 'UD_Sanskrit-UFAL').length,
      'UD_Sanskrit-Vedic': ALL_TREEBANK_ENTRIES.filter((e) => e.corpus === 'UD_Sanskrit-Vedic').length,
    }),
    [],
  );

  if (visibleEntries.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {!compact && (
        <div className="paper-card rounded-xl p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                OliverHellwig/sanskrit (DCS) · UD_Sanskrit-UFAL (Pañcatantra) · UD_Sanskrit-Vedic
              </div>
              <h2 className="text-[18px] font-semibold m-0 mt-0.5 flex items-center gap-2">
                <Database className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                <span>DCS 黃金語料與 Universal Dependencies 依存句法樹庫</span>
              </h2>
              <p className="text-[12.5px] m-0 mt-1" style={{ color: 'var(--text-secondary)' }}>
                點擊任一梵語詞彙，即時檢視人工校驗之連音切分（Unsandhied）、DCS 詞根編號、形態格位標註，並自動高亮它在 UD 樹庫中的句法支配中心詞（Head）。
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `全部語料 (${corpusCounts.all})` },
                { id: 'DCS', label: `DCS 俱舍論／般若／譬喻 (${corpusCounts.DCS})` },
                { id: 'UD_Sanskrit-UFAL', label: `UD 五卷書 Pañcatantra (${corpusCounts['UD_Sanskrit-UFAL']})` },
                { id: 'UD_Sanskrit-Vedic', label: `UD 吠陀語料 Vedic (${corpusCounts['UD_Sanskrit-Vedic']})` },
              ] as const
            ).map((btn) => {
              const active = corpusFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setCorpusFilter(btn.id)}
                  className="px-3 py-1.5 rounded-lg text-[12px] cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    color: active ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {visibleEntries.map((entry) => {
        const sent = getSentenceDisplay(entry);
        const nonPunctTokens = entry.tokens.filter((t) => t.upos !== 'PUNCT');
        const activeTokenId = selectedTokenByEntry[entry.id] ?? nonPunctTokens[0]?.id ?? entry.tokens[0]?.id;
        const activeToken = entry.tokens.find((t) => t.id === activeTokenId) || nonPunctTokens[0];
        const headToken = activeToken && activeToken.head > 0
          ? entry.tokens.find((t) => t.id === activeToken.head)
          : null;
        const dependents = activeToken
          ? entry.tokens.filter((t) => t.head === activeToken.id && t.upos !== 'PUNCT')
          : [];

        const badgeColor =
          entry.corpus === 'DCS'
            ? 'var(--accent)'
            : entry.corpus === 'UD_Sanskrit-UFAL'
            ? 'var(--emerald)'
            : 'var(--tibetan)';

        return (
          <article key={entry.id} className="paper-card rounded-xl p-4 sm:p-5 space-y-3.5">
            {/* Sentence Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="text-[11px] font-mono px-2 py-0.5 rounded font-semibold"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: badgeColor, border: '1px solid var(--border-hairline)' }}
                >
                  {entry.corpus}
                </span>
                <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {entry.sourceWork}
                </span>
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  #{entry.sentId}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!unitId && onJumpUnit && entry.unitId && (
                  <button
                    type="button"
                    onClick={() => onJumpUnit(entry.unitId)}
                    className="ghost-btn px-2 py-1 text-[11.5px] cursor-pointer"
                    style={{ border: '1px solid var(--border-hairline)' }}
                  >
                    第 {entry.unitId.replace('sa-u', '')} 課
                  </button>
                )}
                {onSendToChandas && (
                  <button
                    type="button"
                    onClick={() => onSendToChandas(sent.dev)}
                    className="soft-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Music2 className="w-3 h-3" />
                    <span>詩律分析</span>
                  </button>
                )}
                <a
                  href={entry.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono inline-flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>CoNLL-U</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Full Sentence in Dual Script */}
            <div className="space-y-1">
              {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                <div className="devanagari-text text-[20px] sm:text-[22px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {sent.dev}
                </div>
              )}
              {(scriptMode === 'both' || scriptMode === 'iast') && (
                <div className="iast-text text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {sent.iast}
                </div>
              )}
            </div>

            {/* Clickable Token Chips with Head Highlighting */}
            <div className="space-y-1.5">
              <div className="text-[11px] flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <span>點擊詞彙檢視 DCS 詞根、形態格位與 UD 句法依存：</span>
                {entry.hasDependencies && (
                  <span className="inline-flex items-center gap-1" style={{ color: 'var(--emerald)' }}>
                    <GitBranch className="w-3 h-3" />
                    <span>含依存樹標註（金框＝選中詞 · 綠框＝支配中心詞 Head）</span>
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {nonPunctTokens.map((tok) => {
                  const disp = getTokenDisplay(tok);
                  const isSelected = activeToken?.id === tok.id;
                  const isHead = headToken?.id === tok.id;
                  const isChild = dependents.some((d) => d.id === tok.id);
                  return (
                    <button
                      key={tok.id}
                      type="button"
                      onClick={() =>
                        setSelectedTokenByEntry((prev) => ({ ...prev, [entry.id]: tok.id }))
                      }
                      className="rounded-lg px-2.5 py-1.5 text-left cursor-pointer transition-all"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--accent-soft)'
                          : isHead
                          ? 'var(--success-soft)'
                          : 'var(--bg-subtle)',
                        border: `1px solid ${
                          isSelected
                            ? 'var(--accent)'
                            : isHead
                            ? 'var(--emerald)'
                            : isChild
                            ? 'var(--tibetan)'
                            : 'var(--border-hairline)'
                        }`,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                        <span style={{ color: isSelected ? 'var(--accent)' : isHead ? 'var(--emerald)' : 'var(--text-muted)' }}>
                          #{tok.id} {tok.upos}
                        </span>
                        {tok.deprel && (
                          <span style={{ color: 'var(--text-muted)' }}>{tok.deprel}</span>
                        )}
                      </div>
                      {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                        <div className="devanagari-text text-[16px] leading-snug" style={{ color: 'var(--text-primary)' }}>
                          {disp.dev}
                        </div>
                      )}
                      {(scriptMode === 'both' || scriptMode === 'iast') && (
                        <div className="iast-text text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                          {disp.iast}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Token Deep Philological Inspector */}
            {activeToken && (
              <div
                className="rounded-xl p-3.5 space-y-2.5 text-[12.5px]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                {(() => {
                  const disp = getTokenDisplay(activeToken);
                  const morphTags = formatMorphFeatures(activeToken.feats);
                  const headDisp = headToken ? getTokenDisplay(headToken) : null;
                  return (
                    <>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className="devanagari-text text-[19px]" style={{ color: 'var(--text-primary)' }}>
                            {disp.dev}
                          </span>
                          <span className="iast-text text-[14px]" style={{ color: 'var(--accent)' }}>
                            {disp.iast}
                          </span>
                          {activeToken.unsandhied && activeToken.unsandhied !== activeToken.form && (
                            <span className="text-[11.5px] font-mono px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)' }}>
                              連音還原 Unsandhied：{activeToken.unsandhied}
                            </span>
                          )}
                          {activeToken.gloss && (
                            <span className="text-[12.5px]" style={{ color: 'var(--text-primary)' }}>
                              「{activeToken.gloss}」
                            </span>
                          )}
                        </div>
                        <span className="text-[11.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                          詞根 Lemma：<strong style={{ color: 'var(--text-primary)' }}>{disp.lemmaIast}</strong> ({disp.lemmaDev})
                          {activeToken.lemmaId && ` · DCS #${activeToken.lemmaId}`}
                        </span>
                      </div>

                      {/* Morphology Pills */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="px-2 py-0.5 rounded text-[11.5px] font-medium"
                          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                        >
                          {UPOS_ZH[activeToken.upos] || activeToken.upos}
                        </span>
                        {morphTags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[11.5px]"
                            style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-hairline)', color: 'var(--text-secondary)' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* UD Dependency Arc Explanation */}
                      {entry.hasDependencies && activeToken.deprel && (
                        <div className="flex flex-wrap items-center gap-2 pt-1 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                          <GitBranch className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                          <span>句法依存：</span>
                          <span className="iast-text font-medium" style={{ color: 'var(--accent)' }}>
                            {disp.iast}
                          </span>
                          <ArrowRight className="w-3 h-3" />
                          <span
                            className="px-2 py-0.5 rounded font-mono text-[11.5px]"
                            style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
                          >
                            {DEPREL_ZH[activeToken.deprel] || activeToken.deprel}
                          </span>
                          {headDisp ? (
                            <>
                              <span>支配詞 Head：</span>
                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedTokenByEntry((prev) => ({ ...prev, [entry.id]: headToken!.id }))
                                }
                                className="iast-text underline cursor-pointer bg-transparent border-0 p-0 text-[12.5px]"
                                style={{ color: 'var(--emerald)' }}
                              >
                                {headDisp.iast} ({headDisp.dev})
                              </button>
                            </>
                          ) : (
                            <span style={{ color: 'var(--emerald)' }}>（全句根節點 ROOT）</span>
                          )}
                          {dependents.length > 0 && (
                            <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                              · 下屬修飾詞：
                              {dependents.map((d) => getTokenDisplay(d).iast).join('、')}
                            </span>
                          )}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
