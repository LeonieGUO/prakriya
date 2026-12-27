/**
 * Tibetan Historical-to-Modern Sound Correspondence & 15-Minute Reading Engine
 * Synthesizing 周季文《藏文拼音教材・拉薩音》 & 《藏語古今音折合規律》
 */

export interface PhonologyRuleCard {
  id: string;
  step: number;
  titleZh: string;
  subtitleZh: string;
  accent: 'gold' | 'emerald' | 'tibetan' | 'amber' | 'rose' | 'sky';
  bullets: Array<{
    rule: string;
    detail: string;
    examples: Array<{ tib: string; wylie: string; lhasa: string; note?: string }>;
  }>;
}

export const SIX_STEP_READING_RULES: PhonologyRuleCard[] = [
  {
    id: 'tone',
    step: 1,
    titleZh: '【聲調】四調座標系（高低 × 本／變調）',
    subtitleZh: '拉薩音共四調，完全由「聲母清濁（決定高低）」與「韻尾（決定本調／變調）」兩軸決定',
    accent: 'gold',
    bullets: [
      {
        rule: '1 高音本調（高平 55 · F）',
        detail: '清聲母（或帶前／上加字的鼻／邊／半元音）＋ 無變調韻尾（開音節、-ng、-n、-m、-r、-l）',
        examples: [
          { tib: 'ཀ', wylie: 'ka', lhasa: 'ga¹ (55)', note: '清基字開音節' },
          { tib: 'ལྔ', wylie: 'lnga', lhasa: 'nga¹ (55)', note: '鼻音帶上加字升為高調' },
          { tib: 'སྐད', wylie: 'skad', lhasa: 'gä⁴ (53)', note: '對照：加 -d 後轉高降變調' },
        ],
      },
      {
        rule: '3 低音本調（低升 13 · V）',
        detail: '單寫濁聲母（或帶前／上加字的濁塞／塞擦音）＋ 無變調韻尾',
        examples: [
          { tib: 'ག', wylie: 'ga', lhasa: 'kha³ (13)', note: '單濁基字讀清送氣低升調' },
          { tib: 'དགའ', wylie: 'dgaʼ', lhasa: 'ga³ (13)', note: '帶前加字轉不送氣低升調' },
          { tib: 'ལམ', wylie: 'lam', lhasa: 'lam³ (13)', note: '流音單寫配 -m 為低升本調' },
        ],
      },
      {
        rule: '4 高音變調（高降 53/52 · H） & 2 低音變調（低升降 132 · W）',
        detail: '凡遇後加字 -g / -d / -b / -s 或再後加字 -s，高調一律轉 4 調（高降），低調一律轉 2 調（低降／升降）',
        examples: [
          { tib: 'ཆོས', wylie: 'chos', lhasa: 'qö⁴ (53)', note: '清送氣 + -s → 變音又變高降調' },
          { tib: 'བོད', wylie: 'bod', lhasa: 'phö² (132)', note: '單濁基字 + -d → 變音又變低降調' },
          { tib: 'བསྒྲུབས', wylie: 'bsgrubs', lhasa: 'zhub⁴/²', note: '濁塞加前上加字 + -bs → 不送氣低降調' },
        ],
      },
    ],
  },
  {
    id: 'root',
    step: 2,
    titleZh: '【基字】三條一秒定位基字鐵律',
    subtitleZh: '認出哪一個字母是基字（ming gzhi），整個音節的讀音就解開 70%',
    accent: 'tibetan',
    bullets: [
      {
        rule: '有元音符號／上加字／下加字者，必為基字',
        detail: '元音（ི ུ ེ ོ）與上下疊字永遠只附著在基字身上',
        examples: [
          { tib: 'བཀྲ', wylie: 'bkra', lhasa: 'zha¹', note: 'ཀ 帶下加 ྲ，故 ཀ 為基字、བ 為前加字' },
          { tib: 'དགོན', wylie: 'dgon', lhasa: 'gön³', note: 'ག 帶元音 ོ，故 ག 為基字、ད 為前加字' },
        ],
      },
      {
        rule: '兩個無標字母並列：第一字母是基字（第二字母是後加字）',
        detail: '例外：若第二字母後面還有 འ (ʼ)（或共三字母且第三為後加字），則第二字母才是基字！',
        examples: [
          { tib: 'དག', wylie: 'dag', lhasa: 'tha²', note: '二字並列：ད 基字 + ག 後加字' },
          { tib: 'དགའ', wylie: 'dgaʼ', lhasa: 'ga³', note: '尾有 འ：ད 前加字 + ག 基字 + འ 後加字' },
          { tib: 'མངའ', wylie: 'mngaʼ', lhasa: 'nga¹', note: '尾有 འ：མ 前加字 + ང 基字（鼻音帶前加讀高調！）' },
        ],
      },
      {
        rule: '清音讀高調；單寫濁塞／塞擦音讀「清送氣低調」',
        detail: '現代拉薩話已無濁塞音：單寫 ག/ཇ/ད/བ/ཛ 全部清化為送氣低調（kha³/cha³/tha³/pha³/tsha³）',
        examples: [
          { tib: 'ག / ད / བ', wylie: 'ga / da / ba', lhasa: 'kha³ / tha³ / pha³', note: '單寫濁塞 → 送氣低調' },
          { tib: 'ཀ / ཏ / པ', wylie: 'ka / ta / pa', lhasa: 'ga¹ / da¹ / ba¹', note: '清不送氣 → 高平調' },
        ],
      },
    ],
  },
  {
    id: 'suffix',
    step: 3,
    titleZh: '【後加字】變音 vs. 變調四組口訣',
    subtitleZh: '十個後加字精準分為四組功能：誰改元音、誰改聲調、誰讀出韻尾',
    accent: 'emerald',
    bullets: [
      {
        rule: '① d / s：變音又變調（a→ä, u→ü, o→ö；調轉降調 4/2）',
        detail: '韻尾 d/s 本身不讀出輔音，化為喉塞降調並把後元音前化（umlaut）',
        examples: [
          { tib: 'བོད', wylie: 'bod', lhasa: 'phö²', note: 'o + d → ö + 低降調' },
          { tib: 'ཆོས', wylie: 'chos', lhasa: 'qö⁴', note: 'o + s → ö + 高降調' },
          { tib: 'སྐད', wylie: 'skad', lhasa: 'gä⁴', note: 'a + d → ä + 高降調' },
          { tib: 'བདུད', wylie: 'bdud', lhasa: 'dü²', note: 'u + d → ü + 低降調' },
        ],
      },
      {
        rule: '② g / b / 再後加 s：變調不變音',
        detail: '元音音質不前化，但聲調轉為降調（4/2）；-g、-b 保留入聲塞音尾',
        examples: [
          { tib: 'བདག', wylie: 'bdag', lhasa: 'dag²', note: 'a 不變音，轉低降調' },
          { tib: 'རབ', wylie: 'rab', lhasa: 'rab²', note: '保留 -b 塞音尾 + 低降調' },
          { tib: 'སངས', wylie: 'sangs', lhasa: 'sang⁴', note: '再後加 s 使 -ng 轉高降調' },
        ],
      },
      {
        rule: '③ l / ʼi / n：變音不變調（維持本調 1/3）',
        detail: 'a→ä, u→ü, o→ö（-n 帶鼻化 än/ün/ön），但維持高平（1）或低升（3）本調！',
        examples: [
          { tib: 'ཡུལ', wylie: 'yul', lhasa: 'yü³', note: 'u + l → ü（長元音低升調）' },
          { tib: 'རྒྱལ', wylie: 'rgyal', lhasa: 'gyä³', note: 'a + l → ä（長元音低升調）' },
          { tib: 'དོན', wylie: 'don', lhasa: 'thön³', note: 'o + n → ön（鼻化低升調）' },
        ],
      },
      {
        rule: '④ g / b / n / ng / m / r 讀出韻尾；m / ng / r 不變音也不變調',
        detail: '後加字 -m、-ng 讀出清晰鼻音尾，-r 常拉長元音或輕微捲舌',
        examples: [
          { tib: 'ལམ', wylie: 'lam', lhasa: 'lam³', note: '保留 -m，低升本調' },
          { tib: 'མིང', wylie: 'ming', lhasa: 'ming³', note: '保留 -ng，低升本調' },
          { tib: 'དཀར', wylie: 'dkar', lhasa: 'gar¹ / gaa¹', note: '長元音高平調' },
        ],
      },
    ],
  },
  {
    id: 'subjoined',
    step: 4,
    titleZh: '【下加字】顎化、捲舌與特殊組合（y / r / l / w）',
    subtitleZh: '四個下加字徹底重塑古複輔音：喉顎化、唇舌面化、r 捲舌、zl 例外',
    accent: 'amber',
    bullets: [
      {
        rule: '下加 y（ya btags）：喉音變舌面後顎音（gy/ky），唇音變舌面前音（j/q/ny）',
        detail: 'ky/khy/gy → gy/ky（如 རྒྱལ gyä³）；py/phy/by/my → 併入 c/ch/j/ny（如 བྱ་ cha³、ཕྱག་ qag⁴）！',
        examples: [
          { tib: 'སྐྱེ', wylie: 'skye', lhasa: 'gye¹', note: '喉音 + y → 顎音 gy' },
          { tib: 'བྱ', wylie: 'bya', lhasa: 'qa³ (cha³)', note: '唇音 + y → 舌面前音（併入 ཅ/ཆ/ཇ 行！）' },
          { tib: 'མྱོང', wylie: 'myong', lhasa: 'nyong³', note: 'm + y → ny' },
        ],
      },
      {
        rule: '下加 r（ra btags）：塞音一律捲舌（zh/ch），唯獨 m/s 加 r 直接忽略 r！',
        detail: 'kr/pr/tr → zh¹；khr/phr → ch¹；gr/dr/br → ch³（帶前／上加字變不送氣 zh³）；mr → m、sr → s！',
        examples: [
          { tib: 'བཀྲ', wylie: 'bkra', lhasa: 'zha¹', note: 'kr → 捲舌不送氣高調' },
          { tib: 'གྲོགས', wylie: 'grogs', lhasa: 'chog²', note: '單 gr → 捲舌送氣低調' },
          { tib: 'སྲིད', wylie: 'srid', lhasa: 'si⁴', note: 'sr 忽略 r，直接讀 s！' },
          { tib: 'སྨྲ', wylie: 'smra', lhasa: 'ma¹', note: 'mr 忽略 r（帶 s- 上加字故高調）' },
        ],
      },
      {
        rule: '下加 l（la btags）：zl 讀 nd 低調（da³），其餘加 l 一律讀 l 高調！下加 w 全忽略',
        detail: 'kl/gl/bl/rl/sl 全部簡化為高調 l¹（前／上加字也忽略）；唯獨 ཟླ (zl) 讀作帶鼻冠音的低調 da³（如 ཟླ་བ da³-wa¹ 月亮）！',
        examples: [
          { tib: 'བླ་མ', wylie: 'bla ma', lhasa: 'la¹-ma¹', note: 'bl → l 高調！' },
          { tib: 'ཟླ་བ', wylie: 'zla ba', lhasa: 'da³-wa¹', note: '唯一例外：zl → nd 低調！' },
          { tib: 'རྩྭ', wylie: 'rtswa', lhasa: 'za¹', note: '下加 w（wa zur）不影響讀音' },
        ],
      },
    ],
  },
  {
    id: 'prefix_super',
    step: 5,
    titleZh: '【前／上加字】清濁分流、鼻冠音與 db- 特例',
    subtitleZh: '前加字（g d b m ʼ）與上加字（r l s）不直接發音，而是精密調控聲調與送氣',
    accent: 'sky',
    bullets: [
      {
        rule: '清音帶前／上加字直接忽略；濁塞／塞擦音帶前／上加字變「不送氣低調」',
        detail: '單寫 ག (kha³ 送氣低調) 一旦加上前加 ད 或上加 ར/ས，立刻去掉送氣變成不送氣低調（དགའ ga³、རྒན gän³）！',
        examples: [
          { tib: 'དཀར', wylie: 'dkar', lhasa: 'ga¹ (kar¹)', note: '清音帶前加，直接忽略前加' },
          { tib: 'དགའ', wylie: 'dgaʼ', lhasa: 'ga³', note: '濁塞帶前加 → 不送氣低調' },
          { tib: 'བཟང', wylie: 'bzang', lhasa: 'sang³', note: '濁擦帶前加仍為低調' },
        ],
      },
      {
        rule: '鼻音／半元音／l 帶前／上加字升為高調！lh（ལྷ）讀清邊擦高調',
        detail: '單寫鼻音 ང/ཉ/ན/མ 為低調，加上任何前／上加字（如 ལྔ、སྙིང、གནས、དམར）立刻升為高調！',
        examples: [
          { tib: 'སྙིང', wylie: 'snying', lhasa: 'nying¹', note: '鼻音帶上加 s → 高調' },
          { tib: 'ལྷ་ས', wylie: 'lha sa', lhasa: 'lha¹-sa¹', note: 'lh 為清邊擦音高調' },
        ],
      },
      {
        rule: 'db- 特殊家族：db 遇 a/u/o 讀 w/零聲母高調，dby 讀 y 高調，dbr 讀 r 高調！',
        detail: '因為古藏語 b 在前加 d- 後弱化為滑音：dbaʼ→wa¹、dbang→wang¹、dbu→u¹、dbul→ü¹、dbo→o¹、dbya→ya¹、dbyi→i¹、dbra→ra¹！',
        examples: [
          { tib: 'དབང', wylie: 'dbang', lhasa: 'wang¹', note: 'db + a → w 高調' },
          { tib: 'དབུས', wylie: 'dbus', lhasa: 'ü⁴', note: 'db + u → 零聲母 u 高調 + -s 變 ü⁴' },
          { tib: 'དབྱངས', wylie: 'dbyangs', lhasa: 'yang⁴', note: 'dby → y 高調' },
          { tib: 'དབྲལ', wylie: 'dbral', lhasa: 'rä¹', note: 'dbr → r 高調' },
        ],
      },
    ],
  },
  {
    id: 'sandhi',
    step: 6,
    titleZh: '【雙音節連讀變音】六大口語實戰律（前無變調・後無低調）',
    subtitleZh: '單字會拼之後，掌握連讀變音就能一口氣讀準拉薩雙音節詞與日常口語',
    accent: 'rose',
    bullets: [
      {
        rule: '總綱：「前無變調、後無低調」',
        detail: '雙音節詞中：第一音節若有降調變調（4/2）常平化為本調（1/3）；第二音節原本的低調（3/2）一律拉升為高調（1/4）！',
        examples: [
          { tib: 'བཀྲ་ཤིས', wylie: 'bkra shis', lhasa: 'zha¹-shi⁴', note: '第一音節高平 + 第二音節高降' },
          { tib: 'བོད་སྐད', wylie: 'bod skad', lhasa: 'phö³-gä⁴', note: '前音節 2 調平化為 3 調，後音節保持高降' },
        ],
      },
      {
        rule: '後音節單寫濁塞音去掉送氣（唯獨 ba→wa¹、bo→wo¹，但 bu 仍讀 bu¹！）',
        detail: '單讀 པ/བ/ད/ག 為送氣低調，落在詞尾第二音節時不僅升為高調，而且改讀不送氣；詞尾 བ (ba) / བོ (bo) 更進一步弱化為 wa / wo！',
        examples: [
          { tib: 'ཟླ་བ', wylie: 'zla ba', lhasa: 'da³-wa¹', note: '詞尾 ba → wa¹' },
          { tib: 'རི་བོ', wylie: 'ri bo', lhasa: 'ri³-wo¹', note: '詞尾 bo → wo¹' },
          { tib: 'སྐྱེས་བུ', wylie: 'skyes bu', lhasa: 'gye¹-bu¹', note: '詞尾 bu 不變 w，讀不送氣 bu¹！' },
        ],
      },
      {
        rule: '前音節開音節時，後音節的「鼻冠音（m-/ʼ-/l-）」與「前加字 b-」前移成前音節韻尾！',
        detail: '歷史古音的活化石！後音節濁塞帶 m-/ʼ-/l- 時，鼻音會跑進前一音節尾（如 དགེ་འདུན gen¹-dün¹）；後音節帶前加 b- 時，前音節長出 -b 尾（如 བཅུ་བཞི jub¹-shi¹「十四」）！',
        examples: [
          { tib: 'དགེ་འདུན', wylie: 'dge ʼdun', lhasa: 'gen³-dün¹', note: '後字 ʼd- 鼻冠音前移 → gen-dün（僧伽）' },
          { tib: 'བཅུ་བཞི', wylie: 'bcu bzhi', lhasa: 'jub¹-shi¹', note: '後字前加 b- 前移 → jub-shi（十四）' },
          { tib: 'ལྷ་ལྡན', wylie: 'lha ldan', lhasa: 'lhan¹-dän¹', note: '後字上加 l- 鼻冠音前移 → lhan-dän（拉薩別稱）' },
        ],
      },
    ],
  },
];

