import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Grid3X3,
  Search,
  Sparkles,
  Table2,
} from 'lucide-react';
import {
  FANQIE_PRACTICE_CARDS,
  GUANGYUN_206_SERIES,
  MC_37_INITIALS,
  OC_FRONTIER_CARDS,
  OC_TL_DIAGNOSTIC,
  OLD_CHINESE_30_GROUPS,
  deriveMandarinReflex,
  type McGrade,
  type McKaiHe,
  type McTone,
} from '../data/zh_phon_studio';

type PhonStudioTab = 'simulator' | 'guangyun' | 'old_early';

const ALL_SHES = Array.from(new Set(GUANGYUN_206_SERIES.map((r) => r.she)));

export function ZhPhonStudioView({
  onBackToSyllabus,
  onStartLesson,
}: {
  onBackToSyllabus: () => void;
  onStartLesson: (unitId?: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<PhonStudioTab>('simulator');

  // Simulator state
  const [initName, setInitName] = useState<string>('定');
  const [kaihe, setKaihe] = useState<McKaiHe>('開口');
  const [grade, setGrade] = useState<McGrade>('一等');
  const [tone, setTone] = useState<McTone>('上');
  const [revealedFanqie, setRevealedFanqie] = useState<Record<string, boolean>>({});

  // Guangyun 206 filter state
  const [sheFilter, setSheFilter] = useState<string>('all');
  const [usageFilter, setUsageFilter] = useState<'all' | '獨用' | '同用'>('all');
  const [rimeQuery, setRimeQuery] = useState('');

  const selectedInit = useMemo(
    () => MC_37_INITIALS.find((i) => i.name === initName) || MC_37_INITIALS[0],
    [initName],
  );
  const reflex = useMemo(
    () => deriveMandarinReflex(selectedInit, kaihe, grade, tone),
    [selectedInit, kaihe, grade, tone],
  );

  const filteredSeries = useMemo(() => {
    const q = rimeQuery.trim();
    return GUANGYUN_206_SERIES.filter((r) => {
      if (sheFilter !== 'all' && r.she !== sheFilter) return false;
      if (usageFilter !== 'all' && r.usage !== usageFilter) return false;
      if (!q) return true;
      return (
        r.she.includes(q) ||
        r.ping.includes(q) ||
        r.shang.includes(q) ||
        r.qu.includes(q) ||
        r.ru.includes(q) ||
        r.usageGroup.includes(q) ||
        r.grade.includes(q)
      );
    });
  }, [sheFilter, usageFilter, rimeQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToSyllabus}
          className="ghost-btn px-3 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回漢語音韻學 12 課路線</span>
        </button>

        <button
          type="button"
          onClick={() => onStartLesson('zh-phon-u06')}
          className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          style={{ color: 'var(--phonology)' }}
        >
          <span>前往第 6 課：中古至現代演變規律</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Hero */}
      <section className="paper-card rounded-[24px] p-6 sm:p-7 space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="text-[24px] font-semibold tracking-wider" style={{ color: 'var(--phonology)' }}>
              切韻・韻鏡
            </span>
            <span
              className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
              style={{ backgroundColor: 'var(--phonology-soft)', color: 'var(--phonology)' }}
            >
              漢語音韻互動工坊
            </span>
          </div>
          <h1 className="apple-heading text-[22px] sm:text-[26px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            中古→普通話音變推演器、《廣韻》206 韻獨用同用總表與上古三十部
          </h1>
          <p className="text-[13.5px] m-0 max-w-3xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            自由組合中古三十七聲母、開合四等與平上去入四聲，即時推導現代普通話讀音與觸發音變律；並內建完整 61 韻系（206 韻）獨用／同用檢索表，以及上古三十部對轉矩陣、<code>*T-</code>／<code>*L-</code> 諧聲診斷與小舌音・複聲母前沿速查。
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {(
            [
              { id: 'simulator', label: '① 中古→現代音變推演器 & 反切實戰', icon: Compass },
              { id: 'guangyun', label: '② 《廣韻》206 韻獨用同用總表 (61 韻系)', icon: Table2 },
              { id: 'old_early', label: '③ 上古三十部・*T-/*L- 診斷與複聲母前沿', icon: Grid3X3 },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className="pressable px-4 py-2 rounded-full text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--phonology)' : 'var(--bg-subtle)',
                  color: active ? '#042f2e' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===================== TAB 1: SOUND-CHANGE SIMULATOR + FANQIE ===================== */}
      {activeTab === 'simulator' && (
        <div className="space-y-6">
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--phonology)' }} />
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                中古三十七聲母 × 開合四等 × 四聲 → 現代普通話實時推演
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Controls */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    1. 選擇中古聲母（《廣韻》三十七聲母）：
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {MC_37_INITIALS.map((ini) => {
                      const active = ini.name === initName;
                      return (
                        <button
                          key={ini.name}
                          type="button"
                          onClick={() => setInitName(ini.name)}
                          className="pressable px-2.5 py-1 rounded-lg text-[12.5px] cursor-pointer inline-flex items-baseline gap-1"
                          style={{
                            backgroundColor: active ? 'var(--phonology)' : 'var(--bg-subtle)',
                            color: active ? '#042f2e' : 'var(--text-primary)',
                            border: `1px solid ${active ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                            fontWeight: active ? 700 : 500,
                          }}
                          title={`${ini.group} · ${ini.phonation} · IPA ${ini.ipa}`}
                        >
                          <span>{ini.name}</span>
                          <span className="font-mono text-[10.5px] opacity-75">{ini.ipa}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      2. 開口／合口：
                    </div>
                    <div className="flex gap-1.5">
                      {(['開口', '合口'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setKaihe(k)}
                          className="pressable flex-1 py-1.5 rounded-lg text-[12.5px] font-medium cursor-pointer"
                          style={{
                            backgroundColor: kaihe === k ? 'var(--phonology-soft)' : 'var(--bg-subtle)',
                            color: kaihe === k ? 'var(--phonology)' : 'var(--text-secondary)',
                            border: `1px solid ${kaihe === k ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                          }}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      3. 等第：
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['一等', '二等', '三等', '四等'] as const).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGrade(g)}
                          className="pressable py-1.5 rounded-lg text-[12px] font-medium cursor-pointer"
                          style={{
                            backgroundColor: grade === g ? 'var(--phonology-soft)' : 'var(--bg-subtle)',
                            color: grade === g ? 'var(--phonology)' : 'var(--text-secondary)',
                            border: `1px solid ${grade === g ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                          }}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      4. 中古四聲：
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['平', '上', '去', '入'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTone(t)}
                          className="pressable py-1.5 rounded-lg text-[12px] font-medium cursor-pointer"
                          style={{
                            backgroundColor: tone === t ? 'var(--phonology-soft)' : 'var(--bg-subtle)',
                            color: tone === t ? 'var(--phonology)' : 'var(--text-secondary)',
                            border: `1px solid ${tone === t ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                          }}
                        >
                          {t}聲
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Live Result Card */}
              <div
                className="lg:col-span-5 rounded-2xl p-5 flex flex-col justify-between gap-4"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--phonology)' }}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="font-mono font-semibold" style={{ color: 'var(--phonology)' }}>
                      {selectedInit.name}母 [{selectedInit.ipa}] · {selectedInit.group} · {selectedInit.phonation}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px]" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                      36 字母：{selectedInit.letter36}
                    </span>
                  </div>
                  <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                    輸入條件：{kaihe} · {grade} · {tone}聲（例字參考：{selectedInit.example}）
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <div className="rounded-xl px-4 py-3" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}>
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>普通話聲母演變結果</div>
                    <div className="text-[20px] font-bold font-mono" style={{ color: 'var(--phonology)' }}>
                      {reflex.mandarinInitial}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl px-3.5 py-2.5" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>普通話聲調</div>
                      <div className="text-[13.5px] font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                        {reflex.mandarinTone}
                      </div>
                    </div>
                    <div className="rounded-xl px-3.5 py-2.5" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>現代四呼歸向</div>
                      <div className="text-[13.5px] font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                        {reflex.mandarinHu}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11.5px] font-semibold" style={{ color: 'var(--text-muted)' }}>觸發歷史音變規則：</div>
                  <ul className="m-0 pl-4 space-y-1 text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {reflex.rulesApplied.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Fanqie Practice Cards */}
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
            <h2 className="apple-heading text-[17px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              經典《廣韻》反切實戰卡片（點擊揭曉古今推演與避坑提示）
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {FANQIE_PRACTICE_CARDS.map((card) => {
                const open = Boolean(revealedFanqie[card.char]);
                return (
                  <button
                    key={card.char}
                    type="button"
                    onClick={() => setRevealedFanqie((p) => ({ ...p, [card.char]: !p[card.char] }))}
                    className="pressable rounded-2xl p-4 text-left cursor-pointer space-y-2"
                    style={{
                      backgroundColor: open ? 'var(--phonology-soft)' : 'var(--bg-subtle)',
                      border: `1px solid ${open ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="text-[24px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {card.char}
                      </span>
                      <span className="font-mono text-[13px] font-semibold" style={{ color: 'var(--phonology)' }}>
                        {card.fanqie}
                      </span>
                    </div>
                    <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      上字：{card.upper} · 下字：{card.lower}
                    </div>
                    {open ? (
                      <div className="pt-2 border-t space-y-1" style={{ borderColor: 'var(--border-hairline)' }}>
                        <div className="font-mono text-[15px] font-bold" style={{ color: 'var(--phonology)' }}>
                          普通話：{card.modern}
                        </div>
                        <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                          {card.trapZh}
                        </div>
                      </div>
                    ) : (
                      <div className="text-[11.5px]" style={{ color: 'var(--phonology)' }}>
                        點擊揭曉普通話讀音與演變避坑 →
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ===================== TAB 2: GUANGYUN 206 RIMES ===================== */}
      {activeTab === 'guangyun' && (
        <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                《廣韻》206 韻獨用／同用＆十六攝四聲相承全表（61 韻系）
              </h2>
              <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                上平 28 ＋ 下平 29 ＋ 上 55 ＋ 去 60 ＋ 入 34 ＝ 206 韻；支援依十六攝、獨用／同用與韻目即時檢索。
              </p>
            </div>
            <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
              顯示 {filteredSeries.length} / {GUANGYUN_206_SERIES.length} 韻系
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="flex-1 min-w-[200px] flex items-center gap-2 px-3.5 py-2 rounded-xl"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={rimeQuery}
                onChange={(e) => setRimeQuery(e.target.value)}
                placeholder="搜尋韻目（如 東、支、齊、祭、陽、侵）或攝名…"
                className="w-full bg-transparent border-0 outline-none text-[13px]"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            <select
              value={sheFilter}
              onChange={(e) => setSheFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-[12.5px]"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)' }}
            >
              <option value="all">全部十六攝</option>
              {ALL_SHES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              value={usageFilter}
              onChange={(e) => setUsageFilter(e.target.value as 'all' | '獨用' | '同用')}
              className="px-3 py-2 rounded-xl text-[12.5px]"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)' }}
            >
              <option value="all">全部（獨用＋同用）</option>
              <option value="獨用">僅看獨用韻</option>
              <option value="同用">僅看同用韻</option>
            </select>
          </div>

          <div className="overflow-x-auto max-h-[620px] overflow-y-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead className="sticky top-0" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                <tr style={{ borderBottom: '1.5px solid var(--border-subtle)' }}>
                  {['韻攝', '等第', '平聲 (57)', '上聲 (55)', '去聲 (60)', '入聲 (34)', '獨用／同用標注'].map((h) => (
                    <th key={h} className="text-left py-2.5 px-3 font-semibold" style={{ color: 'var(--phonology)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredSeries.map((r, i) => (
                  <tr
                    key={`${r.she}-${r.ping}-${r.qu}-${i}`}
                    style={{
                      borderBottom: '1px solid var(--border-hairline)',
                      backgroundColor: i % 2 === 1 ? 'var(--bg-subtle)' : 'transparent',
                    }}
                  >
                    <td className="py-2 px-3 font-medium" style={{ color: 'var(--text-primary)' }}>{r.she}</td>
                    <td className="py-2 px-3 text-[12px]" style={{ color: 'var(--text-muted)' }}>{r.grade}</td>
                    <td className="py-2 px-3 font-medium" style={{ color: 'var(--text-primary)' }}>{r.ping}</td>
                    <td className="py-2 px-3" style={{ color: 'var(--text-secondary)' }}>{r.shang}</td>
                    <td className="py-2 px-3" style={{ color: 'var(--text-secondary)' }}>{r.qu}</td>
                    <td className="py-2 px-3" style={{ color: 'var(--text-secondary)' }}>{r.ru}</td>
                    <td className="py-2 px-3">
                      <span
                        className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full mr-1.5"
                        style={{
                          backgroundColor: r.usage === '獨用' ? 'var(--phonology-soft)' : 'var(--bg-card)',
                          color: r.usage === '獨用' ? 'var(--phonology)' : 'var(--text-muted)',
                        }}
                      >
                        {r.usage}
                      </span>
                      <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>{r.usageGroup}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ===================== TAB 3: OLD CHINESE 30 GROUPS ===================== */}
      {activeTab === 'old_early' && (
        <div className="space-y-6">
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4 overflow-x-auto">
            <div>
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                上古漢語三十部陰陽入對轉矩陣（甲舌根・乙舌尖・丙雙唇）
              </h2>
              <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                同一行共享相同主元音與同部位韻尾，橫向即為「陰陽入對轉」關係。
              </p>
            </div>
            <table className="w-full border-collapse text-[13.5px]">
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--border-subtle)' }}>
                  {['韻尾大類', '組別', '陰聲韻', '入聲韻', '陽聲韻', '代表字例'].map((h) => (
                    <th key={h} className="text-left py-2.5 px-3 font-semibold" style={{ color: 'var(--phonology)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {OLD_CHINESE_30_GROUPS.map((g, i) => (
                  <tr
                    key={g.idx}
                    style={{
                      borderBottom: '1px solid var(--border-hairline)',
                      backgroundColor: i % 2 === 1 ? 'var(--bg-subtle)' : 'transparent',
                    }}
                  >
                    <td className="py-2.5 px-3 text-[12.5px]" style={{ color: 'var(--text-muted)' }}>{g.cat}</td>
                    <td className="py-2.5 px-3 font-medium" style={{ color: 'var(--text-primary)' }}>{g.idx}</td>
                    <td className="py-2.5 px-3 font-mono font-semibold" style={{ color: 'var(--phonology)' }}>{g.yin}</td>
                    <td className="py-2.5 px-3 font-mono font-semibold" style={{ color: 'var(--amber)' }}>{g.ru}</td>
                    <td className="py-2.5 px-3 font-mono font-semibold" style={{ color: 'var(--emerald)' }}>{g.yang}</td>
                    <td className="py-2.5 px-3 text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>{g.ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* *T- vs *L- Xiesheng Diagnostic Matrix */}
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4 overflow-x-auto">
            <div>
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                上古 <code>*T-</code> 系（齒齦塞音）vs. <code>*L-</code> 系（邊音）諧聲類型六變量診斷表
              </h2>
              <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                兩系雖共享中古「透定徹澄」，但透過「端知・章昌禪」對立於「書船・心邪・以」即可精準區分並回饋出土古文字考釋。
              </p>
            </div>
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr style={{ borderBottom: '1.5px solid var(--border-subtle)' }}>
                  {['上古諧聲類型', '共有聲母', '端・知', '章・昌・禪', '書・船', '心・邪', '以母 (j-)', '代表聲系與古文字考釋'].map((h) => (
                    <th key={h} className="text-left py-2.5 px-2.5 font-semibold" style={{ color: 'var(--phonology)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {OC_TL_DIAGNOSTIC.map((row, idx) => (
                  <tr
                    key={row.series}
                    style={{
                      borderBottom: '1px solid var(--border-hairline)',
                      backgroundColor: idx % 2 === 1 ? 'var(--bg-subtle)' : 'transparent',
                    }}
                  >
                    <td className="py-3 px-2.5">
                      <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>{row.series}</div>
                      <div className="font-mono text-[11.5px] mt-0.5" style={{ color: 'var(--phonology)' }}>{row.ipa}</div>
                    </td>
                    <td className="py-3 px-2.5 text-[12px]" style={{ color: 'var(--text-secondary)' }}>{row.shared}</td>
                    {([row.duanZhi, row.zhangChangChan, row.shuChuan, row.xinXie, row.yiMu] as const).map((mark, mIdx) => (
                      <td key={mIdx} className="py-3 px-2.5 text-center">
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full font-mono text-[13px] font-bold"
                          style={{
                            backgroundColor: mark === '+' ? 'var(--phonology-soft)' : 'var(--bg-card)',
                            color: mark === '+' ? 'var(--phonology)' : 'var(--text-muted)',
                            border: `1px solid ${mark === '+' ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                          }}
                        >
                          {mark === '+' ? '＋' : '－'}
                        </span>
                      </td>
                    ))}
                    <td className="py-3 px-2.5 space-y-1 max-w-xs">
                      <div className="text-[12.5px] font-medium" style={{ color: 'var(--text-primary)' }}>{row.examples}</div>
                      <div className="text-[11.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{row.paleographyNote}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Old Chinese Frontier Reference Cards */}
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                上古六元音・A/B 類音節、小舌音與五大複輔音前冠速查
              </h2>
              <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                彙整現代上古音構擬核心框架（對應第 9–10 課前沿專論），便於對照梵漢譯音、藏漢同源詞與出土戰國簡帛異文。
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {OC_FRONTIER_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl p-4 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {card.title}
                  </div>
                  <div
                    className="font-mono text-[12px] px-2.5 py-1 rounded-lg inline-block"
                    style={{ backgroundColor: 'var(--phonology-soft)', color: 'var(--phonology)' }}
                  >
                    {card.formula}
                  </div>
                  <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>演變規則：</span>
                    {card.evolution}
                  </div>
                  <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>代表實例：</span>
                    {card.examples}
                  </div>
                  <div className="text-[11.5px] leading-relaxed pt-1 border-t" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-hairline)' }}>
                    {card.note}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
