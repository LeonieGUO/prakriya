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
  /** Optional phonetic listening note explaining Śikṣā recitation conventions (e.g. ak for k, vowel-echo for visarga) */
  audioNoteZh?: string;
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
    { nameZh: '婆羅米文', nameEn: 'Brāhmī', era: '前 3 世紀（阿育王銘文）', noteZh: '石刻幾何字體；受帝國阿拉姆文啟發，並依印度傳統語音學（Śikṣā）系統創制' },
    { nameZh: '笈多體', nameEn: 'Gupta', era: '4–6 世紀', noteZh: '平頭蘆葦筆書寫漸盛，起筆處形成三角形楔頭（nail-headed）特徵' },
    { nameZh: '悉曇／鉤頭體', nameEn: 'Siddhamātṛkā / Kuṭila', era: '6–10 世紀', noteZh: '楔形起筆演變為短橫；東亞佛教傳統所傳悉曇文字即出於此系' },
    { nameZh: '天城體', nameEn: 'Devanāgarī', era: '10–13 世紀定型', noteZh: '字母頂端短橫連成貫穿全詞的頂線（śirorekhā），並確立右直柱（daṇḍa）結構' },
  ],
  semiticCognates: [
    { dev: 'ब', iast: 'ba', brahmi: '𑀩', semitic: 'bēt（房屋）', noteZh: '婆羅米文 ba 字形本身即為封閉正方框（非缺字）；天城體於腹中加斜線以區別於 व' },
    { dev: 'ग', iast: 'ga', brahmi: '𑀕', semitic: 'gīmel（投擲棒／駱駝）', noteZh: '婆羅米文作倒 V 形；加平頂線後演化為雙足垂立之 ग' },
    { dev: 'अ', iast: 'a', brahmi: '𑀅', semitic: 'ʾālep（牛頭）', noteZh: '婆羅米文左側分叉配右豎線，圓化連筆後成 अ，加右直柱成長元音 आ' },
    { dev: 'त', iast: 'ta', brahmi: '𑀢', semitic: 'tāw（十字記號）', noteZh: '婆羅米文作人字分叉，右側挺立為直柱 daṇḍa、左支垂弧而成 त' },
  ],
  geometricDerivations: [
    { pair: '𑀤 (da) ↔ 𑀟 (ḍa)', devPair: 'द ↔ ड', logicZh: '齒濁音與捲舌濁音在阿育王婆羅米文中呈左右鏡像對稱，系統區分發音部位' },
    { pair: '𑀝 (ṭa) → 𑀞 (ṭha)', devPair: 'ट → ठ', logicZh: '半圓形的捲舌清音 ṭa 封閉為整圓，藉幾何閉合標示送氣（mahāprāṇa）' },
    { pair: '𑀘 (ca) → 𑀙 (cha)', devPair: 'च → छ', logicZh: '單半圓的硬腭清音 ca 對稱加倍為雙圓，標示同部位清送氣音' },
    { pair: '𑀧 (pa) → 𑀨 (pha)', devPair: 'प → फ', logicZh: '在清不送氣唇音 pa 右臂末端加捲鉤，標示同部位送氣音' },
  ],
  materialityPoints: [
    {
      titleZh: '頂線（Śirorekhā）的成因與書寫工具',
      bodyZh: '中世紀北印度多以平頭蘆葦筆（kalam）蘸墨書寫於樺樹皮（bhūrjapatra）、布帛或紙張。下筆時自然壓出楔形短橫，久之連成貫穿詞面的頂線。凡起筆先繞左上小圈的字母（ध、भ、थ、श），頂線在圓圈處自然斷開，可作為辨識依據。',
    },
    {
      titleZh: '書寫載體與南北印度字體分流',
      bodyZh: '北印度文字（天城體、夏拉達體、孟加拉體）寫於樹皮與紙面，能承受水平直線運筆；南印度（泰米爾、泰盧固、僧伽羅）及東南亞文字傳統上以鐵筆刻於棕櫚葉（貝葉），水平長線易順葉脈劃裂葉片，故演化為以曲線為主的字形。',
    },
    {
      titleZh: '字母命名規範與宗教詮釋之區分',
      bodyZh: '婆羅米文並未沿用腓尼基字母的象形名稱；梵語字母命名一律為「音值 + -kāra」（如 a-kāra、ka-kāra），唯獨 ra 稱為 repha（意為顫音）。後世密續傳統（如 Mātṛkā 學說）賦予字母的宇宙論與脈輪意涵，屬宗教哲學闡釋，並非造字本義。',
    },
  ],
  oralAnatomyOrder: [
    { idx: '1', skt: 'kaṇṭhya', zh: '喉音（軟腭音）', range: 'क ख ग घ ङ · अ/आ · ह', cue: '舌根近軟腭（發音部位最靠後）' },
    { idx: '2', skt: 'tālavya', zh: '硬腭音', range: 'च छ ज झ ञ · इ/ई · य श', cue: '舌面中前部抵硬腭' },
    { idx: '3', skt: 'mūrdhanya', zh: '捲舌音（頂音）', range: 'ट ठ ड ढ ण · ऋ · र ष', cue: '舌尖反捲抵上腭穹頂' },
    { idx: '4', skt: 'dantya', zh: '齒音', range: 'त थ द ध न · ऌ · ल स', cue: '舌尖平抵上齒背' },
    { idx: '5', skt: 'oṣṭhya', zh: '唇音（含齒唇音）', range: 'प फ ब भ म · उ/ऊ（व 為齒唇音）', cue: '雙唇閉合（व 屬齒唇音 dantoṣṭhya）' },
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
  { id: 'a', vowelDev: 'अ', iast: 'a', sign: '', positionZh: '內含預設元音', cueZh: '音素音節文字（Abugida）之基本規則：無附標時預設讀短元音 a（1 音拍）' },
  { id: 'aa', vowelDev: 'आ', iast: 'ā', sign: 'ा', positionZh: '右側加直柱（daṇḍa）', cueZh: '取獨立元音 आ 之右直柱，表長元音 ā（2 音拍，dīrgha）' },
  { id: 'i', vowelDev: 'इ', iast: 'i', sign: 'ि', positionZh: '前置左弧（書寫在左）', cueZh: '源於早期婆羅米左上彎鉤的延伸；雖書寫於輔音左側，讀音仍為「先輔音、後短 i」', highlight: true },
  { id: 'ii', vowelDev: 'ई', iast: 'ī', sign: 'ी', positionZh: '後置右弧', cueZh: '置於輔音右側表長元音 ī（對照：短 i 居左 कि，長 ī 居右 की）' },
  { id: 'u', vowelDev: 'उ', iast: 'u', sign: 'ु', positionZh: '下置左彎鉤', cueZh: '承自婆羅米文底部短橫，於天城體演化為向左收束的底鉤，表短 u' },
  { id: 'uu', vowelDev: 'ऊ', iast: 'ū', sign: 'ू', positionZh: '下置右彎鉤', cueZh: '與短 u 方向相反，向右展開表長元音 ū（2 音拍）' },
  {
    id: 'r',
    vowelDev: 'ऋ',
    iast: 'ṛ',
    sign: 'ृ',
    positionZh: '下置半弧',
    cueZh: '表音節化捲舌流音 ṛ，例：कृ (kṛ)、मृ (mṛ)',
    audioNoteZh: '古典語音學中 ṛ 為音節化捲舌流音 [r̩]；印度班智達口誦時，北印偏近輕微 ri、南印師承偏近輕微 ru，皆屬正統傳統讀法。',
  },
  { id: 'e', vowelDev: 'ए', iast: 'e', sign: 'े', positionZh: '頂線上方單斜筆', cueZh: '源於婆羅米左上方短橫；梵語 e 屬 guṇa 階，恆為長元音（2 音拍）' },
  { id: 'ai', vowelDev: 'ऐ', iast: 'ai', sign: 'ै', positionZh: '頂線上方雙斜筆', cueZh: '於 e 附標上增加一斜筆，表 vṛddhi 階雙元音 ai' },
  { id: 'o', vowelDev: 'ओ', iast: 'o', sign: 'ो', positionZh: '右直柱配單斜筆', cueZh: '字形由 ा 與 े 組合而成，表 guṇa 階長元音 o（2 音拍）' },
  { id: 'au', vowelDev: 'औ', iast: 'au', sign: 'ौ', positionZh: '右直柱配雙斜筆', cueZh: '字形由 ा 與 ै 組合而成，表 vṛddhi 階雙元音 au' },
  {
    id: 'am',
    vowelDev: 'अं',
    iast: 'aṃ',
    sign: 'ं',
    positionZh: '頂線上方鼻點（anusvāra）',
    cueZh: '隨韻：標示元音後的純鼻音成分，常依後接輔音部位同化',
    audioNoteZh: '單獨或句尾讀音說明：隨韻在句中依後接輔音部位同化（如遇 k 讀 ṅ、遇 t 讀 n），單獨唸或在句尾時傳統一律收束為唇鼻音 -m（故示範讀作 {stem}am）。',
  },
  {
    id: 'ah',
    vowelDev: 'अः',
    iast: 'aḥ',
    sign: 'ः',
    positionZh: '右側雙點（visarga）',
    cueZh: '止聲：清氣音收尾，多由詞尾 -s 或 -r 經連音弱化而來',
    audioNoteZh: '傳統回聲讀音說明：印度班智達（Śikṣā）誦讀句尾或單獨止聲時，清氣流後方會帶出極輕的前接元音回聲（{stem}aḥ 聽似 {stem}aḥᵃ），此非多加一個音節，而是古典止聲的正統唸法。',
  },
  {
    id: 'halanta',
    vowelDev: '्',
    iast: '（純輔音）',
    sign: '्',
    positionZh: '下置止音符（virāma）',
    cueZh: '消去輔音內含之短元音 a，使其成為純輔音；連續輔音群由此構成合體字',
    audioNoteZh: '為何示範讀作 अ{dev} (a{stem})？清不送氣塞音（如 k、t、p）無元音依附時聲帶不振動、實際發聲為靜默（硬吹氣反會變成送氣音或帶回 a）；依《音韻學》（Śikṣā）「元音自立、輔音依附元音」原則，教學上以前導短 a 示範讀作 अ{dev} (a{stem})，藉以聽出無尾元音的乾淨閉塞收尾（對比 {baseDev} {stem}a）。',
    highlight: true,
  },
];

