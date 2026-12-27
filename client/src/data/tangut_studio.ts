export interface VerbTemplateSlot {
  slot: string;
  zone: 'infl_prefix' | 'stem_zone' | 'deriv_suffix' | 'infl_suffix';
  zoneLabelZh: string;
  nameZh: string;
  nameEn: string;
  morphemes: Array<{
    glyph: string;
    ghc: string;
    gx: string;
    gloss: string;
  }>;
  noteZh: string;
}

export const TANGUT_14_SLOT_TEMPLATE: VerbTemplateSlot[] = [
  {
    slot: '-6 / -5',
    zone: 'infl_prefix',
    zoneLabelZh: '屈折前綴',
    nameZh: '十三個趨向前綴',
    nameEn: 'Directional Prefixes (DIR1 & DIR2)',
    morphemes: [
      { glyph: '𗈪 / 𗭊', ghc: 'ˑja⁰- / ˑjij¹-', gx: 'a¹- / ye¹-', gloss: '上 UP (PFV / OPT)' },
      { glyph: '𗱢 / 𘀆', ghc: 'nja¹- / njij²-', gx: 'na¹- / ne²-', gloss: '下 DOWN' },
      { glyph: '𘙌 / 𘊐', ghc: 'kjɨ¹- / kjij¹-', gx: 'kə¹- / ke¹-', gloss: '向內 IN' },
      { glyph: '𗋚 / 𗘯', ghc: 'wjɨ²- / wjij²-', gx: 'və²- / ve²-', gloss: '向外 OUT' },
      { glyph: '𗌽 / 𘗐', ghc: 'djɨ²- / djij²-', gx: 'də²- / de²-', gloss: '朝己 CIS' },
      { glyph: '𗞞 / 𘗐', ghc: 'dja²- / djij²-', gx: 'da²- / de²-', gloss: '離己 TRANS / IPFV' },
      { glyph: '𘙇 / 𗏺', ghc: 'rjɨr²- / rjijr²-', gx: 'rər²- / rer²-', gloss: '中性不定 NEUT' },
    ],
    noteZh: '第一系列 DIR1 表完成體 (PFV) 與祈使 (IMP)，其中 𗞞 單獨語法化為持續未完成體 (IPFV)；第二系列 DIR2 韻母一律變為 -jij 表願望式 (OPT)。兩個趨向前綴連用時，前者多表空間方向、後者表時體。',
  },
  {
    slot: '-4',
    zone: 'infl_prefix',
    zoneLabelZh: '屈折前綴',
    nameZh: '疑問與四大否定前綴',
    nameEn: 'Interrogative & Negation',
    morphemes: [
      { glyph: '𗈪', ghc: 'ˑja⁰-', gx: 'a¹-', gloss: '是非疑問 Q（獨立於趨向槽位）' },
      { glyph: '𗅋', ghc: 'mji¹-', gx: 'mi¹-', gloss: '一般否定 NEG' },
      { glyph: '𗷝', ghc: 'mjij²-', gx: 'me²-', gloss: '過去時否定 NEG.PST（未曾）' },
      { glyph: '𘖑', ghc: 'mjɨ¹-', gx: 'mə¹-', gloss: '能力／情態否定 NEG.POT（14 情態動詞專用）' },
      { glyph: '𘅇', ghc: 'tji¹-', gx: 'ti¹-', gloss: '禁止式 PROH（勿／別）' },
    ],
    noteZh: '將是非疑問前綴 𗈪 從趨向前綴槽位中獨立並與四大否定前綴併入槽位 -4，因為疑問與否定在實際語料中互斥，且均可出現在趨向前綴之後。',
  },
  {
    slot: '-3',
    zone: 'infl_prefix',
    zoneLabelZh: '屈折前綴',
    nameZh: '能性情態前綴',
    nameEn: 'Potential / TAME Prefix',
    morphemes: [
      { glyph: '𗉘', ghc: 'tśhjɨ¹-', gx: 'tśhə¹-', gloss: '能性 POT（𘖑𗉘 不可能／𗈪𗉘 難道不）' },
      { glyph: '𗋸', ghc: 'mja¹-', gx: 'ma¹-', gloss: '疑懼 APPR（恐……，槽位特殊，不與他前綴共現）' },
    ],
    noteZh: '𗉘 必須依附於槽位 -4 前綴之後（如 𘖑𗉘 表「不可能／從未」、𗈪𗉘 表反詰問句）；𗋸（恐）常與句末 𘇐 呼應。',
  },
  {
    slot: '-2',
    zone: 'infl_prefix',
    zoneLabelZh: '屈折前綴',
    nameZh: '讓步與高階 TAME 前綴',
    nameEn: 'Concessive / TAME Prefix',
    morphemes: [
      { glyph: '𘓁', ghc: 'ljɨ̣¹-', gx: 'lləh¹-', gloss: '讓步／即使 CONC（如 𗈪𘓁𗦻𘃡 即使封爵）' },
      { glyph: '𘙌', ghc: 'kjɨ¹-', gx: 'kə¹-', gloss: '特殊 TAME 變體' },
    ],
    noteZh: '極少數高階屈折前綴可插於槽位 -3 與詞幹併入區之間。',
  },
  {
    slot: '-1',
    zone: 'stem_zone',
    zoneLabelZh: '詞幹區',
    nameZh: '名詞併入與動詞重疊',
    nameEn: 'Noun Incorporation / Reduplication',
    morphemes: [
      { glyph: 'N + V', ghc: 'incorp.', gx: 'incorp.', gloss: '賓語或身體部位名詞併入（如 𘙌𗦳𗠔𘉞）' },
      { glyph: 'A ~ A', ghc: 'redup.', gx: 'redup.', gloss: '完全重疊（逐指／交互）或部分重疊（前元音央化）' },
    ],
    noteZh: '看似「分離前綴」的現象（如 𘙌𘍔𗨙「受苦」），實為名詞併入槽位 -1、夾在趨向前綴與動詞詞幹之間；與嘉絨語不同，西夏併入名詞不發生連繫態音變。',
  },
  {
    slot: '0',
    zone: 'stem_zone',
    zoneLabelZh: '詞幹核心',
    nameZh: '動詞詞幹（ΣA / ΣB）',
    nameEn: 'Verb Stem (Ablaut Classes I–V)',
    morphemes: [
      { glyph: 'ΣA', ghc: '-ji / -ju / -jij', gx: 'Stem A', gloss: '預設幹（3→3、3→1/2、1↔2、複數；Class III 表實然/過去）' },
      { glyph: 'ΣB', ghc: '-jo / -jɨ / -ji', gx: 'Stem B', gloss: '交替幹（Class I/II/IV 1SG/2SG→3 觸發；Class III 表非實然/非過去）' },
    ],
    noteZh: '西夏強動詞分四類元音交替（Class I -ji→-jo、Class II -ju→-jo、Class III -ji→-jɨ、Class IV -jij→-ji），其餘為不交替之 Class V 弱動詞。',
  },
  {
    slot: '+1',
    zone: 'deriv_suffix',
    zoneLabelZh: '派生後綴',
    nameZh: '施用後綴（APPL）',
    nameEn: 'Applicative Suffix',
    morphemes: [
      { glyph: '𘃡 / 𗣬', ghc: '-wji¹ / -wjo¹', gx: '-vi¹ / -vo¹', gloss: '施用增價 APPL（為……做／奪取某人之……）' },
    ],
    noteZh: '位於動詞詞幹正後的 -𘃡/-𗣬 具施用增價功能，引入帶 𗗙 的受惠／受損核心論元並可觸發人稱一致；高頻 𘙇𗋚𘃡 即底層 *rjɨr²-wji¹-wji¹ 央化。',
  },
  {
    slot: '+2',
    zone: 'deriv_suffix',
    zoneLabelZh: '派生後綴',
    nameZh: '伴隨運動後綴',
    nameEn: 'Associated Motion',
    morphemes: [
      { glyph: '𗶷 / 𗶹', ghc: '-śjɨ¹ / -śji²', gx: '-śə¹ / -śi²', gloss: '離向伴隨運動（去……）' },
      { glyph: '𗄼 / 𗆐', ghc: '-lja¹ / -ljịj²', gx: '-la¹ / -lleh²', gloss: '向來伴隨運動（來……）' },
    ],
    noteZh: '緊接動詞詞幹表達動作伴隨「前往」或「前來」之位移方向。',
  },
  {
    slot: '+3',
    zone: 'deriv_suffix',
    zoneLabelZh: '派生後綴',
    nameZh: '使役後綴（CAUS）',
    nameEn: 'Causative Suffix',
    morphemes: [
      { glyph: '𗟻 / 𗠔', ghc: '-phji¹ / -phjo²', gx: '-phi¹ / -pho²', gloss: '使動 CAUS（A 幹 𗟻 / B 幹 𗠔，高能產）' },
    ],
    noteZh: '西夏語最具能產性的分析式使動標記，本身屬 Class I 詞幹交替（1SG/2SG→3 時由 𗟻 換作 𗠔）。',
  },
  {
    slot: '+4',
    zone: 'deriv_suffix',
    zoneLabelZh: '派生後綴',
    nameZh: '必行情態後綴（NEC）',
    nameEn: 'Necessitative Modal Suffix',
    morphemes: [
      { glyph: '𗦇', ghc: '-lew¹ / -lew²', gx: '-lli̱w²', gloss: '必行式 NEC（應當……，對譯藏文未來幹 bya）' },
    ],
    noteZh: '既作動詞模板槽位 +4 的必行情態後綴，又可作受事名物化後綴。',
  },
  {
    slot: '+5',
    zone: 'infl_suffix',
    zoneLabelZh: '屈折後綴',
    nameZh: '人稱一致後綴（AGR）',
    nameEn: 'Person Agreement Suffixes',
    morphemes: [
      { glyph: '𗧓', ghc: '-ŋa²', gx: '-ŋa̱²', gloss: '1SG 第一人稱單數' },
      { glyph: '𘉞', ghc: '-nja²', gx: '-na²', gloss: '2SG 第二人稱單數' },
      { glyph: '𗐱', ghc: '-nji²', gx: '-ni²', gloss: '1PL / 2PL 第一、二人稱複數' },
      { glyph: '𘙌 / 𗖌', ghc: '-kjɨ¹ / -gjɨ²', gx: '-kə¹ / -gə²', gloss: '1DU 第一人稱雙數' },
      { glyph: '𘂆', ghc: '-tsjɨ¹', gx: '-tsə¹', gloss: '2DU 第二人稱雙數' },
    ],
    noteZh: '第三人稱零標記 (-Ø)；及物句依層級對齊：1SG/2SG→3 與施事一致並觸發 B 幹，3→1/2 及 1↔2 保持 A 幹並與受事一致！',
  },
  {
    slot: '+6',
    zone: 'infl_suffix',
    zoneLabelZh: '屈折後綴',
    nameZh: '將來時後綴（FUT）',
    nameEn: 'Future Tense Suffix',
    morphemes: [
      { glyph: '𗗟', ghc: '-ˑjij¹', gx: '-ye¹', gloss: '將來時 FUT（不限近期）' },
    ],
    noteZh: '位於人稱一致後綴之後，標記未來動作或預言。',
  },
  {
    slot: '+7',
    zone: 'infl_suffix',
    zoneLabelZh: '屈折後綴',
    nameZh: '完成／推論傳信後綴（PRF/IFR）',
    nameEn: 'Perfect / Inferential TAME Suffix',
    morphemes: [
      { glyph: '𗭪', ghc: '-sji²', gx: '-si²', gloss: '完成態／推論傳信 PRF / IFR' },
      { glyph: '𗫶', ghc: '-djij²', gx: '-di²', gloss: '進行／持續體 PROG（句末常見）' },
    ],
    noteZh: '佔據動詞複合體最末屈折槽位，收束時體與推論語氣（如 𗞞𗜍𘃡𘉞𗭪「〔看來〕殺了你的妻子」）。',
  },
];

