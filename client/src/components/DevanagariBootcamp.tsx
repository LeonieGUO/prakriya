import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Headphones,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  BOOTCAMP_STAGES,
  CONJUNCT_RULES,
  LINGUISTIC_PRIMER,
  MATRA_BASE_CONSONANTS,
  MATRA_SPECS,
  WORD_DECODE_DECK,
} from '../data/devanagari_bootcamp';
import { DEVANAGARI_AUDIO_MAP } from '../data/sanskrit_lessons_content';
import { readClearedBootcampStages, writeClearedBootcampStages } from '../utils/sanskritProgress';
import { VocalTractDiagram } from './VocalTractDiagram';

export function DevanagariBootcamp({
  initialStageIndex,
  playingDev,
  onPlayAudio,
  onStartLesson1,
  onOpenFullMatrix,
}: {
  initialStageIndex?: number;
  playingDev: string | null;
  onPlayAudio: (dev: string) => void;
  onStartLesson1?: () => void;
  onOpenFullMatrix?: () => void;
}) {
  const [clearedStages, setClearedStages] = useState<string[]>(readClearedBootcampStages);
  // Keep background paleography primer collapsed by default so learners land straight on Stage 1 audio
  const [primerOpen, setPrimerOpen] = useState<boolean>(false);
  const [stageIndex, setStageIndex] = useState<number>(() => {
    if (typeof initialStageIndex === 'number' && initialStageIndex >= 0 && initialStageIndex < BOOTCAMP_STAGES.length) {
      return initialStageIndex;
    }
    const cleared = new Set(readClearedBootcampStages());
    const nextIdx = BOOTCAMP_STAGES.findIndex((s) => !cleared.has(s.id));
    return nextIdx >= 0 ? nextIdx : 0;
  });
  const [phase, setPhase] = useState<'learn' | 'quiz'>('learn');
  const [selectedBaseIdx, setSelectedBaseIdx] = useState(0);
  const [activeMatraId, setActiveMatraId] = useState<string>('inherent');
  const [revealedWords, setRevealedWords] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    if (typeof initialStageIndex === 'number' && initialStageIndex >= 0 && initialStageIndex < BOOTCAMP_STAGES.length) {
      setStageIndex(initialStageIndex);
      setPhase('learn');
    }
  }, [initialStageIndex]);

  const clearedSet = useMemo(() => new Set(clearedStages), [clearedStages]);
  const stage = BOOTCAMP_STAGES[stageIndex] || BOOTCAMP_STAGES[0];
  const prevStage = stageIndex > 0 ? BOOTCAMP_STAGES[stageIndex - 1] : null;
  const nextStage = stageIndex < BOOTCAMP_STAGES.length - 1 ? BOOTCAMP_STAGES[stageIndex + 1] : null;

  const markStageCleared = (stageId: string) => {
    setClearedStages((prev) => {
      if (prev.includes(stageId)) return prev;
      const next = [...prev, stageId];
      writeClearedBootcampStages(next);
      return next;
    });
  };

  const goToStage = (idx: number) => {
    setStageIndex(idx);
    setPhase('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stageQuizTotal = stage.quizzes.length;
  const stageQuizAnswered = stage.quizzes.filter((q) => Boolean(quizAnswers[q.id])).length;
  const stageQuizCorrect = stage.quizzes.filter((q) => quizAnswers[q.id] === q.answer).length;
  const stageAllAnswered = stageQuizTotal > 0 && stageQuizAnswered === stageQuizTotal;

  useEffect(() => {
    if (stageAllAnswered && stageQuizCorrect >= Math.ceil(stageQuizTotal * 0.5)) {
      markStageCleared(stage.id);
    }
  }, [stageAllAnswered, stageQuizCorrect, stageQuizTotal, stage.id]);

  const progressPct = Math.round((clearedStages.length / BOOTCAMP_STAGES.length) * 100);
  const baseConsonant = MATRA_BASE_CONSONANTS[selectedBaseIdx] || MATRA_BASE_CONSONANTS[0];

  const resetStageQuiz = () => {
    setQuizAnswers((prev) => {
      const copy = { ...prev };
      for (const q of stage.quizzes) delete copy[q.id];
      return copy;
    });
  };

  const allWordsRevealed = WORD_DECODE_DECK.every((w) => revealedWords[w.id]);
  const toggleAllWords = () => {
    if (allWordsRevealed) {
      setRevealedWords({});
    } else {
      const next: Record<string, boolean> = {};
      for (const w of WORD_DECODE_DECK) next[w.id] = true;
      setRevealedWords(next);
    }
  };

  return (
    <div className="space-y-6 apple-enter">
      {/* Collapsible Linguistic & Paleographic Foundation Primer */}
      <div className="apple-group-list">
        <button
          type="button"
          onClick={() => setPrimerOpen((v) => !v)}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-left cursor-pointer bg-transparent border-0 pressable"
        >
          <div className="flex items-start gap-3 min-w-0">
            <div
              className="w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                文字學與語音學概說：天城體的起源、演變與結構
              </div>
              <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                婆羅米文演化譜系 · 阿拉姆文幾何淵源與語音派生 · 平頭蘆葦筆頂線（śirorekhā）與書寫載體
              </div>
            </div>
          </div>
          <ChevronDown
            className="w-4 h-4 shrink-0"
            style={{
              color: 'var(--text-muted)',
              transform: primerOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 200ms var(--ease-out)',
            }}
          />
        </button>

        {primerOpen && (
          <div
            className="step-reveal px-5 sm:px-6 pb-6 pt-4 border-t space-y-6"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {/* 1. Evolution Chain */}
            <div className="space-y-2.5">
              <div className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                一、文字演變譜系（非象形造字，而承自婆羅米文之系統再造）
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {LINGUISTIC_PRIMER.evolutionChain.map((ev, i) => (
                  <div
                    key={ev.nameEn}
                    className="rounded-2xl p-3.5 space-y-1"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      <span>0{i + 1} · {ev.nameEn}</span>
                      <span>{ev.era}</span>
                    </div>
                    <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {ev.nameZh}
                    </div>
                    <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {ev.noteZh}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Rare Semitic Geometric Cognates & Brahmi Geometric Derivations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <div className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                  二、學界公認度較高之西北閃米特幾何遠親（Bühler / Salomon / Falk）
                </div>
                <div className="space-y-2">
                  {LINGUISTIC_PRIMER.semiticCognates.map((c) => (
                    <div
                      key={c.dev}
                      className="rounded-2xl px-3.5 py-2.5 flex items-start gap-3"
                      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                    >
                      <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                        <span className="devanagari-text text-[22px] leading-none" style={{ color: 'var(--accent)' }} lang="sa">
                          {c.dev}
                        </span>
                        <span className="text-[11px] opacity-50">←</span>
                        <span
                          className="brahmi-glyph text-[18px] leading-none px-1.5 py-0.5 rounded-md"
                          style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-hairline)', color: 'var(--text-primary)' }}
                          title={c.brahmi === '𑀩' ? 'Brāhmī ba（U+11029）：字形本身即為封閉正方框，非缺字' : `婆羅米古形 Brāhmī: ${c.brahmi}`}
                        >
                          {c.brahmi}
                        </span>
                      </div>
                      <div className="min-w-0 text-[12px] leading-relaxed">
                        <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                          {c.iast} ← 阿拉姆／腓尼基 <span className="iast-text">{c.semitic}</span>
                        </div>
                        <div style={{ color: 'var(--text-secondary)' }}>{c.noteZh}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                  三、婆羅米文的幾何派生規律（鏡像、閉合與加筆）
                </div>
                <div className="space-y-2">
                  {LINGUISTIC_PRIMER.geometricDerivations.map((gd) => (
                    <div
                      key={gd.pair}
                      className="rounded-2xl px-3.5 py-2.5 space-y-1"
                      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                    >
                      <div className="flex items-center justify-between gap-2 text-[12.5px]">
                        <span className="brahmi-glyph font-medium" style={{ color: 'var(--text-primary)' }}>{gd.pair}</span>
                        <span className="devanagari-text text-[17px]" style={{ color: 'var(--accent)' }} lang="sa">
                          {gd.devPair}
                        </span>
                      </div>
                      <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {gd.logicZh}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Materiality & Ductus */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {LINGUISTIC_PRIMER.materialityPoints.map((mp) => (
                <div
                  key={mp.titleZh}
                  className="rounded-2xl p-4 space-y-1.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {mp.titleZh}
                  </div>
                  <p className="text-[12px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {mp.bodyZh}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Top 7-Stage Progress Tracker */}
      <div className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
              天城體文字與語音入門（共 7 單元）· 婆羅米字源 · 傳統語音學 · 構字規律
            </div>
            <div className="text-[13.5px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
              目前進度：<strong style={{ color: 'var(--text-primary)' }}>{clearedStages.length} / {BOOTCAMP_STAGES.length} 單元</strong>（{progressPct}%）
            </div>
          </div>
          {onOpenFullMatrix && (
            <button
              type="button"
              onClick={onOpenFullMatrix}
              className="ghost-btn px-3 py-1.5 text-[12px] font-medium cursor-pointer"
            >
              查閱 46 字母總表 →
            </button>
          )}
        </div>

        {/* Hairline 3px Progress Track */}
        <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.max(progressPct, clearedStages.length > 0 ? 5 : 0)}%`,
              backgroundColor: 'var(--accent)',
              transition: 'width 320ms var(--ease-out)',
            }}
          />
        </div>

        {/* 7 Stage Pills */}
        <div className="apple-segmented inline-flex items-center gap-0.5 max-w-full overflow-x-auto">
          {BOOTCAMP_STAGES.map((st, idx) => {
            const active = idx === stageIndex;
            const done = clearedSet.has(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => goToStage(idx)}
                data-active={active}
                className="apple-segmented-item inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium cursor-pointer whitespace-nowrap"
              >
                <span
                  className="w-4 h-4 rounded-full inline-flex items-center justify-center text-[10px] font-semibold tabular-nums shrink-0"
                  style={{
                    backgroundColor: active
                      ? 'var(--primary-bg)'
                      : done
                        ? 'var(--success-soft)'
                        : 'var(--bg-subtle)',
                    color: active
                      ? 'var(--primary-fg)'
                      : done
                        ? 'var(--emerald)'
                        : 'var(--text-muted)',
                  }}
                >
                  {done && !active ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : st.num}
                </span>
                <span>{st.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Header + Learn / Quiz Phase Switch */}
      <div className="paper-card rounded-[22px] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-[12px] tabular-nums">
            <span
              className="font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              第 {stage.num} / {BOOTCAMP_STAGES.length} 單元
            </span>
            <span style={{ color: 'var(--text-muted)' }}>約 {stage.estimatedMin} 分鐘</span>
            {clearedSet.has(stage.id) && (
              <span
                className="inline-flex items-center gap-1 font-medium px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>已完成</span>
              </span>
            )}
          </div>

          <div className="apple-segmented inline-flex items-center text-[12.5px]">
            <button
              type="button"
              onClick={() => setPhase('learn')}
              data-active={phase === 'learn'}
              className="apple-segmented-item px-3.5 py-1 font-medium cursor-pointer"
            >
              A. 講解與發音
            </button>
            <button
              type="button"
              onClick={() => setPhase('quiz')}
              data-active={phase === 'quiz'}
              className="apple-segmented-item px-3.5 py-1 font-medium cursor-pointer tabular-nums"
            >
              B. 單元練習（{stageQuizAnswered}/{stageQuizTotal}）
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <h2 className="apple-heading text-[22px] sm:text-[26px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            {stage.titleZh}
          </h2>
          <p className="text-[14px] m-0 leading-relaxed prose-measure" style={{ color: 'var(--text-secondary)' }}>
            {stage.subtitleZh}
          </p>
        </div>

        {/* Key Memory Tip Callout */}
        <div
          className="rounded-2xl px-4 py-3.5 flex items-start gap-3"
          style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
        >
          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
          <div className="space-y-0.5 text-[13px] leading-relaxed">
            <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {stage.keyTipTitleZh}
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>{stage.keyTipBodyZh}</div>
          </div>
        </div>
      </div>

      {/* ===================== PHASE A: LEARN ===================== */}
      {phase === 'learn' && (
        <div key={`${stage.id}-learn`} className="space-y-6 step-reveal">
          {/* Oral Anatomy Map (Stage 2) */}
          {stage.showAnatomyMap && (
            <section className="paper-card rounded-[20px] p-5 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="apple-heading text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  傳統語音學（Śikṣā）五處發音部位（由喉至唇）
                </h3>
                <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                  塞音五組的排列次序，即對應發音部位由口腔後部依次前移
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {LINGUISTIC_PRIMER.oralAnatomyOrder.map((a) => (
                  <div
                    key={a.skt}
                    className="rounded-2xl p-3 space-y-1"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="flex items-center justify-between text-[11px] tabular-nums">
                      <span className="font-semibold" style={{ color: 'var(--accent)' }}>{a.idx}. {a.zh}</span>
                    </div>
                    <div className="iast-text text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                      {a.skt}
                    </div>
                    <div className="devanagari-text text-[14px]" style={{ color: 'var(--text-primary)' }} lang="sa">
                      {a.range}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      {a.cue}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* KIND 1: LETTER CHUNKS WITH AUDIO, BRĀHMĪ ANCESTOR & DUCTUS NOTES */}
          {stage.kind === 'letters' && stage.letterGroups && (
            <>
              {stage.letterGroups.map((group) => (
                <section key={group.titleZh} className="space-y-3">
                  <div className="px-1">
                    <h3 className="apple-heading text-[16.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {group.titleZh}
                    </h3>
                    <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {group.noteZh} · 點擊任一張卡片播放真人發音
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {group.letters.map((item) => {
                      const hasAudio = Boolean(DEVANAGARI_AUDIO_MAP[item.dev]);
                      const isPlaying = playingDev === item.dev;
                      return (
                        <button
                          key={item.dev}
                          type="button"
                          onClick={() => hasAudio && onPlayAudio(item.dev)}
                          className="pressable paper-card rounded-[18px] p-4 text-left cursor-pointer flex items-start gap-3.5"
                          style={
                            isPlaying
                              ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }
                              : undefined
                          }
                        >
                          <div
                            className="w-16 rounded-2xl py-2.5 flex flex-col items-center justify-center gap-1 shrink-0"
                            style={{ backgroundColor: 'var(--bg-subtle)' }}
                          >
                            <span
                              className="devanagari-text text-[34px] leading-none"
                              style={{ color: isPlaying ? 'var(--accent)' : 'var(--text-primary)' }}
                              lang="sa"
                            >
                              {item.dev}
                            </span>
                            <span
                              className="brahmi-glyph text-[13px] leading-none opacity-80"
                              title={item.brahmi === '𑀩' ? 'Brāhmī ba（U+11029）：字形本身即為封閉方框，非缺字！' : `婆羅米古形 Brāhmī: ${item.brahmi}`}
                              style={{ color: 'var(--text-muted)' }}
                            >
                              ← {item.brahmi}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-baseline gap-1.5 flex-wrap">
                                <span className="iast-text text-[17px] font-semibold" style={{ color: 'var(--accent)' }}>
                                  {item.iast}
                                </span>
                                <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                  /{item.ipa}/
                                </span>
                                <span className="iast-text text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                  · {item.sanskritName}
                                </span>
                              </div>
                              {hasAudio && (
                                <Volume2
                                  className={`w-4 h-4 shrink-0 ${isPlaying ? 'animate-pulse' : ''}`}
                                  style={{ color: isPlaying ? 'var(--accent)' : 'var(--text-muted)' }}
                                />
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                              <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                                {item.groupTag} · {item.soundCueZh}
                              </span>
                            </div>

                            <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              {item.paleoNoteZh}
                            </div>

                            <div className="pt-0.5">
                              <span
                                className="inline-block text-[10.5px] px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: item.hasRightDanda ? 'var(--bg-subtle)' : 'var(--accent-soft)',
                                  color: item.hasRightDanda ? 'var(--text-muted)' : 'var(--accent)',
                                }}
                              >
                                {item.hasRightDanda ? '有右直柱（合字去柱橫接）' : '無右直柱（合字上下疊／特形）'}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}

              {/* Minimal-Pair Listening Contrast Widget */}
              {stage.minimalPairs?.map((mp) => (
                <section key={mp.titleZh} className="paper-card rounded-[20px] p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Headphones className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <h3 className="apple-heading text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {mp.titleZh}
                    </h3>
                  </div>
                  <p className="text-[12.5px] m-0" style={{ color: 'var(--text-muted)' }}>
                    {mp.tipZh}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {mp.items.map((it) => {
                      const isPlaying = playingDev === it.dev;
                      return (
                        <button
                          key={it.dev}
                          type="button"
                          onClick={() => onPlayAudio(it.dev)}
                          className="pressable rounded-2xl px-4 py-2.5 inline-flex items-center gap-2.5 cursor-pointer"
                          style={{
                            backgroundColor: isPlaying ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                            border: `1px solid ${isPlaying ? 'var(--accent)' : 'var(--border-hairline)'}`,
                          }}
                        >
                          <Volume2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                          <span className="devanagari-text text-[22px] leading-none" style={{ color: 'var(--text-primary)' }} lang="sa">
                            {it.dev}
                          </span>
                          <span className="iast-text text-[14px] font-semibold" style={{ color: 'var(--accent)' }}>
                            {it.iast}
                          </span>
                          <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                            {it.labelZh}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}

              {/* Confusable Pairs Visual Diff Widget (Stage 4) */}
              {stage.confusablePairs && (
                <section className="space-y-3">
                  <div className="px-1 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" style={{ color: 'var(--amber)' }} />
                    <h3 className="apple-heading text-[16.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      常見易混字形對照辨析
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
                    {stage.confusablePairs.map((cp) => (
                      <div key={cp.titleZh} className="paper-card rounded-[18px] p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {cp.titleZh}
                          </div>
                          <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {cp.diffZh}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {cp.items.map((it) => {
                            const playable = Boolean(DEVANAGARI_AUDIO_MAP[it.dev]);
                            return (
                              <button
                                key={it.dev}
                                type="button"
                                onClick={() => playable && onPlayAudio(it.dev)}
                                className="pressable rounded-xl p-2.5 text-center cursor-pointer space-y-0.5"
                                style={{
                                  backgroundColor: 'var(--bg-subtle)',
                                  border: '1px solid var(--border-hairline)',
                                }}
                              >
                                <div className="devanagari-text text-[30px] leading-tight" style={{ color: 'var(--text-primary)' }} lang="sa">
                                  {it.dev}
                                </div>
                                <div className="iast-text text-[13px] font-semibold" style={{ color: 'var(--accent)' }}>
                                  {it.iast}
                                </div>
                                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                  {it.cueZh}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

          {/* KIND 2: INTERACTIVE MATRA TRANSFORMER (STAGE 5) */}
          {stage.kind === 'matras' && (
            <section className="space-y-4">
              <div className="paper-card rounded-[20px] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="apple-heading text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      元音附標組合示範：任選一輔音，點擊任意附標卡片聆聽發音
                    </h3>
                    <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      點選下方不同輔音與 14 張附標卡片皆可即時播放發音並檢視帕尼尼聲道構型（基字採 UBC 真人錄音，附標音節採 Vāgdhenu 古典梵語班智達語音，依 1/2 音拍韻律校準）
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPlayAudio(baseConsonant.dev)}
                    className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    <span>聽基字 {baseConsonant.label}</span>
                  </button>
                </div>

                <div className="apple-segmented inline-flex flex-wrap items-center gap-0.5">
                  {MATRA_BASE_CONSONANTS.map((c, idx) => (
                    <button
                      key={c.dev}
                      type="button"
                      onClick={() => {
                        setSelectedBaseIdx(idx);
                        onPlayAudio(c.dev);
                      }}
                      data-active={idx === selectedBaseIdx}
                      className="apple-segmented-item px-3.5 py-1.5 text-[13px] font-medium cursor-pointer"
                    >
                      <span className="devanagari-text text-[16px] mr-1" lang="sa">{c.dev}</span>
                      <span className="iast-text text-[12px] opacity-80">{c.stem}a</span>
                    </button>
                  ))}
                </div>
              </div>

              {(() => {
                const activeMatra = MATRA_SPECS.find((m) => m.id === activeMatraId) || MATRA_SPECS[0];
                const activeDev = `${baseConsonant.dev}${activeMatra.sign}`;
                const activeIast =
                  activeMatra.id === 'halanta'
                    ? `${baseConsonant.stem}（示範尾音 a${baseConsonant.stem}）`
                    : `${baseConsonant.stem}${activeMatra.iast}`;
                return (
                  <VocalTractDiagram
                    dev={activeDev}
                    iast={activeIast}
                    playing={playingDev === activeDev}
                    onReplay={() => onPlayAudio(activeDev)}
                  />
                );
              })()}

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {MATRA_SPECS.map((m) => {
                  const combinedDev = `${baseConsonant.dev}${m.sign}`;
                  const combinedIast =
                    m.id === 'halanta'
                      ? `${baseConsonant.stem}（純輔音）`
                      : `${baseConsonant.stem}${m.iast}`;
                  const isPlaying = playingDev === combinedDev;
                  const isSelected = activeMatraId === m.id;
                  const resolvedAudioNote = m.audioNoteZh
                    ? m.audioNoteZh
                        .replace(/\{dev\}/g, combinedDev)
                        .replace(/\{baseDev\}/g, baseConsonant.dev)
                        .replace(/\{stem\}/g, baseConsonant.stem)
                    : null;
                  const demoBadge =
                    m.id === 'halanta'
                      ? `示範音：अ${combinedDev} (a${baseConsonant.stem})`
                      : m.id === 'ah'
                        ? `傳統回聲：${baseConsonant.stem}aḥᵃ`
                        : m.id === 'am'
                          ? `單獨收束：${baseConsonant.stem}am`
                          : null;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveMatraId(m.id);
                        onPlayAudio(combinedDev);
                      }}
                      className="group pressable paper-card rounded-[18px] p-4 space-y-2 text-left cursor-pointer transition-all"
                      style={
                        isPlaying || isSelected
                          ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }
                          : m.highlight
                            ? { borderColor: 'var(--border-accent)', backgroundColor: 'var(--accent-soft)' }
                            : undefined
                      }
                      title={`點擊播放 ${combinedDev} (${combinedIast}) 發音`}
                    >
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span style={{ color: m.highlight || isSelected ? 'var(--accent)' : 'var(--text-muted)' }}>
                          {m.positionZh}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="devanagari-text text-[14px] opacity-60" lang="sa">
                            {m.vowelDev}
                          </span>
                          <Volume2
                            className={`w-3.5 h-3.5 transition-opacity ${
                              isPlaying ? 'opacity-100 animate-pulse' : 'opacity-40 group-hover:opacity-100'
                            }`}
                            style={{ color: 'var(--accent)' }}
                          />
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2.5 py-1 flex-wrap">
                        <span className="devanagari-text text-[38px] leading-none" style={{ color: 'var(--text-primary)' }} lang="sa">
                          {combinedDev}
                        </span>
                        <span className="iast-text text-[16px] font-semibold" style={{ color: 'var(--accent)' }}>
                          {combinedIast}
                        </span>
                        {demoBadge && (
                          <span
                            className="text-[10.5px] font-medium px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                          >
                            {demoBadge}
                          </span>
                        )}
                      </div>

                      <div className="text-[12px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                        {m.cueZh}
                      </div>

                      {resolvedAudioNote && (
                        <div
                          className="text-[11.5px] leading-relaxed rounded-xl px-2.5 py-2 mt-1"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                            發音說明：
                          </span>
                          {resolvedAudioNote}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* KIND 3: FOUR GOLDEN CONJUNCT RULES (STAGE 6) */}
          {stage.kind === 'conjuncts' && (
            <div className="space-y-5">
              {CONJUNCT_RULES.map((rule) => (
                <section key={rule.id} className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        {rule.ruleNum}
                      </span>
                      <span
                        className="text-[11.5px] font-medium px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                      >
                        {rule.ratioBadge}
                      </span>
                    </div>
                    <h3 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {rule.titleZh}
                    </h3>
                    <p className="text-[13.5px] m-0 leading-relaxed prose-measure" style={{ color: 'var(--text-secondary)' }}>
                      {rule.summaryZh}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {rule.examples.map((ex) => (
                      <div
                        key={ex.result}
                        className="rounded-2xl p-4 space-y-2.5"
                        style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onPlayAudio(ex.result)}
                            className="flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer group"
                            title={`點擊播放合字 ${ex.result} (${ex.iast})`}
                          >
                            <span className="devanagari-text text-[18px]" style={{ color: 'var(--text-secondary)' }} lang="sa">
                              {ex.parts}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                            <span className="devanagari-text text-[28px] leading-none font-semibold" style={{ color: 'var(--accent)' }} lang="sa">
                              {ex.result}
                            </span>
                            <Volume2
                              className={`w-3.5 h-3.5 transition-opacity ${
                                playingDev === ex.result ? 'opacity-100 animate-pulse' : 'opacity-40 group-hover:opacity-100'
                              }`}
                              style={{ color: 'var(--accent)' }}
                            />
                          </button>
                          <span className="iast-text text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {ex.iast}
                          </span>
                        </div>

                        <div className="text-[12px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                          {ex.tipZh}
                        </div>

                        <button
                          type="button"
                          onClick={() => onPlayAudio(ex.wordDev)}
                          className="w-full pt-2 border-t flex items-center justify-between gap-2 text-[12px] bg-transparent border-x-0 border-b-0 px-0 cursor-pointer group"
                          style={{ borderColor: 'var(--border-hairline)' }}
                          title={`點擊播放例詞 ${ex.wordDev} (${ex.wordIast})`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <span className="devanagari-text text-[17px]" style={{ color: 'var(--text-primary)' }} lang="sa">
                              {ex.wordDev}
                            </span>
                            <Volume2
                              className={`w-3.5 h-3.5 transition-opacity ${
                                playingDev === ex.wordDev ? 'opacity-100 animate-pulse' : 'opacity-40 group-hover:opacity-100'
                              }`}
                              style={{ color: 'var(--emerald)' }}
                            />
                          </span>
                          <span style={{ color: 'var(--text-muted)' }}>
                            <span className="iast-text mr-1" style={{ color: 'var(--accent)' }}>{ex.wordIast}</span>
                            {ex.wordZh}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* KIND 4: 12 REAL-WORD X-RAY DECODER (STAGE 7) */}
          {stage.kind === 'words' && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  請先嘗試自行拼讀，再點擊卡片展開逐音節拆解：
                </div>
                <button
                  type="button"
                  onClick={toggleAllWords}
                  className="soft-cta px-3.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {allWordsRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{allWordsRevealed ? '隱藏拆解（供拼讀練習）' : '展開全部拆解'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 items-start">
                {WORD_DECODE_DECK.map((w) => {
                  const open = Boolean(revealedWords[w.id]);
                  const isWordPlaying = playingDev === w.dev;
                  return (
                    <div
                      key={w.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setRevealedWords((prev) => ({ ...prev, [w.id]: !prev[w.id] }))}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setRevealedWords((prev) => ({ ...prev, [w.id]: !prev[w.id] }));
                        }
                      }}
                      className="pressable paper-card rounded-[20px] p-5 text-left cursor-pointer space-y-3"
                      style={open || isWordPlaying ? { borderColor: 'var(--border-accent)' } : undefined}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                        >
                          {w.ruleTag}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPlayAudio(w.dev);
                            }}
                            className="soft-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                            title={`聆聽整詞 ${w.dev} (${w.iast})`}
                          >
                            <Volume2
                              className={`w-3.5 h-3.5 ${isWordPlaying ? 'animate-pulse' : ''}`}
                              style={{ color: 'var(--accent)' }}
                            />
                            <span>發音</span>
                          </button>
                          <span className="text-[11.5px]" style={{ color: 'var(--accent)' }}>
                            {open ? '收合' : '展開'}
                          </span>
                        </div>
                      </div>

                      <div className="text-center py-2">
                        <div className="devanagari-text text-[42px] leading-tight" style={{ color: 'var(--text-primary)' }} lang="sa">
                          {w.dev}
                        </div>
                      </div>

                      {open ? (
                        <div className="step-reveal space-y-2.5 pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="iast-text text-[18px] font-semibold" style={{ color: 'var(--accent)' }}>
                              {w.iast}
                            </span>
                            <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {w.meaningZh}
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            {w.syllables.map((sy, si) => (
                              <button
                                key={si}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onPlayAudio(sy.dev);
                                }}
                                className="w-full rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 text-[12px] border-0 cursor-pointer text-left"
                                style={{
                                  backgroundColor: playingDev === sy.dev ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                                }}
                                title={`點擊聆聽音節 ${sy.dev} (${sy.iast})`}
                              >
                                <span className="inline-flex items-center gap-1.5 shrink-0">
                                  <span className="devanagari-text text-[18px]" style={{ color: 'var(--text-primary)' }} lang="sa">
                                    {sy.dev}
                                  </span>
                                  <Volume2
                                    className={`w-3 h-3 ${playingDev === sy.dev ? 'animate-pulse' : 'opacity-50'}`}
                                    style={{ color: 'var(--accent)' }}
                                  />
                                </span>
                                <span className="flex-1 text-center" style={{ color: 'var(--text-secondary)' }}>
                                  {sy.breakdown}
                                </span>
                                <span className="iast-text font-semibold shrink-0" style={{ color: 'var(--accent)' }}>
                                  {sy.iast}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center text-[12px] pt-1" style={{ color: 'var(--text-muted)' }}>
                          點右上「發音」先聽讀音，點卡片核對逐音節拆解
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ===================== PHASE B: INSTANT MINI-QUIZ ===================== */}
      {phase === 'quiz' && (
        <div key={`${stage.id}-quiz`} className="space-y-4 step-reveal">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="text-[13.5px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
              本單元練習：已答 <strong style={{ color: 'var(--text-primary)' }}>{stageQuizAnswered} / {stageQuizTotal}</strong> 題
              {stageQuizAnswered > 0 && (
                <span className="ml-2" style={{ color: 'var(--emerald)' }}>
                  （答對 {stageQuizCorrect} 題）
                </span>
              )}
            </div>
            {stageQuizAnswered > 0 && (
              <button
                type="button"
                onClick={resetStageQuiz}
                className="soft-cta px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重新作答</span>
              </button>
            )}
          </div>

          {stage.quizzes.map((q, qi) => {
            const picked = quizAnswers[q.id];
            const isCorrect = picked === q.answer;
            return (
              <div key={q.id} className="paper-card rounded-[20px] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[14.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    <span className="tabular-nums font-semibold mr-2" style={{ color: 'var(--accent)' }}>
                      Q{qi + 1}.
                    </span>
                    {q.promptZh}
                  </div>
                  {q.mode === 'audio' && (
                    <span
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <Headphones className="w-3 h-3" />
                      <span>聽辨題</span>
                    </span>
                  )}
                </div>

                {q.stimulusDev && (
                  <div
                    className="devanagari-text text-[46px] leading-none px-5 py-3 rounded-2xl inline-block"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
                    lang="sa"
                  >
                    {q.stimulusDev}
                  </div>
                )}

                {q.mode === 'audio' && q.audioDev && (
                  <div>
                    <button
                      type="button"
                      onClick={() => onPlayAudio(q.audioDev!)}
                      className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Volume2 className={`w-4 h-4 ${playingDev === q.audioDev ? 'animate-pulse' : ''}`} />
                      <span>{playingDev === q.audioDev ? '正在播放發音⋯' : '播放發音'}</span>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    let bg = 'var(--bg-subtle)';
                    let border = 'var(--border-hairline)';
                    if (picked) {
                      if (opt.value === q.answer) {
                        bg = 'var(--success-soft)';
                        border = 'var(--success-border)';
                      } else if (opt.value === picked) {
                        bg = 'var(--vermilion-soft)';
                        border = 'var(--vermilion)';
                      }
                    }
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.value }));
                          if (DEVANAGARI_AUDIO_MAP[opt.value]) onPlayAudio(opt.value);
                        }}
                        className="pressable text-left rounded-2xl px-4 py-3 text-[15px] script-safe cursor-pointer"
                        style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <div
                    className="step-reveal rounded-2xl px-4 py-3 text-[13px] leading-relaxed"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    <strong style={{ color: isCorrect ? 'var(--emerald)' : 'var(--vermilion)' }}>
                      {isCorrect ? '✓ 正確' : `✗ 正解為 ${q.answer}`}
                    </strong>{' '}
                    — {q.explanationZh}
                  </div>
                )}
              </div>
            );
          })}

          {stageAllAnswered && (
            <div
              className="paper-card rounded-[20px] p-5 flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: 'var(--success-border)', backgroundColor: 'var(--success-soft)' }}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 shrink-0" style={{ color: 'var(--emerald)' }} />
                <div>
                  <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    第 {stage.num} 單元練習完成（答對 {stageQuizCorrect} / {stageQuizTotal} 題）
                  </div>
                  <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                    {stageQuizCorrect === stageQuizTotal
                      ? '全數答對，可進入下一單元。'
                      : '答錯之題可參閱上方解析並重新作答，或繼續下一單元。'}
                  </div>
                </div>
              </div>
              {nextStage ? (
                <button
                  type="button"
                  onClick={() => goToStage(stageIndex + 1)}
                  className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>進入第 {nextStage.num} 單元：{nextStage.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : onStartLesson1 ? (
                <button
                  type="button"
                  onClick={onStartLesson1}
                  className="pressable px-5 py-2.5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                  style={{ backgroundColor: 'var(--emerald)', color: 'var(--success-fg)' }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>完成全部 7 單元，開始梵語第 01 課</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          )}
        </div>
      )}

      {/* Sticky 1-Click Floating Flow Bar — Always Visible Without Scrolling */}
      <footer
        className="sticky bottom-3 z-20 paper-card rounded-[20px] px-4 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-2.5 shadow-lg backdrop-blur-md"
        style={{ borderColor: 'var(--border-accent)' }}
      >
        <div className="flex items-center gap-2">
          {prevStage ? (
            <button
              type="button"
              onClick={() => goToStage(stageIndex - 1)}
              className="soft-cta px-3.5 py-2 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>上一步：{prevStage.shortTitle}</span>
            </button>
          ) : (
            <span className="text-[12px] font-medium tabular-nums" style={{ color: 'var(--text-muted)' }}>
              第 1 / {BOOTCAMP_STAGES.length} 步
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {phase === 'learn' ? (
            <button
              type="button"
              onClick={() => {
                setPhase('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="soft-cta px-3.5 py-2 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>可選：做 {stageQuizTotal} 題小測</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPhase('learn');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="soft-cta px-3.5 py-2 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>回本步講解</span>
            </button>
          )}

          {nextStage ? (
            <button
              type="button"
              onClick={() => {
                markStageCleared(stage.id);
                goToStage(stageIndex + 1);
              }}
              className="primary-cta px-5 py-2 text-[13.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>下一步：第 {nextStage.num} 步 {nextStage.shortTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : onStartLesson1 ? (
            <button
              type="button"
              onClick={() => {
                markStageCleared(stage.id);
                onStartLesson1();
              }}
              className="pressable px-5 py-2 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: 'var(--emerald)', color: 'var(--success-fg)' }}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>完成 7 步入門，直達正課第 01 課</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      </footer>
    </div>
  );
}
