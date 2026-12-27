export type McPhonation = '全清' | '次清' | '全濁' | '次濁';
export type McGroup = '唇音' | '舌頭' | '舌上' | '精組' | '莊組' | '章組' | '牙音' | '喉音' | '半舌' | '半齒';
export type McTone = '平' | '上' | '去' | '入';
export type McGrade = '一等' | '二等' | '三等' | '四等';
export type McKaiHe = '開口' | '合口';

export interface McInitialSpec {
  name: string;
  ipa: string;
  group: McGroup;
  phonation: McPhonation;
  letter36: string;
  example: string;
}

/** Complete 37-Initial System of the Guangyun (with IPA & 36-letter mapping) */
export const MC_37_INITIALS: McInitialSpec[] = [
  { name: '幫', ipa: 'p', group: '唇音', phonation: '全清', letter36: '幫/非', example: '巴・風' },
  { name: '滂', ipa: 'pʰ', group: '唇音', phonation: '次清', letter36: '滂/敷', example: '破・芳' },
  { name: '並', ipa: 'b', group: '唇音', phonation: '全濁', letter36: '並/奉', example: '平・病・房' },
  { name: '明', ipa: 'm', group: '唇音', phonation: '次濁', letter36: '明/微', example: '明・無' },

  { name: '端', ipa: 't', group: '舌頭', phonation: '全清', letter36: '端', example: '東・打' },
  { name: '透', ipa: 'tʰ', group: '舌頭', phonation: '次清', letter36: '透', example: '通・天' },
  { name: '定', ipa: 'd', group: '舌頭', phonation: '全濁', letter36: '定', example: '同・動・獨' },
  { name: '泥', ipa: 'n', group: '舌頭', phonation: '次濁', letter36: '泥', example: '南・奴' },
  { name: '來', ipa: 'l', group: '半舌', phonation: '次濁', letter36: '來', example: '來・力' },

  { name: '知', ipa: 'ʈ', group: '舌上', phonation: '全清', letter36: '知', example: '知・張' },
  { name: '徹', ipa: 'ʈʰ', group: '舌上', phonation: '次清', letter36: '徹', example: '超・抽' },
  { name: '澄', ipa: 'ɖ', group: '舌上', phonation: '全濁', letter36: '澄', example: '陳・直・茶' },
  { name: '娘', ipa: 'ɳ', group: '舌上', phonation: '次濁', letter36: '娘', example: '女・尼' },

  { name: '精', ipa: 'ts', group: '精組', phonation: '全清', letter36: '精', example: '租・精' },
  { name: '清', ipa: 'tsʰ', group: '精組', phonation: '次清', letter36: '清', example: '草・七' },
  { name: '從', ipa: 'dz', group: '精組', phonation: '全濁', letter36: '從', example: '齊・在・從' },
  { name: '心', ipa: 's', group: '精組', phonation: '全清', letter36: '心', example: '三・心' },
  { name: '邪', ipa: 'z', group: '精組', phonation: '全濁', letter36: '邪', example: '詞・邪・俗' },

  { name: '莊', ipa: 'tʂ', group: '莊組', phonation: '全清', letter36: '照二', example: '莊・阻' },
  { name: '初', ipa: 'tʂʰ', group: '莊組', phonation: '次清', letter36: '穿二', example: '初・楚' },
  { name: '崇', ipa: 'dʐ', group: '莊組', phonation: '全濁', letter36: '床二', example: '床・士・崇' },
  { name: '生', ipa: 'ʂ', group: '莊組', phonation: '全清', letter36: '審二', example: '山・師・色' },
  { name: '俟', ipa: 'ʐ', group: '莊組', phonation: '全濁', letter36: '禪二', example: '俟・漦' },

  { name: '章', ipa: 'tɕ', group: '章組', phonation: '全清', letter36: '照三', example: '章・周' },
  { name: '昌', ipa: 'tɕʰ', group: '章組', phonation: '次清', letter36: '穿三', example: '昌・春' },
  { name: '禪', ipa: 'dʑ', group: '章組', phonation: '全濁', letter36: '禪三', example: '常・十・是' },
  { name: '書', ipa: 'ɕ', group: '章組', phonation: '全清', letter36: '審三', example: '書・詩・識' },
  { name: '船', ipa: 'ʑ', group: '章組', phonation: '全濁', letter36: '床三', example: '神・船・舌' },
  { name: '日', ipa: 'ȵ', group: '半齒', phonation: '次濁', letter36: '日', example: '人・日・兒' },

  { name: '見', ipa: 'k', group: '牙音', phonation: '全清', letter36: '見', example: '公・家・見' },
  { name: '溪', ipa: 'kʰ', group: '牙音', phonation: '次清', letter36: '溪', example: '空・巧・去' },
  { name: '群', ipa: 'ɡ', group: '牙音', phonation: '全濁', letter36: '群', example: '奇・共・近' },
  { name: '疑', ipa: 'ŋ', group: '牙音', phonation: '次濁', letter36: '疑', example: '我・月・疑' },

  { name: '影', ipa: 'ʔ', group: '喉音', phonation: '全清', letter36: '影', example: '安・一・影' },
  { name: '曉', ipa: 'h', group: '喉音', phonation: '全清', letter36: '曉', example: '海・曉・希' },
  { name: '匣', ipa: 'ɦ', group: '喉音', phonation: '全濁', letter36: '匣/云', example: '紅・學・雲' },
  { name: '以', ipa: 'Ø', group: '喉音', phonation: '次濁', letter36: '喻四', example: '羊・余・育' },
];

