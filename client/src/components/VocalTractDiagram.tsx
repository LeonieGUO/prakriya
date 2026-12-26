import { ExternalLink, Volume2 } from 'lucide-react';

export type ArticulationPlace =
  | 'velar'
  | 'palatal'
  | 'retroflex'
  | 'dental'
  | 'labial'
  | 'velar-palatal'
  | 'velar-labial'
  | 'labiodental'
  | 'glottal';

export interface ArticulationProfile {
  dev: string;
  place: ArticulationPlace;
  placeZh: string;
  placeSkt: string;
  mannerZh: string;
  voiced: boolean;
  aspirated: boolean;
  nasal: boolean;
  tipZh: string;
  target: { x: number; y: number };
  tonguePath: string;
}

const PLACE_META: Record<
  ArticulationPlace,
  { placeZh: string; placeSkt: string; target: { x: number; y: number }; tonguePath: string }
> = {
  velar: {
    placeZh: '軟腭／喉音',
    placeSkt: 'kaṇṭhya',
    target: { x: 148, y: 102 },
    tonguePath: 'M 72 162 Q 108 148 144 106 Q 160 112 168 158 Q 168 188 152 198 L 94 198 Q 76 184 72 162 Z',
  },
  palatal: {
    placeZh: '硬腭音',
    placeSkt: 'tālavya',
    target: { x: 112, y: 92 },
    tonguePath: 'M 72 162 Q 92 110 114 96 Q 144 108 164 156 Q 164 188 148 198 L 94 198 Q 76 184 72 162 Z',
  },
  retroflex: {
    placeZh: '捲舌／頂音',
    placeSkt: 'mūrdhanya',
    target: { x: 96, y: 92 },
    tonguePath: 'M 94 98 Q 82 118 76 154 Q 90 144 114 134 Q 144 130 162 162 Q 162 188 148 198 L 94 198 Q 76 184 76 154 Z',
  },
  dental: {
    placeZh: '齒音',
    placeSkt: 'dantya',
    target: { x: 64, y: 116 },
    tonguePath: 'M 64 120 Q 88 124 122 132 Q 152 140 164 166 Q 164 188 148 198 L 94 198 Q 74 176 64 120 Z',
  },
  labial: {
    placeZh: '雙唇音',
    placeSkt: 'oṣṭhya',
    target: { x: 42, y: 132 },
    tonguePath: 'M 68 154 Q 98 140 132 142 Q 156 148 166 168 Q 166 188 148 198 L 94 198 Q 74 182 68 154 Z',
  },
  'velar-palatal': {
    placeZh: '喉腭複合音',
    placeSkt: 'kaṇṭha-tālavya',
    target: { x: 126, y: 96 },
    tonguePath: 'M 70 156 Q 98 118 128 104 Q 152 116 164 160 Q 164 188 148 198 L 94 198 Q 74 182 70 156 Z',
  },
  'velar-labial': {
    placeZh: '喉唇複合音',
    placeSkt: 'kaṇṭhoṣṭhya',
    target: { x: 146, y: 108 },
    tonguePath: 'M 68 156 Q 104 142 142 112 Q 158 120 166 162 Q 166 188 148 198 L 94 198 Q 74 182 68 156 Z',
  },
  labiodental: {
    placeZh: '齒唇音',
    placeSkt: 'dantoṣṭhya',
    target: { x: 52, y: 128 },
    tonguePath: 'M 66 150 Q 98 136 134 140 Q 156 148 166 168 Q 166 188 148 198 L 94 198 Q 74 182 66 150 Z',
  },
  glottal: {
    placeZh: '喉門氣音',
    placeSkt: 'kaṇṭhya / visarga',
    target: { x: 170, y: 174 },
    tonguePath: 'M 72 158 Q 106 144 136 144 Q 158 150 166 168 Q 166 188 148 198 L 94 198 Q 76 182 72 158 Z',
  },
};

const CHAR_ARTICULATION: Record<
  string,
  { place: ArticulationPlace; mannerZh: string; voiced: boolean; aspirated: boolean; nasal: boolean; tipZh: string }