export const CONJUNCT_RULES: ConjunctRuleItem[] = [
  {
    id: 'drop-bar',
    ruleNum: '規律一',
    ratioBadge: '涵蓋約七成合體字',
    titleZh: '有右直柱（daṇḍa）的輔音：省去右直柱並橫向連接',
    summaryZh: '多數天城體輔音（如 त、प、म、स、न、ग、च、व）右側帶有直柱（daṇḍa）。相鄰輔音之間無元音時，前一字省去右直柱，以其半形緊接於後一字左側。',
    examples: [
      { parts: 'त् + य', result: 'त्य', iast: 'tya', wordDev: 'सत्य', wordIast: 'satya', wordZh: '真實、諦', tipZh: 'त 省去右直柱，橫向連接 य' },
      { parts: 'स् + त', result: 'स्त', iast: 'sta', wordDev: 'नमस्ते', wordIast: 'namaste', wordZh: '致敬', tipZh: 'स 省去右直柱，保留左半部連接 त' },
      { parts: 'न् + त', result: 'न्त', iast: 'nta', wordDev: 'अन्त', wordIast: 'anta', wordZh: '邊際、終點', tipZh: 'न 省去右直柱，橫向連接 त' },
      { parts: 'म् + य', result: 'म्य', iast: 'mya', wordDev: 'सम्यक्', wordIast: 'samyak', wordZh: '正（如正見）', tipZh: 'म 省去右直柱，橫向連接 य' },
      { parts: 'प् + त', result: 'प्त', iast: 'pta', wordDev: 'प्राप्त', wordIast: 'prāpta', wordZh: '獲得', tipZh: 'प 省去右直柱，緊接 त 左側；塞音連綴建議聽下方詞中發音（prāp-ta）以辨識閉塞停頓' },
      { parts: 'त् + त्व', result: 'त्त्व', iast: 'ttva', wordDev: 'सत्त्व', wordIast: 'sattva', wordZh: '有情、眾生', tipZh: '兩個 त 連續省去右直柱，再連接 व；長塞音停頓建議聽下方例詞（sat-tva）' },
    ],
  },
  {
    id: 'r-transform',
    ruleNum: '規律二',
    ratioBadge: '涵蓋約一成五合體字',
    titleZh: 'repha（र）的兩類變體：前置頂鉤與後置底斜筆',
    summaryZh: 'र 在合體字中採專門附標形態：若 r 位於輔音群之前（r + C），化作音節右上方頂線之彎鉤（repha）；若 r 位於輔音之後（C + r），則化作輔音直柱下方之左斜筆（rakāra）。',
    examples: [
      { parts: 'र् + म', result: 'र्म', iast: 'rma', wordDev: 'धर्म', wordIast: 'dharma', wordZh: '法、達摩', tipZh: 'repha 彎鉤書於音節最右上方，讀音順序為先 r 後 m' },
      { parts: 'र् + व', result: 'र्व', iast: 'rva', wordDev: 'सर्व', wordIast: 'sarva', wordZh: '一切', tipZh: '先讀頂部 repha（r），再讀主體 व（va）' },
      { parts: 'प् + र', result: 'प्र', iast: 'pra', wordDev: 'प्रज्ञा', wordIast: 'prajñā', wordZh: '般若、智慧', tipZh: 'rakāra 斜筆附於 प 直柱下方，讀作 pra' },
      { parts: 'क् + र', result: 'क्र', iast: 'kra', wordDev: 'चक्र', wordIast: 'cakra', wordZh: '輪（法輪）', tipZh: 'rakāra 斜筆附於 क 中軸直柱左側，讀作 kra' },
    ],
  },
  {
    id: 'vertical-stack',
    ruleNum: '規律三',
    ratioBadge: '無右直柱輔音適用',
    titleZh: '無右直柱（daṇḍa）的輔音：沿用垂直上下疊合',
    summaryZh: '捲舌塞音（ट、ठ、ड、ढ）以及 द、ह 等字保留早期婆羅米文無右直柱的結構，無法去柱橫接，故多沿用婆羅米及悉曇時期的「垂直上下疊寫」（上先讀、下後讀）；現代排版亦常見以止音符 ् 連接。',
    examples: [
      { parts: 'द् + ध', result: 'द्ध', iast: 'ddha', wordDev: 'बुद्ध', wordIast: 'buddha', wordZh: '佛陀、覺者', tipZh: '上 द 下 ध 垂直疊合，為佛典常見合字；雙塞音閉塞停頓請聽下方例詞（bud-dha）' },
      { parts: 'द् + य', result: 'द्य', iast: 'dya', wordDev: 'विद्या', wordIast: 'vidyā', wordZh: '明、知識', tipZh: 'द 與 य 垂直連筆合體為 द्य' },
      { parts: 'द् + व', result: 'द्व', iast: 'dva', wordDev: 'द्वार', wordIast: 'dvāra', wordZh: '門', tipZh: 'द 下方嵌入圓弧 व，讀作 dva' },
      { parts: 'क् + त', result: 'क्त', iast: 'kta', wordDev: 'भक्ति', wordIast: 'bhakti', wordZh: '虔信', tipZh: 'क 為中軸直柱，右側改接 त 之垂弧；單獨唸時字首清塞音 k 僅閉塞幾乎無聲，置入詞中（bhak-ti）即能清楚聽見閉塞停頓' },
    ],
  },
  {
    id: 'five-irregulars',
    ruleNum: '規律四',
    ratioBadge: '需單獨識記 5 字',
    titleZh: '五個特殊融合合字（長期連寫而定型之獨立字形）',
    summaryZh: '以下五組輔音群使用頻率極高，經笈多體至天城體的長期書寫連筆，已高度融合而難以直接辨出原字輪廓，建議作為固定字形單獨識記：',
    examples: [
      { parts: 'क् + ष', result: 'क्ष', iast: 'kṣa', wordDev: 'मोक्ष', wordIast: 'mokṣa', wordZh: '解脫', tipZh: '由古婆羅米上下疊寫（𑀓 + 𑀱）演變融合而成' },
      { parts: 'ज् + ञ', result: 'ज्ञ', iast: 'jña', wordDev: 'ज्ञान', wordIast: 'jñāna', wordZh: '智、認識', tipZh: '詞根 √jñā（知）常用合字，可辨認其左上橫伸筆畫' },
      { parts: 'त् + र', result: 'त्र', iast: 'tra', wordDev: 'मन्त्र', wordIast: 'mantra', wordZh: '真言、咒', tipZh: 'त 與 rakāra 融合為三叉形，常見於中性工具詞綴 -tra' },
      { parts: 'श् + र', result: 'श्र', iast: 'śra', wordDev: 'श्री', wordIast: 'śrī', wordZh: '吉祥、聖', tipZh: 'श 左半簡化並與下方 rakāra 融合為 श्र' },
      { parts: 'ह् + म', result: 'ह्म', iast: 'hma', wordDev: 'ब्रह्म', wordIast: 'brahma', wordZh: '梵', tipZh: '無右直柱之 ह 於腹下嵌入縮小的 म（ह् + य = ह्य 同此例）' },
    ],
  },
];