export function deriveMandarinReflex(
  init: McInitialSpec,
  kaihe: McKaiHe,
  grade: McGrade,
  tone: McTone,
): {
  mandarinInitial: string;
  mandarinTone: string;
  mandarinHu: string;
  rulesApplied: string[];
} {
  const rules: string[] = [];
  const isFine = grade === '三等' || grade === '四等';
  const isPing = tone === '平';

  // 1. Initial reflex
  let mInit = '';
  if (init.group === '唇音') {
    if (grade === '三等' && kaihe === '合口') {
      if (init.name === '明') {
        mInit = 'w- (零聲母)';
        rules.push('輕唇化（微母）：明母逢三等合口十韻變零聲母 w-（少數如「夢/目」留 m-）');
      } else {
        mInit = 'f';
        rules.push(`輕唇化：${init.name}母逢三等合口特定十韻分化為唇齒清擦音 f`);
      }
    } else if (init.name === '幫') mInit = 'b';
    else if (init.name === '滂') mInit = 'p';
    else if (init.name === '明') mInit = 'm';
    else {
      mInit = isPing ? 'p' : 'b';
      rules.push(`全濁清化（平送仄不送）：並母${isPing ? '平聲送氣 → p' : '仄聲不送氣 → b'}`);
    }
  } else if (init.group === '舌頭') {
    if (init.name === '端') mInit = 'd';
    else if (init.name === '透') mInit = 't';
    else if (init.name === '泥') mInit = 'n';
    else {
      mInit = isPing ? 't' : 'd';
      rules.push(`全濁清化（平送仄不送）：定母${isPing ? '平聲送氣 → t' : '仄聲不送氣 → d'}`);
    }
  } else if (init.group === '半舌') {
    mInit = 'l';
  } else if (init.group === '舌上') {
    if (init.name === '知') {
      mInit = 'zh';
      rules.push('知莊章合流：知母捲舌化為 zh');
    } else if (init.name === '徹') {
      mInit = 'ch';
      rules.push('知莊章合流：徹母捲舌化為 ch');
    } else if (init.name === '澄') {
      mInit = isPing ? 'ch' : 'zh';
      rules.push(`全濁清化＋知照合流：澄母${isPing ? '平聲送氣 → ch' : '仄聲不送氣 → zh'}`);
    } else {
      mInit = 'n';
      rules.push('泥娘合流：娘母併入舌尖鼻音 n');
    }
  } else if (init.group === '精組') {
    if (isFine) {
      if (init.name === '精') mInit = 'j';
      else if (init.name === '清') mInit = 'q';
      else if (init.name === '心') mInit = 'x';
      else if (init.name === '從') mInit = isPing ? 'q' : 'j';
      else mInit = 'x（部分平聲塞擦化為 q）';
      rules.push(`尖團合流（尖音顎化）：${init.name}母逢三四等細音顎化為 ${mInit}`);
      if (init.name === '從') rules.push(`全濁清化（平送仄不送）：從母${isPing ? '平聲送氣' : '仄聲不送氣'}`);
    } else {
      if (init.name === '精') mInit = 'z';
      else if (init.name === '清') mInit = 'c';
      else if (init.name === '心') mInit = 's';
      else if (init.name === '從') {
        mInit = isPing ? 'c' : 'z';
        rules.push(`全濁清化（平送仄不送）：從母${isPing ? '平聲送氣 → c' : '仄聲不送氣 → z'}`);
      } else mInit = 's（部分塞擦化為 c/z）';
    }
  } else if (init.group === '莊組' || init.group === '章組') {
    if (init.name === '莊' || init.name === '章') mInit = 'zh';
    else if (init.name === '初' || init.name === '昌') mInit = 'ch';
    else if (init.name === '生' || init.name === '書') mInit = 'sh';
    else if (init.name === '崇' || init.name === '禪') {
      mInit = isPing ? 'ch（部分 sh）' : 'zh / sh';
      rules.push(`全濁清化＋知莊章合流：${init.name}母${isPing ? '平聲傾向送氣 ch' : '仄聲不送氣 zh 或擦化 sh'}`);
    } else if (init.name === '船') {
      mInit = isPing ? 'sh / ch' : 'sh';
      rules.push('船母清化：多變捲舌擦音 sh，部分平聲字讀 ch');
    } else {
      mInit = 's / sh';
      rules.push('俟母（僅 俟・漦 兩小韻）清化為 s / ch');
    }
    if (!rules.length) rules.push('知莊章合流為捲舌音 zh/ch/sh（莊組部分止攝／通攝字讀平舌 z/c/s）');
  } else if (init.group === '半齒') {
    mInit = 'r（止攝開口讀零聲母 er）';
    rules.push('日母演變為捲舌濁擦音 r，逢止攝開口三等則韻母捲舌化為 er（兒・耳・二）');
  } else if (init.group === '牙音') {
    const pal = isFine || (grade === '二等' && kaihe === '開口');
    if (init.name === '疑') {
      mInit = 'Ø 零聲母（少數細音留 n-）';
      rules.push('疑母 ŋ- 在普通話幾乎全面脫落為零聲母（如 我・月・魚，例外：牛・凝）');
    } else if (pal) {
      if (init.name === '見') mInit = 'j';
      else if (init.name === '溪') mInit = 'q';
      else mInit = isPing ? 'q' : 'j';
      if (grade === '二等' && kaihe === '開口') {
        rules.push('見系開口二等獨生 -i- 介音（如 家 jiā、江 jiāng），隨即觸發團音顎化！');
      } else {
        rules.push(`尖團合流（團音顎化）：${init.name}母逢細音顎化為 ${mInit}`);
      }
      if (init.name === '群') rules.push(`全濁清化（平送仄不送）：群母${isPing ? '平聲送氣 → q' : '仄聲不送氣 → j'}`);
    } else {
      if (init.name === '見') mInit = 'g';
      else if (init.name === '溪') mInit = 'k';
      else {
        mInit = isPing ? 'k' : 'g';
        rules.push('群母原則只配三等，遇洪化讀 k/g');
      }
    }
  } else {
    // 喉音：影・曉・匣・以
    const pal = isFine || (grade === '二等' && kaihe === '開口');
    if (init.name === '影' || init.name === '以') {
      mInit = 'Ø 零聲母';
      rules.push(`${init.name}母在普通話讀零聲母（三四等讀 y-/w-）`);
    } else if (init.name === '曉') {
      mInit = pal ? 'x' : 'h';
      if (pal) rules.push(grade === '二等' ? '見系開二生 -i- 並顎化 → x（如 孝・瞎）' : '曉母細音顎化 → x（團音）');
    } else {
      // 匣（含云）
      if (grade === '三等') {
        mInit = 'Ø 零聲母（云母 / 喻三）';
        rules.push('匣母三等（云母／喻三）早先脫落為零聲母（如 雲 yún、王 wáng、有 yǒu）');
      } else {
        mInit = pal ? 'x' : 'h';
        rules.push(pal ? '匣母清化＋見系開二生 -i- 顎化 → x（如 下 xià、學 xué）' : '全濁匣母清化為舌根清擦音 h（如 紅 hóng、河 hé）');
      }
    }
  }

  // 2. Tone reflex
  let mTone = '';
  if (tone === '平') {
    if (init.phonation === '全清' || init.phonation === '次清') {
      mTone = '陰平（第一聲 55）';
      rules.push('平分陰陽：中古清聲母平聲 → 陰平');
    } else {
      mTone = '陽平（第二聲 35）';
      rules.push('平分陰陽：中古濁聲母（全濁＋次濁）平聲 → 陽平');
    }
  } else if (tone === '上') {
    if (init.phonation === '全濁') {
      mTone = '去聲（第四聲 51）';
      rules.push('濁上變去：中古全濁上聲 → 變為去聲（如 動・道・是）');
    } else {
      mTone = '上聲（第三聲 214）';
      rules.push(
        init.phonation === '次濁'
          ? '次濁上聲不變去！維持上聲（如 馬・老・有）'
          : '中古清聲母上聲維持上聲',
      );
    }
  } else if (tone === '去') {
    mTone = '去聲（第四聲 51）';
    rules.push('中古去聲不論清濁，現代普通話一律維持去聲');
  } else {
    // 入聲
    if (init.phonation === '全濁') {
      mTone = '陽平（第二聲 35）';
      rules.push('入派四聲：中古全濁入聲規律歸陽平（如 白・獨・十・學）');
    } else if (init.phonation === '次濁') {
      mTone = '去聲（第四聲 51）';
      rules.push('入派四聲：中古次濁入聲規律歸去聲（如 木・力・月・日）');
    } else {
      mTone = '陰平 / 陽平 / 上聲 / 去聲（清入無定）';
      rules.push('入派四聲：元代《中原音韻》清入歸上聲；現代北京話分派陰陽上去四聲（八・福・北・客）');
    }
  }

  // 3. 四呼 tendency
  let mHu = '';
  if (kaihe === '開口') {
    if (grade === '一等') mHu = '開口呼';
    else if (grade === '二等') mHu = init.group === '牙音' || init.group === '喉音' ? '齊齒呼（見系開二生 -i-）' : '開口呼';
    else mHu = init.group === '舌上' || init.group === '莊組' || init.group === '章組' || init.group === '半齒' ? '開口呼（知照日失 -i-）' : '齊齒呼';
  } else {
    if (grade === '一等' || grade === '二等') mHu = '合口呼';
    else mHu = init.group === '唇音' || init.group === '舌上' || init.group === '莊組' || init.group === '章組' ? '合口呼（部分失圓唇）' : '撮口呼（ü）為主';
  }

  return {
    mandarinInitial: mInit,
    mandarinTone: mTone,
    mandarinHu: mHu,
    rulesApplied: rules,
  };
}

