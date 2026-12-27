/**
 * Colloquial Standard Tibetan Vocabulary (Units 1–15), Situational Dialogues (Units 1–15),
 * and Spoken (ཁ་སྐད kha skad) vs. Classical Literary-Only (ཡིག་སྐད yig skad) Register Guide.
 * Strictly ordered by Jonathan Samuels, "Colloquial Tibetan" (Routledge, 2014) Units 1–15,
 * enriched with Nicolas Tournadre & Sangda Dorje, "Manual of Standard Tibetan" (2005).
 */

export type SpokenRegister = 'colloquial_only' | 'spoken_honorific' | 'both';

export interface SpokenVocabItem {
  id: string;
  unitId: string;
  unitNum: number;
  tib: string;
  wylie: string;
  lhasa: string;
  zh: string;
  pos: string;
  register: SpokenRegister;
  /** Explicitly contrasts classical literary-only counterparts so learners never mix registers */
  literaryNote?: string;
}

export interface SpokenDialogueLine {
  speaker: string;
  tib: string;
  wylie: string;
  lhasa: string;
  zh: string;
  highlightWords?: Array<{ tib: string; lhasa: string; zh: string }>;
}

export interface SpokenDialogueUnit {
  unitId: string;
  unitNum: number;
  titleZh: string;
  titleTib: string;
  sceneZh: string;
  sourceRef: string;
  lines: SpokenDialogueLine[];
}

export interface SpokenVsLiteraryTrap {
  id: string;
  category: '疑問詞' | '代詞與虛詞' | '核心名詞' | '常用動詞' | '副詞與連詞';
  meaningZh: string;
  spokenTib: string;
  spokenLhasa: string;
  literaryTib: string;
  literaryWylie: string;
  warningZh: string;
}

export const SPOKEN_VS_LITERARY_TRAPS: SpokenVsLiteraryTrap[] = [
  { id: 'tr-01', category: '疑問詞', meaningZh: '什麼', spokenTib: 'ག་རེ', spokenLhasa: 'kha-re', literaryTib: 'ཅི / གང', literaryWylie: 'ci / gang', warningZh: '日常發問一律說 ག་རེ (ga re)；ཅི (ci) 幾乎只見於古書與佛經！' },
  { id: 'tr-02', category: '疑問詞', meaningZh: '哪裡', spokenTib: 'ག་པར', spokenLhasa: 'kha-par', literaryTib: 'གང་དུ / གང་ན', literaryWylie: 'gang du / gang na', warningZh: '問地點必用 ག་པར (ga par) 或 ག་སར，不說書面 གང་དུ。' },
  { id: 'tr-03', category: '疑問詞', meaningZh: '多少', spokenTib: 'ག་ཚོད', spokenLhasa: 'kha-tshö', literaryTib: 'དུ / ཇི་ཙམ', literaryWylie: 'du / ji tsam', warningZh: '問價格、年齡、幾點全用 ག་ཚོད (ga tshod)！' },
  { id: 'tr-04', category: '疑問詞', meaningZh: '怎麼／如何', spokenTib: 'ག་འདྲས', spokenLhasa: 'khan-drä', literaryTib: 'ཇི་ལྟར', literaryWylie: 'ji ltar', warningZh: '口語必用 ག་འདྲས (ga ʼdras)，ཇི་ལྟར 是純書面語。' },
  { id: 'tr-05', category: '疑問詞', meaningZh: '為什麼', spokenTib: 'ག་རེ་བྱས་ནས', spokenLhasa: 'kha-re chä-nä', literaryTib: 'ཅིའི་ཕྱིར / གང་གི་ཕྱིར', literaryWylie: 'ciʼi phyir', warningZh: '口語說 ག་རེ་བྱས་ནས 或 གང་ཡིན་ཟེར་ན，勿說書面 ཅིའི་ཕྱིར。' },
  { id: 'tr-06', category: '代詞與虛詞', meaningZh: '我', spokenTib: 'ང', spokenLhasa: 'nga', literaryTib: 'བདག / ཁོ་བོ', literaryWylie: 'bdag / kho bo', warningZh: '拉薩口語第一人稱永遠是 ང (nga)；བདག 僅用於古典文獻與佛典發願。' },
  { id: 'tr-07', category: '代詞與虛詞', meaningZh: '您／你', spokenTib: 'ཁྱེད་རང / རང', spokenLhasa: 'khyê-rang / rang', literaryTib: 'ཁྱོད', literaryWylie: 'khyod', warningZh: '口語敬稱用 ཁྱེད་རང，熟人用 རང；單說 ཁྱོད 在口語略顯生硬或不禮貌。' },
  { id: 'tr-08', category: '代詞與虛詞', meaningZh: '複數標記（們）', spokenTib: 'ཚོ', spokenLhasa: 'tsho', literaryTib: 'རྣམས / དག', literaryWylie: 'rnams / dag', warningZh: '口語複數只用 ཚོ（ང་ཚོ 我們、དེབ་ཚོ 這些書）；རྣམས/དག 是純書面複數！' },
  { id: 'tr-09', category: '代詞與虛詞', meaningZh: '是（客觀）', spokenTib: 'རེད / མ་རེད', spokenLhasa: 're / ma-re', literaryTib: 'ཡིན་ནོ / མ་ཡིན་ནོ', literaryWylie: 'yin no / ma yin no', warningZh: '古典藏語沒有 རེད！現代口語說第三人稱與客觀事實必用 རེད。' },
  { id: 'tr-10', category: '代詞與虛詞', meaningZh: '處所／向格助詞', spokenTib: 'ལ (萬用)', spokenLhasa: 'la', literaryTib: 'ན / ཏུ / དུ / སུ / -ར', literaryWylie: 'na / la don', warningZh: '口語處所、領有、方向幾乎一律簡化為 ལ (la)！' },
  { id: 'tr-11', category: '代詞與虛詞', meaningZh: '事物名物化（…的東西）', spokenTib: 'ཡག', spokenLhasa: 'yak', literaryTib: 'བྱ་བ / རྒྱུ / པ', literaryWylie: 'bya ba / rgyu', warningZh: 'ཟ་ཡག（吃的）、འཐུང་ཡག（喝的）是純口語結構，古典文獻無 ཡག。' },
  { id: 'tr-12', category: '核心名詞', meaningZh: '飯菜／餐點', spokenTib: 'ཁ་ལག (敬 ཞལ་ལག)', spokenLhasa: 'khā-lak / shä-lak', literaryTib: 'ཟས / བཟའ་བ', literaryWylie: 'zas / bzaʼ ba', warningZh: '點餐或問「吃飯沒」必用 ཁ་ལག (kha lag)，不說書面 ཟས。' },
  { id: 'tr-13', category: '核心名詞', meaningZh: '書本', spokenTib: 'དེབ (敬 ཕྱག་དེབ)', spokenLhasa: 'thep / chak-thep', literaryTib: 'གླེགས་བམ / དཔེ་ཆ', literaryWylie: 'glegs bam / dpe cha', warningZh: '現代裝訂書叫 དེབ，藏式長條經函叫 དཔེ་ཆ；གླེགས་བམ 多用於古籍經卷。' },
  { id: 'tr-14', category: '核心名詞', meaningZh: '時間／點鐘', spokenTib: 'དུས་ཚོད / ཆུ་ཚོད', spokenLhasa: 'thü-tshö / chū-tshö', literaryTib: 'དུས / ཚེ', literaryWylie: 'dus / tshe', warningZh: '問「有沒有時間」用 དུས་ཚོད，問「幾點鐘」用 ཆུ་ཚོད。' },
  { id: 'tr-15', category: '核心名詞', meaningZh: '衣服', spokenTib: 'དུག་སློག (敬 ན་བཟའ)', spokenLhasa: 'thuk-lok / nam-za', literaryTib: 'གོས / ན་བཟའ', literaryWylie: 'gos', warningZh: '口語日常衣物用 དུག་སློག（或 གྱོན་ཆས），單字 གོས 偏書面。' },
  { id: 'tr-16', category: '核心名詞', meaningZh: '房子／家', spokenTib: 'ཁང་པ / ནང', spokenLhasa: 'khāng-pa / nang', literaryTib: 'ཁྱིམ / གནས', literaryWylie: 'khyim / gnas', warningZh: '口語「回家」說 ནང་ལ་འགྲོ 或 ཁང་པ་ལ་འགྲོ，勿說書面 ཁྱིམ་དུ་འགྲོ。' },
  { id: 'tr-17', category: '核心名詞', meaningZh: '話語／語言', spokenTib: 'སྐད་ཆ', spokenLhasa: 'kä-cha', literaryTib: 'གཏམ / ངག', literaryWylie: 'gtam / ngag', warningZh: '聊天、講話一律用 སྐད་ཆ (skad cha)；གཏམ / ངག 屬書面雅語。' },
  { id: 'tr-18', category: '核心名詞', meaningZh: '藏醫／醫生', spokenTib: 'ཨེམ་ཆི', spokenLhasa: 'ēm-chi', literaryTib: 'སྨན་པ', literaryWylie: 'sman pa', warningZh: '拉薩口語看醫生常呼 ཨེམ་ཆི་ལགས；སྨན་པ 偏書面與正式。' },
  { id: 'tr-19', category: '常用動詞', meaningZh: '說／講', spokenTib: 'བཤད / ཟེར (敬 གསུངས)', spokenLhasa: 'shä / ser / sung', literaryTib: 'སྨྲ / བརྗོད', literaryWylie: 'smra / brjod', warningZh: '口語談話用 བཤད、轉述用 ཟེར；སྨྲ (smra) 純屬古典書面動詞！' },
  { id: 'tr-20', category: '常用動詞', meaningZh: '明白／聽懂', spokenTib: 'ཧ་གོ', spokenLhasa: 'hā-kho', literaryTib: 'རྟོགས / ཁོང་དུ་ཆུད', literaryWylie: 'rtogs / khong du chud', warningZh: '「你聽懂了嗎？」必問 ཧ་གོ་སོང་ངས；རྟོགས 是佛典「證悟」專用書面詞。' },
  { id: 'tr-21', category: '常用動詞', meaningZh: '給（平輩）', spokenTib: 'སྤྲད (敬 གནང / 謙 ཕུལ)', spokenLhasa: 'ṭä / nāng / phü', literaryTib: 'བྱིན / སྩོལ', literaryWylie: 'byin / stsol', warningZh: '口語普通「給」用 སྤྲད (sprad)；བྱིན (byin) 是古典藏語常用過去幹。' },
  { id: 'tr-22', category: '常用動詞', meaningZh: '做（複合輕動詞）', spokenTib: 'བྱེད / རྒྱག', spokenLhasa: 'che / gyag', literaryTib: 'བགྱི / མཛད', literaryWylie: 'bgyi / mdzad', warningZh: '口語大量名詞靠 རྒྱག 構成動詞（如 ཉོ་ཆ་རྒྱག 購物、ཁ་པར་རྒྱག 打電話）。' },
  { id: 'tr-23', category: '副詞與連詞', meaningZh: '非常／很', spokenTib: 'ཞེ་དྲགས / དཔེ', spokenLhasa: 'she-ṭak / pē', literaryTib: 'ཤིན་ཏུ / རབ་ཏུ', literaryWylie: 'shin tu / rab tu', warningZh: '拉薩口語最道地的「非常」是 Adj + ཞེ་དྲགས；ཤིན་ཏུ 幾乎只出現在書面！' },
  { id: 'tr-24', category: '副詞與連詞', meaningZh: '因為', spokenTib: 'ཙང', spokenLhasa: 'tsang', literaryTib: 'པས / བས / ཕྱིར', literaryWylie: 'pas / bas / phyir', warningZh: '口語接小句末必用 ཙང (tsang)，如 དུས་ཚོད་མེད་ཙང「因為沒時間」。' },
  { id: 'tr-25', category: '副詞與連詞', meaningZh: '現在', spokenTib: 'ད་ལྟ', spokenLhasa: 'than-da', literaryTib: 'དེང་སང / ད་ལྟ', literaryWylie: 'da lta', warningZh: '口語讀出浮動鼻音 than-da！' },
  { id: 'tr-26', category: '副詞與連詞', meaningZh: '一點點', spokenTib: 'ཏོག་ཙམ', spokenLhasa: 'tok-tsam', literaryTib: 'ཅུང་ཟད', literaryWylie: 'cung zad', warningZh: '口語說「請便宜一點」用 ཏོག་ཙམ；ཅུང་ཟད 是古典書面語。' },
];

