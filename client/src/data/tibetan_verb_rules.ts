/**
 * Tibetan Verb Conjugation Taxonomy (7 Classes covering all 748 Inflected Verbs + Classical 4-Class Formula),
 * Historical Phonological Laws, Consonant Affix Functions & 10 Particle Attachment Rules.
 * Synthesizing 《藏語動詞的變位規律》、《古典藏語的動詞變位》 & 張濟川《藏語詞族研究》.
 */

export interface VerbConjugationClassSpec {
  id: string;
  majorGroup: string;
  code: string;
  formula: string;
  count: number;
  titleZh: string;
  ruleZh: string;
  examples: Array<{ tib: string; wylie: string; meaning: string; root: string }>;
}

export const VERB_SEVEN_CLASSES: VerbConjugationClassSpec[] = [
  {
    id: '1.1',
    majorGroup: '第一大類 · v—b—bs—os（共 436 詞）',
    code: '1.1',
    formula: '∅ — b- — b-...-s — -os',
    count: 80,
    titleZh: '1.1 標準加 b- / -s 類（含 r/l/s 上加字根）',
    ruleZh: '現在時無前加字，未來時加 b-，過去時加 b- 與 -s，命令式去前加、a→o 並加 -s（遇 d/n/r/l 韻尾不加 -s）。',
    examples: [
      { tib: 'སྒྲུབ · བསྒྲུབ · བསྒྲུབས · སྒྲུབས', wylie: 'sgrub - bsgrub - bsgrubs - sgrubs', meaning: '成就／修成', root: '√sgrub' },
      { tib: 'ལྟ · བལྟ · བལྟས · ལྟོས', wylie: 'lta - blta - bltas - ltos', meaning: '觀看／照顧', root: '√lta' },
      { tib: 'རྐུ · བརྐུ · བརྐུས · རྐུས', wylie: 'rku - brku - brkus - rkus', meaning: '偷竊', root: '√rku' },
    ],
  },
  {
    id: '1.2',
    majorGroup: '第一大類 · v—b—bs—os（共 436 詞）',
    code: '1.2',
    formula: '∅ — ∅ — -s — -os（b- 受阻脫落）',
    count: 159,
    titleZh: '1.2 前加字 b- 無法添加類（p/b/m 行、dr/ng/ny 或已有前加）',
    ruleZh: '凡詞根屬唇音（p/ph/b/m）、已有前加字（g/d/b/m/ʼ）或古禁配群（*bdr-, *bng-, *bny-），未來／過去時無法再加 b-，僅以過去／祈使後加 -s 及 a→o 區分！',
    examples: [
      { tib: 'སྨྲ · སྨྲ · སྨྲས · སྨྲོས', wylie: 'smra - smra - smras - smros', meaning: '說／宣說', root: '√smra' },
      { tib: 'སྤྱུག · སྤྱུག · སྤྱུགས · སྤྱུགས', wylie: 'spyug - spyug - spyugs - spyugs', meaning: '放逐', root: '√spyug' },
      { tib: 'གསུང · གསུང · གསུངས · གསུངས', wylie: 'gsung - gsung - gsungs - gsungs', meaning: '宣說〔敬〕', root: '√gsung' },
    ],
  },
  {
    id: '1.3',
    majorGroup: '第一大類 · v—b—bs—os（共 436 詞）',
    code: '1.3',
    formula: '∅ — b- — b- — -o（-s 受阻脫落）',
    count: 42,
    titleZh: '1.3 後加字 -s 無法添加類（d/n/r/l 韻尾禁配 *-ds/-ns/-rs/-ls）',
    ruleZh: '詞根尾音為 d / n / r / l 時，現代標準藏文不再書寫再後加字（古藏語原帶 da drag -d），故未來與過去同形（皆帶 b-），命令式以 a→o 區分。',
    examples: [
      { tib: 'སྟོན · བསྟན · བསྟན · སྟོན', wylie: 'ston - bstan - bstan - ston', meaning: '開示／教導', root: '√ston' },
      { tib: 'སྐྱེད · བསྐྱེད · བསྐྱེད · སྐྱེད', wylie: 'skyed - bskyed - bskyed - skyed', meaning: '生起〔之〕', root: '√skyed' },
    ],
  },
  {
    id: '1.4',
    majorGroup: '第一大類 · v—b—bs—os（共 436 詞）',
    code: '1.4',
    formula: 'a — a — a — o（b- 與 -s 雙受阻）',
    count: 26,
    titleZh: '1.4 僅靠命令式 a→o 變音區分類',
    ruleZh: '同時受唇音／已有前加與 d/n/r/l 韻尾限制，現／未／過三時同形，僅祈使式呈現元音 a → o 交替。',
    examples: [
      { tib: 'ཉལ · ཉལ · ཉལ · ཉོལ', wylie: 'nyal - nyal - nyal - nyol', meaning: '躺／睡', root: '√nyal' },
      { tib: 'གསན · གསན · གསན · གསོན', wylie: 'gsan - gsan - gsan - gson', meaning: '聆聽〔敬〕', root: '√gsan' },
    ],
  },
  {
    id: '1.5',
    majorGroup: '第一大類 · v—b—bs—os（共 436 詞）',
    code: '1.5',
    formula: 'ʼ-(送氣) — b-(不送氣) — b-...-s — (送氣)-os',
    count: 37,
    titleZh: '1.5 現在時前加 ʼ-（送氣分化）類',
    ruleZh: '核心語音分化律：清音 k/c/t/p/ts 在前加 ʼ- 後分化為送氣 kh/ch/th/ph/tsh（現在時），而在前加 b- 後保持不送氣（未來／過去時）；sh 在 ʼ- 後匯入 ch！',
    examples: [
      { tib: 'འཐུ · བཏུ · བཏུས · ཐུས', wylie: 'ʼthu - btu - btus - thus', meaning: '採集', root: '√tu' },
      { tib: 'འཆང · བཅང · བཅངས · ཆོངས', wylie: 'ʼchang - bcang - bcangs - chongs', meaning: '握持', root: '√cang' },
      { tib: 'འཆད · བཤད · བཤད · ཤོད', wylie: 'ʼchad - bshad - bshad - shod', meaning: '宣講（sh+ʼ→ch）', root: '√shad' },
    ],
  },
  {
    id: '1.6',
    majorGroup: '第一大類 · v—b—bs—os（共 436 詞）',
    code: '1.6',
    formula: 'o — b-a — b-a-s — o-s（o/a 元音交替）',
    count: 92,
    titleZh: '1.6 詞根 o ↔ a 交替類（含 *oo = [ɔ] 假說）',
    ruleZh: '現在與命令式帶圓唇元音 o，未來與過去時轉為開元音 a（如 slob→bslab→bslabs→slobs）；作者推測此類原詞根元音可能為中低後圓唇 *[ɔ]。',
    examples: [
      { tib: 'སློབ · བསླབ · བསླབས · སློབས', wylie: 'slob - bslab - bslabs - slobs', meaning: '學習／教授', root: '√slob' },
      { tib: 'ཀློག · བཀླག · བཀླགས · ཀློགས', wylie: 'klog - bklag - bklags - klogs', meaning: '朗讀／念誦', root: '√klog' },
      { tib: 'སྤོང · སྤང · སྤངས · སྤོངས', wylie: 'spong - spang - spangs - spongs', meaning: '斷除／捨棄', root: '√spong' },
    ],
  },
  {
    id: '2',
    majorGroup: '第二大類 · o—ba—bas—2os（共 78 詞）',
    code: '2',
    formula: 'ʼ-(送氣/o) — b-a — b-a-s — (送氣)os',
    count: 78,
    titleZh: '2. 圓唇 o-現在 × a-未過 × 送氣交替類',
    ruleZh: '結合了 1.5 的前加 ʼ- 送氣交替與 1.6 的 o/a 交替，是古典藏語最具辨識度的強變化他動詞群。',
    examples: [
      { tib: 'གཏོང · གཏང · བཏང · ཐོང', wylie: 'gtong - gtang - btang - thong', meaning: '送／布施／釋放', root: '√tong' },
      { tib: 'འཚོང · བཙང · བཙངས · ཚོངས', wylie: 'ʼtshong - btsang - btsangs - tshongs', meaning: '販賣', root: '√tsong' },
    ],
  },
  {
    id: '3',
    majorGroup: '第三大類 · 前後綴脫落（共 51 詞）',
    code: '3',
    formula: 'ʼ-(自動/非自主) — ∅ — ∅(-s)',
    count: 51,
    titleZh: '3. 自動／非自主動詞前後綴脫落類',
    ruleZh: '多為非自主自動詞（tha mi dad pa），無命令式，主要靠「現在有前加 ʼ-／過去脫落 ʼ-」或後加 -s 區分兩時。',
    examples: [
      { tib: 'འབབ · འབབ · བབས · བོབས', wylie: 'ʼbab - ʼbab - babs - bobs', meaning: '下降／落雨', root: '√bab' },
      { tib: 'འགྱུར · འགྱུར · གྱུར', wylie: 'ʼgyur - ʼgyur - gyur', meaning: '變成為', root: '√gyur' },
      { tib: 'འཆད · འཆད · ཆད', wylie: 'ʼchad - ʼchad - chad', meaning: '斷絕（自動）', root: '√chad' },
    ],
  },
  {
    id: '4',
    majorGroup: '第四大類 · v—v—(s)—(s)（共 63 詞）',
    code: '4',
    formula: 'ʼ- — ʼ- — ∅/s — ∅/s',
    count: 63,
    titleZh: '4. 現未保留 ʼ-、過祈簡化類',
    ruleZh: '現在時與未來時同形（保留 ʼ-），過去時脫落 ʼ- 或僅加 -s。',
    examples: [
      { tib: 'འགྲུབ · འགྲུབ · གྲུབ', wylie: 'ʼgrub - ʼgrub - grub', meaning: '成就（自動）', root: '√grub' },
      { tib: 'འཐོན · འཐོན · ཐོན', wylie: 'ʼthon - ʼthon - thon', meaning: '出來／出發', root: '√thon' },
    ],
  },
  {
    id: '5',
    majorGroup: '第五大類 · ed—b—bs—2os（共 24 詞）',
    code: '5',
    formula: '-ed(現在) — b-a — b-a-s — -os',
    count: 24,
    titleZh: '5. 現在時 -ed / -e 詞幹類（如 byed / ʼbyed / sbed）',
    ruleZh: '現在時詞幹帶特徵元音 e（常加 -d），未來與過去時回到詞根元音 a，祈使式變 o！超高頻詞 བྱེད (作) 即屬此類！',
    examples: [
      { tib: 'བྱེད · བྱ · བྱས · བྱོས', wylie: 'byed - bya - byas - byos', meaning: '作／行（佛典第一高頻）', root: '√bya' },
      { tib: 'འབྱེད · དབྱེ · ཕྱེ · ཕྱེས', wylie: 'ʼbyed - dbye - phye - phyes', meaning: '開啟／區分', root: '√bye' },
      { tib: 'སྦེད · སྦ · སྦས · སྦོས', wylie: 'sbed - sba - sbas - sbos', meaning: '隱藏／埋藏', root: '√sba' },
    ],
  },
  {
    id: '6',
    majorGroup: '第六大類 · v3—d/g3—b—2o（共 49 詞）',
    code: '6.1',
    formula: 'ʼ-(濁3列/e) — d/g-(濁3列) — b-(清1列) — (送氣2列)o',
    count: 49,
    titleZh: '6. 全四列清濁大輪換類（ʼgegs / ʼdzin / ʼbebs / ʼdebs）',
    ruleZh: '藏語形態學最精妙的「三列清濁輪換」：現在時帶 ʼ-＋第3列濁音（有時帶 e- 變音或 -s）；未來時換 d-/g-＋第3列濁音；過去時換 b-＋第1列清不送氣；命令式去前加轉第2列清送氣＋o！',
    examples: [
      { tib: 'འགེངས · དགང · བཀང · ཁོངས', wylie: 'ʼgengs - dgang - bkang - khongs', meaning: '裝滿／拉滿弓', root: '√kang' },
      { tib: 'འགེབས · དགབ · བཀབ · ཁོབས', wylie: 'ʼgebs - dgab - bkab - khobs', meaning: '遮蓋', root: '√kab' },
      { tib: 'འདེབས · གདབ · བཏབ · ཐོབ', wylie: 'ʼdebs - gdab - btab - thob', meaning: '播種／投擲／祈請', root: '√tab' },
      { tib: 'འཛིན · གཟུང · བཟུང · ཟུངས', wylie: 'ʼdzin - gzung - bzung - zungs', meaning: '執持（dz+g/b→z！）', root: '√dzin' },
    ],
  },
  {
    id: '7',
    majorGroup: '第七大類 · g- 現在與異幹互補（共 47 詞）',
    code: '7',
    formula: 'g- — g-/b- — b- — 2os / 異幹互補',
    count: 47,
    titleZh: '7. g- 前綴類與超高頻異幹互補動詞（如 ʼgro / song / phyin）',
    ruleZh: '包含現在時帶 g- 的特殊組（如 gcod-gcad-bcad-chod 砍斷），以及 6 個最重要的異幹互補動詞（如 འགྲོ-འགྲོ-ཕྱིན/སོང-སོང「去」、འོང-འོང-འོངས/བྱུང-ཤོག「來」）。',
    examples: [
      { tib: 'གཅོད · གཅད · བཅད · ཆོད', wylie: 'gcod - gcad - bcad - chod', meaning: '砍斷／決斷', root: '√cad' },
      { tib: 'འགྲོ · འགྲོ · ཕྱིན/སོང · སོང', wylie: 'ʼgro - ʼgro - phyin/song - song', meaning: '去（異幹互補）', root: '√ʼgro' },
      { tib: 'ཟ · བཟའ · བཟས · ཟོ', wylie: 'za - bzaʼ - bzas - zo', meaning: '吃', root: '√za' },
    ],
  },
];