export interface GuangyunSeriesRow {
  she: string;
  grade: string;
  ping: string;
  shang: string;
  qu: string;
  ru: string;
  usage: '獨用' | '同用';
  usageGroup: string;
}

/**
 * Complete 61 Guangyun Rime Series (covering all 206 Rimes: 57平 + 55上 + 60去 + 34入)
 * Verified directly against 《廣韻同用獨用表》.
 */
export const GUANGYUN_206_SERIES: GuangyunSeriesRow[] = [
  // 通攝
  { she: '通攝', grade: '一/三等', ping: '一東', shang: '一董', qu: '一送', ru: '一屋', usage: '獨用', usageGroup: '東獨用' },
  { she: '通攝', grade: '一等', ping: '二冬', shang: '（附腫）', qu: '二宋', ru: '二沃', usage: '同用', usageGroup: '冬鍾同用' },
  { she: '通攝', grade: '三等', ping: '三鍾', shang: '二腫', qu: '三用', ru: '三燭', usage: '同用', usageGroup: '冬鍾同用' },
  // 江攝
  { she: '江攝', grade: '二等', ping: '四江', shang: '三講', qu: '四絳', ru: '四覺', usage: '獨用', usageGroup: '江獨用' },
  // 止攝
  { she: '止攝', grade: '三等', ping: '五支', shang: '四紙', qu: '五寘', ru: '—', usage: '同用', usageGroup: '支脂之同用' },
  { she: '止攝', grade: '三等', ping: '六脂', shang: '五旨', qu: '六至', ru: '—', usage: '同用', usageGroup: '支脂之同用' },
  { she: '止攝', grade: '三等', ping: '七之', shang: '六止', qu: '七志', ru: '—', usage: '同用', usageGroup: '支脂之同用' },
  { she: '止攝', grade: '三等', ping: '八微', shang: '七尾', qu: '八未', ru: '—', usage: '獨用', usageGroup: '微獨用' },
  // 遇攝
  { she: '遇攝', grade: '三等', ping: '九魚', shang: '八語', qu: '九御', ru: '—', usage: '獨用', usageGroup: '魚獨用' },
  { she: '遇攝', grade: '三等', ping: '十虞', shang: '九麌', qu: '十遇', ru: '—', usage: '同用', usageGroup: '虞模同用' },
  { she: '遇攝', grade: '一等', ping: '十一模', shang: '十姥', qu: '十一暮', ru: '—', usage: '同用', usageGroup: '虞模同用' },
  // 蟹攝
  { she: '蟹攝', grade: '四等', ping: '十二齊', shang: '十一薺', qu: '十二霽', ru: '—', usage: '獨用', usageGroup: '齊獨用（去聲霽祭同用）' },
  { she: '蟹攝', grade: '三等(獨去)', ping: '—', shang: '—', qu: '十三祭', ru: '—', usage: '同用', usageGroup: '霽祭同用（四獨去之一）' },
  { she: '蟹攝', grade: '一等(獨去)', ping: '—', shang: '—', qu: '十四泰', ru: '—', usage: '獨用', usageGroup: '泰獨用（四獨去之一）' },
  { she: '蟹攝', grade: '二等', ping: '十三佳', shang: '十二蟹', qu: '十五卦', ru: '—', usage: '同用', usageGroup: '佳皆同用（去聲卦怪夬同用）' },
  { she: '蟹攝', grade: '二等', ping: '十四皆', shang: '十三駭', qu: '十六怪', ru: '—', usage: '同用', usageGroup: '佳皆同用' },
  { she: '蟹攝', grade: '二等(獨去)', ping: '—', shang: '—', qu: '十七夬', ru: '—', usage: '同用', usageGroup: '卦怪夬同用（四獨去之一）' },
  { she: '蟹攝', grade: '一等', ping: '十五灰', shang: '十四賄', qu: '十八隊', ru: '—', usage: '同用', usageGroup: '灰咍同用' },
  { she: '蟹攝', grade: '一等', ping: '十六咍', shang: '十五海', qu: '十九代', ru: '—', usage: '同用', usageGroup: '灰咍同用' },
  { she: '蟹攝', grade: '三等(獨去)', ping: '—', shang: '—', qu: '二十廢', ru: '—', usage: '獨用', usageGroup: '廢獨用（四獨去之一）' },
  // 臻攝
  { she: '臻攝', grade: '三等', ping: '十七真', shang: '十六軫', qu: '二十一震', ru: '五質', usage: '同用', usageGroup: '真諄臻同用' },
  { she: '臻攝', grade: '三等', ping: '十八諄', shang: '十七準', qu: '二十二稕', ru: '六術', usage: '同用', usageGroup: '真諄臻同用' },
  { she: '臻攝', grade: '三等', ping: '十九臻', shang: '（附隱）', qu: '（附焮）', ru: '七櫛', usage: '同用', usageGroup: '真諄臻同用' },
  { she: '臻攝', grade: '三等', ping: '二十文', shang: '十八吻', qu: '二十三問', ru: '八物', usage: '獨用', usageGroup: '文獨用' },
  { she: '臻攝', grade: '三等', ping: '二十一欣', shang: '十九隱', qu: '二十四焮', ru: '九迄', usage: '獨用', usageGroup: '欣獨用' },
  { she: '臻攝', grade: '一等', ping: '二十三魂', shang: '二十一混', qu: '二十六慁', ru: '十一沒', usage: '同用', usageGroup: '元魂痕同用（入月沒同用）' },
  { she: '臻攝', grade: '一等', ping: '二十四痕', shang: '二十二很', qu: '二十七恨', ru: '（附沒）', usage: '同用', usageGroup: '元魂痕同用' },
  // 山攝
  { she: '山攝', grade: '三等', ping: '二十二元', shang: '二十阮', qu: '二十五願', ru: '十月', usage: '同用', usageGroup: '元魂痕同用' },
  { she: '山攝', grade: '一等', ping: '二十五寒', shang: '二十三旱', qu: '二十八翰', ru: '十二曷', usage: '同用', usageGroup: '寒桓同用' },
  { she: '山攝', grade: '一等', ping: '二十六桓', shang: '二十四緩', qu: '二十九換', ru: '十三末', usage: '同用', usageGroup: '寒桓同用' },
  { she: '山攝', grade: '二等', ping: '二十七刪', shang: '二十五潸', qu: '三十諫', ru: '十四黠', usage: '同用', usageGroup: '刪山同用' },
  { she: '山攝', grade: '二等', ping: '二十八山', shang: '二十六產', qu: '三十一襇', ru: '十五鎋', usage: '同用', usageGroup: '刪山同用' },
  { she: '山攝', grade: '四等', ping: '一先(下平)', shang: '二十七銑', qu: '三十二霰', ru: '十六屑', usage: '同用', usageGroup: '先仙同用' },
  { she: '山攝', grade: '三等', ping: '二仙(下平)', shang: '二十八獮', qu: '三十三線', ru: '十七薛', usage: '同用', usageGroup: '先仙同用' },
  // 效攝
  { she: '效攝', grade: '四等', ping: '三蕭', shang: '二十九篠', qu: '三十四嘯', ru: '—', usage: '同用', usageGroup: '蕭宵同用' },
  { she: '效攝', grade: '三等', ping: '四宵', shang: '三十小', qu: '三十五笑', ru: '—', usage: '同用', usageGroup: '蕭宵同用' },
  { she: '效攝', grade: '二等', ping: '五肴', shang: '三十一巧', qu: '三十六效', ru: '—', usage: '獨用', usageGroup: '肴獨用' },
  { she: '效攝', grade: '一等', ping: '六豪', shang: '三十二皓', qu: '三十七號', ru: '—', usage: '獨用', usageGroup: '豪獨用' },
  // 果攝
  { she: '果攝', grade: '一等', ping: '七歌', shang: '三十三哿', qu: '三十八箇', ru: '—', usage: '同用', usageGroup: '歌戈同用' },
  { she: '果攝', grade: '一/三等', ping: '八戈', shang: '三十四果', qu: '三十九過', ru: '—', usage: '同用', usageGroup: '歌戈同用' },
  // 假攝
  { she: '假攝', grade: '二/三等', ping: '九麻', shang: '三十五馬', qu: '四十禡', ru: '—', usage: '獨用', usageGroup: '麻獨用' },
  // 宕攝
  { she: '宕攝', grade: '三等', ping: '十陽', shang: '三十六養', qu: '四十一漾', ru: '十八藥', usage: '同用', usageGroup: '陽唐同用' },
  { she: '宕攝', grade: '一等', ping: '十一唐', shang: '三十七蕩', qu: '四十二宕', ru: '十九鐸', usage: '同用', usageGroup: '陽唐同用' },
  // 梗攝
  { she: '梗攝', grade: '二/三等', ping: '十二庚', shang: '三十八梗', qu: '四十三映', ru: '二十陌', usage: '同用', usageGroup: '庚耕清同用' },
  { she: '梗攝', grade: '二等', ping: '十三耕', shang: '三十九耿', qu: '四十四諍', ru: '二十一麥', usage: '同用', usageGroup: '庚耕清同用' },
  { she: '梗攝', grade: '三等', ping: '十四清', shang: '四十靜', qu: '四十五勁', ru: '二十二昔', usage: '同用', usageGroup: '庚耕清同用' },
  { she: '梗攝', grade: '四等', ping: '十五青', shang: '四十一迥', qu: '四十六徑', ru: '二十三錫', usage: '獨用', usageGroup: '青獨用' },
  // 曾攝
  { she: '曾攝', grade: '三等', ping: '十六蒸', shang: '四十二拯', qu: '四十七證', ru: '二十四職', usage: '同用', usageGroup: '蒸登同用' },
  { she: '曾攝', grade: '一等', ping: '十七登', shang: '四十三等', qu: '四十八嶝', ru: '二十五德', usage: '同用', usageGroup: '蒸登同用' },
  // 流攝
  { she: '流攝', grade: '三等', ping: '十八尤', shang: '四十四有', qu: '四十九宥', ru: '—', usage: '同用', usageGroup: '尤侯幽同用' },
  { she: '流攝', grade: '一等', ping: '十九侯', shang: '四十五厚', qu: '五十候', ru: '—', usage: '同用', usageGroup: '尤侯幽同用' },
  { she: '流攝', grade: '三等', ping: '二十幽', shang: '四十六黝', qu: '五十一幼', ru: '—', usage: '同用', usageGroup: '尤侯幽同用' },
  // 深攝
  { she: '深攝', grade: '三等', ping: '二十一侵', shang: '四十七寢', qu: '五十二沁', ru: '二十六緝', usage: '獨用', usageGroup: '侵獨用' },
  // 咸攝
  { she: '咸攝', grade: '一等', ping: '二十二覃', shang: '四十八感', qu: '五十三勘', ru: '二十七合', usage: '同用', usageGroup: '覃談同用' },
  { she: '咸攝', grade: '一等', ping: '二十三談', shang: '四十九敢', qu: '五十四闞', ru: '二十八盍', usage: '同用', usageGroup: '覃談同用' },
  { she: '咸攝', grade: '三等', ping: '二十四鹽', shang: '五十琰', qu: '五十五豔', ru: '二十九葉', usage: '同用', usageGroup: '鹽添同用' },
  { she: '咸攝', grade: '四等', ping: '二十五添', shang: '五十一忝', qu: '五十六㮇', ru: '三十帖', usage: '同用', usageGroup: '鹽添同用' },
  { she: '咸攝', grade: '二等', ping: '二十六咸', shang: '五十二豏', qu: '五十七陷', ru: '三十一洽', usage: '同用', usageGroup: '咸銜同用' },
  { she: '咸攝', grade: '二等', ping: '二十七銜', shang: '五十三檻', qu: '五十八鑑', ru: '三十二狎', usage: '同用', usageGroup: '咸銜同用' },
  { she: '咸攝', grade: '三等', ping: '二十八嚴', shang: '五十四儼', qu: '五十九釅', ru: '三十三業', usage: '同用', usageGroup: '嚴凡同用' },
  { she: '咸攝', grade: '三等', ping: '二十九凡', shang: '五十五范', qu: '六十梵', ru: '三十四乏', usage: '同用', usageGroup: '嚴凡同用' },
];

