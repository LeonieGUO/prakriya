/**
 * Prakriyā — Tibetan Ume (dbu med) & Khyug yig (ʼkhyug yig) Script Decoding Studio Dataset
 * Aligned with Joanna Bialek (2022, 2026), Yael Bentor (2013), and Tournadre (2005).
 * Paired with bundled Qomolangma-UchenSarchen, Qomolangma-Betsu (Ume),
 * Qomolangma-Tsuring (Ume Long-Legged), Qomolangma-Chuyig (Khyug yig),
 * Qomolangma-Drutsa, and Qomolangma-Dunhuang fonts.
 */

export type TibetanFontKey =
  | 'uchen'
  | 'ume_betsu'
  | 'ume_tsuring'
  | 'khyug'
  | 'drutsa'
  | 'dunhuang';

export interface TibetanFontSpec {
  key: TibetanFontKey;
  cssClass: string;
  nameZh: string;
  nameTib: string;
  wylie: string;
  descZh: string;
}

export const TIBETAN_FONTS: TibetanFontSpec[] = [
  {
    key: 'uchen',
    cssClass: 'tib-uchen',
    nameZh: '烏金體（有頭楷體）',
    nameTib: 'དབུ་ཅན',
    wylie: 'dbu can',
    descZh: '標準木刻與印刷體，頂部具齊平橫頭線，初學基準字形。',
  },
  {
    key: 'ume_betsu',
    cssClass: 'tib-ume-betsu',
    nameZh: '烏梅·白簇體（Ume Betsu）',
    nameTib: 'དབུ་མེད་དཔེ་ཚུགས',
    wylie: 'dbu med dpe tshugs',
    descZh: '最常用無頭書卷體：省去橫頭線，筆畫圓潤工整，經典抄本主力字體。',
  },
  {
    key: 'ume_tsuring',
    cssClass: 'tib-ume-tsuring',
    nameZh: '烏梅·長腳體（Tshugs ring）',
    nameTib: 'ཚུགས་རིང',
    wylie: 'tshugs ring',
    descZh: '正式文書與寺院法本無頭體，豎腳修長優雅，字體識別度高。',
  },
  {
    key: 'khyug',
    cssClass: 'tib-khyug',
    nameZh: '丘伊行草體（Khyug yig）',
    nameTib: 'འཁྱུག་ཡིག',
    wylie: 'ʼkhyug yig',
    descZh: '日常手寫、書信、筆記與草稿行草體：連筆簡化最劇烈，需專項識讀訓練！',
  },
  {
    key: 'drutsa',
    cssClass: 'tib-drutsa',
    nameZh: '珠擦體（Drutsa）',
    nameTib: 'འབྲུ་ཚ',
    wylie: 'ʼbru tsha',
    descZh: '常見於經題、書脊與標題的裝飾無頭體，折角明快如麥粒。',
  },
  {
    key: 'dunhuang',
    cssClass: 'tib-dunhuang',
    nameZh: '敦煌古寫本體（Old Tibetan）',
    nameTib: 'ཏུན་ཧོང་ཡིག་རྙིང',
    wylie: 'tun hong yig rnying',
    descZh: '重現吐蕃時期敦煌寫卷風貌，銜接 Bialek 2026 古藏語閱讀。',
  },
];

export interface TibetanLetterItem {
  tib: string;
  wylie: string;
  lhasa: string;
  tone: 'high' | 'low';
  row: string;
  umeCueZh: string;
  khyugCueZh: string;
}