export interface SimulatorVerb {
  id: string;
  cls: 'I' | 'II' | 'IV';
  aGlyph: string;
  aGhc: string;
  bGlyph: string;
  bGhc: string;
  dirGlyph: string;
  dirGhc: string;
  zh: string;
  en: string;
}

export const SIMULATOR_VERBS: SimulatorVerb[] = [
  { id: 'do', cls: 'I', aGlyph: '𘃡', aGhc: 'wji¹', bGlyph: '𗣬', bGhc: 'wjo¹', dirGlyph: '𘙇', dirGhc: 'rjɨr²-', zh: '做、為', en: 'do, make' },
  { id: 'hear', cls: 'I', aGlyph: '𗓁', aGhc: 'mji¹', bGlyph: '𗔘', bGhc: 'mjo¹', dirGlyph: '𗱢', dirGhc: 'nja¹-', zh: '聽見（非自主）', en: 'hear (NVOL)' },
  { id: 'eat', cls: 'I', aGlyph: '𗡅', aGhc: 'dzji¹', bGlyph: '𗠈', bGhc: 'dzjo¹', dirGlyph: '𗋚', dirGhc: 'wjɨ²-', zh: '吃', en: 'eat' },
  { id: 'kill', cls: 'I', aGlyph: '𘙣', aGhc: 'śji̱¹', bGlyph: '𗠟', bGhc: 'śjo̱¹', dirGlyph: '𗞞', dirGhc: 'dja²-', zh: '宰殺', en: 'slaughter' },
  { id: 'hide', cls: 'II', aGlyph: '𗔠', aGhc: 'sju¹', bGlyph: '𗓬', bGhc: 'sjo¹', dirGlyph: '𘙌', dirGhc: 'kjɨ¹-', zh: '隱藏', en: 'hide' },
  { id: 'catch', cls: 'II', aGlyph: '𗯹', aGhc: 'lju²', bGlyph: '𗯫', bGhc: 'ljọ²', dirGlyph: '𘙌', dirGhc: 'kjɨ¹-', zh: '捕捉', en: 'catch' },
  { id: 'see', cls: 'IV', aGlyph: '𘟀', aGhc: 'ljij²', bGlyph: '𗐵', bGhc: 'lji²', dirGlyph: '𗞞', dirGhc: 'dja²-', zh: '看見', en: 'see' },
  { id: 'drink', cls: 'IV', aGlyph: '𗋁', aGhc: 'djij²', bGlyph: '𗊅', bGhc: 'dji²', dirGlyph: '𗋚', dirGhc: 'wjɨ²-', zh: '飲、喝', en: 'drink' },
  { id: 'know', cls: 'IV', aGlyph: '𗥤', aGhc: 'tsjij²', bGlyph: '𗧞', bGhc: 'tsji²', dirGlyph: '𗞞', dirGhc: 'dja²-', zh: '理解、知曉', en: 'understand' },
];