export const OLD_CHINESE_30_GROUPS = [
  { cat: '甲類（舌根尾）', idx: '第一類', yin: '之 ə', ru: '職 ək', yang: '蒸 əŋ', ex: '之・子 / 職・北 / 蒸・登' },
  { cat: '甲類（舌根尾）', idx: '第二類', yin: '幽 u', ru: '覺 uk', yang: '冬 uŋ', ex: '幽・九 / 覺・六 / 冬・中' },
  { cat: '甲類（舌根尾）', idx: '第三類', yin: '宵 o', ru: '藥 ok', yang: '—', ex: '宵・高 / 藥・學' },
  { cat: '甲類（舌根尾）', idx: '第四類', yin: '侯 ɔ', ru: '屋 ɔk', yang: '東 ɔŋ', ex: '侯・口 / 屋・木 / 東・公' },
  { cat: '甲類（舌根尾）', idx: '第五類', yin: '魚 a', ru: '鐸 ak', yang: '陽 aŋ', ex: '魚・馬・家 / 鐸・白 / 陽・王' },
  { cat: '甲類（舌根尾）', idx: '第六類', yin: '支 e', ru: '錫 ek', yang: '耕 eŋ', ex: '支・知 / 錫・石 / 耕・平' },
  { cat: '乙類（舌尖尾）', idx: '第七類', yin: '歌 ai', ru: '月 at', yang: '元 an', ex: '歌・河 / 月・八 / 元・山' },
  { cat: '乙類（舌尖尾）', idx: '第八類', yin: '脂 ei', ru: '質 et', yang: '真 en', ex: '脂・矢 / 質・一 / 真・天' },
  { cat: '乙類（舌尖尾）', idx: '第九類', yin: '微 əi', ru: '物 ət', yang: '文 ən', ex: '微・飛 / 物・出 / 文・春' },
  { cat: '丙類（雙唇尾）', idx: '第十類', yin: '—', ru: '緝 əp', yang: '侵 əm', ex: '緝・十・立 / 侵・心・林' },
  { cat: '丙類（雙唇尾）', idx: '第十一類', yin: '—', ru: '葉 ap', yang: '談 am', ex: '葉・法・葉 / 談・南・三' },
];