export const TIBETAN_30_LETTERS: TibetanLetterItem[] = [
  // Row 1: ka-sde
  { tib: 'ཀ', wylie: 'ka', lhasa: 'ká', tone: 'high', row: '第一組（喉音）', umeCueZh: '去橫頭，三豎化為右上起筆之波浪與右長豎', khyugCueZh: '簡化為一氣呵成的三折波紋向右拖尾' },
  { tib: 'ཁ', wylie: 'kha', lhasa: 'khá', tone: 'high', row: '第一組（喉音）', umeCueZh: '保留中空方框開口，左上收弧', khyugCueZh: '呈開口「c」形連右弧，注意與 པ 區分' },
  { tib: 'ག', wylie: 'ga', lhasa: 'khà', tone: 'low', row: '第一組（喉音）', umeCueZh: '左半雙折轉右長豎，底部微收', khyugCueZh: '連筆成「3」狀斜撇，極易與 བ 混淆，看左肩雙折' },
  { tib: 'ང', wylie: 'nga', lhasa: 'ngà', tone: 'low', row: '第一組（喉音）', umeCueZh: '左斜鉤如彎月，體態極簡', khyugCueZh: '單弧斜鉤，常與 ད 混淆（ད 腹更圓且多右收筆）' },
  // Row 2: ca-sde
  { tib: 'ཅ', wylie: 'ca', lhasa: 'cá', tone: 'high', row: '第二組（腭音）', umeCueZh: '頂平省略，右下小圈收緊', khyugCueZh: '左上頓筆直接畫小圓腹，無上出頭' },
  { tib: 'ཆ', wylie: 'cha', lhasa: 'chá', tone: 'high', row: '第二組（腭音）', umeCueZh: '左右對稱雙半圓（蝴蝶結狀）', khyugCueZh: '像數字「8」橫躺連筆，辨識度高' },
  { tib: 'ཇ', wylie: 'ja', lhasa: 'chà', tone: 'low', row: '第二組（腭音）', umeCueZh: '三折波浪無頂線，右腳下探', khyugCueZh: '極似英文手寫小寫「w」拖長尾' },
  { tib: 'ཉ', wylie: 'nya', lhasa: 'nyà', tone: 'low', row: '第二組（腭音）', umeCueZh: '頂部雙峰如山字波浪向下收', khyugCueZh: '雙峰連筆成輕快「m」弧線' },
  // Row 3: ta-sde
  { tib: 'ཏ', wylie: 'ta', lhasa: 'tá', tone: 'high', row: '第三組（齒音）', umeCueZh: '保留左弧與右彎鉤，無橫頭', khyugCueZh: '上弧極短直接右下鉤，須防誤作 ད' },
  { tib: 'ཐ', wylie: 'tha', lhasa: 'thá', tone: 'high', row: '第三組（齒音）', umeCueZh: '似開口大圈中帶一短鉤', khyugCueZh: '圓腹連內鉤，行草裡常與 ན 並記區分' },
  { tib: 'ད', wylie: 'da', lhasa: 'thà', tone: 'low', row: '第三組（齒音）', umeCueZh: '斜左起筆繞圓腹向右收', khyugCueZh: '一筆大弧包肚，比 ང 更飽滿且起筆高' },
  { tib: 'ན', wylie: 'na', lhasa: 'nà', tone: 'low', row: '第三組（齒音）', umeCueZh: '頂部小斜點連右圓圈', khyugCueZh: '幾乎縮成單一封閉小圓圈帶輕起筆' },
  // Row 4: pa-sde
  { tib: 'པ', wylie: 'pa', lhasa: 'pá', tone: 'high', row: '第四組（唇音）', umeCueZh: '上開口「U」形右豎拉長', khyugCueZh: '行草核心易混組（པ/ཕ/བ/མ）：པ 上口完全敞開' },
  { tib: 'ཕ', wylie: 'pha', lhasa: 'phá', tone: 'high', row: '第四組（唇音）', umeCueZh: '「U」形右側多一內折小耳', khyugCueZh: '右肩有明顯內捲小結（與 པ 之關鍵區別）' },
  { tib: 'བ', wylie: 'ba', lhasa: 'phà', tone: 'low', row: '第四組（唇音）', umeCueZh: '左高右低斜方框無橫頭', khyugCueZh: '一筆斜折似阿拉伯數字「4」或「9」變體' },
  { tib: 'མ', wylie: 'ma', lhasa: 'mà', tone: 'low', row: '第四組（唇音）', umeCueZh: '左小弧連右豎，上口微閉', khyugCueZh: '左肩小鉤連圓弧，作為後加字時常極度簡縮' },
  // Row 5: tsa-sde
  { tib: 'ཙ', wylie: 'tsa', lhasa: 'tsá', tone: 'high', row: '第五組（齒齦塞擦）', umeCueZh: '同 ཅ 加頂部右斜點標（tsag）', khyugCueZh: '頂點與主體連寫成一筆斜撇起頭' },
  { tib: 'ཚ', wylie: 'tsha', lhasa: 'tshá', tone: 'high', row: '第五組（齒齦塞擦）', umeCueZh: '同 ཆ 加頂部右斜點標', khyugCueZh: '雙圈連筆上方帶明顯斜點或回鋒' },
  { tib: 'ཛ', wylie: 'dza', lhasa: 'tshà', tone: 'low', row: '第五組（齒齦塞擦）', umeCueZh: '同 ཇ 加頂部斜點', khyugCueZh: '波浪尾端上帶起筆斜點' },
  { tib: 'ཝ', wylie: 'wa', lhasa: 'wà', tone: 'low', row: '第五組（齒齦塞擦）', umeCueZh: '似 བ 帶左肩捲折', khyugCueZh: '行草中常與 བ 近似，看左上回環' },
  // Row 6: zha-sde
  { tib: 'ཞ', wylie: 'zha', lhasa: 'shà', tone: 'low', row: '第六組（擦音）', umeCueZh: '左豎短、右寬腹下收', khyugCueZh: '寬弧斜收，底部無額外折角' },
  { tib: 'ཟ', wylie: 'za', lhasa: 'sà', tone: 'low', row: '第六組（擦音）', umeCueZh: '兩折斜「Z」連右長腳', khyugCueZh: '急折似「2」字向下拖尾' },
  { tib: 'འ', wylie: 'ʼa', lhasa: 'à', tone: 'low', row: '第六組（擦音）', umeCueZh: '左彎耳接右豎（a chung）', khyugCueZh: '作前加字時極輕快，僅剩一彎弧連主基字' },
  { tib: 'ཡ', wylie: 'ya', lhasa: 'yà', tone: 'low', row: '第六組（擦音）', umeCueZh: '雙碗上敞口連右長豎', khyugCueZh: '行草作三點連弧右斜長尾' },
  // Row 7: ra-sde
  { tib: 'ར', wylie: 'ra', lhasa: 'rà', tone: 'low', row: '第七組（流音／邊音）', umeCueZh: '單豎起筆向右彎出小鼻', khyugCueZh: '一豎向右小折，作上加字時化為極短頂弧' },
  { tib: 'ལ', wylie: 'la', lhasa: 'là', tone: 'low', row: '第七組（流音／邊音）', umeCueZh: '大開口連環雙弧，右豎明顯', khyugCueZh: '流暢圓弧上揚，辨識度極高' },
  { tib: 'ཤ', wylie: 'sha', lhasa: 'shá', tone: 'high', row: '第七組（流音／邊音）', umeCueZh: '左雙鉤右長腳（似 ག 但左肩不同）', khyugCueZh: '右上撇連雙短折再下拖' },
  { tib: 'ས', wylie: 'sa', lhasa: 'sá', tone: 'high', row: '第七組（流音／邊音）', umeCueZh: '斜「S」折向右長尾，高頻後加字', khyugCueZh: '作為後加字常極度流暢斜掠向右下' },
  // Row 8: ha-sde
  { tib: 'ཧ', wylie: 'ha', lhasa: 'há', tone: 'high', row: '第八組（喉擦／零聲母）', umeCueZh: '左耳加右大弧，體態飽滿', khyugCueZh: '左小環連右大斜弧' },
  { tib: 'ཨ', wylie: 'a', lhasa: 'á', tone: 'high', row: '第八組（喉擦／零聲母）', umeCueZh: '左雙圓耳連右豎，去頂線後極具書法感', khyugCueZh: '雙耳連筆成花結狀右收' },
];

