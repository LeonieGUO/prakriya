import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Music2, Search, Sparkles } from 'lucide-react';
import {
  ALL_CHANDA_METERS,
  analyzeSanskritVerse,
  CHANDA_PRESET_VERSES,
  type ScannedSyllable,
} from '../utils/chandaAnalyzer';
import { toIast } from '../utils/sanskritScript';

export function ChandasLab({
  initialVerse,
  compact = false,
}: {
  initialVerse?: string;
  compact?: boolean;
} = {}) {
  const [verseInput, setVerseInput] = useState(
    initialVerse || CHANDA_PRESET_VERSES[1].verseDev,
  );
  const [selectedSyllable, setSelectedSyllable] = useState<{
    padaIdx: number;
    sylIdx: number;
    syl: ScannedSyllable;
  } | null>(null);
  const [catalogQuery, setCatalogQuery] = useState('');
  const [catalogSylFilter, setCatalogSylFilter] = useState<number | 'all'>('all');

  useEffect(() => {
    if (initialVerse) {
      setVerseInput(initialVerse);
      setSelectedSyllable(null);
    }
  }, [initialVerse]);

  const result = useMemo(() => analyzeSanskritVerse(verseInput), [verseInput]);

  const activePreset = useMemo(
    () => CHANDA_PRESET_VERSES.find((p) => p.verseDev.trim() === verseInput.trim()),
    [verseInput],
  );

  const filteredCatalog = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    return ALL_CHANDA_METERS.filter((m) => {
      if (catalogSylFilter !== 'all' && m.syllables !== catalogSylFilter) return false;
      if (!q) return true;
      const nameIast = toIast(m.nameDev, 'devanagari').toLowerCase();
      return (
        m.nameDev.includes(q) ||
        nameIast.includes(q) ||
        m.ganaDev.includes(q) ||
        m.pattern.toLowerCase().includes(q)
      );
    });
  }, [catalogQuery, catalogSylFilter]);

  return (
    <div className="space-y-5">
      {/* Main Input & Presets */}
      <div className="paper-card rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              hrishikeshrt/chanda (Chandojñānam) · {ALL_CHANDA_METERS.length}+ Classical Meters · Piṅgala Prosody
            </div>
            <h2 className="text-[18px] font-semibold m-0 mt-0.5 flex items-center gap-2">
              <Music2 className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              <span>梵語詩律（Chandas）自動掃描與格律辨識器</span>
            </h2>
            <p className="text-[12.5px] m-0 mt-1" style={{ color: 'var(--text-secondary)' }}>
              輸入天城體、IAST、Harvard-Kyoto 或 SLP1 頌詩（以換行或 । ॥ 分句），自動切分音節、標註輕重音（Laghu ⏑ / Guru —）、音步（Gaṇa）與格律名稱。
            </p>
          </div>
          <a
            href="https://github.com/hrishikeshrt/chanda"
            target="_blank"
            rel="noreferrer"
            className="text-[11.5px] font-mono inline-flex items-center gap-1"
            style={{ color: 'var(--accent)' }}
          >
            <span>hrishikeshrt/chanda</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Preset Classical & Buddhist Verses */}
        <div className="space-y-1.5">
          <div className="text-[11.5px] font-medium" style={{ color: 'var(--text-muted)' }}>
            經典名頌快速載入（點擊立即掃描）：
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CHANDA_PRESET_VERSES.map((p) => {
              const active = activePreset?.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setVerseInput(p.verseDev);
                    setSelectedSyllable(null);
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-[12px] cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    color: active ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {p.titleZh}
                </button>
              );
            })}
          </div>
        </div>

        <textarea
          value={verseInput}
          onChange={(e) => {
            setVerseInput(e.target.value);
            setSelectedSyllable(null);
          }}
          rows={4}
          placeholder="貼上梵語頌詩（支援天城體、IAST、HK、SLP1），每句一行或以 । ॥ 分隔..."
          className="w-full rounded-xl p-3.5 text-[16px] leading-relaxed resize-y focus:outline-none"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            fontFamily: result.detectedScheme === 'devanagari' ? 'var(--font-devanagari)' : 'var(--font-iast)',
          }}
        />

        {activePreset && (
          <div
            className="rounded-lg px-3.5 py-2 text-[12.5px] leading-relaxed"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
          >
            <span className="font-semibold" style={{ color: 'var(--accent)' }}>
              {activePreset.source}：
            </span>
            {activePreset.translationZh}
          </div>
        )}
      </div>

      {/* Verse-Level Meter Verdict */}
      <div
        className="paper-card rounded-xl p-5 space-y-3"
        style={{
          borderColor: result.verseLevelMatches.length > 0 ? 'var(--border-accent)' : 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <h3 className="text-[15px] font-semibold m-0">格律辨識結果</h3>
          </div>
          <div className="flex items-center gap-3 text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
            <span>偵測編碼：{result.detectedScheme.toUpperCase()}</span>
            <span>句數：{result.padas.length} Pāda</span>
            <span>總音節：{result.totalSyllables}</span>
            <span>總音拍：{result.totalMatras} Mātrā</span>
          </div>
        </div>

        {result.verseLevelMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.verseLevelMatches.slice(0, 4).map((m, idx) => (
              <div
                key={`${m.nameDev}-${idx}`}
                className="rounded-xl p-3.5 space-y-1.5"
                style={{
                  backgroundColor: idx === 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  border: `1px solid ${idx === 0 ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="devanagari-text text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {m.nameDev}
                  </div>
                  <span
                    className="text-[11px] font-mono px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: 'rgba(0,0,0,0.2)',
                      color: m.exact ? 'var(--emerald)' : 'var(--accent)',
                    }}
                  >
                    {m.exact ? '精確吻合' : '句末寬容吻合'}
                  </span>
                </div>
                <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                  {m.nameIast}
                </div>
                <div className="text-[12px] flex flex-wrap gap-3 font-mono" style={{ color: 'var(--text-secondary)' }}>
                  <span>音步 Gaṇa：{m.ganaDev}</span>
                  {m.yati && <span>停頓 Yati：{m.yati}</span>}
                </div>
                <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  {m.noteZh}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            未偵測到全詩統一之標準格律（可能是散文、各句為不同格律，或請以換行／單豎線 <code className="font-mono">।</code> 切分各 Pāda）。下方仍提供逐音節輕重音與音步拆解。
          </div>
        )}
      </div>

      {/* Interactive Per-Pada Syllable & Gana Scansion */}
      <div className="space-y-3">
        {result.padas.map((pada) => (
          <div key={pada.index} className="paper-card rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="text-[11.5px] font-mono px-2 py-0.5 rounded font-semibold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  Pāda {pada.index + 1}
                </span>
                <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  {pada.syllables.length} 音節 · {pada.matraCount} 音拍
                </span>
                {pada.matchedMeters[0] && (
                  <span
                    className="text-[11.5px] px-2 py-0.5 rounded"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--emerald)' }}
                  >
                    單句吻合：{pada.matchedMeters[0].nameDev}
                  </span>
                )}
              </div>

              {/* Pingala Gana Strip */}
              <div className="flex flex-wrap items-center gap-1 text-[11.5px] font-mono">
                <span style={{ color: 'var(--text-muted)' }}>Gaṇa：</span>
                {pada.ganas.map((g, gi) => (
                  <span
                    key={gi}
                    title={`${g.code} (${g.pattern})`}
                    className="px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="devanagari-text text-[13px]">{g.dev}</span>
                    <span className="ml-0.5 text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {g.code}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* Syllable Tiles */}
            <div className="flex flex-wrap gap-1.5">
              {pada.syllables.map((syl, si) => {
                const isGuru = syl.weight === 'G';
                const isSelected =
                  selectedSyllable?.padaIdx === pada.index && selectedSyllable?.sylIdx === si;
                return (
                  <button
                    key={si}
                    type="button"
                    onClick={() => setSelectedSyllable({ padaIdx: pada.index, sylIdx: si, syl })}
                    className="rounded-lg px-2 py-1.5 min-w-[44px] text-center cursor-pointer transition-all"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--accent-soft)'
                        : isGuru
                        ? 'rgba(217, 155, 67, 0.14)'
                        : 'var(--bg-subtle)',
                      border: `1px solid ${
                        isSelected
                          ? 'var(--accent)'
                          : isGuru
                          ? 'rgba(217, 155, 67, 0.4)'
                          : 'var(--border-hairline)'
                      }`,
                    }}
                    title={`${syl.textIast} · ${syl.reasonZh}`}
                  >
                    <div
                      className="text-[12px] font-mono font-bold leading-none mb-1"
                      style={{ color: isGuru ? 'var(--accent)' : 'var(--tibetan)' }}
                    >
                      {isGuru ? '— G' : '⏑ L'}
                    </div>
                    <div className="devanagari-text text-[16px] leading-tight" style={{ color: 'var(--text-primary)' }}>
                      {syl.textDev}
                    </div>
                    <div className="iast-text text-[11px] leading-tight mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {syl.textIast}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Syllable Prosodic Explanation */}
            {selectedSyllable && selectedSyllable.padaIdx === pada.index && (
              <div
                className="rounded-lg px-3.5 py-2 text-[12.5px] flex flex-wrap items-center gap-2.5"
                style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
              >
                <span className="font-mono text-[11.5px]" style={{ color: 'var(--accent)' }}>
                  第 {selectedSyllable.sylIdx + 1} 音節
                </span>
                <span className="devanagari-text text-[17px]">{selectedSyllable.syl.textDev}</span>
                <span className="iast-text text-[13.5px]">({selectedSyllable.syl.textIast})</span>
                <span className="font-semibold" style={{ color: selectedSyllable.syl.weight === 'G' ? 'var(--accent)' : 'var(--tibetan)' }}>
                  {selectedSyllable.syl.weight === 'G' ? '重音 Guru (— · 2 拍)' : '輕音 Laghu (⏑ · 1 拍)'}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>— {selectedSyllable.syl.reasonZh}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pingala Reference & 190-Meter Catalog */}
      {!compact && (
        <div className="paper-card rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[15.5px] font-semibold m-0 flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <span>Chandojñānam 古典梵語格律速查庫（收錄 {ALL_CHANDA_METERS.length} 種）</span>
              </h3>
              <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                口訣 <span className="iast-text">ya-mā-tā-rā-ja-bhā-na-sa-la-gām</span>：य(LGG) · म(GGG) · त(GGL) · र(GLG) · ज(LGL) · भ(GLL) · न(LLL) · स(LLG)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={catalogQuery}
                  onChange={(e) => setCatalogQuery(e.target.value)}
                  placeholder="搜尋格律名 / Gaṇa..."
                  className="rounded-lg pl-8 pr-3 py-1.5 text-[12px] w-48 focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
              <select
                value={catalogSylFilter}
                onChange={(e) => setCatalogSylFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="rounded-lg px-2.5 py-1.5 text-[12px] cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <option value="all">全部音節數</option>
                {[8, 11, 12, 13, 14, 15, 16, 17, 19, 21].map((n) => (
                  <option key={n} value={n}>
                    每句 {n} 音節
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
            {filteredCatalog.slice(0, 60).map((m, idx) => (
              <div
                key={`${m.nameDev}-${idx}`}
                className="rounded-lg p-3 space-y-1"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="devanagari-text text-[15px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    {m.nameDev}
                  </div>
                  <span className="text-[10.5px] font-mono shrink-0" style={{ color: 'var(--accent)' }}>
                    {m.syllables} 音節
                  </span>
                </div>
                <div className="iast-text text-[11.5px] truncate" style={{ color: 'var(--text-secondary)' }}>
                  {toIast(m.nameDev, 'devanagari')}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono pt-0.5" style={{ color: 'var(--text-muted)' }}>
                  <span>{m.ganaDev}</span>
                  <span>{m.pattern.replace(/G/g, '—').replace(/L/g, '⏑').slice(0, 22)}</span>
                </div>
              </div>
            ))}
          </div>
          {filteredCatalog.length > 60 && (
            <div className="text-[11.5px] text-center" style={{ color: 'var(--text-muted)' }}>
              顯示前 60 項（共符合 {filteredCatalog.length} 種格律，請輸入名稱或選擇音節數篩選）
            </div>
          )}
        </div>
      )}
    </div>
  );
}
