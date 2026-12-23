export interface BootcampLetterItem {
  dev: string;
  brahmi: string;
  sanskritName: string;
  iast: string;
  ipa: string;
  groupTag: string;
  soundCueZh: string;
  paleoNoteZh: string;
  hasRightDanda: boolean;
}

export interface MinimalPairItem {
  titleZh: string;
  tipZh: string;
  items: Array<{ dev: string; iast: string; labelZh: string }>;
}

export interface ConfusablePairItem {
  titleZh: string;
  diffZh: string;
  items: Array<{ dev: string; iast: string; cueZh: string }>;
}

export interface MatraSpec {
  id: string;
  vowelDev: string;
  iast: string;
  sign: string;
  positionZh: string;
  cueZh: string;
  highlight?: boolean;
}

export interface ConjunctRuleItem {
  id: string;
  ruleNum: string;
  ratioBadge: string;
  titleZh: string;
  summaryZh: string;
  examples: Array<{
    parts: string;
    result: string;
    iast: string;
    wordDev: string;
    wordIast: string;
    wordZh: string;
    tipZh: string;
  }>;
}

export interface WordDecodeItem {
  id: string;
  dev: string;
  iast: string;
  meaningZh: string;
  ruleTag: string;
  syllables: Array<{
    dev: string;
    breakdown: string;
    iast: string;
  }>;
}

export interface BootcampQuizItem {
  id: string;
  mode: 'visual' | 'audio';
  promptZh: string;
  stimulusDev?: string;
  audioDev?: string;
  options: Array<{ value: string; label: string; sub?: string }>;
  answer: string;
  explanationZh: string;
}

export interface BootcampStageSpec {
  id: string;
  num: number;
  shortTitle: string;
  titleZh: string;
  subtitleZh: string;
  estimatedMin: number;
  kind: 'letters' | 'matras' | 'conjuncts' | 'words';
  keyTipTitleZh: string;
  keyTipBodyZh: string;
  showAnatomyMap?: boolean;
  letterGroups?: Array<{ titleZh: string; noteZh: string; letters: BootcampLetterItem[] }>;
  minimalPairs?: MinimalPairItem[];
  confusablePairs?: ConfusablePairItem[];
  quizzes: BootcampQuizItem[];
}

export const LINGUISTIC_PRIMER = {
  evolutionChain: [
    { nameZh: '婆羅米文', nameEn: 'Brāhmī', era: '前 3 世紀（阿育王銘文）', noteZh: '石刻幾何線條；受帝國阿拉姆文啟發、按 Śikṣā 語音學系統再造' },
    { nameZh: '笈多體', nameEn: 'Gupta', era: '4–6 世紀', noteZh: '平頭蘆葦筆開始在起筆處壓出三角形墨頭' },
    { nameZh: '悉曇／鉤頭體', nameEn: 'Siddhamātṛkā / Kuṭila', era: '6–10 世紀', noteZh: '楔形起筆拉長成短橫（Nail-headed），漢字圈悉曇學即承此體' },
    { nameZh: '天城體', nameEn: 'Devanāgarī', era: '10–13 世紀定型', noteZh: '頂端短橫連成貫穿整詞的頂線 Śirorekhā 與方正右直柱 daṇḍa' },
  ],
  semiticCognates: [
    { dev: 'ब', iast: 'ba', brahmi: '𑀩', semitic: 'bēt（房子）', noteZh: '婆羅米 ba 的字形本身就是一個封閉方框（非缺字／亂碼！）→ 天城體為與 व 區別而在腹中加斜線' },
    { dev: 'ग', iast: 'ga', brahmi: '𑀕', semitic: 'gīmel（投擲棒／駱駝）', noteZh: '婆羅米倒 V 銳角 → 頂線壓平後變為雙足垂立的 ग' },
    { dev: 'अ', iast: 'a', brahmi: '𑀅', semitic: 'ʾālep（牛頭）', noteZh: '婆羅米左側分叉＋右豎 → 圓化連筆成 अ，加豎柱成長音 आ' },
    { dev: 'त', iast: 'ta', brahmi: '𑀢', semitic: 'tāw（十字記號）', noteZh: '婆羅米人字分叉 → 右側強化為立柱 daṇḍa、左支垂弧成 त' },
  ],
  geometricDerivations: [
    { pair: '𑀢 (ta) ↔ 𑀝 (ṭa)', devPair: 'त ↔ ट', logicZh: '捲舌音由齒音幾何變形／鏡像派生，故捲舌系字形多保留圓弧而無右直柱' },
    { pair: '𑀤 (da) ↔ 𑀟 (ḍa)', devPair: 'द ↔ ड', logicZh: '婆羅米文中齒濁音與捲舌濁音呈左右鏡像對稱（開口方向相反）' },
    { pair: '𑀧 (pa) → 𑀨 (pha)', devPair: 'प → फ', logicZh: '在清不送氣 pa 基礎上末端加捲鉤，系統性標記送氣（mahāprāṇa）' },
    { pair: '𑀩 (ba) → 𑀪 (bha)', devPair: 'ब → भ', logicZh: '婆羅米 ba 原形為方框 𑀩（非缺字）；濁送氣與鼻音常在起筆繞出左小圈，使平頭筆頂線自然斷開' },
  ],
  materialityPoints: [
    {
      titleZh: '頂線 Śirorekhā 的由來（平頭蘆葦筆 kalam）',
      bodyZh: '北印中世紀以平頭蘆葦筆書寫於樺樹皮（bhūrjapatra）或紙上，下筆處自然按出楔形短橫，久之連成頂線；凡起筆先繞左圓圈的字母（ध, भ, थ, श），頂線會在圓圈處天然「斷開」，這是最可靠的辨字線索。',
    },
    {
      titleZh: '為什麼北印平直、南印圓潤？（載體決定字形）',
      bodyZh: '北印（天城體、夏拉達體、孟加拉體）寫在樹皮與紙上，能承受橫直線運筆；南印（泰米爾、泰盧固、僧伽羅）與東南亞（緬文、高棉文）用鐵筆刻於貝葉（棕櫚葉），橫線會順葉脈劃裂葉片，因而演化為全曲線。',
    },
    {
      titleZh: '無象形本義，亦不同於後世密續詮釋',
      bodyZh: '婆羅米文未借用腓尼基「首音象形名」，梵語字母名純粹是「讀音 + -kāra」（如 a-kāra, ka-kāra；唯 ra 稱 repha「顫音」）。後世密續（如 Mātṛkā 理論）賦予字母的脈輪與宇宙論意義，屬於宗教神學詮釋，非造字本義。',
    },
  ],
  oralAnatomyOrder: [
    { idx: '1', skt: 'kaṇṭhya', zh: '喉音（軟腭）', range: 'क ख ग घ ङ · अ/आ · ह', cue: '發音最深：舌根貼軟腭' },
    { idx: '2', skt: 'tālavya', zh: '顎音（硬腭）', range: 'च छ ज झ ञ · इ/ई · य श', cue: '舌面前移貼硬腭' },
    { idx: '3', skt: 'mūrdhanya', zh: '捲舌（頂音）', range: 'ट ठ ड ढ ण · ऋ · र ष', cue: '舌尖反捲抵上顎穹頂' },
    { idx: '4', skt: 'dantya', zh: '齒音（牙背）', range: 'त थ द ध न · ऌ · ल स', cue: '舌尖平抵上門牙內側' },
    { idx: '5', skt: 'oṣṭhya', zh: '唇音（雙唇）', range: 'प फ ब भ म · उ/ऊ · व', cue: '發音最外：雙唇閉合收束' },
  ],
};

export const MATRA_BASE_CONSONANTS = [
  { dev: 'क', stem: 'k', label: 'क (ka-kāra)' },
  { dev: 'ग', stem: 'g', label: 'ग (ga-kāra)' },
  { dev: 'त', stem: 't', label: 'त (ta-kāra)' },
  { dev: 'द', stem: 'd', label: 'द (da-kāra)' },
  { dev: 'प', stem: 'p', label: 'प (pa-kāra)' },
  { dev: 'म', stem: 'm', label: 'म (ma-kāra)' },
  { dev: 'स', stem: 's', label: 'स (sa-kāra)' },
];

