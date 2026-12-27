import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  GraduationCap,
  Search,
  Sparkles,
  Table2,
  Volume2,
} from 'lucide-react';
import {
  analyzeTibetanReading,
  INITIAL_CORRESPONDENCE_TABLE,
  READING_DECODER_PRESETS,
  READING_DRILL_QUESTIONS,
  RHYME_CORRESPONDENCE_TABLE,
  SIX_STEP_READING_RULES,
} from '../data/tibetan_phonology_rules';

export function TibetanReadingLab({ fontCssClass = 'tib-uchen' }: { fontCssClass?: string }) {
  const [subTab, setSubTab] = useState<'decoder' | 'rules' | 'tables' | 'drill'>('decoder');
  const [inputText, setInputText] = useState('བསྒྲུབས');
  const [tableQuery, setTableQuery] = useState('');
  const [pickedMap, setPickedMap] = useState<Record<string, string>>({});

  const analysis = useMemo(() => analyzeTibetanReading(inputText), [inputText]);

  const filteredInitials = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    if (!q) return INITIAL_CORRESPONDENCE_TABLE;
    return INITIAL_CORRESPONDENCE_TABLE.filter((r) =>
      `${r.lhasa} ${r.ipa} ${r.category} ${r.wylieList} ${r.exampleTib} ${r.exampleWylie} ${r.exampleZh}`
        .toLowerCase()
        .includes(q),
    );
  }, [tableQuery]);

  const filteredRhymes = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    if (!q) return RHYME_CORRESPONDENCE_TABLE;
    return RHYME_CORRESPONDENCE_TABLE.filter((r) =>
      `${r.group} ${r.rhymeLabel} ${r.ipa} ${r.wylieCodas} ${r.toneEffect} ${r.exampleTib} ${r.exampleWylie} ${r.exampleLhasa}`
        .toLowerCase()
        .includes(q),
    );
  }, [tableQuery]);

  const drillDone = READING_DRILL_QUESTIONS.filter((q) => Boolean(pickedMap[q.id])).length;
  const drillCorrect = READING_DRILL_QUESTIONS.filter((q) => pickedMap[q.id] === q.answer).length;

  return (
    <div className="space-y-5">
      {/* Banner + Sub-navigation */}
      <div
        className="rounded-2xl p-5 space-y-4"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[11.5px] font-mono" style={{ color: 'var(--tibetan)' }}>
              古今音折合規律 · 拉薩音 15 分鐘拼讀引擎（周季文《藏文拼音教材・拉薩音》體系）
            </div>
            <h2 className="text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              藏語拼讀與古今音折合實驗室
            </h2>
            <p className="text-[13px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              從「定基字 → 下加字變音 → 前／上加字調控聲調與送氣 → 後加字變音變調 → 雙音節連讀變音（前無變調、後無低調、鼻冠音與 b- 前移）」六步貫通古藏文拼寫與現代拉薩讀音。
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'decoder', label: '① 互動拼讀解碼器', icon: Sparkles },
              { id: 'rules', label: '② 六步拼讀口訣（含連讀變音）', icon: Compass },
              { id: 'tables', label: '③ 聲母／韻母古今折合總表', icon: Table2 },
              { id: 'drill', label: `④ 拼讀實戰測驗 (${drillDone}/${READING_DRILL_QUESTIONS.length})`, icon: GraduationCap },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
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

      {/* SUBTAB 1: LIVE INTERACTIVE READING DECODER */}
      {subTab === 'decoder' && (
        <div className="space-y-4">
          <div className="paper-card rounded-2xl p-5 space-y-4">
            <div className="space-y-2">
              <label className="text-[12.5px] font-semibold block" style={{ color: 'var(--text-primary)' }}>
                輸入任意藏文單詞或雙音節詞（即時拆解七構件並逐步推導拉薩音與連讀變音）：
              </label>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="輸入藏文，例如 བསྒྲུབས、ཟླ་བ、དགེ་འདུན、བོད་སྐད..."
                className={`${fontCssClass} w-full rounded-xl px-4 py-3 text-[26px] outline-none`}
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              />
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11.5px] mr-1" style={{ color: 'var(--text-muted)' }}>
                經典示範：
              </span>
              {READING_DECODER_PRESETS.map((p) => (
                <button
                  key={p.tib}
                  type="button"
                  onClick={() => setInputText(p.tib)}
                  className="px-2.5 py-1 rounded-lg text-[12px] cursor-pointer inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: inputText.trim() === p.tib ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: inputText.trim() === p.tib ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${inputText.trim() === p.tib ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  <span className={`${fontCssClass} text-[16px]`}>{p.tib}</span>
                  <span className="text-[11px] opacity-80">{p.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {analysis && (
            <div className="space-y-4">
              {/* Combined Output Hero */}
              <div
                className="rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  border: '1px solid var(--border-accent)',
                }}
              >
                <div className="space-y-1">
                  <div className="text-[11.5px] font-semibold" style={{ color: 'var(--accent)' }}>
                    推導拉薩讀音（含連讀變音）
                  </div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className={`${fontCssClass} text-[32px]`} style={{ color: 'var(--text-primary)' }}>
                      {analysis.input}
                    </span>
                    <span className="font-mono text-[24px] font-bold" style={{ color: 'var(--accent)' }}>
                      {analysis.combinedLhasa}
                    </span>
                  </div>
                </div>
                <div className="text-[12px] space-y-0.5" style={{ color: 'var(--text-secondary)' }}>
                  <div>1 = 高平本調 (55) · 4 = 高降變調 (53)</div>
                  <div>3 = 低升本調 (13) · 2 = 低降變調 (132)</div>
                </div>
              </div>

              {/* Disyllabic Sandhi Notes */}
              {analysis.sandhiNotes.length > 0 && (
                <div
                  className="rounded-2xl p-4 space-y-1.5"
                  style={{ backgroundColor: 'var(--success-soft)', border: '1px solid var(--success-border)' }}
                >
                  <div className="text-[12px] font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--emerald)' }}>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>觸發雙音節連讀變音規律</span>
                  </div>
                  {analysis.sandhiNotes.map((note, idx) => (
                    <div key={idx} className="text-[13px]" style={{ color: 'var(--text-primary)' }}>
                      • {note}
                    </div>
                  ))}
                </div>
              )}

              {/* Per-Syllable 7-Slot Anatomy + Step-by-Step Derivation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysis.syllables.map((syl, si) => (
                  <div key={si} className="paper-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="flex items-baseline gap-2.5">
                        <span className={`${fontCssClass} text-[28px]`}>{syl.tib}</span>
                        <span className="iast-text text-[14px]" style={{ color: 'var(--accent)' }}>
                          {syl.wylie}
                        </span>
                      </div>
                      <span
                        className="font-mono text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
                      >
                        單讀 {syl.lhasa} · {syl.toneLabel}
                      </span>
                    </div>

                    {/* 7-slot pills */}
                    <div className="flex flex-wrap gap-1.5 text-[11.5px]">
                      {syl.prefix && (
                        <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                          前加：{syl.prefix}
                        </span>
                      )}
                      {syl.super && (
                        <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                          上加：{syl.super}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded font-semibold" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                        基字：{syl.root}
                      </span>
                      {syl.sub && (
                        <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--amber)' }}>
                          下加：{syl.sub}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--emerald)' }}>
                        元音：{syl.vowel}
                      </span>
                      {syl.suffix && (
                        <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--tibetan)' }}>
                          後加：{syl.suffix}
                        </span>
                      )}
                      {syl.postSuffix && (
                        <span className="px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--vermilion)' }}>
                          再後加：{syl.postSuffix}
                        </span>
                      )}
                    </div>

                    {/* Step trace */}
                    <ol className="space-y-1.5 m-0 pl-0 list-none text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {syl.steps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: SIX-STEP 15-MINUTE READING RULES */}
      {subTab === 'rules' && (
        <div className="space-y-4">
          {SIX_STEP_READING_RULES.map((card) => (
            <div key={card.id} className="paper-card rounded-2xl p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                    第 {card.step} 步 · {card.titleZh}
                  </h3>
                  <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {card.subtitleZh}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {card.bullets.map((b, bi) => (
                  <div
                    key={bi}
                    className="rounded-xl p-3.5 space-y-2"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="text-[13.5px] font-semibold" style={{ color: 'var(--accent)' }}>
                      {b.rule}
                    </div>
                    <div className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {b.detail}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {b.examples.map((ex, ei) => (
                        <button
                          key={ei}
                          type="button"
                          onClick={() => {
                            setInputText(ex.tib.split('/')[0].trim());
                            setSubTab('decoder');
                          }}
                          className="rounded-lg px-2.5 py-1.5 text-left inline-flex items-baseline gap-2 cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                          title="點擊送入拼讀解碼器"
                        >
                          <span className={`${fontCssClass} text-[18px]`} style={{ color: 'var(--text-primary)' }}>
                            {ex.tib}
                          </span>
                          <span className="font-mono text-[11.5px]" style={{ color: 'var(--accent)' }}>
                            {ex.lhasa}
                          </span>
                          {ex.note && (
                            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              ({ex.note})
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 3: INITIAL & RHYME CORRESPONDENCE TABLES */}
      {subTab === 'tables' && (
        <div className="space-y-4">
          <div
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={tableQuery}
              onChange={(e) => setTableQuery(e.target.value)}
              placeholder="搜尋聲母或韻母折合（如 db、zl、ky、by、-s、-l、捲舌、鼻冠音）..."
              className="w-full bg-transparent border-0 outline-none text-[13px]"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>

          {/* Initials Table */}
          <div className="paper-card rounded-2xl p-5 space-y-3 overflow-x-auto">
            <h3 className="text-[15px] font-semibold m-0">
              聲母古今折合總表（古藏文拼寫 Wylie → 拉薩音與 IPA）
            </h3>
            <table className="w-full border-collapse min-w-[680px] text-[12.5px]">
              <thead>
                <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-2.5">拉薩聲母</th>
                  <th className="text-left p-2.5">IPA</th>
                  <th className="text-left p-2.5">部位／類別</th>
                  <th className="text-left p-2.5">對應古藏文拼寫（Wylie）</th>
                  <th className="text-left p-2.5">例詞</th>
                </tr>
              </thead>
              <tbody>
                {filteredInitials.map((row, ri) => (
                  <tr key={ri} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2.5 font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                      {row.lhasa}
                    </td>
                    <td className="p-2.5 font-mono" style={{ color: 'var(--text-secondary)' }}>
                      [{row.ipa}]
                    </td>
                    <td className="p-2.5" style={{ color: 'var(--text-muted)' }}>
                      {row.category}
                    </td>
                    <td className="p-2.5 font-mono text-[12px]" style={{ color: 'var(--text-primary)' }}>
                      {row.wylieList}
                    </td>
                    <td className="p-2.5">
                      <span className={`${fontCssClass} text-[17px] mr-1.5`}>{row.exampleTib}</span>
                      <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                        {row.exampleZh}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Rhymes Table */}
          <div className="paper-card rounded-2xl p-5 space-y-3 overflow-x-auto">
            <h3 className="text-[15px] font-semibold m-0">
              韻母古今折合總表（五大元音 × 十後加字變音變調律）
            </h3>
            <table className="w-full border-collapse min-w-[680px] text-[12.5px]">
              <thead>
                <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-2.5">元音組</th>
                  <th className="text-left p-2.5">拉薩韻母</th>
                  <th className="text-left p-2.5">IPA</th>
                  <th className="text-left p-2.5">對應古藏文韻尾</th>
                  <th className="text-left p-2.5">變音／變調效應</th>
                  <th className="text-left p-2.5">例詞</th>
                </tr>
              </thead>
              <tbody>
                {filteredRhymes.map((row, ri) => (
                  <tr key={ri} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2.5 font-medium">{row.group}</td>
                    <td className="p-2.5 font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                      {row.rhymeLabel}
                    </td>
                    <td className="p-2.5 font-mono" style={{ color: 'var(--text-secondary)' }}>
                      [{row.ipa}]
                    </td>
                    <td className="p-2.5 font-mono text-[12px]" style={{ color: 'var(--text-primary)' }}>
                      {row.wylieCodas}
                    </td>
                    <td className="p-2.5" style={{ color: 'var(--text-secondary)' }}>
                      {row.toneEffect}
                    </td>
                    <td className="p-2.5">
                      <span className={`${fontCssClass} text-[17px] mr-1.5`}>{row.exampleTib}</span>
                      <span className="font-mono text-[11.5px]" style={{ color: 'var(--accent)' }}>
                        {row.exampleLhasa}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 4: INTERACTIVE READING DRILL */}
      {subTab === 'drill' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            <span>
              拼讀規則實戰測驗：已答 <strong>{drillDone}/{READING_DRILL_QUESTIONS.length}</strong>（正確{' '}
              <strong style={{ color: 'var(--emerald)' }}>{drillCorrect}</strong> 題）
            </span>
          </div>
          {READING_DRILL_QUESTIONS.map((q, qi) => {
            const picked = pickedMap[q.id];
            const ok = picked === q.answer;
            return (
              <div key={q.id} className="paper-card rounded-2xl p-5 space-y-3">
                <div className="text-[14px] font-medium">
                  <span className="font-mono mr-2" style={{ color: 'var(--tibetan)' }}>
                    P{qi + 1}.
                  </span>
                  {q.promptZh}
                </div>
                <div
                  className={`${fontCssClass} text-[28px] px-4 py-2 rounded-xl inline-block`}
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                >
                  {q.stimulusTib}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    let bg = 'var(--bg-subtle)';
                    let border = 'var(--border-hairline)';
                    if (picked) {
                      if (opt === q.answer) {
                        bg = 'var(--success-soft)';
                        border = 'var(--success-border)';
                      } else if (opt === picked) {
                        bg = 'var(--vermilion-soft)';
                        border = 'var(--vermilion)';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPickedMap((prev) => ({ ...prev, [q.id]: opt }))}
                        className="text-left rounded-xl px-3.5 py-2.5 text-[13px] cursor-pointer"
                        style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <div
                    className="rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed flex items-start gap-2"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: ok ? 'var(--emerald)' : 'var(--vermilion)' }}
                    />
                    <span>
                      <strong style={{ color: ok ? 'var(--emerald)' : 'var(--vermilion)' }}>
                        {ok ? '正確！' : `正解：${q.answer}`}
                      </strong>{' '}
                      — {q.explanationZh}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