export const HISTORICAL_SOUND_LAWS_VERBS = [
  {
    title: '① 顎化律（Palatalisation）',
    formula: 'ty > c · dy > j · ny · sy > sh · zy > zh',
    note: '古舌尖音加介音 -y- 演變為舌面前音，解釋了詞族與動詞內部的 t/c、d/j、s/sh、z/zh 交替。',
  },
  {
    title: '② 送氣音分化律（Aspiration Split）',
    formula: '無前加／m-／ʼ- → 送氣（kh/ch/th/ph/tsh） ｜ g-/d-/b-/r-/l-/s- → 保持清不送氣（k/c/t/p/ts）',
    note: '這條規律瞬間解釋了為何現在時帶 ʼ- 必寫送氣（ʼthu, ʼchang），過去時換 b- 必回不送氣（btus, bcangs）！',
  },
  {
    title: '③ 擦音與塞擦音重組（sh/z/zh ↔ ch/dz/j）',
    formula: 'sh/z/zh 前加 m-/ʼ-/r-/l- → 匯入 ch/dz/j ｜ ch/dz/j 前加 g-/b- → 匯入 sh/z/zh',
    note: '破解最讓人困惑的「怪異變位」：འཆད-བཤད (sh+ʼ→ch)、འཛིན-བཟུང (z+ʼ→dz)、འཇོག-བཞག (zh+ʼ→j) 其實完全合乎同一條語音律！',
  },
  {
    title: '④ 藏文禁配拼寫過濾器（Orthotactic Filters）',
    formula: '*b- + 唇音(p/ph/b/m) · *bdr- · *bng- · *bny- · *-ds/-ns/-rs/-ls 皆不寫出',
    note: '凡推導結果觸碰藏文正字法禁配，該詞綴便自動脫落——這正是 1.2 / 1.3 / 1.4 看似「少變化」的真正原因。',
  },
];