export const WORD_DECODE_DECK: WordDecodeItem[] = [
  {
    id: 'w-yoga',
    dev: 'योग',
    iast: 'yoga',
    meaningZh: '瑜伽、相應',
    ruleTag: '元音附標（ो = ा + े）',
    syllables: [
      { dev: 'यो', breakdown: 'य् + ओ（右直柱配單斜筆）', iast: 'yo' },
      { dev: 'ग', breakdown: 'ग（← 𑀕，內含預設短元音 a）', iast: 'ga' },
    ],
  },
  {
    id: 'w-dharma',
    dev: 'धर्म',
    iast: 'dharma',
    meaningZh: '法、達摩',
    ruleTag: '規律二（前置頂鉤 repha）',
    syllables: [
      { dev: 'ध', breakdown: 'ध（起筆繞左圈、頂線斷開之齒濁送氣音）', iast: 'dha' },
      { dev: 'र्म', breakdown: 'र्（repha 先讀）+ म（頂線連續）', iast: 'rma' },
    ],
  },
  {
    id: 'w-karma',
    dev: 'कर्म',
    iast: 'karma',
    meaningZh: '業、行為',
    ruleTag: '規律二（前置頂鉤 repha）',
    syllables: [
      { dev: 'क', breakdown: 'क（← 𑀓，軟腭清不送氣塞音）', iast: 'ka' },
      { dev: 'र्म', breakdown: 'र्（repha）+ म', iast: 'rma' },
    ],
  },
  {
    id: 'w-buddha',
    dev: 'बुद्ध',
    iast: 'buddha',
    meaningZh: '佛陀、覺者',
    ruleTag: '規律三（上下疊合 द्ध）',
    syllables: [
      { dev: 'बु', breakdown: 'ब्（← 𑀩 方框加斜劃）+ उ（下左鉤短 u）', iast: 'bu' },
      { dev: 'द्ध', breakdown: 'द् + ध（無右直柱，垂直疊合）', iast: 'ddha' },
    ],
  },
  {
    id: 'w-sutra',
    dev: 'सूत्र',
    iast: 'sūtra',
    meaningZh: '經、契經',
    ruleTag: '規律四（融合合字 त्र）',
    syllables: [
      { dev: 'सू', breakdown: 'स् + ऊ（下右鉤長音 2 拍）', iast: 'sū' },
      { dev: 'त्र', breakdown: 'त् + र（融合合字 त्र）', iast: 'tra' },
    ],
  },
  {
    id: 'w-mantra',
    dev: 'मन्त्र',
    iast: 'mantra',
    meaningZh: '真言、咒',
    ruleTag: '規律一 + 規律四',
    syllables: [
      { dev: 'म', breakdown: 'म（頂線連續之雙唇鼻音）', iast: 'ma' },
      { dev: 'न्त्र', breakdown: 'न्（省去右直柱）+ त्र（त् + र）', iast: 'ntra' },
    ],
  },
  {
    id: 'w-moksa',
    dev: 'मोक्ष',
    iast: 'mokṣa',
    meaningZh: '解脫',
    ruleTag: '規律四（融合合字 क्ष）',
    syllables: [
      { dev: 'मो', breakdown: 'म् + ओ（右直柱配單斜筆）', iast: 'mo' },
      { dev: 'क्ष', breakdown: 'क् + ष（融合合字 क्ष）', iast: 'kṣa' },
    ],
  },
  {
    id: 'w-prajna',
    dev: 'प्रज्ञा',
    iast: 'prajñā',
    meaningZh: '般若、智慧',
    ruleTag: '規律二（rakāra）+ 規律四（ज्ञ）',
    syllables: [
      { dev: 'प्र', breakdown: 'प् + र（底斜筆 rakāra）', iast: 'pra' },
      { dev: 'ज्ञा', breakdown: 'ज्ञ（ज् + ञ）+ आ（右直柱長音 ā）', iast: 'jñā' },
    ],
  },
  {
    id: 'w-cakra',
    dev: 'चक्र',
    iast: 'cakra',
    meaningZh: '輪（法輪）',
    ruleTag: '規律二（底斜筆 rakāra）',
    syllables: [
      { dev: 'च', breakdown: 'च（硬腭清不送氣音 ca）', iast: 'ca' },
      { dev: 'क्र', breakdown: 'क् + र（中軸左斜筆 rakāra）', iast: 'kra' },
    ],
  },
  {
    id: 'w-sattva',
    dev: 'सत्त्व',
    iast: 'sattva',
    meaningZh: '有情、眾生、本質',
    ruleTag: '規律一（連續省去右直柱）',
    syllables: [
      { dev: 'स', breakdown: 'स（齒擦音 sa）', iast: 'sa' },
      { dev: 'त्त्व', breakdown: 'त् + त् + व（連續省去右直柱）', iast: 'ttva' },
    ],
  },
  {
    id: 'w-ahimsa',
    dev: 'अहिंसा',
    iast: 'ahiṃsā',
    meaningZh: '不害、非暴力',
    ruleTag: '前置左弧 i + 隨韻鼻點',
    syllables: [
      { dev: 'अ', breakdown: 'अ（← 𑀅，詞首獨立元音）', iast: 'a' },
      { dev: 'हिं', breakdown: 'ह् + इ（前置左弧）+ ं（隨韻 anusvāra）', iast: 'hiṃ' },
      { dev: 'सा', breakdown: 'स् + आ（右直柱長音 ā）', iast: 'sā' },
    ],
  },
  {
    id: 'w-nirvana',
    dev: 'निर्वाण',
    iast: 'nirvāṇa',
    meaningZh: '涅槃、寂滅',
    ruleTag: '前置左弧 i + 頂鉤 repha',
    syllables: [
      { dev: 'नि', breakdown: 'न् + इ（前置左弧，讀作 ni）', iast: 'ni' },
      { dev: 'र्वा', breakdown: 'र्（repha 先讀）+ व् + आ', iast: 'rvā' },
      { dev: 'ण', breakdown: 'ण（受前接 r 影響而捲舌同化之鼻音 ṇa）', iast: 'ṇa' },
    ],
  },
];

