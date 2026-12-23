import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Eye, EyeOff, RotateCcw, Shuffle, Sparkles, Volume2 } from 'lucide-react';
import vrddhiData from '../data/devanagari_cards.json';
import {
  DEVANAGARI_AUDIO_MAP,
  PHONOLOGY_COLUMNS,
  PHONOLOGY_MATRIX,
  SVARA_PHONOLOGY_ROWS,
  VOWEL_GRADATION_TABLE,
} from '../data/sanskrit_lessons_content';
import { assetUrl } from '../utils/assetUrl';
import { TransliteratorLab } from './TransliteratorLab';

export type DevanagariSubTab = 'matrix' | 'cards' | 'quiz' | 'translit';

interface VrddhiCard {
  id: string;
  devanagari: string;
  iso15919: string;
  iast: string;
  ipa: string;
  tags: string[];
}

const ALL_CARDS = (vrddhiData.cards || []) as VrddhiCard[];

const TAG_FILTERS = [
  { key: 'all', label: '全部卡片 (471)' },
  { key: 'independent-vowel', label: '獨立元音 (14)' },
  { key: 'inherent-vowel', label: '單音節含 a (127)' },
  { key: 'vowel-marker', label: '元音附標 Mātrā (330)' },
  { key: 'complex-consonant::r-before', label: '前置 r · Repha (27)' },
  { key: 'complex-consonant::r-after', label: '後置 r · Rakāra (24)' },
  { key: 'complex-consonant::nasal-stop', label: '鼻音合字 (20)' },
  { key: 'complex-consonant::double-consonant', label: '疊音合字 (23)' },
];

