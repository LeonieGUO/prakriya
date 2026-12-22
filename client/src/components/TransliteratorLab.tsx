import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Languages, Sparkles } from 'lucide-react';
import {
  autoDetectSanskritScheme,
  buildAksharamukhaUrl,
  SANSKRIT_SCRIPT_OPTIONS,
  transliterateSanskrit,
  type SanskritSchemeId,
} from '../utils/sanskritScript';

const SAMPLES: Array<{ label: string; scheme: SanskritSchemeId; text: string }> = [
  {
    label: '《俱舍論》歸敬頌',
    scheme: 'devanagari',
    text: 'यः सर्वथा सर्वहतान्धकारः संसारपङ्काज्जगदुज्जहार ।',
  },
  {
    label: '《心經》真言',
    scheme: 'iast',
    text: 'gate gate pāragate pārasaṃgate bodhi svāhā',
  },
  {
    label: '六字大明咒',
    scheme: 'iast',
    text: 'oṃ maṇi padme hūṃ',
  },
  {
    label: '《薄伽梵歌》1.1 (HK)',
    scheme: 'hk',
    text: 'dharmakSetre kurukSetre samavetA yuyutsavaH |',
  },
  {
    label: 'SLP1 詞典編碼範例',
    scheme: 'slp1',
    text: 'aBiprAyaH kfzRaH prajYApAramitA',
  },
];

const AKSHARAMUKHA_TARGETS: Array<{ id: string; label: string; note: string }> = [
  { id: 'Siddham', label: '悉曇體 (Siddham)', note: '唐代密教經典' },
  { id: 'Ranjana', label: '蘭札體 (Rañjanā / Lantsa)', note: '藏傳梵字裝飾體' },
  { id: 'Tibetan', label: '藏文梵咒體 (Tibetan)', note: '梵藏陀羅尼對照' },
  { id: 'Brahmi', label: '婆羅米體 (Brāhmī)', note: '阿育王時期古體' },
  { id: 'Grantha', label: '格蘭塔體 (Grantha)', note: '南印古典梵語寫本' },
  { id: 'Sharada', label: '夏拉達體 (Śāradā)', note: '喀什米爾古寫本' },
];