export interface TibetanClusterCard {
  id: string;
  tib: string;
  wylie: string;
  lhasa: string;
  tone: 'high' | 'low';
  tier: 'stacked' | 'buddhist_term' | 'old_tibetan' | 'contraction';
  anatomy: {
    prefix?: string;
    super?: string;
    root: string;
    sub?: string;
    vowel?: string;
    suffix?: string;
    postSuffix?: string;
  };
  glossZh: string;
  glossEn: string;
  sanskritEq?: string;
  paleographyNoteZh: string;
  expandedForm?: string; // for bskungs yig contractions
}

export const TIBETAN_CLUSTER_CARDS: TibetanClusterCard[] = [
  {
    id: 'tc-01',
    tib: 'སངས་རྒྱས',
    wylie: 'sangs rgyas',
    lhasa: 'sāng-gyä',
    tone: 'high',
    tier: 'buddhist_term',
    anatomy: { super: 'ར (r)', root: 'ག (g)', sub: 'ྱ (y)', suffix: 'ས (s)' },
    glossZh: '佛陀（清淨而開顯者）',
    glossEn: 'Buddha',
    sanskritEq: 'buddha',
    paleographyNoteZh: '留意第二音節 རྒྱས：烏梅／丘伊體中上加 ར 與下加 ྱ（ya btags）會直接與基字 ག 融成流暢豎向S弧！',
  },
  {
    id: 'tc-02',
    tib: 'བྱང་ཆུབ',
    wylie: 'byang chub',
    lhasa: 'chang-chup',
    tone: 'low',
    tier: 'buddhist_term',
    anatomy: { root: 'བ (b)', sub: 'ྱ (y)', suffix: 'ང (ng)' },
    glossZh: '菩提／覺悟',
    glossEn: 'bodhi, awakening',
    sanskritEq: 'bodhi',
    paleographyNoteZh: 'བ 下加 ྱ（bya）在丘伊體裡變為一筆下繞回勾；寫本中常縮寫為 བྱུབ（bskungs yig）！',
  },
  {
    id: 'tc-03',
    tib: 'སྙིང་རྗེ',
    wylie: 'snying rje',
    lhasa: 'nyīng-je',
    tone: 'high',
    tier: 'buddhist_term',
    anatomy: { super: 'ས (s)', root: 'ཉ (ny)', vowel: 'ི (i)', suffix: 'ང (ng)' },
    glossZh: '悲心／大悲',
    glossEn: 'compassion',
    sanskritEq: 'karuṇā',
    paleographyNoteZh: '上加 ས（sa mgo）在無頭體緊貼 ཉ 頂部，gi gu（ི）則向右優雅揚起成細鉤。',
  },
  {
    id: 'tc-04',
    tib: 'ཤེས་རབ',
    wylie: 'shes rab',
    lhasa: 'shē-rap',
    tone: 'high',
    tier: 'buddhist_term',
    anatomy: { root: 'ཤ (sh)', vowel: 'ེ (e)', suffix: 'ས (s)' },
    glossZh: '般若／智慧',
    glossEn: 'wisdom, insight',
    sanskritEq: 'prajñā',
    paleographyNoteZh: '元音 ʼgreng bu（ེ）在烏梅與丘伊體中呈左向斜挑小翼。',
  },
  {
    id: 'tc-05',
    tib: 'ཆོས་ཉིད',
    wylie: 'chos nyid',
    lhasa: 'chö-nyi',
    tone: 'high',
    tier: 'buddhist_term',
    anatomy: { root: 'ཆ (ch)', vowel: 'ོ (o)', suffix: 'ས (s)' },
    glossZh: '法性／真如',
    glossEn: 'dharmatā, reality',
    sanskritEq: 'dharmatā',
    paleographyNoteZh: 'na ro（ོ）在丘伊體寫成飛鳥展翅狀，後加 ས 使拉薩音元音前移（o → ö）。',
  },
  {
    id: 'tc-06',
    tib: 'བསྒྲུབས',
    wylie: 'bsgrubs',
    lhasa: 'trūp',
    tone: 'high',
    tier: 'stacked',
    anatomy: { prefix: 'བ (b)', super: 'ས (s)', root: 'ག (g)', sub: 'ྲ (r)', vowel: 'ུ (u)', suffix: 'བ (b)', postSuffix: 'ས (s)' },
    glossZh: '修成／成就（過去時）',
    glossEn: 'accomplished (past stem of √sgrub)',
    sanskritEq: 'sādhita',
    paleographyNoteZh: '滿載七大構件的超級音節！前加 བ + 上加 ས + 基字 ག + 下加 ྲ + 元音 ུ + 後加 བ + 再後加 ས。',
  },
  {
    id: 'tc-07',
    tib: 'རྒྱལ་པོ',
    wylie: 'rgyal po',
    lhasa: 'gyäl-po',
    tone: 'low',
    tier: 'stacked',
    anatomy: { super: 'ར (r)', root: 'ག (g)', sub: 'ྱ (y)', suffix: 'ལ (l)' },
    glossZh: '國王',
    glossEn: 'king',
    sanskritEq: 'rāja / nṛpa',
    paleographyNoteZh: '對照梵語 nṛpa / rājan；注意後加 ལ 在丘伊體中的圓弧收尾。',
  },
  {
    id: 'tc-08',
    tib: 'སློབ་དཔོན',
    wylie: 'slob dpon',
    lhasa: 'lōp-pön',
    tone: 'high',
    tier: 'buddhist_term',
    anatomy: { super: 'ས (s)', root: 'ལ (l)', vowel: 'ོ (o)', suffix: 'བ (b)' },
    glossZh: '阿闍梨／軌範師',
    glossEn: 'master, ācārya',
    sanskritEq: 'ācārya',
    paleographyNoteZh: '第二音節 དཔོན 前加 ད 與基字 པ 連寫時，無頭體需靠字距辨別基字位置。',
  },
  {
    id: 'tc-09',
    tib: 'བཀའ་བརྒྱུད',
    wylie: 'bkaʼ brgyud',
    lhasa: 'kā-gyü',
    tone: 'high',
    tier: 'stacked',
    anatomy: { prefix: 'བ (b)', super: 'ར (r)', root: 'ག (g)', sub: 'ྱ (y)', vowel: 'ུ (u)', suffix: 'ད (d)' },
    glossZh: '口耳傳承／噶舉派',
    glossEn: 'oral lineage (Kagyü)',
    paleographyNoteZh: 'ཞབས་ཀྱུ（u 附標）掛於下加 ྱ 底部，在長腳烏梅體（Tshugs ring）中形成極為優美的垂尾。',
  },
  {
    id: 'tc-10',
    tib: 'མྱི་མྱེད',
    wylie: 'myi myed',
    lhasa: 'mi me (Old Tib.)',
    tone: 'low',
    tier: 'old_tibetan',
    anatomy: { root: 'མ (m)', sub: 'ྱ (y)', vowel: 'ི / ེ' },
    glossZh: '古藏語正字：人／無（古典作 མི་ / མེད）',
    glossEn: 'Old Tibetan orthography for Classical mi / med',
    paleographyNoteZh: 'Bialek 2026 Ch. 5 核心古藏語特徵：唇音 མ 在前元音 i/e 之前保留腭化下加字 ྱ（ya btags）。',
  },
  {
    id: 'tc-11',
    tib: 'གྱུརད',
    wylie: 'gyurd',
    lhasa: 'gyur (Old Tib. da drag)',
    tone: 'low',
    tier: 'old_tibetan',
    anatomy: { root: 'ག (g)', sub: 'ྱ (y)', vowel: 'ུ (u)', suffix: 'ར (r)', postSuffix: 'ད (da drag)' },
    glossZh: '古藏語再次後加字 da drag（古典作 གྱུར）',
    glossEn: 'became (Old Tibetan with archaic post-suffix -d)',
    paleographyNoteZh: '古藏語在 n/r/l 韻尾後保留再次後加字 ད（da drag），決定其後格助詞與終結詞選用 ཏོ / ཏེ / ཀྱི（而非古典的 རོ / རེ）。',
  },
  {
    id: 'tc-12',
    tib: 'བསྐུངས་ཡིག · ཐམས་ཅད',
    wylie: 'thams cad (→ thad)',
    lhasa: 'thām-ce',
    tone: 'high',
    tier: 'contraction',
    anatomy: { root: 'ཐ (th)', suffix: 'མ (m)', postSuffix: 'ས (s)' },
    glossZh: '一切（寫本高頻縮寫：ཐམས་ཅད → ཐད）',
    glossEn: 'all, every (scribal contraction: thad)',
    sanskritEq: 'sarva',
    expandedForm: 'ཐམས་ཅད (thams cad) ⟹ 寫本常縮寫為 ཐད (thad)',
    paleographyNoteZh: '閱讀烏梅體與丘伊體寫本必備技能：取首音節聲母＋尾音節韻尾合併，例如 ཐམས་ཅད 縮成 ཐད、རིན་པོ་ཆེ 縮成 རིནཆེ。',
  },
];