export interface AffixFunctionSpec {
  affix: string;
  tib: string;
  position: '前／上加字（前綴）' | '後加字（後綴）';
  functions: string;
  examples: string;
}

export const CONSONANT_AFFIX_FUNCTIONS: AffixFunctionSpec[] = [
  { affix: 's-', tib: 'ས-', position: '前／上加字（前綴）', functions: '核心使動／他動化前綴（將自動詞轉為使動詞）；亦構名詞', examples: 'འགྲུབ(成)→སྒྲུབ(修成) · གྲོལ(解脫)→སྒྲོལ(度脫) · སྐྱེ(生)→སྐྱེད(使生)' },
  { affix: 'ʼ- (v-)', tib: 'འ-', position: '前／上加字（前綴）', functions: '標記自動／不及物動詞，以及強變化他動詞的「現在時」標記', examples: 'འཆད(斷裂) vs གཅོད(砍斷) · འགེངས(現在) vs བཀང(過去)' },
  { affix: 'b-', tib: 'བ-', position: '前／上加字（前綴）', functions: '經典他動詞「過去時」與「未來時」核心前綴', examples: 'སྒྲུབ→བསྒྲུབ(未)→བསྒྲུབས(過) · ལྟ→བལྟ(未)→བལྟས(過)' },
  { affix: 'g- / d-', tib: 'ག- / ད-', position: '前／上加字（前綴）', functions: '第 6/7 類動詞之「未來時」或「現在時」前綴（互補分佈：唇／喉音多配 d-，齒／腭音多配 g-）', examples: 'དགང(滿·未) · དགབ(蓋·未) · གདབ(投·未) · གཟུང(持·未)' },
  { affix: 'r- / l-', tib: 'ར- / ལ-', position: '前／上加字（前綴）', functions: '古構詞前綴，見於部分他動詞、身體／自然詞根及與 s- 交替之同源詞', examples: 'རྟ(馬) · རྣ(耳) · ལྟ(看) · ལྡག(舔) · རྒལ(渡)' },
  { affix: 'm-', tib: 'མ-', position: '前／上加字（前綴）', functions: '古人體器官、親屬與靜態狀態名詞／自動詞前綴', examples: 'མགོ(頭) · མིག(眼) · མཐོ(高) · མངར(甜) · མཐོང(看見)' },
  { affix: '-s / -d', tib: '-ས / -ད', position: '後加字（後綴）', functions: '過去時與命令式核心後綴（-d 為古藏語 da drag，於 n/r/l 後保存於虛詞連聲中）；亦作他動使動後綴', examples: 'བྱས(作·過) · བྱོས(作·祈) · གྱུར(ད)+ཏོ · སྐྱེ→སྐྱེད(使生)' },
  { affix: '-n / -r / -g', tib: '-ན / -ར / -ག', position: '後加字（後綴）', functions: '古漢藏語名詞化與動作派生後綴（構具象名詞、處所或狀態詞族）', examples: 'རྒ(老)→རྒན(長老) · ཟ(吃)→ཟས/ཟན(食物) · གཅིག(一)→གཅིགས' },
];

