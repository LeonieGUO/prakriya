import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Database, Layers, Search, Sparkles, Star } from 'lucide-react';
import { TibetanVerbDrillView } from './TibetanVerbDrillView';
import verbs748Data from '../data/tibetan_verbs_748.json';
import {
  HISTORICAL_SOUND_LAWS_VERBS,
  VERB_SEVEN_CLASSES,
} from '../data/tibetan_verb_rules';
import verbinatorData from '../data/tibetan_verbinator.json';

interface Verb748Entry {
  n: number;
  hf: boolean;
  g: string;
  c: string;
  p: string;
  pt: string;
  f: string;
  ft: string;
  pa: string;
  pat: string;
  i: string;
  it: string;
  m: string;
}

interface IrregularVerbEntry {
  n: number;
  hf: boolean;
  raw: string;
  tib: string;
  root: string;
  m: string;
}

interface VerbinatorEntry {
  id: string;
  headWylie: string;
  headTib: string;
  presentWylie: string;
  presentTib: string;
  pastWylie: string;
  pastTib: string;
  futureWylie: string;
  futureTib: string;
  impWylie: string;
  impTib: string;
  volitionality: 'voluntary' | 'involuntary' | 'mixed' | 'unspecified';
  transitivity: 'transitive' | 'intransitive' | 'both' | 'unspecified';
  syntax: string;
  meaning: string;
}

const ALL_748 = verbs748Data.verbs as Verb748Entry[];
const ALL_IRREGULAR = verbs748Data.irregular as IrregularVerbEntry[];
const ALL_VERBINATOR = verbinatorData.verbs as VerbinatorEntry[];

const INITIAL_GROUPS = [
  'all', 'ka', 'kha', 'ga', 'nga', 'ca', 'cha', 'ja', 'nya',
  'ta', 'tha', 'da', 'na', 'pa', 'pha', 'ba', 'ma',
  'tsa', 'tsha', 'dza', 'zha', 'za', 'ʼa', 'ya', 'ra', 'la', 'sha', 'sa', 'ha',
];