export const SCRIBAL_CONTRACTIONS = [
  { short: 'ཐད', full: 'ཐམས་ཅད', wylie: 'thams cad', zh: '一切（梵 sarva）' },
  { short: 'བྱུབ', full: 'བྱང་ཆུབ', wylie: 'byang chub', zh: '菩提（梵 bodhi）' },
  { short: 'སེམསཅན', full: 'སེམས་ཅན', wylie: 'sems can', zh: '有情／眾生（梵 sattva）' },
  { short: 'རིནཆེ', full: 'རིན་པོ་ཆེ', wylie: 'rin po che', zh: '珍寶／仁波切（梵 ratna）' },
  { short: 'ཐུགསརྗེ', full: 'ཐུགས་རྗེ', wylie: 'thugs rje', zh: '大悲（敬語，梵 karuṇā）' },
  { short: 'སངསརྒྱས', full: 'སངས་རྒྱས', wylie: 'sangs rgyas', zh: '佛陀（梵 buddha）' },
  { short: 'དཀོནམཆོག', full: 'དཀོན་མཆོག', wylie: 'dkon mchog', zh: '三寶（梵 ratna）' },
  { short: 'ཡེཤེས', full: 'ཡེ་ཤེས', wylie: 'ye shes', zh: '智慧（梵 jñāna）' },
];

