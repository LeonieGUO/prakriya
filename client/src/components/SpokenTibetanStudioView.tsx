import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  MessageCircle,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  SPOKEN_DIALOGUES,
  SPOKEN_VOCAB_ITEMS,
  SPOKEN_VS_LITERARY_TRAPS,
  type SpokenRegister,
} from '../data/spoken_tibetan_studio';
import { TIBETAN_FONTS, type TibetanFontKey } from '../data/tibetan_script_studio';
import { MstFullAudioStudio, UnitLhasaAudioPanel } from './LhasaAudioCompanion';

const MASTERY_KEY = 'prakriya_spoken_vocab_mastery_v1';

type MasteryStatus = 'new' | 'learning' | 'mastered';

function loadMastery(): Record<string, MasteryStatus> {
  try {
    const raw = localStorage.getItem(MASTERY_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

function saveMastery(map: Record<string, MasteryStatus>) {
  try {
    localStorage.setItem(MASTERY_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

const REGISTER_META: Record<SpokenRegister, { label: string; bg: string; color: string }> = {
  colloquial_only: {
    label: '純口語常用',
    bg: 'var(--success-soft)',
    color: 'var(--emerald)',
  },
  spoken_honorific: {
    label: '口語敬語／謙語',
    bg: 'var(--accent-soft)',
    color: 'var(--accent)',
  },
  both: {
    label: '口書共用',
    bg: 'var(--bg-subtle)',
    color: 'var(--text-secondary)',
  },
};

/**
 * Reusable Unit Dialogue Viewer (used both inside each of the 15 Samuels lessons and in the full Spoken Studio).
 */
export function SpokenDialogueCard({
  unitId,
  fontCssClass = 'tib-uchen',
}: {
  unitId: string;
  fontCssClass?: string;
}) {
  const [hideZh, setHideZh] = useState(false);
  const [hideTib, setHideTib] = useState(false);
  const [showWylie, setShowWylie] = useState(false);
  const [revealedLines, setRevealedLines] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setRevealedLines({});
  }, [unitId]);

  const dialogue = SPOKEN_DIALOGUES.find((d) => d.unitId === unitId);
  if (!dialogue) return null;

  return (
    <div className="paper-card rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
            <span
              className="font-mono font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
            >
              Samuels Unit {dialogue.unitNum} 情景對話
            </span>
            <span style={{ color: 'var(--text-muted)' }}>{dialogue.sourceRef}</span>
          </div>
          <h3 className="text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            {dialogue.titleZh}
          </h3>
          <div className={`${fontCssClass} text-[19px]`} style={{ color: 'var(--emerald)' }}>
            {dialogue.titleTib}
          </div>
          <p className="text-[12.5px] m-0" style={{ color: 'var(--text-muted)' }}>
            情境：{dialogue.sceneZh}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setHideZh((v) => !v);
              setRevealedLines({});
            }}
            className="soft-cta px-3 py-1 text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            {hideZh ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hideZh ? '顯示中文' : '遮中文練聽讀'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setHideTib((v) => !v);
              setRevealedLines({});
            }}
            className="soft-cta px-3 py-1 text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            {hideTib ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hideTib ? '顯示藏文' : '遮藏文練口譯'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowWylie((v) => !v)}
            className="ghost-btn px-2.5 py-1 text-[11.5px] cursor-pointer"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            {showWylie ? '隱藏 Wylie' : '顯示 Wylie'}
          </button>
        </div>
      </div>

      {(() => {
        const speakers = Array.from(new Set(dialogue.lines.map((l) => l.speaker)));
        return (
          <div
            className="rounded-2xl divide-y overflow-hidden"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
          >
            {dialogue.lines.map((line, idx) => {
              const rev = Boolean(revealedLines[idx]);
              const speakerIdx = speakers.indexOf(line.speaker);
              const accent = speakerIdx % 2 === 0 ? 'var(--emerald)' : 'var(--accent)';
              return (
                <div
                  key={idx}
                  onClick={() => (hideZh || hideTib) && setRevealedLines((p) => ({ ...p, [idx]: !p[idx] }))}
                  className={`px-4 py-3.5 flex items-start gap-3.5 ${hideZh || hideTib ? 'cursor-pointer' : ''}`}
                  style={{
                    borderColor: 'var(--border-hairline)',
                    borderLeft: `3px solid ${accent}`,
                    backgroundColor: speakerIdx % 2 === 1 ? 'rgba(255, 255, 255, 0.018)' : 'transparent',
                  }}
                >
                  <div className="w-20 sm:w-24 shrink-0 pt-1">
                    <span className="text-[11.5px] font-semibold block truncate" style={{ color: accent }}>
                      {line.speaker}
                    </span>
                    <span className="font-mono text-[10px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    {!hideTib || rev ? (
                      <>
                        <div className={`${fontCssClass} text-[21.5px] leading-relaxed`} style={{ color: 'var(--text-primary)' }}>
                          {line.tib}
                        </div>
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-[12.5px]">
                          <span className="font-mono font-medium" style={{ color: accent }}>
                            {line.lhasa}
                          </span>
                          {showWylie && (
                            <span className="iast-text text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                              {line.wylie}
                            </span>
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="text-[12.5px] italic py-0.5" style={{ color: 'var(--text-muted)' }}>
                        試著看著中文用拉薩藏語說出這一句，點擊核對…
                      </div>
                    )}

                    {!hideZh || rev ? (
                      <div className="text-[13.5px] leading-relaxed pt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        {line.zh}
                      </div>
                    ) : (
                      <div className="text-[11.5px] italic pt-0.5" style={{ color: 'var(--text-muted)' }}>
                        點擊核對中文譯文…
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })()}
    </div>
  );
}

/**
 * Reusable Unit Vocabulary + Interactive Flashcards (embedded per unit OR full 15-unit Studio).
 */
export function SpokenVocabAndFlashcards({
  unitId,
  fontCssClass = 'tib-uchen',
}: {
  /** If omitted, shows all 15 Samuels units with unit filter */
  unitId?: string;
  fontCssClass?: string;
}) {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [unitFilter, setUnitFilter] = useState<string>(unitId || 'all');
  const [regFilter, setRegFilter] = useState<'all' | SpokenRegister>('all');
  const [query, setQuery] = useState('');
  const [mastery, setMastery] = useState<Record<string, MasteryStatus>>(loadMastery);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  useEffect(() => {
    if (unitId) setUnitFilter(unitId);
  }, [unitId]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SPOKEN_VOCAB_ITEMS.filter((it) => {
      if (unitFilter !== 'all' && it.unitId !== unitFilter) return false;
      if (regFilter !== 'all' && it.register !== regFilter) return false;
      if (q) {
        return `${it.tib} ${it.wylie} ${it.lhasa} ${it.zh} ${it.pos} ${it.literaryNote || ''}`
          .toLowerCase()
          .includes(q);
      }
      return true;
    });
    if (shuffleSeed === 0) return list;
    const arr = [...list];
    let s = shuffleSeed * 48271 + 13;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [unitFilter, regFilter, query, shuffleSeed]);

  const masteredCount = useMemo(
    () => items.filter((it) => mastery[it.id] === 'mastered').length,
    [items, mastery],
  );

  const curCard = items[cardIndex % Math.max(1, items.length)];

  const gradeCard = (id: string, status: MasteryStatus) => {
    const next = { ...mastery, [id]: status };
    setMastery(next);
    saveMastery(next);
    setFlipped(false);
    setCardIndex((i) => (i + 1) % Math.max(1, items.length));
  };

  return (
    <div className="space-y-4">
      {/* Control Strip */}
      <div className="paper-card rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className="px-3.5 py-1.5 rounded-full text-[12.5px] font-medium cursor-pointer"
              style={{
                backgroundColor: viewMode === 'table' ? 'var(--success-soft)' : 'var(--bg-subtle)',
                color: viewMode === 'table' ? 'var(--emerald)' : 'var(--text-secondary)',
                border: `1px solid ${viewMode === 'table' ? 'var(--success-border)' : 'var(--border-hairline)'}`,
              }}
            >
              口語詞彙表 ({items.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('cards');
                setCardIndex(0);
                setFlipped(false);
              }}
              className="px-3.5 py-1.5 rounded-full text-[12.5px] font-medium cursor-pointer"
              style={{
                backgroundColor: viewMode === 'cards' ? 'var(--success-soft)' : 'var(--bg-subtle)',
                color: viewMode === 'cards' ? 'var(--emerald)' : 'var(--text-secondary)',
                border: `1px solid ${viewMode === 'cards' ? 'var(--success-border)' : 'var(--border-hairline)'}`,
              }}
            >
              翻轉詞卡記憶 ({masteredCount}/{items.length} 已掌握)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: '全部語域' },
                { id: 'colloquial_only', label: '純口語專用' },
                { id: 'spoken_honorific', label: '口語敬／謙語' },
                { id: 'both', label: '口書共用' },
              ] as const
            ).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRegFilter(r.id);
                  setCardIndex(0);
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] cursor-pointer"
                style={{
                  backgroundColor: regFilter === r.id ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: regFilter === r.id ? 'var(--accent)' : 'var(--text-muted)',
                  border: `1px solid ${regFilter === r.id ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {!unitId && (
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[200px]"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜尋口語藏文、拉薩發音（如 kha-re, she-ṭak）、Wylie 或中文..."
                className="w-full bg-transparent border-0 outline-none text-[13px]"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            <select
              value={unitFilter}
              onChange={(e) => {
                setUnitFilter(e.target.value);
                setCardIndex(0);
              }}
              className="rounded-xl px-3 py-1.5 text-[12.5px] outline-none"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
            >
              <option value="all">全部 15 課（Samuels U1–U15）</option>
              {Array.from({ length: 15 }, (_, idx) => {
                const n = idx + 1;
                const uid = `bo-lh-u${String(n).padStart(2, '0')}`;
                return (
                  <option key={uid} value={uid}>
                    Samuels 第 {n} 課
                  </option>
                );
              })}
            </select>
          </div>
        )}
      </div>

      {/* MODE A: VOCABULARY TABLE */}
      {viewMode === 'table' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {items.map((it) => {
            const reg = REGISTER_META[it.register];
            const isMastered = mastery[it.id] === 'mastered';
            return (
              <div
                key={it.id}
                className="paper-card rounded-xl p-4 space-y-2"
                style={isMastered ? { borderColor: 'var(--success-border)' } : undefined}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                      U{it.unitNum} · {it.pos}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full font-medium"
                      style={{ backgroundColor: reg.bg, color: reg.color }}
                    >
                      {reg.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next: Record<string, MasteryStatus> = {
                        ...mastery,
                        [it.id]: isMastered ? 'new' : 'mastered',
                      };
                      setMastery(next);
                      saveMastery(next);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] bg-transparent border-0 p-0 cursor-pointer"
                    style={{ color: isMastered ? 'var(--emerald)' : 'var(--text-muted)' }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isMastered ? '已記住' : '標記掌握'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className={`${fontCssClass} text-[24px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
                    {it.tib}
                  </div>
                  <div className="font-mono text-[13.5px] font-semibold" style={{ color: 'var(--emerald)' }}>
                    {it.lhasa}
                  </div>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    {it.zh}
                  </span>
                  <span className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    {it.wylie}
                  </span>
                </div>

                {it.literaryNote && (
                  <div
                    className="rounded-lg px-2.5 py-1.5 text-[11.5px] flex items-start gap-1.5"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--amber)' }}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>語域辨異：{it.literaryNote}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* MODE B: INTERACTIVE FLIP FLASHCARDS */}
      {viewMode === 'cards' && curCard && (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-[12px]" style={{ color: 'var(--text-muted)' }}>
            <span>
              第 {(cardIndex % items.length) + 1} / {items.length} 張 · 已掌握 {masteredCount} 詞
            </span>
            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setCardIndex(0);
                setFlipped(false);
              }}
              className="soft-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
            >
              <Shuffle className="w-3 h-3" />
              <span>隨機洗牌</span>
            </button>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="paper-card rounded-[24px] p-7 sm:p-9 text-center space-y-4 cursor-pointer select-none min-h-[260px] flex flex-col items-center justify-center"
            style={{ borderColor: flipped ? 'var(--success-border)' : 'var(--border-accent)' }}
          >
            <div className="flex items-center gap-2 text-[11.5px]">
              <span
                className="px-2.5 py-0.5 rounded-full font-medium"
                style={{
                  backgroundColor: REGISTER_META[curCard.register].bg,
                  color: REGISTER_META[curCard.register].color,
                }}
              >
                Samuels U{curCard.unitNum} · {REGISTER_META[curCard.register].label}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>{curCard.pos}</span>
            </div>

            <div className={`${fontCssClass} text-[40px] sm:text-[46px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
              {curCard.tib}
            </div>

            {!flipped ? (
              <div className="text-[12.5px] pt-2" style={{ color: 'var(--text-muted)' }}>
                試著讀出拉薩口語發音並回憶中文意思，然後點擊卡片翻面核對
              </div>
            ) : (
              <div className="space-y-2.5 pt-3 border-t w-full" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="font-mono text-[20px] font-bold" style={{ color: 'var(--emerald)' }}>
                  拉薩音：{curCard.lhasa}
                </div>
                <div className="iast-text text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  Wylie: {curCard.wylie}
                </div>
                <div className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {curCard.zh}
                </div>
                {curCard.literaryNote && (
                  <div
                    className="rounded-xl px-3.5 py-2 text-[12px] inline-flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--amber)' }}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{curCard.literaryNote}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => gradeCard(curCard.id, 'learning')}
              className="rounded-xl py-2.5 text-[13px] font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--vermilion-soft)', color: 'var(--vermilion)', border: '1px solid var(--vermilion)' }}
            >
              還沒記住
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % items.length);
              }}
              className="rounded-xl py-2.5 text-[13px] font-medium cursor-pointer inline-flex items-center justify-center gap-1"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-hairline)' }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>略過下一張</span>
            </button>
            <button
              type="button"
              onClick={() => gradeCard(curCard.id, 'mastered')}
              className="rounded-xl py-2.5 text-[13px] font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)', border: '1px solid var(--success-border)' }}
            >
              ✓ 記住了！
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Full-page Spoken Tibetan Vocabulary, Flashcards, 15-Unit Dialogues & Spoken-vs-Literary Register Hub.
 */
export function SpokenTibetanStudioView({
  onBackToSyllabus,
  onOpenSpokenLesson,
}: {
  onBackToSyllabus?: () => void;
  onOpenSpokenLesson?: (unitId: string) => void;
}) {
  const [tab, setTab] = useState<'vocab' | 'dialogues' | 'mst_audio' | 'traps'>('vocab');
  const [fontKey, setFontKey] = useState<TibetanFontKey>('uchen');
  const [trapCat, setTrapCat] = useState<string>('all');
  const [dialogueUnit, setDialogueUnit] = useState<string>('bo-lh-u02');

  const fontSpec = TIBETAN_FONTS.find((f) => f.key === fontKey) || TIBETAN_FONTS[0];

  const filteredTraps = useMemo(
    () => (trapCat === 'all' ? SPOKEN_VS_LITERARY_TRAPS : SPOKEN_VS_LITERARY_TRAPS.filter((t) => t.category === trapCat)),
    [trapCat],
  );

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      <div className="paper-card rounded-2xl p-5 space-y-4">
        <div className="space-y-1">
          {onBackToSyllabus && (
            <button
              type="button"
              onClick={onBackToSyllabus}
              className="text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 mb-1 hover:underline"
              style={{ color: 'var(--emerald)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回拉薩口語 15 課路線</span>
            </button>
          )}
          <div className="text-[11.5px] font-mono" style={{ color: 'var(--emerald)' }}>
            Samuels《Colloquial Tibetan》U1–U15 ＋ Tournadre《Manual of Standard Tibetan》純口語專訓
          </div>
          <h1 className="apple-display text-[22px] sm:text-[28px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            藏語口語詞彙、閃卡、情景對話與語域辨異
          </h1>
          <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
            嚴格區隔日常拉薩口語（ཁ་སྐད）與古典書面語（ཡིག་སྐད）——每個單詞皆標註語域與避坑提示，配合 15 課情景對話與翻轉詞卡反覆記憶。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'vocab' as const, label: `① 純口語詞彙與翻轉詞卡 (${SPOKEN_VOCAB_ITEMS.length} 詞)`, icon: BookOpen },
            { id: 'dialogues' as const, label: `② Samuels 15 課對話與原音`, icon: MessageCircle },
            { id: 'mst_audio' as const, label: `③ MST 全 41 課課文與官方聽力 (90 軌)`, icon: Headphones },
            { id: 'traps' as const, label: `④ ⚠️ 口語 vs. 古典書面避坑對照 (${SPOKEN_VS_LITERARY_TRAPS.length} 組)`, icon: AlertTriangle },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className="px-3.5 py-1.5 rounded-full text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--success-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--emerald)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t text-[11.5px]" style={{ borderColor: 'var(--border-hairline)' }}>
          <span style={{ color: 'var(--text-muted)' }}>字體切換：</span>
          {TIBETAN_FONTS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFontKey(f.key)}
              className="px-2.5 py-0.5 rounded-md cursor-pointer"
              style={{
                backgroundColor: fontKey === f.key ? 'var(--accent-soft)' : 'transparent',
                color: fontKey === f.key ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${fontKey === f.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              {f.nameZh.split('（')[0]}
            </button>
          ))}
        </div>
      </div>

      {tab === 'vocab' && <SpokenVocabAndFlashcards fontCssClass={fontSpec.cssClass} />}

      {tab === 'dialogues' && (
        <div className="space-y-4">
          <div className="paper-card rounded-2xl p-4 space-y-2.5">
            <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
              選擇 Samuels 第 1–15 課情景對話：
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SPOKEN_DIALOGUES.map((d) => (
                <button
                  key={d.unitId}
                  type="button"
                  onClick={() => setDialogueUnit(d.unitId)}
                  className="px-2.5 py-1 rounded-lg text-[12px] cursor-pointer"
                  style={{
                    backgroundColor: dialogueUnit === d.unitId ? 'var(--success-soft)' : 'var(--bg-subtle)',
                    color: dialogueUnit === d.unitId ? 'var(--emerald)' : 'var(--text-secondary)',
                    border: `1px solid ${dialogueUnit === d.unitId ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                  }}
                >
                  U{d.unitNum}
                </button>
              ))}
            </div>
          </div>

          <SpokenDialogueCard unitId={dialogueUnit} fontCssClass={fontSpec.cssClass} />
          <UnitLhasaAudioPanel unitId={dialogueUnit} fontCssClass={fontSpec.cssClass} />

          {onOpenSpokenLesson && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => onOpenSpokenLesson(dialogueUnit)}
                className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>前往本課語法詳解與測驗 →</span>
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'mst_audio' && <MstFullAudioStudio fontCssClass={fontSpec.cssClass} />}

      {tab === 'traps' && (
        <div className="space-y-4">
          <div className="paper-card rounded-2xl p-4 space-y-3">
            <div className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--amber)' }}>為什麼這張表超重要？</strong> 許多同時學佛典古典藏文與拉薩口語的同學，容易在日常聊天裡脫口而出 `bdag`、`ci`、`rnams`、`shin tu`、`zas`、`smra`——這些詞在現代拉薩話裡**幾乎只存在於書面語**！下表幫你一次劃清語域界線：
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['all', '疑問詞', '代詞與虛詞', '核心名詞', '常用動詞', '副詞與連詞'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setTrapCat(c)}
                  className="px-3 py-1 rounded-full text-[12px] cursor-pointer"
                  style={{
                    backgroundColor: trapCat === c ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: trapCat === c ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${trapCat === c ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {c === 'all' ? `全部 (${SPOKEN_VS_LITERARY_TRAPS.length})` : c}
                </button>
              ))}
            </div>
          </div>

          <div
            className="rounded-2xl overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <table className="w-full border-collapse min-w-[720px] text-[13px]">
              <thead>
                <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-3">詞義</th>
                  <th className="text-left p-3">✓ 現代拉薩口語（ཁ་སྐད）</th>
                  <th className="text-left p-3">⚠️ 僅限古典書面語（ཡིག་སྐད）</th>
                  <th className="text-left p-3">語域辨異提醒</th>
                </tr>
              </thead>
              <tbody>
                {filteredTraps.map((tr) => (
                  <tr key={tr.id} className="border-b align-top" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-3 font-medium" style={{ color: 'var(--text-primary)' }}>
                      <div>{tr.meaningZh}</div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{tr.category}</div>
                    </td>
                    <td className="p-3 space-y-0.5">
                      <div className={`${fontSpec.cssClass} text-[20px]`} style={{ color: 'var(--emerald)' }}>
                        {tr.spokenTib}
                      </div>
                      <div className="font-mono text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                        {tr.spokenLhasa}
                      </div>
                    </td>
                    <td className="p-3 space-y-0.5">
                      <div className={`${fontSpec.cssClass} text-[19px]`} style={{ color: 'var(--amber)' }}>
                        {tr.literaryTib}
                      </div>
                      <div className="iast-text text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                        {tr.literaryWylie}
                      </div>
                    </td>
                    <td className="p-3 text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {tr.warningZh}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
