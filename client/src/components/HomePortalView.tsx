import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Feather,
  Languages,
  Map,
  ScrollText,
} from 'lucide-react';
import lexiconData from '../data/sanskrit_lexicon.json';
import verbinatorData from '../data/tibetan_verbinator.json';
import vrddhiData from '../data/devanagari_cards.json';
import type { TibetanSubMode } from './TibetanWorkbenchView';

export type AppView =
  | 'home'
  | 'lessons'
  | 'devanagari'
  | 'lexicon'
  | 'tibetan_studio'
  | 'tibetan_workbench'
  | 'roadmap';

export function HomePortalView({
  onNavigate,
}: {
  onNavigate: (view: AppView, unitId?: string, tibetanTrack?: TibetanSubMode) => void;
}) {
  const cards = [
    {
      id: 'lessons',
      title: '梵語核心主線工作台',
      subtitle: 'Sanskrit Spiral Curriculum · U01–U16 Complete',
      description:
        '整合 Maurer、Goldman、北塔般燈《梵語入門》、羅鴻《雅言拾級》、AVG 波你尼視覺語法、葉少勇《梵語寶典》與 Speijer 進階句法深潛，16 單元全精做 6 大互動頁籤。',
      icon: BookOpen,
      metric: '16 單元全精做（U01–U16）· 萊比錫標注與 Speijer 句法',
      badge: '6-Tab Workbench · LaTeX / Typst',
      accentDot: '#e7c98a',
      onClick: () => onNavigate('lessons', 'sa-u03'),
    },
    {
      id: 'devanagari',
      title: '天城體音韻與合字實驗室',
      subtitle: 'Devanāgarī, IPA & Saṃyuktākṣara Lab',
      description:
        '波你尼五處發音矩陣（Sthāna × Prayatna）、元音三階（Guṇa/Vṛddhi）、Vr̥ddhi 471 張含 IPA 天城體與合字盲測卡片，附可下載手寫描紅帖 PDF。',
      icon: Languages,
      metric: `${vrddhiData.total} 張 IPA 卡片 · Repha / Rakāra / 鼻音合字`,
      badge: 'Vr̥ddhi · AVG · Arṇanidhi',
      accentDot: '#df5b3c',
      onClick: () => onNavigate('devanagari'),
    },
    {
      id: 'lexicon',
      title: '全局梵語詞彙庫與 SRS 閃卡',
      subtitle: 'Master Lexicon · Audio MP3 · SM-2 SRS',
      description:
        '橫跨 U03–U16 螺旋課綱與原典詞表，內建 722 條真人 MP3 慢速／循環跟讀播放器、免變音符號模糊檢索與 115 條《翻譯名義大集》梵藏對譯橋樑。',
      icon: BookMarked,
      metric: `${lexiconData.total.toLocaleString()} 條詞彙 · ${lexiconData.withAudioCount} 條 MP3 · ${lexiconData.withTibetanBridgeCount} 條梵藏對譯`,
      badge: '0.5x–1.25x Shadowing · 梵藏對照',
      accentDot: '#34d399',
      onClick: () => onNavigate('lexicon'),
    },
    {
      id: 'tibetan_studio',
      title: '藏文烏梅體 & 丘伊體識讀工坊',
      subtitle: 'Tibetan Ume (dbu med) & Khyug yig Studio',
      description:
        '內建 6 套完整珠穆朗瑪（Qomolangma）真藏文字體，提供三十字母六體並排對照、七構件音節解剖、古藏語特徵、寫本縮寫（bskungs yig）與行草盲測。',
      icon: Feather,
      metric: '6 套真實藏文書體 · 30 字母 · 合字與古寫本沙盒',
      badge: 'Ume Betsu · Tshugs ring · Khyug yig',
      accentDot: '#f59e0b',
      onClick: () => onNavigate('tibetan_studio'),
    },
    {
      id: 'tibetan_workbench',
      title: '藏語三軌課程與 Verbinator 2000',
      subtitle: 'Classical · Old Tibetan · Lhasa · Verb Engine',
      description:
        '完整收錄古典藏語（8 課）、古藏語 Bialek 2026（4 課）、現代拉薩口語與示證系統（5 課）、梵藏對勘橋樑（2 課），內建 Nathan Hill 四時態藏語動詞檢索引擎。',
      icon: ScrollText,
      metric: `19 單元全精做 · ${verbinatorData.total.toLocaleString()} 條四時動詞詞典`,
      badge: 'Bialek · Tournadre · Hill Verbinator',
      accentDot: '#38bdf8',
      onClick: () => onNavigate('tibetan_workbench', 'bo-cl-u01', 'tibetan_classical'),
    },
    {
      id: 'roadmap',
      title: '全站 39 單元課綱與經典掛圖',
      subtitle: '6-Track Roadmap & Philological Wall Charts',
      description:
        '縱覽梵語 16 單元與藏語 23 單元全互動路線圖（點擊任一單元直達課程），附德國印度學一頁式梵語語法全圖與 Stenzler §45–47 頂化律原件。',
      icon: Map,
      metric: '6 大軌道 · 39/39 全單元直達 · 23 冊原典索引',
      badge: 'Sanskrit · Old / Classical / Lhasa Tib',
      accentDot: '#a78bfa',
      onClick: () => onNavigate('roadmap'),
    },
  ];

  return (
    <div className="min-h-full flex flex-col justify-between max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Hero Section (Direct Lineage from Vyutpatti HomePortalView) */}
      <div className="text-center max-w-4xl mx-auto w-full">
        <div className="flex justify-center mb-5">
          <img
            src="./prakriya-icon.jpeg"
            alt="Prakriyā Emblem"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover"
            style={{
              boxShadow: '0 14px 36px -8px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(231, 201, 138, 0.24)',
            }}
          />
        </div>

        <p className="prakriya-hero-eyebrow" lang="sa">
          प्रक्रिया · <span className="tib-ume-betsu">རྣམ་དབྱེའི་རིག་པ།</span>
        </p>

        <h1 className="prakriya-hero-headline">
          Prakriyā — Sanskrit &amp; Tibetan
          <span className="line-accent">Philological Learning Workbench</span>
        </h1>

        <p
          className="mx-auto text-[13px] sm:text-[14px] leading-relaxed max-w-2xl mt-2"
          style={{ color: 'var(--text-secondary)' }}
        >
          承襲 <em>Vyutpatti</em> 學術工作台美學 · 整合 Maurer、Goldman、北塔般燈、羅鴻《雅言拾級》、AVG、Speijer 句法，以及 Bialek 古／古典藏語、Tournadre 拉薩口語與烏梅／丘伊手寫體識讀體系。
        </p>
      </div>

      {/* 3-Column Portal Grid (Vyutpatti Card Ergonomics) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-10">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={card.onClick}
              className="group text-left rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-5"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-hairline)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
                e.currentTarget.style.borderColor = 'var(--border-accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                e.currentTarget.style.borderColor = 'var(--border-hairline)';
              }}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: card.accentDot }}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-[15.5px] font-semibold leading-snug m-0" style={{ color: 'var(--text-primary)' }}>
                        {card.title}
                      </h2>
                      <div className="text-[11px] tracking-wide mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                        {card.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 opacity-35 group-hover:opacity-95 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    style={{ color: 'var(--accent)' }}
                  />
                </div>

                <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                  {card.description}
                </p>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t text-[11px]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: card.accentDot }} />
                  <span>{card.metric}</span>
                </span>
                <span
                  className="px-2 py-0.5 rounded-md font-mono text-[10.5px]"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                >
                  {card.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle Footer */}
      <footer
        className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t text-[11.5px]"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
      >
        <span>Prakriyā v1.1 · Vyutpatti Ecosystem · Local-First Philological Platform</span>
        <span className="font-mono">Tiro Devanāgarī · Charis SIL · Qomolangma 6-Script Suite</span>
      </footer>
    </div>
  );
}