export interface InitialCorrespondenceRow {
  lhasa: string;
  ipa: string;
  tone: 'high' | 'low';
  category: string;
  wylieList: string;
  exampleTib: string;
  exampleWylie: string;
  exampleZh: string;
}

export const INITIAL_CORRESPONDENCE_TABLE: InitialCorrespondenceRow[] = [
  { lhasa: 'b / p (高)', ipa: 'p / pʰ', tone: 'high', category: '唇音', wylieList: 'p, lp, sp, dpʼ | ph, ʼph', exampleTib: 'དཔའ་བོ', exampleWylie: 'dpaʼ bo', exampleZh: '勇士 (ba¹-wo¹)' },
  { lhasa: 'b / p (低)', ipa: 'p / pʰ', tone: 'low', category: '唇音', wylieList: 'rb, sb (不送氣) | b (送氣) | ʼb, lb (鼻冠 mb)', exampleTib: 'འབྲས', exampleWylie: 'ʼbras', exampleZh: '稻米 (ndrä²)' },
  { lhasa: 'm (高 / 低)', ipa: 'm', tone: 'high', category: '唇鼻音', wylieList: '高：dm, rm, sm, smr | 低：m, mr', exampleTib: 'སྨྲ', exampleWylie: 'smra', exampleZh: '說 (ma¹)' },
  { lhasa: 'w (高 / 低)', ipa: 'w', tone: 'high', category: '唇滑音', wylieList: '高：dbʼ (dbaʼ/dbang) | 低：w, lb', exampleTib: 'དབང་པོ', exampleWylie: 'dbang po', exampleZh: '根／自在 (wang¹-bo¹)' },
  { lhasa: 'd / t (高)', ipa: 't / tʰ', tone: 'high', category: '舌尖塞音', wylieList: 't, gt, bt, rt, st, brt, blt, bst | th, mth, ʼth', exampleTib: 'བསྟན་པ', exampleWylie: 'bstan pa', exampleZh: '教法 (dän¹-ba¹)' },
  { lhasa: 'd / t (低)', ipa: 't / tʰ', tone: 'low', category: '舌尖塞音', wylieList: 'gd, bd, rd, sd, brd, bsd (不送氣) | d (送氣) | md, ʼd, ld, zl (鼻冠 nd)', exampleTib: 'ཟླ་བ', exampleWylie: 'zla ba', exampleZh: '月亮 (da³-wa¹)' },
  { lhasa: 'n (高 / 低)', ipa: 'n', tone: 'high', category: '舌尖鼻音', wylieList: '高：gn, mn, rn, sn, brn, bsn | 低：n', exampleTib: 'གནས', exampleWylie: 'gnas', exampleZh: '處所 (nä⁴)' },
  { lhasa: 'l / lh', ipa: 'l / l̥', tone: 'high', category: '邊音', wylieList: '高 l：kl, gl, bl, rl, sl | 低 l：l | 清高 lh：lh', exampleTib: 'ལྷ་ས', exampleWylie: 'lha sa', exampleZh: '拉薩 (lha¹-sa¹)' },
  { lhasa: 'z / c / s (高)', ipa: 'ts / tsʰ / s', tone: 'high', category: '齒齦塞擦／擦', wylieList: 'ts, gts, bts, rts, sts | tsh, mtsh, ʼtsh | s, gs, bs, sr, bsr', exampleTib: 'སྲིད', exampleWylie: 'srid', exampleZh: '有／政 (si⁴)' },
  { lhasa: 'z / c / s (低)', ipa: 'ts / tsʰ / s', tone: 'low', category: '齒齦塞擦／擦', wylieList: 'rdz, brdz (不送氣) | dz (送氣) | mdz, ʼdz (鼻冠) | z, gz, bz', exampleTib: 'བཟང་པོ', exampleWylie: 'bzang po', exampleZh: '賢善 (sang³-bo¹)' },
  { lhasa: 'zh / ch (高)', ipa: 'ʈ / ʈʰ', tone: 'high', category: '捲舌音 (下加 r)', wylieList: 'kr, dkr, bkr, skr, bskr, pr, spr, dpr, tr | khr, mkhr, ʼkhr, phr, ʼphr', exampleTib: 'བཀྲ་ཤིས', exampleWylie: 'bkra shis', exampleZh: '吉祥 (zha¹-shi⁴)' },
  { lhasa: 'zh / ch (低)', ipa: 'ʈ / ʈʰ', tone: 'low', category: '捲舌音 (下加 r)', wylieList: 'dgr, bgr, sgr, bsgr, sbr (不送氣) | gr, dr, br (送氣) | mgr, ʼgr, ʼdr, ʼbr (鼻冠)', exampleTib: 'སྒྲུབ', exampleWylie: 'sgrub', exampleZh: '修持 (zhub²)' },
  { lhasa: 'sh / r', ipa: 'ʂ / r', tone: 'high', category: '捲舌擦／顫音', wylieList: '高 sh：hr | 高 r：dbr | 低 r：r, rw', exampleTib: 'དབྲལ', exampleWylie: 'dbral', exampleZh: '撕裂 (rä¹)' },
  { lhasa: 'j / q / x (高)', ipa: 'tɕ / tɕʰ / ɕ', tone: 'high', category: '舌面前音 (+唇y)', wylieList: 'c, gc, bc, lc, py, dpy, spy | ch, mch, ʼch, phy, ʼphy | sh, gsh, bsh', exampleTib: 'ཕྱག', exampleWylie: 'phyag', exampleZh: '手〔敬〕(qag⁴)' },
  { lhasa: 'j / q / x (低)', ipa: 'tɕ / tɕʰ / ɕ', tone: 'low', category: '舌面前音 (+唇y)', wylieList: 'rj, brj, sby (不送氣) | j, by (送氣) | lj, mj, ʼj, ʼby (鼻冠) | zh, gzh, bzh', exampleTib: 'བྱང་ཆུབ', exampleWylie: 'byang chub', exampleZh: '菩提 (qang³-qub⁴)' },
  { lhasa: 'ny (高 / 低)', ipa: 'ɲ', tone: 'high', category: '舌面前鼻音', wylieList: '高：gny, mny, rny, sny, brny, bsny, dmy, rmy, smy | 低：ny, my', exampleTib: 'སྙིང་རྗེ', exampleWylie: 'snying rje', exampleZh: '悲心 (nying¹-je¹)' },
  { lhasa: 'gy / ky (高 / 低)', ipa: 'c / cʰ', tone: 'high', category: '硬顎音 (喉+y)', wylieList: '高：ky, dky, bky, rky, sky | khy, mkhy, ʼkhy || 低：dgy, bgy, rgy, sgy | gy | mgy, ʼgy', exampleTib: 'རྒྱལ་པོ', exampleWylie: 'rgyal po', exampleZh: '國王 (gyä³-bo¹)' },
  { lhasa: 'y (高 / 低)', ipa: 'j', tone: 'high', category: '硬顎半元音', wylieList: '高：g.y, dby | 低：y（注意 g.y 與 gy 截然不同！）', exampleTib: 'གཡོན / དབྱངས', exampleWylie: 'g.yon / dbyangs', exampleZh: '左 (yön¹) / 音韻 (yang⁴)' },
  { lhasa: 'g / k / ng (高 / 低)', ipa: 'k / kʰ / ŋ', tone: 'high', category: '軟顎喉音', wylieList: '高：k, dk, bk, rk, lk, sk | kh, mkh, ʼkh | dng, mng, rng, lng, sng || 低：dg, bg, rg, sg | g | lg, mg, ʼg | ng', exampleTib: 'བཀའ་དྲིན', exampleWylie: 'bkaʼ drin', exampleZh: '恩德 (ga¹-zhin¹)' },
  { lhasa: 'h / 零聲母', ipa: 'h / ʔ', tone: 'high', category: '喉音', wylieList: '高 h：h | 高零聲母：a, dbu, dbo, dbyi | 低零聲母：ʼa', exampleTib: 'དབུས', exampleWylie: 'dbus', exampleZh: '衛藏／中央 (ü⁴)' },
];