export const MATRA_SPECS: MatraSpec[] = [
  { id: 'a', vowelDev: 'अ', iast: 'a', sign: '', positionZh: 'Abugida 預設元音', cueZh: '音素音節文字核心設計：無附標即內含短元音 a（1 音拍 mātrā）' },
  { id: 'aa', vowelDev: 'आ', iast: 'ā', sign: 'ा', positionZh: '右側加立柱 (daṇḍa)', cueZh: '直接借用 आ 的右豎柱，表長音 2 音拍（dīrgha）' },
  { id: 'i', vowelDev: 'इ', iast: 'i', sign: 'ि', positionZh: '前置左弧（視覺陷阱）', cueZh: '源於早期婆羅米左上彎鉤的延伸；雖畫在左邊，發音仍為「輔音 → i」', highlight: true },
  { id: 'ii', vowelDev: 'ई', iast: 'ī', sign: 'ी', positionZh: '後置右弧', cueZh: '長音 ī 置於輔音右側（對比：短 i 居左 कि，長 ī 居右 की）' },
  { id: 'u', vowelDev: 'उ', iast: 'u', sign: 'ु', positionZh: '下置左彎鉤', cueZh: '承自婆羅米文底部水平短劃，天城體圓化為左下彎鉤' },
  { id: 'uu', vowelDev: 'ऊ', iast: 'ū', sign: 'ू', positionZh: '下置右彎鉤', cueZh: '方向與短 u 相反，向右展開表長音 2 拍' },
  { id: 'r', vowelDev: 'ऋ', iast: 'ṛ', sign: 'ृ', positionZh: '下置半弧（c 形）', cueZh: '捲舌聲化流音附標，如 कृ (kṛ)、मृ (mṛ)' },
  { id: 'e', vowelDev: 'ए', iast: 'e', sign: 'े', positionZh: '頂線上一斜筆', cueZh: '源於婆羅米左上方短橫；梵語 e 屬 guṇa 階，恆為長音 2 拍' },
  { id: 'ai', vowelDev: 'ऐ', iast: 'ai', sign: 'ै', positionZh: '頂線上雙斜筆', cueZh: '在 e 基礎上疊加一筆，對應 vṛddhi 階雙元音 ai' },
  { id: 'o', vowelDev: 'ओ', iast: 'o', sign: 'ो', positionZh: '右立柱＋單斜筆', cueZh: '幾何合成：आ (ा) + ए (े) = ओ (ो)，恆為長音 2 拍' },
  { id: 'au', vowelDev: 'औ', iast: 'au', sign: 'ौ', positionZh: '右立柱＋雙斜筆', cueZh: '幾何合成：आ (ा) + ऐ (ै) = औ (ौ)，對應 vṛddhi 階 au' },
  { id: 'am', vowelDev: 'अं', iast: 'aṃ', sign: 'ं', positionZh: '頂線上鼻點 (anusvāra)', cueZh: '隨韻：元音後的鼻化共鳴（視後接輔音同化部位）' },
  { id: 'ah', vowelDev: 'अः', iast: 'aḥ', sign: 'ः', positionZh: '右側雙點 (visarga)', cueZh: '止聲：清氣音收尾（多源自詞尾 -s / -r 的連音弱化）' },
  { id: 'halanta', vowelDev: '्', iast: '（純輔音）', sign: '्', positionZh: '下置止音符 (virāma)', cueZh: '取消內含短音 a，使輔音成為純音素；這正是「合體字」的結構起點', highlight: true },
];

export const CONJUNCT_RULES: ConjunctRuleItem[] = [
  {
    id: 'drop-bar',
    ruleNum: '法則 1',
    ratioBadge: '解決 ~70% 合字',
    titleZh: '有右直柱（daṇḍa）的字母：去立柱橫接',
    summaryZh: '多數北印天城體輔音（如 त प म स न ग च व）因平頭筆書法演化出右側直柱 daṇḍa。當兩個輔音中間無元音時，省略前一字的右直柱，把剩餘半形緊貼後字左側，即可形成合字。',
    examples: [
      { parts: 'त् + य', result: 'त्य', iast: 'tya', wordDev: 'सत्य', wordIast: 'satya', wordZh: '真實、諦', tipZh: 'त 省略右直柱變 त्，橫接 य' },
      { parts: 'स् + त', result: 'स्त', iast: 'sta', wordDev: 'नमस्ते', wordIast: 'namaste', wordZh: '致敬', tipZh: 'स 省略右直柱，保留左側核心形緊貼 त' },
      { parts: 'न् + त', result: 'न्त', iast: 'nta', wordDev: 'अन्त', wordIast: 'anta', wordZh: '邊際、終點', tipZh: 'न 省略右直柱，橫接 त' },
      { parts: 'म् + य', result: 'म्य', iast: 'mya', wordDev: 'सम्यक्', wordIast: 'samyak', wordZh: '正（如正見）', tipZh: 'म 省略右直柱橫接 य' },
      { parts: 'प् + त', result: 'प्त', iast: 'pta', wordDev: 'प्राप्त', wordIast: 'prāpta', wordZh: '獲得', tipZh: 'प 去右柱後緊貼 त' },
      { parts: 'त् + त्व', result: 'त्त्व', iast: 'ttva', wordDev: 'सत्त्व', wordIast: 'sattva', wordZh: '有情、眾生', tipZh: '雙 त 連續去柱橫接 व（佛典高頻三合字）' },
    ],
  },
  {
    id: 'r-transform',
    ruleNum: '法則 2',
    ratioBadge: '解決 ~15% 合字',
    titleZh: 'repha（र）的異體變形：前置頂鉤 vs 後置底斜筆',
    summaryZh: 'र 是梵語唯一不稱 -kāra 而稱 repha 的字母，因為它在合字中採專屬附標形態：r 在輔音前（r+C）化為頂線右上方彎鉤（repha）；r 在輔音後（C+r）化為直柱下方斜撇（rakāra）。',
    examples: [
      { parts: 'र् + म', result: 'र्म', iast: 'rma', wordDev: 'धर्म', wordIast: 'dharma', wordZh: '法、達摩', tipZh: 'repha 彎鉤置於音節最右上方，但語音順序為「先 r 後 m」' },
      { parts: 'र् + व', result: 'र्व', iast: 'rva', wordDev: 'सर्व', wordIast: 'sarva', wordZh: '一切', tipZh: '先讀頂部 repha，再讀主體 व (va)' },
      { parts: 'प् + र', result: 'प्र', iast: 'pra', wordDev: 'प्रज्ञा', wordIast: 'prajñā', wordZh: '般若、智慧', tipZh: 'rakāra 斜撇附於 प 直柱下方：先 p 後 r' },
      { parts: 'क् + र', result: 'क्र', iast: 'kra', wordDev: 'चक्र', wordIast: 'cakra', wordZh: '輪（法輪）', tipZh: 'rakāra 附於 क 中軸直柱左側 → kra' },
    ],
  },
  {
    id: 'vertical-stack',
    ruleNum: '法則 3',
    ratioBadge: '無右直柱字母專用',
    titleZh: '無右直柱（daṇḍa）字母：承襲婆羅米「上下疊合」',
    summaryZh: '捲舌音 ट ठ ड ढ 以及 द ह 保留了古婆羅米無右直柱的幾何結構，無法「去柱橫接」，故沿用婆羅米／悉曇時期的「垂直上下疊寫」（上先讀、下後讀），現代印刷亦常見加止音符 ्。',
    examples: [
      { parts: 'द् + ध', result: 'द्ध', iast: 'ddha', wordDev: 'बुद्ध', wordIast: 'buddha', wordZh: '佛陀、覺者', tipZh: '上 द 下 ध 垂直疊合（佛典最高頻合字之一）' },
      { parts: 'द् + य', result: 'द्य', iast: 'dya', wordDev: 'विद्या', wordIast: 'vidyā', wordZh: '明、知識', tipZh: 'द 與 य 垂直連筆融合為 द्य' },
      { parts: 'द् + व', result: 'द्व', iast: 'dva', wordDev: 'द्वार', wordIast: 'dvāra', wordZh: '門', tipZh: 'द 腹下嵌套圓弧 व' },
      { parts: 'क् + त', result: 'क्त', iast: 'kta', wordDev: 'भक्ति', wordIast: 'bhakti', wordZh: '虔信', tipZh: 'क 為中軸直柱，右環改接 त 弧線' },
    ],
  },
  {
    id: 'five-irregulars',
    ruleNum: '法則 4',
    ratioBadge: '只需單獨記憶這 5 個',
    titleZh: '五大高度融合合字（經千年連筆已難見原形）',
    summaryZh: '由於超高頻使用與平頭蘆葦筆長期連寫，以下 5 個合字在笈多至天城體階段高度融合為獨立字形；只需把它們當作額外 5 個固定符號記住即可：',
    examples: [
      { parts: 'क् + ष', result: 'क्ष', iast: 'kṣa', wordDev: 'मोक्ष', wordIast: 'mokṣa', wordZh: '解脫', tipZh: '古婆羅米上下疊寫 𑀓+𑀱 經連筆融合而成，極高頻' },
      { parts: 'ज् + ञ', result: 'ज्ञ', iast: 'jña', wordDev: 'ज्ञान', wordIast: 'jñāna', wordZh: '智、認識', tipZh: '詞根 √jñā（知）專用合字，辨識其左上橫伸筆畫' },
      { parts: 'त् + र', result: 'त्र', iast: 'tra', wordDev: 'मन्त्र', wordIast: 'mantra', wordZh: '真言、咒', tipZh: 'त + rakāra 融合為三叉分枝形（中性工具名詞後綴 -tra 極常見）' },
      { parts: 'श् + र', result: 'श्र', iast: 'śra', wordDev: 'श्री', wordIast: 'śrī', wordZh: '吉祥、聖', tipZh: 'श 左半簡化並與下方 rakāra 斜筆融合成 श्र' },
      { parts: 'ह् + म', result: 'ह्म', iast: 'hma', wordDev: 'ब्रह्म', wordIast: 'brahma', wordZh: '梵', tipZh: '無右柱的 ह 在腹下內嵌縮小的 म（ह्+य = ह्य 同理）' },
    ],
  },
];

