import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Eye, EyeOff, Feather, Shuffle, Sparkles } from 'lucide-react';
import {
  SCRIBAL_CONTRACTIONS,
  TIBETAN_30_LETTERS,
  TIBETAN_CLUSTER_CARDS,
  TIBETAN_FONTS,
  TIBETAN_PRACTICE_PASSAGES,
  type TibetanFontKey,
} from '../data/tibetan_script_studio';

export function TibetanScriptStudioView({
  onBackToSyllabus,
  onStartClassicalLesson1,
  onStartSpokenLesson1,
}: {
  onBackToSyllabus?: () => void;
  onStartClassicalLesson1?: () => void;
  onStartSpokenLesson1?: () => void;
} = {}) {
  const [mode, setMode] = useState<'alphabet' | 'clusters' | 'quiz' | 'passages'>('alphabet');
  const [activeFont, setActiveFont] = useState<TibetanFontKey>('ume_betsu');
  const [selectedLetter, setSelectedLetter] = useState(TIBETAN_30_LETTERS[0]);
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [showUchenHint, setShowUchenHint] = useState(true);
  const [customText, setCustomText] = useState('');
  const [fontSize, setFontSize] = useState(32);

  // Blind calligraphic quiz state
  const [quizTargetFont, setQuizTargetFont] = useState<TibetanFontKey>('khyug');
  const [quizPool, setQuizPool] = useState<'letters' | 'clusters'>('letters');
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSeed, setQuizSeed] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });

  const switchMode = (next: 'alphabet' | 'clusters' | 'quiz' | 'passages') => {
    setMode(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fontSpec = TIBETAN_FONTS.find((f) => f.key === activeFont) || TIBETAN_FONTS[1];
  const quizFontSpec = TIBETAN_FONTS.find((f) => f.key === quizTargetFont) || TIBETAN_FONTS[3];

  const filteredClusters = useMemo(() => {
    if (tierFilter === 'all') return TIBETAN_CLUSTER_CARDS;
    return TIBETAN_CLUSTER_CARDS.filter((c) => c.tier === tierFilter);
  }, [tierFilter]);

  const quizItems = useMemo(() => {
    const base =
      quizPool === 'letters'
        ? TIBETAN_30_LETTERS.map((l) => ({
            tib: l.tib,
            wylie: l.wylie,
            sub: `拉薩音 ${l.lhasa} · ${l.tone === 'high' ? '高調' : '低調'}`,
            cue: quizTargetFont === 'khyug' ? l.khyugCueZh : l.umeCueZh,
          }))
        : TIBETAN_CLUSTER_CARDS.map((c) => ({
            tib: c.tib,
            wylie: c.wylie,
            sub: c.glossZh,
            cue: c.paleographyNoteZh,
          }));
    const arr = [...base];
    let s = quizSeed * 48271 + 17;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [quizPool, quizSeed, quizTargetFont]);

  const curQuiz = quizItems[quizIdx % Math.max(1, quizItems.length)];

  const quizOptions = useMemo(() => {
    if (!curQuiz) return [];
    const others = quizItems.filter((x) => x.tib !== curQuiz.tib).slice(0, 8);
    const out = [curQuiz];
    for (const o of others) {
      if (!out.some((x) => x.tib === o.tib)) out.push(o);
      if (out.length === 4) break;
    }
    return out.sort((a, b) => a.wylie.localeCompare(b.wylie));
  }, [curQuiz, quizItems]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="space-y-3 pb-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        {onBackToSyllabus && (
          <button
            type="button"
            onClick={onBackToSyllabus}
            className="text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回藏語學習路線</span>
          </button>
        )}

        <div>
          <div className="text-[11.5px] font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--tibetan)' }}>
            課前熱身（第 0 步）· 照著 ① → ② → ③ 學完就能進第 1 課
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold m-0" style={{ fontFamily: 'var(--font-editorial)' }}>
            藏文字母與書體教室
          </h1>
          <p className="text-[13px] mt-1 mb-0" style={{ color: 'var(--text-secondary)' }}>
            先點 30 個字母認識字形與拉薩讀音，再看音節拼合規則，做完小測驗就能開始讀藏文課文。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {[
            { key: 'alphabet' as const, label: '① 認 30 個字母與六體' },
            { key: 'clusters' as const, label: '② 學音節拼讀結構' },
            { key: 'quiz' as const, label: '③ 做書體認字測驗' },
          ].map((m) => {
            const active = mode === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => switchMode(m.key)}
                className="px-3.5 py-2 rounded-lg text-[13px] font-semibold cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--tibetan)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                }}
              >
                {m.label}
              </button>
            );
          })}

          <span className="h-5 w-px mx-1 hidden sm:inline-block" style={{ backgroundColor: 'var(--border-hairline)' }} />

          <button
            type="button"
            onClick={() => switchMode('passages')}
            className="px-3 py-2 rounded-lg text-[12.5px] font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: mode === 'passages' ? 'var(--tibetan-soft)' : 'transparent',
              color: mode === 'passages' ? 'var(--tibetan)' : 'var(--text-muted)',
              border: `1px solid ${mode === 'passages' ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
            }}
          >
            工具：書體轉換與縮寫表
          </button>
        </div>
      </div>

      {/* Mode 1: 30 Letters Multi-Script Matrix */}
      {mode === 'alphabet' && (
        <div className="space-y-5">
          {/* Font Selector Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] mr-1" style={{ color: 'var(--text-muted)' }}>
              主展示書體：
            </span>
            {TIBETAN_FONTS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFont(f.key)}
                className="px-3 py-1.5 rounded-lg text-[12px] cursor-pointer transition-colors"
                style={{
                  backgroundColor: activeFont === f.key ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: activeFont === f.key ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${activeFont === f.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {f.nameZh}
              </button>
            ))}
          </div>

          {/* Selected Letter 6-Script Anatomy Spotlight */}
          <div
            className="rounded-2xl p-5 sm:p-6 space-y-4"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[12px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                  {selectedLetter.row}
                </span>
                <span className="iast-text text-[18px] font-semibold">{selectedLetter.wylie}</span>
                <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  拉薩音 {selectedLetter.lhasa}（{selectedLetter.tone === 'high' ? '高調 High' : '低調 Low'}）
                </span>
              </div>
              <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                點擊下方任意字母即時切換六書體對比
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {TIBETAN_FONTS.map((f) => (
                <div
                  key={f.key}
                  className="rounded-xl p-3 text-center flex flex-col items-center justify-between gap-1"
                  style={{
                    backgroundColor: f.key === activeFont ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    border: `1px solid ${f.key === activeFont ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    {f.nameZh.split('（')[0]}
                  </div>
                  <div className={`${f.cssClass} text-[44px] leading-tight py-1`} style={{ color: 'var(--text-primary)' }}>
                    {selectedLetter.tib}
                  </div>
                  <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {f.wylie}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl p-3.5 text-[12.5px] leading-relaxed" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <strong style={{ color: 'var(--accent)' }}>烏梅體（Ume）識讀線索：</strong>
                <span style={{ color: 'var(--text-secondary)' }}>{selectedLetter.umeCueZh}</span>
              </div>
              <div className="rounded-xl p-3.5 text-[12.5px] leading-relaxed" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <strong style={{ color: 'var(--amber)' }}>丘伊行草（Khyug yig）辨異要訣：</strong>
                <span style={{ color: 'var(--text-secondary)' }}>{selectedLetter.khyugCueZh}</span>
              </div>
            </div>
          </div>

          {/* 30-Letter Interactive Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {TIBETAN_30_LETTERS.map((l) => {
              const active = l.tib === selectedLetter.tib;
              return (
                <button
                  key={l.tib}
                  type="button"
                  onClick={() => setSelectedLetter(l)}
                  className="rounded-xl p-2.5 flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-card)',
                    border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  <span className={`${fontSpec.cssClass} text-[30px] leading-tight`} style={{ color: 'var(--text-primary)' }}>
                    {l.tib}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="tib-uchen opacity-60">{l.tib}</span>
                    <span className="font-mono" style={{ color: 'var(--accent)' }}>
                      {l.wylie}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode 2: 7-Part Syllable Anatomy, Buddhist Terms & Old Tibetan */}
      {mode === 'clusters' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { key: 'all', label: '全部範例' },
                { key: 'buddhist_term', label: '佛典高頻詞' },
                { key: 'stacked', label: '七構件繁複合字' },
                { key: 'old_tibetan', label: '古藏語特徵 (Bialek 2026)' },
                { key: 'contraction', label: '寫本縮寫 (bskungs yig)' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTierFilter(t.key)}
                  className="px-3 py-1.5 rounded-lg text-[12px] cursor-pointer"
                  style={{
                    backgroundColor: tierFilter === t.key ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                    color: tierFilter === t.key ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${tierFilter === t.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowUchenHint((v) => !v)}
              className="ghost-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] cursor-pointer"
            >
              {showUchenHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showUchenHint ? '隱藏烏金楷體對照' : '顯示烏金楷體對照'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredClusters.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl p-4 sm:p-5 space-y-3"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <div className="text-[10px] mb-1" style={{ color: 'var(--text-muted)' }}>烏梅白簇 (Ume)</div>
                    <div className="tib-ume-betsu text-[26px]" style={{ color: 'var(--accent)' }}>{c.tib}</div>
                  </div>
                  <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <div className="text-[10px] mb-1" style={{ color: 'var(--text-muted)' }}>丘伊行草 (Khyug)</div>
                    <div className="tib-khyug text-[28px]" style={{ color: 'var(--text-primary)' }}>{c.tib}</div>
                  </div>
                  <div className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <div className="text-[10px] mb-1" style={{ color: 'var(--text-muted)' }}>烏金楷體 (Uchen)</div>
                    <div className={`tib-uchen text-[24px] transition-opacity ${showUchenHint ? 'opacity-100' : 'opacity-0 hover:opacity-100'}`}>
                      {c.tib}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                  <span className="iast-text font-semibold" style={{ color: 'var(--accent)' }}>
                    {c.wylie} · [{c.lhasa}]
                  </span>
                  <span style={{ color: 'var(--text-primary)' }}>
                    {c.glossZh} {c.sanskritEq ? `· 梵 ${c.sanskritEq}` : ''}
                  </span>
                </div>

                {/* 7-Part Syllable Anatomy Pills */}
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {c.anatomy.prefix && <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>前加: {c.anatomy.prefix}</span>}
                  {c.anatomy.super && <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>上加: {c.anatomy.super}</span>}
                  <span className="px-2 py-0.5 rounded font-semibold" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                    基字: {c.anatomy.root}
                  </span>
                  {c.anatomy.sub && <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>下加: {c.anatomy.sub}</span>}
                  {c.anatomy.vowel && <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>元音: {c.anatomy.vowel}</span>}
                  {c.anatomy.suffix && <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>後加: {c.anatomy.suffix}</span>}
                  {c.anatomy.postSuffix && <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--vermilion-soft)', color: 'var(--vermilion)' }}>再後加: {c.anatomy.postSuffix}</span>}
                </div>

                <p className="text-[12px] leading-relaxed m-0 pt-1.5 border-t" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                  {c.paleographyNoteZh}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mode 3: Blind Calligraphic Quiz (Ume / Khyug yig -> Uchen + Wylie) */}
      {mode === 'quiz' && curQuiz && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={quizTargetFont}
                onChange={(e) => {
                  setQuizTargetFont(e.target.value as TibetanFontKey);
                  setPicked(null);
                }}
                className="rounded-lg px-3 py-1.5 text-[12.5px] outline-none"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
              >
                <option value="ume_betsu">測驗字體：烏梅·白簇體 (Ume Betsu)</option>
                <option value="ume_tsuring">測驗字體：烏梅·長腳體 (Tshugs ring)</option>
                <option value="khyug">測驗字體：丘伊行草體 (Khyug yig)</option>
                <option value="drutsa">測驗字體：珠擦體 (Drutsa)</option>
                <option value="dunhuang">測驗字體：敦煌古寫本體</option>
              </select>

              <div className="apple-segmented inline-flex text-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setQuizPool('letters');
                    setQuizIdx(0);
                    setPicked(null);
                  }}
                  data-active={quizPool === 'letters'}
                  className="apple-segmented-item px-2.5 py-1 cursor-pointer"
                >
                  三十單字母
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuizPool('clusters');
                    setQuizIdx(0);
                    setPicked(null);
                  }}
                  data-active={quizPool === 'clusters'}
                  className="apple-segmented-item px-2.5 py-1 cursor-pointer"
                >
                  合字與佛典詞
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-[12.5px]">
              <span className="inline-flex items-center gap-1 font-mono" style={{ color: 'var(--emerald)' }}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                {score.ok} / {score.total}
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuizSeed((s) => s + 1);
                  setQuizIdx(0);
                  setPicked(null);
                }}
                className="ghost-btn px-2.5 py-1 text-[12px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>重洗</span>
              </button>
            </div>
          </div>

          <div
            className="rounded-2xl p-8 sm:p-10 text-center space-y-6"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}
          >
            <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
              請辨認以下 <strong style={{ color: 'var(--accent)' }}>{quizFontSpec.nameZh}</strong> 對應的標準烏金體與 Wylie 轉寫：
            </div>

            <div className={`${quizFontSpec.cssClass} text-[74px] sm:text-[88px] leading-tight py-2`} style={{ color: 'var(--text-primary)' }}>
              {curQuiz.tib}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {quizOptions.map((opt) => {
                const isRight = opt.tib === curQuiz.tib;
                const isPicked = picked === opt.tib;
                let bg = 'var(--bg-subtle)';
                let border = 'var(--border-hairline)';
                if (picked) {
                  if (isRight) {
                    bg = 'var(--success-soft)';
                    border = 'var(--success-border)';
                  } else if (isPicked) {
                    bg = 'var(--vermilion-soft)';
                    border = 'var(--vermilion)';
                  }
                }
                return (
                  <button
                    key={opt.tib}
                    type="button"
                    onClick={() => {
                      if (picked) return;
                      setPicked(opt.tib);
                      setScore((sc) => ({ ok: sc.ok + (isRight ? 1 : 0), total: sc.total + 1 }));
                    }}
                    className="rounded-xl p-3.5 flex flex-col items-center gap-1 cursor-pointer transition-all"
                    style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                  >
                    <span className="tib-uchen text-[28px] leading-snug">{opt.tib}</span>
                    <span className="iast-text text-[14px]" style={{ color: 'var(--accent)' }}>
                      {opt.wylie}
                    </span>
                  </button>
                );
              })}
            </div>

            {picked && (
              <div className="pt-4 border-t text-left space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[13px]">
                    <strong style={{ color: picked === curQuiz.tib ? 'var(--emerald)' : 'var(--vermilion)' }}>
                      {picked === curQuiz.tib ? '✓ 辨識成功！' : '✗ 正解：'}
                    </strong>{' '}
                    <span className="tib-uchen text-[18px]">{curQuiz.tib}</span> ({curQuiz.wylie}) — {curQuiz.sub}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPicked(null);
                      setQuizIdx((i) => i + 1);
                    }}
                    className="soft-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>下一題</span>
                  </button>
                </div>
                <div className="text-[12.5px] rounded-lg px-3 py-2" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                  <strong>古文字辨識提示：</strong>
                  {curQuiz.cue}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mode 4: Scribal Contractions & Live Multi-Script Passage Sandbox */}
      {mode === 'passages' && (
        <div className="space-y-5">
          {/* Font & Size Control Bar */}
          <div
            className="rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex flex-wrap gap-1.5">
              {TIBETAN_FONTS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFont(f.key)}
                  className="px-2.5 py-1.5 rounded-lg text-[12px] cursor-pointer"
                  style={{
                    backgroundColor: activeFont === f.key ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                    color: activeFont === f.key ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${activeFont === f.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {f.nameZh.split('（')[0]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
              <span>字級 {fontSize}px</span>
              <input
                type="range"
                min={22}
                max={48}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Custom Tibetan Text Sandbox */}
          <div
            className="rounded-2xl p-5 space-y-3"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex items-center gap-2 text-[13.5px] font-semibold">
              <Feather className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>藏文書體轉換（輸入藏文以對照烏金、烏梅、丘伊行草等字體）</span>
            </div>
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="在此貼上藏文 Unicode（例如：བཀྲ་ཤིས་བདེ་ལེགས། ཕུན་སུམ་ཚོགས།）"
              className="w-full rounded-xl px-3.5 py-2 text-[15px] tib-uchen outline-none"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)' }}
            />
            {customText.trim() && (
              <div className="rounded-xl p-4" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <div className={fontSpec.cssClass} style={{ fontSize: `${fontSize}px`, color: 'var(--text-primary)' }}>
                  {customText}
                </div>
              </div>
            )}
          </div>

          {/* Curated Practice Passages */}
          <div className="space-y-3.5">
            {TIBETAN_PRACTICE_PASSAGES.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl p-5 space-y-3"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[14px] font-semibold flex items-center gap-2">
                    <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <span>{p.titleZh}</span>
                  </div>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {p.source}
                  </span>
                </div>

                <div
                  className={`rounded-xl p-4 ${fontSpec.cssClass}`}
                  style={{ backgroundColor: 'var(--bg-subtle)', fontSize: `${fontSize}px`, color: 'var(--text-primary)' }}
                >
                  {p.tibetan}
                </div>

                <div className="space-y-1 text-[12.5px]">
                  <div className="iast-text" style={{ color: 'var(--accent)' }}>{p.wylie}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{p.translationZh}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Essential Scribal Contractions Table */}
          <div
            className="rounded-2xl p-5 space-y-3"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <h3 className="text-[15px] font-semibold m-0">寫本縮寫字表（bskungs yig / བསྐུངས་ཡིག）</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {SCRIBAL_CONTRACTIONS.map((sc) => (
                <div
                  key={sc.short}
                  className="rounded-xl p-3 space-y-1"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={`${fontSpec.cssClass} text-[24px]`} style={{ color: 'var(--accent)' }}>
                      {sc.short}
                    </span>
                    <span className="tib-uchen text-[16px]" style={{ color: 'var(--text-primary)' }}>
                      ← {sc.full}
                    </span>
                  </div>
                  <div className="iast-text text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                    {sc.wylie}
                  </div>
                  <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {sc.zh}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Foolproof Guided Next-Step Footer */}
      <footer
        className="paper-card rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
        style={{ borderColor: mode === 'quiz' ? 'var(--success-border)' : 'rgba(103, 178, 214, 0.45)' }}
      >
        <div>
          {mode === 'clusters' ? (
            <button
              type="button"
              onClick={() => switchMode('alphabet')}
              className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>上一步：① 認 30 個字母</span>
            </button>
          ) : mode === 'quiz' ? (
            <button
              type="button"
              onClick={() => switchMode('clusters')}
              className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>上一步：② 學音節拼讀結構</span>
            </button>
          ) : onBackToSyllabus ? (
            <button
              type="button"
              onClick={onBackToSyllabus}
              className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回藏語學習路線</span>
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === 'alphabet' && (
            <>
              {onStartClassicalLesson1 && (
                <button
                  type="button"
                  onClick={onStartClassicalLesson1}
                  className="ghost-btn px-3.5 py-2 text-[12.5px] font-medium cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  已認得字母，直接進古典第 1 課
                </button>
              )}
              <button
                type="button"
                onClick={() => switchMode('clusters')}
                className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }}
              >
                <span>下一步：② 學音節拼讀結構</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {mode === 'clusters' && (
            <button
              type="button"
              onClick={() => switchMode('quiz')}
              className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }}
            >
              <span>下一步：③ 做書體認字測驗</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {(mode === 'quiz' || mode === 'passages') && (
            <>
              {onStartSpokenLesson1 && (
                <button
                  type="button"
                  onClick={onStartSpokenLesson1}
                  className="ghost-btn px-3.5 py-2 text-[12.5px] font-medium cursor-pointer"
                  style={{ border: '1px solid var(--success-border)', color: 'var(--emerald)' }}
                >
                  或學拉薩口語第 1 課 →
                </button>
              )}
              {onStartClassicalLesson1 && (
                <button
                  type="button"
                  onClick={onStartClassicalLesson1}
                  className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>學完字母了！開始古典藏語第 01 課</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