export interface RhymeCorrespondenceRow {
  group: string;
  rhymeLabel: string;
  ipa: string;
  wylieCodas: string;
  toneEffect: string;
  exampleTib: string;
  exampleWylie: string;
  exampleLhasa: string;
}

export const RHYME_CORRESPONDENCE_TABLE: RhymeCorrespondenceRow[] = [
  { group: 'a 類', rhymeLabel: 'a / aa', ipa: 'a / aː', wylieCodas: '-a, -aʼ, -ar (長音)', toneEffect: '本調 (1 / 3)', exampleTib: 'དཀར', exampleWylie: 'dkar', exampleLhasa: 'gaa¹' },
  { group: 'a 類', rhymeLabel: 'ag / ab', ipa: 'aʔ / ap', wylieCodas: '-ag, -ags, -ab, -abs', toneEffect: '變降調 (4 / 2)，不變音', exampleTib: 'བདག', exampleWylie: 'bdag', exampleLhasa: 'dag²' },
  { group: 'a 類', rhymeLabel: 'am / ang', ipa: 'am / aŋ', wylieCodas: '-am, -ang (加 -s 轉降調)', toneEffect: '單尾本調；加 -s 轉變調', exampleTib: 'སངས', exampleWylie: 'sangs', exampleLhasa: 'sang⁴' },
  { group: 'a 類', rhymeLabel: 'ä (AE)', ipa: 'ɛː / ɛʔ', wylieCodas: '-al, -aʼi (本調) | -ad, -as (降調)', toneEffect: '前化變音 a → ä！', exampleTib: 'སྐད / རྒྱལ', exampleWylie: 'skad / rgyal', exampleLhasa: 'gä⁴ / gyä³' },
  { group: 'a 類', rhymeLabel: 'än (AEN)', ipa: 'ɛ̃ː', wylieCodas: '-an', toneEffect: '前化鼻化，維持本調', exampleTib: 'བསྟན', exampleWylie: 'bstan', exampleLhasa: 'dän¹' },
  { group: 'i 類', rhymeLabel: 'i / ii', ipa: 'i / iː', wylieCodas: '-i, -iʼi, -il, -ir (本調) | -id, -is, -ig, -igs (降調)', toneEffect: '-d/-s/-g 轉降調', exampleTib: 'བཀྲ་ཤིས', exampleWylie: 'bkra shis', exampleLhasa: 'zha¹-shi⁴' },
  { group: 'i 類', rhymeLabel: 'in / ing / im / ib', ipa: 'ĩ / iŋ / im / ip', wylieCodas: '-in, -ing(s), -im(s), -ib(s)', toneEffect: '-b 與再加 -s 轉降調', exampleTib: 'སྙིང', exampleWylie: 'snying', exampleLhasa: 'nying¹' },
  { group: 'u 類', rhymeLabel: 'u / uu / ug / ub / um / ung', ipa: 'u / uʔ / up / um / uŋ', wylieCodas: '-u, -ur, -uʼu | -ug(s), -ub(s), -um(s), -ung(s)', toneEffect: '-g/-b/-s 轉降調', exampleTib: 'བསྒྲུབས', exampleWylie: 'bsgrubs', exampleLhasa: 'zhub²' },
  { group: 'u 類', rhymeLabel: 'ü (UE) / ün (UEN)', ipa: 'yː / yʔ / ỹː', wylieCodas: '-ul, -uʼi, -un (本調) | -ud, -us (降調)', toneEffect: '前化變音 u → ü！', exampleTib: 'ཡུལ / དུས', exampleWylie: 'yul / dus', exampleLhasa: 'yü³ / thü²' },
  { group: 'e 類', rhymeLabel: 'e / ee / en / eng / em / eg / eb', ipa: 'e / eː / ẽ / eŋ', wylieCodas: '-e, -el, -er, -eʼi, -en | -ed, -es, -eg(s), -eb(s)', toneEffect: '-d/-s/-g/-b 轉降調', exampleTib: 'ཤེས', exampleWylie: 'shes', exampleLhasa: 'xe⁴' },
  { group: 'o 類', rhymeLabel: 'o / oo / og / ob / om / ong', ipa: 'o / oʔ / op / om / oŋ', wylieCodas: '-o, -or, -oʼo | -og(s), -ob(s), -om(s), -ong(s)', toneEffect: '-g/-b/-s 轉降調', exampleTib: 'སློབ', exampleWylie: 'slob', exampleLhasa: 'lob⁴' },
  { group: 'o 類', rhymeLabel: 'ö (OE) / ön (OEN)', ipa: 'øː / øʔ / ø̃ː', wylieCodas: '-ol, -oʼi, -on (本調) | -od, -os (降調)', toneEffect: '前化變音 o → ö！', exampleTib: 'ཆོས / དགོན', exampleWylie: 'chos / dgon', exampleLhasa: 'qö⁴ / gön³' },
];