export const TEN_PARTICLE_ATTACHMENT_RULES: Array<{
  num: number;
  nameZh: string;
  nameTib: string;
  rule: string;
}> = [
  { num: 1, nameZh: 'la 類詞（向／位／終點格）', nameTib: 'ལ་དོན (la don)', rule: 'g / b / da drag → ཏུ (tu)；s → སུ (su)；開音節 → -ར / རུ (-r / ru)；d / ng / m / n / l / r → དུ (du)' },
  { num: 2, nameZh: '待述詞（半終結副動詞）', nameTib: 'ལྷག་བཅས (lhag bcas)', rule: '唯獨 d → དེ (de)；s / n / r / l / da drag → ཏེ (te)；g / b / ng / m / 開音節 → སྟེ (ste)' },
  { num: 3, nameZh: '屬格助詞（領屬與定語）', nameTib: 'འབྲེལ་སྒྲ (ʼbrel sgra)', rule: 'g / ng → གི (gi)；d / b / s / da drag → ཀྱི (kyi)；m / n / r / l → གྱི (gyi)；開音節 → -འི / ཡི (-ʼi / yi)' },
  { num: 4, nameZh: '作格／具格助詞', nameTib: 'བྱེད་སྒྲ (byed sgra)', rule: '同屬格加 -s（གིས / ཀྱིས / གྱིས），開音節 → -ས / ཡིས (-s / yis)' },
  { num: 5, nameZh: '進行式助詞', nameTib: 'ད་ལྟ་གསལ་བྱེད', rule: '同屬格聲母配 -in（གིན / ཀྱིན / གྱིན），開音節 → གིན (gin)' },
  { num: 6, nameZh: '飾集詞（亦／雖然／即使）', nameTib: 'རྒྱན་སྡུད (rgyan sdud)', rule: 'g / d / b / s / da drag → ཀྱང (kyang)；ng / m / n / r / l → ཡང (yang)；開音節 → -འང / ཡང (-ʼang / yang)' },
  { num: 7, nameZh: 'zhing 類（伴隨／引語／不定）', nameTib: 'ཞིང་སོགས', rule: 'g / d / b / da drag → ཅིང / ཅེས / ཅིག；ng / m / n / r / l / 開音節 → ཞིང / ཞེས / ཞིག；s → ཤིང / ཞེས(無shes!) / ཤིག' },
  { num: 8, nameZh: '終結詞（陳述句末）', nameTib: 'རྫོགས་ཚིག (slar bsdu)', rule: '重複前字韻尾 + o（གོ ངོ དོ ནོ བོ མོ རོ ལོ སོ）；da drag → ཏོ (to)；開音節 → -འོ (-ʼo)' },
  { num: 9, nameZh: '離合詞（選擇／疑問）', nameTib: 'འབྱེད་སྡུད', rule: '重複前字韻尾 + am（གམ ངམ དམ...）；da drag → ཏམ (tam)；開音節 → -འམ (-ʼam)' },
  { num: 10, nameZh: '本體詞（名詞化詞綴）', nameTib: 'བདག་སྒྲ (pa / ba)', rule: 'g / d / b / s / m / n / da drag → པ (pa)；ng / r / l / 開音節 → བ (ba)（口語與構詞有慣用例外）' },
];