export type ArgPerson = '1SG' | '2SG' | '1PL' | '2PL' | '3' | 'REFL';

export function simulateTangutAgreement(
  verb: SimulatorVerb,
  agent: Exclude<ArgPerson, 'REFL'>,
  patient: ArgPerson,
  withDir: boolean,
): {
  stemUsed: 'A' | 'B';
  stemGlyph: string;
  stemGhc: string;
  agrGlyph: string;
  agrGhc: string;
  agrTag: string;
  surfaceGlyph: string;
  surfaceGhc: string;
  ruleZh: string;
} {
  let stemUsed: 'A' | 'B' = 'A';
  let agrGlyph = '';
  let agrGhc = '';
  let agrTag = 'Ø';
  let ruleZh = '';

  const isLocal12 = (agent === '1SG' || agent === '1PL') && (patient === '2SG' || patient === '2PL');
  const isLocal21 = (agent === '2SG' || agent === '2PL') && (patient === '1SG' || patient === '1PL');

  if (patient === 'REFL' || patient === '3') {
    if (agent === '1SG') {
      stemUsed = 'B';
      agrGlyph = '𗧓';
      agrGhc = '-ŋa²';
      agrTag = '1SG (A)';
      ruleZh = '1SG → 3（或反身 𘝵）：施事位於層級頂端，同時觸發 B 幹交替並與施事 1SG 一致！';
    } else if (agent === '2SG') {
      stemUsed = 'B';
      agrGlyph = '𘉞';
      agrGhc = '-nja²';
      agrTag = '2SG (A)';
      ruleZh = '2SG → 3（或反身 𘝵）：第二人稱單數作用於第三人稱，觸發 B 幹並與施事 2SG 一致！';
    } else if (agent === '1PL' || agent === '2PL') {
      stemUsed = 'A';
      agrGlyph = '𗐱';
      agrGhc = '-nji²';
      agrTag = `${agent} (A)`;
      ruleZh = `${agent} → 3：複數主語與施事一致（-𗐱），但複數**不觸發 B 幹**，保持 A 幹！`;
    } else {
      stemUsed = 'A';
      agrTag = 'Ø (3→3)';
      ruleZh = '3 → 3：第三人稱對第三人稱永遠維持 A 幹且無任何人稱後綴（零標記）。';
    }
  } else if (isLocal12 || (agent === '3' && (patient === '2SG' || patient === '2PL'))) {
    stemUsed = 'A';
    if (patient === '2SG') {
      agrGlyph = '𘉞';
      agrGhc = '-nja²';
      agrTag = '2SG (P)';
    } else {
      agrGlyph = '𗐱';
      agrGhc = '-nji²';
      agrTag = '2PL (P)';
    }
    ruleZh = `${agent} → ${patient}：受事為第二人稱，西夏語採「受事優先」保持 A 幹並與受事（P）一致！`;
  } else if (isLocal21 || (agent === '3' && (patient === '1SG' || patient === '1PL'))) {
    stemUsed = 'A';
    if (patient === '1SG') {
      agrGlyph = '𗧓';
      agrGhc = '-ŋa²';
      agrTag = '1SG (P)';
    } else {
      agrGlyph = '𗐱';
      agrGhc = '-nji²';
      agrTag = '1PL (P)';
    }
    ruleZh = `${agent} → ${patient}：受事為第一人稱，保持 A 幹並與受事（P）一致！`;
  } else {
    stemUsed = 'A';
    ruleZh = '同人稱直接作用通常改用反身代詞 𘝵 (REFL) 作賓語。';
  }

  const stemGlyph = stemUsed === 'B' ? verb.bGlyph : verb.aGlyph;
  const stemGhc = stemUsed === 'B' ? verb.bGhc : verb.aGhc;
  const surfaceGlyph = `${withDir ? verb.dirGlyph : ''}${stemGlyph}${agrGlyph}`;
  const surfaceGhc = `${withDir ? verb.dirGhc : ''}${stemGhc}${agrGhc}`;

  return {
    stemUsed,
    stemGlyph,
    stemGhc,
    agrGlyph,
    agrGhc,
    agrTag,
    surfaceGlyph,
    surfaceGhc,
    ruleZh,
  };
}