export function TransliteratorLab({ initialText }: { initialText?: string } = {}) {
  const [inputText, setInputText] = useState(
    initialText || 'यः सर्वथा सर्वहतान्धकारः संसारपङ्काज्जगदुज्जहार ।',
  );
  const [sourceMode, setSourceMode] = useState<'auto' | SanskritSchemeId>('auto');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAllIndic, setShowAllIndic] = useState(false);

  const effectiveSource = useMemo<SanskritSchemeId>(() => {
    if (sourceMode !== 'auto') return sourceMode;
    return autoDetectSanskritScheme(inputText);
  }, [sourceMode, inputText]);

  const conversions = useMemo(() => {
    return SANSKRIT_SCRIPT_OPTIONS.map((opt) => ({
      ...opt,
      output: transliterateSanskrit(inputText, effectiveSource, opt.id),
    }));
  }, [inputText, effectiveSource]);

  const primaryAcademic = useMemo(
    () => conversions.filter((c) => c.group === 'devanagari' || c.group === 'roman'),
    [conversions],
  );
  const buddhistAncient = useMemo(
    () => conversions.filter((c) => c.group === 'buddhist_ancient'),
    [conversions],
  );
  const regionalIndic = useMemo(
    () => conversions.filter((c) => c.group === 'indic'),
    [conversions],
  );

  const handleCopy = (id: string, text: string) => {
    if (!text) return;
    void navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1400);
    });
  };

  return (
    <div className="space-y-5">
      {/* Input Card */}
      <div className="paper-card rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              indic-transliteration/sanscript.js (Offline) · virtualvinodh/aksharamukha (120+ Scripts)
            </div>
            <h2 className="text-[18px] font-semibold m-0 mt-0.5 flex items-center gap-2">
              <Languages className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              <span>梵語多文字與學術轉寫即時轉換器</span>
            </h2>
            <p className="text-[12.5px] m-0 mt-1" style={{ color: 'var(--text-secondary)' }}>
              離線支援天城體、IAST、ISO-15919、Harvard-Kyoto、SLP1、ITRANS、藏文梵咒體及悉曇／婆羅米／格蘭塔等南亞古文字互轉。
            </p>
          </div>

          <div className="flex items-center gap-2 text-[12px]">
            <span style={{ color: 'var(--text-muted)' }}>輸入編碼：</span>
            <select
              value={sourceMode}
              onChange={(e) => setSourceMode(e.target.value as 'auto' | SanskritSchemeId)}
              className="rounded-lg px-2.5 py-1.5 text-[12px] cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="auto">
                自動偵測（目前：{SANSKRIT_SCRIPT_OPTIONS.find((o) => o.id === effectiveSource)?.labelEn || effectiveSource}）
              </option>
              {SANSKRIT_SCRIPT_OPTIONS.slice(0, 9).map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.labelZh} ({opt.labelEn})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sample Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11.5px] mr-1" style={{ color: 'var(--text-muted)' }}>
            快速範例：
          </span>
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setSourceMode('auto');
                setInputText(s.text);
              }}
              className="soft-cta px-2.5 py-1 text-[11.5px] cursor-pointer"
            >
              {s.label}
            </button>
          ))}
        </div>

        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={3}
          placeholder="貼上或輸入天城體（धर्म）、IAST（dharma）、Harvard-Kyoto（dharmakSetre）或 SLP1（kfzRa）..."
          className="w-full rounded-xl p-3.5 text-[16px] leading-relaxed resize-y focus:outline-none"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontFamily: effectiveSource === 'devanagari' ? 'var(--font-devanagari)' : 'var(--font-iast)',
          }}
        />
      </div>

      {/* Section 1: Standard Academic Romanization & Devanagari */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[14px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            核心學術轉寫系統（Devanāgarī / IAST / ISO-15919 / HK / SLP1 / ITRANS）
          </h3>
          <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
            Powered by @indic-transliteration/sanscript
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {primaryAcademic.map((item) => (
            <div
              key={item.id}
              className="paper-card rounded-xl p-3.5 space-y-2 flex flex-col justify-between"
              style={{
                borderColor: item.id === effectiveSource ? 'var(--border-accent)' : undefined,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[12.5px] font-semibold" style={{ color: 'var(--accent)' }}>
                    {item.labelZh}
                  </span>
                  <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {item.labelEn}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.output)}
                  className="ghost-btn px-2 py-1 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="w-3 h-3" style={{ color: 'var(--emerald)' }} />
                      <span>已複製</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>複製</span>
                    </>
                  )}
                </button>
              </div>
              <div
                className={
                  item.id === 'devanagari'
                    ? 'devanagari-text text-[20px] leading-relaxed break-words'
                    : 'iast-text text-[14.5px] leading-relaxed break-words'
                }
                style={{ color: 'var(--text-primary)' }}
              >
                {item.output || '—'}
              </div>
              {item.sampleNote && (
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {item.sampleNote}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Buddhist & Paleographic Ancient Scripts */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            佛教寫本與印度古文字系統（藏文梵咒・悉曇・婆羅米・格蘭塔・夏拉達・尼瓦爾）
          </h3>
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            若本機未安裝古文字字體而顯示方框，可點下方 Aksharamukha 網頁字體檢視
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {buddhistAncient.map((item) => (
            <div key={item.id} className="paper-card rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold" style={{ color: 'var(--tibetan)' }}>
                  {item.labelZh}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.output)}
                  className="ghost-btn px-2 py-0.5 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  {copiedId === item.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
              <div
                className={
                  item.id === 'tibetan'
                    ? 'tib-uchen text-[20px] leading-relaxed break-words'
                    : 'text-[19px] leading-relaxed break-words'
                }
                style={{ color: 'var(--text-primary)' }}
              >
                {item.output || '—'}
              </div>
              {item.sampleNote && (
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {item.sampleNote}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Aksharamukha 120-Script Paleographic Deep Links */}
      <div
        className="paper-card rounded-xl p-4 sm:p-5 space-y-3"
        style={{ borderColor: 'var(--border-accent)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[13.5px] font-semibold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>Aksharamukha 120 種古文字高解析渲染（含蘭札 Rañjanā / 悉曇 Siddham 雲端字體）</span>
            </div>
            <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              直接將上方輸入的梵文帶入開源項目 <code className="font-mono">virtualvinodh/aksharamukha</code> 檢視完整古寫本字體與連字。
            </p>
          </div>
          <a
            href="https://github.com/virtualvinodh/aksharamukha"
            target="_blank"
            rel="noreferrer"
            className="text-[11.5px] font-mono inline-flex items-center gap-1"
            style={{ color: 'var(--accent)' }}
          >
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {AKSHARAMUKHA_TARGETS.map((t) => (
            <a
              key={t.id}
              href={buildAksharamukhaUrl(inputText, effectiveSource, t.id)}
              target="_blank"
              rel="noreferrer"
              className="ghost-btn px-3 py-2 rounded-lg text-left space-y-0.5 no-underline block"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <div className="text-[12px] font-medium flex items-center justify-between gap-1" style={{ color: 'var(--text-primary)' }}>
                <span>{t.label}</span>
                <ExternalLink className="w-3 h-3 shrink-0" style={{ color: 'var(--accent)' }} />
              </div>
              <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                {t.note}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Collapsible Regional Indic Scripts */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => setShowAllIndic((v) => !v)}
          className="soft-cta px-3.5 py-1.5 text-[12px] font-medium cursor-pointer"
        >
          {showAllIndic ? '收合現代南亞地方文字' : `展開現代南亞地方文字（孟加拉・卡納達・泰盧固・馬拉雅拉姆・泰米爾・僧伽羅等 ${regionalIndic.length} 種）`}
        </button>
        {showAllIndic && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {regionalIndic.map((item) => (
              <div key={item.id} className="paper-card rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    {item.labelZh} ({item.labelEn})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.output)}
                    className="ghost-btn px-2 py-0.5 text-[11px] cursor-pointer"
                    style={{ border: '1px solid var(--border-hairline)' }}
                  >
                    {copiedId === item.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
                <div className="text-[17px] leading-relaxed break-words" style={{ color: 'var(--text-primary)' }}>
                  {item.output || '—'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
