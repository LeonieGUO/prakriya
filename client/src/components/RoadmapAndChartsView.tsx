import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Image as ImageIcon, Map } from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import type { TibetanSubMode } from './TibetanWorkbenchView';

export function RoadmapAndChartsView({
  onJumpSanskritUnit,
  onJumpTibetanStudio,
  onJumpTibetanUnit,
}: {
  onJumpSanskritUnit: (unitId: string) => void;
  onJumpTibetanStudio: () => void;
  onJumpTibetanUnit: (track: TibetanSubMode, unitId: string) => void;
}) {
  const [tab, setTab] = useState<'roadmap' | 'charts'>('roadmap');
  const [selectedTrack, setSelectedTrack] = useState<string>('all');

  const tracks = roadmapData.tracks;
  const visibleTracks = selectedTrack === 'all' ? tracks : tracks.filter((t) => t.id === selectedTrack);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div>
          <div className="text-[11.5px] font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>
            Master Syllabus (39/39 Live Interactive Units) &amp; Philological Wall Charts
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold m-0" style={{ fontFamily: 'var(--font-editorial)' }}>
            梵藏全套 39 單元課綱藍圖與經典語法總表
          </h1>
          <p className="text-[13px] mt-1 mb-0" style={{ color: 'var(--text-secondary)' }}>
            橫跨 23 冊原典教材：梵語 16 單元 ＋ 藏文烏梅／丘伊識讀 4 單元 ＋ 古典／古藏語／拉薩口語／梵藏橋樑 19 單元（點擊任一單元卡片直接進入學習）
          </p>
        </div>

        <div className="apple-segmented inline-flex text-[12px]">
          <button
            type="button"
            onClick={() => setTab('roadmap')}
            data-active={tab === 'roadmap'}
            className="apple-segmented-item px-3 py-1.5 font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Map className="w-3.5 h-3.5" />
            <span>39 單元課綱地圖</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('charts')}
            data-active={tab === 'charts'}
            className="apple-segmented-item px-3 py-1.5 font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>語法掛圖與頂化律原件</span>
          </button>
        </div>
      </div>

      {tab === 'roadmap' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTrack('all')}
              className="px-3 py-1.5 rounded-lg text-[12px] cursor-pointer"
              style={{
                backgroundColor: selectedTrack === 'all' ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                color: selectedTrack === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                border: `1px solid ${selectedTrack === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              全部 6 軌道 (39)
            </button>
            {tracks.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => setSelectedTrack(tr.id)}
                className="px-3 py-1.5 rounded-lg text-[12px] cursor-pointer inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: selectedTrack === tr.id ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: selectedTrack === tr.id ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${selectedTrack === tr.id ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tr.accentColor }} />
                <span>
                  {tr.titleZh.split('（')[0]} ({tr.units.length})
                </span>
              </button>
            ))}
          </div>

          {visibleTracks.map((tr) => (
            <section key={tr.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tr.accentColor }} />
                  <h2 className="text-[17px] font-semibold m-0">{tr.titleZh}</h2>
                </div>
                <span className="font-mono text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  {tr.units.length} Units · 全部已上線
                </span>
              </div>
              <p className="text-[12.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
                {tr.descriptionZh}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tr.units.map((u) => (
                  <div
                    key={u.id}
                    onClick={() => {
                      if (tr.id === 'sanskrit_core') onJumpSanskritUnit(u.id);
                      else if (tr.id === 'tibetan_scripts') onJumpTibetanStudio();
                      else if (
                        tr.id === 'tibetan_classical' ||
                        tr.id === 'tibetan_old' ||
                        tr.id === 'tibetan_lhasa' ||
                        tr.id === 'sa_bo_bridge'
                      ) {
                        onJumpTibetanUnit(tr.id, u.id);
                      }
                    }}
                    className="rounded-xl p-4 space-y-2 transition-all cursor-pointer hover:border-[var(--border-accent)]"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: tr.accentColor }}
                        >
                          U{String(u.unitNumber).padStart(2, '0')}
                        </span>
                        <h3 className="text-[14px] font-semibold m-0 leading-snug">{u.titleZh}</h3>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60" style={{ color: 'var(--accent)' }} />
                    </div>
                    <p className="text-[12px] m-0" style={{ color: 'var(--text-secondary)' }}>
                      {u.subtitleZh}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {u.sourceMappings.slice(0, 4).map((sm, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                        >
                          {sm.source}: {sm.label}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === 'charts' && (
        <div className="space-y-6">
          {[
            {
              title: '德國印度學一頁式梵語全語法總表（SKT_GRAMMAR_COMPLETE）',
              desc: '涵蓋有／無主題動詞全變位、全部元音與輔音變格表、人稱與指示代詞、十大類動詞標誌、分詞、20 個前綴、構詞後綴、複合詞與 Guṇa/Vṛddhi。',
              src: './charts/skt_grammar_complete.jpg',
            },
            {
              title: 'Stenzler §45–47 頂化規則（Die Cerebralisations-Gesetze）',
              desc: '經典印度學頂化律原件：§45 n→ṇ（ṇatva）、§46 RUKI s→ṣ（ṣatva）與 §47 捲舌音後齒音同化。',
              src: './charts/cerebralisations_gesetz.jpg',
            },
          ].map((ch) => (
            <div
              key={ch.src}
              className="rounded-2xl p-5 space-y-3"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[16px] font-semibold m-0">{ch.title}</h2>
                  <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {ch.desc}
                  </p>
                </div>
                <a
                  href={ch.src}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-cta inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium no-underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>新分頁開原圖</span>
                </a>
              </div>
              <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border-subtle)', backgroundColor: '#ffffff' }}>
                <img src={ch.src} alt={ch.title} className="w-full h-auto block" loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