> = {
  // Vowels
  अ: { place: 'velar', mannerZh: '短元音 (1 拍)', voiced: true, aspirated: false, nasal: false, tipZh: '口腔自然微張，舌位居中低，短促 1 拍。' },
  आ: { place: 'velar', mannerZh: '長元音 (2 拍)', voiced: true, aspirated: false, nasal: false, tipZh: '口腔開度較大、舌根微降，維持精確 2 音拍。' },
  इ: { place: 'palatal', mannerZh: '前高短元音', voiced: true, aspirated: false, nasal: false, tipZh: '舌面前部抬升貼近硬腭，唇形展開。' },
  ई: { place: 'palatal', mannerZh: '前高長元音', voiced: true, aspirated: false, nasal: false, tipZh: '舌面前部高位貼近硬腭，維持 2 音拍。' },
  उ: { place: 'labial', mannerZh: '後高圓唇短元音', voiced: true, aspirated: false, nasal: false, tipZh: '雙唇向前收圓突出，舌後部抬高。' },
  ऊ: { place: 'labial', mannerZh: '後高圓唇長元音', voiced: true, aspirated: false, nasal: false, tipZh: '雙唇持續收圓，維持 2 音拍。' },
  ऋ: { place: 'retroflex', mannerZh: '音節化捲舌流音', voiced: true, aspirated: false, nasal: false, tipZh: '舌尖反捲靠近硬腭穹頂，短促震動成音節。' },
  ॠ: { place: 'retroflex', mannerZh: '長音節化捲舌流音', voiced: true, aspirated: false, nasal: false, tipZh: '舌尖反捲靠近硬腭穹頂，維持 2 音拍。' },
  ऌ: { place: 'dental', mannerZh: '音節化齒邊音', voiced: true, aspirated: false, nasal: false, tipZh: '舌尖抵上齒背，氣流自舌兩側成音節流出。' },
  ए: { place: 'velar-palatal', mannerZh: '複合長元音 (Guṇa)', voiced: true, aspirated: false, nasal: false, tipZh: 'a + i 融合而成的長單元音 eː（2 拍）。' },
  ऐ: { place: 'velar-palatal', mannerZh: '複合雙元音 (Vṛddhi)', voiced: true, aspirated: false, nasal: false, tipZh: '由低央 a 滑向高前 i（2 拍）。' },
  ओ: { place: 'velar-labial', mannerZh: '複合長元音 (Guṇa)', voiced: true, aspirated: false, nasal: false, tipZh: 'a + u 融合而成的圓唇長單元音 oː（2 拍）。' },
  औ: { place: 'velar-labial', mannerZh: '複合雙元音 (Vṛddhi)', voiced: true, aspirated: false, nasal: false, tipZh: '由低央 a 滑向圓唇高後 u（2 拍）。' },
  // Velars
  क: { place: 'velar', mannerZh: '清不送氣塞音', voiced: false, aspirated: false, nasal: false, tipZh: '舌根抵住軟腭成阻，無聲帶振動、無強氣流爆破。' },
  ख: { place: 'velar', mannerZh: '清送氣塞音', voiced: false, aspirated: true, nasal: false, tipZh: '舌根抵軟腭除阻時送出清晰氣流（mahāprāṇa）。' },
  ग: { place: 'velar', mannerZh: '濁不送氣塞音', voiced: true, aspirated: false, nasal: false, tipZh: '舌根抵軟腭成阻同時聲帶振動。' },
  घ: { place: 'velar', mannerZh: '濁送氣塞音', voiced: true, aspirated: true, nasal: false, tipZh: '聲帶振動並伴隨低沉氣流（ghoṣavat mahāprāṇa）。' },
  ङ: { place: 'velar', mannerZh: '軟腭鼻音', voiced: true, aspirated: false, nasal: true, tipZh: '舌根閉合軟腭，軟腭下垂使氣流經鼻腔共鳴。' },
  // Palatals
  च: { place: 'palatal', mannerZh: '硬腭清不送氣音', voiced: false, aspirated: false, nasal: false, tipZh: '舌面中前部貼住硬腭成阻，不送氣。' },
  छ: { place: 'palatal', mannerZh: '硬腭清送氣音', voiced: false, aspirated: true, nasal: false, tipZh: '舌面貼硬腭並伴隨清送氣氣流。' },
  ज: { place: 'palatal', mannerZh: '硬腭濁不送氣音', voiced: true, aspirated: false, nasal: false, tipZh: '舌面貼硬腭同時聲帶振動。' },
  झ: { place: 'palatal', mannerZh: '硬腭濁送氣音', voiced: true, aspirated: true, nasal: false, tipZh: '硬腭濁音伴隨明顯送氣。' },
  ञ: { place: 'palatal', mannerZh: '硬腭鼻音', voiced: true, aspirated: false, nasal: true, tipZh: '舌面抵硬腭，軟腭開啟使氣流自鼻腔流出。' },
  // Retroflexes
  ट: { place: 'retroflex', mannerZh: '捲舌清不送氣塞音', voiced: false, aspirated: false, nasal: false, tipZh: '舌尖向後反捲抵住硬腭穹頂（mūrdhan），不送氣。' },
  ठ: { place: 'retroflex', mannerZh: '捲舌清送氣塞音', voiced: false, aspirated: true, nasal: false, tipZh: '舌尖反捲抵硬腭穹頂，除阻時明顯送氣。' },
  ड: { place: 'retroflex', mannerZh: '捲舌濁不送氣塞音', voiced: true, aspirated: false, nasal: false, tipZh: '舌尖反捲抵硬腭穹頂並伴隨聲帶振動。' },
  ढ: { place: 'retroflex', mannerZh: '捲舌濁送氣塞音', voiced: true, aspirated: true, nasal: false, tipZh: '捲舌濁塞音並伴隨氣流爆破。' },
  ण: { place: 'retroflex', mannerZh: '捲舌鼻音', voiced: true, aspirated: false, nasal: true, tipZh: '舌尖反捲同時軟腭下垂，鼻腔共鳴低沉。' },
  // Dentals
  त: { place: 'dental', mannerZh: '齒音清不送氣塞音', voiced: false, aspirated: false, nasal: false, tipZh: '舌尖平抵上齒背（非齒齦），清音不送氣。' },
  थ: { place: 'dental', mannerZh: '齒音清送氣塞音', voiced: false, aspirated: true, nasal: false, tipZh: '舌尖抵上齒背，除阻時送出清氣流。' },
  द: { place: 'dental', mannerZh: '齒音濁不送氣塞音', voiced: true, aspirated: false, nasal: false, tipZh: '舌尖抵上齒背同時聲帶振動。' },
  ध: { place: 'dental', mannerZh: '齒音濁送氣塞音', voiced: true, aspirated: true, nasal: false, tipZh: '舌尖抵上齒背，濁音伴隨送氣氣流。' },
  न: { place: 'dental', mannerZh: '齒鼻音', voiced: true, aspirated: false, nasal: true, tipZh: '舌尖抵上齒背，軟腭開啟經鼻腔流出。' },
  // Labials
  प: { place: 'labial', mannerZh: '雙唇清不送氣塞音', voiced: false, aspirated: false, nasal: false, tipZh: '雙唇緊閉成阻，清音不送氣。' },
  फ: { place: 'labial', mannerZh: '雙唇清送氣塞音', voiced: false, aspirated: true, nasal: false, tipZh: '雙唇緊閉後爆破送氣（注意：為雙唇塞音 pʰ，非唇齒 f）。' },
  ब: { place: 'labial', mannerZh: '雙唇濁不送氣塞音', voiced: true, aspirated: false, nasal: false, tipZh: '雙唇緊閉同時聲帶振動。' },
  भ: { place: 'labial', mannerZh: '雙唇濁送氣塞音', voiced: true, aspirated: true, nasal: false, tipZh: '雙唇濁塞音伴隨送氣（如 bhārata、bhagavat）。' },
  म: { place: 'labial', mannerZh: '雙唇鼻音', voiced: true, aspirated: false, nasal: true, tipZh: '雙唇閉合，氣流全部經鼻腔共鳴流出。' },
  // Semivowels & Sibilants & H
  य: { place: 'palatal', mannerZh: '硬腭半元音', voiced: true, aspirated: false, nasal: false, tipZh: '舌面近硬腭形成無摩擦通音滑動。' },
  र: { place: 'retroflex', mannerZh: '捲舌閃音／顫音', voiced: true, aspirated: false, nasal: false, tipZh: '舌尖輕彈硬腭前部／齒齦後部。' },
  ल: { place: 'dental', mannerZh: '齒邊通音', voiced: true, aspirated: false, nasal: false, tipZh: '舌尖抵上齒背，氣流沿舌側流出。' },
  व: { place: 'labiodental', mannerZh: '齒唇半元音', voiced: true, aspirated: false, nasal: false, tipZh: '上齒輕觸下唇內緣形成濁通音 ʋ（近 v/w 之間）。' },
  श: { place: 'palatal', mannerZh: '硬腭清擦音', voiced: false, aspirated: true, nasal: false, tipZh: '舌面靠近硬腭形成細緻擦音 ɕ（近漢語「西」）。' },
  ष: { place: 'retroflex', mannerZh: '捲舌清擦音', voiced: false, aspirated: true, nasal: false, tipZh: '舌尖反捲靠近硬腭穹頂形成渾厚擦音 ʂ（近「師」）。' },
  स: { place: 'dental', mannerZh: '齒音清擦音', voiced: false, aspirated: true, nasal: false, tipZh: '舌尖平對上齒背形成清脆擦音 s。' },
  ह: { place: 'glottal', mannerZh: '濁喉擦音', voiced: true, aspirated: true, nasal: false, tipZh: '梵語 ह 為濁送氣喉音 ɦ（聲帶伴隨振動，非清音 h）。' },
};