export const FANQIE_PRACTICE_CARDS = [
  { char: '東', fanqie: '德紅切', upper: '德（端母・全清）', lower: '紅（東一平聲）', modern: 'dōng', trapZh: '現代「紅」為陽平，切勿誤拼成 dóng！因上字「德」屬全清端母，清平必讀陰平。' },
  { char: '同', fanqie: '徒紅切', upper: '徒（定母・全濁）', lower: '紅（東一平聲）', modern: 'tóng', trapZh: '全濁定母逢平聲遵守「平送仄不送」→ 送氣 t- + 陽平。' },
  { char: '動', fanqie: '徒總切', upper: '徒（定母・全濁）', lower: '總（董一上聲）', modern: 'dòng', trapZh: '現代「徒」送氣 t-、「總」上聲，但中古定母上聲遵守「仄不送」與「濁上變去」→ dòng！' },
  { char: '方', fanqie: '府良切', upper: '府（幫母・全清）', lower: '良（陽三合口平）', modern: 'fāng', trapZh: '幫母逢陽韻三等合口（輕唇化十韻之一）→ f-，而非雙唇 b-。' },
  { char: '家', fanqie: '古牙切', upper: '古（見母・全清）', lower: '牙（麻二開口平）', modern: 'jiā', trapZh: '見母開口二等獨生 -i- 介音並顎化，故現代讀 jiā 而非 gā！' },
  { char: '白', fanqie: '傍陌切', upper: '傍（並母・全濁）', lower: '陌（陌二開口入）', modern: 'bái / bó', trapZh: '全濁並母入聲遵守「仄不送」→ b- 與「全濁入陽」→ 陽平；文讀 bó、白讀 bái。' },
];

