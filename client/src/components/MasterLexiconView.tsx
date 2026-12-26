import { useEffect, useMemo, useState } from 'react';
import { BookMarked, GitBranch, Layers, RotateCw, Search, Sparkles, Volume2 } from 'lucide-react';
import lexiconData from '../data/sanskrit_lexicon.json';
import { ALL_IE_ENTRIES, type IEComparativeEntry } from './IEComparativeLab';
import { expandSanskritSearchQueries } from '../utils/sanskritScript';
import { fetchLocalState, saveLocalState } from '../utils/stateApi';
import { AcademicShadowPlayer, InlineAudioButton } from './AudioShadowPlayer';

export interface LexiconItem {
  id: string;
  devanagari: string;
  iast: string;
  headIast: string;
  searchKey: string;
  pos: string;
  posZh: string;
  genders: string[];
  glossZh: string;
  glossEn: string;
  notes: string;
  ganas: number[];
  verbForms: Array<{ iast: string; devanagari: string; label: string }>;
  unitIds: string[];
  sourceTags: Array<{ book: string; location: string }>;
  audio: Array<{ src: string; speaker: string; originalFilename?: string }>;
  tibetanBridge?: { tibetan: string; wylie: string; note: string };
}

export const ALL_SANSKRIT_LEXICON = lexiconData.entries as LexiconItem[];

const LEXICON_TO_IE_MAP = new Map<string, IEComparativeEntry>();
for (const ieEntry of ALL_IE_ENTRIES) {
  for (const lid of ieEntry.lexiconIds) {
    if (!LEXICON_TO_IE_MAP.has(lid)) {
      LEXICON_TO_IE_MAP.set(lid, ieEntry);
    }
  }
}

interface SrsRecord {
  ease: number;
  intervalDays: number;
  reps: number;
  nextDue: number;
}

const SRS_KEY = 'prakriya_srs_sanskrit_v1';

function loadSrs(): Record<string, SrsRecord> {
  try {
    return JSON.parse(localStorage.getItem(SRS_KEY) || '{}');
  } catch {
    return {};
  }
}