export function resolveArticulationProfile(dev: string): ArticulationProfile {
  const clean = dev.normalize('NFC').trim();
  const hasAnusvara = clean.includes('ं');
  const hasVisarga = clean.includes('ः');
  const isHalanta = clean.endsWith('\u094D');

  // Primary base character (first Devanāgarī vowel or consonant)
  const baseChar = Array.from(clean).find((ch) => Boolean(CHAR_ARTICULATION[ch])) || 'क';
  const spec = CHAR_ARTICULATION[baseChar] || CHAR_ARTICULATION['क'];

  let place: ArticulationPlace = spec.place;
  let nasal = spec.nasal || hasAnusvara;
  let aspirated = spec.aspirated || hasVisarga;
  let mannerZh = spec.mannerZh;
  let tipZh = spec.tipZh;

  if (hasVisarga) {
    place = 'glottal';
    mannerZh = `${spec.mannerZh} + 止氣音 (Visarga)`;
    tipZh = '先發主音節，隨後喉門微張呼出清氣流並略微回響前接元音音色。';
  } else if (hasAnusvara) {
    mannerZh = `${spec.mannerZh} + 隨韻鼻音 (Anusvāra)`;
    tipZh = '元音後軟腭下垂開啟鼻腔通路，產生純鼻音共鳴。';
  } else if (isHalanta) {
    mannerZh = `${spec.mannerZh}（止音純輔音）`;
    tipZh = '下方止音符（virāma）刪去預設元音 a，發音於成阻點收束，不再張口釋放元音。';
  }

  const meta = PLACE_META[place];
  return {
    dev: clean || baseChar,
    place,
    placeZh: meta.placeZh,
    placeSkt: meta.placeSkt,
    mannerZh,
    voiced: spec.voiced,
    aspirated,
    nasal,
    tipZh,
    target: meta.target,
    tonguePath: meta.tonguePath,
  };
}