export interface OcTlDiagnosticRow {
  series: string;
  ipa: string;
  shared: string;
  duanZhi: '+' | '-';
  zhangChangChan: '+' | '-';
  shuChuan: '+' | '-';
  xinXie: '+' | '-';
  yiMu: '+' | '-';
  examples: string;
  paleographyNote: string;
}

export const OC_TL_DIAGNOSTIC: OcTlDiagnosticRow[] = [
  {
    series: '*T- 系（齒齦舌塞音）',
    ipa: '*t, *tʰ, *d',
    shared: '透・定・徹・澄（共有）',
    duanZhi: '+',
    zhangChangChan: '+',
    shuChuan: '-',
    xinXie: '-',
    yiMu: '-',
    examples: '垂、東、帶、單、旦、刀、登、氐、帝、中、舟、主、專',
    paleographyNote: '見端・知或章・昌・禪即判屬 *T- 系；結合出土文字可考定「戴」為上古 *t- 系。',
  },
  {
    series: '*L- 系（邊音與邊音複輔音）',
    ipa: '*l, *l̥ (及複輔音)',
    shared: '透・定・徹・澄（共有）',
    duanZhi: '-',
    zhangChangChan: '-',
    shuChuan: '+',
    xinXie: '+',
    yiMu: '+',
    examples: '兌、由、余、易、甬、攸、予、俞（清邊音 *l̥- 兼涉曉母）',
    paleographyNote: '見書・船・心・邪・以即判屬 *L- 系；結合出土簡帛與諧聲分布可考定「禿」為 *l̥- 系。',
  },
];