export function MasterLexiconView({
  scriptMode,
  initialUnitFilter = 'all',
  onOpenIeEntry,
}: {
  scriptMode: 'devanagari' | 'iast' | 'both';
  initialUnitFilter?: string;
  onOpenIeEntry?: (ieEntryId: string) => void;
}) {
  const [mode, setMode] = useState<'browse' | 'srs'>('browse');
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState(initialUnitFilter);
  const [posFilter, setPosFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [onlyAudio, setOnlyAudio] = useState(false);
  const [onlyBridge, setOnlyBridge] = useState(false);
  const [onlyIeCognate, setOnlyIeCognate] = useState(false);
  const [shadowEntry, setShadowEntry] = useState<LexiconItem | null>(null);
  const [pageSize, setPageSize] = useState(40);

  // SRS state
  const [srsMap, setSrsMap] = useState<Record<string, SrsRecord>>(loadSrs);
  const [srsFlipped, setSrsFlipped] = useState(false);
  const [srsCursor, setSrsCursor] = useState(0);

  useEffect(() => {
    setUnitFilter(initialUnitFilter);
  }, [initialUnitFilter]);

  useEffect(() => {
    void fetchLocalState().then((st) => {
      if (st?.srsSanskrit && Object.keys(st.srsSanskrit).length > 0) {
        setSrsMap((prev) => {
          const merged = { ...prev, ...st.srsSanskrit };
          try {
            localStorage.setItem(SRS_KEY, JSON.stringify(merged));
          } catch {
            // ignore
          }
          return merged;
        });
      }
    });
  }, []);

  const filtered = useMemo(() => {
    const queryVariants = expandSanskritSearchQueries(query);
    return ALL_SANSKRIT_LEXICON.filter((item) => {
      if (unitFilter !== 'all' && !item.unitIds.includes(unitFilter)) return false;
      if (posFilter !== 'all' && item.pos !== posFilter) return false;
      if (sourceFilter !== 'all' && !item.sourceTags.some((t) => t.book === sourceFilter)) return false;
      if (onlyAudio && item.audio.length === 0) return false;
      if (onlyBridge && !item.tibetanBridge) return false;
      const ieLink = LEXICON_TO_IE_MAP.get(item.id);
      if (onlyIeCognate && !ieLink) return false;
      if (queryVariants.length > 0) {
        const hay = `${item.searchKey} ${item.devanagari} ${item.iast} ${item.glossZh} ${item.glossEn} ${item.tibetanBridge?.tibetan || ''} ${item.tibetanBridge?.wylie || ''} ${ieLink?.protoRoot || ''}`.toLowerCase();
        return queryVariants.some((qv) => hay.includes(qv));
      }
      return true;
    });
  }, [query, unitFilter, posFilter, sourceFilter, onlyAudio, onlyBridge, onlyIeCognate]);

  const srsQueue = useMemo(() => {
    const now = Date.now();
    const due = filtered.filter((item) => {
      const rec = srsMap[item.id];
      return !rec || rec.nextDue <= now;
    });
    return due.length > 0 ? due : filtered;
  }, [filtered, srsMap]);

  const currentSrsCard = srsQueue[srsCursor % Math.max(1, srsQueue.length)];

  const gradeSrs = (quality: 1 | 3 | 4 | 5) => {
    if (!currentSrsCard) return;
    const prev = srsMap[currentSrsCard.id] || { ease: 2.5, intervalDays: 0, reps: 0, nextDue: 0 };
    let reps = prev.reps;
    let intervalDays = prev.intervalDays;
    let ease = prev.ease;

    if (quality < 3) {
      reps = 0;
      intervalDays = 0.01; // review again soon
    } else {
      reps += 1;
      if (reps === 1) intervalDays = 1;
      else if (reps === 2) intervalDays = 4;
      else intervalDays = Math.round(intervalDays * ease);
      ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    }
    const updatedRec = {
      ease,
      intervalDays,
      reps,
      nextDue: Date.now() + intervalDays * 86400_000,
    };
    const nextMap = {
      ...srsMap,
      [currentSrsCard.id]: updatedRec,
    };
    setSrsMap(nextMap);
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore
    }
    void saveLocalState({ srsSanskrit: { [currentSrsCard.id]: updatedRec } });
    setSrsFlipped(false);
    setSrsCursor((c) => c + 1);
  };

  const masteredCount = useMemo(
    () => Object.values(srsMap).filter((r) => r.reps >= 2).length,
    [srsMap],
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div>
          <div className="text-[11.5px] font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>
            Sanskrit Lexicon · {lexiconData.total} Lemmas · {lexiconData.withAudioCount} Audio · {lexiconData.withTibetanBridgeCount} Sanskrit–Tibetan
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold m-0" style={{ fontFamily: 'var(--font-editorial)' }}>
            梵語詞彙表
          </h1>
          <p className="text-[13px] mt-1 mb-0" style={{ color: 'var(--text-secondary)' }}>
            收錄第 3–16 課詞彙、發音音檔與梵藏對譯；支援天城體、IAST、Harvard-Kyoto 與 SLP1 檢索。
          </p>
        </div>

        <div className="apple-segmented inline-flex items-center text-[12px]">
          <button
            type="button"
            onClick={() => setMode('browse')}
            data-active={mode === 'browse'}
            className="apple-segmented-item px-3 py-1.5 font-medium cursor-pointer inline-flex items-center gap-1.5"
          >
            <BookMarked className="w-3.5 h-3.5" />
            <span>詞彙檢索 ({filtered.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('srs');
              setSrsFlipped(false);
            }}
            data-active={mode === 'srs'}
            className="apple-segmented-item px-3 py-1.5 font-medium cursor-pointer inline-flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>間隔複習 ({masteredCount} 已熟記)</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className="rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center gap-2.5"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
      >
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[220px]"
          style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋天城體、IAST、Harvard-Kyoto (kRSNa)、SLP1、中英文釋義或藏譯..."
            className="w-full bg-transparent border-0 outline-none text-[13px]"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>

        <select
          value={unitFilter}
          onChange={(e) => setUnitFilter(e.target.value)}
          className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
          style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
        >
          <option value="all">全部單元 (U03–U16)</option>
          <option value="sa-u03">U03 · 第 1 類動詞與 -a 詞幹</option>
          <option value="sa-u04">U04 · 八格全覽與 Cl.4/6/10</option>
          <option value="sa-u05">U05 · 止聲連音與 -ā 詞幹</option>
          <option value="sa-u06">U06 · 過去／祈使／願望與前綴</option>
          <option value="sa-u07">U07 · 為自言、代詞與 -ī/-ū</option>
          <option value="sa-u08">U08 · -i/-u/-ṛ 與輔音連音</option>
          <option value="sa-u09">U09 · 被動態、獨立式與不定式</option>
          <option value="sa-u10">U10 · 分詞與獨立位格</option>
          <option value="sa-u11">U11 · 輔音尾名詞變格</option>
          <option value="sa-u12">U12 · 複合詞 Samāsa</option>
          <option value="sa-u13">U13 · 無主題動詞與將來時</option>
          <option value="sa-u14">U14 · 完成時與不定過去時</option>
          <option value="sa-u15">U15 · 派生態與構詞後綴</option>
          <option value="sa-u16">U16 · 格律與原典精讀</option>
        </select>

        <select
          value={posFilter}
          onChange={(e) => setPosFilter(e.target.value)}
          className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
          style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
        >
          <option value="all">全部詞性</option>
          <option value="noun">名詞 Noun</option>
          <option value="verb">動詞詞根 Verb</option>
          <option value="adjective">形容詞 Adj.</option>
          <option value="adverb">副詞 Adv.</option>
          <option value="pronoun">代詞 Pron.</option>
          <option value="indeclinable">不變詞 Indecl.</option>
          <option value="preverb">前綴 Preverb</option>
        </select>

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
          style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
        >
          <option value="all">全部教材來源</option>
          <option value="北塔般燈">初級有聲詞表 L1–24</option>
          <option value="Maurer">Maurer L1–14</option>
          <option value="核心總詞表">進階總詞彙表</option>
        </select>

        <button
          type="button"
          onClick={() => setOnlyAudio((v) => !v)}
          data-active={onlyAudio}
          className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" style={{ color: onlyAudio ? 'var(--accent)' : undefined }} />
          <span>僅有聲</span>
        </button>

        <button
          type="button"
          onClick={() => setOnlyBridge((v) => !v)}
          data-active={onlyBridge}
          className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" style={{ color: onlyBridge ? 'var(--accent)' : undefined }} />
          <span>含梵藏對譯</span>
        </button>

        <button
          type="button"
          onClick={() => setOnlyIeCognate((v) => !v)}
          data-active={onlyIeCognate}
          className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
        >
          <GitBranch className="w-3.5 h-3.5" style={{ color: onlyIeCognate ? 'var(--emerald)' : undefined }} />
          <span>含印歐同源 ({LEXICON_TO_IE_MAP.size})</span>
        </button>
      </div>

      {/* Active Shadowing Player (if user clicked a word for slow shadowing) */}
      {shadowEntry && shadowEntry.audio[0] && (
        <AcademicShadowPlayer
          title={`${shadowEntry.devanagari} · ${shadowEntry.iast}`}
          subtitle={`${shadowEntry.glossZh || shadowEntry.glossEn} — ${shadowEntry.audio[0].speaker}`}
          src={shadowEntry.audio[0].src}
        />
      )}

      {/* BROWSE MODE */}
      {mode === 'browse' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filtered.slice(0, pageSize).map((item) => (
              <div
                key={item.id}
                className="rounded-xl p-4 flex flex-col justify-between gap-2.5 transition-colors"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                        <span className="devanagari-text text-[20px]" style={{ color: 'var(--text-primary)' }}>
                          {item.devanagari}
                        </span>
                      )}
                      {(scriptMode === 'both' || scriptMode === 'iast') && (
                        <span className="iast-text text-[15px] font-medium" style={{ color: 'var(--accent)' }}>
                          {item.iast}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      <span className="px-1.5 py-0.5 rounded font-mono" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                        {item.pos}
                        {item.genders.length > 0 ? ` (${item.genders.join('/')})` : ''}
                        {item.ganas.length > 0 ? ` · Cl.${item.ganas.join('/')}` : ''}
                      </span>
                      {item.sourceTags.map((st, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 rounded font-mono"
                          style={{ backgroundColor: 'var(--bg-subtle)' }}
                        >
                          {st.book} {st.location}
                        </span>
                      ))}
                    </div>
                  </div>

                  {item.audio[0] && (
                    <div className="flex items-center gap-1 shrink-0">
                      <InlineAudioButton src={item.audio[0].src} />
                      <button
                        type="button"
                        onClick={() => setShadowEntry(item)}
                        className="ghost-btn px-2 py-1 text-[11px] cursor-pointer"
                        title="在頂部慢速跟讀器中開啟"
                      >
                        慢速跟讀
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-1 text-[13px]">
                  {item.glossZh && (
                    <div style={{ color: 'var(--text-primary)' }}>{item.glossZh}</div>
                  )}
                  {item.glossEn && (
                    <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                      {item.glossEn}
                    </div>
                  )}
                </div>

                {item.tibetanBridge && (
                  <div
                    className="flex flex-wrap items-center gap-2 pt-2 border-t text-[12px]"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <span className="text-[10.5px] font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      藏譯對照
                    </span>
                    <span className="tib-uchen text-[15px]" style={{ color: 'var(--text-primary)' }}>
                      {item.tibetanBridge.tibetan}
                    </span>
                    <span className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      {item.tibetanBridge.wylie} · {item.tibetanBridge.note}
                    </span>
                  </div>
                )}

                {(() => {
                  const ieEntry = LEXICON_TO_IE_MAP.get(item.id);
                  if (!ieEntry) return null;
                  const sampleCogs = ieEntry.cognates
                    .filter((c) => ['Hellenic', 'Italic', 'Germanic', 'Anatolian', 'Tocharian'].includes(c.branch))
                    .slice(0, 3);
                  return (
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t text-[12px]"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span
                          className="text-[10.5px] font-mono px-1.5 py-0.5 rounded inline-flex items-center gap-1 shrink-0"
                          style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
                        >
                          <GitBranch className="w-3 h-3" />
                          <span>PIE {ieEntry.protoRoot}</span>
                        </span>
                        {sampleCogs.map((c) => (
                          <span key={`${c.language}-${c.form}`} className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                            {c.language} <strong style={{ color: 'var(--text-secondary)' }}>{c.form}</strong>
                          </span>
                        ))}
                      </div>
                      {onOpenIeEntry && (
                        <button
                          type="button"
                          onClick={() => onOpenIeEntry(ieEntry.id)}
                          className="text-[11.5px] font-medium bg-transparent border-0 p-0 cursor-pointer hover:underline shrink-0"
                          style={{ color: 'var(--emerald)' }}
                        >
                          IE-CoR 同源 →
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            ))}
          </div>

          {filtered.length > pageSize && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setPageSize((s) => s + 60)}
                className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
              >
                載入更多（已顯示 {pageSize} / {filtered.length}）
              </button>
            </div>
          )}
        </div>
      )}

      {/* SRS FLASHCARD MODE */}
      {mode === 'srs' && currentSrsCard && (
        <div className="max-w-xl mx-auto space-y-4 py-2">
          <div className="flex items-center justify-between text-[12px]" style={{ color: 'var(--text-muted)' }}>
            <span>待複習佇列：{srsQueue.length} 詞</span>
            <span>本機 SM-2 進度自動保存</span>
          </div>

          <div
            onClick={() => setSrsFlipped((v) => !v)}
            className="rounded-2xl p-8 sm:p-10 text-center space-y-4 cursor-pointer select-none transition-all min-h-[290px] flex flex-col items-center justify-center"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}
          >
            <div className="devanagari-text text-[40px] sm:text-[48px] leading-snug" style={{ color: 'var(--text-primary)' }}>
              {currentSrsCard.devanagari}
            </div>
            <div className="iast-text text-[20px]" style={{ color: 'var(--accent)' }}>
              {currentSrsCard.iast}
            </div>
            {currentSrsCard.audio[0] && (
              <div onClick={(e) => e.stopPropagation()}>
                <InlineAudioButton src={currentSrsCard.audio[0].src} label="聽般燈法師發音" />
              </div>
            )}

            {!srsFlipped ? (
              <div className="pt-4 inline-flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--text-muted)' }}>
                <RotateCw className="w-3.5 h-3.5" />
                <span>點擊卡片翻面看釋義與語法資訊</span>
              </div>
            ) : (
              <div className="w-full pt-4 mt-2 border-t space-y-2 text-center" style={{ borderColor: 'var(--border-hairline)' }}>
                {currentSrsCard.glossZh && (
                  <div className="text-[16px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    {currentSrsCard.glossZh}
                  </div>
                )}
                {currentSrsCard.glossEn && (
                  <div className="text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                    {currentSrsCard.glossEn}
                  </div>
                )}
                {currentSrsCard.tibetanBridge && (
                  <div className="text-[13px] pt-1" style={{ color: 'var(--accent)' }}>
                    藏譯：<span className="tib-uchen text-[16px]">{currentSrsCard.tibetanBridge.tibetan}</span> ({currentSrsCard.tibetanBridge.wylie})
                  </div>
                )}
                {(() => {
                  const ieEntry = LEXICON_TO_IE_MAP.get(currentSrsCard.id);
                  if (!ieEntry) return null;
                  const sampleCogs = ieEntry.cognates
                    .filter((c) => c.branch !== 'Indo-Iranic')
                    .slice(0, 3)
                    .map((c) => `${c.language} ${c.form}`)
                    .join(' · ');
                  return (
                    <div className="text-[12.5px] pt-1 font-mono" style={{ color: 'var(--emerald)' }}>
                      PIE {ieEntry.protoRoot}
                      {sampleCogs ? ` · ${sampleCogs}` : ''}
                    </div>
                  );
                })()}
                <div className="text-[11px] font-mono pt-1" style={{ color: 'var(--text-muted)' }}>
                  {currentSrsCard.sourceTags.map((t) => `${t.book} ${t.location}`).join(' · ')}
                </div>
              </div>
            )}
          </div>

          {srsFlipped && (
            <div className="grid grid-cols-4 gap-2">
              {[
                { q: 1 as const, label: '重來', sub: '10 分鐘', color: 'var(--vermilion)' },
                { q: 3 as const, label: '困難', sub: '1 天', color: 'var(--amber)' },
                { q: 4 as const, label: '良好', sub: '4 天', color: 'var(--emerald)' },
                { q: 5 as const, label: '極熟', sub: '延後複習', color: 'var(--sky)' },
              ].map((btn) => (
                <button
                  key={btn.q}
                  type="button"
                  onClick={() => gradeSrs(btn.q)}
                  className="rounded-xl py-2.5 px-2 text-center cursor-pointer transition-colors"
                  style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                >
                  <div className="text-[13px] font-semibold" style={{ color: btn.color }}>
                    {btn.label}
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    {btn.sub}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