export const SPOKEN_VOCAB_ITEMS: SpokenVocabItem[] = [
  // Unit 1
  { id: 'sv-01-1', unitId: 'bo-lh-u01', unitNum: 1, tib: 'བོད་སྐད', wylie: 'bod skad', lhasa: 'phö-kä', zh: '藏語', pos: '名詞', register: 'both' },
  { id: 'sv-01-2', unitId: 'bo-lh-u01', unitNum: 1, tib: 'ཁ་སྐད', wylie: 'kha skad', lhasa: 'khā-kä', zh: '口語', pos: '名詞', register: 'both' },
  { id: 'sv-01-3', unitId: 'bo-lh-u01', unitNum: 1, tib: 'ཡིག་སྐད', wylie: 'yig skad', lhasa: 'yik-kä', zh: '書面語', pos: '名詞', register: 'both' },
  { id: 'sv-01-4', unitId: 'bo-lh-u01', unitNum: 1, tib: 'ལྷ་ས', wylie: 'lha sa', lhasa: 'lhā-sa', zh: '拉薩', pos: '地名', register: 'both' },
  { id: 'sv-01-5', unitId: 'bo-lh-u01', unitNum: 1, tib: 'ཟླ་བ', wylie: 'zla ba', lhasa: 'da-wa', zh: '月亮；月份', pos: '名詞', register: 'both' },
  { id: 'sv-01-6', unitId: 'bo-lh-u01', unitNum: 1, tib: 'དབུས', wylie: 'dbus', lhasa: 'ü', zh: '衛藏／中央', pos: '名詞', register: 'both' },
  { id: 'sv-01-7', unitId: 'bo-lh-u01', unitNum: 1, tib: 'བོད་པ', wylie: 'bod pa', lhasa: 'phö-pa', zh: '藏族人', pos: '名詞', register: 'both' },
  { id: 'sv-01-8', unitId: 'bo-lh-u01', unitNum: 1, tib: 'རི་བོ', wylie: 'ri bo', lhasa: 'ri-wo', zh: '山', pos: '名詞', register: 'both' },

  // Unit 2
  { id: 'sv-02-1', unitId: 'bo-lh-u02', unitNum: 2, tib: 'བཀྲ་ཤིས་བདེ་ལེགས', wylie: 'bkra shis bde legs', lhasa: 'ṭāshi dele', zh: '扎西德勒（你好／吉祥如意）', pos: '問候語', register: 'both' },
  { id: 'sv-02-2', unitId: 'bo-lh-u02', unitNum: 2, tib: 'བདེ་པོ', wylie: 'bde po', lhasa: 'te-po', zh: '好、健康、舒適', pos: '形容詞', register: 'colloquial_only', literaryNote: '古典書面語作 བདེ་བ (bde ba)' },
  { id: 'sv-02-3', unitId: 'bo-lh-u02', unitNum: 2, tib: 'ང', wylie: 'nga', lhasa: 'nga', zh: '我', pos: '代詞', register: 'colloquial_only', literaryNote: '古典書面常用 བདག (bdag)，口語不用' },
  { id: 'sv-02-4', unitId: 'bo-lh-u02', unitNum: 2, tib: 'ཁྱེད་རང', wylie: 'khyed rang', lhasa: 'khyê-rang', zh: '您（禮貌第二人稱）', pos: '代詞', register: 'spoken_honorific', literaryNote: '古典書面作 ཁྱོད (khyod)' },
  { id: 'sv-02-5', unitId: 'bo-lh-u02', unitNum: 2, tib: 'ཁོང', wylie: 'khong', lhasa: 'khōng', zh: '他／她（敬稱）', pos: '代詞', register: 'spoken_honorific', literaryNote: '古典書面多用 དེ (de)' },
  { id: 'sv-02-6', unitId: 'bo-lh-u02', unitNum: 2, tib: 'ཡིན / མིན', wylie: 'yin / min', lhasa: 'yin / men', zh: '是／不是（自我示證）', pos: '繫詞', register: 'both' },
  { id: 'sv-02-7', unitId: 'bo-lh-u02', unitNum: 2, tib: 'རེད / མ་རེད', wylie: 'red / ma red', lhasa: 're / ma-re', zh: '是／不是（客觀事實）', pos: '繫詞', register: 'colloquial_only', literaryNote: '純口語繫詞！古典藏文完全沒有 རེད' },
  { id: 'sv-02-8', unitId: 'bo-lh-u02', unitNum: 2, tib: 'ལགས', wylie: 'lags', lhasa: 'lā', zh: '敬語應答詞／稱呼尾（先生・女士）', pos: '敬詞', register: 'spoken_honorific' },
  { id: 'sv-02-9', unitId: 'bo-lh-u02', unitNum: 2, tib: 'དགེ་རྒན', wylie: 'dge rgan', lhasa: 'gen-gän', zh: '老師', pos: '名詞', register: 'both' },
  { id: 'sv-02-10', unitId: 'bo-lh-u02', unitNum: 2, tib: 'སློབ་ཕྲུག', wylie: 'slob phrug', lhasa: 'lōp-ṭuk', zh: '學生', pos: '名詞', register: 'colloquial_only', literaryNote: '古典佛典常用 སློབ་མ (slob ma)' },

  // Unit 3
  { id: 'sv-03-1', unitId: 'bo-lh-u03', unitNum: 3, tib: 'ག་ནས', wylie: 'ga nas', lhasa: 'kha-nä', zh: '從哪裡', pos: '疑問詞', register: 'colloquial_only', literaryNote: '古典書面作 གང་ནས (gang nas)' },
  { id: 'sv-03-2', unitId: 'bo-lh-u03', unitNum: 3, tib: 'ག་ཚོད', wylie: 'ga tshod', lhasa: 'kha-tshö', zh: '多少／幾歲', pos: '疑問詞', register: 'colloquial_only', literaryNote: '古典書面作 དུ / ཇི་ཙམ' },
  { id: 'sv-03-3', unitId: 'bo-lh-u03', unitNum: 3, tib: 'མིང (敬 མཚན)', wylie: 'ming / mtshan', lhasa: 'ming / tshän', zh: '名字（敬：尊名）', pos: '名詞', register: 'both' },
  { id: 'sv-03-4', unitId: 'bo-lh-u03', unitNum: 3, tib: 'དགུང་ལོ', wylie: 'dgung lo', lhasa: 'gung-lo', zh: '年齡（敬語）', pos: '名詞', register: 'spoken_honorific', literaryNote: '普通語作 ལོ (lo)' },
  { id: 'sv-03-5', unitId: 'bo-lh-u03', unitNum: 3, tib: 'ལུང་པ', wylie: 'lung pa', lhasa: 'lung-pa', zh: '家鄉、地區、國家', pos: '名詞', register: 'colloquial_only', literaryNote: '書面「國家」常用 རྒྱལ་ཁབ / ཡུལ' },
  { id: 'sv-03-6', unitId: 'bo-lh-u03', unitNum: 3, tib: 'ང་ཚོ', wylie: 'nga tsho', lhasa: 'ngan-tsho', zh: '我們', pos: '代詞', register: 'colloquial_only', literaryNote: '書面語用 བདག་ཅག / ངེད་རྣམས' },
  { id: 'sv-03-7', unitId: 'bo-lh-u03', unitNum: 3, tib: 'གཟའ་ཟླ་བ', wylie: 'gzaʼ zla ba', lhasa: 'za da-wa', zh: '星期一', pos: '時間詞', register: 'both' },
  { id: 'sv-03-8', unitId: 'bo-lh-u03', unitNum: 3, tib: 'གཟའ་ཉི་མ', wylie: 'gzaʼ nyi ma', lhasa: 'za nyi-ma', zh: '星期日', pos: '時間詞', register: 'both' },

  // Unit 4
  { id: 'sv-04-1', unitId: 'bo-lh-u04', unitNum: 4, tib: 'ག་པར', wylie: 'ga par', lhasa: 'kha-par', zh: '在哪裡', pos: '疑問詞', register: 'colloquial_only', literaryNote: '古典書面作 གང་དུ / གང་ན' },
  { id: 'sv-04-2', unitId: 'bo-lh-u04', unitNum: 4, tib: 'ཡོད / མེད', wylie: 'yod / med', lhasa: 'yö / me', zh: '有／在（自我領屬）', pos: '存在動詞', register: 'both' },
  { id: 'sv-04-3', unitId: 'bo-lh-u04', unitNum: 4, tib: 'འདུག / མི་འདུག', wylie: 'ʼdug / mi ʼdug', lhasa: 'du / min-du', zh: '有／在（親眼目擊感官）', pos: '存在動詞', register: 'colloquial_only', literaryNote: '古典藏語中 འདུག 主要是實義動詞「坐／留」' },
  { id: 'sv-04-4', unitId: 'bo-lh-u04', unitNum: 4, tib: 'ཡོད་རེད', wylie: 'yod red', lhasa: 'yo-re', zh: '有／存在（客觀普遍常識）', pos: '存在動詞', register: 'colloquial_only', literaryNote: '純現代口語示證複合繫詞' },
  { id: 'sv-04-5', unitId: 'bo-lh-u04', unitNum: 4, tib: 'སྒང་ལ', wylie: 'sgang la', lhasa: 'gang-la', zh: '在……上面', pos: '方位詞', register: 'colloquial_only', literaryNote: '古典書面語多作 སྟེང་དུ / སྟེང་ན' },
  { id: 'sv-04-6', unitId: 'bo-lh-u04', unitNum: 4, tib: 'འཁྲིས་ལ', wylie: 'ʼkhris la', lhasa: 'ṭhī-la', zh: '在……旁邊', pos: '方位詞', register: 'colloquial_only', literaryNote: '古典書面語作 དྲུང་དུ / འགྲམ་དུ' },
  { id: 'sv-04-7', unitId: 'bo-lh-u04', unitNum: 4, tib: 'པ་ལགས / ཨ་མ་ལགས', wylie: 'pa lags / a ma lags', lhasa: 'pā-la / āma-la', zh: '爸爸／媽媽', pos: '家庭稱謂', register: 'colloquial_only', literaryNote: '古典書面作 ཕ / མ（敬：ཡབ / ཡུམ）' },
  { id: 'sv-04-8', unitId: 'bo-lh-u04', unitNum: 4, tib: 'དེབ', wylie: 'deb', lhasa: 'thep', zh: '書本', pos: '名詞', register: 'colloquial_only', literaryNote: '敬語 ཕྱག་དེབ；古典書面作 གླེགས་བམ' },

  // Unit 5
  { id: 'sv-05-1', unitId: 'bo-lh-u05', unitNum: 5, tib: 'མགྲོན་ཁང', wylie: 'mgron khang', lhasa: 'drön-khang', zh: '旅舍、賓館', pos: '名詞', register: 'both' },
  { id: 'sv-05-2', unitId: 'bo-lh-u05', unitNum: 5, tib: 'ཁང་མིག', wylie: 'khang mig', lhasa: 'khāng-mik', zh: '房間', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-05-3', unitId: 'bo-lh-u05', unitNum: 5, tib: 'རོགས་གནང', wylie: 'rogs gnang', lhasa: 'ro-nang', zh: '請您（禮貌請求後綴）', pos: '禮貌助詞', register: 'spoken_honorific' },
  { id: 'sv-05-4', unitId: 'bo-lh-u05', unitNum: 5, tib: 'ག་ལེར་ཕེབས', wylie: 'ga ler phebs', lhasa: 'kha-le phep', zh: '再見（對離開者說：慢走）', pos: '道別語', register: 'spoken_honorific' },
  { id: 'sv-05-5', unitId: 'bo-lh-u05', unitNum: 5, tib: 'ག་ལེར་བཞུགས', wylie: 'ga ler bzhugs', lhasa: 'kha-le shuk', zh: '再見（對留下者說：留步）', pos: '道別語', register: 'spoken_honorific' },
  { id: 'sv-05-6', unitId: 'bo-lh-u05', unitNum: 5, tib: 'ཡག་པོ', wylie: 'yag po', lhasa: 'yak-po', zh: '好的、漂亮的', pos: '形容詞', register: 'colloquial_only', literaryNote: '古典書面常作 བཟང་པོ / ལེགས་པ' },
  { id: 'sv-05-7', unitId: 'bo-lh-u05', unitNum: 5, tib: 'གཙང་མ', wylie: 'gtsang ma', lhasa: 'tsāng-ma', zh: '乾淨的', pos: '形容詞', register: 'both' },
  { id: 'sv-05-8', unitId: 'bo-lh-u05', unitNum: 5, tib: 'ཆེ་ཤོས', wylie: 'che shos', lhasa: 'chē-shö', zh: '最大的（最高級）', pos: '形容詞', register: 'both' },

  // Unit 6
  { id: 'sv-06-1', unitId: 'bo-lh-u06', unitNum: 6, tib: 'དགའ་པོ', wylie: 'dgaʼ po', lhasa: 'ga-po', zh: '喜歡', pos: '形容詞', register: 'colloquial_only', literaryNote: '古典書面作 དགའ་བ (dgaʼ ba)' },
  { id: 'sv-06-2', unitId: 'bo-lh-u06', unitNum: 6, tib: 'ཞེ་དྲགས', wylie: 'zhe drags', lhasa: 'she-ṭak', zh: '非常、很（置於形容詞後）', pos: '副詞', register: 'colloquial_only', literaryNote: '純口語高頻副詞！書面作 ཤིན་ཏུ' },
  { id: 'sv-06-3', unitId: 'bo-lh-u06', unitNum: 6, tib: 'ཞིམ་པོ', wylie: 'zhim po', lhasa: 'shim-po', zh: '好吃的、美味的', pos: '形容詞', register: 'colloquial_only' },
  { id: 'sv-06-4', unitId: 'bo-lh-u06', unitNum: 6, tib: 'སྐྱིད་པོ', wylie: 'skyid po', lhasa: 'kyī-po', zh: '愉快、舒心', pos: '形容詞', register: 'colloquial_only' },
  { id: 'sv-06-5', unitId: 'bo-lh-u06', unitNum: 6, tib: 'ཏོག་ཙམ', wylie: 'tog tsam', lhasa: 'tōk-tsam', zh: '一點點、稍微', pos: '副詞', register: 'colloquial_only', literaryNote: '古典書面作 ཅུང་ཟད (cung zad)' },
  { id: 'sv-06-6', unitId: 'bo-lh-u06', unitNum: 6, tib: 'དཔེ་ཡག་པོ', wylie: 'dpe yag po', lhasa: 'pē yak-po', zh: '超級棒、好極了', pos: '短語', register: 'colloquial_only' },

  // Unit 7
  { id: 'sv-07-1', unitId: 'bo-lh-u07', unitNum: 7, tib: 'ཇ་ཁང', wylie: 'ja khang', lhasa: 'cha-khang', zh: '茶館', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-07-2', unitId: 'bo-lh-u07', unitNum: 7, tib: 'སྐད་ཆ་བཤད', wylie: 'skad cha bshad', lhasa: 'kä-cha shä', zh: '說話、聊天', pos: '動詞短語', register: 'colloquial_only', literaryNote: '古典書面作 གཏམ་སྨྲ' },
  { id: 'sv-07-3', unitId: 'bo-lh-u07', unitNum: 7, tib: 'ཁ་སང', wylie: 'kha sang', lhasa: 'khā-sang', zh: '昨天', pos: '時間詞', register: 'colloquial_only', literaryNote: '古典書面作 མདངས / ཁ་རྩང' },
  { id: 'sv-07-4', unitId: 'bo-lh-u07', unitNum: 7, tib: 'དེ་རིང', wylie: 'de ring', lhasa: 'the-ring', zh: '今天', pos: '時間詞', register: 'both' },
  { id: 'sv-07-5', unitId: 'bo-lh-u07', unitNum: 7, tib: 'གྲོགས་པོ', wylie: 'grogs po', lhasa: 'ṭhok-po', zh: '朋友', pos: '名詞', register: 'both' },
  { id: 'sv-07-6', unitId: 'bo-lh-u07', unitNum: 7, tib: 'ཕྱིན་པ་ཡིན', wylie: 'phyin pa yin', lhasa: 'chīn-pa yin', zh: '（我）去了', pos: '動詞過去式', register: 'colloquial_only', literaryNote: '書面作 ཕྱིན་ཏོ / སོང་ངོ' },
  { id: 'sv-07-7', unitId: 'bo-lh-u07', unitNum: 7, tib: 'བཟས་པ་ཡིན', wylie: 'bzas pa yin', lhasa: 'sä-pa yin', zh: '（我）吃了', pos: '動詞過去式', register: 'colloquial_only' },

  // Unit 8
  { id: 'sv-08-1', unitId: 'bo-lh-u08', unitNum: 8, tib: 'ཆུ་ཚོད', wylie: 'chu tshod', lhasa: 'chū-tshö', zh: '點鐘、小時、手錶', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-08-2', unitId: 'bo-lh-u08', unitNum: 8, tib: 'དུས་ཚོད', wylie: 'dus tshod', lhasa: 'thü-tshö', zh: '時間（空閒時間）', pos: '名詞', register: 'colloquial_only', literaryNote: '書面多單用 དུས' },
  { id: 'sv-08-3', unitId: 'bo-lh-u08', unitNum: 8, tib: 'སང་ཉིན', wylie: 'sang nyin', lhasa: 'sāng-nyi', zh: '明天', pos: '時間詞', register: 'colloquial_only', literaryNote: '古典書面作 སང་ / ནངས་པར' },
  { id: 'sv-08-4', unitId: 'bo-lh-u08', unitNum: 8, tib: 'ད་ལྟ', wylie: 'da lta', lhasa: 'than-da', zh: '現在', pos: '時間詞', register: 'both' },
  { id: 'sv-08-5', unitId: 'bo-lh-u08', unitNum: 8, tib: 'ཁ་པར་རྒྱག', wylie: 'kha par rgyag', lhasa: 'khā-par gyag', zh: '打電話（敬：ཞལ་པར་གནང）', pos: '動詞短語', register: 'colloquial_only' },
  { id: 'sv-08-6', unitId: 'bo-lh-u08', unitNum: 8, tib: 'ཙང', wylie: 'tsang', lhasa: 'tsang', zh: '因為（置句尾）', pos: '連詞', register: 'colloquial_only', literaryNote: '純口語因果連詞！書面必用 པས/བས' },
  { id: 'sv-08-7', unitId: 'bo-lh-u08', unitNum: 8, tib: 'ལས་ཀ', wylie: 'las ka', lhasa: 'lä-ka', zh: '工作、事情（敬：ཕྱག་ལས）', pos: '名詞', register: 'colloquial_only' },

  // Unit 9
  { id: 'sv-09-1', unitId: 'bo-lh-u09', unitNum: 9, tib: 'ཁ་ལག', wylie: 'kha lag', lhasa: 'khā-lak', zh: '飯菜、餐點（敬：ཞལ་ལག）', pos: '名詞', register: 'colloquial_only', literaryNote: '古典書面作 ཟས (zas)' },
  { id: 'sv-09-2', unitId: 'bo-lh-u09', unitNum: 9, tib: 'ཟ་ཁང', wylie: 'za khang', lhasa: 'sa-khang', zh: '餐館', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-09-3', unitId: 'bo-lh-u09', unitNum: 9, tib: 'བོད་ཇ', wylie: 'bod ja', lhasa: 'phö-cha', zh: '酥油茶', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-09-4', unitId: 'bo-lh-u09', unitNum: 9, tib: 'ཇ་མངར་མོ', wylie: 'ja mngar mo', lhasa: 'cha ngār-mo', zh: '甜茶', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-09-5', unitId: 'bo-lh-u09', unitNum: 9, tib: 'མོག་མོག', wylie: 'mog mog', lhasa: 'mo-mo', zh: '藏式包子／蒸餃', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-09-6', unitId: 'bo-lh-u09', unitNum: 9, tib: 'ཐུག་པ', wylie: 'thug pa', lhasa: 'thūk-pa', zh: '藏麵、麵湯', pos: '名詞', register: 'both' },
  { id: 'sv-09-7', unitId: 'bo-lh-u09', unitNum: 9, tib: 'རྩམ་པ', wylie: 'rtsam pa', lhasa: 'tsām-pa', zh: '糌粑（炒青稞粉）', pos: '名詞', register: 'both' },
  { id: 'sv-09-8', unitId: 'bo-lh-u09', unitNum: 9, tib: 'དགོས', wylie: 'dgos', lhasa: 'gö', zh: '需要、想要', pos: '能願動詞', register: 'both' },

  // Unit 10
  { id: 'sv-10-1', unitId: 'bo-lh-u10', unitNum: 10, tib: 'ཉོ་ཆ་རྒྱག', wylie: 'nyo cha rgyag', lhasa: 'nyo-cha gyag', zh: '購物、買東西', pos: '動詞短語', register: 'colloquial_only' },
  { id: 'sv-10-2', unitId: 'bo-lh-u10', unitNum: 10, tib: 'ཁྲོམ', wylie: 'khrom', lhasa: 'ṭhōm', zh: '市場、集市', pos: '名詞', register: 'both' },
  { id: 'sv-10-3', unitId: 'bo-lh-u10', unitNum: 10, tib: 'གོང་ཆེན་པོ', wylie: 'gong chen po', lhasa: 'khong chēn-po', zh: '昂貴（便宜：ཁེ་པོ khe-po）', pos: '形容詞', register: 'colloquial_only' },
  { id: 'sv-10-4', unitId: 'bo-lh-u10', unitNum: 10, tib: 'གོང་གཅོག', wylie: 'gong gcog', lhasa: 'khong cōk', zh: '降價、打折', pos: '動詞短語', register: 'colloquial_only' },
  { id: 'sv-10-5', unitId: 'bo-lh-u10', unitNum: 10, tib: 'སྒོར་མོ', wylie: 'sgor mo', lhasa: 'gor-mo', zh: '元、塊錢', pos: '量詞', register: 'colloquial_only' },
  { id: 'sv-10-6', unitId: 'bo-lh-u10', unitNum: 10, tib: 'དུག་སློག', wylie: 'dug slog', lhasa: 'thuk-lok', zh: '衣服（敬：ན་བཟའ）', pos: '名詞', register: 'colloquial_only', literaryNote: '古典書面語多作 གོས (gos)' },
  { id: 'sv-10-7', unitId: 'bo-lh-u10', unitNum: 10, tib: 'མ་གཏོགས', wylie: 'ma gtogs', lhasa: 'ma-tok', zh: '除了……之外（配否定＝只有）', pos: '副詞', register: 'both' },

  // Unit 11
  { id: 'sv-11-1', unitId: 'bo-lh-u11', unitNum: 11, tib: 'ཨེམ་ཆི', wylie: 'em chi', lhasa: 'ēm-chi', zh: '醫生、藏醫', pos: '名詞', register: 'colloquial_only', literaryNote: '書面正式詞作 སྨན་པ' },
  { id: 'sv-11-2', unitId: 'bo-lh-u11', unitNum: 11, tib: 'སྨན་ཁང', wylie: 'sman khang', lhasa: 'män-khang', zh: '醫院、診所', pos: '名詞', register: 'both' },
  { id: 'sv-11-3', unitId: 'bo-lh-u11', unitNum: 11, tib: 'མགོ་ན', wylie: 'mgo na', lhasa: 'go na', zh: '頭痛', pos: '非自主動詞', register: 'colloquial_only' },
  { id: 'sv-11-4', unitId: 'bo-lh-u11', unitNum: 11, tib: 'ཆམ་པ་ཕོག', wylie: 'cham pa phog', lhasa: 'chām-pa phōk', zh: '感冒', pos: '非自主動詞', register: 'colloquial_only' },
  { id: 'sv-11-5', unitId: 'bo-lh-u11', unitNum: 11, tib: 'གྲོད་ཁོག', wylie: 'grod khog', lhasa: 'ṭhö-khok', zh: '肚子、胃', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-11-6', unitId: 'bo-lh-u11', unitNum: 11, tib: 'བྱུང', wylie: 'byung', lhasa: 'chung', zh: '（對我／非自主親歷的）過去助動詞', pos: '示證助動詞', register: 'colloquial_only', literaryNote: '古典書面為實義動詞「生起／出現」' },
  { id: 'sv-11-7', unitId: 'bo-lh-u11', unitNum: 11, tib: 'སྨན', wylie: 'sman', lhasa: 'män', zh: '藥（敬：གསོལ་སྨན）', pos: '名詞', register: 'both' },

  // Unit 12
  { id: 'sv-12-1', unitId: 'bo-lh-u12', unitNum: 12, tib: 'འགྲུལ་སྐྱོད', wylie: 'ʼgrul skyod', lhasa: 'drü-kyö', zh: '旅行、出行', pos: '名詞', register: 'both' },
  { id: 'sv-12-2', unitId: 'bo-lh-u12', unitNum: 12, tib: 'གནམ་གཤིས', wylie: 'gnam gshis', lhasa: 'nām-shi', zh: '天氣', pos: '名詞', register: 'colloquial_only' },
  { id: 'sv-12-3', unitId: 'bo-lh-u12', unitNum: 12, tib: 'ཆར་པ / གངས', wylie: 'char pa / gangs', lhasa: 'chār-pa / khang', zh: '雨／雪', pos: '名詞', register: 'both' },
  { id: 'sv-12-4', unitId: 'bo-lh-u12', unitNum: 12, tib: 'པ་འདྲ / ས་རེད', wylie: 'pa ʼdra / sa red', lhasa: 'pa-dra / sa-re', zh: '好像／大概會（推測語氣）', pos: '示證助詞', register: 'colloquial_only' },
  { id: 'sv-12-5', unitId: 'bo-lh-u12', unitNum: 12, tib: 'ཐུབ / ཤེས / ཆོག', wylie: 'thub / shes / chog', lhasa: 'thūp / shē / chōk', zh: '能（能力）／會（技能）／可以（許可）', pos: '能願動詞', register: 'both' },
  { id: 'sv-12-6', unitId: 'bo-lh-u12', unitNum: 12, tib: 'ག་འདྲས', wylie: 'ga ʼdras', lhasa: 'khan-drä', zh: '怎麼、如何', pos: '疑問詞', register: 'colloquial_only', literaryNote: '古典書面作 ཇི་ལྟར (ji ltar)' },

  // Unit 13
  { id: 'sv-13-1', unitId: 'bo-lh-u13', unitNum: 13, tib: 'ག་རེ', wylie: 'ga re', lhasa: 'kha-re', zh: '什麼', pos: '疑問詞', register: 'colloquial_only', literaryNote: '古典書面作 ཅི (ci)' },
  { id: 'sv-13-2', unitId: 'bo-lh-u13', unitNum: 13, tib: 'ཟེར / ཟ', wylie: 'zer / za', lhasa: 'ser / sa', zh: '說；聽說（傳聞助詞）', pos: '動詞／示證', register: 'colloquial_only', literaryNote: '古典書面引語用 ཅེས / ཞེས' },
  { id: 'sv-13-3', unitId: 'bo-lh-u13', unitNum: 13, tib: 'ཧ་གོ', wylie: 'ha go', lhasa: 'hā-kho', zh: '明白、聽懂', pos: '動詞', register: 'colloquial_only', literaryNote: '書面作 རྟོགས / ཤེས' },
  { id: 'sv-13-4', unitId: 'bo-lh-u13', unitNum: 13, tib: 'ཡག', wylie: 'yag', lhasa: 'yak', zh: '……的東西／工具（純口語名物化）', pos: '詞綴', register: 'colloquial_only', literaryNote: '古典藏語完全沒有此詞綴！' },
  { id: 'sv-13-5', unitId: 'bo-lh-u13', unitNum: 13, tib: 'མྱོང', wylie: 'myong', lhasa: 'nyong', zh: '曾經（經驗過去助動詞）', pos: '體標記', register: 'both' },
  { id: 'sv-13-6', unitId: 'bo-lh-u13', unitNum: 13, tib: 'བཞག', wylie: 'bzhag', lhasa: 'sha', zh: '（憑結果痕跡推斷）已經……了', pos: '示證助動詞', register: 'colloquial_only' },

  // Unit 14
  { id: 'sv-14-1', unitId: 'bo-lh-u14', unitNum: 14, tib: 'ཕེབས', wylie: 'phebs', lhasa: 'phēp', zh: '去、來、蒞臨（敬語）', pos: '敬語動詞', register: 'spoken_honorific' },
  { id: 'sv-14-2', unitId: 'bo-lh-u14', unitNum: 14, tib: 'བཞེས', wylie: 'bzhes', lhasa: 'she', zh: '吃、喝、買、接受（敬語）', pos: '敬語動詞', register: 'spoken_honorific' },
  { id: 'sv-14-3', unitId: 'bo-lh-u14', unitNum: 14, tib: 'གནང', wylie: 'gnang', lhasa: 'nāng', zh: '賜予、做（萬能敬語輕動詞）', pos: '敬語動詞', register: 'spoken_honorific' },
  { id: 'sv-14-4', unitId: 'bo-lh-u14', unitNum: 14, tib: 'གསུངས', wylie: 'gsungs', lhasa: 'sūng', zh: '說、開示（敬語）', pos: '敬語動詞', register: 'spoken_honorific' },
  { id: 'sv-14-5', unitId: 'bo-lh-u14', unitNum: 14, tib: 'ཞུ / ཕུལ', wylie: 'zhu / phul', lhasa: 'shu / phü', zh: '稟告請求／敬獻供養（謙語）', pos: '謙語動詞', register: 'spoken_honorific' },
  { id: 'sv-14-6', unitId: 'bo-lh-u14', unitNum: 14, tib: 'ཐུགས་རྗེ་ཆེ', wylie: 'thugs rje che', lhasa: 'thūk-je-che', zh: '謝謝（大悲垂念）', pos: '禮貌用語', register: 'spoken_honorific' },
  { id: 'sv-14-7', unitId: 'bo-lh-u14', unitNum: 14, tib: 'སྔོན་ལ / རྗེས་ལ', wylie: 'sngon la / rjes la', lhasa: 'ngön-la / je-la', zh: '在……之前／在……之後', pos: '時間連接詞', register: 'both' },

  // Unit 15
  { id: 'sv-15-1', unitId: 'bo-lh-u15', unitNum: 15, tib: 'ངའི་བསམ་པར', wylie: 'ngaʼi bsam par', lhasa: 'ngä sām-par', zh: '依我之見、我認為', pos: '觀點短語', register: 'both' },
  { id: 'sv-15-2', unitId: 'bo-lh-u15', unitNum: 15, tib: 'ཕྱོགས་གཞན་དག་ནས་བལྟས་ན', wylie: 'phyogs gzhan dag nas bltas na', lhasa: 'chōk shän-dak nä tä-na', zh: '從另一個角度來看', pos: '連接短語', register: 'both' },
  { id: 'sv-15-3', unitId: 'bo-lh-u15', unitNum: 15, tib: 'བསམ་གྱི་འདུག', wylie: 'bsam gyi ʼdug', lhasa: 'sām-gi du', zh: '（我）覺得、感覺', pos: '觀點動詞', register: 'colloquial_only' },
  { id: 'sv-15-4', unitId: 'bo-lh-u15', unitNum: 15, tib: 'འགྲིག་གི་རེད', wylie: 'ʼgrig gi red', lhasa: 'drik-gi re', zh: '可以、沒問題', pos: '日常表達', register: 'colloquial_only' },
  { id: 'sv-15-5', unitId: 'bo-lh-u15', unitNum: 15, tib: 'དགོངས་དག', wylie: 'dgongs dag', lhasa: 'gong-dak', zh: '對不起、不好意思', pos: '禮貌用語', register: 'spoken_honorific' },
  { id: 'sv-15-6', unitId: 'bo-lh-u15', unitNum: 15, tib: 'གང་ཡང་གནང་གི་མ་རེད', wylie: 'gang yang gnang gi ma red', lhasa: 'khe nāng-gi ma-re', zh: '沒關係、不客氣', pos: '禮貌用語', register: 'spoken_honorific' },
];

export const SPOKEN_DIALOGUES: SpokenDialogueUnit[] = [
  {
    unitId: 'bo-lh-u01',
    unitNum: 1,
    titleZh: '第 1 課示範：拉薩音與連讀變音基礎朗讀對照',
    titleTib: 'སྒྲ་གདངས་དང་སྦྱོར་ཀློག',
    sceneZh: '體驗單音節四調與雙音節連讀（浮動鼻音、詞尾 ba→wa、zl→da）',
    sourceRef: 'Samuels Unit 1 · Tournadre App. 1',
    lines: [
      { speaker: '練習 A', tib: 'བཀྲ་ཤིས་བདེ་ལེགས། བོད་སྐད་ཡག་པོ་འདུག', wylie: 'bkra shis bde legs / bod skad yag po ʼdug /', lhasa: 'ṭāshi dele / phö-kä yak-po du /', zh: '扎西德勒！藏語真好聽。' },
      { speaker: '練習 B', tib: 'ལྷ་ས་དང་དབུས་གཙང་ལ་ཟླ་བ་གསལ་པོ་འདུག', wylie: 'lha sa dang dbus gtsang la zla ba gsal po ʼdug /', lhasa: 'lhā-sa thang ü-tsang la da-wa sä-po du /', zh: '拉薩與衛藏的月亮好明亮。' },
    ],
  },
  {
    unitId: 'bo-lh-u02',
    unitNum: 2,
    titleZh: '第 2 課會話：初次見面問好與自我介紹',
    titleTib: 'བཀྲ་ཤིས་བདེ་ལེགས། བདེ་པོ་ཡིན་པས།',
    sceneZh: '扎西（བཀྲ་ཤིས）與卓瑪（སྒྲོལ་མ）見面互相問候並介紹身份',
    sourceRef: 'Samuels Unit 2 (p.21) · Tournadre L1–L2',
    lines: [
      { speaker: '扎西', tib: 'བཀྲ་ཤིས་བདེ་ལེགས། ཁྱེད་རང་བདེ་པོ་ཡིན་པས།', wylie: 'bkra shis bde legs / khyed rang bde po yin pas /', lhasa: 'ṭāshi dele / khyê-rang te-po yin-pä /', zh: '扎西德勒！您身體好嗎？' },
      { speaker: '卓瑪', tib: 'ལགས་ཡིན། ང་བདེ་པོ་ཡིན། ཁྱེད་རང་བདེ་པོ་ཡིན་པས།', wylie: 'lags yin / nga bde po yin / khyed rang bde po yin pas /', lhasa: 'lā yin / nga te-po yin / khyê-rang te-po yin-pä /', zh: '是的，我很好。您也好嗎？' },
      { speaker: '扎西', tib: 'ང་ཡང་བདེ་པོ་ཡིན། ཁྱེད་རང་དགེ་རྒན་ཡིན་པས།', wylie: 'nga yang bde po yin / khyed rang dge rgan yin pas /', lhasa: 'nga yang te-po yin / khyê-rang gen-gän yin-pä /', zh: '我也很好。請問您是老師嗎？' },
      { speaker: '卓瑪', tib: 'ལགས་མིན། ང་སློབ་ཕྲུག་ཡིན། ཁོང་དགེ་རྒན་རེད།', wylie: 'lags min / nga slob phrug yin / khong dge rgan red /', lhasa: 'lā men / nga lōp-ṭuk yin / khōng gen-gän re /', zh: '不是，我是學生。那位才是老師。' },
    ],
  },
  {
    unitId: 'bo-lh-u03',
    unitNum: 3,
    titleZh: '第 3 課會話：你從哪裡來？姓名、籍貫與星期',
    titleTib: 'ཁྱེད་རང་ག་ནས་ཡིན།',
    sceneZh: '在學校認識新朋友，互相詢問名字、出生地與今天星期幾',
    sourceRef: 'Samuels Unit 3 (p.34) · Tournadre L3–L4',
    lines: [
      { speaker: 'A', tib: 'ཁྱེད་རང་གི་མཚན་ལ་ག་རེ་ཞུ་གི་ཡོད།', wylie: 'khyed rang gi mtshan la ga re zhu gi yod /', lhasa: 'khyê-rang gi tshän-la kha-re shu-gi yö /', zh: '請問您貴姓大名？' },
      { speaker: 'B', tib: 'ངའི་མིང་ལ་བསྟན་འཛིན་ཟེར་གྱི་ཡོད། ཁྱེད་རང་ག་ནས་ཡིན།', wylie: 'ngaʼi ming la bstan ʼdzin zer gyi yod / khyed rang ga nas yin /', lhasa: 'ngä ming-la tän-dzin ser-gi yö / khyê-rang kha-nä yin /', zh: '我叫丹增。您是哪裡人？' },
      { speaker: 'A', tib: 'ང་ལྷ་ས་ནས་ཡིན། དེ་རིང་གཟའ་ག་རེ་རེད།', wylie: 'nga lha sa nas yin / de ring gzaʼ ga re red /', lhasa: 'nga lhā-sa nä yin / the-ring za kha-re re /', zh: '我是拉薩人。今天星期幾？' },
      { speaker: 'B', tib: 'དེ་རིང་གཟའ་ཟླ་བ་རེད།', wylie: 'de ring gzaʼ zla ba red /', lhasa: 'the-ring za da-wa re /', zh: '今天是星期一。' },
    ],
  },
  {
    unitId: 'bo-lh-u04',
    unitNum: 4,
    titleZh: '第 4 課會話：扎西在哪裡？位置、擁有與家庭',
    titleTib: 'བཀྲ་ཤིས་ག་པར་འདུག',
    sceneZh: '尋找扎西並聊聊家人與房間裡的物品',
    sourceRef: 'Samuels Unit 4 (p.47) · Tournadre L5–L6',
    lines: [
      { speaker: 'A', tib: 'བཀྲ་ཤིས་ག་པར་འདུག ཁོང་ཁང་པའི་ནང་ལ་འདུག་གས།', wylie: 'bkra shis ga par ʼdug / khong khang paʼi nang la ʼdug gas /', lhasa: 'ṭāshi kha-par du / khōng khāng-pä nang-la du-gä /', zh: '扎西在哪裡？他在屋子裡嗎？' },
      { speaker: 'B', tib: 'ལགས་མི་འདུག ཁོང་པ་ལགས་དང་ཨ་མ་ལགས་ཀྱི་འཁྲིས་ལ་འདུག', wylie: 'lags mi ʼdug / khong pa lags dang a ma lags kyi ʼkhris la ʼdug /', lhasa: 'lā min-du / khōng pā-la thang āma-la gi ṭhī-la du /', zh: '不在呢。他在爸爸和媽媽旁邊。' },
      { speaker: 'A', tib: 'ཁྱེད་རང་ལ་བོད་ཡིག་གི་དེབ་ཡོད་པས།', wylie: 'khyed rang la bod yig gi deb yod pas /', lhasa: 'khyê-rang la phö-yik gi thep yö-pä /', zh: '請問您有藏文書嗎？' },
      { speaker: 'B', tib: 'ལགས་ཡོད། ཅོག་ཙེའི་སྒང་ལ་དེབ་གསུམ་འདུག', wylie: 'lags yod / cog tseʼi sgang la deb gsum ʼdug /', lhasa: 'lā yö / cōk-tsä gang-la thep sūm du /', zh: '有的，你看桌上有三本書。' },
    ],
  },
  {
    unitId: 'bo-lh-u05',
    unitNum: 5,
    titleZh: '第 5 課會話：在拉薩旅舍訂房、比較與告別',
    titleTib: 'མགྲོན་ཁང་ལ་ཡོད་པ།',
    sceneZh: '旅客到旅舍看房、比較房間大小並禮貌道別',
    sourceRef: 'Samuels Unit 5 (p.62) · Tournadre L19',
    lines: [
      { speaker: '旅客', tib: 'དགོངས་དག མགྲོན་ཁང་འདི་ལ་ཁང་མིག་སྟོང་པ་ཡོད་པས།', wylie: 'dgongs dag / mgron khang ʼdi la khang mig stong pa yod pas /', lhasa: 'gong-dak / drön-khang di-la khāng-mik tōng-pa yö-pä /', zh: '不好意思，這家旅舍有空房間嗎？' },
      { speaker: '店主', tib: 'ལགས་ཡོད། ཁང་མིག་འདི་དེ་ལས་ཆེ་བ་དང་གཙང་མ་འདུག གཟིགས་རོགས་གནང་།', wylie: 'lags yod / khang mig ʼdi de las che ba dang gtsang ma ʼdug / gzigs rogs gnang /', lhasa: 'lā yö / khāng-mik di the-lä chē-wa thang tsāng-ma du / sik ro-nang /', zh: '有的！這間房比那間更大更乾淨，請您看看。' },
      { speaker: '旅客', tib: 'ཡག་པོ་ཞེ་དྲགས་འདུག ང་འདི་ཉར་གི་ཡིན། ཐུགས་རྗེ་ཆེ། ག་ལེར་བཞུགས།', wylie: 'yag po zhe drags ʼdug / nga ʼdi nyar gi yin / thugs rje che / ga ler bzhugs /', lhasa: 'yak-po she-ṭak du / nga di nyār-gi yin / thūk-je-che / kha-le shuk /', zh: '非常好！我就要這間。謝謝，請留步！' },
      { speaker: '店主', tib: 'ག་ལེར་ཕེབས།', wylie: 'ga ler phebs /', lhasa: 'kha-le phep /', zh: '您慢走！' },
    ],
  },
  {
    unitId: 'bo-lh-u06',
    unitNum: 6,
    titleZh: '第 6 課會話：喜歡與不喜歡（酥油茶與拉薩生活）',
    titleTib: 'དགའ་མི་དགའ།',
    sceneZh: '聊聊喜不喜歡喝酥油茶與在西藏生活的感受',
    sourceRef: 'Samuels Unit 6 (p.74) · Tournadre L5 & L9',
    lines: [
      { speaker: 'A', tib: 'ཁྱེད་རང་བོད་ཇ་ལ་དགའ་པོ་ཡོད་པས།', wylie: 'khyed rang bod ja la dgaʼ po yod pas /', lhasa: 'khyê-rang phö-cha la ga-po yö-pä /', zh: '您喜歡喝酥油茶嗎？' },
      { speaker: 'B', tib: 'ལགས་ཡོད། ཞིམ་པོ་ཞེ་དྲགས་འདུག ཡིན་ནའང་ཆང་ལ་དགའ་པོ་མེད།', wylie: 'lags yod / zhim po zhe drags ʼdug / yin naʼang chang la dgaʼ po med /', lhasa: 'lā yö / shim-po she-ṭak du / yin-näng chāng-la ga-po me /', zh: '喜歡，味道真香！不過我不喜歡青稞酒。' },
      { speaker: 'A', tib: 'ང་ལྷ་ས་ལ་ཡོད་དུས་སྐྱིད་པོ་ཞེ་དྲགས་འདུག', wylie: 'nga lha sa la yod dus skyid po zhe drags ʼdug /', lhasa: 'nga lhā-sa la yö-thü kyī-po she-ṭak du /', zh: '我在拉薩的時候覺得特別愉快！' },
    ],
  },
  {
    unitId: 'bo-lh-u07',
    unitNum: 7,
    titleZh: '第 7 課會話：茶館閒聊——昨天做了什麼？',
    titleTib: 'ཇ་ཁང་ལ་སྐད་ཆ་ཤོད་པ།',
    sceneZh: '兩位好友在拉薩甜茶館聊昨天的行程（作格與過去時實戰）',
    sourceRef: 'Samuels Unit 7 (p.89) · Tournadre L7–L8',
    lines: [
      { speaker: '朋友 A', tib: 'ཁ་སང་རང་ག་པར་ཕྱིན་པ། ག་རེ་བྱས་པ།', wylie: 'kha sang rang ga par phyin pa / ga re byas pa /', lhasa: 'khā-sang rang kha-par chīn-pa / kha-re chä-pa /', zh: '昨天你去哪裡了？做了些什麼？' },
      { speaker: '朋友 B', tib: 'ཁ་སང་ང་ཇ་ཁང་ལ་ཕྱིན་པ་ཡིན། ངས་གྲོགས་པོ་མཉམ་དུ་ཇ་མངར་མོ་བཏུངས་པ་ཡིན།', wylie: 'kha sang nga ja khang la phyin pa yin / ngas grogs po mnyam du ja mngar mo btungs pa yin /', lhasa: 'khā-sang nga cha-khang la chīn-pa yin / ngä ṭhok-po nyam-du cha ngār-mo tūng-pa yin /', zh: '昨天我去了茶館，和朋友一起喝了甜茶。' },
      { speaker: '朋友 A', tib: 'བཀྲ་ཤིས་ཡང་ཡོང་སོང་ངས།', wylie: 'bkra shis yang yong song ngas /', lhasa: 'ṭāshi yang yong-song-ngä /', zh: '扎西也來了嗎？' },
      { speaker: '朋友 B', tib: 'ལགས་ཡོང་སོང་། ཁོང་གིས་མོག་མོག་མང་པོ་བཟས་སོང་།', wylie: 'lags yong song / khong gis mog mog mang po bzas song /', lhasa: 'lā yong-song / khōng gi mo-mo mang-po sä-song /', zh: '來了呢，他吃了好多包子！' },
    ],
  },
  {
    unitId: 'bo-lh-u08',
    unitNum: 8,
    titleZh: '第 8 課會話：打電話約時間（進行時、未來時與「因為」）',
    titleTib: 'ཆུ་ཚོད་ག་ཚོད་ལ།',
    sceneZh: '打電話確認對方現在忙不忙，並約明天見面時間',
    sourceRef: 'Samuels Unit 8 (p.102) · Tournadre L8–L9',
    lines: [
      { speaker: 'A', tib: 'ཨ་ལོ། བཀྲ་ཤིས་ལགས། ད་ལྟ་ག་རེ་གནང་གི་ཡོད།', wylie: 'a lo / bkra shis lags / da lta ga re gnang gi yod /', lhasa: 'ā-lo / ṭāshi-la / than-da kha-re nāng-gi yö /', zh: '喂，扎西先生，您現在在做什麼？' },
      { speaker: 'B', tib: 'ང་ད་ལྟ་ལས་ཀ་བྱེད་ཀྱི་ཡོད། དེ་རིང་དུས་ཚོད་མེད་ཙང་སང་ཉིན་ཐུག་གི་ཡིན།', wylie: 'nga da lta las ka byed kyi yod / de ring dus tshod med tsang sang nyin thug gi yin /', lhasa: 'nga than-da lä-ka che-ki yö / the-ring thü-tshö me tsang sāng-nyi thūk-gi yin /', zh: '我現在正在工作。因為今天沒時間，我們明天見面吧！' },
      { speaker: 'A', tib: 'སང་ཉིན་ཆུ་ཚོད་ག་ཚོད་ལ་ཐུག་གི་ཡིན།', wylie: 'sang nyin chu tshod ga tshod la thug gi yin /', lhasa: 'sāng-nyi chū-tshö kha-tshö la thūk-gi yin /', zh: '明天幾點鐘見呢？' },
      { speaker: 'B', tib: 'ཆུ་ཚོད་གསུམ་པ་ལ་ཐུག་གི་ཡིན།', wylie: 'chu tshod gsum pa la thug gi yin /', lhasa: 'chū-tshö sūm-pa la thūk-gi yin /', zh: '三點鐘見！' },
    ],
  },
  {
    unitId: 'bo-lh-u09',
    unitNum: 9,
    titleZh: '第 9 課會話：在藏餐館點餐與連動句',
    titleTib: 'ཁ་ལག་དང་ཟ་ཁང་གི་སྐོར།',
    sceneZh: '進藏餐館點藏包、藏麵與酥油茶',
    sourceRef: 'Samuels Unit 9 (p.117) · Tournadre L8 & L15',
    lines: [
      { speaker: '服務員', tib: 'ཡར་ཕེབས། མར་བཞུགས། ཞལ་ལག་ག་རེ་མཆོད་ག', wylie: 'yar phebs / mar bzhugs / zhal lag ga re mchod ga /', lhasa: 'yar phep / mar shuk / shä-lak kha-re chö-ga /', zh: '請進！請坐！請問要點些什麼餐？' },
      { speaker: '客人', tib: 'ང་ལ་ཐུག་པ་གཅིག་དང་མོག་མོག་རྒྱ་མ་ཕྱེད་ཀ་དགོས། བོད་ཇ་གཅིག་ཀྱང་གནང་རོགས་གནང་།', wylie: 'nga la thug pa gcig dang mog mog rgya ma phyed ka dgos / bod ja gcig kyang gnang rogs gnang /', lhasa: 'nga-la thūk-pa cik thang mo-mo gya-ma chē-ka gö / phö-cha cik yang nāng ro-nang /', zh: '我要一碗麵湯和半斤藏包，也請給我一壺酥油茶。' },
      { speaker: '朋友', tib: 'ང་ཁ་ལག་བཟས་ནས་ཁྲོམ་ལ་འགྲོ་གི་ཡིན།', wylie: 'nga kha lag bzas nas khrom la ʼgro gi yin /', lhasa: 'nga khā-lak sä-nä ṭhōm-la dro-gi yin /', zh: '我吃完飯後要去逛市場。' },
    ],
  },
  {
    unitId: 'bo-lh-u10',
    unitNum: 10,
    titleZh: '第 10 課會話：在八廓街購物與議價',
    titleTib: 'ཉོ་ཆ་རྒྱག་པ།',
    sceneZh: '向攤販問價、嫌太貴殺價並主動承擔付錢',
    sourceRef: 'Samuels Unit 10 (p.131) · Tournadre L22–L23 (p.256)',
    lines: [
      { speaker: '顧客', tib: 'ཨ་ཅག་ལགས། ཀུ་ཤུ་ག་ཚོད་རེད།', wylie: 'a cag lags / ku shu ga tshod red /', lhasa: 'ā-cak-la / kū-shu kha-tshö re /', zh: '大姊您好，蘋果多少錢？' },
      { speaker: '攤販', tib: 'རྒྱ་མ་གཅིག་ལ་སྒོར་མོ་བཞི་རེད། ག་ཚོད་བཞེས་ག', wylie: 'rgya ma gcig la sgor mo bzhi red / ga tshod bzhes ga /', lhasa: 'gya-ma cik-la gor-mo shi re / kha-tshö she-ga /', zh: '四塊錢一斤。您要買多少？' },
      { speaker: '顧客', tib: 'གོང་ཆེ་དྲགས་འདུག ཏོག་ཙམ་གཅོག་རོགས་གནང་། ང་ལ་སྒོར་མོ་དྲུག་མ་གཏོགས་མེད།', wylie: 'gong che drags ʼdug / tog tsam gcog rogs gnang / nga la sgor mo drug ma gtogs med /', lhasa: 'khong chē-ṭak du / tōk-tsam cōk ro-nang / nga-la gor-mo ṭhuk ma-tok me /', zh: '太貴了，請便宜一點吧！我只有六塊錢。' },
      { speaker: '攤販', tib: 'འགྲིག་གི་རེད། རྒྱ་མ་གཉིས་ལ་སྒོར་མོ་དྲུག་གནང་རོགས་གནང་།', wylie: 'ʼgrig gi red / rgya ma gnyis la sgor mo drug gnang rogs gnang /', lhasa: 'drik-gi re / gya-ma nyi-la gor-mo ṭhuk nāng ro-nang /', zh: '好吧，兩斤您給六塊錢就行了！' },
    ],
  },
  {
    unitId: 'bo-lh-u11',
    unitNum: 11,
    titleZh: '第 11 課會話：身體不適去看藏醫（非自主 `བྱུང` 實戰）',
    titleTib: 'བདེ་པོ་མི་འདུག་གས།',
    sceneZh: '向藏醫描述頭痛感冒症狀並聽取醫囑',
    sourceRef: 'Samuels Unit 11 (p.147) · Tournadre L34–L35 (p.343)',
    lines: [
      { speaker: '藏醫', tib: 'བཀྲ་ཤིས་ལགས། སྐུ་གཟུགས་བདེ་པོ་མི་འདུག་གས། ག་པར་བསྙུང་གི་འདུག', wylie: 'bkra shis lags / sku gzugs bde po mi ʼdug gas / ga par bsnyung gi ʼdug /', lhasa: 'ṭāshi-la / kū-suk te-po min-du-gä / kha-par nyūng-gi du /', zh: '扎西先生，身體不舒服嗎？哪裡痛呢？' },
      { speaker: '病人', tib: 'ཁ་སང་ནས་ང་ཆམ་པ་ཕོག་བྱུང་། ངའི་མགོ་དང་གྲོད་ཁོག་ན་གི་འདུག', wylie: 'kha sang nas nga cham pa phog byung / ngaʼi mgo dang grod khog na gi ʼdug /', lhasa: 'khā-sang nä nga chām-pa phōk-chung / ngä go thang ṭhö-khok na-gi du /', zh: '從昨天起我感冒了，我的頭和肚子都在痛。' },
      { speaker: '藏醫', tib: 'སེམས་ཁྲལ་མ་གནང་། སྨན་འདི་ཉིན་ལྟར་བཞེས་དགོས་རེད།', wylie: 'sems khral ma gnang / sman ʼdi nyin ltar bzhes dgos red /', lhasa: 'sēm-ṭhä ma nāng / män di nyin-tar she gö-re /', zh: '別擔心，這藥必須每天按時服用。' },
    ],
  },
  {
    unitId: 'bo-lh-u12',
    unitNum: 12,
    titleZh: '第 12 課會話：高原旅行、天氣推測與條件句',
    titleTib: 'འགྲུལ་སྐྱོད་ཀྱི་སྐོར།',
    sceneZh: '出發去日喀則前討論天氣與交通許可',
    sourceRef: 'Samuels Unit 12 (p.163) · Tournadre L19 & L29',
    lines: [
      { speaker: 'A', tib: 'དེ་རིང་གནམ་གཤིས་ག་འདྲས་འདུག ཆར་པ་འབབ་ས་རེད་པས།', wylie: 'de ring gnam gshis ga ʼdras ʼdug / char pa ʼbab sa red pas /', lhasa: 'the-ring nām-shi khan-drä du / chār-pa bap sa-re-pä /', zh: '今天天氣怎麼樣？看來會下雨嗎？' },
      { speaker: 'B', tib: 'མཚན་ལ་གངས་བབས་བཞག གལ་ཏེ་ཆར་པ་བབས་ན་ང་ཚོ་སང་ཉིན་འགྲོ་གི་ཡིན།', wylie: 'mtshan la gangs babs bzhag / gal te char pa babs na nga tsho sang nyin ʼgro gi yin /', lhasa: 'tshän-la khang bap-sha / khä-te chār-pa bap-na ngan-tsho sāng-nyi dro-gi yin /', zh: '夜裡好像下過雪了。如果下雨的話，我們就明天再出發。' },
      { speaker: 'A', tib: 'དགོན་པའི་ནང་ལ་པར་བརྒྱབ་ཆོག་གི་རེད་པས།', wylie: 'dgon paʼi nang la par brgyab chog gi red pas /', lhasa: 'gön-pä nang-la pār gyap chōk-gi re-pä /', zh: '寺院裡面可以拍照嗎？' },
    ],
  },
  {
    unitId: 'bo-lh-u13',
    unitNum: 13,
    titleZh: '第 13 課會話：他說了什麼？轉述、關係從句與經驗',
    titleTib: 'ག་རེ་ཟེར།',
    sceneZh: '互相轉達老師的話，並詢問藏語詞彙怎麼說',
    sourceRef: 'Samuels Unit 13 (p.180) · Tournadre L20 & L32',
    lines: [
      { speaker: 'A', tib: 'དགེ་རྒན་གྱིས་ག་རེ་གསུངས་སོང་། རང་ཧ་གོ་བྱུང་ངས།', wylie: 'dge rgan gyis ga re gsungs song / rang ha go byung ngas /', lhasa: 'gen-gän gi kha-re sūng-song / rang hā-kho chung-ngä /', zh: '老師剛才說了什麼？你聽懂了嗎？' },
      { speaker: 'B', tib: 'ཁོང་གིས་སང་ཉིན་འཛིན་གྲྭ་མེད་ཟེར་གསུངས་སོང་། ཁོང་བོད་ལ་ཕེབས་མྱོང་ཟ།', wylie: 'khong gis sang nyin ʼdzin grwa med zer gsungs song / khong bod la phebs myong za /', lhasa: 'khōng gi sāng-nyi dzin-ṭha me ser sūng-song / khōng phö-la phep nyong sa /', zh: '他說「明天不上課」。聽說他以前去過西藏呢。' },
      { speaker: 'A', tib: 'འདི་ལ་བོད་སྐད་ནང་ག་རེ་ཟེར་གྱི་ཡོད་རེད། འདི་འབྲི་ཡག་རེད་པས།', wylie: 'ʼdi la bod skad nang ga re zer gyi yod red / ʼdi ʼbri yag red pas /', lhasa: 'di-la phö-kä nang kha-re ser-gi yo-re / di dri-yak re-pä /', zh: '這個在藏語裡叫什麼？這是寫字用的嗎？' },
    ],
  },
  {
    unitId: 'bo-lh-u14',
    unitNum: 14,
    titleZh: '第 14 課會話：拜見上師與完整敬語／謙語交際',
    titleTib: 'གུས་ཞབས་ཐོག',
    sceneZh: '以標準敬語與謙語拜訪仁波切並請示佛法問題',
    sourceRef: 'Samuels Unit 14 (p.197) · Tournadre L16–L22',
    lines: [
      { speaker: '弟子', tib: 'རིན་པོ་ཆེ་སྐུ་གཟུགས་བདེ་པོ་ཡིན་པས། ངས་ཞལ་ལག་མ་བཞེས་སྔོན་ལ་བཀའ་འདྲི་གཅིག་ཞུས་ན་འགྲིག་གི་རེད་པས།', wylie: 'rin po che sku gzugs bde po yin pas / ngas zhal lag ma bzhes sngon la bkaʼ ʼdri gcig zhus na ʼgrig gi red pas /', lhasa: 'rin-po-che kū-suk te-po yin-pä / ngä shä-lak ma she ngön-la kā-dri cik shü-na drik-gi re-pä /', zh: '仁波切法體安康嗎？在您用餐之前，我向您請教一個問題可以嗎？' },
      { speaker: '上師', tib: 'འགྲིག་གི་རེད། མར་བཞུགས་ནས་གསོལ་ཇ་བཞེས་དང་།', wylie: 'ʼgrig gi red / mar bzhugs nas gsol ja bzhes dang /', lhasa: 'drik-gi re / mar shuk-nä sö-cha she thang /', zh: '可以的，請坐下來喝點茶吧！' },
      { speaker: '弟子', tib: 'ཐུགས་རྗེ་ཆེ་གནང་། ངས་ཕྱག་དེབ་འདི་རིན་པོ་ཆེ་ལ་ཕུལ་གི་ཡིན།', wylie: 'thugs rje che gnang / ngas phyag deb ʼdi rin po che la phul gi yin /', lhasa: 'thūk-je-che nāng / ngä chāk-thep di rin-po-che la phü-gi yin /', zh: '非常感謝您！我要將這本書敬獻給仁波切。' },
    ],
  },
  {
    unitId: 'bo-lh-u15',
    unitNum: 15,
    titleZh: '第 15 課會話：換個角度談口語與古典書面語之別',
    titleTib: 'ཕྱོགས་གཞན་དག་ནས་བལྟས་ན……',
    sceneZh: '以自然流利的口語表達觀點，並比較口語與書面語',
    sourceRef: 'Samuels Unit 15 (p.216) · Tournadre Appendix 1 (p.395)',
    lines: [
      { speaker: 'A', tib: 'ངའི་བསམ་པར་བོད་སྐད་ཀྱི་ཁ་སྐད་དང་ཡིག་སྐད་ལ་ཁྱད་པར་ཆེན་པོ་འདུག', wylie: 'ngaʼi bsam par bod skad kyi kha skad dang yig skad la khyad par chen po ʼdug /', lhasa: 'ngä sām-par phö-kä gi khā-kä thang yik-kä la khyä-par chēn-po du /', zh: '在我看來，藏語的口語和書面語差別很大呢。' },
      { speaker: 'B', tib: 'ལགས་རེད། ཕྱོགས་གཞན་དག་ནས་བལྟས་ན་ཁ་སྐད་ཡག་པོ་ཤེས་ན་ཡིག་སྐད་སློབ་ཡག་ལའང་ཕན་གྱི་རེད་བསམ་གྱི་འདུག', wylie: 'lags red / phyogs gzhan dag nas bltas na kha skad yag po shes na yig skad slob yag laʼang phan gyi red bsam gyi ʼdug /', lhasa: 'lā re / chōk shän-dak nä tä-na khā-kä yak-po shē-na yik-kä lōp-yak la-ang phän-gi re sām-gi du /', zh: '是的；不過換個角度看，我覺得口語學好了，對學書面語也很有幫助！' },
    ],
  },
];
