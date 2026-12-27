import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import disyllabicData from '../data/tibetan_disyllabic_4tier.json';
import lexicon1638Data from '../data/tibetan_lexicon_1638.json';
import { TIBETAN_FONTS, type TibetanFontKey } from '../data/tibetan_script_studio';
import {
  CONSONANT_AFFIX_FUNCTIONS,
  TEN_PARTICLE_ATTACHMENT_RULES,
} from '../data/tibetan_verb_rules';
import wordFamiliesData from '../data/tibetan_word_families.json';

interface Word1638 {
  n: number;
  c: string;
  w: string;
  t: string;
  m: string;
  p?: string;
}

interface Category1638 {
  id: string;
  pos: string;
  label: string;
}

interface DisyllabicWord {
  n: number;
  lv: number;
  w: string;
  t: string;
  m: string;
}

interface WordFamilyRecord {
  id: string;
  g: string;
  items: Array<{ w: string; t: string; g: string }>;
  note?: string;
}

interface VoicePairRecord {
  n: number;
  aw: string;
  at: string;
  ag: string;
  cw: string;
  ct: string;
  cg: string;
}

const CATEGORIES_1638 = lexicon1638Data.categories as Category1638[];
const WORDS_1638 = lexicon1638Data.words as Word1638[];
const DISYLLABIC_WORDS = disyllabicData.words as DisyllabicWord[];
const TIER_COUNTS = disyllabicData.tierCounts as Record<string, number>;
const WORD_FAMILIES = wordFamiliesData.families as WordFamilyRecord[];
const VOICE_PAIRS = wordFamiliesData.voicePairs as VoicePairRecord[];

