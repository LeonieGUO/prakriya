export interface BootcampLetterItem {
  dev: string;
  iast: string;
  ipa: string;
  groupTag: string;
  soundCueZh: string;
  mnemonicZh: string;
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
  sign: string; // combining character applied after consonant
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
  letterGroups?: Array<{ titleZh: string; noteZh: string; letters: BootcampLetterItem[] }>;
  minimalPairs?: MinimalPairItem[];
  confusablePairs?: ConfusablePairItem[];
  quizzes: BootcampQuizItem[];
}

export const MATRA_BASE_CONSONANTS = [
  { dev: 'क', stem: 'k', label: 'क (ka)' },
  { dev: 'ग', stem: 'g', label: 'ग (ga)' },
  { dev: 'त', stem: 't', label: 'त (ta)' },
  { dev: 'द', stem: 'd', label: 'द (da)' },
  { dev: 'प', stem: 'p', label: 'प (pa)' },
  { dev: 'म', stem: 'm', label: 'म (ma)' },
  { dev: 'स', stem: 's', label: 'स (sa)' },
];

export const MATRA_SPECS: MatraSpec[] = [
  { id: 'a', vowelDev: 'अ', iast: 'a', sign: '', positionZh: '內含無記號', cueZh: '沒加任何符號就自帶短音 a' },
  { id: 'aa', vowelDev: 'आ', iast: 'ā', sign: 'ा', positionZh: '右加一豎', cueZh: '右邊多一根直柱，拉長 2 拍' },
  { id: 'i', vowelDev: 'इ', iast: 'i', sign: 'ि', positionZh: '左拐杖（陷阱！）', cueZh: '站左邊包住輔音，唸時仍先唸輔音再唸 i', highlight: true },
  { id: 'ii', vowelDev: 'ई', iast: 'ī', sign: 'ी', positionZh: '右拐杖', cueZh: '站右邊的長音 ī，2 拍' },
  { id: 'u', vowelDev: 'उ', iast: 'u', sign: 'ु', positionZh: '腳下向左勾', cueZh: '輔音底部往左捲的小逗號' },
  { id: 'uu', vowelDev: 'ऊ', iast: 'ū', sign: 'ू', positionZh: '腳下向右勾', cueZh: '輔音底部往右捲，拉長 2 拍' },
  { id: 'r', vowelDev: 'ऋ', iast: 'ṛ', sign: 'ृ', positionZh: '腳下小 c', cueZh: '底部像英文字母 c 的小彎鉤' },
  { id: 'e', vowelDev: 'ए', iast: 'e', sign: 'े', positionZh: '頭上一天線', cueZh: '頂線上方斜插 1 根天線（永遠長音）' },
  { id: 'ai', vowelDev: 'ऐ', iast: 'ai', sign: 'ै', positionZh: '頭上兩天線', cueZh: '頂線上方斜插 2 根天線' },
  { id: 'o', vowelDev: 'ओ', iast: 'o', sign: 'ो', positionZh: '一柱＋一天線', cueZh: '右邊 1 根柱子＋上方 1 根天線' },
  { id: 'au', vowelDev: 'औ', iast: 'au', sign: 'ौ', positionZh: '一柱＋兩天線', cueZh: '右邊 1 根柱子＋上方 2 根天線' },
  { id: 'am', vowelDev: 'अं', iast: 'aṃ', sign: 'ं', positionZh: '頭上鼻音點', cueZh: '隨韻 Anusvāra：加鼻音收尾' },
  { id: 'ah', vowelDev: 'अः', iast: 'aḥ', sign: 'ः', positionZh: '右側兩點', cueZh: '止聲 Visarga：輕輕吐氣 h' },
  { id: 'halanta', vowelDev: '्', iast: '（消音）', sign: '्', positionZh: '腳下斜撇', cueZh: '止音符 Virāma：消掉內含的 a，變成純輔音！', highlight: true },
];

