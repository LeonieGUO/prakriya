import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Compass,
  ExternalLink,
  Filter,
  GitBranch,
  HelpCircle,
  RefreshCw,
  Search,
  Sparkles,
  Volume2,
  Wand2,
  XCircle,
} from 'lucide-react';
import ieDataRaw from '../data/ie_comparative.json';
import lexiconData from '../data/sanskrit_lexicon.json';
import { playSanskritPronunciation } from '../utils/sanskritAudio';
import {
  IE_SOUND_LAWS,
  OPEN_IE_PROJECTS,
  PIE_DERIVATION_PRESETS,
  derivePieToSanskrit,
  type SoundLawId,
} from '../utils/ieSoundLaws';

export interface IECognateItem {
  language: string;
  fullLanguage: string;
  branch: string;
  branchZh: string;
  form: string;
  nativeScript: string;
  ipa: string;
  historical: boolean;
}

export interface IEComparativeEntry {
  id: string;
  parameterId: string;
  conceptEn: string;
  conceptZh: string;
  concepticonGloss: string;
  vedic: {
    form: string;
    devanagari: string;
    ipa: string;
    comment: string;
  };
  protoRoot: string;
  protoLanguage: string;
  cognateSetId: string;
  iecorUrl: string;
  justification: string;
  branches: string[];
  branchCount: number;
  totalCognateLanguages: number;
  soundLaws: SoundLawId[];
  cognates: IECognateItem[];
  lexiconIds: string[];
}

export const ALL_IE_ENTRIES = ieDataRaw.entries as IEComparativeEntry[];
export const IE_DATA_META = ieDataRaw.meta;

const LEXICON_BY_ID = new Map(
  (lexiconData.entries as Array<{ id: string; iast: string; devanagari: string; glossZh: string; unitIds: string[] }>).map(
    (e) => [e.id, e],
  ),
);

const BRANCH_OPTIONS: Array<{ key: string; label: string }> = [
  { key: 'all', label: '全部語支' },
  { key: 'multi5', label: '跨 5+ 語支核心詞' },
  { key: 'Anatolian', label: '安那托利亞（赫梯）' },
  { key: 'Tocharian', label: '吐火羅（絲路佛典）' },
  { key: 'Indo-Iranic', label: '印度-伊朗（阿維斯陀・巴利・于闐）' },
  { key: 'Hellenic', label: '古希臘語' },
  { key: 'Italic', label: '拉丁・義大利' },
  { key: 'Germanic', label: '日耳曼（哥德・英・德）' },
  { key: 'Balto-Slavic', label: '波羅的-斯拉夫' },
  { key: 'Celtic', label: '凱爾特' },
];

const LAW_LABEL_MAP = new Map<SoundLawId, string>(
  IE_SOUND_LAWS.map((l) => [l.id, l.nameZh.split('（')[0]]),
);

const PIE_SYMBOL_PAD = ['*k̑', '*g̑', '*g̑ʰ', '*kʷ', '*gʷ', '*gʷʰ', '*h₁', '*h₂', '*h₃', '*bʰ', '*dʰ', '*m̥', '*n̥', '*r̥', 'ē', 'ō'];