export interface ReadingDerivationResult {
  input: string;
  syllables: Array<{
    tib: string;
    wylie: string;
    prefix?: string;
    super?: string;
    root: string;
    sub?: string;
    vowel: string;
    suffix?: string;
    postSuffix?: string;
    lhasa: string;
    toneNum: 1 | 2 | 3 | 4;
    toneLabel: string;
    steps: string[];
  }>;
  combinedLhasa: string;
  sandhiNotes: string[];
}

// Tibetan Unicode -> EWTS Wylie syllable parser for live reading decoder
const TIB_BASE_TO_WYLIE: Record<string, string> = {
  '\u0f40': 'k', '\u0f41': 'kh', '\u0f42': 'g', '\u0f44': 'ng',
  '\u0f45': 'c', '\u0f46': 'ch', '\u0f47': 'j', '\u0f49': 'ny',
  '\u0f4f': 't', '\u0f50': 'th', '\u0f51': 'd', '\u0f53': 'n',
  '\u0f54': 'p', '\u0f55': 'ph', '\u0f56': 'b', '\u0f58': 'm',
  '\u0f59': 'ts', '\u0f5a': 'tsh', '\u0f5b': 'dz', '\u0f5d': 'w',
  '\u0f5e': 'zh', '\u0f5f': 'z', '\u0f60': "'", '\u0f61': 'y',
  '\u0f62': 'r', '\u0f63': 'l', '\u0f64': 'sh', '\u0f66': 's',
  '\u0f67': 'h', '\u0f68': 'a',
};
const TIB_SUB_TO_WYLIE: Record<string, string> = {
  '\u0f90': 'k', '\u0f91': 'kh', '\u0f92': 'g', '\u0f94': 'ng',
  '\u0f95': 'c', '\u0f96': 'ch', '\u0f97': 'j', '\u0f99': 'ny',
  '\u0f9f': 't', '\u0fa0': 'th', '\u0fa1': 'd', '\u0fa3': 'n',
  '\u0fa4': 'p', '\u0fa5': 'ph', '\u0fa6': 'b', '\u0fa8': 'm',
  '\u0fa9': 'ts', '\u0faa': 'tsh', '\u0fab': 'dz', '\u0fad': 'w',
  '\u0fae': 'zh', '\u0faf': 'z', '\u0fb0': "'", '\u0fb1': 'y',
  '\u0fb2': 'r', '\u0fb3': 'l', '\u0fb4': 'sh', '\u0fb6': 's',
  '\u0fb7': 'h', '\u0fb8': 'a',
};
const TIB_VOWEL_TO_WYLIE: Record<string, string> = {
  '\u0f72': 'i', '\u0f74': 'u', '\u0f7a': 'e', '\u0f7c': 'o',
};

