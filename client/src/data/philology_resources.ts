export type ResourceCategoryId =
  | 'dictionaries'
  | 'texts'
  | 'manuscripts'
  | 'art'
  | 'tools'
  | 'history'
  | 'buddhism'
  | 'portals';

export type ResourceLanguageTag =
  | '梵語'
  | '藏語'
  | '古藏語'
  | '巴利語'
  | '犍陀羅語'
  | '漢譯佛典'
  | '印歐語'
  | '佛學綜合';

export type BuiltInToolLink =
  | 'translit'
  | 'chandas'
  | 'corpus'
  | 'ie_comparative'
  | 'verbinator'
  | 'tibetan_lexicon'
  | 'reader_columbia'
  | 'reader_ubc';

export interface PhilologyResource {
  id: string;
  category: ResourceCategoryId;
  titleZh: string;
  titleEn?: string;
  url: string;
  /** Original 2020 URL from the Medium guide if upgraded to a modern HTTPS canonical URL */
  legacyUrl?: string;
  descriptionZh: string;
  languages: ResourceLanguageTag[];
  /** true = verbatim entry from 《梵学、藏学及佛教学在线资源小导航》; false = Prakriyā modern extension */
  fromMediumGuide: boolean;
  /** Optional 1-click shortcut to Prakriyā's built-in offline equivalent */
  builtInTool?: {
    target: BuiltInToolLink;
    labelZh: string;
  };
}

export const RESOURCE_CATEGORIES: Array<{
  id: ResourceCategoryId;
  numZh: string;
  labelZh: string;
  subtitleZh: string;
  color: string;
}> = [
  {
    id: 'dictionaries',
    numZh: '一',
    labelZh: '字典辭書',
    subtitleZh: '梵語、藏語、巴利語、犍陀羅語與佛混梵權威電子辭典',
    color: 'var(--accent)',
  },
  {
    id: 'texts',
    numZh: '二',
    labelZh: '文本語料',
    subtitleZh: '電子大藏經、多語對讀、GRETIL、TITUS、DCS 與 BDRC 原典庫',
    color: 'var(--emerald)',
  },
  {
    id: 'manuscripts',
    numZh: '三',
    labelZh: '寫本圖像',
    subtitleZh: '東大、劍橋、北大梵文寫本數位館藏與 OTDO 敦煌古藏文寫本',
    color: '#a78bfa',
  },
  {
    id: 'art',
    numZh: '四',
    labelZh: '藝術圖像',
    subtitleZh: '喜馬拉雅藝術資源（HAR）與唐卡本尊名號檢索',
    color: '#f59e0b',
  },
  {
    id: 'tools',
    numZh: '五',
    labelZh: '輸入法與文本處理',
    subtitleZh: 'IAST / Wylie 轉寫、INRIA 梵文形態分析器、變格變位與詩律識別',
    color: 'var(--tibetan)',
  },
  {
    id: 'history',
    numZh: '六',
    labelZh: '梵學史・藏學史',
    subtitleZh: '印度學家百科全書與學術史傳記人物檢索',
    color: '#ec4899',
  },
  {
    id: 'buddhism',
    numZh: '七',
    labelZh: '佛教學資源',
    subtitleZh: 'DDB、DILA 術語庫、ITLR 印藏詞彙集、阿毘達磨用例集與電子書下載',
    color: '#38bdf8',
  },
  {
    id: 'portals',
    numZh: '八',
    labelZh: '綜合工具與導航',
    subtitleZh: '佛教研究工具庫、線上課程與語文學大型索引門戶',
    color: '#fb923c',
  },
];

export const SOURCE_GUIDE_META = {
  titleZh: '《梵學、藏學及佛教學在線資源小導航》',
  author: 'yicheng huang（周勤堂主人）',
  date: '2020-05-31',
  url: 'https://zhouqintangzhuren.medium.com/%E6%A2%B5%E5%AD%A6-%E8%97%8F%E5%AD%A6%E5%8F%8A%E4%BD%9B%E6%95%99%E5%AD%A6%E5%9C%A8%E7%BA%BF%E8%B5%84%E6%BA%90%E5%B0%8F%E5%AF%BC%E8%88%AA-d9c8c9cf3c92',
};