export function IEComparativeLab({
  scriptMode = 'both',
  initialEntryId,
  onJumpLexicon,
  onJumpSanskritUnit,
}: {
  scriptMode?: 'devanagari' | 'iast' | 'both';
  initialEntryId?: string;
  onJumpLexicon?: (unitId?: string) => void;
  onJumpSanskritUnit?: (unitId: string) => void;
}) {
  const [subTab, setSubTab] = useState<'cognates' | 'soundlaws' | 'projects'>('cognates');
  const [query, setQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState<string>('all');
  const [lawFilter, setLawFilter] = useState<SoundLawId | 'all'>('all');
  const [onlyLexLinked, setOnlyLexLinked] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(initialEntryId || ALL_IE_ENTRIES[0]?.id || '');

  // Quiz state inside Cognates Explorer
  const [quizActive, setQuizActive] = useState(false);
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  // Sound law simulator state
  const [pieInput, setPieInput] = useState<string>(PIE_DERIVATION_PRESETS[0].pie);
  const [highlightLawId, setHighlightLawId] = useState<SoundLawId | null>(null);
  const [playingVedic, setPlayingVedic] = useState<string | null>(null);

  const playVedic = (dev: string) => {
    const clean = dev.split(',')[0].replace(/-/g, '').trim();
    if (!clean) return;
    setPlayingVedic(clean);
    playSanskritPronunciation(clean, {
      onEnd: () => setPlayingVedic((cur) => (cur === clean ? null : cur)),
    });
  };

  useEffect(() => {
    if (initialEntryId) {
      setSubTab('cognates');
      setSelectedId(initialEntryId);
    }
  }, [initialEntryId]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_IE_ENTRIES.filter((entry) => {
      if (branchFilter === 'multi5' && entry.branchCount < 5) return false;
      if (branchFilter !== 'all' && branchFilter !== 'multi5' && !entry.branches.includes(branchFilter)) return false;
      if (lawFilter !== 'all' && !entry.soundLaws.includes(lawFilter)) return false;
      if (onlyLexLinked && entry.lexiconIds.length === 0) return false;
      if (!q) return true;
      const cogText = entry.cognates.map((c) => `${c.language} ${c.form} ${c.nativeScript}`).join(' ');
      const hay = `${entry.conceptZh} ${entry.conceptEn} ${entry.vedic.form} ${entry.vedic.devanagari} ${entry.protoRoot} ${entry.justification} ${cogText}`
        .normalize('NFD')
        .replace(/[\u0301\u0300\u0302]/g, '')
        .normalize('NFC')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, branchFilter, lawFilter, onlyLexLinked]);

  const activeEntry = useMemo(() => {
    return (
      filteredEntries.find((e) => e.id === selectedId) ||
      ALL_IE_ENTRIES.find((e) => e.id === selectedId) ||
      filteredEntries[0] ||
      ALL_IE_ENTRIES[0]
    );
  }, [filteredEntries, selectedId]);

  // Group cognates of activeEntry by IE branch
  const groupedCognates = useMemo(() => {
    if (!activeEntry) return [];
    const map = new Map<string, { branch: string; branchZh: string; items: IECognateItem[] }>();
    for (const c of activeEntry.cognates) {
      const existing = map.get(c.branch);
      if (existing) {
        existing.items.push(c);
      } else {
        map.set(c.branch, { branch: c.branch, branchZh: c.branchZh, items: [c] });
      }
    }
    return Array.from(map.values());
  }, [activeEntry]);

  // Build deterministic cognate recognition quiz question
  const quizPool = useMemo(
    () => ALL_IE_ENTRIES.filter((e) => e.branchCount >= 4 && e.protoRoot && e.cognates.some((c) => c.branch !== 'Indo-Iranic')),
    [],
  );

  const quizQuestion = useMemo(() => {
    if (quizPool.length < 4) return null;
    const targetIdx = (quizSeed * 17 + 3) % quizPool.length;
    const target = quizPool[targetIdx];
    const distractors: IEComparativeEntry[] = [];
    let step = 1;
    while (distractors.length < 3 && step < quizPool.length) {
      const cand = quizPool[(targetIdx + step * 11) % quizPool.length];
      if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
        distractors.push(cand);
      }
      step += 1;
    }
    const options = [target, ...distractors].sort((a, b) =>
      `${a.id}-${quizSeed}`.localeCompare(`${b.id}-${quizSeed}`),
    );
    const clues = target.cognates
      .filter((c) => c.branch !== 'Indo-Iranic')
      .slice(0, 5);
    return { target, options, clues };
  }, [quizPool, quizSeed]);

  const derivation = useMemo(() => derivePieToSanskrit(pieInput), [pieInput]);

  const jumpToLaw = (lawId: SoundLawId) => {
    setHighlightLawId(lawId);
    setSubTab('soundlaws');
  };

  const filterCognatesByLaw = (lawId: SoundLawId) => {
    setLawFilter(lawId);
    setBranchFilter('all');
    setQuery('');
    setSubTab('cognates');
  };

  return (
    <div className="space-y-6">
      {/* Banner / Intro */}
      <div className="paper-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              <GitBranch className="w-3.5 h-3.5" />
              <span>Indo-European Comparative Philology · IE-CoR v1.1 (CC BY 4.0)</span>
            </div>
            <h2
              className="text-xl sm:text-2xl font-semibold m-0"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              印歐歷史比較語言學實驗室（PIE ↔ 吠陀梵語）
            </h2>
            <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              離線整合德國馬普人類演化研究所（MPI-EVA）開源 <strong>IE-CoR v1.1</strong> 同源資料庫（{IE_DATA_META.totalEntries} 條吠陀梵語核心詞、{IE_DATA_META.pieRootCount} 條 PIE 構擬詞根、跨 10 大印歐語支），搭配 10 條印歐→梵語歷史音變律與互動推導模擬器，從歷史根源看懂梵語詞彙、連音與元音增強（Guṇa / Vṛddhi）。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2.5 py-1 rounded-full text-[11.5px] font-mono"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-hairline)' }}
            >
              {IE_DATA_META.multiBranchCount} 組跨語支同源詞
            </span>
            <span
              className="px-2.5 py-1 rounded-full text-[11.5px] font-mono"
              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)', border: '1px solid var(--success-border)' }}
            >
              {IE_DATA_META.lexiconLinkedCount} 條關聯梵語詞庫
            </span>
          </div>
        </div>

        {/* Sub-navigation pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {(
            [
              { key: 'cognates', label: `同源詞庫 · IE-CoR (${ALL_IE_ENTRIES.length})`, icon: GitBranch },
              { key: 'soundlaws', label: `音變律與模擬器 (${IE_SOUND_LAWS.length} 律)`, icon: Wand2 },
              { key: 'projects', label: `開源項目導覽 (${OPEN_IE_PROJECTS.length})`, icon: Compass },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = subTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSubTab(item.key)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== SUBTAB 1: IE-CoR COGNATE EXPLORER ==================== */}
      {subTab === 'cognates' && (
        <div className="space-y-5">
          {/* Quiz Toggle & Search Toolbar */}
          <div className="paper-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[230px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜尋中文詞義、英文、吠陀梵語（asthi / अस्थि）、PIE 詞根（*h₂ost）或希臘/拉丁/英語同源詞⋯"
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-[13.5px] outline-none"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                />
              </div>

              <button
                type="button"
                onClick={() => setOnlyLexLinked((v) => !v)}
                className="px-3 py-2 rounded-xl text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: onlyLexLinked ? 'var(--success-soft)' : 'var(--bg-subtle)',
                  color: onlyLexLinked ? 'var(--emerald)' : 'var(--text-secondary)',
                  border: `1px solid ${onlyLexLinked ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                }}
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>僅看課程詞彙關聯</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setQuizActive((v) => !v);
                  setQuizChoice(null);
                }}
                className="px-3.5 py-2 rounded-xl text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: quizActive ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: quizActive ? 'var(--accent)' : 'var(--text-primary)',
                  border: `1px solid ${quizActive ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                }}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{quizActive ? '關閉同源測驗' : '印歐同源辨識測驗'}</span>
              </button>
            </div>

            {/* Branch filter pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11.5px] inline-flex items-center gap-1 mr-1" style={{ color: 'var(--text-muted)' }}>
                <Filter className="w-3 h-3" />
                語支：
              </span>
              {BRANCH_OPTIONS.map((b) => (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setBranchFilter(b.key)}
                  className="px-2.5 py-1 rounded-lg text-[11.5px] cursor-pointer"
                  style={{
                    backgroundColor: branchFilter === b.key ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                    color: branchFilter === b.key ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${branchFilter === b.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {b.label}
                </button>
              ))}
            </div>

            {/* Sound law filter pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11.5px] inline-flex items-center gap-1 mr-1" style={{ color: 'var(--text-muted)' }}>
                <Sparkles className="w-3 h-3" />
                音變律：
              </span>
              <button
                type="button"
                onClick={() => setLawFilter('all')}
                className="px-2.5 py-1 rounded-lg text-[11.5px] cursor-pointer"
                style={{
                  backgroundColor: lawFilter === 'all' ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: lawFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${lawFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                全部音律
              </button>
              {IE_SOUND_LAWS.map((law) => (
                <button
                  key={law.id}
                  type="button"
                  onClick={() => setLawFilter(law.id)}
                  className="px-2.5 py-1 rounded-lg text-[11.5px] cursor-pointer"
                  style={{
                    backgroundColor: lawFilter === law.id ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                    color: lawFilter === law.id ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${lawFilter === law.id ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {law.nameZh.split('（')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Cognate Quiz Panel */}
          {quizActive && quizQuestion && (
            <div
              className="paper-card rounded-2xl p-5 space-y-4"
              style={{ borderColor: 'var(--border-accent)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="text-[11.5px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                    IE Cognate Recognition Quiz · 以印歐同源詞推導梵語
                  </div>
                  <h3 className="text-[16px] font-semibold m-0">
                    根據下列 PIE 構擬詞根與他語支同源詞，選出對應的吠陀梵語詞：
                  </h3>
                </div>
                <div className="flex items-center gap-3 text-[12.5px] font-mono" style={{ color: 'var(--text-secondary)' }}>
                  <span>
                    答對 {quizScore.correct} / {quizScore.total}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizSeed((s) => s + 1);
                      setQuizChoice(null);
                    }}
                    className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>下一題</span>
                  </button>
                </div>
              </div>

              <div
                className="rounded-xl p-4 space-y-2.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    PIE 詞根：
                  </span>
                  <span className="text-[18px] font-semibold font-mono" style={{ color: 'var(--accent)' }}>
                    {quizQuestion.target.protoRoot}
                  </span>
                  <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                    （詞義：{quizQuestion.target.conceptZh} / {quizQuestion.target.conceptEn}）
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quizQuestion.clues.map((c) => (
                    <span
                      key={`${c.fullLanguage}-${c.form}`}
                      className="px-2.5 py-1 rounded-lg text-[12.5px]"
                      style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                    >
                      <span style={{ color: 'var(--text-muted)' }}>{c.language}: </span>
                      <strong style={{ color: 'var(--text-primary)' }}>{c.form}</strong>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {quizQuestion.options.map((opt) => {
                  const picked = quizChoice === opt.id;
                  const isCorrect = opt.id === quizQuestion.target.id;
                  const revealed = quizChoice !== null;
                  let borderColor = 'var(--border-hairline)';
                  let bg = 'var(--bg-subtle)';
                  if (revealed && isCorrect) {
                    borderColor = 'var(--success-border)';
                    bg = 'var(--success-soft)';
                  } else if (revealed && picked && !isCorrect) {
                    borderColor = 'rgba(239, 68, 68, 0.45)';
                    bg = 'rgba(239, 68, 68, 0.1)';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => {
                        setQuizChoice(opt.id);
                        setQuizScore((prev) => ({
                          correct: prev.correct + (opt.id === quizQuestion.target.id ? 1 : 0),
                          total: prev.total + 1,
                        }));
                        setSelectedId(quizQuestion.target.id);
                      }}
                      className="rounded-xl p-3.5 text-left cursor-pointer flex items-center justify-between gap-3 transition-colors"
                      style={{ backgroundColor: bg, border: `1px solid ${borderColor}` }}
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          {scriptMode !== 'iast' && opt.vedic.devanagari && (
                            <span className="devanagari-text text-[18px]" lang="sa">
                              {opt.vedic.devanagari}
                            </span>
                          )}
                          <span className="iast-text text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {opt.vedic.form}
                          </span>
                        </div>
                        {revealed && (
                          <div className="text-[12px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                            {opt.conceptZh} ({opt.conceptEn}) · {opt.protoRoot}
                          </div>
                        )}
                      </div>
                      {revealed && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--emerald)' }} />}
                      {revealed && picked && !isCorrect && <XCircle className="w-5 h-5 shrink-0 text-red-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Split Master-Detail View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left List */}
            <div className="lg:col-span-5 paper-card rounded-2xl overflow-hidden">
              <div
                className="px-4 py-3 border-b flex items-center justify-between text-[12px]"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
              >
                <span>顯示 {filteredEntries.length} / {ALL_IE_ENTRIES.length} 條吠陀詞目</span>
                <span className="font-mono">按跨語支數排序</span>
              </div>
              <div className="max-h-[680px] overflow-y-auto divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {filteredEntries.length === 0 ? (
                  <div className="p-8 text-center text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
                    找不到符合篩選條件的印歐同源詞，請放寬關鍵字或切換篩選條件。
                  </div>
                ) : (
                  filteredEntries.map((item) => {
                    const isSelected = activeEntry?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="w-full px-4 py-3 text-left cursor-pointer transition-colors bg-transparent border-0 block"
                        style={{
                          backgroundColor: isSelected ? 'var(--bg-selected)' : 'transparent',
                          borderLeft: isSelected ? '3px solid var(--accent)' : '3px solid transparent',
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-2">
                              {scriptMode !== 'iast' && item.vedic.devanagari && (
                                <span className="devanagari-text text-[17px]" lang="sa" style={{ color: 'var(--text-primary)' }}>
                                  {item.vedic.devanagari}
                                </span>
                              )}
                              <span className="iast-text text-[14.5px] font-semibold" style={{ color: 'var(--accent)' }}>
                                {item.vedic.form}
                              </span>
                            </div>
                            <div className="text-[12.5px] mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>
                              {item.conceptZh} · <span className="opacity-80">{item.conceptEn}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0 space-y-1">
                            <div className="text-[11px] font-mono px-2 py-0.5 rounded-md" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                              {item.branchCount} 語支
                            </div>
                            {item.lexiconIds.length > 0 && (
                              <div className="text-[10.5px] font-mono" style={{ color: 'var(--emerald)' }}>
                                已關聯詞庫
                              </div>
                            )}
                          </div>
                        </div>
                        {item.protoRoot && (
                          <div className="text-[11.5px] font-mono mt-1 truncate" style={{ color: 'var(--text-muted)' }}>
                            {item.protoRoot}
                            {item.protoLanguage && item.protoLanguage !== 'Proto-Indo-European' ? ` (${item.protoLanguage})` : ''}
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Detail Panel */}
            {activeEntry && (
              <div className="lg:col-span-7 paper-card rounded-2xl p-5 sm:p-6 space-y-5">
                {/* Headword Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[12px]">
                      <span
                        className="px-2 py-0.5 rounded-md font-medium"
                        style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--accent)' }}
                      >
                        {activeEntry.conceptZh} · {activeEntry.conceptEn}
                      </span>
                      <span className="font-mono text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                        IE-CoR #{activeEntry.cognateSetId || activeEntry.parameterId} · {activeEntry.totalCognateLanguages} 種語言同源
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-3 pt-1">
                      {scriptMode !== 'iast' && activeEntry.vedic.devanagari && (
                        <span className="devanagari-text text-[28px] sm:text-[32px] leading-tight" lang="sa">
                          {activeEntry.vedic.devanagari}
                        </span>
                      )}
                      <span className="iast-text text-[22px] sm:text-[24px] font-semibold" style={{ color: 'var(--accent)' }}>
                        {activeEntry.vedic.form}
                      </span>
                      {activeEntry.vedic.devanagari && (
                        <button
                          type="button"
                          onClick={() => playVedic(activeEntry.vedic.devanagari)}
                          className="soft-cta px-2.5 py-1 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                          title="聆聽吠陀梵語發音"
                        >
                          <Volume2
                            className={`w-3.5 h-3.5 ${
                              playingVedic === activeEntry.vedic.devanagari.split(',')[0].replace(/-/g, '').trim()
                                ? 'animate-pulse'
                                : ''
                            }`}
                            style={{ color: 'var(--accent)' }}
                          />
                          <span>發音</span>
                        </button>
                      )}
                      {activeEntry.vedic.ipa && (
                        <span className="font-mono text-[13px]" style={{ color: 'var(--text-muted)' }}>
                          /{activeEntry.vedic.ipa}/
                        </span>
                      )}
                    </div>

                    {activeEntry.protoRoot && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-[13.5px]">
                        <span style={{ color: 'var(--text-muted)' }}>構擬詞根：</span>
                        <span
                          className="font-mono font-semibold px-2.5 py-0.5 rounded-lg"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
                        >
                          {activeEntry.protoRoot}
                        </span>
                        <span className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                          ({activeEntry.protoLanguage || 'Proto-Indo-European'})
                        </span>
                      </div>
                    )}
                  </div>

                  <a
                    href={activeEntry.iecorUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 no-underline shrink-0"
                  >
                    <span>IE-CoR 原檔</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Applicable Sound Laws */}
                {activeEntry.soundLaws.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11.5px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      涉及的歷史音變律（點擊查閱規則）
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeEntry.soundLaws.map((lawId) => (
                        <button
                          key={lawId}
                          type="button"
                          onClick={() => jumpToLaw(lawId)}
                          className="px-2.5 py-1 rounded-lg text-[12px] inline-flex items-center gap-1 cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--accent)',
                            border: '1px solid var(--border-accent)',
                          }}
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>{LAW_LABEL_MAP.get(lawId) || lawId}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Cross-branch Cognate Matrix */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      跨印歐語支同源詞對照（共 {activeEntry.branchCount} 大語支）
                    </div>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      ★ 古典／歷史語料優先展示
                    </span>
                  </div>

                  {groupedCognates.length === 0 ? (
                    <div
                      className="rounded-xl p-4 text-[13px]"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                    >
                      此詞在 IE-CoR 核心詞表中為吠陀／印度語支特有詞形（無其他主要語支直接同源詞）。
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {groupedCognates.map((grp) => (
                        <div
                          key={grp.branch}
                          className="rounded-xl p-3 space-y-2"
                          style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                              {grp.branchZh}
                            </span>
                            <span className="text-[10.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                              {grp.branch}
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            {grp.items.map((cog) => (
                              <div key={`${cog.fullLanguage}-${cog.form}`} className="flex items-baseline justify-between gap-2 text-[12.5px]">
                                <span className="shrink-0" style={{ color: 'var(--text-muted)' }}>
                                  {cog.historical ? '★ ' : ''}
                                  {cog.language}
                                </span>
                                <span className="text-right font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                                  {cog.form}
                                  {cog.nativeScript && cog.nativeScript !== cog.form && (
                                    <span className="ml-1.5 opacity-70 text-[12px]">({cog.nativeScript})</span>
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Etymological Justification from IE-CoR */}
                {activeEntry.justification && (
                  <div
                    className="rounded-xl p-4 space-y-1.5"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="text-[11.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      IE-CoR 學者詞源考證（EWAia / LIV² / NIL）
                    </div>
                    <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                      {activeEntry.justification}
                    </p>
                  </div>
                )}

                {/* Cross-linked Prakriyā Lexicon Entries */}
                {activeEntry.lexiconIds.length > 0 && (
                  <div
                    className="rounded-xl p-4 space-y-2.5"
                    style={{ backgroundColor: 'var(--success-soft)', border: '1px solid var(--success-border)' }}
                  >
                    <div className="text-[12px] font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--emerald)' }}>
                      <BookMarked className="w-3.5 h-3.5" />
                      <span>已關聯至 Prakriyā 梵語課程詞彙表</span>
                    </div>
                    <div className="space-y-2">
                      {activeEntry.lexiconIds.map((lid) => {
                        const lex = LEXICON_BY_ID.get(lid);
                        if (!lex) return null;
                        return (
                          <div
                            key={lid}
                            className="flex flex-wrap items-center justify-between gap-2 text-[13px] pt-1 border-t first:border-t-0 first:pt-0"
                            style={{ borderColor: 'var(--success-border)' }}
                          >
                            <div>
                              <span className="devanagari-text mr-2" lang="sa">{lex.devanagari}</span>
                              <strong className="iast-text">{lex.iast}</strong>
                              <span className="ml-2" style={{ color: 'var(--text-secondary)' }}>
                                {lex.glossZh}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              {lex.unitIds[0] && onJumpSanskritUnit && (
                                <button
                                  type="button"
                                  onClick={() => onJumpSanskritUnit(lex.unitIds[0])}
                                  className="soft-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <span>前往課堂 ({lex.unitIds[0].toUpperCase()})</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              )}
                              {onJumpLexicon && (
                                <button
                                  type="button"
                                  onClick={() => onJumpLexicon(lex.unitIds[0] || 'all')}
                                  className="soft-cta px-2.5 py-1 text-[11.5px] cursor-pointer"
                                >
                                  開啟詞彙表
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SUBTAB 2: SOUND LAWS & SIMULATOR ==================== */}
      {subTab === 'soundlaws' && (
        <div className="space-y-6">
          {/* Interactive PIE -> Sanskrit Simulator */}
          <div className="paper-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <div className="text-[11.5px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                Interactive Phonological Derivation · PIE → Proto-Indo-Iranian → Vedic Sanskrit
              </div>
              <h3 className="text-[18px] font-semibold m-0">
                PIE → 吠陀梵語歷史音變模擬器
              </h3>
              <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
                點擊下方經典原始印歐語構擬例詞，或自行輸入 PIE 詞形（支援 <code>h1/h2/h3</code>、<code>kw/gw</code>、<code>bh/dh/gh</code> 與符號鍵盤），逐步觀看喉音、Satəm、齶化律、元音合流、RUKI、巴托洛梅律與格拉斯曼律如何層層演變出梵語詞形。
              </p>
            </div>

            {/* Input + Symbol Pad */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={pieInput}
                  onChange={(e) => setPieInput(e.target.value)}
                  placeholder="輸入 PIE 構擬詞，例如 *ph₂tḗr 或 *kʷetwóres"
                  className="flex-1 min-w-[240px] px-3.5 py-2.5 rounded-xl text-[15px] font-mono outline-none"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-accent)',
                  }}
                />
                <div
                  className="px-4 py-2 rounded-xl flex items-baseline gap-3"
                  style={{ backgroundColor: 'var(--cta-bg)', border: '1px solid var(--border-accent)' }}
                >
                  <span className="text-[11.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    梵語結果 →
                  </span>
                  <span className="devanagari-text text-[22px]" lang="sa" style={{ color: 'var(--text-primary)' }}>
                    {derivation.finalDevanagari}
                  </span>
                  <span className="iast-text text-[17px] font-semibold" style={{ color: 'var(--accent)' }}>
                    {derivation.finalIast}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11.5px] mr-1" style={{ color: 'var(--text-muted)' }}>
                  PIE 符號快捷輸入：
                </span>
                {PIE_SYMBOL_PAD.map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setPieInput((prev) => `${prev}${sym.replace(/^\*/, '')}`)}
                    className="px-2 py-0.5 rounded-md text-[12px] font-mono cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    {sym.replace(/^\*/, '')}
                  </button>
                ))}
              </div>
            </div>

            {/* 18 Classical PIE Presets */}
            <div className="space-y-1.5">
              <div className="text-[11.5px] font-medium" style={{ color: 'var(--text-muted)' }}>
                經典印歐比較語詞範例（點擊立即演練）：
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PIE_DERIVATION_PRESETS.map((p) => {
                  const active = pieInput.trim() === p.pie;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPieInput(p.pie)}
                      className="px-2.5 py-1.5 rounded-lg text-[12px] cursor-pointer inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: active ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                        color: active ? 'var(--accent)' : 'var(--text-secondary)',
                        border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      <span className="font-mono font-medium">{p.pie}</span>
                      <span className="opacity-50">→</span>
                      <span className="iast-text">{p.attestedVedic}</span>
                      <span className="opacity-70">({p.glossZh})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step-by-step Derivation Trace */}
            <div className="space-y-2.5 pt-2">
              {derivation.matchedPreset && (
                <div
                  className="rounded-xl px-4 py-3 text-[13px] flex flex-wrap items-center justify-between gap-2"
                  style={{ backgroundColor: 'var(--success-soft)', border: '1px solid var(--success-border)' }}
                >
                  <div>
                    <strong style={{ color: 'var(--emerald)' }}>歷史對照：</strong>
                    <span style={{ color: 'var(--text-primary)' }}>{derivation.matchedPreset.cognates}</span>
                    <span className="ml-2" style={{ color: 'var(--text-secondary)' }}>
                      — {derivation.matchedPreset.noteZh}
                    </span>
                  </div>
                </div>
              )}

              {derivation.steps.length === 0 ? (
                <div className="text-[13px] p-3 rounded-xl" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                  此輸入形式未觸發顯著印歐→梵語規則變化，請試試含 <code>*k̑, *kʷ, *h₂, *m̥, *e, *o, *bʰ, *dʰ</code> 的構擬詞。
                </div>
              ) : (
                <ol className="m-0 p-0 list-none space-y-2">
                  {derivation.steps.map((st, idx) => (
                    <li
                      key={`${st.stage}-${idx}`}
                      className="rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                            {st.stage}
                          </span>
                          <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {st.ruleZh}
                          </span>
                        </div>
                        <p className="text-[12px] m-0" style={{ color: 'var(--text-secondary)' }}>
                          {st.explanationZh}
                        </p>
                      </div>
                      <div className="font-mono text-[13.5px] shrink-0 flex items-center gap-2">
                        <span style={{ color: 'var(--text-muted)' }}>{st.before}</span>
                        <ArrowRight className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                        <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                          {idx === derivation.steps.length - 1 ? st.after.replace(/^\*/, '') : st.after}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>

          {/* 10 Core Historical Sound Laws Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold m-0">
                學梵語必知：10 條印歐歷史比較核心音變律
              </h3>
              {highlightLawId && (
                <button
                  type="button"
                  onClick={() => setHighlightLawId(null)}
                  className="text-[12px] bg-transparent border-0 cursor-pointer underline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  清除高亮
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {IE_SOUND_LAWS.map((law) => {
                const isHighlighted = highlightLawId === law.id;
                const matchingCount = ALL_IE_ENTRIES.filter((e) => e.soundLaws.includes(law.id)).length;
                return (
                  <article
                    key={law.id}
                    className="paper-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                    style={{
                      borderColor: isHighlighted ? 'var(--accent)' : undefined,
                      boxShadow: isHighlighted ? '0 0 0 1px var(--accent)' : undefined,
                    }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            {law.stage} · {law.nameEn}
                          </div>
                          <h4 className="text-[15.5px] font-semibold m-0 mt-0.5" style={{ color: 'var(--text-primary)' }}>
                            {law.nameZh}
                          </h4>
                        </div>
                      </div>

                      <div
                        className="font-mono text-[12.5px] px-3 py-2 rounded-xl overflow-x-auto"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)', border: '1px solid var(--border-hairline)' }}
                      >
                        {law.formula}
                      </div>

                      <p className="text-[13px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                        {law.summaryZh}
                      </p>

                      <div
                        className="rounded-xl p-3 text-[12.5px] leading-relaxed"
                        style={{ backgroundColor: 'var(--success-soft)', border: '1px solid var(--success-border)', color: 'var(--text-primary)' }}
                      >
                        <strong style={{ color: 'var(--emerald)' }}>對學梵語的直接幫助：</strong>
                        {law.sanskritPayoffZh}
                      </div>

                      <div className="space-y-1.5 pt-1">
                        {law.examples.map((ex, i) => (
                          <div
                            key={i}
                            className="text-[12px] flex flex-wrap items-baseline justify-between gap-1.5 py-1 border-t"
                            style={{ borderColor: 'var(--border-hairline)' }}
                          >
                            <span>
                              <span className="font-mono" style={{ color: 'var(--text-muted)' }}>{ex.pie}</span>
                              <span className="mx-1.5 opacity-50">→</span>
                              <strong className="iast-text" style={{ color: 'var(--accent)' }}>{ex.sanskrit}</strong>
                              <span className="devanagari-text ml-1.5" lang="sa">{ex.devanagari}</span>
                              <span className="ml-1.5" style={{ color: 'var(--text-secondary)' }}>({ex.glossZh})</span>
                            </span>
                            <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                              {ex.cognates}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
                      <span className="text-[11.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        IE-CoR 例詞：{matchingCount} 條
                      </span>
                      <button
                        type="button"
                        onClick={() => filterCognatesByLaw(law.id)}
                        className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>篩選此音律同源詞</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUBTAB 3: OPEN-SOURCE IE PROJECTS DIRECTORY ==================== */}
      {subTab === 'projects' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OPEN_IE_PROJECTS.map((proj) => (
              <article key={proj.id} className="paper-card rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono"
                      style={{
                        backgroundColor: proj.statusInPrakriya === 'bundled' ? 'var(--success-soft)' : 'var(--bg-subtle)',
                        color: proj.statusInPrakriya === 'bundled' ? 'var(--emerald)' : 'var(--text-secondary)',
                        border: `1px solid ${proj.statusInPrakriya === 'bundled' ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      {proj.statusInPrakriya === 'bundled' ? '✓ 已離線整合至本平台' : '外部開源參考資源'}
                    </span>
                    <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      {proj.license}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {proj.name}
                    </h3>
                    <div className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {proj.organization}
                    </div>
                  </div>

                  <p className="text-[13px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                    {proj.descriptionZh}
                  </p>

                  <div
                    className="rounded-xl p-3 text-[12.5px] leading-relaxed"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)', color: 'var(--text-primary)' }}
                  >
                    <strong style={{ color: 'var(--accent)' }}>與梵語學習的結合：</strong>
                    {proj.sanskritValueZh}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 no-underline"
                  >
                    <span>專案網站</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 no-underline"
                    >
                      <span>GitHub 倉庫</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div
            className="paper-card rounded-2xl p-4 text-[12px] leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            <strong>學術引用與授權聲明（CC BY 4.0）：</strong>
            {IE_DATA_META.citation}
          </div>
        </div>
      )}
    </div>
  );
}