export function VocalTractDiagram({
  dev,
  iast,
  ipa,
  playing,
  onReplay,
}: {
  dev: string;
  iast?: string;
  ipa?: string;
  playing?: boolean;
  onReplay?: () => void;
}) {
  const profile = resolveArticulationProfile(dev);

  return (
    <div
      className="paper-card rounded-[20px] p-4 sm:p-5 flex flex-col md:flex-row items-center gap-5"
      style={{ borderColor: 'var(--border-accent)' }}
    >
      {/* Midsagittal Pāṇinian Vocal-Tract SVG */}
      <div
        className="w-[220px] h-[185px] shrink-0 rounded-2xl flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
      >
        <svg viewBox="0 0 230 210" className="w-full h-full" role="img" aria-label={`Vocal tract diagram for ${profile.dev}`}>
          {/* Nasal cavity outline */}
          <path
            d="M 46 86 Q 76 42 138 44 Q 176 46 184 86 Q 176 92 162 88 Q 140 76 112 76 Q 78 78 52 94 Z"
            fill={profile.nasal ? 'rgba(16, 185, 129, 0.16)' : 'rgba(148, 163, 184, 0.08)'}
            stroke={profile.nasal ? 'var(--emerald)' : 'var(--border-strong)'}
            strokeWidth={profile.nasal ? 1.8 : 1.2}
          />
          {/* Nasal airflow indicator when nasal / anusvāra */}
          {profile.nasal && (
            <path
              d="M 164 114 Q 168 78 138 62 Q 96 56 46 82"
              fill="none"
              stroke="var(--emerald)"
              strokeWidth="2.2"
              strokeDasharray="4 4"
            />
          )}

          {/* Hard Palate, Palatal Dome, Alveolar Ridge & Upper Teeth */}
          <path
            d="M 38 118 L 54 118 L 58 108 Q 74 86 112 84 Q 144 84 162 102"
            fill="none"
            stroke="var(--text-secondary)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Velum (Soft Palate) — lowers when nasal */}
          <path
            d={profile.nasal ? 'M 162 102 Q 156 120 148 128' : 'M 162 102 Q 174 110 182 106'}
            fill="none"
            stroke={profile.nasal ? 'var(--emerald)' : 'var(--text-secondary)'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Upper & Lower Teeth */}
          <rect x="52" y="114" width="6" height="10" rx="2" fill="var(--text-primary)" opacity="0.7" />
          <rect x="54" y="140" width="6" height="10" rx="2" fill="var(--text-primary)" opacity="0.55" />

          {/* Lips */}
          <path d="M 34 116 Q 44 120 48 126" fill="none" stroke="var(--text-secondary)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 34 146 Q 44 142 50 138" fill="none" stroke="var(--text-secondary)" strokeWidth="2.6" strokeLinecap="round" />

          {/* Pharynx back wall & Glottis */}
          <path
            d="M 184 86 L 184 198"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Dynamic Tongue Body */}
          <path
            d={profile.tonguePath}
            fill="rgba(217, 119, 6, 0.22)"
            stroke="var(--accent)"
            strokeWidth="2"
            style={{ transition: 'd 220ms ease' }}
          />

          {/* Aspiration burst airflow */}
          {profile.aspirated && (
            <path
              d="M 170 168 Q 162 126 112 114 Q 68 118 22 132"
              fill="none"
              stroke="var(--amber)"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
          )}

          {/* Glottis / Vocal Folds indicator */}
          <g transform="translate(172, 178)">
            <circle
              r={profile.voiced ? 9 : 6}
              fill={profile.voiced ? 'rgba(16, 185, 129, 0.24)' : 'rgba(148, 163, 184, 0.14)'}
              stroke={profile.voiced ? 'var(--emerald)' : 'var(--text-muted)'}
              strokeWidth="1.6"
            />
            {profile.voiced && (
              <path d="M -5 0 Q -2.5 -4 0 0 T 5 0" fill="none" stroke="var(--emerald)" strokeWidth="1.6" />
            )}
          </g>

          {/* Active Articulation Target Pulse */}
          <g transform={`translate(${profile.target.x}, ${profile.target.y})`}>
            <circle r="11" fill="var(--accent)" opacity="0.22" />
            <circle r="5" fill="var(--accent)" />
          </g>

          {/* Subtle Anatomical Labels */}
          <text x="108" y="34" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
            鼻腔 {profile.nasal ? '(開)' : ''}
          </text>
          <text x="106" y="76" fontSize="9" fill="var(--text-muted)" textAnchor="middle">
            硬腭 / 捲舌頂
          </text>
          <text x="164" y="199" fontSize="9" fill={profile.voiced ? 'var(--emerald)' : 'var(--text-muted)'} textAnchor="middle">
            聲帶 {profile.voiced ? '振動' : '不振'}
          </text>
        </svg>
      </div>

      {/* Right Phonetic Breakdown */}
      <div className="flex-1 min-w-0 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="devanagari-text text-[28px] leading-none" style={{ color: 'var(--accent)' }} lang="sa">
              {profile.dev}
            </span>
            {iast && (
              <span className="iast-text text-[16px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                {iast}
              </span>
            )}
            {ipa && (
              <span className="font-mono text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                /{ipa}/
              </span>
            )}
          </div>

          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className={`w-3.5 h-3.5 ${playing ? 'animate-pulse' : ''}`} style={{ color: 'var(--accent)' }} />
              <span>重播發音</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
          <span
            className="px-2 py-0.5 rounded-md font-medium"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            部位：{profile.placeZh} ({profile.placeSkt})
          </span>
          <span
            className="px-2 py-0.5 rounded-md"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
          >
            {profile.mannerZh}
          </span>
          <span
            className="px-2 py-0.5 rounded-md"
            style={{
              backgroundColor: profile.voiced ? 'var(--success-soft)' : 'var(--bg-subtle)',
              color: profile.voiced ? 'var(--emerald)' : 'var(--text-muted)',
            }}
          >
            {profile.voiced ? '濁音（聲帶振動）' : '清音（聲帶不振）'}
          </span>
          {profile.aspirated && (
            <span
              className="px-2 py-0.5 rounded-md"
              style={{ backgroundColor: 'rgba(245, 158, 11, 0.14)', color: 'var(--amber)' }}
            >
              送氣（強氣流）
            </span>
          )}
          {profile.nasal && (
            <span
              className="px-2 py-0.5 rounded-md"
              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
            >
              鼻腔開啟
            </span>
          )}
        </div>

        <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
          {profile.tipZh}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          <span>帕尼尼 Śikṣā 聲道構型圖（原創 MIT 模組 · 靈感源自實驗語音學）</span>
          <a
            href="https://nephelium.github.io/VoxFigura/app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <span>進階 3D 物理聲道：開啟 VoxFigura (GPL-3.0)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