export const FOUR_CORNER_CODES = [
  { code: '0', name: '頭', desc: '點在一橫上（亠）', example: '常見於頂部帶點橫之冠部' },
  { code: '1', name: '橫', desc: '橫、挑、右鉤（一）', example: '橫起筆或底橫封口' },
  { code: '2', name: '垂', desc: '豎、撇、左鉤（丨丿）', example: '西夏文高頻左撇與直豎起筆' },
  { code: '3', name: '點', desc: '點、捺（丶）', example: '水旁 𘡞、右下長捺尾筆' },
  { code: '4', name: '叉', desc: '兩筆相交（十乂）', example: '交叉形部件（如草頭、木旁）' },
  { code: '5', name: '插', desc: '一筆穿過兩筆以上（キ）', example: '多橫穿豎之密集結構' },
  { code: '6', name: '方', desc: '四邊封閉方框（口）', example: '口部、田形框部件' },
  { code: '7', name: '角', desc: '橫豎相接轉角（┐└）', example: '封閉或半封閉折角' },
  { code: '8', name: '八', desc: '八字形與人字頭（八人）', example: '人部 𘠀 與八字形冠蓋' },
  { code: '9', name: '小', desc: '豎畫兩側對稱點撇（小）', example: '對稱小字頭結構' },
];

export const WENHAI_EIGHT_TERMS = [
  { glyph: '𗥦', ghc: 'ɣu²', label: '上（頭）', note: '取母字上部（如 𘑘「仙」＝ 𘑗「山」上 ＋ 𗢨「人」全）' },
  { glyph: '𗘡', ghc: 'tśhjɨj¹', label: '下（底）', note: '取母字下部（如 𗋭「沉」＝ 𗋽「水」圍 ＋ 𘞌「實」下）' },
  { glyph: '𘊱', ghc: 'pha¹', label: '左（旁）', note: '取母字左半意符部件' },
  { glyph: '𗡼', ghc: 'bji̱j²', label: '右（輔）', note: '取母字右半聲旁或補充意符' },
  { glyph: '𘁝', ghc: 'nji̱j¹', label: '中', note: '取三疊結構之中間部件' },
  { glyph: '𘍞', ghc: 'ˑiọ¹', label: '圍', note: '取外圍包覆部件（如水圍、門圍）' },
  { glyph: '𘓳', ghc: 'ŋowr²', label: '全', note: '完整嵌入整個母字，不作減省' },
  { glyph: '𗟥', ghc: 'tjịj¹', label: '省', note: '減省母字部分筆畫（省形／省聲）' },
];