const VALID_PREFIXES = new Set(['g', 'd', 'b', 'm', "'"]);
const HIGH_BASES = new Set(['k', 'kh', 'c', 'ch', 't', 'th', 'p', 'ph', 'ts', 'tsh', 'sh', 's', 'h', 'a']);
const VOICED_STOPS = new Set(['g', 'j', 'd', 'b', 'dz']);
const SONORANTS = new Set(['ng', 'ny', 'n', 'm', 'y', 'r', 'l', 'w']);

function parseTibetanSyllable(tibRaw: string) {
  const tib = tibRaw.replace(/[།༎༑༔\s]/g, '').trim();
  // Group into vertical stacks
  const stacks: Array<{ letters: string[]; vowel: string }> = [];
  for (const ch of tib) {
    if (TIB_BASE_TO_WYLIE[ch]) {
      stacks.push({ letters: [TIB_BASE_TO_WYLIE[ch]], vowel: '' });
    } else if (TIB_SUB_TO_WYLIE[ch] && stacks.length > 0) {
      stacks[stacks.length - 1].letters.push(TIB_SUB_TO_WYLIE[ch]);
    } else if (TIB_VOWEL_TO_WYLIE[ch] && stacks.length > 0) {
      stacks[stacks.length - 1].vowel = TIB_VOWEL_TO_WYLIE[ch];
    }
  }
  if (stacks.length === 0) return null;

  // Locate root stack:
  // 1) Any stack with >1 letter or explicit vowel
  let rootIdx = stacks.findIndex((st) => st.letters.length > 1 || st.vowel !== '');
  if (rootIdx === -1) {
    if (stacks.length === 1) rootIdx = 0;
    else if (stacks.length === 2) rootIdx = 0; // two bare letters -> first is root
    else if (stacks.length === 3) {
      // If last is 's'/'d' and second is valid suffix and first is NOT prefix -> 0, else 1
      const last = stacks[2].letters[0];
      const first = stacks[0].letters[0];
      if (last === "'" || (VALID_PREFIXES.has(first) && !['s', 'd'].includes(last))) {
        rootIdx = 1;
      } else if (VALID_PREFIXES.has(first) && stacks[1].letters[0] !== 'g' && stacks[1].letters[0] !== 'ng' && stacks[1].letters[0] !== 'b' && stacks[1].letters[0] !== 'm') {
        rootIdx = 1;
      } else if (VALID_PREFIXES.has(first) && ['s', 'd'].includes(last) && !['g', 'ng', 'b', 'm'].includes(stacks[1].letters[0])) {
        rootIdx = 1;
      } else if (first === 'b' || first === 'g' || first === 'd' || first === 'm' || first === "'") {
        // Check if stacks[1] is a valid coda + stacks[2] is post-suffix s/d
        if (['g', 'ng', 'b', 'm'].includes(stacks[1].letters[0]) && last === 's') {
          // Could be prefix+root+s (e.g. bgos? no vowel; bgs? invalid) vs root+suffix+s (e.g. gangs, babs, dams)
          rootIdx = ['k','g','ng','c','ch','j','ny','t','th','d','n','p','ph','b','m','ts','tsh','dz','zh','z','y','r','l','sh','s','h'].includes(first) && ['g','ng','b','m'].includes(stacks[1].letters[0]) && last === 's' ? 0 : 1;
          if (first === 'd' && stacks[1].letters[0] === 'b') rootIdx = 1; // dbus? no vowel -> dbas
        } else {
          rootIdx = 1;
        }
      } else {
        rootIdx = 0;
      }
    } else {
      rootIdx = 1;
    }
  }

  const prefix = rootIdx === 1 ? stacks[0].letters[0] : undefined;
  const rStack = stacks[rootIdx];
  const vowel = rStack.vowel || 'a';
  let superL: string | undefined;
  let root: string = rStack.letters[0];
  let sub: string | undefined;
  if (rStack.letters.length === 2) {
    if (['y', 'r', 'l', 'w'].includes(rStack.letters[1]) && !(['r', 'l', 's'].includes(rStack.letters[0]) && rStack.letters[1] === 'h')) {
      if (['r', 'l', 's'].includes(rStack.letters[0]) && !['y', 'r', 'l', 'w'].includes(rStack.letters[1])) {
        superL = rStack.letters[0];
        root = rStack.letters[1];
      } else if (rStack.letters[0] === 'r' && rStack.letters[1] === 'l') {
        superL = 'r'; root = 'l';
      } else if (rStack.letters[0] === 's' && rStack.letters[1] === 'l') {
        superL = 's'; root = 'l';
      } else if (rStack.letters[0] === 's' && rStack.letters[1] === 'r') {
        root = 's'; sub = 'r';
      } else {
        root = rStack.letters[0]; sub = rStack.letters[1];
      }
    } else {
      superL = rStack.letters[0];
      root = rStack.letters[1];
    }
  } else if (rStack.letters.length >= 3) {
    superL = rStack.letters[0];
    root = rStack.letters[1];
    sub = rStack.letters[2];
  }

  const suffix = stacks[rootIdx + 1]?.letters[0];
  const postSuffix = stacks[rootIdx + 2]?.letters[0];
  const wylie = `${prefix ? (prefix === 'g' && root === 'y' && !superL ? 'g.' : prefix) : ''}${superL || ''}${root}${sub || ''}${vowel}${suffix || ''}${postSuffix || ''}`.replace(/'/g, 'ʼ');

  return { tib, wylie, prefix, super: superL, root, sub, vowel, suffix, postSuffix };
}

function deriveSingleSyllable(p: NonNullable<ReturnType<typeof parseTibetanSyllable>>) {
  const steps: string[] = [];
  const hasPreOrSuper = Boolean(p.prefix || p.super);
  let onset = p.root;
  let isHigh = HIGH_BASES.has(p.root);
  let hasPrenasal = false;

  steps.push(`① 定基字：基字為「${p.root}」${p.prefix ? `，前加字「${p.prefix}」` : ''}${p.super ? `，上加字「${p.super}」` : ''}${p.sub ? `，下加字「${p.sub}」` : ''}${p.suffix ? `，後加字「${p.suffix}${p.postSuffix || ''}」` : ''}`);

  // Special db- family
  if (p.prefix === 'd' && p.root === 'b' && !p.super) {
    isHigh = true;
    if (p.sub === 'y') { onset = p.vowel === 'i' ? '' : 'y'; steps.push('② 特例 db + y → 讀高調 y（dbyi 讀零聲母 i）'); }
    else if (p.sub === 'r') { onset = 'r'; steps.push('② 特例 db + r → 讀高調 r'); }
    else if (p.vowel === 'u' || p.vowel === 'o') { onset = ''; steps.push('② 特例 dbu / dbo → 讀零聲母高調'); }
    else { onset = 'w'; steps.push('② 特例 db + a → 讀高調 w'); }
  } else if (p.super === 'l' && p.root === 'h') {
    onset = 'lh'; isHigh = true;
    steps.push('② 特例 lh (ལྷ) → 讀清邊擦高調 lh');
  } else if (p.root === 'z' && p.sub === 'l') {
    onset = 'd'; isHigh = false; hasPrenasal = true;
    steps.push('② 特例 zl (ཟླ) → 讀帶鼻冠音的低調 d (nd)');
  } else if (p.sub === 'l' || (p.super && p.root === 'l')) {
    onset = 'l'; isHigh = true;
    steps.push('② 下加／上加 l 群（kl/gl/bl/rl/sl）→ 一律讀高調 l');
  } else if (p.sub === 'y') {
    if (['k', 'kh', 'g'].includes(p.root)) {
      onset = p.root === 'k' ? 'gy' : p.root === 'kh' ? 'ky' : hasPreOrSuper ? 'gy' : 'ky';
      isHigh = p.root !== 'g';
      steps.push(`② 喉音 + y → 硬顎音 ${onset}（${isHigh ? '高調' : '低調'}）`);
    } else if (['p', 'ph', 'b', 'm'].includes(p.root)) {
      if (p.root === 'p') { onset = 'j'; isHigh = true; }
      else if (p.root === 'ph') { onset = 'q'; isHigh = true; }
      else if (p.root === 'b') { onset = hasPreOrSuper ? 'j' : 'q'; isHigh = false; }
      else { onset = 'ny'; isHigh = hasPreOrSuper; }
      steps.push(`② 唇音 + y → 併入舌面前音 ${onset}（${isHigh ? '高調' : '低調'}）`);
    }
  } else if (p.sub === 'r') {
    if (p.root === 'm') { onset = 'm'; isHigh = hasPreOrSuper; steps.push('② m + r 忽略下加 r → 讀 m'); }
    else if (p.root === 's') { onset = 's'; isHigh = true; steps.push('② s + r 忽略下加 r → 讀高調 s'); }
    else if (p.root === 'h') { onset = 'sh'; isHigh = true; steps.push('② h + r → 讀捲舌清擦高調 sh'); }
    else if (['k', 'p', 't'].includes(p.root)) { onset = 'zh'; isHigh = true; steps.push('② 清不送氣 + r → 捲舌不送氣高調 zh'); }
    else if (['kh', 'ph', 'th'].includes(p.root)) { onset = 'ch'; isHigh = true; steps.push('② 清送氣 + r → 捲舌送氣高調 ch'); }
    else { onset = hasPreOrSuper ? 'zh' : 'ch'; isHigh = false; steps.push(`② 濁塞 + r → 捲舌${hasPreOrSuper ? '不送氣' : '送氣'}低調 ${onset}`); }
  } else {
    // Standard consonant mapping
    const mapStd: Record<string, string> = {
      k: 'g', kh: 'k', g: hasPreOrSuper ? 'g' : 'k',
      c: 'j', ch: 'q', j: hasPreOrSuper ? 'j' : 'q',
      t: 'd', th: 't', d: hasPreOrSuper ? 'd' : 't',
      p: 'b', ph: 'p', b: hasPreOrSuper ? 'b' : 'p',
      ts: 'z', tsh: 'c', dz: hasPreOrSuper ? 'z' : 'c',
      sh: 'x', zh: 'x', z: 's', "'": '', a: '',
    };
    onset = mapStd[p.root] ?? p.root;
    if (SONORANTS.has(p.root) && hasPreOrSuper) {
      isHigh = true;
      steps.push(`③ 響音／鼻音「${p.root}」帶前／上加字 → 聲調升為高調！`);
    } else if (VOICED_STOPS.has(p.root)) {
      isHigh = false;
      if (hasPreOrSuper) {
        if (p.prefix === 'm' || p.prefix === "'" || p.super === 'l') hasPrenasal = true;
        steps.push(`③ 濁塞／塞擦「${p.root}」帶前／上加字 → 讀不送氣低調「${onset}」${hasPrenasal ? '（含同部位鼻冠音）' : ''}`);
      } else {
        steps.push(`③ 單寫濁塞／塞擦「${p.root}」→ 清化讀送氣低調「${onset}」`);
      }
    } else {
      steps.push(`③ 基字「${p.root}」讀「${onset || '零聲母'}」（${isHigh ? '高調' : '低調'}）`);
    }
  }

  // Rhyme & tone derivation
  let rhyme = p.vowel;
  let isFalling = false;
  const suf = p.suffix;
  const psuf = p.postSuffix;
  if (suf === 'd' || suf === 's') {
    isFalling = true;
    const umlaut: Record<string, string> = { a: 'ä', u: 'ü', o: 'ö' };
    rhyme = umlaut[p.vowel] || p.vowel;
    steps.push(`④ 後加字 -${suf}：變音又變調（${p.vowel} → ${rhyme}，轉降調）`);
  } else if (suf === 'l') {
    const umlaut: Record<string, string> = { a: 'ä', u: 'ü', o: 'ö' };
    rhyme = umlaut[p.vowel] || p.vowel;
    steps.push(`④ 後加字 -l：變音不變調（${p.vowel} → ${rhyme}，維持本調）`);
  } else if (suf === 'n') {
    const umlaut: Record<string, string> = { a: 'än', u: 'ün', o: 'ön', i: 'in', e: 'en' };
    rhyme = umlaut[p.vowel] || `${p.vowel}n`;
    steps.push(`④ 後加字 -n：變音鼻化不變調（${p.vowel}n → ${rhyme}）`);
  } else if (suf === 'g' || suf === 'b') {
    isFalling = true;
    rhyme = `${p.vowel}${suf}`;
    steps.push(`④ 後加字 -${suf}${psuf || ''}：變調不變音（保留 -${suf}，轉降調）`);
  } else if (suf === 'm' || suf === 'ng') {
    rhyme = `${p.vowel}${suf}`;
    if (psuf === 's') {
      isFalling = true;
      steps.push(`④ 後加字 -${suf} + 再後加 -s：變調不變音（轉降調）`);
    } else {
      steps.push(`④ 後加字 -${suf}：不變音不變調（讀出 -${suf}）`);
    }
  } else if (suf === 'r') {
    rhyme = `${p.vowel}r`;
    steps.push('④ 後加字 -r：拉長元音（可輕捲舌），維持本調');
  } else {
    steps.push('④ 開音節（或後加 ʼ）：不變音、維持本調');
  }

  const toneNum: 1 | 2 | 3 | 4 = isHigh ? (isFalling ? 4 : 1) : (isFalling ? 2 : 3);
  const toneLabels: Record<1 | 2 | 3 | 4, string> = {
    1: '1 高平本調 (55)',
    2: '2 低降變調 (132)',
    3: '3 低升本調 (13)',
    4: '4 高降變調 (53)',
  };
  steps.push(`⑤ 綜合判定：${onset}${rhyme} · ${toneLabels[toneNum]}`);

  return {
    ...p,
    onset,
    rhyme,
    hasPrenasal,
    lhasa: `${onset}${rhyme}${toneNum}`,
    toneNum,
    toneLabel: toneLabels[toneNum],
    steps,
  };
}

export function analyzeTibetanReading(input: string): ReadingDerivationResult | null {
  const clean = input.trim();
  if (!clean) return null;
  const rawSyls = clean.split(/[\u0f0b\s]+/).filter(Boolean);
  const parsed = rawSyls.map((s) => parseTibetanSyllable(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  if (parsed.length === 0) return null;

  const derived = parsed.map(deriveSingleSyllable);
  const sandhiNotes: string[] = [];

  // Disyllabic sandhi rules from 《藏语古今音折合规律》
  const finalPron = derived.map((d) => ({ onset: d.onset, rhyme: d.rhyme, tone: d.toneNum }));
  if (derived.length >= 2) {
    // 1. 前無變調
    if (finalPron[0].tone === 4) {
      finalPron[0].tone = 1;
      sandhiNotes.push('連讀律①「前無變調」：第一音節高降（4）平化為高平（1）');
    } else if (finalPron[0].tone === 2) {
      finalPron[0].tone = 3;
      sandhiNotes.push('連讀律①「前無變調」：第一音節低降（2）平化為低升（3）');
    }
    // 2. 後無低調
    if (finalPron[1].tone === 3) {
      finalPron[1].tone = 1;
      sandhiNotes.push('連讀律②「後無低調」：第二音節低升（3）拉升為高平（1）');
    } else if (finalPron[1].tone === 2) {
      finalPron[1].tone = 4;
      sandhiNotes.push('連讀律②「後無低調」：第二音節低降（2）拉升為高降（4）');
    }
    // 3. 第二音節 ba/bo 例外弱化為 wa/wo，其餘單寫濁塞去送氣
    const s2 = derived[1];
    if (!s2.prefix && !s2.super && !s2.sub && s2.root === 'b' && !s2.suffix && (s2.vowel === 'a' || s2.vowel === 'o')) {
      finalPron[1].onset = 'w';
      sandhiNotes.push(`連讀律③：第二音節單寫 ${s2.wylie} 弱化讀作 w${s2.vowel}（ba→wa / bo→wo，bu 非例外）`);
    } else if (!s2.prefix && !s2.super && !s2.sub && VOICED_STOPS.has(s2.root)) {
      const deasp: Record<string, string> = { k: 'g', q: 'j', t: 'd', p: 'b', c: 'z' };
      if (deasp[finalPron[1].onset]) {
        finalPron[1].onset = deasp[finalPron[1].onset];
        sandhiNotes.push(`連讀律③：第二音節單濁塞音去掉送氣 → 讀作「${finalPron[1].onset}」`);
      }
    }
    // 4. 前音節開音節時，後音節鼻冠音或前加 b- 前移
    const s1Open = !derived[0].suffix || derived[0].suffix === "'";
    if (s1Open && s2.hasPrenasal) {
      finalPron[0].rhyme = `${finalPron[0].rhyme}n`;
      sandhiNotes.push('連讀律④：前音節開音節，後音節鼻冠音（m-/ʼ-/l-）前移作前音節鼻音韻尾！');
    } else if (s1Open && s2.prefix === 'b') {
      finalPron[0].rhyme = `${finalPron[0].rhyme}b`;
      sandhiNotes.push('連讀律⑤：前音節開音節，後音節前加字 b- 前移使前音節長出 -b 韻尾！');
    }
  }

  return {
    input: clean,
    syllables: derived.map((d) => ({
      tib: d.tib,
      wylie: d.wylie,
      prefix: d.prefix,
      super: d.super,
      root: d.root,
      sub: d.sub,
      vowel: d.vowel,
      suffix: d.suffix,
      postSuffix: d.postSuffix,
      lhasa: d.lhasa,
      toneNum: d.toneNum,
      toneLabel: d.toneLabel,
      steps: d.steps,
    })),
    combinedLhasa: finalPron.map((f) => `${f.onset}${f.rhyme}${f.tone}`).join('-'),
    sandhiNotes,
  };
}

export const READING_DECODER_PRESETS: Array<{ tib: string; label: string }> = [
  { tib: 'བསྒྲུབས', label: '七構件滿載 (bsgrubs)' },
  { tib: 'དབུས', label: 'db- 特例 (dbus 衛藏)' },
  { tib: 'ཟླ་བ', label: 'zl 例外 + ba→wa (月亮)' },
  { tib: 'བཀྲ་ཤིས', label: '捲舌 + 雙音節 (吉祥)' },
  { tib: 'དགེ་འདུན', label: '鼻冠音前移 (僧伽)' },
  { tib: 'བཅུ་བཞི', label: '前加 b- 前移 (十四)' },
  { tib: 'སངས་རྒྱས', label: '再後加 s + 喉顎化 (佛陀)' },
  { tib: 'བོད་སྐད', label: '前無變調 + umlaut (藏語)' },
  { tib: 'ལྷ་ས', label: '清邊擦 lh (拉薩)' },
  { tib: 'སློབ་གྲྭ', label: '下加 l 高調 + 捲舌 (學校)' },
];

export const READING_DRILL_QUESTIONS: Array<{
  id: string;
  promptZh: string;
  stimulusTib: string;
  options: string[];
  answer: string;
  explanationZh: string;
}> = [
  {
    id: 'rd-1',
    promptZh: '「དགའ (dgaʼ 歡喜)」的基字與現代拉薩話聲調分別是？',
    stimulusTib: 'དགའ',
    options: ['基字 ག，讀不送氣低升調 ga³', '基字 ད，讀送氣低升調 tha³', '基字 ག，讀送氣低降調 kha²', '基字 འ，讀高平調 a¹'],
    answer: '基字 ག，讀不送氣低升調 ga³',
    explanationZh: '依【基字】鐵律：兩字母並列且尾有 འ 時，第二字母 ག 為基字、ད 為前加字；濁塞帶前加字讀「不送氣低升本調」ga³！',
  },
  {
    id: 'rd-2',
    promptZh: '「ཆོས (chos 佛法)」遇後加字 ས (-s) 時，讀音發生什麼變化？',
    stimulusTib: 'ཆོས',
    options: ['變音又變調：o → ö，高平變高降（qö⁴）', '只變調不變音：維持 o（qo⁴）', '只變音不變調：維持高平（qö¹）', '讀出輔音尾 -s（qos¹）'],
    answer: '變音又變調：o → ö，高平變高降（qö⁴）',
    explanationZh: '口訣：「d/s 變音又變調（a→ä, u→ü, o→ö），g/b/再加 s 變調不變音，l/ʼi/n 變音不變調」！',
  },
  {
    id: 'rd-3',
    promptZh: '所有帶下加字 l（ལ་བཏགས）的組合中，哪一個是「讀帶鼻冠音的低調 d（nd）」的唯一例外？',
    stimulusTib: 'ཀླ / གླ / བླ / ཟླ / རླ / སླ',
    options: ['ཟླ (zla，如 ཟླ་བ da³-wa¹ 月亮)', 'བླ (bla，如 བླ་མ)', 'སླ (sla，如 སློབ་མ)', 'གླ (gla，如 གླང་པོ)'],
    answer: 'ཟླ (zla，如 ཟླ་བ da³-wa¹ 月亮)',
    explanationZh: 'kl/gl/bl/rl/sl 一律簡化為高調 l¹（如 བླ་མ la¹-ma¹）；唯獨 ཟླ (zl) 讀低調 d（帶鼻冠音 nd），如 ཟླ་བ「月亮／月份」！',
  },
  {
    id: 'rd-4',
    promptZh: '「དབུས (dbus 衛藏／中央)」與「དབང (dbang 灌頂／權力)」的現代拉薩讀音為？',
    stimulusTib: 'དབུས · དབང',
    options: ['ü⁴（高降）／ wang¹（高平）', 'bü²（低降）／ bang³（低升）', 'phü²（送氣低）／ phang³（送氣低）', 'du⁴（高降）／ dang¹（高平）'],
    answer: 'ü⁴（高降）／ wang¹（高平）',
    explanationZh: 'db- 特例家族：dbu 讀零聲母高調 u（遇 -s 變音變調成 ü⁴），dbaʼ/dbang 讀高調 w（wang¹），dbya 讀高調 y，dbra 讀高調 r！',
  },
  {
    id: 'rd-5',
    promptZh: '雙音節詞「དགེ་འདུན (dge ʼdun 僧伽)」與「བཅུ་བཞི (bcu bzhi 十四)」在拉薩連讀時會發生什麼現象？',
    stimulusTib: 'དགེ་འདུན · བཅུ་བཞི',
    options: [
      '前音節為開音節，後音節的鼻冠音（ʼd-）與前加字 b- 分別前移，讀作 gen³-dün¹ 與 jub¹-shi¹',
      '兩個音節完全各自獨立，毫無連讀變化',
      '第二音節一律降為低調',
      '第一音節元音脫落',
    ],
    answer: '前音節為開音節，後音節的鼻冠音（ʼd-）與前加字 b- 分別前移，讀作 gen³-dün¹ 與 jub¹-shi¹',
    explanationZh: '這正是拉薩連讀變音最核心的歷史音韻殘留：開音節後若接帶鼻冠音（ʼ-/m-/l- + 濁塞）或前加字 b- 的第二音節，古複輔音的鼻音／-b 會「跳」進前一個音節充當韻尾！',
  },
];