export const TIBETAN_PRACTICE_PASSAGES = [
  {
    id: 'tp-1',
    titleZh: '妙音天女禮讚頌（對照北塔《梵語入門》卷首梵藏偈）',
    source: '北塔《梵語入門》p.2',
    tibetan: 'གདོང་བཞི་གདོང་གི་པད་ཚལ་གྱི། །ངང་པའི་བུ་མོ་ཐམས་ཅད་དཀར། །དབྱངས་ཅན་མ་ནི་ཁོ་བོ་ཡི། །ཡིད་ལ་རིང་དུ་གནས་པར་ཤོག །',
    wylie: 'gdong bzhi gdong gi pad tshal gyi / ngang paʼi bu mo thams cad dkar / dbyangs can ma ni kho bo yi / yid la ring du gnas par shog /',
    translationZh: '「四面（梵天）面龐蓮苑之，純白鵝女妙音母，願恆長住於吾心。」',
  },
  {
    id: 'tp-2',
    titleZh: '古典藏語經典名句（四法印核心偈）',
    source: '古典佛典 · Bialek 2022 句型對照',
    tibetan: 'འདུས་བྱས་ཐམས་ཅད་མི་རྟག་པ། །ཟག་བཅས་ཐམས་ཅད་སྡུག་བསྔལ་བ། །ཆོས་རྣམས་ཐམས་ཅད་སྟོང་ཞིང་བདག་མེད་པ། །མྱ་ངན་ལས་འདས་པ་ནི་ཞི་བའོ། །',
    wylie: 'ʼdus byas thams cad mi rtag pa / zag bcas thams cad sdug bsngal ba / chos rnams thams cad stong zhing bdag med pa / mya ngan las ʼdas pa ni zhi baʼo /',
    translationZh: '「諸行無常，有漏皆苦，諸法空無我，涅槃寂靜。」',
  },
  {
    id: 'tp-3',
    titleZh: '古藏語吐蕃正字對照例句（Bialek 2026 古正字練習）',
    source: 'Old Literary Tibetan 示範（myi / da drag）',
    tibetan: 'བཙན་པོ་ཁྲི་སྲོང་ལྡེ་བརྩན་གྱྀ་ཞ་སྔ་ནས། །དམ་པའི་ཆོས་མྱི་འགྱུར་བར་གྱུརད། །',
    wylie: 'btsan po khri srong lde brtsan gyI zha snga nas / dam paʼi chos myi ʼgyur bar gyurd /',
    translationZh: '「於贊普赤松德贊尊前，正法永成不變。」（留意反寫 gi gu `གྱྀ`、`myi` 與 `gyurd`）',
  },
];