export function TibetanVerbCenter({
  fontCssClass = 'tib-uchen',
  onBackToSyllabus,
}: {
  fontCssClass?: string;
  onBackToSyllabus?: () => void;
}) {
  const [tab, setTab] = useState<'drill' | 'table748' | 'rules' | 'verbinator'>('table748');

  // 748-verb filters
  const [q748, setQ748] = useState('');
  const [onlyHighFreq, setOnlyHighFreq] = useState(false);
  const [groupFilter, setGroupFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');
  const [limit748, setLimit748] = useState(60);

  // Irregular filter
  const [qIrreg, setQIrreg] = useState('');

  // Verbinator 2000 filters
  const [verbQuery, setVerbQuery] = useState('');
  const [volFilter, setVolFilter] = useState('all');
  const [transFilter, setTransFilter] = useState('all');
  const [verbLimit, setVerbLimit] = useState(40);

  const filtered748 = useMemo(() => {
    const q = q748.trim().toLowerCase();
    return ALL_748.filter((v) => {
      if (onlyHighFreq && !v.hf) return false;
      if (groupFilter !== 'all' && v.g !== groupFilter) return false;
      if (classFilter !== 'all' && !v.c.startsWith(classFilter)) return false;
      if (q) {
        const hay = `${v.p} ${v.f} ${v.pa} ${v.i} ${v.pt} ${v.ft} ${v.pat} ${v.it} ${v.m} ${v.g} ${v.c}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [q748, onlyHighFreq, groupFilter, classFilter]);

  const filteredIrreg = useMemo(() => {
    const q = qIrreg.trim().toLowerCase();
    if (!q) return ALL_IRREGULAR;
    return ALL_IRREGULAR.filter((v) =>
      `${v.raw} ${v.tib} ${v.root} ${v.m}`.toLowerCase().includes(q),
    );
  }, [qIrreg]);

  const filteredVerbinator = useMemo(() => {
    const q = verbQuery.trim().toLowerCase();
    return ALL_VERBINATOR.filter((v) => {
      if (volFilter !== 'all' && v.volitionality !== volFilter) return false;
      if (transFilter !== 'all' && v.transitivity !== transFilter) return false;
      if (q) {
        const hay = `${v.headWylie} ${v.presentWylie} ${v.pastWylie} ${v.futureWylie} ${v.impWylie} ${v.headTib} ${v.presentTib} ${v.pastTib} ${v.meaning} ${v.syntax}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [verbQuery, volFilter, transFilter]);

  const jumpToClass = (clsCode: string) => {
    setClassFilter(clsCode);
    setOnlyHighFreq(false);
    setGroupFilter('all');
    setQ748('');
    setTab('table748');
  };

  return (
    <main className="space-y-4">
      {/* Header + 3-Tab Switcher */}
      <div
        className="rounded-2xl p-5 space-y-4"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              《藏漢大辭典》748 有變化動詞 · 七類變位規律 · Hill Verbinator 2000 (1,383)
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold m-0 mt-0.5" style={{ fontFamily: 'var(--font-editorial)' }}>
              古典藏語動詞變位與全表中心
            </h1>
          </div>
          {onBackToSyllabus && (
            <button
              type="button"
              onClick={onBackToSyllabus}
              className="ghost-btn px-2.5 py-1 text-[12px] inline-flex items-center gap-1 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回課程目錄</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'drill' as const, label: `★ 全 7 維度動詞抽卡器 (36 核心 + 擴充)`, icon: Sparkles },
            { id: 'table748' as const, label: `① 748 有變化動詞全表（中文釋義）`, icon: BookOpen },
            { id: 'rules' as const, label: `② 動詞變位七大規律 ＋ 不規則表 (${ALL_IRREGULAR.length})`, icon: Layers },
            { id: 'verbinator' as const, label: `③ Verbinator 2000 學術庫 (${ALL_VERBINATOR.length})`, icon: Database },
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
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 0: 7-DIMENSION TIBETAN VERB DRILL & ANKI FSRS FLASHCARD STUDIO */}
      {tab === 'drill' && <TibetanVerbDrillView embedded fontCssClass={fontCssClass} />}

      {/* TAB 1: 748 INFLECTED VERBS (CHINESE GLOSSES + HIGH-FREQ + CLASS TAGS) */}
      {tab === 'table748' && (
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
                  value={q748}
                  onChange={(e) => {
                    setQ748(e.target.value);
                    setLimit748(60);
                  }}
                  placeholder="搜尋藏文、Wylie（如 sgrub, bstan, ʼdzin, byed）或中文釋義（如 讀、說、成就、遮蓋）..."
                  className="w-full bg-transparent border-0 outline-none text-[13px]"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>

              <button
                type="button"
                onClick={() => setOnlyHighFreq((v) => !v)}
                className="px-3 py-1.5 rounded-xl text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: onlyHighFreq ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: onlyHighFreq ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${onlyHighFreq ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                <Star className="w-3.5 h-3.5" />
                <span>僅看高頻動詞</span>
              </button>

              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
              >
                <option value="all">全部變位類（7 大類）</option>
                <option value="1">第 1 類 v—b—bs—os</option>
                <option value="1.1">1.1 標準加 b-/-s</option>
                <option value="1.2">1.2 b- 受阻脫落</option>
                <option value="1.3">1.3 -s 受阻脫落</option>
                <option value="1.4">1.4 僅命令式 a→o</option>
                <option value="1.5">1.5 ʼ- 送氣分化</option>
                <option value="1.6">1.6 o ↔ a 交替</option>
                <option value="2">第 2 類 o—ba—bas—2os</option>
                <option value="3">第 3 類 前後綴脫落</option>
                <option value="4">第 4 類 v—v—(s)—(s)</option>
                <option value="5">第 5 類 ed—b—bs—2os</option>
                <option value="6">第 6 類 v3—d/g3—b—2o</option>
                <option value="7">第 7 類 g- 與異幹互補</option>
              </select>

              <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                {filtered748.length} / {ALL_748.length}
              </span>
            </div>

            {/* Initial Letter Filter Pills */}
            <div className="flex flex-wrap gap-1">
              {INITIAL_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGroupFilter(g);
                    setLimit748(60);
                  }}
                  className="px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer"
                  style={{
                    backgroundColor: groupFilter === g ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: groupFilter === g ? 'var(--accent)' : 'var(--text-muted)',
                    border: `1px solid ${groupFilter === g ? 'var(--border-accent)' : 'transparent'}`,
                  }}
                >
                  {g === 'all' ? '全部字母' : g}
                </button>
              ))}
            </div>
          </div>

          <div
            className="rounded-2xl overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <table className="w-full border-collapse min-w-[780px] text-[13px]">
              <thead>
                <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-3 w-14">#</th>
                  <th className="text-left p-3">現在 PRS</th>
                  <th className="text-left p-3">未來 FUT</th>
                  <th className="text-left p-3">過去 PST</th>
                  <th className="text-left p-3">祈使 IMP</th>
                  <th className="text-left p-3">變位類</th>
                  <th className="text-left p-3">中文釋義（《藏漢大辭典》）</th>
                </tr>
              </thead>
              <tbody>
                {filtered748.slice(0, limit748).map((v) => (
                  <tr key={v.n} className="border-b align-top" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="px-3 py-3 font-mono text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                      {v.hf && <span style={{ color: 'var(--accent)' }}>★ </span>}
                      {v.n}
                    </td>
                    <td className="px-3 py-3">
                      <div className={`${fontCssClass} text-[20px] leading-[2.1]`} style={{ color: 'var(--accent)' }}>
                        {v.pt || '—'}
                      </div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                        {v.p || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className={`${fontCssClass} text-[20px] leading-[2.1]`}>{v.ft || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.f || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className={`${fontCssClass} text-[20px] leading-[2.1]`}>{v.pat || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.pa || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className={`${fontCssClass} text-[20px] leading-[2.1]`}>{v.it || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.i || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => setClassFilter(v.c)}
                        className="font-mono text-[11px] px-2 py-0.5 rounded cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--tibetan)', border: '1px solid var(--border-hairline)' }}
                      >
                        類 {v.c}
                      </button>
                    </td>
                    <td className="px-3 py-3 text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {v.m}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered748.length > limit748 && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setLimit748((n) => n + 80)}
                className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
              >
                載入更多動詞（已顯示 {limit748} / {filtered748.length}）
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 7-CLASS CONJUGATION RULES + HISTORICAL PHONOLOGY + IRREGULAR VERBS */}
      {tab === 'rules' && (
        <div className="space-y-5">
          {/* 4 Historical Phonological Laws */}
          <div className="paper-card rounded-2xl p-5 space-y-3">
            <h2 className="text-[16px] font-semibold m-0 inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>破解藏語「不規則變位」的四大古音韻底層規律</span>
            </h2>
            <p className="text-[12.5px] m-0" style={{ color: 'var(--text-muted)' }}>
              看似繁複的 748 個動詞變位，其實 90% 以上都由同一套前綴／後綴（`ʼ- / b- / d-g- / -s`）經過下面四條語音與拼寫過濾器自動派生而來：
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {HISTORICAL_SOUND_LAWS_VERBS.map((law, idx) => (
                <div
                  key={idx}
                  className="rounded-xl p-3.5 space-y-1.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[13.5px] font-semibold" style={{ color: 'var(--accent)' }}>
                    {law.title}
                  </div>
                  <div className="font-mono text-[12px] px-2.5 py-1 rounded-lg" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)' }}>
                    {law.formula}
                  </div>
                  <div className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {law.note}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7 Morphological Classes covering all 748 verbs */}
          <div className="space-y-3">
            <h2 className="text-[16px] font-semibold m-0">
              七大變位公式全景（點擊「篩選本類」直接查表練習）
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              {VERB_SEVEN_CLASSES.map((cls) => (
                <div key={cls.id} className="paper-card rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        {cls.majorGroup}
                      </div>
                      <h3 className="text-[14.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                        {cls.titleZh}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToClass(cls.code)}
                      className="soft-cta px-2.5 py-1 text-[11.5px] font-medium cursor-pointer shrink-0"
                    >
                      篩選本類 ({cls.count}) →
                    </button>
                  </div>

                  <div
                    className="font-mono text-[12.5px] px-3 py-1.5 rounded-lg inline-block"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                  >
                    {cls.formula}
                  </div>

                  <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                    {cls.ruleZh}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    {cls.examples.map((ex, ei) => (
                      <div
                        key={ei}
                        className="rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                      >
                        <div>
                          <div className={`${fontCssClass} text-[17.5px]`} style={{ color: 'var(--text-primary)' }}>
                            {ex.tib}
                          </div>
                          <div className="iast-text text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                            {ex.wylie} ({ex.root})
                          </div>
                        </div>
                        <span className="text-[12.5px] font-medium" style={{ color: 'var(--accent)' }}>
                          {ex.meaning}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 147 Irregular Verbs Quick Reference */}
          <div className="paper-card rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[16px] font-semibold m-0">
                  藏語不規則與例外動詞速查表（共 {ALL_IRREGULAR.length} 詞，方括號表例外項）
                </h2>
                <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  將 748 個動詞套用七大公式後，剩餘唯一需要單獨留意的例外形態集中於此表。
                </p>
              </div>
              <input
                type="text"
                value={qIrreg}
                onChange={(e) => setQIrreg(e.target.value)}
                placeholder="篩選不規則動詞..."
                className="rounded-xl px-3 py-1.5 text-[12.5px] outline-none w-56"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)' }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[420px] overflow-y-auto pr-1">
              {filteredIrreg.map((v) => (
                <div
                  key={v.n}
                  className="rounded-xl px-3.5 py-2.5 flex items-start justify-between gap-3"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className={`${fontCssClass} text-[17px]`} style={{ color: 'var(--text-primary)' }}>
                      {v.tib}
                    </div>
                    <div className="font-mono text-[11.5px]" style={{ color: 'var(--accent)' }}>
                      {v.hf ? '★ ' : ''}{v.raw} {v.root ? `√${v.root}` : ''}
                    </div>
                  </div>
                  <div className="text-[12.5px] text-right shrink-0" style={{ color: 'var(--text-secondary)' }}>
                    {v.m}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NATHAN HILL VERBINATOR 2000 (1,383 VERBS) */}
      {tab === 'verbinator' && (
        <div className="space-y-4">
          <div className="paper-card rounded-2xl p-4 flex flex-wrap items-center gap-2.5">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[220px]"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={verbQuery}
                onChange={(e) => setVerbQuery(e.target.value)}
                placeholder="輸入 Wylie（如 byed, bsgrubs, 'gro, gtong）、藏文或英文釋義..."
                className="w-full bg-transparent border-0 outline-none text-[13px]"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            <select
              value={volFilter}
              onChange={(e) => setVolFilter(e.target.value)}
              className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
            >
              <option value="all">全部自主性</option>
              <option value="voluntary">自主 Voluntary</option>
              <option value="involuntary">非自主 Involuntary</option>
              <option value="mixed">雙重 Mixed</option>
            </select>

            <select
              value={transFilter}
              onChange={(e) => setTransFilter(e.target.value)}
              className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
            >
              <option value="all">全部及物性</option>
              <option value="transitive">及物 Transitive</option>
              <option value="intransitive">不及物 Intransitive</option>
            </select>

            <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
              {filteredVerbinator.length} 動詞
            </span>
          </div>

          <div
            className="rounded-2xl overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <table className="w-full border-collapse min-w-[780px] text-[13px]">
              <thead>
                <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-3">現在 PRS</th>
                  <th className="text-left p-3">過去 PST</th>
                  <th className="text-left p-3">未來 FUT</th>
                  <th className="text-left p-3">祈使 IMP</th>
                  <th className="text-left p-3">屬性與格框架</th>
                  <th className="text-left p-3">釋義（Hill Verbinator 2000）</th>
                </tr>
              </thead>
              <tbody>
                {filteredVerbinator.slice(0, verbLimit).map((v) => (
                  <tr key={v.id} className="border-b align-top" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="px-3 py-3.5">
                      <div className={`${fontCssClass} text-[20px] py-1 leading-[2.3]`} style={{ color: 'var(--accent)' }}>
                        {v.presentTib || '—'}
                      </div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                        {v.presentWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className={`${fontCssClass} text-[20px] py-1 leading-[2.3]`}>{v.pastTib || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.pastWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className={`${fontCssClass} text-[20px] py-1 leading-[2.3]`}>{v.futureTib || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.futureWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className={`${fontCssClass} text-[20px] py-1 leading-[2.3]`}>{v.impTib || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.impWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 space-y-1">
                      {v.syntax && (
                        <div className="font-mono text-[11px] px-2 py-0.5 rounded inline-block" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                          {v.syntax}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1 text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                        {v.volitionality !== 'unspecified' && (
                          <span className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                            {v.volitionality}
                          </span>
                        )}
                        {v.transitivity !== 'unspecified' && (
                          <span className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                            {v.transitivity}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-[12.5px] leading-relaxed max-w-md" style={{ color: 'var(--text-secondary)' }}>
                      {v.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredVerbinator.length > verbLimit && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setVerbLimit((n) => n + 60)}
                className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
              >
                載入更多動詞（已顯示 {verbLimit} / {filteredVerbinator.length}）
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