export const CONJUNCT_RULES: ConjunctRuleItem[] = [
  {
    id: 'drop-bar',
    ruleNum: '法則 1',
    ratioBadge: '解決 ~70% 合字',
    titleZh: '砍掉右邊直柱（去立柱法）',
    summaryZh: '大多數輔音右邊都有一根直柱（如 त प म स न ग च व）。要和下一個輔音黏在一起時，直接「把前面字母的右直柱砍掉」，剩下的半身緊貼後面字母即可！',
    examples: [
      { parts: 'त् + य', result: 'त्य', iast: 'tya', wordDev: 'सत्य', wordIast: 'satya', wordZh: '真實、諦', tipZh: 'त 砍掉右豎線變 त्，緊貼 य' },
      { parts: 'स् + त', result: 'स्त', iast: 'sta', wordDev: 'नमस्ते', wordIast: 'namaste', wordZh: '致敬', tipZh: 'स 砍掉右豎線，立刻認出左邊的「र 勾」' },
      { parts: 'न् + त', result: 'न्त', iast: 'nta', wordDev: 'अन्त', wordIast: 'anta', wordZh: '邊際、終點', tipZh: 'न 砍掉右豎線，只留小旗頭貼在 त 左側' },
      { parts: 'म् + य', result: 'म्य', iast: 'mya', wordDev: 'सम्यक्', wordIast: 'samyak', wordZh: '正（如正見）', tipZh: 'म 砍掉右豎線貼住 य' },
      { parts: 'प् + त', result: 'प्त', iast: 'pta', wordDev: 'प्राप्त', wordIast: 'prāpta', wordZh: '獲得', tipZh: 'प 的小杯子砍掉右邊緊貼 त' },
      { parts: 'त् + त्व', result: 'त्त्व', iast: 'ttva', wordDev: 'सत्त्व', wordIast: 'sattva', wordZh: '有情、眾生', tipZh: '兩個 त 疊砍再貼 व（佛典超高頻詞！）' },
    ],
  },
  {
    id: 'r-transform',
    ruleNum: '法則 2',
    ratioBadge: '解決 ~15% 合字',
    titleZh: '「र (r)」的雙重變身：頭上彎鉤 vs 腳下斜槓',
    summaryZh: 'र (r) 是最常合體的字母，它不砍柱子，而是根據位置「上天或入地」：r 在前面就飛到右上方變小彎鉤（Repha），r 在後面就躲到下方變斜槓（Rakāra）！',
    examples: [
      { parts: 'र् + म', result: 'र्म', iast: 'rma', wordDev: 'धर्म', wordIast: 'dharma', wordZh: '法、達摩', tipZh: '小彎鉤在頭頂最右邊，但「先唸 r 再唸 m」' },
      { parts: 'र् + व', result: 'र्व', iast: 'rva', wordDev: 'सर्व', wordIast: 'sarva', wordZh: '一切', tipZh: '先唸頭頂的 r，再唸底下的 व (va)' },
      { parts: 'प् + र', result: 'प्र', iast: 'pra', wordDev: 'प्रज्ञा', wordIast: 'prajñā', wordZh: '般若、智慧', tipZh: 'प 直柱下多一條向左斜槓，先唸 p 再唸 r' },
      { parts: 'क् + र', result: 'क्र', iast: 'kra', wordDev: 'चक्र', wordIast: 'cakra', wordZh: '輪（如法輪）', tipZh: 'क 中間柱子向左斜出一條腿 → kra' },
    ],
  },
  {
    id: 'vertical-stack',
    ruleNum: '法則 3',
    ratioBadge: '無右柱字母專用',
    titleZh: '沒有右直柱？上下疊羅漢（特別注意 द 的變形）',
    summaryZh: '像 ट ठ ड ढ द ह 沒有右邊直柱，沒辦法砍柱子，所以會「上面騎下面」上下疊起來（先唸上面，再唸下面），或者直接在底下保留止音符 ्。',
    examples: [
      { parts: 'द् + ध', result: 'द्ध', iast: 'ddha', wordDev: 'बुद्ध', wordIast: 'buddha', wordZh: '佛陀、覺者', tipZh: '上 द 下 ध：佛典最常見合字！' },
      { parts: 'द् + य', result: 'द्य', iast: 'dya', wordDev: 'विद्या', wordIast: 'vidyā', wordZh: '明、知識', tipZh: 'द 和 य 融合成圓圓的雙勾形' },
      { parts: 'द् + व', result: 'द्व', iast: 'dva', wordDev: 'द्वार', wordIast: 'dvāra', wordZh: '門', tipZh: 'द 肚子裡抱著一個小圓圈 व' },
      { parts: 'क् + त', result: 'क्त', iast: 'kta', wordDev: 'भक्ति', wordIast: 'bhakti', wordZh: '虔信', tipZh: 'क 左半保留、右半變成 त 的垂腿' },
    ],
  },
  {
    id: 'five-irregulars',
    ruleNum: '法則 4',
    ratioBadge: '只要死背這 5 個！',
    titleZh: '五大「完全變臉」特殊合字（記住這 5 個就打通全場）',
    summaryZh: '整個天城體裡真正長得和原字母不太像、值得直接當獨立字背下來的，其實只有這 5 個高頻合字！',
    examples: [
      { parts: 'क् + ष', result: 'क्ष', iast: 'kṣa', wordDev: 'मोक्ष', wordIast: 'mokṣa', wordZh: '解脫', tipZh: '最常見！記成「左邊有螺旋尾巴的字 = kṣa」' },
      { parts: 'ज् + ञ', result: 'ज्ञ', iast: 'jña', wordDev: 'ज्ञान', wordIast: 'jñāna', wordZh: '智、認識', tipZh: '像 द 頂著一根向左伸出的橫柄 = jña' },
      { parts: 'त् + र', result: 'त्र', iast: 'tra', wordDev: 'मन्त्र', wordIast: 'mantra', wordZh: '真言、咒', tipZh: '長得像往左開的三叉戟 / 人字腿 = tra' },
      { parts: 'श् + र', result: 'श्र', iast: 'śra', wordDev: 'श्री', wordIast: 'śrī', wordZh: '吉祥、聖', tipZh: '右上圓圈向下斜撇（法則 2 的特例）= śra' },
      { parts: 'ह् + म', result: 'ह्म', iast: 'hma', wordDev: 'ब्रह्म', wordIast: 'brahma', wordZh: '梵', tipZh: 'ह 肚子下掛著小 म（ह् + य = ह्य 同理）' },
    ],
  },
];

export const WORD_DECODE_DECK: WordDecodeItem[] = [
  {
    id: 'w-yoga',
    dev: 'योग',
    iast: 'yoga',
    meaningZh: '瑜伽、相應',
    ruleTag: '附標練習（o）',
    syllables: [
      { dev: 'यो', breakdown: 'य् + ओ (一柱一天線)', iast: 'yo' },
      { dev: 'ग', breakdown: 'ग (內含短 a)', iast: 'ga' },
    ],
  },
  {
    id: 'w-dharma',
    dev: 'धर्म',
    iast: 'dharma',
    meaningZh: '法、達摩',
    ruleTag: '法則 2（頭上 r 鉤）',
    syllables: [
      { dev: 'ध', breakdown: 'ध (帶小圓圈的濁送氣 dh)', iast: 'dha' },
      { dev: 'र्म', breakdown: 'र् (頭上彎鉤先唸) + म', iast: 'rma' },
    ],
  },
  {
    id: 'w-karma',
    dev: 'कर्म',
    iast: 'karma',
    meaningZh: '業、行為',
    ruleTag: '法則 2（頭上 r 鉤）',
    syllables: [
      { dev: 'क', breakdown: 'क (鑰匙形 ka)', iast: 'ka' },
      { dev: 'र्म', breakdown: 'र् (頭頂彎鉤) + म', iast: 'rma' },
    ],
  },
  {
    id: 'w-buddha',
    dev: 'बुद्ध',
    iast: 'buddha',
    meaningZh: '佛陀、覺者',
    ruleTag: '法則 3（上下疊 द्ध）',
    syllables: [
      { dev: 'बु', breakdown: 'ब् (肚子有刀) + उ (腳下左勾)', iast: 'bu' },
      { dev: 'द्ध', breakdown: 'द् + ध (上下疊合)', iast: 'ddha' },
    ],
  },
  {
    id: 'w-sutra',
    dev: 'सूत्र',
    iast: 'sūtra',
    meaningZh: '經、契經',
    ruleTag: '法則 4（五大怪客 त्र）',
    syllables: [
      { dev: 'सू', breakdown: 'स् + ऊ (腳下右勾長音)', iast: 'sū' },
      { dev: 'त्र', breakdown: 'त् + र (三叉戟合字)', iast: 'tra' },
    ],
  },
  {
    id: 'w-mantra',
    dev: 'मन्त्र',
    iast: 'mantra',
    meaningZh: '真言、曼陀羅咒',
    ruleTag: '法則 1 + 法則 4',
    syllables: [
      { dev: 'म', breakdown: 'म (頂線封閉 ma)', iast: 'ma' },
      { dev: 'न्त्र', breakdown: 'न् (砍柱) + त्र (三叉戟)', iast: 'ntra' },
    ],
  },
  {
    id: 'w-moksa',
    dev: 'मोक्ष',
    iast: 'mokṣa',
    meaningZh: '解脫',
    ruleTag: '法則 4（五大怪客 क्ष）',
    syllables: [
      { dev: 'मो', breakdown: 'म् + ओ (一柱一天線)', iast: 'mo' },
      { dev: 'क्ष', breakdown: 'क् + ष (五大怪客之首)', iast: 'kṣa' },
    ],
  },
  {
    id: 'w-prajna',
    dev: 'प्रज्ञा',
    iast: 'prajñā',
    meaningZh: '般若、智慧',
    ruleTag: '法則 2 + 法則 4',
    syllables: [
      { dev: 'प्र', breakdown: 'प् + र (腳下斜槓)', iast: 'pra' },
      { dev: 'ज्ञा', breakdown: 'ज्ञ (ज्+ञ) + आ (右柱長音)', iast: 'jñā' },
    ],
  },
  {
    id: 'w-cakra',
    dev: 'चक्र',
    iast: 'cakra',
    meaningZh: '輪（法輪、脈輪）',
    ruleTag: '法則 2（腳下斜槓）',
    syllables: [
      { dev: 'च', breakdown: 'च (湯匙形 ca)', iast: 'ca' },
      { dev: 'क्र', breakdown: 'क् + र (腳下斜槓)', iast: 'kra' },
    ],
  },
  {
    id: 'w-sattva',
    dev: 'सत्त्व',
    iast: 'sattva',
    meaningZh: '有情、眾生、本質',
    ruleTag: '法則 1（雙重砍柱）',
    syllables: [
      { dev: 'स', breakdown: 'स (sa)', iast: 'sa' },
      { dev: 'त्त्व', breakdown: 'त् + त् + व (兩個砍柱 t 貼 v)', iast: 'ttva' },
    ],
  },
  {
    id: 'w-ahimsa',
    dev: 'अहिंसा',
    iast: 'ahiṃsā',
    meaningZh: '不害、非暴力',
    ruleTag: '左拐杖 i + 頭上鼻點',
    syllables: [
      { dev: 'अ', breakdown: 'अ (獨立元音 a)', iast: 'a' },
      { dev: 'हिं', breakdown: 'ह् + इ (左拐杖!) + ं (鼻點)', iast: 'hiṃ' },
      { dev: 'सा', breakdown: 'स् + आ (右柱長音)', iast: 'sā' },
    ],
  },
  {
    id: 'w-nirvana',
    dev: 'निर्वाण',
    iast: 'nirvāṇa',
    meaningZh: '涅槃、寂滅',
    ruleTag: '左拐杖 i + 頭上 r 鉤',
    syllables: [
      { dev: 'नि', breakdown: 'न् + इ (左拐杖!)', iast: 'ni' },
      { dev: 'र्वा', breakdown: 'र् (頭上鉤) + व् + आ (長音)', iast: 'rvā' },
      { dev: 'ण', breakdown: 'ण (捲舌鼻音 ṇa)', iast: 'ṇa' },
    ],
  },
];