export function DevanagariLabView({
  initialSubTab = 'matrix',
  onBackToSyllabus,
  onStartLesson1,
}: {
  initialSubTab?: DevanagariSubTab;
  onBackToSyllabus?: () => void;
  onStartLesson1?: () => void;
} = {}) {
  const [subTab, setSubTab] = useState<DevanagariSubTab>(initialSubTab);
  const [selectedTag, setSelectedTag] = useState<string>('independent-vowel');
  const [showAnswers, setShowAnswers] = useState(true);
  const [activePhoneme, setActivePhoneme] = useState<{
    group: 'vowel' | 'consonant';
    dev: string;
    iast: string;
    ipa: string;
    place: string;
    note?: string;
  } | null>(null);
  const [playingDev, setPlayingDev] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Blind recognition quiz state
  const [quizPoolTag, setQuizPoolTag] = useState<string>('independent-vowel');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [shuffleSeed, setShuffleSeed] = useState(1);

  const switchSubTab = (next: DevanagariSubTab) => {
    setSubTab(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playDevanagari = useCallback((dev: string) => {
    const rawPath = DEVANAGARI_AUDIO_MAP[dev];
    if (!rawPath) return;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    const audio = new Audio(assetUrl(rawPath));
    audioRef.current = audio;
    setPlayingDev(dev);
    audio.onended = () => {
      setPlayingDev((cur) => (cur === dev ? null : cur));
    };
    audio.onerror = () => {
      setPlayingDev((cur) => (cur === dev ? null : cur));
    };
    void audio.play().catch(() => {
      setPlayingDev((cur) => (cur === dev ? null : cur));
    });
  }, []);

  const filteredCards = useMemo(() => {
    if (selectedTag === 'all') return ALL_CARDS;
    return ALL_CARDS.filter((c) => c.tags.includes(selectedTag));
  }, [selectedTag]);

  const quizDeck = useMemo(() => {
    const base = quizPoolTag === 'all' ? ALL_CARDS : ALL_CARDS.filter((c) => c.tags.includes(quizPoolTag));
    const arr = [...base];
    // Deterministic seeded shuffle
    let s = shuffleSeed * 9301 + 49297;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [quizPoolTag, shuffleSeed]);

  const currentQuizCard = quizDeck[quizIndex % Math.max(1, quizDeck.length)];

  const quizChoices = useMemo(() => {
    if (!currentQuizCard) return [];
    const distractors = quizDeck
      .filter((c) => c.iast !== currentQuizCard.iast)
      .slice(0, 12);
    const picked: string[] = [currentQuizCard.iast];
    for (const d of distractors) {
      if (!picked.includes(d.iast)) picked.push(d.iast);
      if (picked.length === 4) break;
    }
    return picked.sort((a, b) => a.localeCompare(b));
  }, [currentQuizCard, quizDeck]);

  const handleAnswer = (choice: string) => {
    if (selectedChoice || !currentQuizCard) return;
    setSelectedChoice(choice);
    const isCorrect = choice === currentQuizCard.iast;
    setStats((st) => ({ correct: st.correct + (isCorrect ? 1 : 0), total: st.total + 1 }));
    if (DEVANAGARI_AUDIO_MAP[currentQuizCard.devanagari]) {
      playDevanagari(currentQuizCard.devanagari);
    }
  };

  const nextQuiz = () => {
    setSelectedChoice(null);
    setQuizIndex((i) => i + 1);
  };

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
            <span>返回梵語學習路線</span>
          </button>
        )}

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11.5px] font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>
              課前熱身（第 0 步）· 照著 ① → ② → ③ 學完就能進第 1 課
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold m-0" style={{ fontFamily: 'var(--font-editorial)' }}>
              天城體字母與發音教室
            </h1>
            <p className="text-[13px] mt-1 mb-0" style={{ color: 'var(--text-secondary)' }}>
              先點讀聽熟 46 個字母，再認識合字，做完小測驗就能輕鬆開始梵語第 1 課。
            </p>
          </div>

          <a
            href="./docs/devanagari_writing_practice.pdf"
            target="_blank"
            rel="noreferrer"
            className="soft-cta inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium no-underline"
          >
            <Download className="w-3.5 h-3.5" />
            <span>下載手寫練習帖 PDF</span>
          </a>
        </div>

        {/* Numbered 1 -> 2 -> 3 Learning Steps + Separate Tool */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {(
            [
              { key: 'matrix', label: '① 聽 46 字母發音' },
              { key: 'cards', label: '② 看合字與附標' },
              { key: 'quiz', label: '③ 做認字測驗' },
            ] as const
          ).map((step) => {
            const active = subTab === step.key;
            return (
              <button
                key={step.key}
                type="button"
                onClick={() => switchSubTab(step.key)}
                className="px-3.5 py-2 rounded-lg text-[13px] font-semibold cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {step.label}
              </button>
            );
          })}

          <span className="h-5 w-px mx-1 hidden sm:inline-block" style={{ backgroundColor: 'var(--border-hairline)' }} />

          <button
            type="button"
            onClick={() => switchSubTab('translit')}
            className="px-3 py-2 rounded-lg text-[12.5px] font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: subTab === 'translit' ? 'var(--accent-soft)' : 'transparent',
              color: subTab === 'translit' ? 'var(--accent)' : 'var(--text-muted)',
              border: `1px solid ${subTab === 'translit' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
            }}
          >
            工具：文字轉寫
          </button>
        </div>
      </div>

      {/* SubTab 1: Svara Vowel Chart + 5-Sthāna × Prayatna Consonant Matrix + Vowel Gradation */}
      {subTab === 'matrix' && (
        <div className="space-y-6">
          {/* Svara (13 Vowels) Click-to-Play Grid */}
          <div
            className="rounded-2xl p-4 sm:p-5"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <div>
                <h2 className="text-[15.5px] font-semibold m-0">元音表（Svara · 13 音）</h2>
                <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  點擊任意元音播放發音（UBC Sanskrit · Prof. Adheesh Sathaye）
                </p>
              </div>
              {activePhoneme?.group === 'vowel' && (
                <button
                  type="button"
                  onClick={() => playDevanagari(activePhoneme.dev)}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl text-[12.5px] cursor-pointer transition-colors"
                  style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)', color: 'var(--text-primary)' }}
                  title="點擊重播發音"
                >
                  <Volume2
                    className={`w-3.5 h-3.5 shrink-0 ${playingDev === activePhoneme.dev ? 'animate-pulse' : ''}`}
                    style={{ color: 'var(--accent)' }}
                  />
                  <span className="devanagari-text text-xl" style={{ color: 'var(--accent)' }}>
                    {activePhoneme.dev}
                  </span>
                  <span className="iast-text font-semibold">{activePhoneme.iast}</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    /{activePhoneme.ipa}/
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {activePhoneme.place} {activePhoneme.note ? `· ${activePhoneme.note}` : ''}
                  </span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {SVARA_PHONOLOGY_ROWS.map((row) => {
                const items = [
                  ...(row.short ? [{ cell: row.short, lengthLabel: '短 hrasva' }] : []),
                  ...row.long.map((c) => ({ cell: c, lengthLabel: '長 dīrgha' })),
                ];
                return (
                  <div
                    key={row.placeSkt}
                    className="rounded-xl p-2.5 flex flex-col gap-2"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="flex items-baseline justify-between gap-1 px-0.5">
                      <span className="text-[12px] font-medium">{row.placeZh}</span>
                      <span className="iast-text text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                        {row.placeSkt}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {items.map(({ cell, lengthLabel }) => {
                        const isActive = activePhoneme?.dev === cell.devanagari;
                        const isPlaying = playingDev === cell.devanagari;
                        return (
                          <button
                            key={cell.devanagari}
                            type="button"
                            onClick={() => {
                              setActivePhoneme({
                                group: 'vowel',
                                dev: cell.devanagari,
                                iast: cell.iast,
                                ipa: cell.ipa,
                                place: `${row.placeZh} (${row.placeSkt}) · ${lengthLabel}`,
                                note: cell.noteZh,
                              });
                              playDevanagari(cell.devanagari);
                            }}
                            className="group relative rounded-lg py-2 px-1.5 transition-all cursor-pointer flex flex-col items-center gap-0.5"
                            style={{
                              backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-card)',
                              border: `1px solid ${isActive || isPlaying ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                            }}
                            title={`播放 ${cell.devanagari} (${cell.iast}) 發音`}
                          >
                            <Volume2
                              className={`w-3 h-3 absolute top-1.5 right-1.5 transition-opacity ${
                                isPlaying ? 'opacity-100 animate-pulse' : 'opacity-30 group-hover:opacity-90'
                              }`}
                              style={{ color: 'var(--accent)' }}
                            />
                            <span className="devanagari-text text-[22px] leading-tight" style={{ color: 'var(--text-primary)' }}>
                              {cell.devanagari}
                            </span>
                            <span className="iast-text text-[12px]" style={{ color: 'var(--accent)' }}>
                              {cell.iast}
                            </span>
                            <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                              /{cell.ipa}/
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="rounded-2xl p-4 sm:p-5 overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-[15.5px] font-semibold m-0">輔音發音部位表（Sthāna × Prayatna）</h2>
                <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  點擊任意字母播放發音並檢視發音部位、IAST 與 IPA 標音（據 Arṇanidhi、葉少勇《梵語寶典》· 音檔來源 UBC Sanskrit）
                </p>
              </div>
              {activePhoneme?.group === 'consonant' && (
                <button
                  type="button"
                  onClick={() => playDevanagari(activePhoneme.dev)}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl text-[12.5px] cursor-pointer transition-colors"
                  style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)', color: 'var(--text-primary)' }}
                  title="點擊重播發音"
                >
                  <Volume2
                    className={`w-3.5 h-3.5 shrink-0 ${playingDev === activePhoneme.dev ? 'animate-pulse' : ''}`}
                    style={{ color: 'var(--accent)' }}
                  />
                  <span className="devanagari-text text-xl" style={{ color: 'var(--accent)' }}>
                    {activePhoneme.dev}
                  </span>
                  <span className="iast-text font-semibold">{activePhoneme.iast}</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    /{activePhoneme.ipa}/
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {activePhoneme.place} {activePhoneme.note ? `· ${activePhoneme.note}` : ''}
                  </span>
                </button>
              )}
            </div>

            <table className="w-full border-collapse min-w-[680px]">
              <thead>
                <tr>
                  <th
                    className="text-left text-[11.5px] font-medium p-2.5 border-b"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                  >
                    發音部位 (Sthāna)
                  </th>
                  {PHONOLOGY_COLUMNS.map((col) => (
                    <th
                      key={col.skt}
                      className="text-center text-[11px] font-medium p-2 border-b"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                    >
                      <div>{col.zh}</div>
                      <div className="font-mono text-[10px] opacity-70">{col.skt}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PHONOLOGY_MATRIX.map((row) => (
                  <tr key={row.placeSkt} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2.5">
                      <div className="text-[13px] font-medium">{row.placeZh}</div>
                      <div className="iast-text text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {row.placeSkt} · {row.placeEn}
                      </div>
                    </td>
                    {row.cells.map((cell, ci) => (
                      <td key={ci} className="p-1.5 text-center">
                        {cell ? (
                          <button
                            type="button"
                            onClick={() => {
                              setActivePhoneme({
                                group: 'consonant',
                                dev: cell.devanagari,
                                iast: cell.iast,
                                ipa: cell.ipa,
                                place: `${row.placeZh} (${row.placeSkt})`,
                                note: cell.noteZh,
                              });
                              playDevanagari(cell.devanagari);
                            }}
                            className="group relative w-full rounded-xl py-2 px-1 transition-all cursor-pointer flex flex-col items-center gap-0.5"
                            style={{
                              backgroundColor:
                                activePhoneme?.dev === cell.devanagari ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                              border: `1px solid ${
                                activePhoneme?.dev === cell.devanagari || playingDev === cell.devanagari
                                  ? 'var(--border-accent)'
                                  : 'transparent'
                              }`,
                            }}
                            title={`播放 ${cell.devanagari} (${cell.iast}) 發音`}
                          >
                            <Volume2
                              className={`w-3 h-3 absolute top-1.5 right-1.5 transition-opacity ${
                                playingDev === cell.devanagari ? 'opacity-100 animate-pulse' : 'opacity-25 group-hover:opacity-85'
                              }`}
                              style={{ color: 'var(--accent)' }}
                            />
                            <span className="devanagari-text text-[22px] leading-tight" style={{ color: 'var(--text-primary)' }}>
                              {cell.devanagari}
                            </span>
                            <span className="iast-text text-[12px]" style={{ color: 'var(--accent)' }}>
                              {cell.iast}
                            </span>
                            <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                              /{cell.ipa}/
                            </span>
                          </button>
                        ) : (
                          <span className="text-xs opacity-25">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Vowel Gradation Table */}
          <div
            className="rounded-2xl p-4 sm:p-5 overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <h2 className="text-[15.5px] font-semibold m-0 mb-1">元音音階變化（Simple → Guṇa → Vṛddhi）</h2>
            <p className="text-[12px] m-0 mb-3" style={{ color: 'var(--text-muted)' }}>
              對應 Arṇanidhi p.2 與 SKT_GRAMMAR_COMPLETE：動詞變位、元音連音與二次派生的核心音變律
            </p>
            <table className="w-full border-collapse text-[13px] min-w-[600px]">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-2.5">系列</th>
                  <th className="text-left p-2.5">基本元音 (Simple)</th>
                  <th className="text-left p-2.5">二合強化 (Guṇa)</th>
                  <th className="text-left p-2.5">增合強化 (Vṛddhi)</th>
                  <th className="text-left p-2.5">對應半元音</th>
                  <th className="text-left p-2.5">構詞與變位範例</th>
                </tr>
              </thead>
              <tbody>
                {VOWEL_GRADATION_TABLE.map((r) => (
                  <tr key={r.series} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2.5 font-medium">{r.series}</td>
                    <td className="p-2.5 script-safe">{r.simple}</td>
                    <td className="p-2.5 script-safe font-semibold" style={{ color: 'var(--accent)' }}>
                      {r.guna}
                    </td>
                    <td className="p-2.5 script-safe font-semibold" style={{ color: 'var(--vermilion)' }}>
                      {r.vrddhi}
                    </td>
                    <td className="p-2.5 script-safe">{r.semivowel}</td>
                    <td className="p-2.5 iast-text text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                      {r.example}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SubTab 2: 471 Vrddhi Cards Explorer */}
      {subTab === 'cards' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {TAG_FILTERS.map((tf) => (
                <button
                  key={tf.key}
                  type="button"
                  onClick={() => setSelectedTag(tf.key)}
                  className="px-2.5 py-1.5 rounded-lg text-[12px] cursor-pointer transition-colors"
                  style={{
                    backgroundColor: selectedTag === tf.key ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                    color: selectedTag === tf.key ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${selectedTag === tf.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {tf.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowAnswers((v) => !v)}
              className="ghost-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] cursor-pointer"
            >
              {showAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showAnswers ? '隱藏轉寫（自測模式）' : '顯示 IAST 與 IPA'}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
            {filteredCards.slice(0, 120).map((card) => {
              const hasAudio = Boolean(DEVANAGARI_AUDIO_MAP[card.devanagari]);
              const isPlaying = playingDev === card.devanagari;
              return (
                <div
                  key={card.id}
                  role={hasAudio ? 'button' : undefined}
                  tabIndex={hasAudio ? 0 : undefined}
                  onClick={hasAudio ? () => playDevanagari(card.devanagari) : undefined}
                  onKeyDown={
                    hasAudio
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            playDevanagari(card.devanagari);
                          }
                        }
                      : undefined
                  }
                  title={hasAudio ? `點擊播放 ${card.devanagari} (${card.iast}) 發音` : undefined}
                  className={`group relative rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1 transition-all ${
                    hasAudio ? 'cursor-pointer' : ''
                  }`}
                  style={{
                    backgroundColor: isPlaying ? 'var(--accent-soft)' : 'var(--bg-card)',
                    border: `1px solid ${isPlaying ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {hasAudio && (
                    <Volume2
                      className={`w-3 h-3 absolute top-2 right-2 transition-opacity ${
                        isPlaying ? 'opacity-100 animate-pulse' : 'opacity-30 group-hover:opacity-90'
                      }`}
                      style={{ color: 'var(--accent)' }}
                    />
                  )}
                  <div className="devanagari-text text-[28px] leading-snug" style={{ color: 'var(--text-primary)' }}>
                    {card.devanagari}
                  </div>
                  <div
                    className={`iast-text text-[13px] font-medium transition-opacity ${
                      showAnswers ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    style={{ color: 'var(--accent)' }}
                  >
                    {card.iast}
                  </div>
                  <div
                    className={`font-mono text-[10.5px] transition-opacity ${
                      showAnswers ? 'opacity-80' : 'opacity-0 group-hover:opacity-80'
                    }`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    /{card.ipa}/
                  </div>
                </div>
              );
            })}
          </div>
          {filteredCards.length > 120 && (
            <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              已顯示前 120 張（本分類共 {filteredCards.length} 張，可切換分類標籤或進入「認字測驗」隨機抽考全部卡片）
            </p>
          )}
        </div>
      )}

      {/* SubTab 3: Blind Recognition Quiz */}
      {subTab === 'quiz' && currentQuizCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <select
              value={quizPoolTag}
              onChange={(e) => {
                setQuizPoolTag(e.target.value);
                setQuizIndex(0);
                setSelectedChoice(null);
              }}
              className="rounded-lg px-3 py-1.5 text-[12.5px] outline-none"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {TAG_FILTERS.map((tf) => (
                <option key={tf.key} value={tf.key}>
                  考題範圍：{tf.label}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-3 text-[12.5px]">
              <span className="inline-flex items-center gap-1 font-mono" style={{ color: 'var(--emerald)' }}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                {stats.correct} / {stats.total}
              </span>
              <button
                type="button"
                onClick={() => {
                  setShuffleSeed((s) => s + 1);
                  setQuizIndex(0);
                  setSelectedChoice(null);
                }}
                className="ghost-btn inline-flex items-center gap-1 px-2.5 py-1 text-[12px] cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>重洗題庫</span>
              </button>
              <button
                type="button"
                onClick={() => setStats({ correct: 0, total: 0 })}
                className="ghost-btn p-1.5 cursor-pointer"
                title="重設計分"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            className="rounded-2xl p-8 sm:p-10 text-center space-y-6"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="text-[11.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
              {currentQuizCard.tags.join(' · ')}
            </div>
            <div className="devanagari-text text-[76px] sm:text-[92px] leading-none py-2" style={{ color: 'var(--text-primary)' }}>
              {currentQuizCard.devanagari}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {quizChoices.map((opt) => {
                const isRight = opt === currentQuizCard.iast;
                const isPicked = selectedChoice === opt;
                let bg = 'var(--bg-subtle)';
                let border = 'var(--border-hairline)';
                if (selectedChoice) {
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
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(opt)}
                    className="rounded-xl py-3.5 px-4 iast-text text-[18px] font-medium cursor-pointer transition-all"
                    style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedChoice && (
              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-left text-[13px]">
                  <span className="font-semibold" style={{ color: selectedChoice === currentQuizCard.iast ? 'var(--emerald)' : 'var(--vermilion)' }}>
                    {selectedChoice === currentQuizCard.iast ? '正確！' : '正解：'}
                  </span>{' '}
                  <span className="iast-text font-semibold">{currentQuizCard.iast}</span>{' '}
                  <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    IPA /{currentQuizCard.ipa}/ · ISO {currentQuizCard.iso15919}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {DEVANAGARI_AUDIO_MAP[currentQuizCard.devanagari] && (
                    <button
                      type="button"
                      onClick={() => playDevanagari(currentQuizCard.devanagari)}
                      className="ghost-btn inline-flex items-center gap-1.5 px-3 py-2 text-[12.5px] font-medium cursor-pointer"
                    >
                      <Volume2
                        className={`w-3.5 h-3.5 ${playingDev === currentQuizCard.devanagari ? 'animate-pulse' : ''}`}
                        style={{ color: 'var(--accent)' }}
                      />
                      <span>重播發音</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={nextQuiz}
                    className="soft-cta inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>下一題</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {/* SubTab 4: Sanscript & Aksharamukha Multi-Script Transliterator */}
      {subTab === 'translit' && <TransliteratorLab />}

      {/* Foolproof Guided Next-Step Footer */}
      <footer
        className="paper-card rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
        style={{ borderColor: subTab === 'quiz' ? 'var(--success-border)' : 'var(--border-accent)' }}
      >
        <div>
          {subTab === 'cards' ? (
            <button
              type="button"
              onClick={() => switchSubTab('matrix')}
              className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>上一步：① 聽 46 字母發音</span>
            </button>
          ) : subTab === 'quiz' ? (
            <button
              type="button"
              onClick={() => switchSubTab('cards')}
              className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>上一步：② 看合字與附標</span>
            </button>
          ) : onBackToSyllabus ? (
            <button
              type="button"
              onClick={onBackToSyllabus}
              className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回梵語學習路線</span>
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {subTab === 'matrix' && (
            <>
              {onStartLesson1 && (
                <button
                  type="button"
                  onClick={onStartLesson1}
                  className="ghost-btn px-3.5 py-2 text-[12.5px] font-medium cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  已熟悉字母，直接進第 1 課
                </button>
              )}
              <button
                type="button"
                onClick={() => switchSubTab('cards')}
                className="primary-cta px-5 py-2.5 text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>下一步：② 看合字與附標</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {subTab === 'cards' && (
            <button
              type="button"
              onClick={() => switchSubTab('quiz')}
              className="primary-cta px-5 py-2.5 text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>下一步：③ 做認字測驗</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {(subTab === 'quiz' || subTab === 'translit') && onStartLesson1 && (
            <button
              type="button"
              onClick={onStartLesson1}
              className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>學完字母了！開始梵語第 01 課</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