export const WORD_DECODE_DECK: WordDecodeItem[] = [
  {
    id: 'w-yoga',
    dev: 'योग',
    iast: 'yoga',
    meaningZh: '瑜伽、相應',
    ruleTag: '附標練習（o = ा + े）',
    syllables: [
      { dev: 'यो', breakdown: 'य् + ओ (右柱＋單斜筆)', iast: 'yo' },
      { dev: 'ग', breakdown: 'ग (← 𑀕 倒 V，內含 a)', iast: 'ga' },
    ],
  },
  {
    id: 'w-dharma',
    dev: 'धर्म',
    iast: 'dharma',
    meaningZh: '法、達摩',
    ruleTag: '法則 2（頂鉤 repha）',
    syllables: [
      { dev: 'ध', breakdown: 'ध (起筆左圈、頂線斷開的齒濁送氣)', iast: 'dha' },
      { dev: 'र्म', breakdown: 'र् (repha 先讀) + म (頂線封閉)', iast: 'rma' },
    ],
  },
  {
    id: 'w-karma',
    dev: 'कर्म',
    iast: 'karma',
    meaningZh: '業、行為',
    ruleTag: '法則 2（頂鉤 repha）',
    syllables: [
      { dev: 'क', breakdown: 'क (← 𑀓 十字中軸，喉清不送氣)', iast: 'ka' },
      { dev: 'र्म', breakdown: 'र् (repha) + म', iast: 'rma' },
    ],
  },
  {
    id: 'w-buddha',
    dev: 'बुद्ध',
    iast: 'buddha',
    meaningZh: '佛陀、覺者',
    ruleTag: '法則 3（無右柱上下疊 द्ध）',
    syllables: [
      { dev: 'बु', breakdown: 'ब् (← 𑀩 方框加斜劃) + उ (下左鉤)', iast: 'bu' },
      { dev: 'द्ध', breakdown: 'द् + ध (上下疊合)', iast: 'ddha' },
    ],
  },
  {
    id: 'w-sutra',
    dev: 'सूत्र',
    iast: 'sūtra',
    meaningZh: '經、契經',
    ruleTag: '法則 4（融合合字 त्र）',
    syllables: [
      { dev: 'सू', breakdown: 'स् + ऊ (下右鉤長音 2 拍)', iast: 'sū' },
      { dev: 'त्र', breakdown: 'त् + र (融合為 त्र)', iast: 'tra' },
    ],
  },
  {
    id: 'w-mantra',
    dev: 'मन्त्र',
    iast: 'mantra',
    meaningZh: '真言、咒',
    ruleTag: '法則 1 + 法則 4',
    syllables: [
      { dev: 'म', breakdown: 'म (頂線封閉唇鼻音)', iast: 'ma' },
      { dev: 'न्त्र', breakdown: 'न् (去右柱) + त्र (त्+र)', iast: 'ntra' },
    ],
  },
  {
    id: 'w-moksa',
    dev: 'मोक्ष',
    iast: 'mokṣa',
    meaningZh: '解脫',
    ruleTag: '法則 4（融合合字 क्ष）',
    syllables: [
      { dev: 'मो', breakdown: 'म् + ओ (右柱＋單斜筆)', iast: 'mo' },
      { dev: 'क्ष', breakdown: 'क् + ष (高度融合合字)', iast: 'kṣa' },
    ],
  },
  {
    id: 'w-prajna',
    dev: 'प्रज्ञा',
    iast: 'prajñā',
    meaningZh: '般若、智慧',
    ruleTag: '法則 2 (rakāra) + 法則 4 (ज्ञ)',
    syllables: [
      { dev: 'प्र', breakdown: 'प् + र (底斜筆 rakāra)', iast: 'pra' },
      { dev: 'ज्ञा', breakdown: 'ज्ञ (ज्+ञ) + आ (右柱長音)', iast: 'jñā' },
    ],
  },
  {
    id: 'w-cakra',
    dev: 'चक्र',
    iast: 'cakra',
    meaningZh: '輪（法輪）',
    ruleTag: '法則 2（底斜筆 rakāra）',
    syllables: [
      { dev: 'च', breakdown: 'च (顎清不送氣 ca)', iast: 'ca' },
      { dev: 'क्र', breakdown: 'क् + र (中軸左斜筆 rakāra)', iast: 'kra' },
    ],
  },
  {
    id: 'w-sattva',
    dev: 'सत्त्व',
    iast: 'sattva',
    meaningZh: '有情、眾生、本質',
    ruleTag: '法則 1（連續去右柱）',
    syllables: [
      { dev: 'स', breakdown: 'स (齒擦音 sa)', iast: 'sa' },
      { dev: 'त्त्व', breakdown: 'त् + त् + व (連續省略右直柱)', iast: 'ttva' },
    ],
  },
  {
    id: 'w-ahimsa',
    dev: 'अहिंसा',
    iast: 'ahiṃsā',
    meaningZh: '不害、非暴力',
    ruleTag: '前置左弧 i + 隨韻鼻點',
    syllables: [
      { dev: 'अ', breakdown: 'अ (← 𑀅，詞首獨立元音)', iast: 'a' },
      { dev: 'हिं', breakdown: 'ह् + इ (前置左弧!) + ं (隨韻)', iast: 'hiṃ' },
      { dev: 'सा', breakdown: 'स् + आ (右柱長音)', iast: 'sā' },
    ],
  },
  {
    id: 'w-nirvana',
    dev: 'निर्वाण',
    iast: 'nirvāṇa',
    meaningZh: '涅槃、寂滅',
    ruleTag: '前置左弧 i + 頂鉤 repha',
    syllables: [
      { dev: 'नि', breakdown: 'न् + इ (前置左弧!)', iast: 'ni' },
      { dev: 'र्वा', breakdown: 'र् (repha 先讀) + व् + आ', iast: 'rvā' },
      { dev: 'ण', breakdown: 'ण (捲舌鼻音 ṇa，受 r 捲舌同化)', iast: 'ṇa' },
    ],
  },
];