export const BOOTCAMP_STAGES: BootcampStageSpec[] = [
  {
    id: 'stage-vowels',
    num: 1,
    shortTitle: '元音',
    titleZh: '第 1 關 · 13 個元音（先抓長短兩拍）',
    subtitleZh: '梵語元音成對出現：學會左邊短音，右邊多一條尾巴或柱子就是長音（剛好 2 倍長度）。',
    estimatedMin: 5,
    kind: 'letters',
    keyTipTitleZh: '記憶秘訣：只需記「短音形狀」，長音全都是加長版',
    keyTipBodyZh: '先點每個字聽一次 UBC 真人發音，感受短音（1 拍）與長音（2 拍）的節奏差。複元音 ए / ऐ / ओ / औ 永遠都是長音 2 拍。',
    letterGroups: [
      {
        titleZh: '核心 6 音（3 組短長對）',
        noteZh: '最常用！幾乎每個梵語字都會用到這 6 個音',
        letters: [
          { dev: 'अ', iast: 'a', ipa: 'ɐ', groupTag: '短 · 1 拍', soundCueZh: '輕短「呃／啊」', mnemonicZh: '像數字「3」伸手牽著一根柱子' },
          { dev: 'आ', iast: 'ā', ipa: 'ɑː', groupTag: '長 · 2 拍', soundCueZh: '嘴張大「啊——」', mnemonicZh: 'अ 右邊多加一根柱子 → 拉長 2 拍' },
          { dev: 'इ', iast: 'i', ipa: 'i', groupTag: '短 · 1 拍', soundCueZh: '短促「衣」', mnemonicZh: '像一條彎著腰的小蛇 S' },
          { dev: 'ई', iast: 'ī', ipa: 'iː', groupTag: '長 · 2 拍', soundCueZh: '拉長「衣——」', mnemonicZh: '小蛇 इ 頭上多翹一條小辮子' },
          { dev: 'उ', iast: 'u', ipa: 'u', groupTag: '短 · 1 拍', soundCueZh: '短促「烏」', mnemonicZh: '像沒有柱子的「3」' },
          { dev: 'ऊ', iast: 'ū', ipa: 'uː', groupTag: '長 · 2 拍', soundCueZh: '拉長「烏——」', mnemonicZh: 'उ 的腰間多伸出一條尾巴' },
        ],
      },
      {
        titleZh: '複元音 4 音（永遠長音 2 拍）',
        noteZh: '看頭上的天線：1 根是單滑，2 根是雙滑',
        letters: [
          { dev: 'ए', iast: 'e', ipa: 'eː', groupTag: '長 · 2 拍', soundCueZh: '純粹長音「耶——」', mnemonicZh: '像一隻左腳微彎的單腳鶴' },
          { dev: 'ऐ', iast: 'ai', ipa: 'əi', groupTag: '長 · 2 拍', soundCueZh: '「愛」ai', mnemonicZh: 'ए 頭上多插一根斜天線' },
          { dev: 'ओ', iast: 'o', ipa: 'oː', groupTag: '長 · 2 拍', soundCueZh: '純粹長音「喔——」', mnemonicZh: 'आ 頭頂插 1 根天線 → o' },
          { dev: 'औ', iast: 'au', ipa: 'əu', groupTag: '長 · 2 拍', soundCueZh: '「奧」au', mnemonicZh: 'आ 頭頂插 2 根天線 → au' },
        ],
      },
      {
        titleZh: '聲化流音 3 音（認識即可，最常見是 ऋ）',
        noteZh: '如 ṛṣi（仙人）、kṛṣṇa（黑天）',
        letters: [
          { dev: 'ऋ', iast: 'ṛ', ipa: 'r̩', groupTag: '短 · 1 拍', soundCueZh: '捲舌「ri / ru」', mnemonicZh: '像左邊一個大叉叉，右邊配小鉤' },
          { dev: 'ॠ', iast: 'ṝ', ipa: 'r̩ː', groupTag: '長 · 2 拍', soundCueZh: '長捲舌（極少見）', mnemonicZh: 'ऋ 右下多繞一圈' },
          { dev: 'ऌ', iast: 'ḷ', ipa: 'l̩', groupTag: '短 · 1 拍', soundCueZh: '舌側音（極少見）', mnemonicZh: '只在極少數詞根（如 kḷp）出現' },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽音對比：1 拍短音 vs 2 拍長音',
        tipZh: '交替點擊左右兩顆按鈕，耳朵馬上抓到節奏差異',
        items: [
          { dev: 'अ', iast: 'a', labelZh: '短 1 拍' },
          { dev: 'आ', iast: 'ā', labelZh: '長 2 拍' },
          { dev: 'इ', iast: 'i', labelZh: '短 1 拍' },
          { dev: 'ई', iast: 'ī', labelZh: '長 2 拍' },
          { dev: 'उ', iast: 'u', labelZh: '短 1 拍' },
          { dev: 'ऊ', iast: 'ū', labelZh: '長 2 拍' },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q1-1',
        mode: 'visual',
        promptZh: '下面哪個字母是長音「ā」（比 अ 多一根柱子）？',
        options: [
          { value: 'अ', label: 'अ' },
          { value: 'आ', label: 'आ' },
          { value: 'ओ', label: 'ओ' },
          { value: 'उ', label: 'उ' },
        ],
        answer: 'आ',
        explanationZh: 'आ 是在 अ 右邊多加一根豎柱表示長音 2 拍；ओ 頭上多了天線。',
      },
      {
        id: 'q1-2',
        mode: 'audio',
        promptZh: '點擊播放發音，選出你聽到的元音：',
        audioDev: 'ई',
        options: [
          { value: 'इ', label: 'इ (i)' },
          { value: 'ई', label: 'ई (ī)' },
          { value: 'उ', label: 'उ (u)' },
          { value: 'ए', label: 'ए (e)' },
        ],
        answer: 'ई',
        explanationZh: '拉長 2 拍的「衣——」是長音 ई (ī)，頭上比短音 इ 多一條小辮子。',
      },
      {
        id: 'q1-3',
        mode: 'visual',
        promptZh: 'आ 頭頂插上「兩根天線」變成哪個讀音？',
        stimulusDev: 'औ',
        options: [
          { value: 'o', label: 'o' },
          { value: 'au', label: 'au' },
          { value: 'e', label: 'e' },
          { value: 'ai', label: 'ai' },
        ],
        answer: 'au',
        explanationZh: '口訣：आ + 1 天線 = ओ (o)，आ + 2 天線 = औ (au)！',
      },
      {
        id: 'q1-4',
        mode: 'audio',
        promptZh: '聽發音辨字：這個聲化流音（如 ṛṣi 仙人）是哪一個？',
        audioDev: 'ऋ',
        options: [
          { value: 'ऋ', label: 'ऋ (ṛ)' },
          { value: 'ऊ', label: 'ऊ (ū)' },
          { value: 'ऐ', label: 'ऐ (ai)' },
          { value: 'अ', label: 'अ (a)' },
        ],
        answer: 'ऋ',
        explanationZh: 'ऋ (ṛ) 是梵語特有的捲舌元音，常出現在 ṛṣi（仙人）、amṛta（甘露）中。',
      },
    ],
  },
  {
    id: 'stage-velar-palatal',
    num: 2,
    shortTitle: '喉音・顎音',
    titleZh: '第 2 關 · 喉音與顎音（學會「五欄密碼」）',
    subtitleZh: '印度語音學的天才設計：這 2 行先掌握「不送氣／送氣／濁／濁送氣／鼻音」五欄順序，後面三行全用同一套規律！',
    estimatedMin: 6,
    kind: 'letters',
    keyTipTitleZh: '發音必勝技巧：把手掌放在嘴前 5 公分！',
    keyTipBodyZh: '① 唸清送氣（ख kha, छ cha）時手心要有明顯氣流；② 唸濁音（ग ga, ज ja）時摸喉結要震動；③ 唸「濁送氣」（घ gha, झ jha）時喉結震動＋同時吐出一口氣——這是華語裡沒有的音，多點幾次對比就會！',
    letterGroups: [
      {
        titleZh: '第 1 行 · 喉音（舌根貼軟腭：k 系 5 音）',
        noteZh: '順序固定：清 → 清送氣 → 濁 → 濁送氣 → 鼻音',
        letters: [
          { dev: 'क', iast: 'ka', ipa: 'kɐ', groupTag: '1 清不送氣', soundCueZh: '像中文「哥」的聲母', mnemonicZh: '像把鑰匙掛在中間柱子上' },
          { dev: 'ख', iast: 'kha', ipa: 'kʰɐ', groupTag: '2 清送氣', soundCueZh: '像中文「科」帶氣流', mnemonicZh: '像「र + व」底座黏在一起（注意別看成兩字！）' },
          { dev: 'ग', iast: 'ga', ipa: 'ɡɐ', groupTag: '3 濁不送氣', soundCueZh: '喉結震動「g」', mnemonicZh: '像兩條腿站立，左腿有個小勾腳' },
          { dev: 'घ', iast: 'gha', ipa: 'ɡʱɐ', groupTag: '4 濁送氣', soundCueZh: '濁音 g＋吐氣', mnemonicZh: '像倒著的 3 靠在柱子上（頂線封閉，別和 ध 混！）' },
          { dev: 'ङ', iast: 'ṅa', ipa: 'ŋɐ', groupTag: '5 喉鼻音', soundCueZh: '英文 sing 的 ng', mnemonicZh: '像 S 旁邊加一顆小痣（多出現在合字 如 सङ्घ）' },
        ],
      },
      {
        titleZh: '第 2 行 · 顎音（舌面貼硬腭：c 系 5 音）',
        noteZh: '注意：IAST 的 c 唸「ㄐ／ch（不送氣）」，絕不是英文的 s 或 k！',
        letters: [
          { dev: 'च', iast: 'ca', ipa: 'tɕɐ', groupTag: '1 清不送氣', soundCueZh: '像中文「家」不送氣', mnemonicZh: '像一把向右伸出的小湯匙' },
          { dev: 'छ', iast: 'cha', ipa: 'tɕʰɐ', groupTag: '2 清送氣', soundCueZh: '像中文「恰」帶氣流', mnemonicZh: '像屁股多捲一個小圈的 घ' },
          { dev: 'ज', iast: 'ja', ipa: 'dʑɐ', groupTag: '3 濁不送氣', soundCueZh: '英文 jam 的 j', mnemonicZh: '像左邊開口、帶手把的小水壺' },
          { dev: 'झ', iast: 'jha', ipa: 'dʑʱɐ', groupTag: '4 濁送氣', soundCueZh: '濁音 j＋吐氣', mnemonicZh: '像小蛇 इ 拉出一根橫槓連到柱子' },
          { dev: 'ञ', iast: 'ña', ipa: 'ɲɐ', groupTag: '5 顎鼻音', soundCueZh: '像西班牙語 ñ (ny)', mnemonicZh: '像往左開口的橫弧連到右柱（常見於 ज्ञ jña）' },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽音四連擊：感受「不送氣 / 送氣 / 濁 / 濁送氣」',
        tipZh: '依序點 4 顆聽完，再回頭對比 ग (ga) 和 घ (gha)',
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
        promptZh: '像「一把向右伸出的小湯匙」的是哪個音？',
        stimulusDev: 'च',
        options: [
          { value: 'ka', label: 'ka' },
          { value: 'ca', label: 'ca' },
          { value: 'ja', label: 'ja' },
          { value: 'ga', label: 'ga' },
        ],
        answer: 'ca',
        explanationZh: 'च 是顎音第一字 ca（如 cakra 法輪）。記得 IAST 的 c 唸不送氣「ㄐ／ch」！',
      },
      {
        id: 'q2-2',
        mode: 'audio',
        promptZh: '聽發音辨別清送氣與濁送氣：你聽到的是哪一個？',
        audioDev: 'घ',
        options: [
          { value: 'क', label: 'क (ka)' },
          { value: 'ख', label: 'ख (kha)' },
          { value: 'ग', label: 'ग (ga)' },
          { value: 'घ', label: 'घ (gha)' },
        ],
        answer: 'घ',
        explanationZh: 'घ (gha) 帶有低沉喉音震動與氣流，是喉音第四欄的濁送氣音。',
      },
      {
        id: 'q2-3',
        mode: 'visual',
        promptZh: '長得像鑰匙掛在中間柱子上的是哪個最常見字母？',
        options: [
          { value: 'क', label: 'क (ka)' },
          { value: 'ज', label: 'ज (ja)' },
          { value: 'ग', label: 'ग (ga)' },
          { value: 'छ', label: 'छ (cha)' },
        ],
        answer: 'क',
        explanationZh: 'क (ka) 是輔音第一字，左右兩邊掛在中央豎線上，辨識度極高！',
      },
      {
        id: 'q2-4',
        mode: 'audio',
        promptZh: '點擊播放，選出你聽到的顎音字母：',
        audioDev: 'ज',
        options: [
          { value: 'च', label: 'च (ca)' },
          { value: 'छ', label: 'छ (cha)' },
          { value: 'ज', label: 'ज (ja)' },
          { value: 'झ', label: 'झ (jha)' },
        ],
        answer: 'ज',
        explanationZh: 'ज (ja) 是不送氣濁顎音（像水壺形），常見於 jñāna、janma 等詞。',
      },
    ],
  },
  {
    id: 'stage-retroflex-dental',
    num: 3,
    shortTitle: '捲舌・齒音',
    titleZh: '第 3 關 · 捲舌音與齒音（底下有小點 = 捲舌！）',
    subtitleZh: 'IAST 字母底下帶一點（ṭ ṭh ḍ ḍh ṇ）通通是「舌尖往後捲頂上顎」；沒帶點（t th d dh n）是「舌尖輕頂上門牙背」。',
    estimatedMin: 6,
    kind: 'letters',
    keyTipTitleZh: '一秒分辨捲舌 vs 齒音的技巧',
    keyTipBodyZh: '捲舌音（ट ठ ड ढ）長得都圓圓彎彎、沒有右邊直柱（像捲起來的舌頭！）；齒音（त थ द ध न）除了 द 之外幾乎都有一根筆直的右柱！',
    letterGroups: [
      {
        titleZh: '第 3 行 · 捲舌音（舌尖後捲：ṭ 系 5 音）',
        noteZh: '字形大多圓弧無右柱，像捲起來的舌尖',
        letters: [
          { dev: 'ट', iast: 'ṭa', ipa: 'ʈɐ', groupTag: '1 捲舌清', soundCueZh: '捲舌版「搭」', mnemonicZh: '像一個大問號勾在上顎' },
          { dev: 'ठ', iast: 'ṭha', ipa: 'ʈʰɐ', groupTag: '2 捲舌清送氣', soundCueZh: '捲舌版「他」吐氣', mnemonicZh: '像掛在天線下的圓甜甜圈' },
          { dev: 'ड', iast: 'ḍa', ipa: 'ɖɐ', groupTag: '3 捲舌濁', soundCueZh: '捲舌濁音 d', mnemonicZh: '像 ङ 去掉右邊小點（扭扭的 S）' },
          { dev: 'ढ', iast: 'ḍha', ipa: 'ɖʱɐ', groupTag: '4 捲舌濁送氣', soundCueZh: '捲舌濁 d＋吐氣', mnemonicZh: 'ट 的尾巴往裡捲成一個小螺旋' },
          { dev: 'ण', iast: 'ṇa', ipa: 'ɳɐ', groupTag: '5 捲舌鼻音', soundCueZh: '捲舌唸「那」', mnemonicZh: '像 U 字杯旁邊加一根直柱（如 nirvāṇa）' },
        ],
      },
      {
        titleZh: '第 4 行 · 齒音（舌尖頂上牙背：t 系 5 音，超高頻！）',
        noteZh: '佛典與日常語法最常出現的一行（त द न 出現率極高）',
        letters: [
          { dev: 'त', iast: 'ta', ipa: 't̪ɐ', groupTag: '1 齒音清', soundCueZh: '像中文「搭」（舌尖碰牙）', mnemonicZh: '右邊直柱向左垂出一條優雅的腿' },
          { dev: 'थ', iast: 'tha', ipa: 't̪ʰɐ', groupTag: '2 齒音清送氣', soundCueZh: '像中文「他」吐氣', mnemonicZh: '像 य 左上角長出一個小圓圈（頂線斷開）' },
          { dev: 'द', iast: 'da', ipa: 'd̪ɐ', groupTag: '3 齒音濁', soundCueZh: '濁音 d（舌尖碰牙）', mnemonicZh: '像 ट 底部多伸出一條斜尾巴（如 deva 天神）' },
          { dev: 'ध', iast: 'dha', ipa: 'd̪ʱɐ', groupTag: '4 齒音濁送氣', soundCueZh: '濁音 d＋吐氣', mnemonicZh: '像 घ 但左上角有個小圓圈且頂線斷開！（如 dharma）' },
          { dev: 'न', iast: 'na', ipa: 'n̪ɐ', groupTag: '5 齒音鼻音', soundCueZh: '像中文「那」', mnemonicZh: '直柱向左吹出像小旗子／水龍頭（如 namaste）' },
        ],
      },
    ],
    minimalPairs: [
      {
        titleZh: '聽音對比：捲舌音（點底）vs 齒音（舌碰牙）',
        tipZh: '注意聽捲舌音比較「悶厚」，齒音比較「清脆貼牙」',
        items: [
          { dev: 'ट', iast: 'ṭa', labelZh: '捲舌' },
          { dev: 'त', iast: 'ta', labelZh: '齒音' },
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
        promptZh: '右邊直柱向左垂出一條腿、超高頻的齒音是哪一個？',
        stimulusDev: 'त',
        options: [
          { value: 'ta', label: 'ta' },
          { value: 'ṭa', label: 'ṭa' },
          { value: 'na', label: 'na' },
          { value: 'da', label: 'da' },
        ],
        answer: 'ta',
        explanationZh: 'त 是齒音清音 ta，是梵語出現頻率最高的輔音之一（例如 tat、sūtra、satya）。',
      },
      {
        id: 'q3-2',
        mode: 'visual',
        promptZh: '「धर्म (dharma 法)」的第一個字 ध，怎麼和 घ (gha) 分辨？',
        stimulusDev: 'ध',
        options: [
          { value: 'dha', label: 'dha（左上角有小圓圈、頂線斷開）' },
          { value: 'gha', label: 'gha（頂線完全封閉）' },
          { value: 'tha', label: 'tha（像 य 加圓圈）' },
          { value: 'da', label: 'da（無右豎線）' },
        ],
        answer: 'dha',
        explanationZh: '記住黃金口訣：「頂線破洞加小圈的是 ध (dha)，頂線封死的是 घ (gha)」！',
      },
      {
        id: 'q3-3',
        mode: 'audio',
        promptZh: '聽音辨別捲舌 vs 齒音：你聽到的是哪一個？',
        audioDev: 'ट',
        options: [
          { value: 'ट', label: 'ट (ṭa 捲舌)' },
          { value: 'त', label: 'त (ta 齒音)' },
          { value: 'ठ', label: 'ठ (ṭha 捲舌送氣)' },
          { value: 'द', label: 'द (da 齒音濁)' },
        ],
        answer: 'ट',
        explanationZh: 'ट (ṭa) 舌尖往後捲抵住上顎，音色較厚重；字形也像捲起的問號。',
      },
      {
        id: 'q3-4',
        mode: 'visual',
        promptZh: '像「U 字杯旁邊多一根直柱」，出現在 nirvāṇa 裡的捲舌鼻音是？',
        options: [
          { value: 'ण', label: 'ण (ṇa)' },
          { value: 'न', label: 'न (na)' },
          { value: 'म', label: 'म (ma)' },
          { value: 'ङ', label: 'ङ (ṅa)' },
        ],
        answer: 'ण',
        explanationZh: 'ण (ṇa) 是捲舌鼻音，常出現在 र 或 ष 之後（如 निर्वाण nirvāṇa、कृष्ण kṛṣṇa）。',
      },
    ],
  },
  {
    id: 'stage-labial-rest',
    num: 4,
    shortTitle: '唇音・其餘 + 排雷',
    titleZh: '第 4 關 · 唇音、半元音與擦音 ＋ 五大易混淆字排雷',
    subtitleZh: '學完最後這 13 個字母，你就認識全部 46 個天城體字母了！並徹底解決初學者最容易看錯的 5 組「雙胞胎字母」。',
    estimatedMin: 7,
    kind: 'letters',
    keyTipTitleZh: '收官重點：順手把 5 組「長很像的字」一次排雷',
    keyTipBodyZh: '很多人背完字母還是看錯，90% 都卡在 घ/ध、भ/म、ब/व、प/ष/य、ख/रव 這五組。本關底下幫你直接並列抓出差異！',
    letterGroups: [
      {
        titleZh: '第 5 行 · 唇音（雙唇閉合：p 系 5 音）',
        noteZh: 'प (pa) 是個小杯子，記住它就順帶記住 फ 和 ष',
        letters: [
          { dev: 'प', iast: 'pa', ipa: 'pɐ', groupTag: '1 唇清', soundCueZh: '像中文「巴」', mnemonicZh: '像一個方正的小杯子' },
          { dev: 'फ', iast: 'pha', ipa: 'pʰɐ', groupTag: '2 唇清送氣', soundCueZh: '像中文「趴」（雙唇送氣，不是英文 f）', mnemonicZh: '小杯子 प 右邊多開出一片花瓣' },
          { dev: 'ब', iast: 'ba', ipa: 'bɐ', groupTag: '3 唇濁', soundCueZh: '英文 boy 的 b', mnemonicZh: '圓肚子中間斜切一刀（別和空心的 व 混！）' },
          { dev: 'भ', iast: 'bha', ipa: 'bʱɐ', groupTag: '4 唇濁送氣', soundCueZh: '濁音 b＋吐氣', mnemonicZh: '像 म 但左上角有小圓圈、頂線斷開！' },
          { dev: 'म', iast: 'ma', ipa: 'mɐ', groupTag: '5 唇鼻音', soundCueZh: '像中文「媽」', mnemonicZh: '頂線完全封閉的方正字母（如 mantra）' },
        ],
      },
      {
        titleZh: '半元音 4 音（y r l v）',
        noteZh: '每一個都是超高頻字母！',
        letters: [
          { dev: 'य', iast: 'ya', ipa: 'jɐ', groupTag: '顎半元音', soundCueZh: '像中文「呀」', mnemonicZh: '像 प 左邊先彎一個溫柔的小弧度（如 yoga）' },
          { dev: 'र', iast: 'ra', ipa: 'rɐ', groupTag: '閃音 r', soundCueZh: '輕輕彈一下舌尖 r', mnemonicZh: '像數字 2，最簡潔俐落！' },
          { dev: 'ल', iast: 'la', ipa: 'lɐ', groupTag: '邊音 l', soundCueZh: '像中文「拉」', mnemonicZh: '像兩個並排的小山丘靠在柱子上（如 loka 世間）' },
          { dev: 'व', iast: 'va', ipa: 'ʋɐ', groupTag: '唇齒 v', soundCueZh: '輕咬下唇 v / w 之間', mnemonicZh: '空心大肚子靠在右柱（肚子沒劃刀！）' },
        ],
      },
      {
        titleZh: '擦音與氣音 4 音（三個 s ＋ h）',
        noteZh: '梵語有三種 s：舌面 ś、捲舌 ṣ、平舌 s',
        letters: [
          { dev: 'श', iast: 'śa', ipa: 'ɕɐ', groupTag: '顎擦音', soundCueZh: '像中文「西」輕軟', mnemonicZh: '像數字 21（左邊捲圈 2 + 右邊柱子 1，如 śūnya 空）' },
          { dev: 'ष', iast: 'ṣa', ipa: 'ʂɐ', groupTag: '捲舌擦音', soundCueZh: '像中文「師」捲舌', mnemonicZh: '小杯子 प 肚子裡斜切一刀！' },
          { dev: 'स', iast: 'sa', ipa: 'sɐ', groupTag: '齒擦音', soundCueZh: '像中文「思」平舌', mnemonicZh: '像 र (2) 伸手牽住一根柱子（如 sūtra 經）' },
          { dev: 'ह', iast: 'ha', ipa: 'ɦɐ', groupTag: '濁氣音', soundCueZh: '深沉哈氣「哈」', mnemonicZh: '像張大嘴哈氣的兩層勾（如 mahā 大）' },
        ],
      },
    ],
    confusablePairs: [
      {
        titleZh: '雙胞胎 1：頂線「封死」vs「開天窗加小圈」',
        diffZh: '看到左上角有個小圓圈、且上方橫線斷開 → 一定是 ध (dha) 或 भ (bha)！',
        items: [
          { dev: 'घ', iast: 'gha', cueZh: '頂線封死' },
          { dev: 'ध', iast: 'dha', cueZh: '小圈＋頂線斷開' },
          { dev: 'म', iast: 'ma', cueZh: '頂線封死' },
          { dev: 'भ', iast: 'bha', cueZh: '小圈＋頂線斷開' },
        ],
      },
      {
        titleZh: '雙胞胎 2：肚子有沒有「斜切一刀」',
        diffZh: '沒刀是空心 व / प，斜切一刀立刻變 ब (ba) / ष (ṣa)！',
        items: [
          { dev: 'व', iast: 'va', cueZh: '空心圓肚' },
          { dev: 'ब', iast: 'ba', cueZh: '肚子斜切一刀' },
          { dev: 'प', iast: 'pa', cueZh: '空杯子' },
          { dev: 'ष', iast: 'ṣa', cueZh: '杯裡斜切一刀' },
        ],
      },
      {
        titleZh: '雙胞胎 3：य (ya) vs थ (tha) 與 ख (kha) vs रव',
        diffZh: 'थ 左上多小圈頂線斷開；ख 底部相連是一字，रव 分開是兩字。',
        items: [
          { dev: 'य', iast: 'ya', cueZh: '頂線封閉' },
          { dev: 'थ', iast: 'tha', cueZh: '小圈＋頂線斷開' },
          { dev: 'ख', iast: 'kha', cueZh: '底座相連（一字）' },
          { dev: 'रव', iast: 'rava', cueZh: '左右分開（兩字）' },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q4-1',
        mode: 'visual',
        promptZh: '下面哪一個是「म (ma)」？（口訣：頂線封死的是 म，斷開加小圈的是 भ）',
        options: [
          { value: 'भ', label: 'भ' },
          { value: 'म', label: 'म' },
          { value: 'घ', label: 'घ' },
          { value: 'ध', label: 'ध' },
        ],
        answer: 'म',
        explanationZh: 'म (ma) 上方橫線完全封閉；भ (bha) 左上角有個小圓圈、頂線斷開。',
      },
      {
        id: 'q4-2',
        mode: 'visual',
        promptZh: '肚子中間「斜切一刀」的是哪個音？',
        stimulusDev: 'ब',
        options: [
          { value: 'va', label: 'va' },
          { value: 'ba', label: 'ba' },
          { value: 'pa', label: 'pa' },
          { value: 'ṣa', label: 'ṣa' },
        ],
        answer: 'ba',
        explanationZh: '空心圓肚是 व (va)，肚子斜切一刀變成 ब (ba)（如 buddha 佛陀的第一字 बु）！',
      },
      {
        id: 'q4-3',
        mode: 'visual',
        promptZh: '三個 s 裡，長得像「प 杯子裡斜切一刀」的捲舌音是？',
        options: [
          { value: 'श', label: 'श (śa)' },
          { value: 'ष', label: 'ष (ṣa)' },
          { value: 'स', label: 'स (sa)' },
          { value: 'प', label: 'प (pa)' },
        ],
        answer: 'ष',
        explanationZh: 'श 像「21」、स 像「र 牽柱子」、ष 是「प 杯裡切一刀」的捲舌 ṣa！',
      },
      {
        id: 'q4-4',
        mode: 'audio',
        promptZh: '聽發音選出你聽到的字母：',
        audioDev: 'ह',
        options: [
          { value: 'य', label: 'य (ya)' },
          { value: 'र', label: 'र (ra)' },
          { value: 'ल', label: 'ल (la)' },
          { value: 'ह', label: 'ह (ha)' },
        ],
        answer: 'ह',
        explanationZh: 'ह (ha) 是濁氣音，如 mahā（大）、ahiṃsā（不害）。恭喜你學完 46 個基本字母！',
      },
    ],
  },
  {
    id: 'stage-matras',
    num: 5,
    shortTitle: '元音附標',
    titleZh: '第 5 關 · 元音附標 Mātrā（字母戴帽子穿鞋子）',
    subtitleZh: '單獨寫元音只用在詞首；在詞中，元音會變成「帽子、柱子或腳勾」貼在輔音上下左右！',
    estimatedMin: 5,
    kind: 'matras',
    keyTipTitleZh: '唯一要注意的視覺陷阱：短音「i」的拐杖站在左邊！',
    keyTipBodyZh: '例如 कि 雖然拐杖畫在 क 的左邊，但讀音永遠是「先輔音 k、再元音 i」→ ki！（口訣：短 i 站左邊，長 ī 站右邊：कि ki / की kī）。底下可以隨意切換輔音，親自看它們怎麼變身。',
    quizzes: [
      {
        id: 'q5-1',
        mode: 'visual',
        promptZh: '看到左拐杖包住 म，這個音節怎麼唸？',
        stimulusDev: 'मि',
        options: [
          { value: 'mi', label: 'mi（先唸輔音 m，再唸短 i）' },
          { value: 'im', label: 'im（先唸 i 再唸 m）' },
          { value: 'mī', label: 'mī（長音）' },
          { value: 'me', label: 'me' },
        ],
        answer: 'mi',
        explanationZh: '左拐杖永遠是短音 i，而且一定先唸輔音再唸元音 → mi！',
      },
      {
        id: 'q5-2',
        mode: 'visual',
        promptZh: 'प 右邊加一根柱子＋頭頂一根天線，這個音節是？',
        stimulusDev: 'पो',
        options: [
          { value: 'pe', label: 'pe' },
          { value: 'pai', label: 'pai' },
          { value: 'po', label: 'po' },
          { value: 'pau', label: 'pau' },
        ],
        answer: 'po',
        explanationZh: '1 柱 + 1 天線 = o（पो po）；1 柱 + 2 天線 = au（पौ pau）；只有天線沒柱子是 e / ai。',
      },
      {
        id: 'q5-3',
        mode: 'visual',
        promptZh: '輔音底部加一條向左斜撇（止音符 Virāma）「क्」，代表什麼意思？',
        stimulusDev: 'क्',
        options: [
          { value: 'k', label: '消掉內含的 a，變成純輔音 k' },
          { value: 'ku', label: '加上元音 u 唸 ku' },
          { value: 'kṛ', label: '加上元音 ṛ 唸 kṛ' },
          { value: 'kaḥ', label: '加上氣音 ḥ' },
        ],
        answer: 'k',
        explanationZh: '止音符 ् 把輔音內含的短音 a 殺掉，這也是下一關「合體字」誕生的原因！',
      },
      {
        id: 'q5-4',
        mode: 'visual',
        promptZh: '下面哪一個是「sū」（例如 sūtra 經的第一個音節）？',
        options: [
          { value: 'सु', label: 'सु（腳下向左勾）' },
          { value: 'सू', label: 'सू（腳下向右勾）' },
          { value: 'सो', label: 'सो' },
          { value: 'सृ', label: 'सृ（腳下小 c）' },
        ],
        answer: 'सू',
        explanationZh: '口訣：「短 u 往左勾（सु），長 ū 往右勾（सू）」！',
      },
    ],
  },
  {
    id: 'stage-conjuncts',
    num: 6,
    shortTitle: '合體字 4 法則',
    titleZh: '第 6 關 · 合體字四大黃金法則（不用死背 471 個！）',
    subtitleZh: '合體字（Saṃyuktākṣara）其實就是「連續兩個輔音中間沒有元音，所以黏在一起」。只要學會這 4 招，85% 以上的合體字一眼就拆得出來！',
    estimatedMin: 7,
    kind: 'conjuncts',
    keyTipTitleZh: '先丟掉「我要背 471 個合字」的恐懼！',
    keyTipBodyZh: '你不需要背 471 個字：70% 只要把前面字母的右豎線砍掉就能看出來，15% 是 r 變成頭上鉤或腳下斜槓，真正長得完全不一樣只需死背的「怪客合字」只有 5 個（क्ष ज्ञ त्र श्र ह्म）！',
    quizzes: [
      {
        id: 'q6-1',
        mode: 'visual',
        promptZh: '用「法則 1（砍掉右豎線）」拆解下面這個合字：',
        stimulusDev: 'स्त',
        options: [
          { value: 'sta', label: 'sta（स् + त）' },
          { value: 'tsa', label: 'tsa（त् + स）' },
          { value: 'nta', label: 'nta（न् + त）' },
          { value: 'tya', label: 'tya（त् + य）' },
        ],
        answer: 'sta',
        explanationZh: '左半邊是砍掉右豎線的 स (s)，右邊是完整的 त (ta)，合起來就是 sta（如 namaste）！',
      },
      {
        id: 'q6-2',
        mode: 'visual',
        promptZh: '用「法則 2（r 上天入地）」判讀：頭頂右上方有小彎鉤的 र्म 怎麼唸？',
        stimulusDev: 'र्म',
        options: [
          { value: 'rma', label: 'rma（先唸頭頂的 r，再唸 म）' },
          { value: 'mra', label: 'mra（先唸 म，再唸 r）' },
          { value: 'mar', label: 'mar' },
          { value: 'ram', label: 'ram' },
        ],
        answer: 'rma',
        explanationZh: 'r 在前面時會飛到頭頂右上方變小彎鉤，唸時先唸 r 再唸底下的輔音 → rma（如 dharma धर्म）！',
      },
      {
        id: 'q6-3',
        mode: 'visual',
        promptZh: '用「法則 2」判讀：प 腳下多了一條向左斜槓 प्र 怎麼唸？',
        stimulusDev: 'प्र',
        options: [
          { value: 'pra', label: 'pra（प् + र）' },
          { value: 'rpa', label: 'rpa（र् + प）' },
          { value: 'pa', label: 'pa（只是裝飾）' },
          { value: 'pṛ', label: 'pṛ' },
        ],
        answer: 'pra',
        explanationZh: '腳下向左的斜槓是跟在輔音後面的 r（Rakāra）→ pra（如 prajñā प्रज्ञा）！',
      },
      {
        id: 'q6-4',
        mode: 'visual',
        promptZh: '五大必背怪客之首「क्ष」（例如 मोक्ष 解脫）是由哪兩個音合起來的？',
        stimulusDev: 'क्ष',
        options: [
          { value: 'kṣa', label: 'kṣa（क् + ष）' },
          { value: 'jña', label: 'jña（ज् + ञ）' },
          { value: 'tra', label: 'tra（त् + र）' },
          { value: 'śra', label: 'śra（श् + र）' },
        ],
        answer: 'kṣa',
        explanationZh: 'क्ष = क् + ष (kṣa) 是梵語超高頻合字，一定要認熟！',
      },
      {
        id: 'q6-5',
        mode: 'visual',
        promptZh: '五大怪客裡的「ज्ञ」（例如 प्रज्ञा 般若）怎麼唸？',
        stimulusDev: 'ज्ञ',
        options: [
          { value: 'jña', label: 'jña（ज् + ञ）' },
          { value: 'dya', label: 'dya（द् + य）' },
          { value: 'tra', label: 'tra（त् + र）' },
          { value: 'kṣa', label: 'kṣa（क् + ष）' },
        ],
        answer: 'jña',
        explanationZh: 'ज्ञ = ज् + ञ (jña)，幾乎所有「知識／智慧」相關詞（ज्ञान jñāna、प्रज्ञा prajñā）都用它！',
      },
    ],
  },
  {
    id: 'stage-words',
    num: 7,
    shortTitle: '實戰 12 詞',
    titleZh: '第 7 關 · 實戰拼讀：親眼讀懂 12 個經典梵語詞！',
    subtitleZh: '把前 6 關的字母、附標與合字 4 法則合在一起用！先試著自己心裡唸出每個詞，再點卡片展開 X 光拆解驗證。',
    estimatedMin: 6,
    kind: 'words',
    keyTipTitleZh: '學會拼讀真實詞彙，記憶才會真正長進大腦裡',
    keyTipBodyZh: '這 12 個詞（योग, धर्म, बुद्ध, प्रज्ञा, निर्वाण…）全是你耳熟能詳的詞彙。試著逐個音節拆開唸出來，完成最後 4 題終極通關考，你就能自信進入梵語第 1 課！',
    quizzes: [
      {
        id: 'q7-1',
        mode: 'visual',
        promptZh: '實戰盲讀：下面這個著名梵語詞怎麼唸？',
        stimulusDev: 'धर्म',
        options: [
          { value: 'dharma', label: 'dharma（法）' },
          { value: 'karma', label: 'karma（業）' },
          { value: 'gharma', label: 'gharma（熱）' },
          { value: 'marga', label: 'mārga（道）' },
        ],
        answer: 'dharma',
        explanationZh: 'ध (dha，小圓圈頂線斷開) + र्म (頭頂 r 鉤先唸 + म) = dharma！',
      },
      {
        id: 'q7-2',
        mode: 'visual',
        promptZh: '實戰盲讀：結合法則 2 與五大怪客，這個詞是？',
        stimulusDev: 'प्रज्ञा',
        options: [
          { value: 'prajñā', label: 'prajñā（般若、智慧）' },
          { value: 'prāṇa', label: 'prāṇa（氣息）' },
          { value: 'mokṣa', label: 'mokṣa（解脫）' },
          { value: 'mantra', label: 'mantra（真言）' },
        ],
        answer: 'prajñā',
        explanationZh: 'प्र (प + 腳下 r 斜槓 = pra) + ज्ञा (ज्ञ jña + 右柱長音 ā = jñā) = prajñā！',
      },
      {
        id: 'q7-3',
        mode: 'visual',
        promptZh: '實戰盲讀：同時考驗「左拐杖 i」與「頭上 r 鉤」，這是哪個詞？',
        stimulusDev: 'निर्वाण',
        options: [
          { value: 'nirvāṇa', label: 'nirvāṇa（涅槃）' },
          { value: 'nārāyaṇa', label: 'nārāyaṇa' },
          { value: 'nirodha', label: 'nirodha（滅）' },
          { value: 'karuṇā', label: 'karuṇā（悲）' },
        ],
        answer: 'nirvāṇa',
        explanationZh: 'नि (左拐杖 ni) + र्वा (頭頂 r 鉤 + 空心 व + 長音柱 = rvā) + ण (捲舌 ṇa) = nirvāṇa！',
      },
      {
        id: 'q7-4',
        mode: 'visual',
        promptZh: '實戰盲讀：法則 3 上下疊羅漢，這個詞怎麼唸？',
        stimulusDev: 'बुद्ध',
        options: [
          { value: 'buddha', label: 'buddha（佛陀）' },
          { value: 'vidyā', label: 'vidyā（明）' },
          { value: 'sattva', label: 'sattva（有情）' },
          { value: 'sūtra', label: 'sūtra（經）' },
        ],
        answer: 'buddha',
        explanationZh: 'बु (肚子有刀的 ब + 左勾短 u = bu) + द्ध (上 द 下 ध = ddha) = buddha！恭喜你完全讀懂天城體了！',
      },
    ],
  },
];