export const BOOTCAMP_STAGES: BootcampStageSpec[] = [
  {
    id: 'stage-vowels',
    num: 1,
    shortTitle: '元音系統',
    titleZh: '第 1 單元 · 元音系統（Svara，共 13 音）',
    subtitleZh: '印度傳統語音學（Śikṣā）依音拍（mātrā）將元音分為短元音（1 拍）、長元音（2 拍）與複合長元音（guṇa／vṛddhi 階）。自婆羅米文起，長元音即多在對應短元音上加筆派生而成。',
    estimatedMin: 5,
    kind: 'letters',
    keyTipTitleZh: '字形記憶原則：以短元音為母形，長元音與複元音多由加筆派生',
    keyTipBodyZh: '觀察其字形結構：आ 為 अ 右側加直柱；ई 為 इ 頂端加弧；ऊ 為 उ 右腹加鉤；ओ 與 औ 則於 आ 上方分別加一條或兩條斜筆。掌握母形與加筆規則，即可系統辨識全部 13 個元音。',
    letterGroups: [
      {
        titleZh: '基本短長元音三對（hrasva 1 拍 ↔ dīrgha 2 拍）',
        noteZh: '分別對應喉（a）、硬腭（i）、雙唇（u）三處基礎發音部位',
        letters: [
          { dev: 'अ', brahmi: '𑀅', sanskritName: 'a-kāra', iast: 'a', ipa: 'ɐ', groupTag: '喉 · 短 1 拍', soundCueZh: '央低短元音（1 音拍）', paleoNoteZh: '婆羅米 𑀅（學界推測遠承阿拉姆 ʾālep 輪廓）左側雙叉圓化並接右直柱 daṇḍa', hasRightDanda: true },
          { dev: 'आ', brahmi: '𑀆', sanskritName: 'ā-kāra', iast: 'ā', ipa: 'ɑː', groupTag: '喉 · 長 2 拍', soundCueZh: '開低長元音（精確 2 音拍）', paleoNoteZh: '婆羅米 𑀅 右上加短橫成 𑀆；天城體演變為右側多加一根直柱 daṇḍa', hasRightDanda: true },
          { dev: 'इ', brahmi: '𑀇', sanskritName: 'i-kāra', iast: 'i', ipa: 'i', groupTag: '硬腭 · 短 1 拍', soundCueZh: '前高短元音（舌面近硬腭）', paleoNoteZh: '原為婆羅米三點 𑀇，平頭筆連寫三點後演化為 S 形折線', hasRightDanda: false },
          { dev: 'ई', brahmi: '𑀈', sanskritName: 'ī-kāra', iast: 'ī', ipa: 'iː', groupTag: '硬腭 · 長 2 拍', soundCueZh: '前高長元音（2 音拍）', paleoNoteZh: '在 इ 頂線上方加彎鉤以示長音（對應婆羅米 𑀈）', hasRightDanda: false },
          { dev: 'उ', brahmi: '𑀉', sanskritName: 'u-kāra', iast: 'u', ipa: 'u', groupTag: '唇 · 短 1 拍', soundCueZh: '後高圓唇短元音', paleoNoteZh: '原為婆羅米直角 𑀉（L 形），經笈多、悉曇體圓弧化並加頂線而成 उ', hasRightDanda: false },
          { dev: 'ऊ', brahmi: '𑀊', sanskritName: 'ū-kāra', iast: 'ū', ipa: 'uː', groupTag: '唇 · 長 2 拍', soundCueZh: '後高圓唇長元音（2 音拍）', paleoNoteZh: '婆羅米於 𑀉 中部加一橫成 𑀊；天城體表現為右側伸出小弧鉤', hasRightDanda: false },
        ],
      },
      {
        titleZh: '複合長元音四音（Sandhyakṣara，恆為 2 拍）',
        noteZh: '語音學上由 a + i → e、a + u → o 融合而成（對應 Guṇa 與 Vṛddhi 階）',
        letters: [
          { dev: 'ए', brahmi: '𑀏', sanskritName: 'e-kāra', iast: 'e', ipa: 'eː', groupTag: '喉腭 · 長 2 拍', soundCueZh: '單元音長 e（a + i 融合）', paleoNoteZh: '婆羅米倒三角形 𑀏 右側斷開並拉長成 ए', hasRightDanda: false },
          { dev: 'ऐ', brahmi: '𑀐', sanskritName: 'ai-kāra', iast: 'ai', ipa: 'ɐi', groupTag: '喉腭 · Vṛddhi', soundCueZh: '雙元音 ai（ā + i 強化階）', paleoNoteZh: '在 ए 頂線上方加一斜筆（對應婆羅米 𑀏 → 𑀐 加筆）', hasRightDanda: false },
          { dev: 'ओ', brahmi: '𑀑', sanskritName: 'o-kāra', iast: 'o', ipa: 'oː', groupTag: '喉唇 · 長 2 拍', soundCueZh: '單元音長 o（a + u 融合）', paleoNoteZh: '天城體採分析式字形：आ 加頂上單斜筆（較古婆羅米 𑀑 更易拆解）', hasRightDanda: true },
          { dev: 'औ', brahmi: '𑀒', sanskritName: 'au-kāra', iast: 'au', ipa: 'ɐu', groupTag: '喉唇 · Vṛddhi', soundCueZh: '雙元音 au（ā + u 強化階）', paleoNoteZh: '在 ओ 基礎上於頂部再加一斜筆，作雙斜筆', hasRightDanda: true },
        ],
      },
      {
        titleZh: '音節化流音三音（聲化捲舌 r 與邊音 l）',
        noteZh: '古典梵語中流音 r 與 l 可獨立充當音節核心（例：ṛṣi、kṛṣṇa）',
        letters: [
          { dev: 'ऋ', brahmi: '𑀋', sanskritName: 'ṛ-kāra', iast: 'ṛ', ipa: 'r̩', groupTag: '捲舌 · 短 1 拍', soundCueZh: '音節化捲舌流音（近輕短 ri／ru）', paleoNoteZh: '早期婆羅米銘文罕見，於笈多與悉曇時期定型，右半保留捲弧', hasRightDanda: false },
          { dev: 'ॠ', brahmi: '𑀌', sanskritName: 'ṝ-kāra', iast: 'ṝ', ipa: 'r̩ː', groupTag: '捲舌 · 長 2 拍', soundCueZh: '長音節化捲舌音（常見於 -ṛ 詞幹複數屬格）', paleoNoteZh: '在 ऋ 右下方多加一道捲弧，體現長音加筆規律', hasRightDanda: false },
          { dev: 'ऌ', brahmi: '𑀍', sanskritName: 'ḷ-kāra', iast: 'ḷ', ipa: 'l̩', groupTag: '齒邊 · 短 1 拍', soundCueZh: '音節化邊音（僅見於詞根 √kḷp 等極少數詞例）', paleoNoteZh: '字形由輔音 ल (la) 派生，以示其為邊音之音節化對應體', hasRightDanda: false },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽辨對照：長短元音音拍（1 拍 vs. 2 拍）',
        tipZh: '梵語元音長短具辨義作用（例：बल bala「力量」vs. बाल bāla「孩童」），請交替點聽體會兩倍時長之差異。',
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
        promptZh: '依婆羅米文至天城體的長音加筆規律，आ 是在 अ 的何處加筆而成？',
        stimulusDev: 'आ',
        options: [
          { value: 'right-danda', label: '右側多加一根直柱（daṇḍa），表長元音 2 拍' },
          { value: 'top-stroke', label: '頂線上方加一條斜筆' },
          { value: 'left-hook', label: '左側加上前置弧鉤' },
          { value: 'unrelated', label: '與 अ 無字形派生關係' },
        ],
        answer: 'right-danda',
        explanationZh: 'आ（ā-kāra）直接於 अ 右側加一根直柱 daṇḍa，此直柱亦即長音附標 ा 之來源。',
      },
      {
        id: 'q1-2',
        mode: 'audio',
        promptZh: '請聆聽發音並辨識音長（mātrā），選出對應的元音：',
        audioDev: 'ई',
        options: [
          { value: 'इ', label: 'इ (i · 1 拍)' },
          { value: 'ई', label: 'ई (ī · 2 拍)' },
          { value: 'उ', label: 'उ (u · 1 拍)' },
          { value: 'ए', label: 'ए (e · 2 拍)' },
        ],
        answer: 'ई',
        explanationZh: '所播為 2 音拍長元音 ī-kāra（ई），字形於 इ 頂線上方加長音弧鉤。',
      },
      {
        id: 'q1-3',
        mode: 'visual',
        promptZh: '對應 Vṛddhi 強化階（ā + u），在 आ 上加雙斜筆的字母是哪一個？',
        stimulusDev: 'औ',
        options: [
          { value: 'o', label: 'o-kāra' },
          { value: 'au', label: 'au-kāra' },
          { value: 'e', label: 'e-kāra' },
          { value: 'ai', label: 'ai-kāra' },
        ],
        answer: 'au',
        explanationZh: 'ओ（o）為 आ 加單斜筆（Guṇa 階）；औ（au）為 आ 加雙斜筆（Vṛddhi 階）。',
      },
      {
        id: 'q1-4',
        mode: 'audio',
        promptZh: '聽音辨字：請選出梵語特有的音節化捲舌流音（如 ṛṣi「仙人」）：',
        audioDev: 'ऋ',
        options: [
          { value: 'ऋ', label: 'ऋ (ṛ-kāra)' },
          { value: 'ऊ', label: 'ऊ (ū-kāra)' },
          { value: 'ऐ', label: 'ऐ (ai-kāra)' },
          { value: 'अ', label: 'अ (a-kāra)' },
        ],
        answer: 'ऋ',
        explanationZh: 'ऋ（ṛ-kāra）為音節化捲舌流音，在梵語構詞與元音三階交替（ṛ → ar → ār）中極為重要。',
      },
    ],
  },
  {
    id: 'stage-velar-palatal',
    num: 2,
    shortTitle: '軟腭與硬腭音',
    titleZh: '第 2 單元 · 軟腭音與硬腭音（塞音分類體系）',
    subtitleZh: '印度傳統語音學將 25 個塞音（sparśa）按發音部位（sthāna）與發音方法（prayatna）編為五組五列：縱向由軟腭至雙唇依序前移，橫向區分清濁、送氣與鼻音。',
    estimatedMin: 6,
    kind: 'letters',
    showAnatomyMap: true,
    keyTipTitleZh: '塞音五列分類原則：清濁、送氣與鼻音',
    keyTipBodyZh: '五組塞音均依固定五列排列：① 清不送氣（aghoṣa alpaprāṇa）→ ② 清送氣（aghoṣa mahāprāṇa）→ ③ 濁不送氣（ghoṣavat alpaprāṇa）→ ④ 濁送氣（ghoṣavat mahāprāṇa）→ ⑤ 同部位鼻音（anunāsika）。漢語標準語缺乏第 ④ 列「濁送氣」，練習時需使聲帶振動並伴隨明顯氣流。',
    letterGroups: [
      {
        titleZh: '第一組 · 軟腭音／喉音（kaṇṭhya，k 組 5 音）',
        noteZh: '舌根抵住軟腭，為 25 個塞音中發音部位最靠後的一組',
        letters: [
          { dev: 'क', brahmi: '𑀓', sanskritName: 'ka-kāra', iast: 'ka', ipa: 'kɐ', groupTag: '1 清不送氣', soundCueZh: '軟腭清塞音（不送氣）', paleoNoteZh: '婆羅米 𑀓 為簡潔十字形，平頭筆左右繞筆連回中軸直柱而成 क', hasRightDanda: false },
          { dev: 'ख', brahmi: '𑀔', sanskritName: 'kha-kāra', iast: 'kha', ipa: 'kʰɐ', groupTag: '2 清送氣', soundCueZh: '軟腭清送氣塞音', paleoNoteZh: '婆羅米 𑀔（帶底環之鉤）右接直柱；底部連為一體，切勿誤讀作 र + व', hasRightDanda: true },
          { dev: 'ग', brahmi: '𑀕', sanskritName: 'ga-kāra', iast: 'ga', ipa: 'ɡɐ', groupTag: '3 濁不送氣', soundCueZh: '軟腭濁塞音（聲帶振動）', paleoNoteZh: '婆羅米倒 V 形 𑀕（學界多認遠承阿拉姆 gīmel 輪廓），加頂線後成雙足 ग', hasRightDanda: true },
          { dev: 'घ', brahmi: '𑀖', sanskritName: 'gha-kāra', iast: 'gha', ipa: 'ɡʱɐ', groupTag: '4 濁送氣', soundCueZh: '軟腭濁送氣塞音（濁音伴隨氣流）', paleoNoteZh: '婆羅米底部三叉 𑀖 轉立靠向右柱；頂線完全連續（可別於斷頂線之 ध）', hasRightDanda: true },
          { dev: 'ङ', brahmi: '𑀗', sanskritName: 'ṅa-kāra', iast: 'ṅa', ipa: 'ŋɐ', groupTag: '5 軟腭鼻音', soundCueZh: '軟腭鼻音 ng（例：saṅgha）', paleoNoteZh: '原為婆羅米開口向右之方折 𑀗，天城體圓化後於右側加點以別於 ड (ḍa)', hasRightDanda: false },
        ],
      },
      {
        titleZh: '第二組 · 硬腭音（tālavya，c 組 5 音）',
        noteZh: '舌面中前部抵住硬腭；IAST 轉寫的 c 恆表硬腭清不送氣音，非英語 s 或 k',
        letters: [
          { dev: 'च', brahmi: '𑀘', sanskritName: 'ca-kāra', iast: 'ca', ipa: 'tɕɐ', groupTag: '1 清不送氣', soundCueZh: '硬腭清塞音（今讀多作塞擦音，近「基」聲母）', paleoNoteZh: '婆羅米 𑀘 為豎線左掛半圓，演變為左伸弧鉤連右直柱', hasRightDanda: true },
          { dev: 'छ', brahmi: '𑀙', sanskritName: 'cha-kāra', iast: 'cha', ipa: 'tɕʰɐ', groupTag: '2 清送氣', soundCueZh: '硬腭清送氣音（近「欺」聲母）', paleoNoteZh: '婆羅米 𑀙 為雙圓對稱（由 𑀘 鏡像加倍以示送氣），天城體底部留一小圓環', hasRightDanda: false },
          { dev: 'ज', brahmi: '𑀚', sanskritName: 'ja-kāra', iast: 'ja', ipa: 'dʑɐ', groupTag: '3 濁不送氣', soundCueZh: '硬腭濁音（近英語 jam 聲母）', paleoNoteZh: '婆羅米三橫折 𑀚（E 形），簡化為左弧連右直柱', hasRightDanda: true },
          { dev: 'झ', brahmi: '𑀛', sanskritName: 'jha-kāra', iast: 'jha', ipa: 'dʑʱɐ', groupTag: '4 濁送氣', soundCueZh: '硬腭濁送氣音', paleoNoteZh: '天城體左半形近 इ 之折筆，橫連右側直柱 daṇḍa', hasRightDanda: true },
          { dev: 'ञ', brahmi: '𑀜', sanskritName: 'ña-kāra', iast: 'ña', ipa: 'ɲɐ', groupTag: '5 硬腭鼻音', soundCueZh: '硬腭鼻音（如西班牙語 ñ）', paleoNoteZh: '婆羅米 𑀜 演變為向左開口的半弧連右直柱，常見於合字 ज्ञ (jña)', hasRightDanda: true },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽辨對照：軟腭塞音四組對立（清／送氣／濁／濁送氣）',
        tipZh: '依序點聽四音，重點區分漢語標準語未具備之第 3 列（濁）與第 4 列（濁送氣）。',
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
        promptZh: '婆羅米文 𑀕（倒 V 形，學界多認為遠承阿拉姆 gīmel）演化為哪一個軟腭濁塞音？',
        stimulusDev: 'ग',
        options: [
          { value: 'ka', label: 'ka-kāra（清不送氣）' },
          { value: 'ga', label: 'ga-kāra（濁不送氣）' },
          { value: 'gha', label: 'gha-kāra（濁送氣）' },
          { value: 'ca', label: 'ca-kāra（硬腭音）' },
        ],
        answer: 'ga',
        explanationZh: 'ग（ga-kāra）由婆羅米倒 V 銳角 𑀕 加平頂線、雙足垂立演化而來。',
      },
      {
        id: 'q2-2',
        mode: 'audio',
        promptZh: '聽音辨識「濁送氣音（ghoṣavat mahāprāṇa）」：請選出所播放的字母：',
        audioDev: 'घ',
        options: [
          { value: 'क', label: 'क (ka)' },
          { value: 'ख', label: 'ख (kha)' },
          { value: 'ग', label: 'ग (ga)' },
          { value: 'घ', label: 'घ (gha)' },
        ],
        answer: 'घ',
        explanationZh: 'घ（gha-kāra）兼具聲帶振動與送氣氣流；字形頂線完全連續（以別於 ध）。',
      },
      {
        id: 'q2-3',
        mode: 'visual',
        promptZh: '在婆羅米文中，由 𑀘 (ca) 對稱加倍為雙圓以標記送氣（mahāprāṇa）的是哪一字？',
        options: [
          { value: 'छ', label: 'छ (cha-kāra)' },
          { value: 'च', label: 'च (ca-kāra)' },
          { value: 'ज', label: 'ज (ja-kāra)' },
          { value: 'क', label: 'क (ka-kāra)' },
        ],
        answer: 'छ',
        explanationZh: '婆羅米 𑀘（單半圓 ca）→ 𑀙（雙圓對稱 cha），體現古印度造字時以幾何規則派生送氣音的做法。',
      },
      {
        id: 'q2-4',
        mode: 'audio',
        promptZh: '請聆聽發音，選出對應的硬腭濁塞音（tālavya ghoṣavat）：',
        audioDev: 'ज',
        options: [
          { value: 'च', label: 'च (ca)' },
          { value: 'छ', label: 'छ (cha)' },
          { value: 'ज', label: 'ज (ja)' },
          { value: 'झ', label: 'झ (jha)' },
        ],
        answer: 'ज',
        explanationZh: 'ज（ja-kāra）為硬腭濁不送氣音，常見於 √jan（生）、√jñā（知）等基本詞根。',
      },
    ],
  },
  {
    id: 'stage-retroflex-dental',
    num: 3,
    shortTitle: '捲舌與齒音',
    titleZh: '第 3 單元 · 捲舌音與齒音',
    subtitleZh: '西北閃米特文字並無捲舌音（mūrdhanya），印度學者遂在創制婆羅米文時，透過鏡像對稱與加筆閉合等幾何手段，系統派生出捲舌與送氣系列。',
    estimatedMin: 6,
    kind: 'letters',
    keyTipTitleZh: '字形結構對照：捲舌塞音多無右直柱，齒音多有右直柱',
    keyTipBodyZh: '捲舌組前四字（ट、ठ、ड、ढ）保留圓弧形體而無右直柱 daṇḍa；齒音組除 द 外皆有右直柱。這項結構差異亦直接決定第 6 單元的合體字方式：無右直柱者多採上下疊合，有右直柱者則省柱橫接。',
    letterGroups: [
      {
        titleZh: '第三組 · 捲舌音／頂音（mūrdhanya，IAST 下加點 ṭ 組 5 音）',
        noteZh: '舌尖反捲抵住硬腭穹頂（mūrdhan）；前四字皆無右直柱',
        letters: [
          { dev: 'ट', brahmi: '𑀝', sanskritName: 'ṭa-kāra', iast: 'ṭa', ipa: 'ʈɐ', groupTag: '1 捲舌清', soundCueZh: '舌尖反捲清塞音', paleoNoteZh: '婆羅米 𑀝 為向右開口之半圓，加頂線懸掛而成 ट（無右直柱）', hasRightDanda: false },
          { dev: 'ठ', brahmi: '𑀞', sanskritName: 'ṭha-kāra', iast: 'ṭha', ipa: 'ʈʰɐ', groupTag: '2 捲舌清送氣', soundCueZh: '捲舌清送氣塞音', paleoNoteZh: '婆羅米半圓 𑀝 (ṭa) 封閉成整圓 𑀞 (ṭha) 以標記送氣', hasRightDanda: false },
          { dev: 'ड', brahmi: '𑀟', sanskritName: 'ḍa-kāra', iast: 'ḍa', ipa: 'ɖɐ', groupTag: '3 捲舌濁', soundCueZh: '舌尖反捲濁塞音', paleoNoteZh: '婆羅米 𑀟 與齒濁音 𑀤 (da) 呈左右鏡像；天城體作 S 形（無右點以別於 ङ）', hasRightDanda: false },
          { dev: 'ढ', brahmi: '𑀠', sanskritName: 'ḍha-kāra', iast: 'ḍha', ipa: 'ɖʱɐ', groupTag: '4 捲舌濁送氣', soundCueZh: '捲舌濁送氣塞音', paleoNoteZh: '承自婆羅米 𑀠 底部加環以示送氣，於 ट 弧末端向內多捲一小圈', hasRightDanda: false },
          { dev: 'ण', brahmi: '𑀡', sanskritName: 'ṇa-kāra', iast: 'ṇa', ipa: 'ɳɐ', groupTag: '5 捲舌鼻音', soundCueZh: '舌尖反捲鼻音（例：nirvāṇa）', paleoNoteZh: '婆羅米 𑀡 為上下兩橫中連一豎（I 形），演變為左 U 弧配右直柱', hasRightDanda: true },
        ],
      },
      {
        titleZh: '第四組 · 齒音（dantya，舌尖抵上齒背 t 組 5 音）',
        noteZh: '梵語格位與動詞詞尾高頻出現之一組（त、द、न 極為常見）',
        letters: [
          { dev: 'त', brahmi: '𑀢', sanskritName: 'ta-kāra', iast: 'ta', ipa: 't̪ɐ', groupTag: '1 齒音清', soundCueZh: '舌尖抵上齒背清塞音', paleoNoteZh: '婆羅米人字叉 𑀢（遠承阿拉姆 tāw 十字），右支挺立為直柱、左支垂弧成 त', hasRightDanda: true },
          { dev: 'थ', brahmi: '𑀣', sanskritName: 'tha-kāra', iast: 'tha', ipa: 't̪ʰɐ', groupTag: '2 齒音清送氣', soundCueZh: '齒音清送氣塞音', paleoNoteZh: '婆羅米 𑀣 為圓內加點；天城體起筆繞左上小圈，故頂線於圓圈處斷開', hasRightDanda: true },
          { dev: 'द', brahmi: '𑀤', sanskritName: 'da-kāra', iast: 'da', ipa: 'd̪ɐ', groupTag: '3 齒音濁', soundCueZh: '舌尖抵上齒背濁塞音（例：deva）', paleoNoteZh: '婆羅米 𑀤（與 𑀟 鏡像），底端垂出斜尾；本組唯一無右直柱，合字多採上下疊合（द्ध／द्य）', hasRightDanda: false },
          { dev: 'ध', brahmi: '𑀥', sanskritName: 'dha-kāra', iast: 'dha', ipa: 'd̪ʱɐ', groupTag: '4 齒音濁送氣', soundCueZh: '齒音濁送氣塞音（例：dharma）', paleoNoteZh: '婆羅米半圓 D 形 𑀥；天城體起筆繞左上小圈致使頂線斷開，乃區別於 घ 的筆法特徵', hasRightDanda: true },
          { dev: 'न', brahmi: '𑀦', sanskritName: 'na-kāra', iast: 'na', ipa: 'n̪ɐ', groupTag: '5 齒鼻音', soundCueZh: '平舌齒鼻音 n（例：namas）', paleoNoteZh: '婆羅米倒 T 形 𑀦，左翼簡化為懸空小環連右直柱（與 ण 形成區別）', hasRightDanda: true },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽辨對照：捲舌音（mūrdhanya）與齒音（dantya）',
        tipZh: '捲舌音舌尖反捲、共鳴較低沉；齒音舌尖輕抵上齒背、音色較清晰。',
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
        promptZh: '在婆羅米文中，由半圓 𑀝 (ṭa) 封閉為整圓 𑀞 以標記送氣的捲舌音是哪一字？',
        options: [
          { value: 'ठ', label: 'ठ (ṭha-kāra)' },
          { value: 'ट', label: 'ट (ṭa-kāra)' },
          { value: 'ड', label: 'ड (ḍa-kāra)' },
          { value: 'त', label: 'त (ta-kāra)' },
        ],
        answer: 'ठ',
        explanationZh: '𑀝（半圓 ṭa）→ 𑀞（封閉整圓 ṭha）是婆羅米文以幾何閉合標記送氣音的典型例子。',
      },
      {
        id: 'q3-2',
        mode: 'visual',
        promptZh: '從平頭蘆葦筆的書寫筆順來看，ध (dha) 的頂線（śirorekhā）為何在左上角斷開？',
        stimulusDev: 'ध',
        options: [
          { value: 'loop', label: '起筆先繞左上小圓圈，頂線自然於圓圈處斷開（藉以別於連續頂線之 घ）' },
          { value: 'typo', label: '僅屬字體排版缺損' },
          { value: 'vowel', label: '標示該輔音不含內含元音 a' },
          { value: 'retroflex', label: '所有捲舌音均會斷開頂線' },
        ],
        answer: 'loop',
        explanationZh: '凡起筆先繞左上小圈的字母——ध (dha)、भ (bha)、थ (tha)——頂線皆於圓圈處斷開，而 घ (gha)、म (ma)、य (ya) 頂線完全連續。',
      },
      {
        id: 'q3-3',
        mode: 'audio',
        promptZh: '聽音辨別捲舌音與齒音：請選出所播放的字母：',
        audioDev: 'ट',
        options: [
          { value: 'ट', label: 'ट (ṭa 捲舌)' },
          { value: 'त', label: 'त (ta 齒音)' },
          { value: 'ठ', label: 'ठ (ṭha 捲舌送氣)' },
          { value: 'द', label: 'द (da 齒音濁)' },
        ],
        answer: 'ट',
        explanationZh: 'ट（ṭa-kāra）舌尖反捲抵上腭穹頂，字形無右直柱。',
      },
      {
        id: 'q3-4',
        mode: 'visual',
        promptZh: '齒音組中唯一無右直柱（daṇḍa）、合字時多採上下疊合（如 बुद्ध buddha）的是哪一字？',
        options: [
          { value: 'द', label: 'द (da-kāra)' },
          { value: 'त', label: 'त (ta-kāra)' },
          { value: 'न', label: 'न (na-kāra)' },
          { value: 'ध', label: 'ध (dha-kāra)' },
        ],
        answer: 'द',
        explanationZh: 'द 保留婆羅米 𑀤 無右直柱的構造，與 ध、य、व 合體時多垂直疊合為 द्ध、द्य、द्व。',
      },
    ],
  },
  {
    id: 'stage-labial-rest',
    num: 4,
    shortTitle: '唇音與其餘輔音',
    titleZh: '第 4 單元 · 唇音、半元音、擦音與易混字形辨析',
    subtitleZh: '完成發音部位最靠前的雙唇音（oṣṭhya），再依發音部位串聯半元音（antaḥstha）與擦音（ūṣman），構成完整的 46 字母體系，並集中辨析常見易混字形。',
    estimatedMin: 7,
    kind: 'letters',
    keyTipTitleZh: '半元音與擦音的發音部位對應',
    keyTipBodyZh: '半元音（य、र、ल、व）與三擦音（श、ष、स）同樣按發音部位順序排列：硬腭音對應 य (y) 與 श (ś)、捲舌音對應 र (r) 與 ष (ṣ)、齒音對應 ल (l) 與 स (s)、齒唇音對應 व (v)。此對應關係直接支配後續元音連音（i → y、u → v、ṛ → r）與捲舌同化律。',
    letterGroups: [
      {
        titleZh: '第五組 · 唇音（oṣṭhya，雙唇閉合 p 組 5 音）',
        noteZh: '發音部位到達口腔最前端的雙唇',
        letters: [
          { dev: 'प', brahmi: '𑀧', sanskritName: 'pa-kāra', iast: 'pa', ipa: 'pɐ', groupTag: '1 唇音清', soundCueZh: '雙唇清不送氣塞音', paleoNoteZh: '婆羅米左短右長 U 形 𑀧，右臂挺立為直柱 daṇḍa 而成 प', hasRightDanda: true },
          { dev: 'फ', brahmi: '𑀨', sanskritName: 'pha-kāra', iast: 'pha', ipa: 'pʰɐ', groupTag: '2 唇音清送氣', soundCueZh: '雙唇清送氣塞音（非唇齒音 f）', paleoNoteZh: '婆羅米 𑀨 於 𑀧 右臂向內加鉤標記送氣；天城體演變為右側伸出弧環', hasRightDanda: false },
          { dev: 'ब', brahmi: '𑀩', sanskritName: 'ba-kāra', iast: 'ba', ipa: 'bɐ', groupTag: '3 唇音濁', soundCueZh: '雙唇濁塞音 b', paleoNoteZh: '婆羅米 𑀩 字形本身即為正方框（非缺字），遠承阿拉姆 bēt（房屋）；天城體加腹中斜線以別於 व', hasRightDanda: true },
          { dev: 'भ', brahmi: '𑀪', sanskritName: 'bha-kāra', iast: 'bha', ipa: 'bʱɐ', groupTag: '4 唇音濁送氣', soundCueZh: '雙唇濁送氣塞音', paleoNoteZh: '起筆先繞左上小圈致使頂線斷開，藉此區別於頂線連續之 म', hasRightDanda: true },
          { dev: 'म', brahmi: '𑀫', sanskritName: 'ma-kāra', iast: 'ma', ipa: 'mɐ', groupTag: '5 唇鼻音', soundCueZh: '雙唇鼻音 m', paleoNoteZh: '婆羅米 𑀫 為底圓上開叉，演化為頂線完全連續的方正字形', hasRightDanda: true },
        ],
      },
      {
        titleZh: '半元音四音（antaḥstha「居間音」：硬腭 → 捲舌 → 齒 → 齒唇）',
        noteZh: '語音學上分別對應四個短元音：इ ↔ य、ऋ ↔ र、ऌ ↔ ल、उ ↔ व',
        letters: [
          { dev: 'य', brahmi: '𑀬', sanskritName: 'ya-kāra', iast: 'ya', ipa: 'jɐ', groupTag: '硬腭半元音（↔ इ）', soundCueZh: '硬腭近音 y', paleoNoteZh: '婆羅米倒錨形 𑀬 右側拉直為 daṇḍa；頂線連續（別於斷頂線之 थ）', hasRightDanda: true },
          { dev: 'र', brahmi: '𑀭', sanskritName: 'repha（唯一例外）', iast: 'ra', ipa: 'rɐ', groupTag: '捲舌閃音（↔ ऋ）', soundCueZh: '舌尖輕彈閃音／顫音 r', paleoNoteZh: '婆羅米為垂直波浪線 𑀭；全字母表唯一不稱 -kāra 而稱 repha', hasRightDanda: false },
          { dev: 'ल', brahmi: '𑀮', sanskritName: 'la-kāra', iast: 'la', ipa: 'lɐ', groupTag: '齒邊音（↔ ऌ）', soundCueZh: '齒背邊音 l', paleoNoteZh: '婆羅米左鉤右豎 𑀮 圓弧化並加右直柱而成 ल', hasRightDanda: true },
          { dev: 'व', brahmi: '𑀯', sanskritName: 'va-kāra', iast: 'va', ipa: 'ʋɐ', groupTag: '齒唇近音（↔ उ）', soundCueZh: '齒唇近音（dantoṣṭhya，介於 v 與 w 之間）', paleoNoteZh: '婆羅米底圓上豎 𑀯 右靠直柱；腹中空心無斜劃（別於 ब）', hasRightDanda: true },
        ],
      },
      {
        titleZh: '擦音與濁氣音四音（ūṣman「氣音」：硬腭 → 捲舌 → 齒 → 喉）',
        noteZh: '三個噝擦音嚴格對應三處發音部位：硬腭 ś、捲舌 ṣ、齒音 s',
        letters: [
          { dev: 'श', brahmi: '𑀰', sanskritName: 'śa-kāra', iast: 'śa', ipa: 'ɕɐ', groupTag: '硬腭擦音', soundCueZh: '硬腭清擦音（近「西」聲母）', paleoNoteZh: '婆羅米人字拱門內加豎筆 𑀰；起筆繞左圈，頂線於左圈上方斷開', hasRightDanda: true },
          { dev: 'ष', brahmi: '𑀱', sanskritName: 'ṣa-kāra', iast: 'ṣa', ipa: 'ʂɐ', groupTag: '捲舌擦音', soundCueZh: '捲舌清擦音（舌尖反捲，近「師」聲母）', paleoNoteZh: '婆羅米 𑀱 由 प 輪廓加中橫演變，天城體作 प 腹中加斜劃', hasRightDanda: true },
          { dev: 'स', brahmi: '𑀲', sanskritName: 'sa-kāra', iast: 'sa', ipa: 'sɐ', groupTag: '齒擦音', soundCueZh: '齒背清擦音（平舌，近「思」聲母）', paleoNoteZh: '婆羅米 𑀲 雙鉤結構演變為左弧橫連右直柱（去柱合字如 स्त 極常見）', hasRightDanda: true },
          { dev: 'ह', brahmi: '𑀳', sanskritName: 'ha-kāra', iast: 'ha', ipa: 'ɦɐ', groupTag: '喉濁氣音', soundCueZh: '帶聲帶振動的濁氣音 h', paleoNoteZh: '婆羅米 𑀳（與 ल 鏡像相對）；無右直柱，合字如 ह्म／ह्य 採內嵌疊合', hasRightDanda: false },
        ],
      },
    ],
    confusablePairs: [
      {
        titleZh: '辨析（一）：頂線連續與起筆左圈斷開',
        diffZh: '起筆先繞左上小圓圈的字母（ध、भ、थ），平頭筆頂線必在圓圈處斷開；對應的 घ、म 頂線則完全連續。',
        items: [
          { dev: 'घ', iast: 'gha', cueZh: '頂線連續' },
          { dev: 'ध', iast: 'dha', cueZh: '左圈・頂線斷開' },
          { dev: 'म', iast: 'ma', cueZh: '頂線連續' },
          { dev: 'भ', iast: 'bha', cueZh: '左圈・頂線斷開' },
        ],
      },
      {
        titleZh: '辨析（二）：腹中加斜劃以示區別',
        diffZh: '天城體定型期為區分相近輪廓，於 ब (← 𑀩) 與 ष 腹中加斜線，以別於空腹之 व 與 प。',
        items: [
          { dev: 'व', iast: 'va', cueZh: '腹中空心' },
          { dev: 'ब', iast: 'ba', cueZh: '腹中斜劃' },
          { dev: 'प', iast: 'pa', cueZh: '腹中空心' },
          { dev: 'ष', iast: 'ṣa', cueZh: '腹中斜劃' },
        ],
      },
      {
        titleZh: '辨析（三）：य／थ 斷頂線與 ख／रव 底筆連接',
        diffZh: 'थ 起筆繞圈故頂線斷開，य 頂線連續；ख 底部相連為單一字母，रव 底部斷開為兩個音節。',
        items: [
          { dev: 'य', iast: 'ya', cueZh: '頂線連續' },
          { dev: 'थ', iast: 'tha', cueZh: '左圈・頂線斷開' },
          { dev: 'ख', iast: 'kha', cueZh: '底筆相連（1 字）' },
          { dev: 'रव', iast: 'rava', cueZh: '底筆分開（2 字）' },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q4-1',
        mode: 'visual',
        promptZh: '依平頭筆頂線規律，下列哪一個是頂線完全連續的「म (ma-kāra)」？',
        options: [
          { value: 'भ', label: 'भ' },
          { value: 'म', label: 'म' },
          { value: 'ध', label: 'ध' },
          { value: 'थ', label: 'थ' },
        ],
        answer: 'म',
        explanationZh: 'म 頂線完全連續；भ、ध、थ 皆因起筆先繞左上小圓圈而使頂線斷開。',
      },
      {
        id: 'q4-2',
        mode: 'visual',
        promptZh: '古文字學上可溯及婆羅米正方框 𑀩（阿拉姆 bēt「房屋」）、天城體加腹中斜劃以別於 व 的是哪一字？',
        stimulusDev: 'ब',
        options: [
          { value: 'va', label: 'va-kāra' },
          { value: 'ba', label: 'ba-kāra' },
          { value: 'pa', label: 'pa-kāra' },
          { value: 'ṣa', label: 'ṣa-kāra' },
        ],
        answer: 'ba',
        explanationZh: 'ब（ba-kāra）← 𑀩，腹中斜劃用於區別空心圓腹之 व（va-kāra）。',
      },
      {
        id: 'q4-3',
        mode: 'visual',
        promptZh: '梵語字母命名幾乎均為「音值 + -kāra」，唯一例外稱為 repha（「顫音」）的是哪一字？',
        options: [
          { value: 'र', label: 'र (ra)' },
          { value: 'य', label: 'य (ya)' },
          { value: 'ल', label: 'ल (la)' },
          { value: 'ह', label: 'ह (ha)' },
        ],
        answer: 'र',
        explanationZh: '唯有 र 稱為 repha，合體字中前置 r 的頂線小彎鉤亦沿用此名。',
      },
      {
        id: 'q4-4',
        mode: 'audio',
        promptZh: '請聆聽發音，選出屬於喉部發音的濁氣音：',
        audioDev: 'ह',
        options: [
          { value: 'य', label: 'य (ya)' },
          { value: 'र', label: 'र (ra / repha)' },
          { value: 'ल', label: 'ल (la)' },
          { value: 'ह', label: 'ह (ha)' },
        ],
        answer: 'ह',
        explanationZh: 'ह（ha-kāra）為帶聲帶振動的濁氣音，字形無右直柱。至此已完成全部 46 個基本字母。',
      },
    ],
  },
  {
    id: 'stage-matras',
    num: 5,
    shortTitle: '元音附標',
    titleZh: '第 5 單元 · 元音附標（Mātrā）與音素音節體系',
    subtitleZh: '西北閃米特文字屬輔音音素文字（Abjad），不常標記元音；印度學者在此基礎上建立了「輔音預設內含短 a、以附標切換其餘元音」的音素音節文字（Abugida）系統。',
    estimatedMin: 5,
    kind: 'matras',
    keyTipTitleZh: '音素音節文字（Abugida）的附標運作原則',
    keyTipBodyZh: '獨立元音字形（अ、आ、इ 等）僅用於詞首或相鄰元音；輔音後接元音時一律使用附標（mātrā）。須特別留意短音附標 ि (i) 書寫於輔音左側（如 कि = ki，先讀輔音再讀元音），而長音 ी (ī) 則書寫於右側（की = kī）。',
    quizzes: [
      {
        id: 'q5-1',
        mode: 'visual',
        promptZh: '前置左弧附標 ि 結合輔音 म，依音素音節規則應讀作何音？',
        stimulusDev: 'मि',
        options: [
          { value: 'mi', label: 'mi（先讀輔音 m，再讀短元音 i）' },
          { value: 'im', label: 'im（先讀 i 再讀 m）' },
          { value: 'mī', label: 'mī（長音 2 拍）' },
          { value: 'me', label: 'me' },
        ],
        answer: 'mi',
        explanationZh: '短音 ि 雖書寫於輔音左側，發音順序仍恆為「先輔音、後元音」，故讀作 mi。',
      },
      {
        id: 'q5-2',
        mode: 'visual',
        promptZh: '輔音 प 加上右直柱 ा 與頂線上方單斜筆 े，構成哪一個長元音音節？',
        stimulusDev: 'पो',
        options: [
          { value: 'pe', label: 'pe' },
          { value: 'pai', label: 'pai' },
          { value: 'po', label: 'po' },
          { value: 'pau', label: 'pau' },
        ],
        answer: 'po',
        explanationZh: '字形由右直柱 ा 與單斜筆 े 組合為附標 ो（對應獨立元音 ओ），讀作 po；雙斜筆則為 पौ (pau)。',
      },
      {
        id: 'q5-3',
        mode: 'visual',
        promptZh: '下置止音符 Virāma（क्）在天城體書寫系統中的作用是什麼？',
        stimulusDev: 'क्',
        options: [
          { value: 'k', label: '消去輔音內含之預設短元音 a，使其成為純輔音 k' },
          { value: 'ku', label: '加上短元音 u' },
          { value: 'kṛ', label: '加上音節化捲舌音 ṛ' },
          { value: 'kaḥ', label: '加上止聲 visarga' },
        ],
        answer: 'k',
        explanationZh: '止音符（virāma）用以取消預設短元音 a；若位於詞中相鄰兩輔音之間，兩輔音通常進一步結合為合體字。',
      },
      {
        id: 'q5-4',
        mode: 'visual',
        promptZh: '下列哪一個音節讀作長音 sū（如 sūtra「契經」之首音節）？',
        options: [
          { value: 'सु', label: 'सु（下左鉤，短 1 拍）' },
          { value: 'सू', label: 'सू（下右鉤，長 2 拍）' },
          { value: 'सो', label: 'सो' },
          { value: 'सृ', label: 'सृ（下半弧 ṛ）' },
        ],
        answer: 'सू',
        explanationZh: '短 u 附標向左收捲（सु），長 ū 附標向右展開（सू），兩者以方向相對區分音長。',
      },
    ],
  },
  {
    id: 'stage-conjuncts',
    num: 6,
    shortTitle: '合體字規律',
    titleZh: '第 6 單元 · 合體字（Saṃyuktākṣara）的構字規律',
    subtitleZh: '天城體合體字並非數百個互不相干的符號，而是依循明確的字形結構規則構成：觀察前一輔音是否具有右直柱（daṇḍa），即可推知其多數合字形態。',
    estimatedMin: 7,
    kind: 'conjuncts',
    keyTipTitleZh: '以右直柱（daṇḍa）有無為綱，掌握合體字構字規律',
    keyTipBodyZh: '有右直柱者（約佔七成）省去右直柱並橫向連接；涉及 r 者（約佔一成五）分作前置頂鉤 repha 與後置底斜筆 rakāra；無右直柱者（ट、ठ、ड、ढ、द、ह）多沿用婆羅米上下疊合；其餘僅須單獨識記五個高度融合的合字（क्ष、ज्ञ、त्र、श्र、ह्म）。',
    quizzes: [
      {
        id: 'q6-1',
        mode: 'visual',
        promptZh: '依「規律一（有右直柱則省柱橫接）」分析下列合體字：',
        stimulusDev: 'स्त',
        options: [
          { value: 'sta', label: 'sta（स् 省去右柱 + त）' },
          { value: 'tsa', label: 'tsa（त् + स）' },
          { value: 'nta', label: 'nta（न् + त）' },
          { value: 'tya', label: 'tya（त् + य）' },
        ],
        answer: 'sta',
        explanationZh: 'स 具右直柱，省去右直柱後橫接 त 左側，構成 sta（如 namaste）。',
      },
      {
        id: 'q6-2',
        mode: 'visual',
        promptZh: '依「規律二（repha 前置頂鉤）」判斷 र्म 的讀音順序：',
        stimulusDev: 'र्म',
        options: [
          { value: 'rma', label: 'rma（先讀頂部 repha，再讀 म）' },
          { value: 'mra', label: 'mra（先讀 म，再讀 r）' },
          { value: 'mar', label: 'mar' },
          { value: 'ram', label: 'ram' },
        ],
        answer: 'rma',
        explanationZh: '頂線右上方之 repha 彎鉤代表位於該輔音群最前的 r，故讀作 rma（如 dharma धर्म）。',
      },
      {
        id: 'q6-3',
        mode: 'visual',
        promptZh: '依「規律二（rakāra 後置底斜筆）」辨識 प्र：',
        stimulusDev: 'प्र',
        options: [
          { value: 'pra', label: 'pra（प् + र）' },
          { value: 'rpa', label: 'rpa（र् + प）' },
          { value: 'pa', label: 'pa' },
          { value: 'pṛ', label: 'pṛ' },
        ],
        answer: 'pra',
        explanationZh: '附於直柱下方之左斜筆 rakāra 代表後接之 r，故讀作 pra（如 prajñā प्रज्ञा）。',
      },
      {
        id: 'q6-4',
        mode: 'visual',
        promptZh: '特殊融合合字「क्ष」（見於 मोक्ष「解脫」、अक्षर「音節」）由哪兩個輔音構成？',
        stimulusDev: 'क्ष',
        options: [
          { value: 'kṣa', label: 'kṣa（क् + ष）' },
          { value: 'jña', label: 'jña（ज् + ञ）' },
          { value: 'tra', label: 'tra（त् + र）' },
          { value: 'śra', label: 'śra（श् + र）' },
        ],
        answer: 'kṣa',
        explanationZh: 'क्ष 由 क् + ष（kṣa）自古婆羅米上下疊寫經長期連寫融合而成。',
      },
      {
        id: 'q6-5',
        mode: 'visual',
        promptZh: '特殊融合合字「ज्ञ」（見於 प्रज्ञा「般若」、ज्ञान「智」）由哪兩個輔音構成？',
        stimulusDev: 'ज्ञ',
        options: [
          { value: 'jña', label: 'jña（ज् + ञ）' },
          { value: 'dya', label: 'dya（द् + य）' },
          { value: 'tra', label: 'tra（त् + र）' },
          { value: 'kṣa', label: 'kṣa（क् + ष）' },
        ],
        answer: 'jña',
        explanationZh: 'ज्ञ 由 ज् + ञ（jña）融合而成，為梵語哲學與佛典文獻之高頻字形。',
      },
    ],
  },
  {
    id: 'stage-words',
    num: 7,
    shortTitle: '詞彙拆解',
    titleZh: '第 7 單元 · 經典詞彙拼讀與音節拆解（12 詞）',
    subtitleZh: '綜合運用前六單元所學的字母筆法、元音附標與四項合體字規律，實際拼讀並拆解 12 個常見梵語文獻詞彙。建議先嘗試自行拼讀，再展開核對音節分析。',
    estimatedMin: 6,
    kind: 'words',
    keyTipTitleZh: '由單字辨識過渡至文獻拼讀',
    keyTipBodyZh: '當能將 निर्वाण 自行拆解為 नि（前置短 i）+ र्वा（repha + व + 長音 ā）+ ण（捲舌鼻音）並正確讀出 nirvāṇa 時，即已具備閱讀天城體梵語文獻的基礎能力。',
    quizzes: [
      {
        id: 'q7-1',
        mode: 'visual',
        promptZh: '詞彙拼讀：結合頂線斷開之 ध 與前置頂鉤 repha，此詞讀作：',
        stimulusDev: 'धर्म',
        options: [
          { value: 'dharma', label: 'dharma（法）' },
          { value: 'karma', label: 'karma（業）' },
          { value: 'gharma', label: 'gharma（熱）' },
          { value: 'marga', label: 'mārga（道）' },
        ],
        answer: 'dharma',
        explanationZh: 'ध（起筆繞左圈、頂線斷開 = dha）+ र्म（repha 先讀 + 連續頂線 म = rma）= dharma。',
      },
      {
        id: 'q7-2',
        mode: 'visual',
        promptZh: '詞彙拼讀：結合後置底斜筆 rakāra 與融合合字 ज्ञ，此詞讀作：',
        stimulusDev: 'प्रज्ञा',
        options: [
          { value: 'prajñā', label: 'prajñā（般若、智慧）' },
          { value: 'prāṇa', label: 'prāṇa（氣息）' },
          { value: 'mokṣa', label: 'mokṣa（解脫）' },
          { value: 'mantra', label: 'mantra（真言）' },
        ],
        answer: 'prajñā',
        explanationZh: 'प्र（प + 底斜筆 rakāra = pra）+ ज्ञा（ज्ञ jña + 右直柱長音 ā）= prajñā。',
      },
      {
        id: 'q7-3',
        mode: 'visual',
        promptZh: '詞彙拼讀：此詞兼含前置左弧 i、頂鉤 repha 與捲舌鼻音 ण，應讀作：',
        stimulusDev: 'निर्वाण',
        options: [
          { value: 'nirvāṇa', label: 'nirvāṇa（涅槃）' },
          { value: 'nārāyaṇa', label: 'nārāyaṇa' },
          { value: 'nirodha', label: 'nirodha（滅）' },
          { value: 'karuṇā', label: 'karuṇā（悲）' },
        ],
        answer: 'nirvāṇa',
        explanationZh: 'नि（前置短 i = ni）+ र्वा（repha + 空腹 व + 長音直柱 = rvā）+ ण（捲舌鼻音 ṇa）= nirvāṇa。',
      },
      {
        id: 'q7-4',
        mode: 'visual',
        promptZh: '詞彙拼讀：首字為腹中斜劃 ब，次音節為無右直柱上下疊合 द्ध，此詞讀作：',
        stimulusDev: 'बुद्ध',
        options: [
          { value: 'buddha', label: 'buddha（佛陀）' },
          { value: 'vidyā', label: 'vidyā（明）' },
          { value: 'sattva', label: 'sattva（有情）' },
          { value: 'sūtra', label: 'sūtra（經）' },
        ],
        answer: 'buddha',
        explanationZh: 'बु（← 𑀩 方框加斜劃 ब + 下左鉤短 u = bu）+ द्ध（上 द 下 ध 疊合 = ddha）= buddha。',
      },
    ],
  },
];