export interface OcFrontierCard {
  id: string;
  title: string;
  formula: string;
  evolution: string;
  examples: string;
  note: string;
}

export const OC_FRONTIER_CARDS: OcFrontierCard[] = [
  {
    id: 'ab-vowels',
    title: '六元音系統與 A/B 類音節（無 *-j- 介音）',
    formula: '*a, *e, *i, *o, *u, *ə × 9 韻尾 → 132 嚴格韻母',
    evolution: 'A 類（一二四等：*tˤa / 長元音 aa）vs. B 類（三等：*ta / 短元音 a）',
    examples: '都 *tˤa :: 諸 *ta ｜ 梵 ka/kha/ga → 迦佉伽 ｜ 藏 drug/dgu/phur → 六九飛',
    note: '三等字佔《切韻》52%，且漢代梵漢對音與藏漢同源詞均無 -j-，證三等介音為漢末至六朝後起。',
  },
  {
    id: 'uvulars',
    title: '小舌塞音（喉牙交諧之鑰）',
    formula: '*q / *qʰ / *ɢ（對立於真喉塞 *ʔ 與舌根 *k/*kʰ/*ɡ）',
    evolution: '*q- → 影 ｜ *qʰ- → 曉 ｜ *ɢ- → 匣・云・以',
    examples: '阿/可、影/京、翁/公、畏/鬼、呼/乎、王 *ɢwaŋ、營 *ɢweŋ',
    note: '上古影母一分為二（真喉塞 vs. 小舌 *q-），自然解釋為何大批喉音字與見系牙音密切諧聲。',
  },
  {
    id: 'gl-chain',
    title: '小舌流介音 *ɢl- 演變鏈',
    formula: '*ɢl- → ɦl- → l- / d-',
    evolution: '三等演變為以母 / 邪母；一二等塞化為定母',
    examples: '浴 *ɢlok（谷）、容 *ɢloŋ（公）、邪 *ɢla（牙）、談 *ɢlaam（炎）、唐 *ɢlaaŋ（庚）',
    note: '一條統一音變鏈即貫通中古以母、邪母、定母與見系／云母諧聲偏旁的深層聯繫。',
  },
  {
    id: 'rl-medials',
    title: '流介音 *-r- 與早期消失的 *-l-',
    formula: '*-r-（存續至中古分化）｜ *-l-（先秦兩漢早期脫落）',
    evolution: '*-r- → 二等韻、重紐 B 類、知莊組；*-l- 留痕於簡帛異文與諧聲',
    examples: '各/洛、監/藍；清華簡「誦 *loŋs」通「訟 *ɢloŋs」；上博簡「夜」讀為「捨」',
    note: '將合口 -w-（限牙喉）與 -r- 歸入聲母系統後，上古韻母結構大幅簡化並高度對應漢藏比較材料。',
  },
  {
    id: 's-preinitial',
    title: '七類 s- 冠音複聲母',
    formula: '*sp-, *sm-, *st-, *sn-, *sk-, *sŋ-, *sq-',
    evolution: '依後接輔音部位演變為心・生・精清・邪母等',
    examples: '蘇 *sŋaa（魚）、色 *sŋrək（疑）、千 *sn̥iin（人）、旬 *sɢwin（勻）、喪 *smaŋ（亡）',
    note: 's- 前冠音多具使動／派生構詞功能，與古典藏語及西夏語 *s- 前綴形成跨語族平行對應。',
  },
  {
    id: 'nasal-stop-preinitial',
    title: '鼻冠音（m-/N-）與塞冠音（p-/t-/k-）',
    formula: '*m-C / *N-C（次濁・清濁交替）｜ *p-C / *t-C / *k-C（次音節前冠）',
    evolution: '帶央元音前冠脫落或融合，形成跨部位諧聲與簡帛通假',
    examples: '貉 *mɡraak（各）；烹 *p-qhraaŋ（亨）、針 *t-kəm（咸）、車 *t-kha、川 *t-khon（坤）、赤 *t-qhak（郝）、祇 *k-de（氏）',
    note: '次音節塞冠音完美解釋「針從咸」「赤郝互諧」「川坤帛書通假」等傳統單聲母難以解釋的跨部位諧聲。',
  },
];
