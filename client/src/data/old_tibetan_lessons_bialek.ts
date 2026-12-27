import type { TibetanLessonContent } from './tibetan_lessons_content';

/**
 * Complete 20-Chapter Old Literary Tibetan (OLT) Curriculum
 * Strictly aligned chapter-by-chapter (Ch. 1–20) with:
 *   Joanna Bialek, Old Literary Tibetan (Brill, 2026; 1,100 pp.; ISBN 978-90-04-73626-9)
 *
 * Part 1: Textual Study & Annotated Corpus of the Old Tibetan Annals (Ch. 1–2)
 * Part 2: A Text Grammar of Old Literary Tibetan (Ch. 3–20) + Appendices 1–2
 */
export const OLD_TIBETAN_BIALEK_LESSONS: Record<string, TibetanLessonContent> = {
  // =========================================================================
  // PART 1: THE OLD TIBETAN ANNALS (CH. 1–2)
  // =========================================================================
  'bo-ot-u01': {
    unitId: 'bo-ot-u01',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 導論＋第 1 章：古藏語語料界定與《大事紀年》三大傳本譜系',
        badge: 'Bialek 2026 Intro & Ch. 1 (p.1–59 · PDF p.61)',
        bodyZh:
          'Joanna Bialek（2026）將**古藏語書面語（Old Literary Tibetan, OLT）**界定為吐蕃帝國時期至後吐蕃早期（約 7–10 世紀）以真實寫本與金石銘刻傳世的書面語，其中最核心、年代最精確的散文語料正是敦煌出土的**《吐蕃大事紀年》（Old Tibetan Annals, OTA）**。\n' +
          '• **三大傳本系統（Redactions）**：\n' +
          '  1. **OTA-I**（最完整，跨越 650–747 CE 及序篇）：由巴黎藏 **`PT 1288`** 與倫敦藏 **`IOL Tib J 750`** 前後銜接構成。\n' +
          '  2. **OTA-II**（`Or.8212/187`，記錄 743–765 CE）：與 OTA-I 部分年代重疊，呈現不同的官書刪節視角。\n' +
          '  3. **OTA-III**（`Dx 12851v`，聖彼得堡藏殘卷）：保存獨立傳抄系統的珍貴異文。\n' +
          '• **宏觀結構與微觀條目（Macrostructure & Microstructure）**：現存卷子並非單人一次寫成，而是吐蕃中樞官署書記員逐年登錄檔案後，彙編為原始母本 **α-version**，再經地方官署（如敦煌）傳抄。每年條目皆嚴格遵循固定格式：**[藏曆十二生肖年支] → [贊普冬／夏駐蹕地] → [大論召開冬／夏盟會 `dgun ɣdun / dbyar ɣdun`] → [軍事征伐、稅賦清查、冊封與訃聞] → [結尾固定句式 `lo gčig`「計一年」]**。',
        pills: ['OTA-I: PT 1288 + IOL Tib J 750', 'OTA-II: Or.8212/187', 'OTA-III: Dx 12851v', 'α-version 官署集體編纂'],
      },
      {
        titleZh: '為何必須將「古藏語（OLT）」與「古典藏語（CT）」徹底分家？',
        badge: 'Bialek 2026 Intro §2–3 & Ch. 1.4–1.5',
        bodyZh:
          '傳統藏語教學常把古藏語當成「拼寫不規範的古典藏語」，這是嚴重的時代錯置！Bialek 2026 指出：\n' +
          '1. **時間與文體斷裂**：OLT 記錄的是 7–9 世紀尚未經歷 9 世紀初「釐定新語（`skad gsar bčad`）」全面佛典標準化之前的原生吐蕃帝國行政、史學、律令與吐蕃碑銘語言。\n' +
          '2. **獨立語法系統**：OLT 保留活用的 `da drag` (`-d`)、完整非音節派生（`s-` / `ɣ-`）、純形態動詞四幹（幾無分析式結構），且不含大量譯自梵語的佛典語法借用（calques）。學古藏語必須直接立足 OLT 寫本本身，絕不可拿後世《三十頌》倒推！',
        pills: ['釐定新語 skad gsar bčad 前', '非梵譯原生態吐蕃語', '拒絕古典化倒推'],
      },
    ],
    tables: [
      {
        titleZh: '《吐蕃大事紀年》（OTA）現存四大敦煌寫本總覽（Bialek 2026 §1.1）',
        sourceRef: 'Bialek 2026 Ch. 1 p.25–59',
        headers: ['傳本系統', '寫本編號', '館藏地', '涵蓋紀年／核心價值'],
        rows: [
          ['OTA-I（前半）', 'PT 1288', '法國國家圖書館 (BnF)', '序篇（641/2–649）及 650–655 CE；含文成公主入藏（642/3）與噶爾東贊任大相'],
          ['OTA-I（後半）', 'IOL Tib J 750', '大英圖書館 (BL)', '655–747 CE；長達 92 年完整編年，全書語法分析主力語料'],
          ['OTA-II', 'Or.8212/187', '大英圖書館 (BL)', '743–765 CE；補充赤松德贊初年與唐蕃戰事，可供異文對勘'],
          ['OTA-III', 'Dx 12851v', '俄羅斯科學院東方文獻所', '短篇殘卷，見證 OTA 傳抄分枝與中亞地方官署抄本傳統'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u01-d1',
        promptZh: '依 Bialek 2026 第 1 章，《吐蕃大事紀年》最核心的主體傳本 OTA-I 是由哪兩件敦煌寫本前後銜接而成的？',
        options: [
          'PT 1288（巴黎藏）與 IOL Tib J 750（倫敦藏）',
          'PT 1287（贊普傳記）與《唐蕃會盟碑》',
          'Or.8212/187 與 Dx 12851v',
          '《賢愚經》與《般若心經》',
        ],
        answer: 'PT 1288（巴黎藏）與 IOL Tib J 750（倫敦藏）',
        explanationZh: 'PT 1288 保存序篇與 650–655 年條目，IOL Tib J 750 緊接 655–747 年，合稱 OTA-I；Or.8212/187 屬 OTA-II，Dx 12851v 屬 OTA-III。',
      },
    ],
  },

  'bo-ot-u02': {
    unitId: 'bo-ot-u02',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 2 章：古藏語形態標注體例（五種語素邊界符）與校勘符號',
        badge: 'Bialek 2026 Ch. 2 (p.60–156 · PDF p.96)',
        bodyZh:
          'Bialek 2026 第 2 章完整收錄並逐詞形態標注了全部四大 OTA 寫本。要精確閱讀古藏語語法例句，必須先掌握全書貫穿使用的**五種語素邊界符（Morpheme Boundary Conventions）**：\n' +
          '• **`x:y`**：形態邊界在藏文拼寫中融合不可切分（如 `bkumo` → `pfv:kill:fnl`，動詞過去幹與終結附著詞素連寫融合）。\n' +
          '• **`x+y`**：複合詞或派生詞幹（如 `bcan+po`、`bod+yul`、`dbyar+ɣdun`「夏盟」）。\n' +
          '• **`x=y`**：**附著詞素（Clisis）**邊界（如 `yul_zuṅ=gyīs` 作格附著、`bod+yul=du` 終點格附著、`ɣkhus=nas` 離格副動詞）。\n' +
          '• **`x~y`**：重疊結構（Reduplication）。\n' +
          '• **`x_y`**：兩個書寫音節組成單一詞彙詞位，或不拆分的專名／連綿詞（如 `mun_čhaṅ koṅ_čo`、`mgar stoṅ_rcan`）。',
        pills: ['x:y 融合邊界', 'x+y 複合/派生', 'x=y 附著 clisis', 'x~y 重疊', 'x_y 單詞位/專名'],
      },
      {
        titleZh: '讀懂校勘原典：寫本殘缺 `[---]`、補字 `[abs]` 與併入名詞零標記',
        badge: 'Bialek 2026 Ch. 2.1–2.2 (p.60–63)',
        bodyZh:
          '在 OTA 實戰精讀中，Bialek 的校勘符號讓你一眼區分「原卷實有」與「語言學補析」：\n' +
          '• **`[---]`**：原寫本破損或字跡漫漶處；**`[abs]`** 或譯文中的 `[they]` 表示依句法補出的通格零標記或省略論元。\n' +
          '• **無格標記的名詞（如 `glo_ba riṅs`「心離／不忠」）**：若名詞緊貼動詞前且不帶格標記（連 `(abs)` 都不標），代表它已發生**名詞併入（Incorporation）**，與動詞合為單一謂詞！',
        pills: ['[---] 寫本殘損', '(abs) 零標記通格', '無格標記＝名詞併入'],
      },
    ],
    readings: [
      {
        id: 'boot-u02-r1',
        title: 'PT 1288 (642/3 CE) 文成公主入藏與尼泊爾政變條目（Bialek 2026 p.63 原典標注）',
        rawGloss: `\\num (OTA-I 642/3)
\\ex PT 1288 ll.11–12（Bialek 2026 Ch. 2 p.63）
\\gla བཙན་མོ་ མུན་ཆང་ ཀོང་ཅོ་ མགར་ སྟོང་རྩན་ ཡུལ་ཟུང་ གྱྀས་ སྤྱན་དྲངས་ཏེ་ བོད་ཡུལ་ དུ་ གཤེགས་སོ །
\\glb bcan+mo mun_čhaṅ koṅ_čo mgar stoṅ_rcan yul_zuṅ =gyīs spyan+draṅs:te bod+yul =du gśegs:so |
\\glc 王妃 文成 公主(ABS) 噶爾 東贊 域松 =ERG 敬迎:PFV:GER 吐蕃+地 =TERM 蒞臨.HON:FNL |
\\ft 贊蒙文成公主在噶爾·東贊域松的迎請下，蒞臨吐蕃之地。`,
        noteZh: '實證觀察三大古藏語細節：① `gyīs` 帶反寫 gi gu；② 敬語類詞複合動詞 `spyan+draṅs`（「以尊目牽引」＝迎請）直接連寫 `te`（`spyan draṅste`）；③ 動詞 `gśegs` 與終結附著 `so` 連寫縮併為 `gśegso`！',
      },
    ],
    drills: [
      {
        id: 'boot-u02-d1',
        promptZh: '在 Bialek 2026 的形態標注中，記號 `bod+yul=du` 裡的 `+` 與 `=` 分別表示哪兩種形態邊界？',
        options: [
          '`+` 表示複合詞／派生幹邊界，`=` 表示附著詞素（clisis，如格標記 `=du`）邊界',
          '`+` 表示外來借詞，`=` 表示重疊詞',
          '`+` 表示寫本殘缺，`=` 表示動詞融合',
          '兩者完全同義，僅供排版美觀',
        ],
        answer: '`+` 表示複合詞／派生幹邊界，`=` 表示附著詞素（clisis，如格標記 `=du`）邊界',
        explanationZh: 'Bialek 嚴格區分詞彙構詞（`x+y` 如 `bod+yul` 複合詞）與句法附著（`x=y` 如終點格附著詞素 `=du`）。',
      },
    ],
  },

  'bo-ot-u03': {
    unitId: 'bo-ot-u03',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 3 章：何謂「文本語法（Text Grammar）」？',
        badge: 'Bialek 2026 Ch. 3 (p.157–163 · PDF p.193)',
        bodyZh:
          '開篇引 Jack Goody 名言：「人們既不那樣說話，也不那樣思考，他們只是那樣書寫。」Bialek 第 3 章為全書 Part 2 確立核心方法論：\n' +
          '1. **封閉語料驅動（Text Grammar）**：由於古藏語已無活母語者，任何語法描寫都必須嚴格紮根於有限而可檢驗的原始文本（以 OTA 為骨幹，輔以同期吐蕃碑銘與敦煌史傳如 PT 1287），**不臆造例句、不用古典佛典例句魚目混珠**。\n' +
          '2. **有機關聯視角（Givón 系統觀）**：語法的各個子系統如同生物器官彼此連動——例如第 5 章的 `da drag` 正字、第 8 章的附著詞素同化、第 11 章的動詞完成幹 `v2` 與第 17 章的副動詞 `=te`，其實環環相扣！',
        pills: ['Text Grammar 文本語法', '零臆造例句原則', '系統連動觀（形態↔句法↔篇章）'],
      },
      {
        titleZh: 'Part 2 全書十七章路線圖：從字母音值一路推演至吐蕃社會詞彙',
        badge: 'Bialek 2026 Ch. 3.3 (p.162–163)',
        bodyZh:
          'Bialek 的語法架構採由微觀到宏觀的五層遞進，每一層都為下一層奠基：\n' +
          '• **文字與音韻（Ch. 4–6）**：先還原創字時期音值與正字規範，再析出早期古藏語（EOT）音系。\n' +
          '• **詞類與構詞屈折（Ch. 7–11）**：界定詞類與附著詞素，解剖非音節前／後／環綴派生與動詞四幹屈折。\n' +
          '• **短語與簡單句配價（Ch. 12–16）**：名／動短語 → 簡單句十大句型 → 五大配價改變 → 語法關係映射。\n' +
          '• **複句與篇章語用（Ch. 17–19）**：從小句鏈上升到超越單句的篇章信息流與敬謙語用。\n' +
          '• **詞彙學（Ch. 20）**：收束於吐蕃帝國慣用搭配、專名族稱、職官與親屬詞。',
        pills: ['Ch.4–6 音字', 'Ch.7–11 構詞屈折', 'Ch.12–16 句法配價', 'Ch.17–20 篇章詞彙'],
      },
    ],
    drills: [
      {
        id: 'boot-u03-d1',
        promptZh: 'Bialek 2026 第 3 章所倡導的「文本語法（Text Grammar）」最核心的治學原則是？',
        options: [
          '完全依據真實傳世的古藏語原始寫本系統歸納，不臆造例句、不拿古典藏語倒推古藏語',
          '以現代拉薩口語的母語者直覺來修正敦煌寫本的拼寫',
          '將所有吐蕃文書改寫成標準古典藏語後再分析語法',
          '只研究詞彙釋義，不探討篇章與句法',
        ],
        answer: '完全依據真實傳世的古藏語原始寫本系統歸納，不臆造例句、不拿古典藏語倒推古藏語',
        explanationZh: '「文本語法」強調死語言研究必須忠於封閉而真實的語料見證，從中還原各子系統之間的真實結構連動。',
      },
    ],
  },

  'bo-ot-u04': {
    unitId: 'bo-ot-u04',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 4 章：藏文字母創制藍本（晚期笈多／悉曇體）與早期排序考',
        badge: 'Bialek 2026 Ch. 4 (p.164–253 · PDF p.200)',
        bodyZh:
          '第 4 章重建 7 世紀藏文字母創制之初每個字母所承載的真實音值：\n' +
          '• **印度母體**：直接參照 6–7 世紀北印度**晚期笈多體（Late Gupta）與悉曇體（Siddhamātṛkā）**（參見 van Schaik 2011），再為藏語特有的塞擦音（`ཙ ཚ ཛ`）、硬顎擦音（`ཞ ཟ`）與 `འ (ɣ)` 創新字形。\n' +
          '• **顛覆傳統的排序考證（p.253）**：Bialek 檢驗 820s–840s 敦煌《大般若經》葉碼系統（PT 2169、PT 3601）指出，直到 **9 世紀 20 年代**，第 30 個字母 `ཝ (w)` 才固定插入 `ཛ` 與 `ཞ` 之間，且 `བ (b)` 移入唇音組——這直接證明將三十輔音分為「七組半（`phyed daṅ brgyad sde`）」的《三十頌》（*Sum ču pa*）**必然成書於創字之後的 9 世紀**，不可能出自 7 世紀吞彌桑布扎之手！',
        pills: ['Late Gupta / Siddhamātṛkā 藍本', '820s 始定型 30 字母序', 'Sum ču pa 後出考證'],
      },
      {
        titleZh: '古藏語輔音音值關鍵點與元音附標（含反寫 gi gu `ྀ`）',
        badge: 'Bialek 2026 Ch. 4.2–4.3 (p.180–242)',
        bodyZh:
          '• **字母 `འ`（Bialek 轉寫為 `ɣ`）**：在聲母位表示微弱的濁軟顎／喉部擦音或鼻冠前化成分（prenasalisation），但在**開音節韻尾位（如 `bkaɣ`, `mdaɣ`）僅作標示無尾輔音的佔位符**，不讀獨立輔音（第 6、8 章另有音韻實證）。\n' +
          '• **反寫 `gi gu`（`ྀ`，Bialek 轉寫為 `ī`）**：古藏語寫本中 `i` 與反寫 `ī` 大量並存（如 `gyīs`, `myī`, `khrī`），它並不代表獨立的長元音音位，而是書寫美學與歷史正字變體，在後世古典藏語中幾乎完全消失。',
        pills: ['ɣ (ʼa chung) 聲母 vs. 韻尾佔位', '反寫 gi gu (ī) 非長短音位對立', '四元音附標 i/u/e/o'],
      },
    ],
    tables: [
      {
        titleZh: 'Bialek 2026 轉寫符號與常見 Wylie 對照速查（貫穿全書）',
        sourceRef: 'Bialek 2026 Note on Conventions & Ch. 4',
        headers: ['藏文字母', 'Bialek 2026 轉寫', '標準 EWTS (Wylie)', '古藏語音值／備註'],
        rows: [
          ['ཅ ཆ ཇ', 'č  čh  ǰ', 'c  ch  j', '齦顎塞擦音 [tɕ tɕʰ dʑ]'],
          ['ཙ ཚ ཛ', 'c  ch  ȷ', 'ts  tsh  dz', '齒齦塞擦音 [ts tsʰ dz]'],
          ['ཞ ཟ ཤ', 'ź  z  ś', 'zh  z  sh', '濁／清擦音（注意 ź=ཞ, ś=ཤ）'],
          ['ང ཉ', 'ṅ  ñ', 'ng  ny', '軟顎鼻音 [ŋ] 與硬顎鼻音 [ɲ]'],
          ['འ', 'ɣ', 'ʼ (a chung)', '詞首前鼻化／濁擦；詞尾為零音值佔位符'],
          ['ྀ (反寫 gi gu)', 'ī', 'I', '古藏語正字變體（無獨立音位對立）'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u04-d1',
        promptZh: 'Bialek 2026 第 4 章透過 820s–840s 敦煌寫本葉碼系統（如 PT 2169）得出哪項關於《三十頌》（Sum ču pa）的重要結論？',
        options: [
          '《三十頌》「七組半三十輔音」體系晚於 `w` 字母加入與 `b` 位移，必成於 9 世紀左右而非 7 世紀創字當下',
          '《三十頌》是吐蕃最早的敦煌實物寫本',
          '古藏語最初有 49 個梵文字母',
          '反寫 gi gu 是為了標記現代拉薩話的高平調',
        ],
        answer: '《三十頌》「七組半三十輔音」體系晚於 `w` 字母加入與 `b` 位移，必成於 9 世紀左右而非 7 世紀創字當下',
        explanationZh: '820s 以前 `w` 尚未定型為第 30 字母置於 `ȷ` 與 `ź` 之間，故規定 30 輔音排序的《三十頌》不可能伴隨 7 世紀創字同時問世。',
      },
    ],
  },

  'bo-ot-u05': {
    unitId: 'bo-ot-u05',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 5 章：古藏語正字法的早期標準化與 Table 68 十三項 OLT vs. CT 總對照',
        badge: 'Bialek 2026 Ch. 5 & Table 68 (p.254–282 · PDF p.290)',
        bodyZh:
          'Bialek 第 5 章指出一個驚人事實：迄今出土的古藏語文獻中，**從未發現過「無規範的原始草創拼寫階段」**——藏文正字法自吐蕃中樞官署創制伊始即高度統一，且歷經 1,400 年大體延續至今！\n' +
          '然而在細節上，**OTA-I 古正字（OLT）與後世古典藏語（CT）存在 13 項系統性差異**（見下表 Table 68），其中最關鍵的包括：\n' +
          '1. **前加字／上加字可配清送氣音**（如 `bčhug`, `gčhig`, `čhen pho`），而古典藏語僅留 `m-` 與 `ɣ-` 配送氣。\n' +
          '2. **`da drag`（再次後加字 `-d`）在 `v2/v4` 動詞幹（`-n/-r/-l` 尾）後規律書寫**（如 `bcald`, `mǰald`, `gyurd`, `bskosd`）。\n' +
          '3. **唇音遇前元音 `e/i` 必加下加 `ya btags`**（`myi` 人、`myed` 無、`dmyig` 眼、`myiṅ` 名）。\n' +
          '4. **語法詞素連寫**（如 `phagi` = CT `phag gi`、`gśegso` = CT `gśegs so`、`ɣkhuste` = CT `ɣkhus te`）及後綴直加於 `-ɣ` 之後（`mdaɣd`）。',
        pills: ['13 項 OLT vs CT 正字對照', 'da drag 規律出現', 'my- 前顎化', '前加配送氣（gčhig / bčhug）'],
      },
      {
        titleZh: '古寫本標點體系（§5.2）：雙音節點、-g 後加 śad 與卷首符 `mgo ɣgreṅ`',
        badge: 'Bialek 2026 Ch. 5.2 (p.271–279)',
        bodyZh:
          '閱讀敦煌卷子原件時，標點習慣也與古典刻本截然不同：\n' +
          '• **雙音節點（Double `tsheg` `∶`）**：常出現於古寫本句讀轉折或行末，古典藏語已廢止。\n' +
          '• **韻尾 `-g` 後仍加單垂線 `śad`（`ག།`）**：古典藏語規定 `ག་` 垂筆已似 `śad` 故省略單垂線，但 OTA-I 中 `-g` 後依然照常書寫 `śad`！\n' +
          '• **卷首符 `mgo ɣgreṅ`**：古寫本開篇使用直立式卷首記號，後世才演變為標準的 `yig mgo`（`༄༅`）。',
        pills: ['雙音節點 double tsheg', '尾 -g 後保留 śad', '卷首 mgo ɣgreṅ'],
      },
    ],
    tables: [
      {
        titleZh: 'Bialek 2026 Table 68：古藏語（OTA-I）vs. 古典藏語（CT）正字法十三項完整對照',
        sourceRef: 'Bialek 2026 Ch. 5 p.282 (PDF p.319)',
        headers: ['正字項目', '古藏語（OTA-I / OLT）', '古典藏語（CT）', '實例'],
        rows: [
          ['前／上加配送氣', 'd-/g-/b-/m-/ɣ-/r-/l- 皆可配送氣', '僅 m- 與 ɣ- 配送氣', 'gčhig → gčig · bčhug → bčug'],
          ['附著詞素連寫', '常與前詞直接連寫', '以音節點 tsheg 隔開', 'phagi → phag gi · bkumo → bkum mo'],
          ['唇音前顎化', 'e / i 前作 my-', '取消 y 作 me- / mi-', 'myi → mi · myed → med · dmyig → mig'],
          ['再次後加 da drag', 'v2 / v4 動詞（-n/-r/-l 尾）規律寫出', '全面取消（僅存擬古）', 'mǰald → mǰal · bcald → bcal'],
          ['反寫 gi gu', '高頻出現（無音位對立）', '僅極少數擠行時偶見', 'gyīs → gyis · khrī → khri'],
          ['罕見輔音群', 'zr-, rhy-, thr-, ry- 等', '消失或簡化', 'OT 專名與古詞保留'],
          ['-ɣ 後加後綴', '後綴直加於 -ɣ 後', '後綴取代 -ɣ', 'mdaɣd → mdad'],
          ['標點習慣', '雙 tsheg · -g 後加 śad · mgo ɣgreṅ', '單 tsheg · -g 後省 śad · yig mgo', 'bśīg go/ · 卷首 mgo ɣgreṅ'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u05-d1',
        promptZh: '依 Bialek 2026 Table 68，下列哪一組現象**全部**屬於古藏語（OTA-I）而非標準古典藏語的正字特徵？',
        options: [
          'gčhig（前加配送氣）、myed（唇音顎化）、mǰald（da drag）、phagi（附著連寫）、尾 -g 後加 śad',
          '僅 m-/ɣ- 配送氣、取消 da drag、尾 -g 後省略 śad',
          '使用拉薩口語助動詞 ʼdug / song',
          '所有音節皆不寫 tsheg',
        ],
        answer: 'gčhig（前加配送氣）、myed（唇音顎化）、mǰald（da drag）、phagi（附著連寫）、尾 -g 後加 śad',
        explanationZh: '這五項全列於 Bialek 2026 Table 68 左欄（OTA-I 古正字），是鑑定吐蕃古寫本最直接的指紋特徵！',
      },
    ],
  },

  'bo-ot-u06': {
    unitId: 'bo-ot-u06',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 6 章：早期古藏語（EOT）音系與音節配列（Phonotactics）',
        badge: 'Bialek 2026 Ch. 6 (p.283–311 · PDF p.319)',
        bodyZh:
          '古藏語正字大體反映**早期古藏語（Early Old Tibetan, EOT）**的語音面貌——彼時尚無現代拉薩話的聲調對立，而是以龐大而精密的輔音群區分詞義：\n' +
          '• **音節模板**：最大可達 `(C₁)(C₂)C₃(G)V(C₄)(C₅)`（如 `bsgrubs`），其中前加輔音與基字的清濁、發音部位受嚴格語音配列約束。\n' +
          '• **超音節現象（§6.3）**：跨音節同化、元音和諧傾向與附著詞素的輕重音模式已在古藏語期萌芽。\n' +
          '• **韻尾 `-ɣ` 的終極音韻證據（§6.4.1 p.311）**：當中古伊朗語源詞在音節尾帶有真正的濁軟顎擦音 `[-ɣ]` 時，吐蕃音譯一律改寫成 **`-g`**，絕不寫成 `-ɣ`！這鐵證古藏語音節尾的 `-ɣ`（`འ`）純屬開音節佔位符，並不讀 `[ɣ]`！',
        pills: ['Early Old Tibetan 無聲調複雜輔音群', '音節模板 CCCVC(C)', '韻尾 -ɣ 非 [ɣ] 鐵證'],
      },
      {
        titleZh: '外來借詞與專名對音（Table 82）：古突厥、中古漢語、中古伊朗語',
        badge: 'Bialek 2026 Ch. 6.4 & Table 82 (p.310–311)',
        bodyZh:
          '《大事紀年》記錄吐蕃縱橫中亞、西域與唐朝的外交征戰，留下極珍貴的 7–8 世紀跨語系對音資料：\n' +
          '• **普通借詞與專名對音差異**：地名與族稱較易屈從藏語本土音節配列；但**人名專名**為了逼近外語原音，吐蕃書記甚至破例造出本土詞絕對不允許的超級複輔音群，例如 **`ɣgw-`、`hyw-`、`myw-`**（以及閉音節內的下加 `wa zur`）！\n' +
          '• **經典對音例**：中古漢語（MC）公主 `koṅ čo`（`ཀོང་ཅོ`）、古突厥（OTurk）可汗 `kha gan`（`ཁ་གན`）、可敦 `ga tun`（`ག་ཏུན`）。',
        pills: ['破例音群 ɣgw- / hyw- / myw-', '中古漢語 koṅ čo', '古突厥 kha gan / ga tun'],
      },
    ],
    tables: [
      {
        titleZh: 'OTA 外來詞對音表精華（Bialek 2026 Table 82, p.311）',
        sourceRef: 'Bialek 2026 Ch. 6 p.311',
        headers: ['古藏語拼寫 (OLT)', '古突厥語 (OTurk.)', '中古漢語 (MC)', '中古伊朗語 (MI)'],
        rows: [
          ['kh-', 'k', 'x', 'k'],
          ['g-', 'g', '#x / σɣ', '—'],
          ['-g', 'g', 'g / ɣ', '（MI 尾 -ɣ 亦譯 -g！）'],
          ['č- / -ṅ / -n', '— / ŋ / n', 'ʨ / ŋ / n', '— / — / n'],
          ['b- / m-', 'b / m', '— / m', 'β, b / m'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u06-d1',
        promptZh: 'Bialek 2026 第 6 章（p.311）用哪項外來詞對音證據，推翻了「古藏語音節尾 `-ɣ`（འ）發濁軟顎擦音 `[ɣ]`」的假說？',
        options: [
          '當中古伊朗語詞尾帶有真實的 `-ɣ` 時，古藏語一律用 `-g` 音譯而非 `-ɣ`，證明詞尾 `-ɣ` 只是無音值的佔位符',
          '中古漢語所有韻尾都用 `-ɣ` 翻譯',
          '古藏語寫本裡從未出現過字母 `འ`',
          '現代拉薩話裡 `-ɣ` 讀作捲舌音',
        ],
        answer: '當中古伊朗語詞尾帶有真實的 `-ɣ` 時，古藏語一律用 `-g` 音譯而非 `-ɣ`，證明詞尾 `-ɣ` 只是無音值的佔位符',
        explanationZh: '若古藏語詞尾 `-ɣ` 真讀 `[ɣ]`，音譯中古伊朗語尾 `-ɣ` 就該直接寫 `-ɣ`；但它卻寫作 `-g`，與第 8 章 `-ɣ` 觸發純元音型同化互相印證！',
      },
    ],
  },

  // =========================================================================
  // PART 2B: WORD CLASSES, MORPHONOLOGY, DERIVATION & INFLEXION (CH. 7–11)
  // =========================================================================
  'bo-ot-u07': {
    unitId: 'bo-ot-u07',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 7 章：古藏語十大詞類與「敬語類詞（Honorific Classifiers）」',
        badge: 'Bialek 2026 Ch. 7 (p.312–346 · PDF p.348)',
        bodyZh:
          'Bialek 第 7 章依據形態與句法分佈，將古藏語詞彙劃分為十大詞類：**1. 動詞、2. 名詞、3. 代詞、4. 形容詞、5. 副詞、6. 數詞與量詞、7. 後置詞、8. 敬語類詞（Honorific Classifiers）、9. 嘆詞、10. 附著詞素（Clitics）**。\n' +
          '• **獨具特色的「敬語類詞」（§7.8）**：諸如 `spyan`（尊目）、`phyag`（尊手）、`dbu`（尊首）、`sku`（尊身）、`źal`（尊口）等成分，在古藏語中不只當名詞，更作為語法化的敬語分類前綴大量派生敬語名詞與敬語動詞（如 `spyan+draṅs` 迎請、`phyag ɣchal` 頂禮／朝覲）！\n' +
          '• **人稱與指示代詞（§7.3）**：留意古藏語第三人稱領屬常用 `kho naɣī`（他的，見 PT 1288 Preamble），指示詞分近指 `ɣdi`、遠指 `de` 與古遠指 `phagi`（連寫！）。',
        pills: ['十大詞類', '敬語類詞 spyan / phyag / dbu', '代詞 kho naɣī / phagi'],
      },
      {
        titleZh: '附著詞素（Clitics, §7.10）：為何格助詞不是「名詞變格後綴」？',
        badge: 'Bialek 2026 Ch. 7.10 (p.345–346)',
        bodyZh:
          'Bialek 嚴格將藏語傳統所謂的「虛字／格助詞」定位為**附著詞素（Clitics）**，分兩大類：\n' +
          '1. **格附著詞素（Case Clitics）**：具有三大特性——(a) **群屈折（Group Inflexion）**：掛在整個名詞短語（NP）最末端，永不改變名詞自身詞幹形態；(b) **跨範疇（Transcategorial）**：既能接名詞標格位，也能直接接動詞構成副動詞從句（如 `=nas` 離格→順承副動詞、`=kyis` 作格→原因／轉折副動詞）；(c) **多功能（Multifunctional）**。\n' +
          '2. **篇章附著詞素（Discourse Clitics）**：如焦點／話題標記 `=ni`、添加 `=kyaṅ/=yaṅ`、終結 `=go/…/=to`、引語 `=čes` 等。',
        pills: ['群屈折 Group Inflexion', '跨範疇 Transcategorial', '格附著 vs. 篇章附著'],
      },
    ],
    drills: [
      {
        id: 'boot-u07-d1',
        promptZh: 'Bialek 2026 第 7 章為何將古藏語的格標記（如 `=gyis`, `=du`, `=nas`）定性為「附著詞素（Clitics）」而非類似梵語的名詞格屈折後綴？',
        options: [
          '它們掛在整個名詞短語最末端（群屈折），不改變名詞詞幹，且可跨範疇接於動詞形成副動詞',
          '它們只能放在句子最開頭',
          '它們在古藏語中全都有獨立重音且可單獨成句',
          '它們只出現在外來借詞後方',
        ],
        answer: '它們掛在整個名詞短語最末端（群屈折），不改變名詞詞幹，且可跨範疇接於動詞形成副動詞',
        explanationZh: '不同於梵語每個修飾語與名詞都要逐詞變格，藏語採「群屈折」，只在整個 NP 末尾加一次格附著詞素，且同一附著詞素能直接接動詞構成副動詞！',
      },
    ],
  },

  'bo-ot-u08': {
    unitId: 'bo-ot-u08',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 8 章：附著詞素同化的黃金分水嶺——響音 vs. 阻音',
        badge: 'Bialek 2026 Ch. 8 (p.347–370 · PDF p.383)',
        bodyZh:
          '初學藏文的人總覺得助詞變體（`kyi/gyi/gi/ɣi`、`tu/du/ru/su/-r`、`čiṅ/źiṅ/śiṅ`、`čes/źes`）繁雜難背。Bialek 第 8 章揭示其背後**單一而極其規律的形態音位大法則**：\n' +
          '• **核心分水嶺**：一切同化都取決於前音節韻尾屬於**響音（Sonorants：`[-ŋ], [-n], [-m], [-r], [-l], -V` 含 `-ɣ`）**還是**阻音（Obstruents：`[-g], [-d], [-b], [-s]`）**！\n' +
          '  - 舉例：持續附著 `=źiṅ`、引語 `=čes` 與名詞化 `=pa`，在響音與阻音之間劃出清晰界線。\n' +
          '• **韻尾 `[-s]` 的強勢同化與清化**：在 `-s` 後方，多個附著詞素要麼發生**完全同化**（終點格 `=su`、持續 `=śiṅ`），要麼發生**清化**（屬格 `=kyi`、添加 `=kyaṅ`）。\n' +
          '• **後加 `-ɣ` 表現等同元音**：凡有資料可驗之處，`-ɣ` 觸發的形態音位變化**與純開音節元音完全一致**，再度證實詞尾 `-ɣ` 無輔音音值！',
        pills: ['響音 (-ŋ/-n/-m/-r/-l/-V) vs. 阻音 (-g/-d/-b/-s)', '-s 尾同化與清化', '尾 -ɣ 表現等同純元音'],
      },
      {
        titleZh: '古藏語 `da drag` (`-d`) 對附著詞素的活生生支配力',
        badge: 'Bialek 2026 Ch. 8.2 (p.348–368)',
        bodyZh:
          '為什麼古典藏語裡，動詞 `gyur`、`phyin`、`bstan`、`bsal` 明明以響音 `-r / -n / -l` 結尾，後方的終結助詞卻不寫 `ro / no / lo`，反而要寫阻音型的 **`to` / `te` / `čiṅ` / `kyi`**？\n' +
          '在古藏語裡這根本不是「例外」——因為 OTA 寫本**老老實實把阻音 `da drag` (`-d`) 寫出來了**（`gyurd=to`、`nold=nas`、`mǰald=te`、`bcald=kyis`）！古典藏語刪掉了字母 `-d`，卻硬生生把 `-d` 引發的清阻音同化遺留了下來！',
        pills: ['gyurd=to（非例外！）', 'bcald=kyis', '古藏語解開古典助詞「例外」之謎'],
      },
    ],
    tables: [
      {
        titleZh: '古藏語核心附著詞素形態音位變體速查（Bialek 2026 §8.2）',
        sourceRef: 'Bialek 2026 Ch. 8 p.348–370',
        headers: ['附著詞素', '阻音 -g/-d/-b (+da drag)', '阻音 -s', '響音 -ŋ/-n/-m/-r/-l', '開音節 -V / -ɣ'],
        rows: [
          ['屬格 GEN / 作格 ERG', '=kyi / =kyis (-g 後 =gi/gis)', '=kyi / =kyis', '=gyi / =gyis', '=ɣi (連寫 -ɣi) / =s'],
          ['終點格 TERM', '=tu (-g/-b 後 =tu, -d 後 =du/tu)', '=su (完全同化)', '=du (-r 尾常 =du)', '=ru / =-r'],
          ['持續副動詞 DUR', '=čiṅ', '=śiṅ (完全同化)', '=źiṅ', '=źiṅ'],
          ['順承副動詞 GER', '=te (-d 後常連寫)', '=ste', '=ste / =te', '=ste'],
          ['引語標記 QUOT', '=čes (古藏常用)', '=čes / =śes', '=źes / =čes', '=źes / =čes'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u08-d1',
        promptZh: '依 Bialek 2026 第 8 章，古藏語中為何 `gyur`、`bstan`、`mǰal` 等動詞後方要接阻音型的 `=to / =te / =kyis`？',
        options: [
          '它們在古藏語原本帶有實際書寫的阻音再次後加字 `da drag` (`-d`)，觸發了正常的阻音同化',
          '純屬吐蕃書記員隨意混用',
          '因為它們全是外來借詞',
          '因為 `-r/-n/-l` 在古藏語屬於清塞音',
        ],
        answer: '它們在古藏語原本帶有實際書寫的阻音再次後加字 `da drag` (`-d`)，觸發了正常的阻音同化',
        explanationZh: '古典藏語刪除了 `da drag` 卻保留其同化結果，致使學習者以為是特例；回到古藏語寫本，一切回歸嚴整的阻音／響音形態音位規律！',
      },
    ],
  },

  'bo-ot-u09': {
    unitId: 'bo-ot-u09',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 9 章：非音節派生——前綴（`s-`, `ɣ-`, `g-/d-`, `b-`, `m-`, `r-`, `l-`）',
        badge: 'Bialek 2026 Ch. 9.1 (p.371–410 · PDF p.407)',
        bodyZh:
          '藏語史上最古老、最具造詞威力的構詞層，是以「單個無元音輔音」直接附加於詞根前後的**非音節派生（Non-syllabic Derivation）**。Bialek 第 9 章對所有輔音前綴進行窮盡式語義重建：\n' +
          '• **使動／增價前綴 `s-`**：將自動詞或名詞派生為他動使役動詞（如 `√gyur` 變 → `sgyur` 使變／翻譯；`√khor` 轉 → `skor` 使轉；`√grub` 成 → `sgrub` 使成），亦能從身體／自然名詞派生動詞。\n' +
          '• **自致／減價前綴 `ɣ-`**：對應 `s-` 的另一極，常表示無外部施事的自動變化或減價自致（如 `ɣgyur` 自變、`ɣkhor` 自轉、`ɣdus` 聚集、`ɣchal` 請求 ↔ `scol` 賜予）。\n' +
          '• **其餘前綴**：`b-`（完成／名詞化）、`g-/d-`（分類／及物派生）、`m-`（身體部位、親屬與靜態狀態名詞如 `mgo` 頭、`myig` 眼、`mtho` 高）、`r-` / `l-`（古老名詞與空間動詞前綴）。',
        pills: ['s- 使動/增價', 'ɣ- 自動/自致', 'm- 靜態/身體親屬', 'g-/d-/b-/r-/l- 歷史前綴'],
      },
      {
        titleZh: '非音節後綴（`-d, -s, -n, -ṅ`）與古老環綴 `s—s`（§9.2–9.3）',
        badge: 'Bialek 2026 Ch. 9.2–9.3 (p.410–436)',
        bodyZh:
          '• **後綴派生（§9.2）**：\n' +
          '  - **`-s`**：極高產的名詞化後綴（將動詞或詞根化為抽象或結果名詞，如 `√grag` → `grags` 名聲、`√rgyu` → `rgyus` 脈絡）。\n' +
          '  - **`-n`**：形容詞／分詞性派生後綴（如古語 `skan` *「說話的」< `skad` 言語，保留於成語 `re ma skan`）。\n' +
          '  - **`-d`**：動詞派生或完成相關後綴（與 `da drag` 同源）。\n' +
          '• **環綴 `s—s`（§9.3.5, p.436）**：Bialek 論證了 5 個珍貴的 `s—s` 環綴名詞化石（與上古漢語 `*s-…-s` 名詞化環綴呼應！）：如 **`sras`**（尊子，本義「肖似者」< `*s+ᶰra+s` < `√ra` `ɣdra` 相似，早於 D-增音！）、**`sdiṅs`**（平面 < `√ᶰdiŋ` 鋪展）、**`srubs`**（縫隙 < `rub` 聚攏）。',
        pills: ['後綴 -s 名詞化', '後綴 -n 形容詞化', '環綴 s—s：sras / sdiṅs / srubs'],
      },
    ],
    tables: [
      {
        titleZh: '古藏語核心非音節派生對照表（Bialek 2026 Ch. 9）',
        sourceRef: 'Bialek 2026 Ch. 9 p.374–436',
        headers: ['派生手段', '核心詞綴', '主要語義功能', '古藏語典型例證'],
        rows: [
          ['使動前綴', 's-', '增價、使動、致事', 'ɣgyur（變）→ sgyur（翻譯）；ɣchal（求）↔ scol（賜）'],
          ['減價前綴', 'ɣ-', '自動、自致、反被動傾向', 'ɣdus（聚集）、ɣphos（遷徙）、ɣkhus（反叛）'],
          ['名詞／靜態前綴', 'm-', '不可讓渡身體／親屬／狀態', 'mgo（頭）、mčhin（肝）、mtho（高）'],
          ['名詞化後綴', '-s', '動作結果／抽象名詞', '√ra → sras；√diŋ → sdiṅs；√bśad → bśads'],
          ['形容詞後綴', '-n', '從名詞／詞根派生性質詞', 'skad（語）→ skan（言說的，見 re ma skan）'],
          ['名詞化環綴', 's—s', '古老漢藏同源名詞環綴', 'sras（子）、sdiṅs（平面）、sribs（暗）、srubs（縫）'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u09-d1',
        promptZh: '依 Bialek 2026 §9.3.5（p.436），古藏語敬語「子」`sras` 是由詞根 `√ra`（`ɣdra`「相似」）透過哪個古老構詞手段派生而來？',
        options: [
          '名詞化環綴 `s—s`（`*s+ᶰra+s > sras`，本義「肖似者」，早於 D-增音 `ɣdra`）',
          '雙音節複合詞 `sa + ras`',
          '來自梵語 `suta` 的音譯借詞',
          '動詞祈使幹 `v4` 轉類',
        ],
        answer: '名詞化環綴 `s—s`（`*s+ᶰra+s > sras`，本義「肖似者」，早於 D-增音 `ɣdra`）',
        explanationZh: 'Bialek 指出 `sras` 與 `sdiṅs`、`sribs`、`srubs`、`smos` 共同保存了早於 D-增音的古老 `s—s` 名詞化環綴！',
      },
    ],
  },

  'bo-ot-u10': {
    unitId: 'bo-ot-u10',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 10 章：音節派生、轉類、複合詞、重疊、截縮與併入',
        badge: 'Bialek 2026 Ch. 10.1–10.6 (p.437–466 · PDF p.473)',
        bodyZh:
          '相較第 9 章古老的非音節輔音構詞，第 10 章整理古藏語期**仍高度活潑的八大構詞法**：\n' +
          '1. **音節派生（§10.1）**：以 `=pa / =po / =ma / =mo / =ka / =čan` 等音節詞綴造出施事名詞、陰陽性區分與抽象詞（如 `bcan+po` 贊普 ↔ `bcan+mo` 贊蒙／王妃、`bruṅ+pa` 牧官）。\n' +
          '2. **複合詞（Compounding, §10.3）**：極其發達，分並列複合（`pha ma` 父母）、偏正複合（`bod+yul` 吐蕃地、`dbyar+ɣdun` 夏盟、`gnag+nad` 牛疫）與向心／離心複合。\n' +
          '3. **重疊（§10.4）與截縮（Clipping, §10.5）**：如 `rab rib`（昏暗），以及雙音節複合詞截去各詞第二音節組新詞（藏語極具特色的四字縮二字構詞法）。\n' +
          '4. **名詞併入（Incorporation, §10.6）**：名詞脫去格標記直接融入動詞構成單一事件表達（詳見第 13 章）。',
        pills: ['音節詞綴 +po / +mo / +pa', '並列與偏正複合詞', '截縮構詞 Clipping', '重疊與名詞併入'],
      },
      {
        titleZh: '複雜敬語（§10.7）與古藏語極為稀少的外來普通借詞（§10.8）',
        badge: 'Bialek 2026 Ch. 10.7–10.8 (p.467–470)',
        bodyZh:
          '• **複雜敬語（Complex Honorifics）**：由敬語類詞與普通名詞或動詞層層複合而成（如 `spyan+draṅs` 迎請、`sku+mkhar` 尊堡、`źal+čhe` 裁決），在吐蕃宮廷檔案中系統運行。\n' +
          '• **借詞純度驚人（p.470）**：與後世吸收大量梵漢借詞不同，OTA 語料展現極高的本土詞彙純度——`kha gan`（可汗）、`ga tun`（可敦）皆作為外邦專名頭銜處理；全 OTA 語料中迄今唯一確認的**普通名詞借詞**僅有 **`bag ma`**（「新娘」，由借詞 `bag` 加本土陰性音節詞綴 `=ma` 派生而成）！',
        pills: ['複雜敬語複合', 'OTA 唯一普通借詞 bag ma', '高本土詞彙純度'],
      },
    ],
    drills: [
      {
        id: 'boot-u10-d1',
        promptZh: '依 Bialek 2026 §10.8（p.470），在《大事紀年》語料中，迄今唯一被確認納入普通名詞系統並接上本土詞綴 `=ma` 的外來借詞是？',
        options: [
          'bag ma（新娘，由借詞 `bag` ＋ 音節詞綴 `=ma` 構成）',
          'bcan po（贊普）',
          'dbyar ɣdun（夏盟）',
          'blon čhen po（大論）',
        ],
        answer: 'bag ma（新娘，由借詞 `bag` ＋ 音節詞綴 `=ma` 構成）',
        explanationZh: 'Bialek 強調 `kha gan`（可汗）、`ga tun`（可敦）在 OTA 中被視為外邦專名頭銜，唯獨 `bag ma` 真正融入普通名詞詞彙！',
      },
    ],
  },

  'bo-ot-u11': {
    unitId: 'bo-ot-u11',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 11 章：動詞是古藏語唯一的屈折詞類（為何 OTA 零分析式？）',
        badge: 'Bialek 2026 Ch. 11 (p.471–518 · PDF p.507)',
        bodyZh:
          '第 11 章是古藏語形態學的心臟：\n' +
          '1. **唯一屈折詞類**：古藏語名詞、形容詞、代詞全靠外部附著詞素（clitics）表語法關係，**唯有動詞透過內部詞幹變化（前加字、後加字 `-s/-d`、聲母清濁送氣交替與元音交替）進行真正屈折**！\n' +
          '2. **形態自足、分析式極罕（p.471）**：古典與現代藏語動輒使用「動詞＋助動詞」的分析式（如 `bźag pa yin`），但 Bialek 統計顯示：**全《大事紀年》（OTA）中竟然一個分析式動詞結構都沒有**！整個吐蕃帝國中部碑銘裡也只找到 3 例（如諧拉康碑 `bźag pa yin`、工布摩崖 `gces śiṅ mčhis`）。這證明古藏語動詞四幹本身仍直接承擔完整的體與語氣功能！',
        pills: ['動詞＝唯一屈折詞類', 'OTA 中零分析式結構', '四幹形態功能完全活用'],
      },
      {
        titleZh: '評析《性入法》與古藏語動詞四幹（v1 / v2 / v3 / v4）元音交替模式',
        badge: 'Bialek 2026 Ch. 11.1–11.3 & Table 148 (p.471–518)',
        bodyZh:
          '傳統藏文文法《性入法》（*Rtags kyi ɣǰug pa*）以「自／他（`bdag / gźan`）」與三時解釋動詞前加字，雖具歷史價值卻無法涵蓋古藏語全貌。Bialek 採用中性而精準的四幹標號：\n' +
          '• **`v1`（未完成幹 npfv）** · **`v2`（完成幹 pfv，常帶 `b-` 與 `-s / da drag -d`）** · **`v3`（未來／義務幹）** · **`v4`（祈使幹 imp，常現 `o` 元音與送氣化）**。\n' +
          '• **元音交替模式 4（Table 148, p.518）**：僅三個動詞呈現 `o – a – a – o` 特殊模式（如 `√ʑag`：`ɣǰog / bźag / gźag / †źogs` 放置；`√tags`：`ɣdogs / btags / gdags / thogs` 繫縛；`√ʦal`：`ɣchol / bcald / bcal / chold` 尋求，其原 `v1` 實為 `*ɣchal`，因語義分化「尋求→想要」才改造為 `ɣchol`）！',
        pills: ['v1 未完成 / v2 完成 / v3 未來 / v4 祈使', '評析《性入法》', 'Table 148 四幹元音交替'],
      },
    ],
    tables: [
      {
        titleZh: '古藏語四幹屈折與元音交替模式 4 範例（Bialek 2026 Table 148, p.518）',
        sourceRef: 'Bialek 2026 Ch. 11 p.518',
        headers: ['詞根 √', 'v1 (未完成)', 'v2 (完成)', 'v3 (未來)', 'v4 (祈使)', '詞義與演變備註'],
        rows: [
          ['√ʑag', 'ɣǰog', 'bźag', 'gźag', '†źogs', '放置（o–a–a–o 交替）'],
          ['√tags / √dags', 'ɣdogs', 'btags', 'gdags', 'thogs', '繫縛（受音節配列約束）'],
          ['√ʦal', 'ɣchol', 'bcald', 'bcal', 'chold', '尋求（v2/v4 保留 da drag -d！原 v1 為 *ɣchal）'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u11-d1',
        promptZh: '關於古藏語《大事紀年》（OTA）的動詞系統，Bialek 2026 第 11 章（p.471）揭示了哪一項極具時代意義的事實？',
        options: [
          '全 OTA 語料中完全沒有出現「分析式動詞結構（如 V + pa yin）」，動詞四幹本身直接獨立承擔體與語氣功能',
          'OTA 所有動詞都已經簡化為單一詞幹，全靠示證助動詞表達時態',
          'OTA 中名詞和形容詞也像動詞一樣進行四幹屈折',
          'OTA 動詞完全不使用任何前加字或後加字',
        ],
        answer: '全 OTA 語料中完全沒有出現「分析式動詞結構（如 V + pa yin）」，動詞四幹本身直接獨立承擔體與語氣功能',
        explanationZh: '分析式結構（`V + pa yin` 等）是在更晚近的藏語才逐步興起的；整個吐蕃中期碑銘也僅見 3 例，OTA 更是 0 例！',
      },
    ],
  },

  // =========================================================================
  // PART 2C: NP, VP, SIMPLE CLAUSE, VALENCY & GRAMMATICAL RELATIONS (CH. 12–16)
  // =========================================================================
  'bo-ot-u12': {
    unitId: 'bo-ot-u12',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 12 章：古藏語名詞格範疇全表與群屈折（Group Inflexion）',
        badge: 'Bialek 2026 Ch. 12.1–12.3 (p.519–572 · PDF p.555)',
        bodyZh:
          'Bialek 第 12 章屏棄強套梵語七格的傳統，依古藏語自身語法功能建立精密的格附著體系：\n' +
          '• **核心論元格**：**通格（ABS `∅`）**標不及物主語 S 與及物受事 P；**作格（ERG `=gyis/=s`）**標及物施事 A 與工具。\n' +
          '• **語義空間格（細緻分工，遠非古典「統稱 la don」）**：\n' +
          '  - **向格（Allative `=la`）**：間接賓語／領受者、方向目標。\n' +
          '  - **內位格（Inessive `=na`）**：靜態空間內部「在……之中」與條件從句。\n' +
          '  - **終點格（Terminative `=du/=tu/=su/=ru/=-r`）**：動態抵達終點、結果狀態、職位轉變（`rgyal+phor bčhug`「立為王」）。\n' +
          '  - **離格（Elative `=nas`）**（自內部而出／時間起點）vs. **界格（Delative `=las`）**（自表面分離／比較基準）。\n' +
          '  - **屬格（GEN `=gyi`）** 與 **伴隨格（COM `=daṅ`）**。',
        pills: ['Allative =la vs. Inessive =na vs. Terminative =du', 'Elative =nas vs. Delative =las', '群屈折掛於 NP 最末'],
      },
      {
        titleZh: '六大名詞短語結構與事件名詞化（Event Nominalisation, §12.4–12.10）',
        badge: 'Bialek 2026 Ch. 12.4–12.10 (p.572–603)',
        bodyZh:
          '古藏語名詞短語內部呈現嚴格的層級結構：修飾短語（Attributive）、並列短語（Coordinative）、限定短語（Determinative）、同位短語（Appositional，在 OTA 職官＋人名中極高頻，如 `blon čhen po mgar stoṅ rcan`）、後置詞短語與比較短語。\n' +
          '• **事件名詞化（§12.10, p.603）**：將整個完整小句以 `=pa` 名詞化後，再以屬格 `=ɣī` 修飾總結名詞（如 `rcis`「計帳／清冊」）：\n' +
          '  `bruṅ+pa seṅ_go mon_bu bčhug=paɣī rcis`（「任命牧官僧果蒙布之計帳」，ITJ 750: 211–212），展現吐蕃行政檔案高度濃縮的公文句法！',
        pills: ['同位職官短語 Appositional NP', '事件名詞化 V=paɣī + N', '公文壓縮句法'],
      },
    ],
    tables: [
      {
        titleZh: 'Bialek 2026 古藏語十格附著詞素功能對照表（Ch. 12.1）',
        sourceRef: 'Bialek 2026 Ch. 12 p.520–568',
        headers: ['格名（Bialek 術語）', '形式', '核心名詞功能', '跨範疇從句功能'],
        rows: [
          ['通格 Absolutive (ABS)', '∅', 'S（不及物主語）、P（受事）', '—'],
          ['作格 Ergative (ERG)', '=gyis / =kyis / =gis / =s', 'A（及物施事）、工具', '原因／轉折副動詞'],
          ['屬格 Genitive (GEN)', '=gyi / =kyi / =gi / =ɣi', '領屬、限定修飾', '對比／轉折聯繫'],
          ['向格 Allative (ALL)', '=la', '領受者、受益者、空間指向', '並列／讓步副動詞'],
          ['內位格 Inessive (INESS)', '=na', '靜態位置「在內」', '條件／時間副動詞「若／當」'],
          ['終點格 Terminative (TERM)', '=du / =tu / =su / =ru / =-r', '抵達終點、結果、身分轉化', '目的從句（Purposive）'],
          ['離格 Elative (EL)', '=nas', '起點「從……而出」', '順承副動詞「……之後」'],
          ['界格 Delative (DEL)', '=las', '來源、分離、比較基準', '比較／對比從句'],
          ['伴隨格 Comitative (COM)', '=daṅ', '共同參與者、並列名詞', '同時／緊承副動詞（=pa=daṅ）'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u12-d1',
        promptZh: '在 Bialek 2026 第 12 章的格位體系中，吐蕃檔案慣用語 `na_rī_ba_ba rgyal+phor bčhug`（「立那日巴瓦為王」）中，`rgyal+phor` 末尾的 `=-r` 屬於哪一格？',
        options: [
          '終點格（Terminative `=du/-r`），標示轉變後的結果身分',
          '作格（Ergative），標示施事者',
          '離格（Elative），標示離開王位',
          '伴隨格（Comitative），標示與國王同行',
        ],
        answer: '終點格（Terminative `=du/-r`），標示轉變後的結果身分',
        explanationZh: '終點格除了空間抵達終點外，在吐蕃官書中極常標記冊封／任命的目標職位（如 `rgyal phor bčhug` 立為王、`blon čhen phor bčug` 拜為大論）。',
      },
    ],
  },

  'bo-ot-u13': {
    unitId: 'bo-ot-u13',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 13 章：動詞族、體範疇、語義角色與施動性（Agency）',
        badge: 'Bialek 2026 Ch. 13.1–13.6 (p.604–664 · PDF p.640)',
        bodyZh:
          '第 13 章深入剖析古藏語動詞短語（VP）的內部語義與句法結構：\n' +
          '• **動詞族（Verb Family, §13.1）**：由同一詞根經前／後綴派生出的自動、他動、使動與敬謙動詞群（例如 `√gal / √gyur / √sgyur`）。\n' +
          '• **核心語法範疇（§13.5）**：古藏語動詞核心區分是**體（Aspect：完成 `pfv` vs. 未完成 `npfv`）**與語氣（祈使 `imp`），而非印歐語式的絕對時態（Tense）！\n' +
          '• **語義角色與施動性（§13.6）**：動詞的論元結構（Argument Structure）明確區分施事（Agent）、刺激源（Stimulus）、經歷者（Experiencer）、領受者（Recipient）、受益者（Beneficiary）、受事（Patient）與客體（Theme），直接決定句法格位指派！',
        pills: ['動詞族 Verb Family', '體（pfv/npfv）先於時態', '語義角色與論元結構'],
      },
      {
        titleZh: '輕動詞（LV）、名詞併入、名源動詞與 OLT 罕見複合動詞（§13.7–13.10）',
        badge: 'Bialek 2026 Ch. 13.7–13.10 (p.665–679)',
        bodyZh:
          '• **輕動詞結構（Light Verbs, §13.7）**：實義名詞搭配語義虛化的輕動詞構成複合謂詞，例如 PT 1288 的 **`bkyon phab`**（「降下斥責」＝嚴斥、`phab` 標為 `LV`）。\n' +
          '• **名詞併入（§13.8）**：如 `glo_ba riṅs`（心離＝背叛）、`pyag ɣcal`（手請＝頂禮朝覲），併入名詞緊貼動詞前且不取格標記。\n' +
          '• **極其稀少的真複合動詞（§13.10, p.679）**：Bialek 在 394 個 OLT 複合詞中僅發現 **4 個真正的複合動詞**：\n' +
          '  1. **`dku ɣpel`**（顯露 < `*dku źiṅ ɣphel`）\n' +
          '  2. **`mǰal dum`**（會盟和解 < `*mǰald čiṅ ɣdum`）\n' +
          '  3. **`bsnan bskyed`**（擴展增添 < `*snon źiṅ skyed`）\n' +
          '  4. **`phyi dal`**（遲延 < `*phyi la dal`，出自 OTA）',
        pills: ['輕動詞 bkyon phab', '名詞併入無格標記', '全 OLT 僅 4 個真複合動詞'],
      },
    ],
    drills: [
      {
        id: 'boot-u13-d1',
        promptZh: '依 Bialek 2026 §13.10（p.679），古藏語 394 個複合詞裡僅存 4 個真正的「複合動詞」，下列哪一組全屬其列？',
        options: [
          'dku ɣpel（顯露）、mǰal dum（會盟和解）、bsnan bskyed（增添）、phyi dal（遲延）',
          'bod yul（吐蕃地）、dbyar ɣdun（夏盟）、gnag nad（牛疫）',
          'bcan po（贊普）、blon čhen po（大論）',
          'pa yin / gi ʼdug / byung song',
        ],
        answer: 'dku ɣpel（顯露）、mǰal dum（會盟和解）、bsnan bskyed（增添）、phyi dal（遲延）',
        explanationZh: '絕大多數含動詞詞素的 OLT 複合詞最終成為名詞或形容詞；這 4 個是由副動詞或並列短語凝結而成的極珍貴複合動詞！',
      },
    ],
  },

  'bo-ot-u14': {
    unitId: 'bo-ot-u14',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 14 章：簡單句七大陳述句型（含無人稱句與配價框架）',
        badge: 'Bialek 2026 Ch. 14.1–14.7 (p.680–709 · PDF p.716)',
        bodyZh:
          'Bialek 第 14 章將古藏語簡單句嚴格按謂語性質與論元數量分為七大基本句型：\n' +
          '1. **名詞句（Nominal Clause）**：無繫詞，兩名詞短語直接並列作判斷（常見於編年日期與銘文）。\n' +
          '2. **無人稱句（Impersonal Clause, §14.2）**：古藏語**完全不需要英文 it / 德文 es 般的「虛設主語（dummy subject）」**，自然天象或無特定施事事件直接出謂語。\n' +
          '3. **繫詞句（Copula `yin`）** 與 **存在句（Existential `mčhis / yod / bźugs`）**。\n' +
          '4. **不及物句 `[ABS]`**、**及物句 `[ERG – ABS]`**、**雙及物句 `[ERG – ALL – ABS]`**（如授與官職、進貢賦稅）。',
        pills: ['無虛設主語（Impersonal）', '不及物 [ABS]', '及物 [ERG–ABS]', '雙及物 [ERG–ALL–ABS]'],
      },
      {
        titleZh: '古藏語否定（`myi / ma / re ma skan`）、疑問與祈使句（§14.8–14.10）',
        badge: 'Bialek 2026 Ch. 14.8–14.10 (p.710–745)',
        bodyZh:
          '• **否定句（§14.8）**：未完成幹 `v1`（及未來幹 `v3`）前用 **`myi`**（帶古顎化 `y`！）；完成幹 `v2` 與禁止式（Prohibitive）前用 **`ma`**。\n' +
          '• **古藏語珍稀禁止成語 `re ma skan`（p.745）**：Bialek 考出 `re` 為不定代詞「某物」（遇否定變「毫無」），`skan` 為已古語化的形容詞派生詞「言說的」（< `skad`），整句字面為「切莫出聲！」，後經成語化用於各種強烈禁戒句！\n' +
          '• **疑問句（§14.9）**：是非問加句末疑問附著詞素（`=ɣam` 等同化變體）；特指問含疑問代詞 `su / či / gaṅ` 並置於動詞前。\n' +
          '• **祈使句（§14.10）**：動詞用祈使幹 `v4`（若無獨立 `v4` 則借用其他幹）並常配祈使附著詞素 `=śig / =čig / =źig`。',
        pills: ['未完成 myi vs. 完成/禁止 ma', '古成語 re ma skan', '疑問 =ɣam', '祈使 v4 + =śig'],
      },
    ],
    drills: [
      {
        id: 'boot-u14-d1',
        promptZh: '依 Bialek 2026 §14.8（p.745），古藏語卜辭寫本（IOL Tib J 740）中出現的慣用禁止句 `re ma skan`，其歷史詞源分析應為？',
        options: [
          '不定代詞 `re`（遇否定為「毫無」）＋ 禁止詞 `ma` ＋ 由 `skad`（言語）派生的古詞 `skan`（「切莫出聲」）',
          '現代拉薩話「不要去」的拼寫錯誤',
          '「山嶺（ri）不可攀登」',
          '梵語 `rakṣa` 的音譯',
        ],
        answer: '不定代詞 `re`（遇否定為「毫無」）＋ 禁止詞 `ma` ＋ 由 `skad`（言語）派生的古詞 `skan`（「切莫出聲」）',
        explanationZh: '`skan` 在古藏語期就已成古語化石，由 `skad` 加形容詞後綴 `-n` 構成，與 `re + ma` 凝結為強烈禁戒語！',
      },
    ],
  },

  'bo-ot-u15': {
    unitId: 'bo-ot-u15',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 15 章：古藏語五大配價改變構式（Valency-Changing Constructions）',
        badge: 'Bialek 2026 Ch. 15 (p.746–766 · PDF p.782)',
        bodyZh:
          'Bialek 第 15 章打破「藏語沒有被動與語態構式」的舊見，在古藏語語料中系統辨識出五大改變動詞論元數量的機制：\n' +
          '• **三大減價構式（Valency-Decreasing）**：\n' +
          '  1. **被動（Passive, §15.1）**：降格或隱去施事 A，提升受事 P 為通格主語。\n' +
          '  2. **反被動（Antipassive, §15.2）**：降格或省去非特定受事 P，使及物動詞轉為不及物格局。\n' +
          '  3. **自致（Autocausative, §15.5）**：以 `ɣ-` 前綴標示動作由主語自身引發並作用於自身（如 `dbyar+ɣdun zu_spug=du ɣdus`「夏盟聚於祖布」、`po_braṅ ɣphoste`「王庭遷徙」）。\n' +
          '• **兩大增價構式（Valency-Increasing）**：\n' +
          '  4. **使動（Causative, §15.3）**：以 `s-` 前綴（或分析式 `bčug`）引入外部施事者。\n' +
          '  5. **施用（Applicative, §15.4）**：把外圍狀語（adjunct，如地點、對象）提升納入動詞論元結構中成為核心施用賓語！',
        pills: ['減價：被動 / 反被動 / ɣ-自致', '增價：s-使動 / 施用 Applicative'],
      },
      {
        titleZh: '黃金最小對立對：二價自致 `ɣchal`（祈求）↔ 三價使動 `scol`（賜予）',
        badge: 'Bialek 2026 Ch. 15.5 (p.766)',
        bodyZh:
          'Bialek 在第 15 章結尾（p.766）以這對經典動詞總結 `ɣ-` 與 `s-` 的本質差異：\n' +
          '• **二價 `ɣchal`**（祈求／頂禮，如 PT 1288:50 `ɣa_źa maṅ+po pyag ɣcalte`「吐谷渾眾人前來朝覲」）：含 `ɣ-` 前綴，論元結構少一個外部致事施事。\n' +
          '• **三價 `scol`**（賜予／降旨，如 `bkaɣ scald` 下詔、`bro scal` 賜盟誓）：加上 `s-` 使動前綴後**擴增了一個施事論元**，原來 `ɣchal` 的主語則降格成為 `scol` 的賓語！',
        pills: ['bivalent ɣchal ↔ trivalent scol', 's- 增施事 vs. ɣ- 減施事'],
      },
    ],
    tables: [
      {
        titleZh: '古藏語五大配價改變構式總覽（Bialek 2026 Ch. 15）',
        sourceRef: 'Bialek 2026 Ch. 15 p.746–766',
        headers: ['構式名稱', '論元增減方向', '核心句法／形態效應', 'OTA 典型例證'],
        rows: [
          ['被動 Passive', '減價 (−1)', '壓抑／降格施事 A，突出受事 P', '無施事之受動陳述句'],
          ['反被動 Antipassive', '減價 (−1)', '降格／隱去受事 P，及物轉不及物', '聚焦動作本身之不帶賓句'],
          ['自致 Autocausative', '減價 (−1)', '前綴 ɣ- 去除外部施事，主語自發變化', 'dbyar+ɣdun ɣdus（夏盟聚集）、po_braṅ ɣphos（王庭遷）'],
          ['使動 Causative', '增價 (+1)', '前綴 s- 引入新施事，原主語變賓語', 'scol（賜予）↔ ɣchal（祈求）；sgyur ↔ ɣgyur'],
          ['施用 Applicative', '增價 (+1)', '將外圍狀語成分納入動詞論元賓語', '空間／受益狀語升格為核心賓語'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u15-d1',
        promptZh: '依 Bialek 2026 §15.5（p.766），二價動詞 `ɣchal`（祈求）與三價動詞 `scol`（賜予）的對立，最直接印證了哪項古藏語形態句法規律？',
        options: [
          '`ɣ-` 自致構式減少論元數量，而 `s-` 使動構式擴增一個外部施事論元並使原主語降格為賓語',
          '`ɣ-` 表示未來時，`s-` 表示過去時',
          '`ɣchal` 是敬語，`scol` 是粗俗語',
          '兩者只是同一動詞的不同地域拼法，論元數量完全相同',
        ],
        answer: '`ɣ-` 自致構式減少論元數量，而 `s-` 使動構式擴增一個外部施事論元並使原主語降格為賓語',
        explanationZh: '`ɣ-` vs. `s-` 的核心語法差異正在於論元增減（valency change）：`s-` 引入施事使二價變三價！',
      },
    ],
  },

  'bo-ot-u16': {
    unitId: 'bo-ot-u16',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 16 章：古藏語需要「語法關係（Grammatical Relations）」嗎？',
        badge: 'Bialek 2026 Ch. 16 (p.767–800 · PDF p.803)',
        bodyZh:
          '藏語沒有動詞人稱一致，又是作格型（Ergative）語言，因此學界曾爭論「藏語到底有沒有主語（Subject）與賓語（Object）？」Bialek 第 16 章透過嚴格的句法測試給出肯定答案：\n' +
          '• **古藏語存在獨立於格標記之外的「主語（Subject）」**：無論在不及物句（帶通格 `ABS`）還是及物句（帶作格 `ERG`），在跨小句的**同指省略（Control of Zero Anaphora）**、副動詞 `=ste / =nas` 的主語共享與祈使句對象上，A（及物施事）與 S（不及物主語）皆表現出高度一致的「主語行為」（即句法賓格性 Syntactic Accusativity 疊加於形態作格性之上）！',
        pills: ['形態作格 + 句法主語', '同指省略測試', 'Subject > Object > IO > Oblique'],
      },
      {
        titleZh: '語義角色 → 語法關係的實證映射層級（Mapping Hierarchy, §16.3 p.800）',
        badge: 'Bialek 2026 Ch. 16.3 (p.797–800)',
        bodyZh:
          'Bialek 歸納出一套依語境共存論元逐級填入的映射律——先依**語法關係層級**：\n' +
          '**`Subject（主語） > Direct Object（直接賓語） > Indirect Object（間接賓語） > Oblique（斜格）`**\n' +
          '再依古藏語實證**語義角色優先序列**依序指派：\n' +
          '**`AGT（施事） > STIM（刺激源） > EXP（經歷者） > REC/BEN（領受／受益者） > PAT/THEME（受事／客體） > GOAL/LOC/RES（目標／處所／結果）`**\n' +
          '• 例如：只要句中有 `AGT`，`AGT` 必占主語；若同時存在 `REC/BEN` 與 `PAT`，則 `PAT` 填直接賓語（ABS），`REC/BEN` 填間接賓語（ALL `=la`）；若更有地點或結果，則填斜格（Oblique，如 TERM `=du`）！',
        pills: ['語義角色層級 AGT > STIM > EXP > REC/BEN > PAT', '語境相依逐級填槽'],
      },
    ],
    drills: [
      {
        id: 'boot-u16-d1',
        promptZh: '依 Bialek 2026 第 16 章（p.800）歸納的古藏語語義角色→語法關係映射規則，在同時出現「施事（AGT）＋領受者（REC）＋受事（PAT）＋地點（LOC）」的四論元句中，各語法關係分別由誰填入？',
        options: [
          '主語＝AGT、直接賓語＝PAT、間接賓語＝REC、斜格＝LOC',
          '主語＝LOC、直接賓語＝AGT、間接賓語＝PAT、斜格＝REC',
          '古藏語沒有任何語法關係層級，四者完全隨機指派',
          '主語＝PAT、直接賓語＝REC、間接賓語＝LOC',
        ],
        answer: '主語＝AGT、直接賓語＝PAT、間接賓語＝REC、斜格＝LOC',
        explanationZh: '依 Bialek 映射律：有 AGT 時 AGT 填主語；PAT/THEME 填直接賓語；REC/BEN 在有 AGT 時填間接賓語；GOAL/LOC/RES 填斜格！',
      },
    ],
  },

  // =========================================================================
  // PART 2D: COMPLEX CLAUSE, DISCOURSE, PRAGMATICS & LEXICOLOGY (CH. 17–20)
  // =========================================================================
  'bo-ot-u17': {
    unitId: 'bo-ot-u17',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 17 章：古藏語七大複句機制與「小句鏈（Clause-Chaining）」本質',
        badge: 'Bialek 2026 Ch. 17.1–17.3 (p.801–853 · PDF p.837)',
        bodyZh:
          'Bialek 第 17 章是長句剖析的終極利器。她首先精準修正了對藏語「副動詞（Converb）」的常見誤解（p.802）：\n' +
          '• **古藏語副動詞實質上更接近「小句鏈（Clause-Chaining）」**：因為古藏語動詞沒有人稱一致，無法像印歐語那樣界定「非限定（non-finite）」，且副動詞分句常與主句地位平等地串成一條長敘事鏈！\n' +
          '• **四大超高頻副動詞聯結標記**：\n' +
          '  1. **`=ste / =te`**（順承／伴隨動作鏈，如 `spyan+draṅs:te ... gśegso`）。\n' +
          '  2. **`=nas`**（前事完成而引發後事，兼表時間先後與因果）。\n' +
          '  3. **`=źiṅ / =čiṅ / =śiṅ`**（同時持續進行的兩事件）。\n' +
          '  4. **`=na`**（條件「如果…」或時間背景「當……時」）。\n' +
          '• 另有**並列句（§17.2）**與不用任何連接附著詞素直接並列動詞的**無標小句鏈（Chained Clause, §17.3）**（如 `yu_sna_kug_tī bkum / na_rī_ba_ba rgyal+phor bčhug`「殺……，立……為王」）。',
        pills: ['副動詞＝小句鏈 Clause-Chaining', '四大聯結 =ste / =nas / =źiṅ / =na', '無標小句鏈 Chained Clause'],
      },
      {
        titleZh: '關係從句、目的從句、補足從句與轉述引語（`čes / źes`, §17.4–17.7）',
        badge: 'Bialek 2026 Ch. 17.4–17.7 (p.854–886)',
        bodyZh:
          '• **關係從句（§17.4）**：由名詞化分詞（`V=pa`）加屬格前置於中心名詞，或直接作無頭關係從句。\n' +
          '• **目的從句（Purposive, §17.5）**：動詞直接加終點格 **`=du`** 表「為了去作某事」（如 `chol=du ɣgro`「去尋找」）。\n' +
          '• **補足從句（Complement, §17.6）** 與 **轉述引語（Reported Speech, §17.7）**：古藏語以引語附著詞素 **`=čes`**（古寫高頻，古典漸統一作 `źes`）包裹直接或間接引語，甚至可多層嵌套（見 p.886 敦煌敘事長例，內層引語用 `=čhes zer=na`，外層再以 `=čes mčhi=nas` 收束）！',
        pills: ['目的從句 V=du ɣgro', '關係分詞 V=pa=gyi', '引語嵌套 =čes zer / mčhi'],
      },
    ],
    readings: [
      {
        id: 'boot-u17-r1',
        title: 'PT 1288 Preamble：無標小句鏈與副動詞複合敘事句（Bialek 2026 Ch. 2 p.61–62）',
        rawGloss: `\\num (OTA-I Preamble)
\\ex PT 1288 ll.5–6（Bialek 2026 Ch. 2 p.61）
\\gla བཀྱོན་ ཕབ་ ནས་ བཀུམ་མོ ། མཁར་ སྔུར་བ་ བཤྀག་ གོ །
\\glb bkyon phab =nas bkum:mo | mkhar sṅur_ba bśīg =go |
\\glc 斥責(ABS) 降.LV =EL 殺.PFV:FNL | 城堡 俄瓦(ABS) 摧毀.PFV =FNL |
\\ft （眾人）嚴加斥責之後將（其）處死，並摧毀了俄瓦城。`,
        noteZh: '同時示範三項第 13–17 章核心結構：① 輕動詞 `bkyon phab`；② 順承副動詞 `=nas` 聯結處死動作 `bkumo`（連寫融合）；③ 同指主語省略（零回指）並以終結附著詞素 `=go` 收束。',
      },
    ],
    drills: [
      {
        id: 'boot-u17-d1',
        promptZh: '依 Bialek 2026 §17.1（p.802），為何古藏語的副動詞結構（`V=ste / V=nas / V=źiṅ`）更準確地說接近語言類型學上的「小句鏈（Clause-Chaining）」？',
        options: [
          '古藏語動詞無人稱一致（難以界定非限定性），且副動詞分句常以對等敘事鏈形式串接一連串事件',
          '古藏語每個句子最多只能有一個動詞',
          '副動詞只能放在句子最末端',
          '古藏語副動詞一律帶有現代示證助動詞',
        ],
        answer: '古藏語動詞無人稱一致（難以界定非限定性），且副動詞分句常以對等敘事鏈形式串接一連串事件',
        explanationZh: 'Bialek 指出不應把印歐語的「非限定從屬副詞句」概念生搬硬套到古藏語，而應以小句鏈（clause-chaining）理解其敘事推進功能！',
      },
    ],
  },

  'bo-ot-u18': {
    unitId: 'bo-ot-u18',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 18 章：古藏語的雙重類型——主語顯著兼話題顯著（Discourse）',
        badge: 'Bialek 2026 Ch. 18.1–18.2 (p.887–917 · PDF p.923)',
        bodyZh:
          '第 18 章將視野從單句拉升至整個語篇。Bialek 論證古藏語同時具備兩大類型學特徵（p.888）：\n' +
          '• **話題顯著（Topic-Prominent）證據**：無虛設主語、可將任意 NP 前置至句首作話題、跨句由話題控制同指省略（Topic-controlled deletion）、動詞居末。\n' +
          '• **主語顯著（Subject-Prominent）證據**：擁有被動構式、沒有「雙主語（double subject）」結構、話題—述題句須以詞序倒裝或焦點附著詞素 **`=ni`** 顯性標記！\n' +
          '• **焦點與話題標記 `=ni`（§18.2.2）**：不僅突顯新話題或對比焦點，更是長篇史傳與詩歌劃分信息單元的核心路標。',
        pills: ['主語顯著 + 話題顯著', '焦點標記 =ni', '話題控制零回指'],
      },
      {
        titleZh: '篇章延續與斷裂（Continuity / Switch-Reference）及 A/S/P 信息流（§18.3–18.6）',
        badge: 'Bialek 2026 Ch. 18.3–18.6 & Table 189 (p.917–952)',
        bodyZh:
          '閱讀沒有標點分段、主語頻繁省略的敦煌長卷時，如何判斷下一分句的主語「還是同一個人」還是「已經換人了」？Bialek 在 Table 189 給出系統解方：\n' +
          '• **同指延續（Coreference / Continuity）**：同一話題延續時，下一分句通常**零回指省略主語**，並靠 `=ste / =źiṅ / =nas` 順暢串接。\n' +
          '• **主語轉換（Switch-Reference / Discontinuity）**：當動作執行者切換時，古藏語會顯性重新出現新主語 NP（及物句必標作格 `=gyis`）、或透過句末終結附著詞素（`=go/…/=to`）與段落換年標記切斷舊鏈，開啟新信息流！',
        pills: ['同指延續＝零回指', '主語轉換＝顯性重出 NP + ERG', 'Table 189 篇章銜接矩陣'],
      },
    ],
    drills: [
      {
        id: 'boot-u18-d1',
        promptZh: '依 Bialek 2026 §18.1（p.888），古藏語在篇章類型學上應歸類為哪一種語言？',
        options: [
          '同時具備「主語顯著（Subject-Prominent）」與「話題顯著（Topic-Prominent）」雙重特徵的語言',
          '純話題顯著、毫無主語概念的語言',
          '嚴格要求虛設主語（dummy subject）的 SVO 語言',
          '允許任意雙主語且完全沒有被動構式的語言',
        ],
        answer: '同時具備「主語顯著（Subject-Prominent）」與「話題顯著（Topic-Prominent）」雙重特徵的語言',
        explanationZh: '古藏語既有無虛設主語與話題前置省略（話題顯著），又有被動構式、無雙主語且話題句須顯性標記（主語顯著），屬雙重顯著型！',
      },
    ],
  },

  'bo-ot-u19': {
    unitId: 'bo-ot-u19',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 19 章：古藏語語用學——敬語化（Honorification）與謙抑化（Humiliation）',
        badge: 'Bialek 2026 Ch. 19.1 (p.953–957 · PDF p.989)',
        bodyZh:
          '書面死語言一樣有高度嚴格的語用規範！在吐蕃宮廷史書與文書中，社會階序直接編碼在詞彙與動詞選擇上：\n' +
          '• **敬語化（Honorification）**：凡涉及贊普（`bcan po`）、贊蒙王妃（`bcan mo`）、王室成員及神靈之行止，必用專屬敬語動詞（`gśegs` 蒞臨／崩逝、`bźugs` 駐蹕、`mñan` 聆聽、`gsuṅs` 降諭）與敬語名詞（`spur` 尊軀、`sras` 尊子、`spyan` 尊目）。\n' +
          '• **謙抑化（Humiliation）**：臣民或附庸部族面向贊普或朝廷所作之行動，則必用謙語動詞（`ɣchal` 謹求／朝拜、`gsol` 敬獻／啟奏、`mčhi` 謙言），例如吐谷渾向吐蕃行禮寫作 `pyag ɣcalte`！',
        pills: ['敬語 gśegs / bźugs / spur', '謙語 ɣchal / gsol / mčhi', '帝國宮廷階序語用'],
      },
      {
        titleZh: '語言範疇化（Linguistic Categorisation, §19.2）：「紅冊」vs.「白冊」的吐蕃密碼',
        badge: 'Bialek 2026 Ch. 19.2 (p.957–967)',
        bodyZh:
          'Bialek 第 19 章後半（p.967）以極具洞見的顏色詞研究揭示吐蕃行政文化如何塑造語言分類：\n' +
          '• **「紅（`dmar po`）」＝最高機要／緊急特標**：中亞出土吐蕃文書確有塗紅顏料實物；文獻中的 **`khram dmar po`（紅冊／紅木牘）** 與 **`źugs loṅ dmar po`（紅烽燧站）**，皆以紅色標示「異於尋常的國家特級文書或緊急警報」！\n' +
          '• **「白／蒼素（`skya`）」＝無色／常規平級**：相對的 **`khram skya`（白冊／素木牘）** 裡的 `skya bo` 本義並非純色，而是「無色／未標記之常規檔冊」——顏色詞在古藏語裡承載了整套帝國文書分級語用系統！',
        pills: ['khram dmar po 紅冊（特級機要）', 'khram skya 素冊（常規無標）', 'źugs loṅ dmar po 紅烽燧'],
      },
    ],
    drills: [
      {
        id: 'boot-u19-d1',
        promptZh: '依 Bialek 2026 §19.2（p.967），吐蕃行政文書中的 `khram dmar po`（紅冊）與 `khram skya`（素冊）體現了哪種語言範疇化機制？',
        options: [
          '以紅色（`dmar po`）標示特殊重要的特級文書／緊急警報，以無色（`skya`）對照常規無標文書',
          '單純指寫字使用的紙張產地不同',
          '紅冊專寫佛教經文，素冊專寫情詩',
          '兩者詞義完全相同，毫無語用差異',
        ],
        answer: '以紅色（`dmar po`）標示特殊重要的特級文書／緊急警報，以無色（`skya`）對照常規無標文書',
        explanationZh: '與中亞出土塗紅文書及 `źugs loṅ dmar po`（紅烽燧）互證，`dmar po` 是吐蕃帝國標記特級重要資訊的文化語用符號！',
      },
    ],
  },

  'bo-ot-u20': {
    unitId: 'bo-ot-u20',
    grammarBlocks: [
      {
        titleZh: 'Bialek 2026 第 20 章：古藏語詞彙學——吐蕃核心慣用搭配（Phraseology, §20.1）',
        badge: 'Bialek 2026 Ch. 20.1 (p.968–970 · PDF p.1004)',
        bodyZh:
          '收官第 20 章集結古藏語最重要的詞彙與文化專題。讀懂《大事紀年》的捷徑，正是背熟這八組高頻固定動詞搭配（Collocations, p.969）：\n' +
          '• **`g.yul sprad`**（使陣相接＝**交戰**） · **`bro scal`**（賜誓＝**盟誓**） · **`bkaɣ scald`**（降語＝**頒旨下令**）\n' +
          '• **`mda(ɣ)d btaṅ`**（遣送喪儀＝**舉行國葬**） · **`bag mar btaṅ`**（遣為新婦＝**出嫁／和親**） · **`bag mar gśegs`**（**出閣成婚〔敬〕**）\n' +
          '• **`rgyal phor bčhug`**（置於王位＝**立為國王**） · **`blon čhen phor bčug`**（**拜為大論**） · **`sgrog du bčhug`**（**下獄鎖拿**）\n' +
          '• **`lo la bab`**（落於此年＝**發生於某年**） · **`čhab srid la gśegs`**（**為國政巡幸／征行**） · **`mčhid śags ɣchal`**（**訴訟陳情**）。',
        pills: ['g.yul sprad 交戰', 'mdaɣd btaṅ 辦喪葬', 'bro scal 盟誓', 'bag mar btaṅ 和親', 'rgyal phor bčhug 立王'],
      },
      {
        titleZh: '專名族稱（§20.2）、吐蕃職官（§20.3）、親屬詞（§20.4）與附錄 1–2',
        badge: 'Bialek 2026 Ch. 20.2–20.4 & App. 1–2 (p.970–1007)',
        bodyZh:
          '• **族稱先於地名（Primacy of Demonyms, §20.2.3 p.988）**：前現代帝國的核心資產是「人力而非空土」，因此古藏語總是先有族群稱呼（Demonym），再加上 **`yul`（地）** 造出地名／國名：如 **`ɣa źa`**（吐谷渾人）→ **`ɣa źa yul`**（吐谷渾地）、**`mywa`**（南詔／蠻人）→ **`mywa yul`**（南詔地）！\n' +
          '• **吐蕃職官與親屬體系（§20.3–20.4）**：`bcan po`（贊普）、`blon čhen po`（大論／宰相）、`źaṅ`（尚／外戚舅族重臣，構成「尚論 `źaṅ blon`」共治體制）、`spyan`（監察使）、`bruṅ pa`（牧官）。\n' +
          '• **附錄 1 & 2（p.997–1007）**：系統構擬 OTA-I 中出現的唐、突厥、吐谷渾、南詔、中亞外來專名，並綜述藏語語名（glottonyms）與現代藏語支系分類。',
        pills: ['族稱+yul → 地名（ɣa źa yul）', '尚論共治 źaṅ blon', 'App.1 外來專名構擬', 'App.2 藏語分類'],
      },
    ],
    tables: [
      {
        titleZh: '《大事紀年》必背吐蕃行政與軍事搭配詞組表（Bialek 2026 §20.1 p.969）',
        sourceRef: 'Bialek 2026 Ch. 20 p.969',
        headers: ['核心動詞', '固定搭配（Bialek 轉寫）', '藏文原形', '精確史學譯義'],
        rows: [
          ['bčhug（置入）', 'rgyal phor bčhug / sgrog du bčhug', 'རྒྱལ་ཕོར་བཆུག / སྒྲོག་དུ་བཆུག', '立為國王／套上枷鎖囚禁'],
          ['btaṅ（遣送）', 'mda(ɣ)d btaṅ / bag mar btaṅ', 'མདའད་བཏང / བག་མར་བཏང', '舉辦喪葬儀式／嫁女和親'],
          ['sprad（使會）', 'g.yul sprad', 'གཡུལ་སྤྲད', '交戰、開戰'],
          ['scald（賜予）', 'bkaɣ scald / bro scal', 'བཀའ་སྩལད / བྲོ་སྩལ', '頒旨下令／盟誓宣誓'],
          ['bkug（召回）', 'myi bkug / pha los bkug', 'མྱི་བཀུག / ཕ་ལོས་བཀུག', '徵召人丁／徵集適役民戶'],
          ['gśegs（行·敬）', 'čhab srid la gśegs / bag mar gśegs', 'ཆབ་སྲིད་ལ་གཤེགས / བག་མར་གཤེགས', '親征巡幸國政／王室出嫁'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-u20-d1',
        promptZh: '依 Bialek 2026 §20.2.3（p.988），古藏語為何慣常由「族稱（Demonym）＋ `yul`」構成地名（如 `ɣa źa → ɣa źa yul`）？',
        options: [
          '前現代國家以掌握人力與兵源為核心，族群稱呼（Demonym）在歷史與構詞上皆優先於疆域地名',
          '古藏語語法禁止使用單純地名',
          '`yul` 是從突厥語借入的複數後綴',
          '這只是現代拉薩口語的新造詞',
        ],
        answer: '前現代國家以掌握人力與兵源為核心，族群稱呼（Demonym）在歷史與構詞上皆優先於疆域地名',
        explanationZh: 'Bialek 援引 James C. Scott 的前現代國家人力經濟觀點，精準解釋了古藏語 `ɣa źa yul`、`mywa yul`、`bod yul` 等地名的構詞源頭！',
      },
    ],
  },
};