export const PHILOLOGY_RESOURCES: PhilologyResource[] = [
  // =========================================================================
  // 一、字典辭書 (11 original + 2 modern extensions)
  // =========================================================================
  {
    id: 'dic-cologne',
    category: 'dictionaries',
    titleZh: '德國科隆大學電子化梵文字典',
    titleEn: 'Cologne Digital Sanskrit Dictionaries (MW / Apte / PW / BHSD 等 30+ 部)',
    url: 'https://www.sanskrit-lexicon.uni-koeln.de/',
    legacyUrl: 'http://www.sanskrit-lexicon.uni-koeln.de/',
    descriptionZh: '全球最權威的免費梵語電子辭典集成，一站檢索 Monier-Williams、聖彼得堡大詞典（PW/PWG）、Apte、Edgerton 佛教混合梵語詞典（BHSD）等數十部經典辭書。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-gandhari',
    category: 'dictionaries',
    titleZh: '犍陀羅語網多語詞典',
    titleEn: 'Gandhari.org Dictionary',
    url: 'https://gandhari.org/n_dictionary.php',
    descriptionZh: '電子化的梵語、佛教混合梵語、巴利語、犍陀羅語（Gāndhārī）綜合詞典與寫本檢索平台。',
    languages: ['犍陀羅語', '梵語', '巴利語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-spokensanskrit',
    category: 'dictionaries',
    titleZh: '口語梵語字典',
    titleEn: 'SpokenSanskrit.org',
    url: 'http://spokensanskrit.org/',
    descriptionZh: '輕量快速的英梵雙向日常與基礎梵語詞彙檢索站，適合初學者速查字義。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-sanskritdictionary',
    category: 'dictionaries',
    titleZh: '梵語字典（SanskritDictionary.com）',
    titleEn: 'SanskritDictionary.com',
    url: 'https://www.sanskritdictionary.com/',
    legacyUrl: 'http://www.sanskritdictionary.com/',
    descriptionZh: '支援天城體、IAST 與簡易拉丁拼寫模糊搜尋的清爽線上梵英詞典。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-pali-appspot',
    category: 'dictionaries',
    titleZh: '巴利字典（繁體中文介面）',
    titleEn: 'Pali Dictionary Online',
    url: 'http://www.palidictionary.appspot.com/zh_TW/',
    descriptionZh: '支援繁體中文釋義與巴利羅馬轉寫的線上巴利語詞典檢索工具。',
    languages: ['巴利語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-sutta',
    category: 'dictionaries',
    titleZh: '巴利語在線字典（Sutta.org）',
    titleEn: 'Dict.Sutta.org',
    url: 'http://dict.sutta.org/',
    descriptionZh: '整合多部巴利漢／巴利英辭典的線上快速查詢系統。',
    languages: ['巴利語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-cpd',
    category: 'dictionaries',
    titleZh: '科隆大學在線校訂本巴利文字典',
    titleEn: 'A Critical Pāli Dictionary Online (CPD)',
    url: 'https://cpd.uni-koeln.de/search',
    legacyUrl: 'http://cpd.uni-koeln.de/search',
    descriptionZh: '國際巴利語語文學最高權威辭書 CPD 的線上全文檢索版，附詳盡文獻用例與詞源考證。',
    languages: ['巴利語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-chicago-apte',
    category: 'dictionaries',
    titleZh: '美國芝加哥大學電子化梵文字典（Apte）',
    titleEn: 'DSAL University of Chicago — Apte Practical Sanskrit-English Dictionary',
    url: 'https://dsal.uchicago.edu/dictionaries/apte/',
    legacyUrl: 'https://dsalsrv04.uchicago.edu/dictionaries/apte/',
    descriptionZh: '芝加哥大學「南亞數位圖書館（DSAL）」維護的 Apte 實用梵英大辭典線上檢索版。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-nitartha',
    category: 'dictionaries',
    titleZh: 'Nitartha 藏文字典',
    titleEn: 'Nitartha Tibetan-English Dictionary',
    url: 'http://nitartha.pythonanywhere.com/search',
    descriptionZh: '經典藏英詞典線上檢索介面，輸入威利轉寫（Wylie）即可快速查閱英文佛學與古典藏語釋義。',
    languages: ['藏語'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-yalasoo',
    category: 'dictionaries',
    titleZh: '呀啦嗦藏文在線詞典（漢藏英三語）',
    titleEn: 'Yalasoo Tibetan-Chinese-English Online Dictionary',
    url: 'http://www.yalasoo.com/Chinese/yalasoo_cn_online_dictionary.php',
    descriptionZh: '漢藏英三語對照詞典：輸入漢語、藏語或英語任一語言，即同步顯示另外兩種語言的對應詞彙。',
    languages: ['藏語'],
    fromMediumGuide: true,
    builtInTool: { target: 'tibetan_lexicon', labelZh: '開啟 Prakriyā 藏語詞庫' },
  },
  {
    id: 'dic-ogihara',
    category: 'dictionaries',
    titleZh: '荻原雲來《漢譯對照梵和大辭典》在線檢索版',
    titleEn: 'Ogihara Unrai Sanskrit-Japanese-Chinese Dictionary (Vol. 1)',
    url: 'http://www.manduuka.net/sanskrit/dic/ogdic.htm',
    descriptionZh: '佛典梵語必備名著《漢譯對照梵和大辭典》的線上檢索網頁（原站僅上冊可查，對照漢譯佛經術語極為實用）。',
    languages: ['梵語', '漢譯佛典'],
    fromMediumGuide: true,
  },
  {
    id: 'dic-rywiki',
    category: 'dictionaries',
    titleZh: 'Rangjung Yeshe 藏英佛學維基大辭典',
    titleEn: 'Rangjung Yeshe Tibetan-English Dharma Dictionary (Tsadra)',
    url: 'https://rywiki.tsadra.org/',
    descriptionZh: '彙集《藏漢大辭典》、Ives Waldo、Jim Valby、Hopkins 等十餘家藏英佛學辭書的開源維基檢索站。',
    languages: ['藏語', '佛學綜合'],
    fromMediumGuide: false,
  },
  {
    id: 'dic-dharmamitra',
    category: 'dictionaries',
    titleZh: 'DharmaMitra 梵藏巴中語文學 AI 辭典與 OCR 平台',
    titleEn: 'DharmaMitra (Sanskrit / Tibetan / Pali / Chinese)',
    url: 'https://dharmamitra.org/',
    descriptionZh: '由佛教語文學研究者打造的現代工具平台，提供梵藏巴中平行句檢索、古籍 OCR、語法拆詞與佛典翻譯參考。',
    languages: ['梵語', '藏語', '巴利語', '漢譯佛典'],
    fromMediumGuide: false,
  },

  // =========================================================================
  // 二、文本語料 (13 original + 2 modern extensions)
  // =========================================================================
  {
    id: 'txt-abt',
    category: 'texts',
    titleZh: '古代佛教文本（Ancient Buddhist Texts）',
    titleEn: 'Ancient Buddhist Texts (Ānandajoti Bhikkhu)',
    url: 'https://www.ancient-buddhist-texts.net/',
    descriptionZh: '精心校勘的巴利語與梵語早期佛教經典原典、韻律分析、逐詞對譯與多語朗讀資源。',
    languages: ['巴利語', '梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-suttacentral',
    category: 'texts',
    titleZh: '早期佛教文本（SuttaCentral）',
    titleEn: 'SuttaCentral — Early Buddhist Texts, Translations & Parallels',
    url: 'https://suttacentral.net/',
    descriptionZh: '全球最完整的早期佛典平行對讀平台，整合巴利尼柯耶、漢譯阿含經、梵語殘卷與藏譯平行經文及多語現代譯本。',
    languages: ['巴利語', '漢譯佛典', '梵語', '藏語'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-polyglotta',
    category: 'texts',
    titleZh: '挪威奧斯陸大學佛教文獻多語對讀（TLB）',
    titleEn: 'Bibliotheca Polyglotta — Thesaurus Literaturae Buddhicae (UiO)',
    url: 'https://www2.hf.uio.no/polyglotta/index.php?page=library&bid=2',
    descriptionZh: '逐句對齊梵語、藏語、漢語、巴利語與現代譯文的平行對讀金庫（涵蓋《中論》《般若》《大乘莊嚴經論》等名典）。',
    languages: ['梵語', '藏語', '漢譯佛典', '巴利語'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-gretil',
    category: 'texts',
    titleZh: '德國哥廷根大學印度古代文本（GRETIL）',
    titleEn: 'Göttingen Register of Electronic Texts in Indian Languages',
    url: 'https://gretil.sub.uni-goettingen.de/',
    legacyUrl: 'http://gretil.sub.uni-goettingen.de/',
    descriptionZh: '印度學界最重要的電子化原典總庫，收錄吠陀、史詩、往世書、古典梵語詩劇、佛教大乘經論與東南亞／中亞梵文文獻。',
    languages: ['梵語', '巴利語'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-titus',
    category: 'texts',
    titleZh: '德國法蘭克福大學印歐語文本集成（TITUS）',
    titleEn: 'Thesaurus Indogermanischer Text- und Sprachmaterialien',
    url: 'https://titus.uni-frankfurt.de/indexe.htm',
    legacyUrl: 'http://titus.uni-frankfurt.de/indexe.htm',
    descriptionZh: '涵蓋吠陀梵語、阿維斯陀語、吐火羅語、赫梯語、古希臘語、哥德語與古典藏語的權威印歐歷史比較語料庫。',
    languages: ['印歐語', '梵語', '藏語'],
    fromMediumGuide: true,
    builtInTool: { target: 'ie_comparative', labelZh: 'Prakriyā 印歐比較 (IE-CoR)' },
  },
  {
    id: 'txt-dcs',
    category: 'texts',
    titleZh: '德國海德堡大學梵文數字語料庫（DCS）',
    titleEn: 'Digital Corpus of Sanskrit (Oliver Hellwig)',
    url: 'https://www.sanskrit-linguistics.org/dcs/',
    legacyUrl: 'http://kjc-sv013.kjc.uni-heidelberg.de/dcs/index.php',
    descriptionZh: '經過學者人工審校切分連音（sandhi-split）與形態詞形還原的黃金標準梵語語料庫（Prakriyā 已離線內建精選句庫）。',
    languages: ['梵語'],
    fromMediumGuide: true,
    builtInTool: { target: 'corpus', labelZh: '開啟 Prakriyā 離線 DCS 樹庫' },
  },
  {
    id: 'txt-cbeta',
    category: 'texts',
    titleZh: '中華電子佛典協會（CBETA）',
    titleEn: 'Chinese Buddhist Electronic Text Association',
    url: 'https://www.cbeta.org/',
    legacyUrl: 'http://www.cbeta.org/',
    descriptionZh: '漢文大藏經數位化權威平台（含大正藏、卍續藏、嘉興藏等），配合 CBETA Online 支援高精度全文與標點檢索。',
    languages: ['漢譯佛典'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-sat',
    category: 'texts',
    titleZh: '日本東京大學電子化大正藏（SAT）',
    titleEn: 'SAT Daizōkyō Text Database (University of Tokyo)',
    url: 'https://21dzk.l.u-tokyo.ac.jp/SAT/index_en.html',
    legacyUrl: 'http://21dzk.l.u-tokyo.ac.jp/SAT/index_en.html',
    descriptionZh: '東京大學維護的大正新脩大藏經全本電子檢索庫，內建原書影印對照並連動 DDB 辭典與國際佛典資料庫。',
    languages: ['漢譯佛典'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-jiaxing',
    category: 'texts',
    titleZh: '日本東京大學萬曆版大藏經（嘉興藏／徑山藏）',
    titleEn: 'Wanli Canon / Jiaxing Canon Image Database (University of Tokyo)',
    url: 'https://dzkimgs.l.u-tokyo.ac.jp/kkz/',
    descriptionZh: '東京大學開放檢索的明清嘉興藏（徑山藏）高解析度原刻影像資料庫，含大量大正藏未收之明清撰述。',
    languages: ['漢譯佛典'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-koryo',
    category: 'texts',
    titleZh: '韓國高麗大藏經在線檢索',
    titleEn: 'Tripitaka Koreana Online (Research Institute of Tripitaka Koreana)',
    url: 'http://kb.sutra.re.kr/ritk_eng/search/searchBranch.do',
    descriptionZh: '高麗藏再雕本全文與刻板影像檢索系統，校勘漢譯佛典異文不可或缺。',
    languages: ['漢譯佛典'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-bdrc',
    category: 'texts',
    titleZh: '佛教數字資源中心（BDRC / 原 TBRC）',
    titleEn: 'Buddhist Digital Resource Center (formerly TBRC)',
    url: 'https://library.bdrc.io/',
    legacyUrl: 'https://www.tbrc.org/',
    descriptionZh: '全球最大藏文古籍、甘珠爾／丹珠爾、歷代藏傳大師全集（gsung ʼbum）掃描影像與人名／寺院知識圖譜總庫。',
    languages: ['藏語', '古藏語'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-dsbc',
    category: 'texts',
    titleZh: '美國西來大學數字梵文佛教典籍（DSBC）',
    titleEn: 'Digital Sanskrit Buddhist Canon (University of the West)',
    url: 'https://www.dsbcproject.org/',
    legacyUrl: 'http://www.dsbcproject.org/',
    descriptionZh: '專注於現存大乘佛教梵文經典與論書（如《法華經》《華嚴》《中論》《入菩薩行論》等）的天城體與羅馬轉寫全文庫。',
    languages: ['梵語', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-84000',
    category: 'texts',
    titleZh: '八萬四千佛典傳譯網（84000）',
    titleEn: '84000: Translating the Words of the Buddha',
    url: 'https://read.84000.co/',
    legacyUrl: 'http://read.84000.co/',
    descriptionZh: '將整部藏文甘珠爾／丹珠爾系統譯為現代英語的跨國學術工程，支援德格版藏文原典與英譯、術語表雙欄互動對讀。',
    languages: ['藏語', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'txt-rkts',
    category: 'texts',
    titleZh: '維也納大學甘珠爾／丹珠爾研究資源庫（rKTs）',
    titleEn: 'Resources for Kanjur & Tanjur Studies (University of Vienna)',
    url: 'https://www.istb.univie.ac.at/kanjur/rktsneu/sub/index.php',
    descriptionZh: '藏文大藏經各版本（德格、北京、納塘、拉薩、卓尼、倫敦寫本等）書目對照與異文校勘必備學術門戶。',
    languages: ['藏語'],
    fromMediumGuide: false,
  },
  {
    id: 'txt-adarsha',
    category: 'texts',
    titleZh: '阿達夏藏文大藏經全文檢索（Adarshah）',
    titleEn: 'Adarshah — Tibetan Buddhist Canon Search',
    url: 'https://adarsha.dharma-treasure.org/',
    descriptionZh: '現代高速藏文甘珠爾、丹珠爾與各大宗派論典全文檢索與版本對校平台。',
    languages: ['藏語'],
    fromMediumGuide: false,
  },

  // =========================================================================
  // 三、寫本圖像 (4 original)
  // =========================================================================
  {
    id: 'ms-utokyo',
    category: 'manuscripts',
    titleZh: '日本東京大學藏南亞寫本',
    titleEn: 'University of Tokyo Sanskrit Manuscripts Database',
    url: 'http://utlsktms.ioc.u-tokyo.ac.jp/list.php',
    descriptionZh: '東京大學東洋文化研究所公開之珍貴尼泊爾與南亞貝葉經／紙本梵文寫本目錄與高清圖像。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'ms-cambridge',
    category: 'manuscripts',
    titleZh: '英國劍橋大學梵文寫本在線圖書館',
    titleEn: 'Cambridge University Digital Library — Sanskrit Manuscripts',
    url: 'https://cudl.lib.cam.ac.uk/collections/sanskrit/1',
    legacyUrl: 'http://cudl.lib.cam.ac.uk/collections/sanskrit/1',
    descriptionZh: '劍橋大學館藏千年貝葉梵文寫本（包含極早期《八千頌般若》等國寶級寫本）的高清縮放影像與詳盡古文書學著錄。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'ms-pku',
    category: 'manuscripts',
    titleZh: '北京大學梵佛研原民族宮藏梵文寫本',
    titleEn: 'PKU Research Institute of Sanskrit Manuscripts & Buddhist Literature',
    url: 'http://fanfoyan.com/ms.htm',
    descriptionZh: '北京大學梵文貝葉經與佛教文獻研究所整理的西藏原民族宮藏珍貴梵文貝葉寫本目錄與研究資訊。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'ms-otdo',
    category: 'manuscripts',
    titleZh: '在線古藏文寫本（OTDO，7–12 世紀）',
    titleEn: 'Old Tibetan Documents Online (AA-Ken, Tokyo University of Foreign Studies)',
    url: 'https://otdo.aa-ken.jp/',
    legacyUrl: 'http://otdo.aa-ken.jp/',
    descriptionZh: '研讀古藏語必備核心庫！收錄敦煌《吐蕃大事紀年》（PT 1288 / IOL Tib J 750）、吐蕃贊普傳記與吐蕃碑銘的全文轉寫、檢索與寫本圖像。',
    languages: ['古藏語', '藏語'],
    fromMediumGuide: true,
  },

  // =========================================================================
  // 四、藝術圖像 (2 original)
  // =========================================================================
  {
    id: 'art-datathangka',
    category: 'art',
    titleZh: '唐卡本尊名號檢索（DataThangka）',
    titleEn: 'DataThangka Iconography Search',
    url: 'http://www.datathangka.com/',
    descriptionZh: '專為藏傳佛教圖像學打造的唐卡本尊、護法、上師名號與法器特徵檢索平台。',
    languages: ['藏語', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'art-har',
    category: 'art',
    titleZh: '喜馬拉雅藝術資源（Himalayan Art Resources）',
    titleEn: 'Himalayan Art Resources (HAR)',
    url: 'https://www.himalayanart.org/',
    descriptionZh: '全球最豐富的喜馬拉雅與藏傳佛教藝術線上博物館，收錄數萬件唐卡、造像、法器高清圖像與圖像學分類索引。',
    languages: ['藏語', '佛學綜合'],
    fromMediumGuide: true,
  },

  // =========================================================================
  // 五、輸入法與文本處理 (7 original + 1 modern extension)
  // =========================================================================
  {
    id: 'tool-pku-ime',
    category: 'tools',
    titleZh: 'PKU 梵文輸入法（IAST / 天城體 / Wylie 藏文）',
    titleEn: 'PKU Sanskrit & Tibetan Input Method (Windows)',
    url: 'http://www.fanfoyan.com/input.html',
    descriptionZh: '輸入 IAST 轉天城體、輸入 Wylie 轉藏文的本地輸入法工具（須安裝至本地，僅 Windows 版，無 Mac 版）。',
    languages: ['梵語', '藏語'],
    fromMediumGuide: true,
    builtInTool: { target: 'translit', labelZh: 'Prakriyā 離線多體轉寫器' },
  },
  {
    id: 'tool-abkai',
    category: 'tools',
    titleZh: '太清網梵語 IAST 轉寫在線輸入',
    titleEn: 'Abkai Online IAST Keyboard',
    url: 'http://abkai.net/core/zh/online-keyboard/online-keyboard-iast/',
    descriptionZh: '免安裝網頁版梵語 IAST 帶音符拉丁轉寫鍵盤，適合在任意電腦快速輸入帶點與長音符號的梵語轉寫。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'tool-translit',
    category: 'tools',
    titleZh: '多種字體對轉（Sanskrit Transliteration Converter）',
    titleEn: 'Sanskrit Transliteration Converter',
    url: 'http://www.sanskrit-transliteration.com/converter/',
    descriptionZh: '支援天城體、IAST、Harvard-Kyoto、ITRANS 等多種梵語編碼與字體線上即時互轉。',
    languages: ['梵語'],
    fromMediumGuide: true,
    builtInTool: { target: 'translit', labelZh: 'Prakriyā 離線 Sanscript 轉寫' },
  },
  {
    id: 'tool-huafan-translit',
    category: 'tools',
    titleZh: '華梵網 IAST 與天城體雙向轉寫工具',
    titleEn: 'Huafan IAST ↔ Devanāgarī Converter',
    url: 'http://huafan.org.cn/index.php?m=Page&a=index&id=5',
    descriptionZh: '中文介面簡潔直觀的梵語 IAST 羅馬轉寫與天城體（Devanāgarī）線上雙向互轉工具。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'tool-inria-reader',
    category: 'tools',
    titleZh: '法國 INRIA 梵文自動分析器（Sanskrit Reader）',
    titleEn: 'INRIA Sanskrit Heritage Reader (Gérard Huet)',
    url: 'https://sanskrit.inria.fr/DICO/reader.html',
    legacyUrl: 'http://sanskrit.inria.fr/DICO/reader.html',
    descriptionZh: '梵語研究者必備神器！輸入整句帶連音的梵文，自動切分 Sandhi、還原詞幹並逐詞標出所有可能的格位與動詞變位。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'tool-inria-grammar',
    category: 'tools',
    titleZh: '法國 INRIA 梵語變格變位查詢系統',
    titleEn: 'INRIA Sanskrit Declension & Conjugation Engine',
    url: 'https://sanskrit.inria.fr/DICO/grammar.html',
    descriptionZh: '輸入任何梵語名詞詞幹或動詞詞根，即時生成完整的 8 格 3 數變格表與各時態語氣變位全表。',
    languages: ['梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'tool-metres',
    category: 'tools',
    titleZh: '梵語詩律在線識別（Sanskrit Metres）',
    titleEn: 'Sanskrit Metres Identifier',
    url: 'https://sanskritmetres.appspot.com',
    legacyUrl: 'http://sanskritmetres.appspot.com',
    descriptionZh: '貼上梵語偈頌自動計算音節輕重（Laghu / Guru）並識別所屬古典格律（Prakriyā 亦已離線內建 190+ 詩律分析引擎）。',
    languages: ['梵語'],
    fromMediumGuide: true,
    builtInTool: { target: 'chandas', labelZh: '開啟 Prakriyā 離線詩律分析' },
  },
  {
    id: 'tool-aksharamukha',
    category: 'tools',
    titleZh: 'Aksharamukha 120+ 印度與古佛教文字互轉引擎',
    titleEn: 'Aksharamukha Script Converter (Siddham, Rañjanā, Śāradā, Brāhmī…)',
    url: 'https://aksharamukha.appspot.com/',
    descriptionZh: '支援天城體、悉曇體、蘭札體（Rañjanā）、夏拉達體、婆羅米體與藏文轉寫等超過 120 種亞洲古今文字的線上升級轉寫引擎。',
    languages: ['梵語', '藏語', '巴利語'],
    fromMediumGuide: false,
    builtInTool: { target: 'translit', labelZh: 'Prakriyā 離線文字轉寫' },
  },

  // =========================================================================
  // 六、梵學史、藏學史 (1 original)
  // =========================================================================
  {
    id: 'hist-indology',
    category: 'history',
    titleZh: '印度學家百科全書（Persons of Indian Studies）',
    titleEn: 'Who Was Who in Indology — Persons of Indian Studies (Klaus Karttunen)',
    url: 'https://whowaswho-indology.info/',
    descriptionZh: '詳盡記錄歷代國際梵學家、印度學家與藏學先驅生平、師承與代表著作的權威人物百科全書。',
    languages: ['梵語', '藏語', '印歐語'],
    fromMediumGuide: true,
  },

  // =========================================================================
  // 七、佛教學資源 (10 original)
  // =========================================================================
  {
    id: 'bud-dila-glossaries',
    category: 'buddhism',
    titleZh: '佛教研究術語庫（Glossaries for Buddhist Studies, DILA）',
    titleEn: 'DILA Glossaries for Buddhist Studies',
    url: 'https://glossaries.dila.edu.tw/',
    legacyUrl: 'http://glossaries.dila.edu.tw/',
    descriptionZh: '法鼓文理學院維護的跨語種佛學專業術語庫，整合多部佛典辭書、梵藏漢巴對譯與專名索引。',
    languages: ['佛學綜合', '漢譯佛典', '梵語', '藏語'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-ddb',
    category: 'buddhism',
    titleZh: '電子佛教詞典（Digital Dictionary of Buddhism, DDB）',
    titleEn: 'Digital Dictionary of Buddhism (Charles Muller)',
    url: 'http://www.buddhism-dict.net/ddb/',
    descriptionZh: '國際東亞佛學研究最核心的漢英佛學辭典，條目涵蓋梵、巴、藏原語對應與文獻出處（訪客帳號 `guest` 可免費試查）。',
    languages: ['佛學綜合', '漢譯佛典', '梵語'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-dingfubao',
    category: 'buddhism',
    titleZh: '丁福保《佛學大辭典》（維基文庫全文）',
    titleEn: 'Ding Fubao Dictionary of Buddhist Studies (Wikisource)',
    url: 'https://zh.wikisource.org/wiki/%E4%BD%9B%E5%AD%B8%E5%A4%A7%E8%BE%AD%E5%85%B8',
    descriptionZh: '流傳最廣的中文佛學大辭典全文版（原文按：此書據季羨林考證實大幅編譯自日本織田得能《佛教大辭典》，查閱時宜參照他書互核）。',
    languages: ['漢譯佛典', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-ntu-cyj',
    category: 'buddhism',
    titleZh: '佛典辭書數位檢索系統（臺大佛學數位圖書館）',
    titleEn: 'Buddhist Dictionaries Digital Search System (NTU)',
    url: 'http://140.112.26.229/cyj/index.py?term=',
    descriptionZh: '臺灣大學佛學研究團隊建置的多部中文佛學辭書聯合檢索介面。',
    languages: ['漢譯佛典', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-fgs',
    category: 'buddhism',
    titleZh: '佛光大辭典、佛光大藏經',
    titleEn: 'Fo Guang Buddhist Dictionary & Canon',
    url: 'http://etext.fgs.org.tw/',
    descriptionZh: '線上檢索《佛光大辭典》與《佛光大藏經》，條目結構清晰、涵蓋佛教史地、人物、宗派與名相。',
    languages: ['漢譯佛典', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-itlr',
    category: 'buddhism',
    titleZh: '德國漢堡大學印藏詞彙集（ITLR）',
    titleEn: 'Indo-Tibetan Lexical Resource (University of Hamburg)',
    url: 'https://www.itlr.net/',
    legacyUrl: 'https://www.itlr.net/testb.php?md=view',
    descriptionZh: '印藏佛教語文學頂級專業工具！由多國頂尖學者共同編撰，提供梵藏名相在原典脈絡中的精確對譯、定義與考據。',
    languages: ['梵語', '藏語', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-utokyo-kosha',
    category: 'buddhism',
    titleZh: '日本東京大學佛教用語用例集（五位百法／七十五法）',
    titleEn: 'University of Tokyo Abhidharma & Yogācāra Terminology Database',
    url: 'http://www.l.u-tokyo.ac.jp/~b_kosha/start_index.html',
    descriptionZh: '專收《俱舍論》五位七十五法與唯識五位百法對應梵漢藏術語，詳列各法在阿毘達磨與瑜伽行派原典中的定義與用例。',
    languages: ['梵語', '藏語', '漢譯佛典', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-pku-fdict',
    category: 'buddhism',
    titleZh: '北京大學梵佛詞典（FDict）',
    titleEn: 'PKU Sanskrit-Buddhist Dictionary (FDict)',
    url: 'http://fanfoyan.com:8080/FDict/#/dictionary',
    descriptionZh: '北京大學梵文貝葉經與佛教文獻研究所打造的線上梵漢佛典詞彙檢索平台。',
    languages: ['梵語', '漢譯佛典', '佛學綜合'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-fodian',
    category: 'buddhism',
    titleZh: '中華佛典寶庫網梵藏巴利文學習資料下載',
    titleEn: 'Fodian.net Sanskrit / Tibetan / Pali Study Downloads',
    url: 'http://www.fodian.net/yuyan/index.htm',
    descriptionZh: '老牌中文佛教語文資源頁，整理梵文、藏文與巴利文入門教材與常用工具下載。',
    languages: ['梵語', '藏語', '巴利語'],
    fromMediumGuide: true,
  },
  {
    id: 'bud-budaedu',
    category: 'buddhism',
    titleZh: '臺灣佛陀教育基金會藏文書籍下載',
    titleEn: 'Corporate Body of the Buddha Educational Foundation — Tibetan E-books',
    url: 'https://www.budaedu.org/ebooks/6-TI.php',
    legacyUrl: 'http://www.budaedu.org/ebooks/6-TI.php',
    descriptionZh: '免費合法流通大量藏文佛典、語法入門書與藏漢對照讀物電子檔下載。',
    languages: ['藏語', '佛學綜合'],
    fromMediumGuide: true,
  },

  // =========================================================================
  // 八、綜合工具與導航 (2 original + 3 modern open-course extensions)
  // =========================================================================
  {
    id: 'nav-bingenheimer',
    category: 'portals',
    titleZh: '佛教研究工具庫（Tools for Buddhist Studies）',
    titleEn: 'Marcus Bingenheimer — Tools for Buddhist Studies',
    url: 'https://mbingenheimer.net/tools/indexTools.html',
    legacyUrl: 'http://mbingenheimer.net/tools/indexTools.html',
    descriptionZh: '馬德偉（Marcus Bingenheimer）教授長期維護的數位佛學工具總覽，收錄辭典、目錄學、GIS 與數位人文資源。',
    languages: ['佛學綜合', '漢譯佛典', '梵語', '藏語'],
    fromMediumGuide: true,
  },
  {
    id: 'nav-huafan',
    category: 'portals',
    titleZh: '華梵網佛教研究資源導航',
    titleEn: 'Huafan Buddhist Studies Resource Portal',
    url: 'http://huafan.org.cn/index.php?m=Page&a=index&id=50',
    descriptionZh: '中文佛學與印度學線上研究資源綜合導航頁（已自動修正原連結多餘轉義字元）。',
    languages: ['佛學綜合', '梵語', '漢譯佛典'],
    fromMediumGuide: true,
  },
  {
    id: 'nav-columbia',
    category: 'portals',
    titleZh: '哥倫比亞大學 Introductory Sanskrit（43 課線上課程）',
    titleEn: 'Introductory Sanskrit — Columbia University',
    url: 'https://www.introductory-sanskrit.com/',
    descriptionZh: '結構極清晰的英語免費梵語入門課程網站，涵蓋 43 課互動語法與變化表（Prakriyā 閱讀器亦已內嵌導覽）。',
    languages: ['梵語'],
    fromMediumGuide: false,
    builtInTool: { target: 'reader_columbia', labelZh: '在 Prakriyā 閱讀器開啟' },
  },
  {
    id: 'nav-ubc',
    category: 'portals',
    titleZh: 'UBC Sanskrit Learning Tools（真人發音與 18 課）',
    titleEn: 'UBC Sanskrit Learning Tools (Prof. Adheesh Sathaye)',
    url: 'https://ubcsanskrit.ca/',
    descriptionZh: '英屬哥倫比亞大學開源梵語教學平台，提供 46 字母真人發音與初級語法練習（Prakriyā 已整合其發音與課程導讀）。',
    languages: ['梵語'],
    fromMediumGuide: false,
    builtInTool: { target: 'reader_ubc', labelZh: '在 Prakriyā 閱讀器開啟' },
  },
  {
    id: 'nav-iecor',
    category: 'portals',
    titleZh: 'IE-CoR 印歐語同源詞關係資料庫（馬克斯·普朗克研究所）',
    titleEn: 'Indo-European Cognate Relationships (MPI-EVA, CC BY 4.0)',
    url: 'https://iecor.clld.org/',
    descriptionZh: '涵蓋 160 種印歐語與 170 核心詞的同行評審同源資料庫（Prakriyā 已完整離線整合 167 條早期吠陀梵語同源詞與 PIE 音變模擬器）。',
    languages: ['印歐語', '梵語'],
    fromMediumGuide: false,
    builtInTool: { target: 'ie_comparative', labelZh: '開啟 Prakriyā 離線 IE-CoR' },
  },
];