const FAMILY_GROUPS = ['all', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

export function TibetanLexiconView({
  onBackToSyllabus,
  onOpenSpokenStudio,
}: {
  onBackToSyllabus?: () => void;
  onOpenSpokenStudio?: () => void;
}) {
  const [tab, setTab] = useState<'core1638' | 'disyllabic' | 'families' | 'morphology'>('core1638');
  const [fontKey, setFontKey] = useState<TibetanFontKey>('uchen');
  const [maskMeanings, setMaskMeanings] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  // 1638 state
  const [q1638, setQ1638] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [limit1638, setLimit1638] = useState(80);

  // Disyllabic 4-tier state
  const [qDisyl, setQDisyl] = useState('');
  const [tierFilter, setTierFilter] = useState<number>(1);
  const [limitDisyl, setLimitDisyl] = useState(80);

  // Word families & voice pairs state
  const [famSub, setFamSub] = useState<'families' | 'voice'>('families');
  const [qFam, setQFam] = useState('');
  const [famGroup, setFamGroup] = useState('all');
  const [limitFam, setLimitFam] = useState(40);
  const [limitVoice, setLimitVoice] = useState(60);

  const fontSpec = TIBETAN_FONTS.find((f) => f.key === fontKey) || TIBETAN_FONTS[0];

  const catLabelMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of CATEGORIES_1638) m.set(c.id, `${c.pos}・${c.label}`);
    return m;
  }, []);

  const filtered1638 = useMemo(() => {
    const q = q1638.trim().toLowerCase();
    return WORDS_1638.filter((w) => {
      if (catFilter !== 'all' && w.c !== catFilter) return false;
      if (q) {
        return `${w.t} ${w.w} ${w.m} ${w.p || ''}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [q1638, catFilter]);

  const filteredDisyl = useMemo(() => {
    const q = qDisyl.trim().toLowerCase();
    return DISYLLABIC_WORDS.filter((w) => {
      if (tierFilter !== 0 && w.lv !== tierFilter) return false;
      if (q) {
        return `${w.t} ${w.w} ${w.m}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [qDisyl, tierFilter]);

  const filteredFamilies = useMemo(() => {
    const q = qFam.trim().toLowerCase();
    return WORD_FAMILIES.filter((f) => {
      if (famGroup !== 'all' && f.g !== famGroup) return false;
      if (q) {
        if (f.id.toLowerCase().includes(q)) return true;
        if ((f.note || '').toLowerCase().includes(q)) return true;
        return f.items.some((it) => `${it.t} ${it.w} ${it.g}`.toLowerCase().includes(q));
      }
      return true;
    });
  }, [qFam, famGroup]);

  const filteredVoice = useMemo(() => {
    const q = qFam.trim().toLowerCase();
    if (!q) return VOICE_PAIRS;
    return VOICE_PAIRS.filter((p) =>
      `${p.at} ${p.aw} ${p.ag} ${p.ct} ${p.cw} ${p.cg}`.toLowerCase().includes(q),
    );
  }, [qFam]);

  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      {/* Header + Font Switcher + Tabs */}
      <div className="paper-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            {onBackToSyllabus && (
              <button
                type="button"
                onClick={onBackToSyllabus}
                className="text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 mb-1 hover:underline"
                style={{ color: 'var(--tibetan)' }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回藏語課程路線</span>
              </button>
            )}
            <div className="text-[11.5px] font-mono" style={{ color: 'var(--tibetan)' }}>
              常用 1,638 詞 · 雙音節四級 3,177 詞 · 張濟川《藏語詞族研究》660 詞族 & 247 語態對
            </div>
            <h1 className="apple-display text-[22px] sm:text-[28px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              藏語常用詞庫與詞族工坊
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setMaskMeanings((v) => !v)}
            className="soft-cta px-3.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            {maskMeanings ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{maskMeanings ? '顯示全部釋義' : '開啟遮義自測模式'}</span>
          </button>
        </div>

        {/* Register Distinction Notice: Literary vs. Everyday Spoken Tibetan */}
        <div
          className="rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-[12.5px]"
          style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-accent)' }}
        >
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--amber)' }} />
            <div style={{ color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>語域提醒（書面語 vs. 現代口語）：</strong>
              本詞庫收錄大量<strong>古典書面藏語（ཡིག་སྐད）與佛典文獻詞彙</strong>（特別是三/四級雙音節詞、張濟川詞族與古典虛詞如{' '}
              <code>bdag / khyod / rnams / ci / shin tu / zas</code>）。若要練習<strong>日常拉薩口語會話</strong>，請優先使用專為口語編排的「純口語詞彙・詞卡與避坑表」，避免開口說出「文言文」！
            </div>
          </div>
          {onOpenSpokenStudio && (
            <button
              type="button"
              onClick={onOpenSpokenStudio}
              className="soft-cta px-3 py-1.5 text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
              style={{ color: 'var(--emerald)', borderColor: 'var(--success-border)' }}
            >
              <span>前往純口語詞卡與避坑表</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 4 Main Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'core1638' as const, label: `① 常用 1,638 詞（22 主題）`, icon: BookOpen },
            { id: 'disyllabic' as const, label: `② 雙音節詞分四級 (${DISYLLABIC_WORDS.length})`, icon: Layers },
            { id: 'families' as const, label: `③ 藏語詞族 (${WORD_FAMILIES.length}) & 語態對 (${VOICE_PAIRS.length})`, icon: GitBranch },
            { id: 'morphology' as const, label: '④ 輔音詞綴功能 & 虛詞接續十律', icon: Sparkles },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className="px-3.5 py-1.5 rounded-full text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--tibetan)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* 6-Font Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t text-[11.5px]" style={{ borderColor: 'var(--border-hairline)' }}>
          <span style={{ color: 'var(--text-muted)' }}>六種書體即時預覽：</span>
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

      {/* TAB 1: 1,638 COMMON WORDS */}
      {tab === 'core1638' && (
        <div className="space-y-4">
          <div className="paper-card rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[220px]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={q1638}
                  onChange={(e) => {
                    setQ1638(e.target.value);
                    setLimit1638(80);
                  }}
                  placeholder="搜尋藏文、Wylie 或中文（如 宗教、飲食、敬語、sangs rgyas、dge rgan）..."
                  className="w-full bg-transparent border-0 outline-none text-[13px]"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
              <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                {filtered1638.length} / {WORDS_1638.length} 詞
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCatFilter('all');
                  setLimit1638(80);
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] cursor-pointer"
                style={{
                  backgroundColor: catFilter === 'all' ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                  color: catFilter === 'all' ? 'var(--tibetan)' : 'var(--text-secondary)',
                  border: `1px solid ${catFilter === 'all' ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                }}
              >
                全部主題 ({WORDS_1638.length})
              </button>
              {CATEGORIES_1638.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCatFilter(c.id);
                    setLimit1638(80);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11.5px] cursor-pointer"
                  style={{
                    backgroundColor: catFilter === c.id ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                    color: catFilter === c.id ? 'var(--tibetan)' : 'var(--text-secondary)',
                    border: `1px solid ${catFilter === c.id ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filtered1638.slice(0, limit1638).map((w) => {
              const id = `1638-${w.n}`;
              const hidden = maskMeanings && !revealedIds[id];
              return (
                <div
                  key={id}
                  onClick={() => maskMeanings && toggleReveal(id)}
                  className={`paper-card rounded-xl p-3.5 space-y-1.5 ${maskMeanings ? 'cursor-pointer' : ''}`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10.5px]">
                    <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                      #{w.n} · {catLabelMap.get(w.c) || w.c}
                    </span>
                    {w.p && (
                      <span className="font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}>
                        {w.p}
                      </span>
                    )}
                  </div>
                  <div className={`${fontSpec.cssClass} text-[22px] leading-relaxed`} style={{ color: 'var(--text-primary)' }}>
                    {w.t || w.w}
                  </div>
                  <div className="iast-text text-[12px]" style={{ color: 'var(--accent)' }}>
                    {w.w}
                  </div>
                  <div
                    className="text-[13px] font-medium pt-1 border-t"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: hidden ? 'var(--text-muted)' : 'var(--text-primary)',
                    }}
                  >
                    {hidden ? '點擊卡片顯示中文釋義…' : w.m}
                  </div>
                </div>
              );
            })}
          </div>

          {filtered1638.length > limit1638 && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setLimit1638((n) => n + 100)}
                className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
              >
                載入更多（已顯示 {limit1638} / {filtered1638.length}）
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 4-TIER DISYLLABIC WORDS (3,177 WORDS) */}
      {tab === 'disyllabic' && (
        <div className="space-y-4">
          <div className="paper-card rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { lv: 1, label: `第一級・核心入門 (${TIER_COUNTS['1'] || 0})` },
                { lv: 2, label: `第二級・基礎進階 (${TIER_COUNTS['2'] || 0})` },
                { lv: 3, label: `第三級・中階書面 (${TIER_COUNTS['3'] || 0})` },
                { lv: 4, label: `第四級・高階閱讀 (${TIER_COUNTS['4'] || 0})` },
                { lv: 0, label: `全部四級 (${DISYLLABIC_WORDS.length})` },
              ].map((t) => (
                <button
                  key={t.lv}
                  type="button"
                  onClick={() => {
                    setTierFilter(t.lv);
                    setLimitDisyl(80);
                  }}
                  className="px-3 py-1.5 rounded-full text-[12px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: tierFilter === t.lv ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: tierFilter === t.lv ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${tierFilter === t.lv ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[220px]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={qDisyl}
                  onChange={(e) => {
                    setQDisyl(e.target.value);
                    setLimitDisyl(80);
                  }}
                  placeholder="搜尋雙音節藏文、Wylie（如 kun rdzob, bkra shis, skad cha）或中文..."
                  className="w-full bg-transparent border-0 outline-none text-[13px]"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
              <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                符合：{filteredDisyl.length} 詞
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredDisyl.slice(0, limitDisyl).map((w, idx) => {
              const id = `ds-${w.lv}-${w.n}-${idx}`;
              const hidden = maskMeanings && !revealedIds[id];
              return (
                <div
                  key={id}
                  onClick={() => maskMeanings && toggleReveal(id)}
                  className={`paper-card rounded-xl p-3.5 space-y-1.5 ${maskMeanings ? 'cursor-pointer' : ''}`}
                >
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span
                      className="font-mono font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      第 {w.lv} 級 #{w.n}
                    </span>
                  </div>
                  <div className={`${fontSpec.cssClass} text-[22px] leading-relaxed`} style={{ color: 'var(--text-primary)' }}>
                    {w.t || w.w}
                  </div>
                  <div className="iast-text text-[12px]" style={{ color: 'var(--tibetan)' }}>
                    {w.w}
                  </div>
                  <div
                    className="text-[13px] font-medium pt-1 border-t"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: hidden ? 'var(--text-muted)' : 'var(--text-primary)',
                    }}
                  >
                    {hidden ? '點擊卡片顯示中文釋義…' : w.m}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredDisyl.length > limitDisyl && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setLimitDisyl((n) => n + 100)}
                className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
              >
                載入更多（已顯示 {limitDisyl} / {filteredDisyl.length}）
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: WORD FAMILIES (660) & CAUSATIVE/SIMPLEX VOICE PAIRS (247) */}
      {tab === 'families' && (
        <div className="space-y-4">
          <div className="paper-card rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFamSub('families')}
                  className="px-3.5 py-1.5 rounded-full text-[12.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: famSub === 'families' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: famSub === 'families' ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${famSub === 'families' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  A–J 同源詞族 ({WORD_FAMILIES.length} 族)
                </button>
                <button
                  type="button"
                  onClick={() => setFamSub('voice')}
                  className="px-3.5 py-1.5 rounded-full text-[12.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: famSub === 'voice' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: famSub === 'voice' ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${famSub === 'voice' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  自動 ↔ 使動同根語態對 ({VOICE_PAIRS.length} 對)
                </button>
              </div>

              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[220px] max-w-md"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={qFam}
                  onChange={(e) => setQFam(e.target.value)}
                  placeholder="搜尋詞族編號（A7）、藏文、Wylie（grol, sgrol, gang）或釋義..."
                  className="w-full bg-transparent border-0 outline-none text-[13px]"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            {famSub === 'families' && (
              <div className="flex flex-wrap items-center gap-1.5">
                {FAMILY_GROUPS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setFamGroup(g);
                      setLimitFam(40);
                    }}
                    className="px-2.5 py-0.5 rounded-md text-[11.5px] font-mono cursor-pointer"
                    style={{
                      backgroundColor: famGroup === g ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                      color: famGroup === g ? 'var(--tibetan)' : 'var(--text-muted)',
                      border: `1px solid ${famGroup === g ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {g === 'all' ? '全部 A–J' : `${g} 組`}
                  </button>
                ))}
                <span className="text-[11.5px] font-mono ml-auto" style={{ color: 'var(--text-muted)' }}>
                  符合 {filteredFamilies.length} 詞族
                </span>
              </div>
            )}
          </div>

          {famSub === 'families' ? (
            <div className="space-y-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                {filteredFamilies.slice(0, limitFam).map((fam) => (
                  <div key={fam.id} className="paper-card rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-[12px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                      >
                        詞族 {fam.id}（{fam.items.length} 同源詞）
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {fam.items.slice(0, 12).map((it, ii) => (
                        <div
                          key={ii}
                          className="rounded-lg px-3 py-1.5 flex flex-wrap items-baseline justify-between gap-2"
                          style={{ backgroundColor: 'var(--bg-subtle)' }}
                        >
                          <div className="flex items-baseline gap-2 min-w-0">
                            {it.t && (
                              <span className={`${fontSpec.cssClass} text-[18px] shrink-0`} style={{ color: 'var(--text-primary)' }}>
                                {it.t}
                              </span>
                            )}
                            <span className="iast-text text-[12px] truncate" style={{ color: 'var(--accent)' }}>
                              {it.w}
                            </span>
                          </div>
                          <span className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                            {it.g}
                          </span>
                        </div>
                      ))}
                    </div>
                    {fam.note && (
                      <div className="text-[11.5px] leading-relaxed pt-1" style={{ color: 'var(--text-muted)' }}>
                        {fam.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {filteredFamilies.length > limitFam && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setLimitFam((n) => n + 40)}
                    className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
                  >
                    載入更多詞族（已顯示 {limitFam} / {filteredFamilies.length}）
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div
                className="rounded-2xl overflow-x-auto"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <table className="w-full border-collapse min-w-[680px] text-[13px]">
                  <thead>
                    <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                      <th className="text-left p-3 w-12">#</th>
                      <th className="text-left p-3">自動／不及物（Simplex / 自動詞）</th>
                      <th className="text-left p-3">使動／他動（Causative / 使動詞）</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVoice.slice(0, limitVoice).map((p) => (
                      <tr key={p.n} className="border-b align-top" style={{ borderColor: 'var(--border-hairline)' }}>
                        <td className="px-3 py-3 font-mono text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                          {p.n}
                        </td>
                        <td className="px-3 py-3 space-y-0.5">
                          <div className="flex items-baseline gap-2">
                            {p.at && <span className={`${fontSpec.cssClass} text-[19px]`}>{p.at}</span>}
                            <span className="iast-text text-[12.5px]" style={{ color: 'var(--tibetan)' }}>
                              {p.aw}
                            </span>
                          </div>
                          <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                            {p.ag}
                          </div>
                        </td>
                        <td className="px-3 py-3 space-y-0.5">
                          <div className="flex items-baseline gap-2">
                            {p.ct && <span className={`${fontSpec.cssClass} text-[19px]`}>{p.ct}</span>}
                            <span className="iast-text text-[12.5px]" style={{ color: 'var(--accent)' }}>
                              {p.cw}
                            </span>
                          </div>
                          <div className="text-[12.5px]" style={{ color: 'var(--text-primary)' }}>
                            {p.cg}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredVoice.length > limitVoice && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setLimitVoice((n) => n + 80)}
                    className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
                  >
                    載入更多語態對（已顯示 {limitVoice} / {filteredVoice.length}）
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: CONSONANT AFFIX FUNCTIONS & 10 PARTICLE ATTACHMENT RULES */}
      {tab === 'morphology' && (
        <div className="space-y-5">
          <div className="paper-card rounded-2xl p-5 space-y-3 overflow-x-auto">
            <h2 className="text-[16px] font-semibold m-0">
              藏語輔音詞綴功能速查表（張濟川《藏語詞族研究》形態篇）
            </h2>
            <table className="w-full border-collapse min-w-[680px] text-[13px]">
              <thead>
                <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-2.5">詞綴</th>
                  <th className="text-left p-2.5">位置</th>
                  <th className="text-left p-2.5">核心構詞／構形功能</th>
                  <th className="text-left p-2.5">典型例證</th>
                </tr>
              </thead>
              <tbody>
                {CONSONANT_AFFIX_FUNCTIONS.map((a, idx) => (
                  <tr key={idx} className="border-b align-top" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2.5 font-mono font-bold" style={{ color: 'var(--accent)' }}>
                      {a.affix}{' '}
                      <span className={`${fontSpec.cssClass} text-[17px] font-normal ml-1`}>{a.tib}</span>
                    </td>
                    <td className="p-2.5 text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      {a.position}
                    </td>
                    <td className="p-2.5 leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {a.functions}
                    </td>
                    <td className="p-2.5 text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {a.examples}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="paper-card rounded-2xl p-5 space-y-3">
            <h2 className="text-[16px] font-semibold m-0">
              藏文虛詞接續法十條總訣（依前音節後加字一秒判斷變體）
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {TEN_PARTICLE_ATTACHMENT_RULES.map((r) => (
                <div
                  key={r.num}
                  className="rounded-xl p-3.5 space-y-1"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold" style={{ color: 'var(--accent)' }}>
                      {r.num}. {r.nameZh}
                    </span>
                    <span className={`${fontSpec.cssClass} text-[15px]`} style={{ color: 'var(--tibetan)' }}>
                      {r.nameTib}
                    </span>
                  </div>
                  <div className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {r.rule}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