export const BOOTCAMP_STAGES: BootcampStageSpec[] = [
  {
    id: 'stage-vowels',
    num: 1,
    shortTitle: '元音',
    titleZh: '第 1 關 · 元音系統（Svara · 13 音）',
    subtitleZh: '印度語音學（Śikṣā）以音拍（mātrā）將元音分為短（1 拍）、長（2 拍）與複合長元音（guṇa / vṛddhi）。在婆羅米文中，長元音正是在短元音上系統性加一筆劃派生出來的！',
    estimatedMin: 5,
    kind: 'letters',
    keyTipTitleZh: '語言學記憶邏輯：短音是母形，長音與複元音全是「加筆派生」',
    keyTipBodyZh: '仔細看字形構造：आ = अ 加立柱；ई = इ 頂加弧；ऊ = उ 腹加鉤；ओ/औ 則是 आ 頂上加 1 或 2 條斜筆。不需要孤立地死記 13 個符號，只需掌握母形與加筆規則！',
    letterGroups: [
      {
        titleZh: '核心短長三對（hrasva 1 拍 ↔ dīrgha 2 拍）',
        noteZh: '對應喉（a）、顎（i）、唇（u）三個基礎共鳴點',
        letters: [
          { dev: 'अ', brahmi: '𑀅', sanskritName: 'a-kāra', iast: 'a', ipa: 'ɐ', groupTag: '喉 · 短 1 拍', soundCueZh: '央低短元音（短促 1 拍）', paleoNoteZh: '婆羅米 𑀅（學者推測遠承阿拉姆 ʾālep 輪廓）左側雙叉圓化＋右直柱 daṇḍa', hasRightDanda: true },
          { dev: 'आ', brahmi: '𑀆', sanskritName: 'ā-kāra', iast: 'ā', ipa: 'ɑː', groupTag: '喉 · 長 2 拍', soundCueZh: '開低長元音（精準拉長 2 拍）', paleoNoteZh: '婆羅米 𑀅 右上加短橫成 𑀆；天城體演變為右側多加一根直柱 daṇḍa', hasRightDanda: true },
          { dev: 'इ', brahmi: '𑀇', sanskritName: 'i-kāra', iast: 'i', ipa: 'i', groupTag: '顎 · 短 1 拍', soundCueZh: '前高短元音（舌面近硬腭）', paleoNoteZh: '原為婆羅米三點 𑀇，平頭筆快速連寫三點形成 S 狀折線', hasRightDanda: false },
          { dev: 'ई', brahmi: '𑀈', sanskritName: 'ī-kāra', iast: 'ī', ipa: 'iː', groupTag: '顎 · 長 2 拍', soundCueZh: '前高長元音（2 拍）', paleoNoteZh: '在 इ 頂線上方加一彎鉤以標記長音（源自婆羅米四點／豎配點 𑀈）', hasRightDanda: false },
          { dev: 'उ', brahmi: '𑀉', sanskritName: 'u-kāra', iast: 'u', ipa: 'u', groupTag: '唇 · 短 1 拍', soundCueZh: '後高圓唇短元音', paleoNoteZh: '原為婆羅米直角 𑀉（L 形），經笈多、悉曇體圓弧化並加上頂線成 उ', hasRightDanda: false },
          { dev: 'ऊ', brahmi: '𑀊', sanskritName: 'ū-kāra', iast: 'ū', ipa: 'uː', groupTag: '唇 · 長 2 拍', soundCueZh: '後高圓唇長元音（2 拍）', paleoNoteZh: '婆羅米在 𑀉 中部多加一橫成 𑀊；天城體表現為右側伸出小弧鉤', hasRightDanda: false },
        ],
      },
      {
        titleZh: '複合長元音 4 音（Sandhyakṣara · 恆為 2 拍）',
        noteZh: '語音學上由 a+i→e、a+u→o 融合而來（Guṇa / Vṛddhi 階）',
        letters: [
          { dev: 'ए', brahmi: '𑀏', sanskritName: 'e-kāra', iast: 'e', ipa: 'eː', groupTag: '喉顎 · 長 2 拍', soundCueZh: '單元音長 e（由 a+i 融合）', paleoNoteZh: '婆羅米倒三角形 𑀏（象徵 a+i 融合）右側斷開拉長而成 ए', hasRightDanda: false },
          { dev: 'ऐ', brahmi: '𑀐', sanskritName: 'ai-kāra', iast: 'ai', ipa: 'əi', groupTag: '喉顎 · Vṛddhi', soundCueZh: '雙元音 ai（ā+i 強化階）', paleoNoteZh: '系統性派生：在 ए 頂線上方加一條斜筆（對應 𑀏 → 𑀐 加一橫）', hasRightDanda: false },
          { dev: 'ओ', brahmi: '𑀑', sanskritName: 'o-kāra', iast: 'o', ipa: 'oː', groupTag: '喉唇 · 長 2 拍', soundCueZh: '單元音長 o（由 a+u 融合）', paleoNoteZh: '天城體採分析式拼法：आ + 上方單斜筆（比古婆羅米 𑀑 更直觀）', hasRightDanda: true },
          { dev: 'औ', brahmi: '𑀒', sanskritName: 'au-kāra', iast: 'au', ipa: 'əu', groupTag: '喉唇 · Vṛddhi', soundCueZh: '雙元音 au（ā+u 強化階）', paleoNoteZh: '系統性派生：在 ओ 基礎上頂部再加一條斜筆成雙斜筆', hasRightDanda: true },
        ],
      },
      {
        titleZh: '聲化流音 3 音（音節核心的捲舌 r / 邊音 l）',
        noteZh: '古典梵語最具特色之處：r 與 l 本身就能當元音核心（如 ṛṣi、kṛṣṇa）',
        letters: [
          { dev: 'ऋ', brahmi: '𑀋', sanskritName: 'ṛ-kāra', iast: 'ṛ', ipa: 'r̩', groupTag: '捲舌 · 短 1 拍', soundCueZh: '音節化捲舌音（接近輕短 ri/ru）', paleoNoteZh: '婆羅米早期銘文極罕見，笈多與悉曇時期定型，右半保留捲弧特徵', hasRightDanda: false },
          { dev: 'ॠ', brahmi: '𑀌', sanskritName: 'ṝ-kāra', iast: 'ṝ', ipa: 'r̩ː', groupTag: '捲舌 · 長 2 拍', soundCueZh: '長聲化捲舌音（多見於 -ṛ 詞幹複數屬格）', paleoNoteZh: '在 ऋ 右下方多加一道捲弧，體現長音加筆規律', hasRightDanda: false },
          { dev: 'ऌ', brahmi: '𑀍', sanskritName: 'ḷ-kāra', iast: 'ḷ', ipa: 'l̩', groupTag: '齒邊 · 短 1 拍', soundCueZh: '音節化邊音（僅見於詞根 √kḷp 等極少數詞）', paleoNoteZh: '由輔音 ल (la) 的字形結構演變而來，標示其為 l 的元音化對應體', hasRightDanda: false },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽音對比：音拍（Mātrā）短 1 拍 vs 長 2 拍',
        tipZh: '梵語中長短元音區分詞義（如 अस्ति asti 是 vs आस्ति āsti 存在），交替點聽感受精準兩倍時長',
        items: [
          { dev: 'अ', iast: 'a', labelZh: '1 拍' },
          { dev: 'आ', iast: 'ā', labelZh: '2 拍' },
          { dev: 'इ', iast: 'i', labelZh: '1 拍' },
          { dev: 'ई', iast: 'ī', labelZh: '2 拍' },
          { dev: 'उ', iast: 'u', labelZh: '1 拍' },
          { dev: 'ऊ', iast: 'ū', labelZh: '2 拍' },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q1-1',
        mode: 'visual',
        promptZh: '根據婆羅米至天城體的「長音加筆派生」規律，आ 是在 अ 的哪裡加筆而成？',
        stimulusDev: 'आ',
        options: [
          { value: 'right-danda', label: '右側多加一根直柱（daṇḍa）表長音 2 拍' },
          { value: 'top-stroke', label: '頂線上方加一條斜筆' },
          { value: 'left-hook', label: '左側加上前置弧鉤' },
          { value: 'unrelated', label: '與 अ 無任何派生關係' },
        ],
        answer: 'right-danda',
        explanationZh: 'आ (ā-kāra) 直接在 अ 右側加一根直柱 daṇḍa；這根直柱也成了元音附標 ा 的來源！',
      },
      {
        id: 'q1-2',
        mode: 'audio',
        promptZh: '聽發音辨識音拍（Mātrā）：你聽到的是哪一個元音？',
        audioDev: 'ई',
        options: [
          { value: 'इ', label: 'इ (i · 1 拍)' },
          { value: 'ई', label: 'ई (ī · 2 拍)' },
          { value: 'उ', label: 'उ (u · 1 拍)' },
          { value: 'ए', label: 'ए (e · 2 拍)' },
        ],
        answer: 'ई',
        explanationZh: '拉長 2 拍的長元音 ī-kāra（ई），在 इ 頂線上方多加一條長音弧鉤。',
      },
      {
        id: 'q1-3',
        mode: 'visual',
        promptZh: '語音學上對應 Vṛddhi 強化階（ā + u），在 आ 上疊加雙斜筆的字母是？',
        stimulusDev: 'औ',
        options: [
          { value: 'o', label: 'o-kāra' },
          { value: 'au', label: 'au-kāra' },
          { value: 'e', label: 'e-kāra' },
          { value: 'ai', label: 'ai-kāra' },
        ],
        answer: 'au',
        explanationZh: 'ओ (o) 是 आ + 單斜筆（Guṇa 階）；औ (au) 是 आ + 雙斜筆（Vṛddhi 階）。',
      },
      {
        id: 'q1-4',
        mode: 'audio',
        promptZh: '聽音辨字：選出這個梵語特有的聲化流音（如 ṛṣi 仙人）：',
        audioDev: 'ऋ',
        options: [
          { value: 'ऋ', label: 'ऋ (ṛ-kāra)' },
          { value: 'ऊ', label: 'ऊ (ū-kāra)' },
          { value: 'ऐ', label: 'ऐ (ai-kāra)' },
          { value: 'अ', label: 'अ (a-kāra)' },
        ],
        answer: 'ऋ',
        explanationZh: 'ऋ (ṛ-kāra) 是音節化的捲舌流音，在梵語構詞與元音三階交替（ṛ → ar → ār）中極為重要。',
      },
    ],
  },
  {
    id: 'stage-velar-palatal',
    num: 2,
    shortTitle: '喉音・顎音',
    titleZh: '第 2 關 · 喉音與顎音（掌握 Śikṣā 二維口腔矩陣）',
    subtitleZh: '印度語音學將 25 個塞音排成完美的 5×5 科學表格：縱軸是氣流由「喉 → 唇」由內向外推進；橫軸是「清／濁（ghoṣa）× 不送氣／送氣（prāṇa）＋ 鼻音」。',
    estimatedMin: 6,
    kind: 'letters',
    showAnatomyMap: true,
    keyTipTitleZh: '學會這個 5 欄語音密碼，後面三行完全不用重背邏輯',
    keyTipBodyZh: '每行永遠是：① 清不送氣（aghoṣa alpaprāṇa）→ ② 清送氣（aghoṣa mahāprāṇa）→ ③ 濁不送氣（ghoṣavat alpaprāṇa）→ ④ 濁送氣（ghoṣavat mahāprāṇa）→ ⑤ 同部位鼻音（anunāsika）。華語缺乏第 ④ 欄「濁送氣」，請邊摸喉結震動邊對著手心送氣練習！',
    letterGroups: [
      {
        titleZh: '第 1 行 · 喉音／軟腭音（kaṇṭhya · k 系 5 音）',
        noteZh: '舌根貼住軟腭最深處，為 25 個塞音的起點',
        letters: [
          { dev: 'क', brahmi: '𑀓', sanskritName: 'ka-kāra', iast: 'ka', ipa: 'kɐ', groupTag: '1 清不送氣', soundCueZh: '軟腭清塞音（不吐氣）', paleoNoteZh: '婆羅米 𑀓 為極簡「十字架」，平頭筆左右繞筆連回中軸直柱而成 क', hasRightDanda: false },
          { dev: 'ख', brahmi: '𑀔', sanskritName: 'kha-kāra', iast: 'kha', ipa: 'kʰɐ', groupTag: '2 清送氣', soundCueZh: '軟腭清送氣（手心有強氣流）', paleoNoteZh: '婆羅米 𑀔（帶底環的鉤）展開右直柱；底部相連為一字，勿誤拆為 र+व', hasRightDanda: true },
          { dev: 'ग', brahmi: '𑀕', sanskritName: 'ga-kāra', iast: 'ga', ipa: 'ɡɐ', groupTag: '3 濁不送氣', soundCueZh: '軟腭濁塞音（聲帶振動）', paleoNoteZh: '婆羅米倒 V 形 𑀕（學界多認遠承阿拉姆 gīmel 幾何輪廓），頂線壓平為雙足 ग', hasRightDanda: true },
          { dev: 'घ', brahmi: '𑀖', sanskritName: 'gha-kāra', iast: 'gha', ipa: 'ɡʱɐ', groupTag: '4 濁送氣', soundCueZh: '濁音 g＋同時吐氣', paleoNoteZh: '婆羅米底部三叉 𑀖 順時針轉立靠向右柱；頂線完全封閉（別與斷頂線的 ध 混）', hasRightDanda: true },
          { dev: 'ङ', brahmi: '𑀗', sanskritName: 'ṅa-kāra', iast: 'ṅa', ipa: 'ŋɐ', groupTag: '5 喉鼻音', soundCueZh: '軟腭鼻音 ng（如 saṅgha）', paleoNoteZh: '原為婆羅米開口向右的方折 𑀗，天城體圓化後加右側區分點以別於 ड (ḍa)', hasRightDanda: false },
        ],
      },
      {
        titleZh: '第 2 行 · 顎音／硬腭音（tālavya · c 系 5 音）',
        noteZh: '舌面前移貼硬腭；注意 IAST 的 c 永遠讀不送氣顎塞擦音 [tɕ]，絕非英文 s 或 k',
        letters: [
          { dev: 'च', brahmi: '𑀘', sanskritName: 'ca-kāra', iast: 'ca', ipa: 'tɕɐ', groupTag: '1 清不送氣', soundCueZh: '硬腭清不送氣（近華語「基」聲母）', paleoNoteZh: '婆羅米 𑀘 為豎線左掛半圓，平頭筆下移為左伸弧鉤連右直柱', hasRightDanda: true },
          { dev: 'छ', brahmi: '𑀙', sanskritName: 'cha-kāra', iast: 'cha', ipa: 'tɕʰɐ', groupTag: '2 清送氣', soundCueZh: '硬腭清送氣（近華語「欺」聲母）', paleoNoteZh: '婆羅米 𑀙 為雙圓對稱（由 𑀘 鏡像加倍標記送氣！），天城體底部留一小圓環', hasRightDanda: false },
          { dev: 'ज', brahmi: '𑀚', sanskritName: 'ja-kāra', iast: 'ja', ipa: 'dʑɐ', groupTag: '3 濁不送氣', soundCueZh: '硬腭濁音（近英文 jam）', paleoNoteZh: '婆羅米三橫折 𑀚（E 狀），筆畫簡化為左弧連右直柱', hasRightDanda: true },
          { dev: 'झ', brahmi: '𑀛', sanskritName: 'jha-kāra', iast: 'jha', ipa: 'dʑʱɐ', groupTag: '4 濁送氣', soundCueZh: '硬腭濁音＋吐氣', paleoNoteZh: '天城體中左半取類似 इ 的折筆，橫連右側直柱 daṇḍa', hasRightDanda: true },
          { dev: 'ञ', brahmi: '𑀜', sanskritName: 'ña-kāra', iast: 'ña', ipa: 'ɲɐ', groupTag: '5 顎鼻音', soundCueZh: '硬腭鼻音（西班牙語 ñ）', paleoNoteZh: '婆羅米 𑀜 演變為向左開口的半弧連右直柱，高頻出現於合字 ज्ञ (jña)', hasRightDanda: true },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽音四連擊：Śikṣā 橫軸四重對立（清／送氣／濁／濁送氣）',
        tipZh: '依序點聽 4 音，重點分辨華語沒有的第 3（濁）與第 4（濁送氣）差異',
        items: [
          { dev: 'क', iast: 'ka', labelZh: '清不送氣' },
          { dev: 'ख', iast: 'kha', labelZh: '清送氣' },
          { dev: 'ग', iast: 'ga', labelZh: '濁不送氣' },
          { dev: 'घ', iast: 'gha', labelZh: '濁送氣' },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q2-1',
        mode: 'visual',
        promptZh: '婆羅米文 𑀕（倒 V 形，可能遠承阿拉姆 gīmel）演化成哪個天城體濁喉音？',
        stimulusDev: 'ग',
        options: [
          { value: 'ka', label: 'ka-kāra（清不送氣）' },
          { value: 'ga', label: 'ga-kāra（濁不送氣）' },
          { value: 'gha', label: 'gha-kāra（濁送氣）' },
          { value: 'ca', label: 'ca-kāra（顎音）' },
        ],
        answer: 'ga',
        explanationZh: 'ग (ga-kāra) 由婆羅米倒 V 銳角 𑀕 經平頭筆頂線壓平、雙足垂立演化而來。',
      },
      {
        id: 'q2-2',
        mode: 'audio',
        promptZh: '聽發音辨識「濁送氣（ghoṣavat mahāprāṇa）」：你聽到的是哪一個？',
        audioDev: 'घ',
        options: [
          { value: 'क', label: 'क (ka)' },
          { value: 'ख', label: 'ख (kha)' },
          { value: 'ग', label: 'ग (ga)' },
          { value: 'घ', label: 'घ (gha)' },
        ],
        answer: 'घ',
        explanationZh: 'घ (gha-kāra) 同時具備聲帶振動與送氣氣流；注意其頂線是封閉的（與 ध 區別）。',
      },
      {
        id: 'q2-3',
        mode: 'visual',
        promptZh: '在婆羅米文中由 𑀘 (ca) 「雙圓鏡像加倍」來標記送氣（mahāprāṇa）的是？',
        options: [
          { value: 'छ', label: 'छ (cha-kāra)' },
          { value: 'च', label: 'च (ca-kāra)' },
          { value: 'ज', label: 'ज (ja-kāra)' },
          { value: 'क', label: 'क (ka-kāra)' },
        ],
        answer: 'छ',
        explanationZh: '婆羅米 𑀘 (單半圓 ca) → 𑀙 (雙圓對稱 cha)，正是古印度學者用幾何規則派生送氣音的經典例證！',
      },
      {
        id: 'q2-4',
        mode: 'audio',
        promptZh: '點擊播放，選出你聽到的硬腭濁音（tālavya ghoṣavat）：',
        audioDev: 'ज',
        options: [
          { value: 'च', label: 'च (ca)' },
          { value: 'छ', label: 'छ (cha)' },
          { value: 'ज', label: 'ज (ja)' },
          { value: 'झ', label: 'झ (jha)' },
        ],
        answer: 'ज',
        explanationZh: 'ज (ja-kāra) 是硬腭濁不送氣音，常見於 √jan（生）、√jñā（知）等核心詞根。',
      },
    ],
  },
  {
    id: 'stage-retroflex-dental',
    num: 3,
    shortTitle: '捲舌・齒音',
    titleZh: '第 3 關 · 捲舌音與齒音（婆羅米幾何鏡像派生的結晶）',
    subtitleZh: '古印度的閃米特借鑑來源裡沒有「捲舌音（mūrdhanya）」，印度語音學家便把齒音的婆羅米幾何符號「旋轉、鏡像」系統造出整排捲舌音！',
    estimatedMin: 6,
    kind: 'letters',
    keyTipTitleZh: '結構規律：捲舌系（ट ठ ड ढ）多「無右直柱」，齒音系（त थ ध न）多「有右直柱」',
    keyTipBodyZh: '這不只幫你瞬間區分字形，還直接預告了第 6 關的合字規則——捲舌音因為沒有右直柱 daṇḍa，合字時不能去柱橫接，只能上下疊合！',
    letterGroups: [
      {
        titleZh: '第 3 行 · 捲舌音／頂音（mūrdhanya · IAST 下加點 ṭ 系 5 音）',
        noteZh: '舌尖反捲抵住硬腭穹頂（mūrdhan）；前四字皆無右直柱',
        letters: [
          { dev: 'ट', brahmi: '𑀝', sanskritName: 'ṭa-kāra', iast: 'ṭa', ipa: 'ʈɐ', groupTag: '1 捲舌清', soundCueZh: '舌尖反捲清塞音', paleoNoteZh: '婆羅米 𑀝 為單純向右開口的半圓 C，平頭筆加頂線懸掛而成 ट（無右直柱）', hasRightDanda: false },
          { dev: 'ठ', brahmi: '𑀞', sanskritName: 'ṭha-kāra', iast: 'ṭha', ipa: 'ʈʰɐ', groupTag: '2 捲舌清送氣', soundCueZh: '捲舌清送氣', paleoNoteZh: '婆羅米幾何派生典範：半圓 𑀝 (ṭa) 封閉成完整圓圈 𑀞 (ṭha) 表示送氣！', hasRightDanda: false },
          { dev: 'ड', brahmi: '𑀟', sanskritName: 'ḍa-kāra', iast: 'ḍa', ipa: 'ɖɐ', groupTag: '3 捲舌濁', soundCueZh: '舌尖反捲濁塞音', paleoNoteZh: '婆羅米 𑀟 與齒濁音 𑀤 (da) 呈左右鏡像，天城體圓折為 S 狀（無右點以別於 ङ）', hasRightDanda: false },
          { dev: 'ढ', brahmi: '𑀠', sanskritName: 'ḍha-kāra', iast: 'ḍha', ipa: 'ɖʱɐ', groupTag: '4 捲舌濁送氣', soundCueZh: '捲舌濁音＋吐氣', paleoNoteZh: '在 ट 半圓末端向內多捲一小圈（承自婆羅米 𑀠 底部加環標記送氣）', hasRightDanda: false },
          { dev: 'ण', brahmi: '𑀡', sanskritName: 'ṇa-kāra', iast: 'ṇa', ipa: 'ɳɐ', groupTag: '5 捲舌鼻音', soundCueZh: '舌尖反捲鼻音（如 nirvāṇa）', paleoNoteZh: '婆羅米 𑀡 為上下兩橫中連一豎（I 形），經書寫演變為左 U 弧＋右直柱', hasRightDanda: true },
        ],
      },
      {
        titleZh: '第 4 行 · 齒音（dantya · 舌尖平抵上牙背 t 系 5 音）',
        noteZh: '梵語語法詞尾出現頻率最高的一行（त, द, न 幾乎每句必出現）',
        letters: [
          { dev: 'त', brahmi: '𑀢', sanskritName: 'ta-kāra', iast: 'ta', ipa: 't̪ɐ', groupTag: '1 齒音清', soundCueZh: '舌尖抵上牙背清塞音', paleoNoteZh: '婆羅米人字叉 𑀢（遠承阿拉姆 tāw 十字），右支挺立為直柱、左支垂弧成 त', hasRightDanda: true },
          { dev: 'थ', brahmi: '𑀣', sanskritName: 'tha-kāra', iast: 'tha', ipa: 't̪ʰɐ', groupTag: '2 齒音清送氣', soundCueZh: '齒音清送氣', paleoNoteZh: '婆羅米 𑀣 為圓內加一點；天城體起筆繞左上小圈，使頂線於圓圈處天然斷開', hasRightDanda: true },
          { dev: 'द', brahmi: '𑀤', sanskritName: 'da-kāra', iast: 'da', ipa: 'd̪ɐ', groupTag: '3 齒音濁', soundCueZh: '舌尖抵上牙背濁音（如 deva）', paleoNoteZh: '婆羅米 𑀤（與 𑀟 鏡像），底端垂出斜尾；本行唯一無右直柱，故合字採上下疊寫（द्ध/द्य）', hasRightDanda: false },
          { dev: 'ध', brahmi: '𑀥', sanskritName: 'dha-kāra', iast: 'dha', ipa: 'd̪ʱɐ', groupTag: '4 齒音濁送氣', soundCueZh: '齒濁音＋吐氣（如 dharma）', paleoNoteZh: '婆羅米半圓 D 形 𑀥；天城體起筆繞左圈導致頂線斷開——正是區別 घ 的筆法鐵證！', hasRightDanda: true },
          { dev: 'न', brahmi: '𑀦', sanskritName: 'na-kāra', iast: 'na', ipa: 'n̪ɐ', groupTag: '5 齒鼻音', soundCueZh: '平舌鼻音 n（如 namas）', paleoNoteZh: '婆羅米倒 T 形 𑀦，左翼簡化為懸空小環連右直柱（與 ण 形成明確對比）', hasRightDanda: true },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽音對比：捲舌（mūrdhanya）vs 齒音（dantya）',
        tipZh: '捲舌音口腔共鳴較深沉厚重，齒音舌尖碰觸牙背清脆明亮',
        items: [
          { dev: 'ट', iast: 'ṭa', labelZh: '捲舌清' },
          { dev: 'त', iast: 'ta', labelZh: '齒音清' },
          { dev: 'ड', iast: 'ḍa', labelZh: '捲舌濁' },
          { dev: 'द', iast: 'da', labelZh: '齒音濁' },
          { dev: 'ण', iast: 'ṇa', labelZh: '捲舌鼻' },
          { dev: 'न', iast: 'na', labelZh: '齒鼻音' },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q3-1',
        mode: 'visual',
        promptZh: '婆羅米文 𑀝 (半圓 ṭa) 「封閉成完整圓圈」𑀞 來表示送氣的捲舌音是哪一個？',
        options: [
          { value: 'ठ', label: 'ठ (ṭha-kāra)' },
          { value: 'ट', label: 'ट (ṭa-kāra)' },
          { value: 'ड', label: 'ड (ḍa-kāra)' },
          { value: 'त', label: 'त (ta-kāra)' },
        ],
        answer: 'ठ',
        explanationZh: '𑀝 (半圓 ṭa) → 𑀞 (封閉圓 ṭha) 展現了古印度語音學家以純幾何規則派生送氣音的巧思。',
      },
      {
        id: 'q3-2',
        mode: 'visual',
        promptZh: '從平頭蘆葦筆的筆法來看，為什麼 ध (dha) 的頂線（Śirorekhā）在左上角是斷開的？',
        stimulusDev: 'ध',
        options: [
          { value: 'loop', label: '起筆需先繞出左上小圓圈，筆鋒無法連貫拉平頂線（藉此區別封頂的 घ）' },
          { value: 'typo', label: '只是字體排版印刷缺損' },
          { value: 'vowel', label: '代表這個字不含元音 a' },
          { value: 'retroflex', label: '所有捲舌音都會斷開頂線' },
        ],
        answer: 'loop',
        explanationZh: '記住這條書法原理：起筆先繞左圈的 ध (dha)、भ (bha)、थ (tha) 頂線一律斷開，而 घ (gha)、म (ma)、य (ya) 頂線完全封閉！',
      },
      {
        id: 'q3-3',
        mode: 'audio',
        promptZh: '聽音辨別捲舌音 vs 齒音：你聽到的是哪一個？',
        audioDev: 'ट',
        options: [
          { value: 'ट', label: 'ट (ṭa 捲舌)' },
          { value: 'त', label: 'त (ta 齒音)' },
          { value: 'ठ', label: 'ठ (ṭha 捲舌送氣)' },
          { value: 'द', label: 'द (da 齒音濁)' },
        ],
        answer: 'ट',
        explanationZh: 'ट (ṭa-kāra) 舌尖後捲抵住上顎，聲音厚重且無右直柱。',
      },
      {
        id: 'q3-4',
        mode: 'visual',
        promptZh: '齒音行中唯一「沒有右直柱 daṇḍa」、因此合字時採上下疊合（如 बुद्ध buddha）的是？',
        options: [
          { value: 'द', label: 'द (da-kāra)' },
          { value: 'त', label: 'त (ta-kāra)' },
          { value: 'न', label: 'न (na-kāra)' },
          { value: 'ध', label: 'ध (dha-kāra)' },
        ],
        answer: 'द',
        explanationZh: 'द 保留了婆羅米 𑀤 無右直柱的構造，所以與 ध/य/व 合體時一律垂直疊合（द्ध/द्य/द्व）。',
      },
    ],
  },
  {
    id: 'stage-labial-rest',
    num: 4,
    shortTitle: '唇音・其餘 + 排雷',
    titleZh: '第 4 關 · 唇音、半元音與擦音 ＋ 筆法排雷',
    subtitleZh: '走到口腔最外端「雙唇（oṣṭhya）」，再補上與四處發音部位一一對應的半元音（antaḥstha）與擦音（ūṣman），46 字母的語音拼圖即完全閉合！',
    estimatedMin: 7,
    kind: 'letters',
    keyTipTitleZh: '語言學閉環：半元音（य र ल व）與三擦音（श ष स）也嚴格按口腔部位排列！',
    keyTipBodyZh: '看這張對照：顎音對應 य(y)/श(ś)、捲舌對應 र(r)/ष(ṣ)、齒音對應 ल(l)/स(s)、唇音對應 व(v)！這對未來學「元音連音（i→y, u→v, ṛ→r）」與「捲舌化律」至關重要。',
    letterGroups: [
      {
        titleZh: '第 5 行 · 唇音（oṣṭhya · 雙唇閉合 p 系 5 音）',
        noteZh: '發音部位到達口腔最外端雙唇',
        letters: [
          { dev: 'प', brahmi: '𑀧', sanskritName: 'pa-kāra', iast: 'pa', ipa: 'pɐ', groupTag: '1 唇音清', soundCueZh: '雙唇清不送氣塞音', paleoNoteZh: '婆羅米 U 形左短右長 𑀧，右臂挺立為直柱 daṇḍa 而成 प', hasRightDanda: true },
          { dev: 'फ', brahmi: '𑀨', sanskritName: 'pha-kāra', iast: 'pha', ipa: 'pʰɐ', groupTag: '2 唇音清送氣', soundCueZh: '雙唇清送氣（非英文唇齒音 f）', paleoNoteZh: '婆羅米 𑀨 在 𑀧 右臂向內加鉤標記送氣；天城體演變為右側伸出弧環', hasRightDanda: false },
          { dev: 'ब', brahmi: '𑀩', sanskritName: 'ba-kāra', iast: 'ba', ipa: 'bɐ', groupTag: '3 唇音濁', soundCueZh: '雙唇濁塞音 b', paleoNoteZh: '古文字學公認遠親：婆羅米 𑀩 本身就是正方框（非缺字！）← 阿拉姆 bēt（房子）；天城體加腹中斜線以區別 व', hasRightDanda: true },
          { dev: 'भ', brahmi: '𑀪', sanskritName: 'bha-kāra', iast: 'bha', ipa: 'bʱɐ', groupTag: '4 唇音濁送氣', soundCueZh: '雙唇濁送氣 b＋氣流', paleoNoteZh: '起筆繞左上小圈導致頂線斷開——正是平頭筆書法區分 भ 與封頂 म 的關鍵！', hasRightDanda: true },
          { dev: 'म', brahmi: '𑀫', sanskritName: 'ma-kāra', iast: 'ma', ipa: 'mɐ', groupTag: '5 唇鼻音', soundCueZh: '雙唇鼻音 m', paleoNoteZh: '婆羅米 𑀫 為底圓上開叉（像 X 置於圓上），演化為頂線完全封閉的方正字形', hasRightDanda: true },
        ],
      },
      {
        titleZh: '半元音 4 音（antaḥstha「居間音」：顎→捲→齒→唇）',
        noteZh: '語音學上對應四個短元音：इ→य、ऋ→र、ऌ→ल、उ→व（未來元音連音直接用！）',
        letters: [
          { dev: 'य', brahmi: '𑀬', sanskritName: 'ya-kāra', iast: 'ya', ipa: 'jɐ', groupTag: '顎半元音 (←इ)', soundCueZh: '硬腭近音 y', paleoNoteZh: '婆羅米倒錨形 𑀬 右側拉直為 daṇḍa；頂線封閉（區別斷頂線的 थ）', hasRightDanda: true },
          { dev: 'र', brahmi: '𑀭', sanskritName: 'repha（唯一例外！）', iast: 'ra', ipa: 'rɐ', groupTag: '捲舌閃音 (←ऋ)', soundCueZh: '舌尖輕彈閃音 r', paleoNoteZh: '婆羅米為極簡垂直波浪線 𑀭；全字母表唯一不叫 -kāra 而稱 repha（顫音）', hasRightDanda: false },
          { dev: 'ल', brahmi: '𑀮', sanskritName: 'la-kāra', iast: 'la', ipa: 'lɐ', groupTag: '齒邊音 (←ऌ)', soundCueZh: '齒背邊音 l', paleoNoteZh: '婆羅米左鉤右豎 𑀮 圓弧化並加上右直柱而成 ल', hasRightDanda: true },
          { dev: 'व', brahmi: '𑀯', sanskritName: 'va-kāra', iast: 'va', ipa: 'ʋɐ', groupTag: '唇齒近音 (←उ)', soundCueZh: '輕唇齒音 v/w 之間', paleoNoteZh: '婆羅米底圓上豎 𑀯（燒瓶形）右靠直柱；腹中空心無斜劃（區別 ब）', hasRightDanda: true },
        ],
      },
      {
        titleZh: '擦音與氣音 4 音（ūṣman「熱氣音」：顎→捲→齒→喉）',
        noteZh: '三個 s 嚴格對應三處發音部位：硬腭 ś、捲舌 ṣ、齒音 s',
        letters: [
          { dev: 'श', brahmi: '𑀰', sanskritName: 'śa-kāra', iast: 'śa', ipa: 'ɕɐ', groupTag: '顎擦音', soundCueZh: '硬腭清擦音（舌面貼硬腭「西」）', paleoNoteZh: '婆羅米人字拱門內加一豎 𑀰；起筆繞左圈，頂線於左圈上方斷開', hasRightDanda: true },
          { dev: 'ष', brahmi: '𑀱', sanskritName: 'ṣa-kāra', iast: 'ṣa', ipa: 'ʂɐ', groupTag: '捲舌擦音', soundCueZh: '捲舌清擦音（舌尖後捲「師」）', paleoNoteZh: '婆羅米 𑀱 由 प 輪廓加中橫演變，天城體表現為 प 腹中斜劃一筆', hasRightDanda: true },
          { dev: 'स', brahmi: '𑀲', sanskritName: 'sa-kāra', iast: 'sa', ipa: 'sɐ', groupTag: '齒擦音', soundCueZh: '齒背清擦音（平舌「思」）', paleoNoteZh: '婆羅米 𑀲 雙鉤結構演化為左弧橫連右直柱（去柱合字如 स्त 極高頻）', hasRightDanda: true },
          { dev: 'ह', brahmi: '𑀳', sanskritName: 'ha-kāra', iast: 'ha', ipa: 'ɦɐ', groupTag: '喉濁氣音', soundCueZh: '聲帶振動的深沉濁氣音 h', paleoNoteZh: '婆羅米 𑀳（與 ल 鏡像相對）；無右直柱，故合字如 ह्म/ह्य 採內嵌疊合', hasRightDanda: false },
        ],
      },
    ],
    confusablePairs: [
      {
        titleZh: '書法排雷 1：平頭筆「頂線封死」vs「左圈斷開」',
        diffZh: '凡起筆先繞左上小圓圈的字母，平頭筆頂線必在圓圈處斷開：ध (dha)、भ (bha)、थ (tha)！',
        items: [
          { dev: 'घ', iast: 'gha', cueZh: '頂線封閉' },
          { dev: 'ध', iast: 'dha', cueZh: '左圈・頂線斷開' },
          { dev: 'म', iast: 'ma', cueZh: '頂線封閉' },
          { dev: 'भ', iast: 'bha', cueZh: '左圈・頂線斷開' },
        ],
      },
      {
        titleZh: '書法排雷 2：中腹「加斜劃區分法」',
        diffZh: '天城體定型期為區分高度相近的圓腹字形，在 ब (← 𑀩) 與 ष 腹中加斜線以別於 व / प。',
        items: [
          { dev: 'व', iast: 'va', cueZh: '空心圓腹' },
          { dev: 'ब', iast: 'ba', cueZh: '腹中斜劃' },
          { dev: 'प', iast: 'pa', cueZh: '空腹 U 形' },
          { dev: 'ष', iast: 'ṣa', cueZh: '腹中斜劃' },
        ],
      },
      {
        titleZh: '書法排雷 3：य / थ 斷頂線與 ख / रव 連底筆',
        diffZh: 'थ 起筆繞圈故頂線斷開；ख 底部相連為一字母，रव 底座分開為兩音節。',
        items: [
          { dev: 'य', iast: 'ya', cueZh: '頂線封閉' },
          { dev: 'थ', iast: 'tha', cueZh: '左圈・頂線斷開' },
          { dev: 'ख', iast: 'kha', cueZh: '底座相連（1 字）' },
          { dev: 'रव', iast: 'rava', cueZh: '底座分開（2 字）' },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q4-1',
        mode: 'visual',
        promptZh: '依據平頭蘆葦筆的頂線規律，下面哪一個是頂線完全封閉的「म (ma-kāra)」？',
        options: [
          { value: 'भ', label: 'भ' },
          { value: 'म', label: 'म' },
          { value: 'ध', label: 'ध' },
          { value: 'थ', label: 'थ' },
        ],
        answer: 'म',
        explanationZh: 'म 頂線完全封閉；भ、ध、थ 皆因起筆先繞左上小圓圈而使頂線斷開。',
      },
      {
        id: 'q4-2',
        mode: 'visual',
        promptZh: '古文字學上可遠溯至婆羅米封閉方框 𑀩（阿拉姆 bēt 房子）、天城體加腹中斜劃以區別 व 的是？',
        stimulusDev: 'ब',
        options: [
          { value: 'va', label: 'va-kāra' },
          { value: 'ba', label: 'ba-kāra' },
          { value: 'pa', label: 'pa-kāra' },
          { value: 'ṣa', label: 'ṣa-kāra' },
        ],
        answer: 'ba',
        explanationZh: 'ब (ba-kāra) ← 𑀩，中腹斜劃正是為避免與空心的 व (va-kāra) 混淆！',
      },
      {
        id: 'q4-3',
        mode: 'visual',
        promptZh: '梵語字母名稱幾乎都叫「讀音 + -kāra」，唯一例外被稱為 repha（「顫音／咆哮」）的是？',
        options: [
          { value: 'र', label: 'र (ra)' },
          { value: 'य', label: 'य (ya)' },
          { value: 'ल', label: 'ल (la)' },
          { value: 'ह', label: 'ह (ha)' },
        ],
        answer: 'र',
        explanationZh: '唯有 र 稱為 repha，這也解釋了為何合體字中前置 r 的頭頂小彎鉤被稱為 repha！',
      },
      {
        id: 'q4-4',
        mode: 'audio',
        promptZh: '聽發音辨識濁氣音（喉音部位的擦／氣音）：你聽到的是哪一個？',
        audioDev: 'ह',
        options: [
          { value: 'य', label: 'य (ya)' },
          { value: 'र', label: 'र (ra / repha)' },
          { value: 'ल', label: 'ल (la)' },
          { value: 'ह', label: 'ह (ha)' },
        ],
        answer: 'ह',
        explanationZh: 'ह (ha-kāra) 是帶聲帶振動的濁氣音，且無右直柱。恭喜你從語言學視角掌握了全部 46 字母！',
      },
    ],
  },
  {
    id: 'stage-matras',
    num: 5,
    shortTitle: '元音附標',
    titleZh: '第 5 關 · 元音附標 Mātrā（Abugida 音素音節文字的核心發明）',
    subtitleZh: '阿拉姆文原本不寫元音（Abjad 輔音文字），古印度語音學家天才般地發明了「預設短 a ＋ 附標切換其餘元音」的 Abugida 系統！',
    estimatedMin: 5,
    kind: 'matras',
    keyTipTitleZh: '先懂 Abugida 設計原理，14 個附標 3 分鐘就能記住',
    keyTipBodyZh: '單獨元音（अ आ इ…）只出現在詞首或相鄰元音；輔音後接元音時一律用附標。唯一視覺陷阱是短音 ि (i) 畫在輔音左側（कि = ki，先輔音後元音），而長音 ी (ī) 畫在右側（की = kī）。',
    quizzes: [
      {
        id: 'q5-1',
        mode: 'visual',
        promptZh: '左弧附標 ि 包住 म，根據 Abugida 拼讀規則應如何讀？',
        stimulusDev: 'मि',
        options: [
          { value: 'mi', label: 'mi（先讀輔音 m，再讀短元音 i）' },
          { value: 'im', label: 'im（先讀 i 再讀 m）' },
          { value: 'mī', label: 'mī（長音 2 拍）' },
          { value: 'me', label: 'me' },
        ],
        answer: 'mi',
        explanationZh: '短音 ि 雖前置於左側，發音順序永遠是「輔音 → 元音」→ mi！',
      },
      {
        id: 'q5-2',
        mode: 'visual',
        promptZh: 'प 加上右直柱 ा 與頂上單斜筆 े，幾何合成出哪個長元音音節？',
        stimulusDev: 'पो',
        options: [
          { value: 'pe', label: 'pe' },
          { value: 'pai', label: 'pai' },
          { value: 'po', label: 'po' },
          { value: 'pau', label: 'pau' },
        ],
        answer: 'po',
        explanationZh: 'ा + े = ो (o)，反映語音合成規律 a + u → o；雙斜筆則是 पौ (pau)。',
      },
      {
        id: 'q5-3',
        mode: 'visual',
        promptZh: '下置止音符 Virāma（क्）在 Abugida 文字系統中的核心作用是什麼？',
        stimulusDev: 'क्',
        options: [
          { value: 'k', label: '取消輔音內含的預設短音 a，還原為純輔音 k' },
          { value: 'ku', label: '加上短元音 u' },
          { value: 'kṛ', label: '加上聲化捲舌音 ṛ' },
          { value: 'kaḥ', label: '加上止聲 visarga' },
        ],
        answer: 'k',
        explanationZh: 'Virāma（止音符）關閉預設元音 a，當它出現在詞中兩個輔音之間時，兩輔音便會進一步融合為「合體字」。',
      },
      {
        id: 'q5-4',
        mode: 'visual',
        promptZh: '下面哪個音節是長音 sū（如 sūtra 契經的首音節）？',
        options: [
          { value: 'सु', label: 'सु（下左鉤，短 1 拍）' },
          { value: 'सू', label: 'सू（下右鉤，長 2 拍）' },
          { value: 'सो', label: 'सो' },
          { value: 'सृ', label: 'सृ（下半弧 ṛ）' },
        ],
        answer: 'सू',
        explanationZh: '短 u 向左捲（सु），長 ū 向右展（सू），方向相反正好構成幾何對立。',
      },
    ],
  },
  {
    id: 'stage-conjuncts',
    num: 6,
    shortTitle: '合體字 4 法則',
    titleZh: '第 6 關 · 合體字（Saṃyuktākṣara）四大結構法則',
    subtitleZh: '合體字不是 471 個獨立生字，而是「筆法結構」的自然產物：看前一個輔音有沒有右直柱（daṇḍa），就立刻知道它會怎麼變形！',
    estimatedMin: 7,
    kind: 'conjuncts',
    keyTipTitleZh: '用「有無右直柱（daṇḍa）」統御 85% 以上的合體字',
    keyTipBodyZh: '有右直柱（70%）→ 砍掉右柱橫接；repha（15%）→ 前置頂鉤／後置底斜筆；無右直柱（ट ठ ड ढ द ह）→ 承襲婆羅米上下疊合；最後只需單獨記憶 5 個千年連筆高度融合的合字（क्ष ज्ञ त्र श्र ह्म）！',
    quizzes: [
      {
        id: 'q6-1',
        mode: 'visual',
        promptZh: '運用「法則 1（有右直柱則去柱橫接）」拆解這個合字：',
        stimulusDev: 'स्त',
        options: [
          { value: 'sta', label: 'sta（स् 去柱 + त）' },
          { value: 'tsa', label: 'tsa（त् + स）' },
          { value: 'nta', label: 'nta（न् + त）' },
          { value: 'tya', label: 'tya（त् + य）' },
        ],
        answer: 'sta',
        explanationZh: 'स 有右直柱，省略右柱後緊貼 त 左側 → sta（如 namaste）。',
      },
      {
        id: 'q6-2',
        mode: 'visual',
        promptZh: '運用「法則 2（repha 前置頂鉤）」判讀 र्म 的發音順序：',
        stimulusDev: 'र्म',
        options: [
          { value: 'rma', label: 'rma（先讀頂部 repha，再讀 म）' },
          { value: 'mra', label: 'mra（先讀 म，再讀 r）' },
          { value: 'mar', label: 'mar' },
          { value: 'ram', label: 'ram' },
        ],
        answer: 'rma',
        explanationZh: '頂線右上方的 repha 彎鉤代表位於該輔音群「最前面」的 r → rma（如 dharma धर्म）。',
      },
      {
        id: 'q6-3',
        mode: 'visual',
        promptZh: '運用「法則 2（rakāra 後置底斜筆）」判讀 प्र：',
        stimulusDev: 'प्र',
        options: [
          { value: 'pra', label: 'pra（प् + र）' },
          { value: 'rpa', label: 'rpa（र् + प）' },
          { value: 'pa', label: 'pa' },
          { value: 'pṛ', label: 'pṛ' },
        ],
        answer: 'pra',
        explanationZh: '附於直柱下方的左斜筆 rakāra 代表緊跟在輔音後的 r → pra（如 prajñā प्रज्ञा）。',
      },
      {
        id: 'q6-4',
        mode: 'visual',
        promptZh: '五大高度融合合字之首「क्ष」（見於 मोक्ष 解脫、अक्षर 音節）由哪兩音構成？',
        stimulusDev: 'क्ष',
        options: [
          { value: 'kṣa', label: 'kṣa（क् + ष）' },
          { value: 'jña', label: 'jña（ज् + ञ）' },
          { value: 'tra', label: 'tra（त् + र）' },
          { value: 'śra', label: 'śra（श् + र）' },
        ],
        answer: 'kṣa',
        explanationZh: 'क्ष = क् + ष (kṣa)，是由古婆羅米上下疊合經千年連筆融合而成的獨立字形。',
      },
      {
        id: 'q6-5',
        mode: 'visual',
        promptZh: '五大高度融合合字中的「ज्ञ」（如 प्रज्ञा 般若、ज्ञान 智）由哪兩音構成？',
        stimulusDev: 'ज्ञ',
        options: [
          { value: 'jña', label: 'jña（ज् + ञ）' },
          { value: 'dya', label: 'dya（द् + य）' },
          { value: 'tra', label: 'tra（त् + र）' },
          { value: 'kṣa', label: 'kṣa（क् + ष）' },
        ],
        answer: 'jña',
        explanationZh: 'ज्ञ = ज् + ञ (jña)，掌握這 5 個融合合字就能讀通絕大多數梵語原典詞彙。',
      },
    ],
  },
  {
    id: 'stage-words',
    num: 7,
    shortTitle: '實戰 12 詞',
    titleZh: '第 7 關 · 實戰 X 光拆解：讀懂 12 個經典梵語詞',
    subtitleZh: '把婆羅米筆法特徵、Abugida 附標與合體字 4 法則綜合運用到真實經典詞彙上！先嘗試盲讀，再點開卡片核對逐音節結構。',
    estimatedMin: 6,
    kind: 'words',
    keyTipTitleZh: '從「認符號」躍升到「讀真實文獻」的臨界點',
    keyTipBodyZh: '當你能親手把 निर्वाण 拆解成 नि(前置 i) + र्वा(repha+व+ā) + ण(捲舌鼻音) 並唸出 nirvāṇa，整個天城體系統就真正內化了！',
    quizzes: [
      {
        id: 'q7-1',
        mode: 'visual',
        promptZh: '實戰盲讀：結合「頂線斷開的 ध」與「頂鉤 repha」，這個詞是？',
        stimulusDev: 'धर्म',
        options: [
          { value: 'dharma', label: 'dharma（法）' },
          { value: 'karma', label: 'karma（業）' },
          { value: 'gharma', label: 'gharma（熱）' },
          { value: 'marga', label: 'mārga（道）' },
        ],
        answer: 'dharma',
        explanationZh: 'ध (起筆左圈、頂線斷開 = dha) + र्म (repha 先讀 + 封頂 म = rma) = dharma！',
      },
      {
        id: 'q7-2',
        mode: 'visual',
        promptZh: '實戰盲讀：結合 rakāra 底斜筆與五大融合合字 ज्ञ，這個詞是？',
        stimulusDev: 'प्रज्ञा',
        options: [
          { value: 'prajñā', label: 'prajñā（般若、智慧）' },
          { value: 'prāṇa', label: 'prāṇa（氣息）' },
          { value: 'mokṣa', label: 'mokṣa（解脫）' },
          { value: 'mantra', label: 'mantra（真言）' },
        ],
        answer: 'prajñā',
        explanationZh: 'प्र (प + 底斜筆 rakāra = pra) + ज्ञा (ज्ञ jña + 右直柱長音 ā) = prajñā！',
      },
      {
        id: 'q7-3',
        mode: 'visual',
        promptZh: '實戰盲讀：同時出現「前置左弧 i」「頂鉤 repha」與「受 r 捲舌同化的 ण」：',
        stimulusDev: 'निर्वाण',
        options: [
          { value: 'nirvāṇa', label: 'nirvāṇa（涅槃）' },
          { value: 'nārāyaṇa', label: 'nārāyaṇa' },
          { value: 'nirodha', label: 'nirodha（滅）' },
          { value: 'karuṇā', label: 'karuṇā（悲）' },
        ],
        answer: 'nirvāṇa',
        explanationZh: 'नि (前置 i = ni) + र्वा (repha + 空心 व + 長音柱 = rvā) + ण (捲舌鼻音 ṇa) = nirvāṇa！',
      },
      {
        id: 'q7-4',
        mode: 'visual',
        promptZh: '實戰盲讀：腹中斜劃 ब + 無右直柱上下疊合 द्ध，這是哪個詞？',
        stimulusDev: 'बुद्ध',
        options: [
          { value: 'buddha', label: 'buddha（佛陀）' },
          { value: 'vidyā', label: 'vidyā（明）' },
          { value: 'sattva', label: 'sattva（有情）' },
          { value: 'sūtra', label: 'sūtra（經）' },
        ],
        answer: 'buddha',
        explanationZh: 'बु (← 𑀩 方框加斜劃 ब + 下左鉤短 u = bu) + द्ध (上 द 下 ध 疊合 = ddha) = buddha！',
      },
    ],
  },
];
