/**
 * Phase 4 Complete Content for Sanskrit Core Units U06–U16:
 * - Consonant (Hal) Sandhi Lab rules
 * - Full Clickable Paradigm Tables (Imperfect/Optative/Imperative, Ātmanepada, Pronouns,
 *   -i/-u/-ṛ stems, Consonant stems rājan/manas, Athematic √as/√kṛ, Perfect reduplication)
 * - Complete 6-Tab Lesson Data (Grammar, AVG Prakriyā Flows, Leipzig Gloss Readings,
 *   Auto-Graded Drills, and Speijer Syntax Deep-Dives) for U06 through U16.
 */

import type {
  ParadigmTableData,
  RichUnitContent,
  SandhiRuleItem,
  YouTubeRecitationItem,
} from './sanskrit_lessons_content';

export const SANDHI_LAB_RULES_ADVANCED: SandhiRuleItem[] = [
  {
    id: 's-hal1',
    unitId: 'sa-u08',
    category: 'consonant',
    formula: '詞尾清塞音（-k/-ṭ/-t/-p）+ 濁音 → 對應濁塞音（-g/-ḍ/-d/-b）',
    titleZh: '詞尾清塞音遇濁音（含元音）濁化（Jaśtva）',
    leftDev: 'तत्',
    rightDev: 'अस्ति',
    resultDev: 'तदस्ति',
    leftIast: 'tat',
    rightIast: 'asti',
    resultIast: 'tad asti',
    noteZh: '詞尾只允許出現 k/ṭ/t/p 四個塞音；遇任何元音或濁輔音時皆濁化為 g/ḍ/d/b（如 vāk + atra → vāg atra）。',
    sourceRef: '葉少勇 p.2 · Columbia L13',
  },
  {
    id: 's-hal2',
    unitId: 'sa-u08',
    category: 'consonant',
    formula: '-t + c/ch → -cc/-cch；-t + j/jh → -jj；-t + l → -ll',
    titleZh: '詞尾齒音 -t 遇硬腭音、捲舌音與邊音 l 完全同化',
    leftDev: 'तत्',
    rightDev: 'च',
    resultDev: 'तच्च',
    leftIast: 'tat',
    rightIast: 'ca',
    resultIast: 'tac ca',
    noteZh: '詞尾 -t 極具同化性：tat + jīvanam → taj jīvanam；tat + lokaḥ → tal lokaḥ；tat + śrutvā → tac chrutvā（-t + ś- → -cch- 必背！）。',
    sourceRef: '葉少勇 p.2 · Goldman L3',
  },
  {
    id: 's-hal3',
    unitId: 'sa-u08',
    category: 'consonant',
    formula: '-k/-ṭ/-t/-p + 鼻音（n/m）→ 對應鼻音（-ṅ/-ṇ/-n/-m）',
    titleZh: '詞尾塞音遇鼻音轉為同部位鼻音（Anunāsika）',
    leftDev: 'वाक्',
    rightDev: 'मयम्',
    resultDev: 'वाङ्मयम्',
    leftIast: 'vāk',
    rightIast: 'mayam',
    resultIast: 'vāṅmayam',
    noteZh: '如 tat + na → tan na，jagat + nāthaḥ → jagannāthaḥ（世主），ṣaṭ + māsāḥ → ṣaṇmāsāḥ（六個月）。',
    sourceRef: '葉少勇 p.2 · Columbia L13',
  },
  {
    id: 's-hal4',
    unitId: 'sa-u08',
    category: 'consonant',
    formula: '-m + 任何輔音 → -ṃ（隨韻）；-m + 元音 → -m 不變',
    titleZh: '詞尾 -m 遇輔音轉為隨韻 Anusvāra',
    leftDev: 'धर्मम्',
    rightDev: 'चरति',
    resultDev: 'धर्मं चरति',
    leftIast: 'dharmam',
    rightIast: 'carati',
    resultIast: 'dharmaṃ carati',
    noteZh: '句子末尾或後接元音時保持 -m（如 dharmam ācarati），後接輔音一律轉寫為 -ṃ。',
    sourceRef: '葉少勇 p.2 · Maurer L1',
  },
  {
    id: 's-hal5',
    unitId: 'sa-u08',
    category: 'consonant',
    formula: '短元音 + -n + 元音 → -nn + 元音',
    titleZh: '短元音後詞尾 -n 遇元音雙寫（Doubling）',
    leftDev: 'तस्मिन्',
    rightDev: 'अरण्ये',
    resultDev: 'तस्मिन्नरण्ये',
    leftIast: 'tasmin',
    rightIast: 'araṇye',
    resultIast: 'tasminn araṇye',
    noteZh: 'Arṇanidhi p.7 重點規則：短元音後的詞尾 -n（與 -ṅ）在任何元音前須雙寫（如 rājan + atra → rājann atra）。',
    sourceRef: 'Arṇanidhi p.7 · 葉少勇 p.2',
  },
  {
    id: 's-hal6',
    unitId: 'sa-u08',
    category: 'consonant',
    formula: '-t + h- → -ddh-（前濁化、後變對應濁送氣）',
    titleZh: '詞尾塞音遇 h- 雙向同化（如 ud + hṛ → uddhṛ）',
    leftDev: 'तत्',
    rightDev: 'हि',
    resultDev: 'तद्धि',
    leftIast: 'tat',
    rightIast: 'hi',
    resultIast: 'tad dhi',
    noteZh: '極高頻經典組合：tad + hi → tad dhi，vāk + hi → vāg ghi，ud + hāra → uddhāra（拔濟／救度）。',
    sourceRef: '葉少勇 p.2 · Columbia L13',
  },
];

export const PARADIGM_TABLES_ADVANCED: ParadigmTableData[] = [
  {
    id: 'p-bhu-impf-opt-impv',
    unitId: 'sa-u06',
    titleZh: '有主題主動（Parasmaipada）：未完成過去式（laṅ）／祈使式（loṭ）／願望式（liṅ）',
    titleEn: 'Thematic Active Present System: Imperfect, Imperative & Optative (√bhū)',
    sourceRef: 'Columbia L6 · SKT_GRAMMAR_COMPLETE · 葉少勇 p.10',
    columns: ['未完成過去式 Imperfect', '祈使式 Imperative', '願望式 Optative'],
    rows: [
      {
        labelZh: '3SG 第三單',
        labelEn: 'Prathama Sg.',
        cells: [
          { dev: 'अभवत्', iast: 'abhavat', stem: 'a-bhava-', ending: 't' },
          { dev: 'भवतु', iast: 'bhavatu', stem: 'bhava-', ending: 'tu' },
          { dev: 'भवेत्', iast: 'bhavet', stem: 'bhave-', ending: 't' },
        ],
      },
      {
        labelZh: '3DU 第三雙',
        labelEn: 'Prathama Du.',
        cells: [
          { dev: 'अभवताम्', iast: 'abhavatām', stem: 'a-bhava-', ending: 'tām' },
          { dev: 'भवताम्', iast: 'bhavatām', stem: 'bhava-', ending: 'tām' },
          { dev: 'भवेताम्', iast: 'bhavetām', stem: 'bhave-', ending: 'tām' },
        ],
      },
      {
        labelZh: '3PL 第三複',
        labelEn: 'Prathama Pl.',
        cells: [
          { dev: 'अभवन्', iast: 'abhavan', stem: 'a-bhava-', ending: 'n' },
          { dev: 'भवन्तु', iast: 'bhavantu', stem: 'bhava-', ending: 'ntu' },
          { dev: 'भवेयुः', iast: 'bhaveyuḥ', stem: 'bhave-', ending: 'yuḥ' },
        ],
      },
      {
        labelZh: '2SG 第二單',
        labelEn: 'Madhyama Sg.',
        cells: [
          { dev: 'अभवः', iast: 'abhavaḥ', stem: 'a-bhava-', ending: 'ḥ' },
          { dev: 'भव', iast: 'bhava', stem: 'bhava', ending: '∅' },
          { dev: 'भवेः', iast: 'bhaveḥ', stem: 'bhave-', ending: 'ḥ' },
        ],
      },
      {
        labelZh: '1SG 第一單',
        labelEn: 'Uttama Sg.',
        cells: [
          { dev: 'अभवम्', iast: 'abhavam', stem: 'a-bhava-', ending: 'm' },
          { dev: 'भवानि', iast: 'bhavāni', stem: 'bhavā-', ending: 'ni' },
          { dev: 'भवेयम्', iast: 'bhaveyam', stem: 'bhave-', ending: 'yam' },
        ],
      },
      {
        labelZh: '1PL 第一複',
        labelEn: 'Uttama Pl.',
        cells: [
          { dev: 'अभवाम', iast: 'abhavāma', stem: 'a-bhavā-', ending: 'ma' },
          { dev: 'भवाम', iast: 'bhavāma', stem: 'bhavā-', ending: 'ma' },
          { dev: 'भवेम', iast: 'bhavema', stem: 'bhave-', ending: 'ma' },
        ],
      },
    ],
  },
  {
    id: 'p-atmanepada-labh',
    unitId: 'sa-u07',
    titleZh: '為自言（Ātmanepada）現在式與未完成過去式：√लभ् labh「獲得」',
    titleEn: 'Thematic Ātmanepada Present & Imperfect (√labh / 02.zip Conjugation 2)',
    sourceRef: '02.zip Conjugation 2 · Columbia L10–11 · 葉少勇 p.10',
    columns: ['現在式 單/雙/複', '未完成過去式 單/雙/複'],
    rows: [
      {
        labelZh: '3rd 第三人稱',
        labelEn: 'Sg / Du / Pl',
        cells: [
          { dev: 'लभते / लभेते / लभन्ते', iast: 'labhate / labhete / labhante', stem: 'labh-', ending: 'ate / ete / ante' },
          { dev: 'अलभत / अलभेताम् / अलभन्त', iast: 'alabhata / alabhetām / alabhanta', stem: 'a-labh-', ending: 'ata / etām / anta' },
        ],
      },
      {
        labelZh: '2nd 第二人稱',
        labelEn: 'Sg / Du / Pl',
        cells: [
          { dev: 'लभसे / लभेथे / लभध्वे', iast: 'labhase / labhethe / labhadhve', stem: 'labh-', ending: 'ase / ethe / adhve' },
          { dev: 'अलभथाः / अलभेथाम् / अलभध्वम्', iast: 'alabhathāḥ / alabhethām / alabhadhvam', stem: 'a-labh-', ending: 'athāḥ / ethām / adhvam' },
        ],
      },
      {
        labelZh: '1st 第一人稱',
        labelEn: 'Sg / Du / Pl',
        cells: [
          { dev: 'लभे / लभावहे / लभामहे', iast: 'labhe / labhāvahe / labhāmahe', stem: 'labh-', ending: 'e / āvahe / āmahe' },
          { dev: 'अलभे / अलभावहि / अलभामहि', iast: 'alabhe / alabhāvahi / alabhāmahi', stem: 'a-labh-', ending: 'e / āvahi / āmahi' },
        ],
      },
    ],
  },
  {
    id: 'p-pronouns-core',
    unitId: 'sa-u07',
    titleZh: '核心人稱代詞（अहम् / त्वम्）與指示代詞（तद् 陽性）單數格位總覽',
    titleEn: 'Core Pronouns: 1st (aham), 2nd (tvam) & 3rd Masc. (tad) Singular + Enclitics',
    sourceRef: 'SKT_GRAMMAR_COMPLETE · 葉少勇 p.8 · UBC L4–5',
    columns: ['第一人稱 (我)', '第二人稱 (你)', '第三人稱陽性 (彼)'],
    rows: [
      { labelZh: '1. 主格 Nom.', labelEn: 'Prathamā', cells: [{ dev: 'अहम्', iast: 'aham' }, { dev: 'त्वम्', iast: 'tvam' }, { dev: 'सः (स)', iast: 'saḥ (sa)' }] },
      { labelZh: '2. 賓格 Acc.', labelEn: 'Dvitīyā', cells: [{ dev: 'माम् (मा)', iast: 'mām (mā)' }, { dev: 'त्वाम् (त्वा)', iast: 'tvām (tvā)' }, { dev: 'तम्', iast: 'tam' }] },
      { labelZh: '3. 具格 Ins.', labelEn: 'Tṛtīyā', cells: [{ dev: 'मया', iast: 'mayā' }, { dev: 'त्वया', iast: 'tvayā' }, { dev: 'तेन', iast: 'tena' }] },
      { labelZh: '4. 與格 Dat.', labelEn: 'Caturthī', cells: [{ dev: 'मह्यम् (मे)', iast: 'mahyam (me)' }, { dev: 'तुभ्यम् (ते)', iast: 'tubhyam (te)' }, { dev: 'तस्मै', iast: 'tasmai' }] },
      { labelZh: '5. 從格 Abl.', labelEn: 'Pañcamī', cells: [{ dev: 'मत्', iast: 'mat' }, { dev: 'त्वत्', iast: 'tvat' }, { dev: 'तस्मात्', iast: 'tasmāt' }] },
      { labelZh: '6. 屬格 Gen.', labelEn: 'Ṣaṣṭhī', cells: [{ dev: 'मम (मे)', iast: 'mama (me)' }, { dev: 'तव (ते)', iast: 'tava (te)' }, { dev: 'तस्य', iast: 'tasya' }] },
      { labelZh: '7. 位格 Loc.', labelEn: 'Saptamī', cells: [{ dev: 'मयि', iast: 'mayi' }, { dev: 'त्वयि', iast: 'tvayi' }, { dev: 'तस्मिन्', iast: 'tasmin' }] },
    ],
  },
  {
    id: 'p-i-u-r-stems',
    unitId: 'sa-u08',
    titleZh: '元音詞幹單數對照：मुनि muni (-i 陽) · गुरु guru (-u 陽) · पितृ pitṛ (-ṛ 親屬陽)',
    titleEn: 'Vowel Stems Singular Comparison (-i, -u, -ṛ Masculine)',
    sourceRef: 'Little Red Book #4, #7, #10 · 葉少勇 p.4–5',
    columns: ['मुनि muni (-i)', 'गुरु guru (-u)', 'पितृ pitṛ (-ṛ)'],
    rows: [
      { labelZh: '1. 主格 Nom.', labelEn: 'Sg.', cells: [{ dev: 'मुनिः', iast: 'muniḥ', stem: 'mun', ending: 'iḥ' }, { dev: 'गुरुः', iast: 'guruḥ', stem: 'gur', ending: 'uḥ' }, { dev: 'पिता', iast: 'pitā', stem: 'pit', ending: 'ā' }] },
      { labelZh: '2. 賓格 Acc.', labelEn: 'Sg.', cells: [{ dev: 'मुनिम्', iast: 'munim', stem: 'mun', ending: 'im' }, { dev: 'गुरुम्', iast: 'gurum', stem: 'gur', ending: 'um' }, { dev: 'पितरम्', iast: 'pitaram', stem: 'pit', ending: 'aram' }] },
      { labelZh: '3. 具格 Ins.', labelEn: 'Sg.', cells: [{ dev: 'मुनिना', iast: 'muninā', stem: 'mun', ending: 'inā' }, { dev: 'गुरुणा', iast: 'guruṇā', stem: 'gur', ending: 'uṇā' }, { dev: 'पित्रा', iast: 'pitrā', stem: 'pit', ending: 'rā' }] },
      { labelZh: '4. 與格 Dat.', labelEn: 'Sg.', cells: [{ dev: 'मुनये', iast: 'munaye', stem: 'mun', ending: 'aye' }, { dev: 'गुरवे', iast: 'gurave', stem: 'gur', ending: 'ave' }, { dev: 'पित्रे', iast: 'pitre', stem: 'pit', ending: 're' }] },
      { labelZh: '5/6. 從／屬格', labelEn: 'Abl./Gen. Sg.', cells: [{ dev: 'मुनेः', iast: 'muneḥ', stem: 'mun', ending: 'eḥ' }, { dev: 'गुरोः', iast: 'guroḥ', stem: 'gur', ending: 'oḥ' }, { dev: 'पितुः', iast: 'pituḥ', stem: 'pit', ending: 'uḥ' }] },
      { labelZh: '7. 位格 Loc.', labelEn: 'Sg.', cells: [{ dev: 'मुनौ', iast: 'munau', stem: 'mun', ending: 'au' }, { dev: 'गुरौ', iast: 'gurau', stem: 'gur', ending: 'au' }, { dev: 'पितरि', iast: 'pitari', stem: 'pit', ending: 'ari' }] },
      { labelZh: '複數主格', labelEn: 'Nom. Pl.', cells: [{ dev: 'मुनयः', iast: 'munayaḥ', stem: 'mun', ending: 'ayaḥ' }, { dev: 'गुरवः', iast: 'guravaḥ', stem: 'gur', ending: 'avaḥ' }, { dev: 'पितरः', iast: 'pitaraḥ', stem: 'pit', ending: 'araḥ' }] },
    ],
  },
  {
    id: 'p-consonant-stems',
    unitId: 'sa-u11',
    titleZh: '核心輔音尾變格對照：मनस् manas (-as 中) · राजन् rājan (-an 陽) · भगवत् bhagavat (-vat 陽)',
    titleEn: 'Consonant-Final Declensions: -as (Neuter), -an & -vat (Strong/Weak Stems)',
    sourceRef: 'Little Red Book #12–24 · 葉少勇 p.6–7 · Columbia L19, 24',
    columns: ['मनस् manas (心 n.)', 'राजन् rājan (王 m.)', 'भगवत् bhagavat (世尊 m.)'],
    rows: [
      { labelZh: '1. 主格單', labelEn: 'Nom. Sg.', cells: [{ dev: 'मनः', iast: 'manaḥ' }, { dev: 'राजा', iast: 'rājā' }, { dev: 'भगवान्', iast: 'bhagavān' }] },
      { labelZh: '2. 賓格單', labelEn: 'Acc. Sg.', cells: [{ dev: 'मनः', iast: 'manaḥ' }, { dev: 'राजानम्', iast: 'rājānam' }, { dev: 'भगवन्तम्', iast: 'bhagavantam' }] },
      { labelZh: '3. 具格單', labelEn: 'Ins. Sg.', cells: [{ dev: 'मनसा', iast: 'manasā' }, { dev: 'राज्ञा', iast: 'rājñā' }, { dev: 'भगवता', iast: 'bhagavatā' }] },
      { labelZh: '6. 屬格單', labelEn: 'Gen. Sg.', cells: [{ dev: 'मनसः', iast: 'manasaḥ' }, { dev: 'राज्ञः', iast: 'rājñaḥ' }, { dev: 'भगवतः', iast: 'bhagavataḥ' }] },
      { labelZh: '7. 位格單', labelEn: 'Loc. Sg.', cells: [{ dev: 'मनसि', iast: 'manasi' }, { dev: 'राज्ञि / राजनि', iast: 'rājñi / rājani' }, { dev: 'भगवति', iast: 'bhagavati' }] },
      { labelZh: '1. 主格複', labelEn: 'Nom. Pl.', cells: [{ dev: 'मनांसि', iast: 'manāṃsi' }, { dev: 'राजानः', iast: 'rājānaḥ' }, { dev: 'भगवन्तः', iast: 'bhagavantaḥ' }] },
    ],
  },
  {
    id: 'p-athematic-as-kr',
    unitId: 'sa-u13',
    titleZh: '超高頻無主題動詞現在式：√अस् as (Cl.2「是」) · √कृ kṛ (Cl.8「作」) · √ज्ञा jñā (Cl.9「知」)',
    titleEn: 'High-Frequency Athematic Verbs: √as (II), √kṛ (VIII), √jñā (IX)',
    sourceRef: 'Columbia L25–31 · UBC L7 · 葉少勇 p.11',
    columns: ['√अस् as (Cl.2)', '√कृ kṛ (Cl.8)', '√ज्ञा jñā (Cl.9)'],
    rows: [
      { labelZh: '3SG 強詞幹', labelEn: 'Strong', cells: [{ dev: 'अस्ति', iast: 'asti', stem: 'as-', ending: 'ti' }, { dev: 'करोति', iast: 'karoti', stem: 'karo-', ending: 'ti' }, { dev: 'जानाति', iast: 'jānāti', stem: 'jānā-', ending: 'ti' }] },
      { labelZh: '3DU 弱詞幹', labelEn: 'Weak', cells: [{ dev: 'स्तः', iast: 'staḥ', stem: 's-', ending: 'taḥ' }, { dev: 'कुरुतः', iast: 'kurutaḥ', stem: 'kuru-', ending: 'taḥ' }, { dev: 'जानीतः', iast: 'jānītaḥ', stem: 'jānī-', ending: 'taḥ' }] },
      { labelZh: '3PL 弱詞幹', labelEn: 'Weak', cells: [{ dev: 'सन्ति', iast: 'santi', stem: 's-', ending: 'anti' }, { dev: 'कुर्वन्ति', iast: 'kurvanti', stem: 'kurv-', ending: 'anti' }, { dev: 'जानन्ति', iast: 'jānanti', stem: 'jān-', ending: 'anti' }] },
      { labelZh: '2SG 強詞幹', labelEn: 'Strong', cells: [{ dev: 'असि', iast: 'asi', stem: 'a-', ending: 'si' }, { dev: 'करोषि', iast: 'karoṣi', stem: 'karo-', ending: 'ṣi' }, { dev: 'जानासि', iast: 'jānāsi', stem: 'jānā-', ending: 'si' }] },
      { labelZh: '1SG 強詞幹', labelEn: 'Strong', cells: [{ dev: 'अस्मि', iast: 'asmi', stem: 'as-', ending: 'mi' }, { dev: 'करोमि', iast: 'karomi', stem: 'karo-', ending: 'mi' }, { dev: 'जानामि', iast: 'jānāmi', stem: 'jānā-', ending: 'mi' }] },
      { labelZh: '1PL 弱詞幹', labelEn: 'Weak', cells: [{ dev: 'स्मः', iast: 'smaḥ', stem: 's-', ending: 'maḥ' }, { dev: 'कुर्मः', iast: 'kurmaḥ', stem: 'kur-', ending: 'maḥ' }, { dev: 'जानीमः', iast: 'jānīmaḥ', stem: 'jānī-', ending: 'maḥ' }] },
    ],
  },
];

export const RICH_SANSKRIT_UNITS_ADVANCED: Record<string, RichUnitContent> = {
  'sa-u06': {
    unitId: 'sa-u06',
    grammarBlocks: [
      {
        titleZh: '現在時系統四時態／語氣總整理（Present System）',
        badge: 'Columbia L6 · UBC L8,11,14 · 葉少勇 p.10',
        bodyZh:
          '梵語所謂「現在時系統」包含四種同用現在詞幹（如 bhava-）的形式：① 陳述現在式（laṭ: bhavati）；② 未完成過去式（laṅ: 前加音節 augment a- + 次級詞尾 → abhavat）；③ 祈使式（loṭ: 表命令／祝願 → bhavatu, 2SG 無詞尾 bhava）；④ 願望式（vidhi liṅ: 詞幹 a→e + 次級詞尾 → bhavet「應當／若…則…」）。',
        formula: ['laṅ: a- + Stem + -t/-tām/-n', 'loṭ: Stem + -tu/-tām/-ntu (2SG: ∅)', 'liṅ: Stem(a→e) + -t/-tām/-yuḥ'],
      },
      {
        titleZh: '動詞前綴（Upasarga）與未完成過去式 Augment a- 的結合順序',
        badge: 'Columbia L15 · SKT_GRAMMAR_COMPLETE',
        bodyZh:
          '極重要考點：未完成過去式的前加音節 a- 永遠插在「前綴與詞根之間」，絕不放在前綴前面！且前綴尾元音須與 a- 發生元音連音：例如 prati + a + vadat → pratyavadat（回答）、pari + a + bhramat → paryabhramat、ava + a + gacchat → avāgacchat（理解）。',
        formula: ['Upasarga + a- (augment) + Verb Stem + Ending', 'prati + a + vadat → pratyavadat'],
      },
    ],
    paninianFlows: [
      {
        titleZh: '帶前綴未完成過去式推導：प्रति-√वद् (prati-vad「回答」) 3SG Imperfect',
        steps: [
          { label: 'प्रति prati-', sub: '動詞前綴 Upasarga' },
          { label: '+ अ- (a-)', sub: '過去時前加音節 Augment', accent: true },
          { label: '+ वद (vada)', sub: '第 1 類現在詞幹' },
          { label: '+ त् (-t)', sub: '3SG 次級主動詞尾' },
        ],
        result: 'प्रत्यवदत् pratyavadat（他回答了）— i + a → ya！',
        captionZh: '閱讀史詩與敘事散文時，看到 praty-, abhy-, vy-, anv-, upā- 開頭的過去式，立刻拆出前綴＋a-！',
      },
    ],
    readings: [
      {
        id: 'u06-r1',
        title: '古典敘事與願望式格言：智者應行正法',
        rawGloss: `\\num (6.1)
\\ex 願望式（Optative）表應然與勸誡
\\gla प्राज्ञः सदा धर्मम् आचरेत् ।
\\glb prājñaḥ sadā dharmam ācaret |
\\glc 智者.NOM.SG 恆常.ADV 正法.ACC.SG 實踐.OPT.ACT.3SG |
\\ft 智者應當恆常奉行正法。`,
        sandhiNoteZh: 'ā-√car (I) 願望式 3SG：ā + cara → ācare + t = ācaret。',
        tibetanParallel: { tibetan: 'མཁས་པས་རྟག་ཏུ་ཆོས་ལ་སྤྱད་པར་བྱའོ། །', wylie: 'mkhas pas rtag tu chos la spyad par byaʼo /' },
      },
    ],
    drills: [
      {
        id: 'u06-d1',
        promptZh: '將 उप-√विश् (upa-viś, VI「坐下」) 構成第三人稱單數未完成過去式（Imperfect 3SG）為？',
        options: ['औपविशत् aupaviśat', 'उपाविशत् upāviśat', 'उपविशत् upaviśat', 'अपविशत् apaviśat'],
        answer: 'उपाविशत् upāviśat',
        explanationZh: 'augment a- 插在 upa 與 viś 之間：upa + a + viśat → a + a 合併為 ā → upāviśat！',
      },
      {
        id: 'u06-d2',
        promptZh: '祈使式第二人稱單數主動（2SG Imperative：「你去吧！」√gam）正確寫法是？',
        options: ['गच्छतु gacchatu', 'गच्छ gaccha', 'गच्छसि gacchasi', 'गच्छेः gaccheḥ'],
        answer: 'गच्छ gaccha',
        explanationZh: '有主題動詞主動祈使式 2SG 為「零詞尾」，直接用現在詞幹 gaccha！',
      },
      {
        id: 'u06-d3',
        promptZh: '願望式（Optative）第三人稱複數主動詞尾（如 √bhū「願他們成為」）是？',
        options: ['भवेन्ति bhaventi', 'भवेयुः bhaveyuḥ', 'भवन्तु bhavantu', 'अभवन् abhavan'],
        answer: 'भवेयुः bhaveyuḥ',
        explanationZh: '願望式 3PL 主動詞尾為 -yuḥ（bhave + yuḥ → bhaveyuḥ）。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §328, §343–§355 (Imperfect, Imperative & Optative)',
        titleZh: '願望式（Vidhi Liṅ）在條件句與律典規範中的核心作用',
        summaryZh:
          'Speijer 指出，願望式不僅表「希望／請求」，更是古典梵語表達「道德義務（應當）」與「假設條件（yadi ... bhavet 倘若…則…）」的首選語氣；此外，配合禁止小詞 mā（मा）時，古典梵語傳統上用「不帶 augment 的不定過去式」（如 mā bhūt「切莫發生」），而非祈使式。',
        examples: [
          {
            dev: 'यदि धर्मं रक्षेत् तदा सुखं भवेत् ।',
            iast: 'yadi dharmaṃ rakṣet, tadā sukhaṃ bhavet |',
            source: 'Speijer §345 模式例句',
            zh: '「倘若護持正法，則將獲得安樂。」（前後子句雙用願望式 rakṣet / bhavet）',
          },
        ],
      },
    ],
  },
  'sa-u07': {
    unitId: 'sa-u07',
    grammarBlocks: [
      {
        titleZh: '為他言（Parasmaipada）vs. 為自言（Ātmanepada）之語義與形態',
        badge: '02.zip Conjugation 2 · Columbia L10–11',
        bodyZh:
          '「ātmane-pada」字面義為「為自己之詞」（ātman 之與格單數）。歷史上表動作結果歸於主語自身（如 √yaj 主動 yajati「（祭司）為他人主祭」vs. 為自言 yajate「為自己設祭」）。許多高頻動詞在古典梵語中固定只用為自言（如 √labh→labhate 獲得、√bhāṣ→bhāṣate 說、√jan→jāyate 誕生、√vṛt→vartate 運轉／存在、√sev→sevate 侍奉）。',
        formula: ['現在式為自言標誌：-e / -se / -te / -nte（全面以 -e 結尾！）'],
      },
      {
        titleZh: 'K-Y-T 關聯從句系統（Interrogative – Relative – Correlative）',
        badge: 'UBC L6 · Columbia L8',
        bodyZh:
          '梵語不像英語把關係從句塞在名詞後面，而是用成對的「關係詞（y- 開頭）……指示詞（t- 開頭）」構成平衡複句：yaḥ... saḥ...（誰…彼即…）、yatra... tatra...（何處…彼處…）、yadā... tadā...（何時…彼時…）、yathā... tathā...（如何…如是…）。疑問詞則一律以 k- 開頭（kaḥ, kutra, kadā, katham）。',
        formula: ['疑問 k- (kaḥ/kutra/kadā)', '關係 y- (yaḥ/yatra/yadā)', '指示 t- (saḥ/tatra/tadā)'],
      },
      {
        titleZh: '長元音陰性詞幹 -ī（नदी nadī 河／देवी devī 女神）與 -ū（वधू vadhū 新娘）',
        badge: 'UBC L7 · Little Red Book #6 · 葉少勇 p.5',
        bodyZh:
          '多音節陰性 -ī 詞幹（如 nadī, devī, pṛthivī）主格單數「不加止聲 ḥ」（直接作 nadī），賓格單數 nadīm，具格 nadyā，與格 nadyai，從／屬格 nadyāḥ，位格 nadyām，複數主／賓格 nadyaḥ / nadīḥ。',
      },
    ],
    readings: [
      {
        id: 'u07-r1',
        title: '經典 Y-T 關聯從句與為自言動詞',
        rawGloss: `\\num (7.1)
\\ex 關係—指示對稱句型（yad... tad...）
\\gla यो धर्मं सेवते स सुखं लभते ।
\\glb yo dharmaṃ sevate sa sukhaṃ labhate |
\\glc 凡.REL.NOM.SG 正法.ACC.SG 奉行.PRS.MID.3SG 彼.DEM.NOM.SG 安樂.ACC.SG 獲得.PRS.MID.3SG |
\\ft 凡奉行正法者，彼必獲得安樂。`,
        sandhiNoteZh: 'yaḥ + dh- → yo dh-；特別規則：指示代詞 saḥ 與 eṣaḥ 在「任何輔音前」一律脫落止聲變為 sa / eṣa（不變 so）！',
      },
    ],
    drills: [
      {
        id: 'u07-d1',
        promptZh: '指示代詞 सः (saḥ「彼」) 後接輔音開頭的詞 गच्छति (gacchati) 時，正確連音結果是？',
        options: ['सो गच्छति so gacchati', 'स गच्छति sa gacchati', 'सः गच्छति saḥ gacchati', 'सर्गच्छति sar gacchati'],
        answer: 'स गच्छति sa gacchati',
        explanationZh: '梵語必背特例：代詞 saḥ（彼）與 eṣaḥ（此）在所有輔音前止聲一律脫落作 sa / eṣa（唯有在短 a- 前作 so ’-）。',
      },
      {
        id: 'u07-d2',
        promptZh: '為自言動詞 √लभ् (labh, I「獲得」) 的現在式第三人稱複數（3PL）為？',
        options: ['लभन्ति labhanti', 'लभन्ते labhante', 'लभेते labhete', 'लभध्वे labhadhve'],
        answer: 'लभन्ते labhante',
        explanationZh: '為自言現在式複數第三人稱詞尾為 -nte（labhante）；-ete 為雙數第三人稱。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §262–§288, §451–§460 (Enclitic Pronouns & Correlatives)',
        titleZh: '附著短形代詞（me/te/naḥ/vaḥ）之「瓦克納格爾定律（Wackernagel）」位序限制',
        summaryZh:
          '人稱代詞短形（mā, me, nau, naḥ; tvā, te, vām, vaḥ）屬於無重音附著詞（enclitic），絕對不可置於句首或詩行首，亦不可緊接在連詞 ca/vā/eva 之前；通常緊跟在句子第一個重音詞之後（例如 namas te「頂禮於汝」，不可說 te namaḥ）。',
        examples: [
          {
            dev: 'यत्र धूमः तत्र वह्निः ।',
            iast: 'yatra dhūmaḥ, tatra vahniḥ |',
            source: '印度量論經典因明喻（Speijer §455）',
            zh: '「凡有煙處，必有火。」（標準 yatra... tatra... 普遍周遍關係句）',
          },
        ],
      },
    ],
  },
  'sa-u08': {
    unitId: 'sa-u08',
    grammarBlocks: [
      {
        titleZh: '短元音 -i / -u 與親屬／施事 -ṛ 詞幹的核心辨異',
        badge: 'Little Red Book #4–11 · 葉少勇 p.4–5',
        bodyZh:
          '① 陽性 -i/-u（muni「牟尼」, guru「師」）：從／屬格單數行 Guṇa（muneḥ, guroḥ），位格單數一律作 -au（munau, gurau），複數主格 munayaḥ / guravaḥ。\n② 中性 -i/-u（vāri「水」, madhu「蜜」）：具格單數起插入 -n-（vāriṇā, madhunā），複數主／賓格拉長元音加 -ni（vārīṇi, madhūni）。\n③ -ṛ 詞幹分兩類：親屬類（pitṛ 父、mātṛ 母）強格短 a（pitaram, pitaraḥ）；施事類（dātṛ 施者、kartṛ 作者）強格長 ā（dātāram, dātāraḥ）。',
      },
      {
        titleZh: '輔音外連音（Hal Sandhi）與詞界切分（Padaccheda）分析要點',
        badge: '葉少勇 p.2 · Arṇanidhi p.7 · Columbia L13',
        bodyZh:
          '閱讀連寫的天城體句子時，可由後往前辨識四項常見連音線索：① 出現雙寫硬腭音或邊音（-cc-、-jj-、-ll-）或 -cch-，多由詞尾 -t 同化而來（tat + ca → tac ca，tat + śrutvā → tac chrutvā）；② 詞尾濁塞音 -g、-d、-b 接元音時，須還原為清塞音 -k、-t、-p；③ 出現 -ddh- 時，常須拆回 -t + h-；④ 短元音後出現雙寫 -nn- 接元音，須還原為單個詞尾 -n（tasminn araṇye → tasmin araṇye）。',
      },
    ],
    readings: [
      {
        id: 'u08-r1',
        title: '輔音連音與詞界切分（Padaccheda）例句：父語其子',
        rawGloss: `\\num (8.1)
\\ex -ṛ 詞幹與多重輔音外連音例句
\\gla तस्मिन्नरण्ये पिता गुरवे तच्छ्रुत्वा धर्मम् अवदत् ।
\\glb tasminn araṇye pitā gurave tac chrutvā dharmam avadat |
\\glc 彼.LOC.SG 森林.LOC.SG 父.NOM.SG 師.DAT.SG 彼.ACC.SG 聽聞.CVB 正法.ACC.SG 說.IPFV.3SG |
\\ft 於彼林中，父親聞彼之後向師長宣說正法。`,
        sandhiNoteZh: '雙重切分：tasminn araṇye ← tasmin + araṇye（短元音後 -n 雙寫）；tac chrutvā ← tat + śrutvā（-t + ś- → -cch-）。',
      },
    ],
    drills: [
      {
        id: 'u08-d1',
        promptZh: '將 तत् (tat) + श्रुत्वा (śrutvā「聽聞之後」) 進行輔音連音後的標準寫法是？',
        options: ['तत्श्रुत्वा tatśrutvā', 'तच्छ्रुत्वा tac chrutvā', 'तद्श्रुत्वा tadśrutvā', 'तश्रुत्वा taśrutvā'],
        answer: 'तच्छ्रुत्वा tac chrutvā',
        explanationZh: '詞尾 -t 後接硬腭擦音 ś- 時，-t 腭化為 c，而 ś- 變為送氣 ch- → tac chrutvā！',
      },
      {
        id: 'u08-d2',
        promptZh: '名詞 गुरु (guru, m.「上師」) 的位格單數（LOC.SG）與與格單數（DAT.SG）分別為？',
        options: ['गुरौ gurau / गुरवे gurave', 'गुरोः guroḥ / गुरुणा guruṇā', 'गुरुम् gurum / गुरवः guravaḥ', 'गुरे gure / गुरुया guruyā'],
        answer: 'गुरौ gurau / गुरवे gurave',
        explanationZh: '陽性 -i/-u 詞幹位格單數皆為 -au（munau, gurau），與格單數為 Guṇa + -e（munaye, gurave）。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §151–§190 (Periphrastic Cases & Postpositions)',
        titleZh: '後置副詞支配格位（Upapada-vibhakti）速查',
        summaryZh:
          '梵語幾乎不用英語式前置介詞，而是用置於名詞「之後」的不變詞支配特定格位：vinā（無…）配賓／具／從格；saha / sārdham（與…同）配具格；prati（朝向／關於）配賓格；kṛte / arthe（為了…）配屬格；agre / samīpe / madhye（在…前／旁／中）配屬格。',
        examples: [
          {
            dev: 'ज्ञानाद् विना मुक्तिर् न भवति ।',
            iast: 'jñānād vinā muktir na bhavati |',
            source: '古典論典慣用語（Speijer §155）',
            zh: '「離於智慧則無解脫。」（vinā 支配從格 jñānāt，濁化為 jñānād）',
          },
        ],
      },
    ],
  },
  'sa-u09': {
    unitId: 'sa-u09',
    grammarBlocks: [
      {
        titleZh: '被動態（Karmaṇi Prayoga）：弱詞根 + -ya- + 為自言詞尾',
        badge: 'Columbia L16 · UBC L9 · 羅鴻 L10',
        bodyZh:
          '不論原動詞屬於十大類中哪一類、原本是主動還是為自言，構成被動態一律遵守同一套公式：① 詞根取弱形（如 √vac→uc, √yaj→ij, √grah→gṛh, √dā/√sthā→dī/sthī, √kṛ→kri）；② 加上被動標記 -ya-；③ 接上「為自言（Ātmanepada）」人稱詞尾（如 √gam→gamyate, √dṛś→dṛśyate, √śru→śrūyate, √kṛ→kriyate）。\n句法轉換：施事者退為「具格（Ins.）」，受事者升為「主格（Nom.）」並支配動詞單雙複數！',
        formula: ['弱詞根 + -ya- + 為自言詞尾（-te / -nte）', '主動：nṛpaḥ grāmaṃ gacchati ⇒ 被動：nṛpeṇa grāmo gamyate'],
      },
      {
        titleZh: '獨立式／絕對分詞（Gerund / Absolutive）：-tvā vs. -ya（lyap）',
        badge: 'Columbia L12 · UBC L11 · 羅鴻 L15',
        bodyZh:
          '梵語長句最常用的「動作串聯器」（相當於「做完 A 之後，再做 B」，主語通常與主句相同，且完全沒有格性數變化！）：① 無前綴單純詞根 → 弱詞根 + -tvā / -itvā（√gam→gatvā 去後，√kṛ→kṛtvā 作後，√dṛś→dṛṣṭvā 見後，√śru→śrutvā 聞後）；② 凡帶有動詞前綴（Upasarga）→ 一律改用 -ya（短元音尾詞根加 -tya，如 ā-√gam→āgamya / āgatya 來後，pra-√viś→praviśya 進入後，upa-√kṛ→upakṛtya 助益後）。',
      },
      {
        titleZh: '不定式（Infinitive）：Guṇa 詞根 + -tum / -itum',
        badge: 'UBC L13 · 葉少勇 p.16',
        bodyZh:
          '不定式亦為不變詞，詞根行 Guṇa 加 -tum / -itum（√gam→gantum, √kṛ→kartum, √dṛś→draṣṭum, √śru→śrotum, √bhū→bhavitum）。常表目的（「為了…」）或搭配情態動詞 √śak（能）、√iṣ（欲）、√arh（應當）。',
      },
    ],
    paninianFlows: [
      {
        titleZh: '無前綴 vs. 帶前綴獨立式分流（Ktvā vs. Lyap）',
        steps: [
          { label: '√गम् gam（無前綴）', sub: '弱形 ga-' },
          { label: '+ त्वा (-tvā)', sub: 'Ktvā 詞綴', accent: true },
          { label: 'गत्वा gatvā', sub: '「去完之後」' },
          { label: 'आ-√गम्（有前綴）', sub: '必換 Lyap 詞綴', accent: true },
        ],
        result: 'आगम्य āgamya / आगत्य āgatya（「來到之後」— 絕不可說 āgatvā！）',
        captionZh: '一條波你尼鐵律（Pāṇini 7.1.37）：只要前面有 Upasarga，-tvā 必置換為 -ya / -tya！',
      },
    ],
    readings: [
      {
        id: 'u09-r1',
        title: '獨立式連鎖句與被動態例句（Hitopadeśa 風格）',
        rawGloss: `\\num (9.1)
\\ex 獨立式串聯＋被動態句法
\\gla वनं गत्वा फलं खादित्वा मुनिना शास्त्रं पठ्यते ।
\\glb vanaṃ gatvā phalaṃ khāditvā muninā śāstraṃ paṭhyate |
\\glc 森林.ACC.SG 去.CVB 果實.ACC.SG 食.CVB 牟尼.INS.SG 論典.NOM.SG 研讀.PASS.3SG |
\\ft 牟尼前往森林、食用果實之後，研讀論典（論典被牟尼研讀）。`,
        sandhiNoteZh: '請注意：即使主句採被動態（施事 muninā 為具格），前導獨立式 gatvā 與 khāditvā 的邏輯主語依然是施事者 muni！',
      },
    ],
    drills: [
      {
        id: 'u09-d1',
        promptZh: '帶前綴動詞 प्र-√विश् (pra-viś「進入」) 的獨立式（「進入之後」）正確形態為？',
        options: ['प्रविष्ट्वा praviṣṭvā', 'प्रविश्य praviśya', 'प्रवेष्टुम् praveṣṭum', 'प्रविशते praviśate'],
        answer: 'प्रविश्य praviśya',
        explanationZh: '帶有前綴 pra- 時，獨立式必用 -ya（lyap）→ praviśya；無前綴才用 -tvā。',
      },
      {
        id: 'u09-d2',
        promptZh: '將主動句「नरः फलं खादति」（人吃果實）轉為被動態，正確的是？',
        options: ['नरेण फलं खाद्यते', 'नरः फलेन खाद्यते', 'नरेण फलं खादति', 'नरस्य फलं खाद्यते'],
        answer: 'नरेण फलं खाद्यते',
        explanationZh: '施事 nara 改為具格 nareṇa（r 觸發頂化 n→ṇ），受事 phala 改為主格 phalam，動詞 √khād 加 -ya- + 為自言 -te → khādyate。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §319–§321 (Impersonal Passive / Bhāve Prayoga) & §379–§388',
        titleZh: '不及物動詞的「無人稱被動（Bhāve Prayoga）」與禮貌祈使',
        summaryZh:
          '古典梵語常把不及物動詞（如 √sthā 站、√gam 去、√svap 睡）也做成「第三人稱單數被動」（如 tena supyate「被他睡著＝他在睡」），用來客觀柔和地敘述狀態；若配祈使式（如 āsyatām「請坐」、śrūyatām「請聽」），更是極為典雅的敬語表達！',
        examples: [
          {
            dev: 'तत्र भवता स्थीयताम् ।',
            iast: 'tatra bhavatā sthīyatām |',
            source: '古典戲劇常見敬語（Speijer §321）',
            zh: '「請閣下留步於彼處。」（sthīyatām = √sthā 被動祈使 3SG）',
          },
        ],
      },
    ],
  },
  'sa-u10': {
    unitId: 'sa-u10',
    grammarBlocks: [
      {
        titleZh: '過去被動分詞（PPP: -ta / -na）與主動式（-tavat）',
        badge: 'UBC L10–11 · Columbia L22 · 葉少勇 p.16',
        bodyZh:
          '古典梵語敘事散文極少狂用複雜過去時變位，最愛用 **PPP（弱詞根 + -ta/-ita/-na）直接當過去式謂語**（隨名詞作 -a / -ā / -a 變格）：① 及物動詞 PPP 表被動（tena uktaḥ「被他說了」）；② 移動與不及物動詞 PPP 表主動完成（sa vanaṃ gataḥ「他去了森林」）。加上 -vat 即變為主動過去分詞（kṛtavat「做過的」、gatavat「去過的」）。\n高頻內部連音必背：√budh+ta→buddha（覺悟者）、√labh+ta→labdha、√dṛś+ta→dṛṣṭa、√viś+ta→praviṣṭa、√vac+ta→ukta、√kṛ+ta→kṛta。',
        formula: ['濁送氣 + t → 濁塞 + dh（budh+ta → buddha）', 'ś/ṣ + t → ṣṭ（dṛś+ta → dṛṣṭa）'],
      },
      {
        titleZh: '現在分詞（-ant / -māna）與必要分詞（Gerundive: -tavya / -anīya / -ya）',
        badge: 'Columbia L20–21, 35 · 葉少勇 p.15–16',
        bodyZh:
          '① 現在主動分詞：取現在式 3PL 去 -i（bhavanti → bhavant-「正在成為的」），陰性 bhavantī；現在為自言分詞加 -māna（labhamāna-），被動現在分詞加 -yamāna（kriyamāṇa-「正在被作的」）。\n② 必要分詞（Kṛtya，表「應當被…的」）：詞根加 -tavya（kartavya 應作）、-anīya（daraśanīya 值得看）、-ya（kārya 應行之事）。',
      },
      {
        titleZh: '獨立位格（Locative Absolute）與獨立屬格（Genitive Absolute）',
        badge: 'Columbia L33 · Speijer §365–370',
        bodyZh:
          '當從句與主句「主語不同」時，梵語把從句的主語和分詞一起放進 **位格（Locative）**，表達「當 X 正在／已經做 Y 之時」：例如 sūrye udite「太陽升起之時」、tasmin gate「當他離去之後」。若採 **屬格（Genitive Absolute）**，則常帶有「儘管…／就在…眼皮底下」的讓步語氣（如 paśyataḥ pituḥ「就在父親親眼看著的情況下」）。',
      },
    ],
    readings: [
      {
        id: 'u10-r1',
        title: '獨立位格＋過去分詞作謂語經典句',
        rawGloss: `\\num (10.1)
\\ex 獨立位格（Locative Absolute）＋PPP 敘事句
\\gla सूर्ये अस्तं गते सर्वे जनाः गृहं गताः ।
\\glb sūrye astaṃ gate sarve janāḥ gṛhaṃ gatāḥ |
\\glc 日.LOC.SG 沒處.ACC.SG 去.PPP.LOC.SG 一切.NOM.PL 人.NOM.PL 家.ACC.SG 去.PPP.NOM.PL |
\\ft 當太陽西沉之後，眾人皆返家了。`,
        sandhiNoteZh: '前半 sūrye astaṃ gate 為標準獨立位格（主語日與主句眾人不同）；後半 gatāḥ（移動動詞 PPP）直接作過去時主動謂語。',
      },
    ],
    drills: [
      {
        id: 'u10-d1',
        promptZh: '詞根 √बुध् (budh「覺悟」) 加上過去分詞詞綴 -ta 發生 Bartholomae 內部連音後的結果是？',
        options: ['बुध्त budhta', 'बुद्ध buddha', 'बुत्त butta', 'बोद्ध boddha'],
        answer: 'बुद्ध buddha',
        explanationZh: '濁送氣輔音（gh/dh/bh）後接清塞音 t/th 時，送氣後移並雙雙濁化（Bartholomae 定律）：budh + ta → bud-dha！',
      },
      {
        id: 'u10-d2',
        promptZh: '句中「रामे वनं गते (rāme vanaṃ gate)」這組位格結構在語法上稱為什麼？',
        options: ['獨立位格（Locative Absolute：「當羅摩去了森林之後」）', '直接賓語從句', '呼格敬稱', '依主釋複合詞'],
        answer: '獨立位格（Locative Absolute：「當羅摩去了森林之後」）',
        explanationZh: '名詞（rāme）與分詞（gate）同步置於位格，構成獨立時間／背景從句。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §365–§370 (Locative & Genitive Absolute)',
        titleZh: '獨立位格（Sati Saptamī）的因果與條件涵義',
        summaryZh:
          '印度傳統語法稱獨立位格為「sati saptamī」（以 √as 現在分詞位格 sati「在…存在的情況下」為名）。除了時間背景（「當…時」），哲學論典（如中觀、唯識、量論）極頻繁使用「asmin sati idaṃ bhavati（此有故彼有）」表達嚴格的邏輯條件與緣起關係！',
        examples: [
          {
            dev: 'अस्मिन् सति इदं भवति ।',
            iast: 'asmin sati idaṃ bhavati |',
            source: '佛典緣起律核心公式（Pratītyasamutpāda）',
            zh: '「此有故彼有。」（asmin 代詞位格 + sati √as 現在分詞位格）',
          },
        ],
      },
    ],
  },
  'sa-u11': {
    unitId: 'sa-u11',
    grammarBlocks: [
      {
        titleZh: '輔音尾名詞通用格詞尾與強／弱詞幹交替法則',
        badge: 'Columbia L19, 23–24 · Little Red Book #12–30 · 葉少勇 p.6–7',
        bodyZh:
          '所有輔音尾名詞（陽／陰性）皆共用一套極簡格尾：單數 ∅ / -am / -ā / -e / -aḥ / -aḥ / -i；複數 -aḥ / -aḥ / -bhiḥ / -bhyaḥ / -bhyaḥ / -ām / -su。\n記憶關鍵在於「強／弱詞幹分布」：① **強詞幹**只出現在陽陰性「主格全三數＋賓格單／雙數」（以及中性主／賓格複數）；② **中詞幹**出現在輔音開頭的格尾前（-bhyām, -bhiḥ, -bhyaḥ, -su）；③ **弱詞幹**出現在元音開頭的弱格前（如 rājan → 強 rājān- / 中 rāja- / 弱 rājñ-！）。',
        formula: ['單數主格詞尾最多保留 1 個合法輔音（bhagavant-s → bhagavān）', '強格：主(單雙複) + 賓(單雙)'],
      },
      {
        titleZh: '佛典與哲學最高頻四大輔音詞幹家族',
        badge: '葉少勇 p.6–7 · UBC L8–9, 11–12',
        bodyZh:
          '① **-as 中性**（manas 心、tapas 苦行、tejas 威光）：單數主賓 manaḥ、複數主賓 manāṃsi。\n② **-an 陽／中性**（ātman 我、rājan 王、karman 業、nāman 名）：單數主格陽性 -ā（ātmā, rājā）、中性 -a（karma, nāma）。\n③ **-in 陽性所有格形容詞**（yogin 瑜伽士、jñānin 智者、svāmin 主人）：單數主格長 -ī（yogī），其餘加 -n-（yoginam, yoginā）。\n④ **-mat / -vat 具足後綴**（bhagavat 世尊、buddhimat 具慧者）：陽性單主 -mān / -vān（bhagavān），弱格 -mat- / -vat-（bhagavatā）。',
      },
    ],
    readings: [
      {
        id: 'u11-r1',
        title: '經典輔音詞幹對句：世尊以清淨心為諸王說法',
        rawGloss: `\\num (11.1)
\\ex -vat / -as / -an 三大輔音詞幹合演
\\gla भगवान् प्रसन्नमनसा राजभ्यः सत्यं भाषते ।
\\glb bhagavān prasanna-manasā rājabhyaḥ satyaṃ bhāṣate |
\\glc 世尊.NOM.SG 澄淨-心.INS.SG 諸王.DAT.PL 諦理.ACC.SG 宣說.PRS.MID.3SG |
\\ft 世尊以澄淨之心向諸王宣說諦理。`,
        sandhiNoteZh: 'bhagavān（-vat 強格單主）、manasā（-as 單具）、rājabhyaḥ（-an 中詞幹去 -n + -bhyaḥ）。',
      },
    ],
    drills: [
      {
        id: 'u11-d1',
        promptZh: '名詞 आत्मन् (ātman, m.「自我／神我」) 的具格單數（INS.SG）與主格單數（NOM.SG）分別為？',
        options: ['आत्मना ātmanā / आत्मा ātmā', 'आत्म्ना ātmnā / आत्मन् ātman', 'आत्मने ātmane / आत्मः ātmaḥ', 'आत्मानम् ātmānam / आत्मानः ātmānaḥ'],
        answer: 'आत्मना ātmanā / आत्मा ātmā',
        explanationZh: '因為 ātman 中 -an 前接雙輔音 tm-，弱格不省略 a（防形成難讀三輔音 *tmn），故作 ātmanā；而 rājan 單輔音 j- 則省略 a 並腭化作 rājñā！',
      },
      {
        id: 'u11-d2',
        promptZh: '中性 -as 詞幹 मनस् (manas「意／心」) 的主格複數（NOM.PL.N）為？',
        options: ['मनसानि manasāni', 'मनांसि manāṃsi', 'मनसः manasaḥ', 'मनोभिः manobhiḥ'],
        answer: 'मनांसि manāṃsi',
        explanationZh: '中性 -as 詞幹主／賓格複數固定拉長元音並插鼻音隨韻作 -āṃsi（manāṃsi；-is→-īṃṣi；-us→-ūṃṣi）。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §251–§261 (Substantivized Adjectives & Comparative/Superlative)',
        titleZh: '比較級（-tara / -īyas）與最高級（-tama / -iṣṭha）的格位搭配',
        summaryZh:
          '梵語有兩套比較／最高級詞綴：規則組直接加在詞幹上（priya-tara 更愛 / priya-tama 最愛）；不規則古詞綴直接加在詞根上（如 √bhū→bhūyas 更多 / bhūyiṣṭha 最多，guru→garīyas 更重 / gariṣṭha 最重，mahat→mahīyas / mahiṣṭha）。比較對象採「從格（Ablative）」，最高級範圍採「屬格或位格複數」。',
        examples: [
          {
            dev: 'जननी जन्मभूमिश्च स्वर्गादपि गरीयसी ।',
            iast: 'jananī janmabhūmiś ca svargād api garīyasī |',
            source: '古典格言詩（比較級配從格 svargāt）',
            zh: '「生母與故土，較天界猶為尊貴。」（garīyasī 為 guru 之陰性比較級）',
          },
        ],
      },
    ],
  },
  'sa-u12': {
    unitId: 'sa-u12',
    grammarBlocks: [
      {
        titleZh: '梵語複合詞（Samāsa）六大分類與核心辨識法',
        badge: 'UBC L12–14 · Columbia L32 · 葉少勇 p.17–18',
        bodyZh:
          '複合詞中只有「最後一個成分」帶格位變化，前面所有成分皆以光禿詞幹（stem）連綴（並執行內部連音）。六大類依語義重心位置分成四大家族：\n1. **並重型——相違釋（Dvandva）**：A 與 B（如 sukha-duḥkhe 苦與樂、rāma-lakṣmaṇau 羅摩與羅什曼那）。\n2. **後重型——依主釋（Tatpuruṣa）**：前詞以某格修飾後詞（如 rāja-puruṣaḥ「王之臣」= rājñaḥ puruṣaḥ）；子類含 **持業釋（Karmadhāraya）**「形容詞/同位＋名詞」（mahā-rāja 大王、nīlotpala 青蓮）與 **帶數釋（Dvigu）**「數詞＋名詞」（tri-loka 三界）。\n3. **外重型——多財釋（Bahuvrīhi）**：整詞變為「所有格形容詞」，指「擁有某特徵之某人／某物」（如 mahā-bāhuḥ「具大臂者」、padma-netrā「蓮華眼之女」），其詞性與性別隨所修飾的外部名詞改變！\n4. **前重型——副詞複合詞（Avyayībhāva）**：不變詞＋名詞構成副詞（如 yathā-śakti 隨力、prati-dinam 每日），固定作中性單數賓格形。',
        formula: ['Dvandva: A and B', 'Tatpuruṣa: A(case) of B', 'Karmadhāraya: A = B', 'Bahuvrīhi: having A-B (Adj.)'],
      },
    ],
    paninianFlows: [
      {
        titleZh: '長複合詞層次拆解示範（Vigrahavākya）：सत्त्व-हित-सुख-दः',
        steps: [
          { label: 'हित-सुख (Dvandva)', sub: '利益與安樂' },
          { label: 'सत्त्व + हितसुख (Tatpuruṣa)', sub: '有情之利益與安樂', accent: true },
          { label: '+ द (Upapada ← √dā)', sub: '施予…者', accent: true },
        ],
        result: 'सत्त्वहितसुखदः sattva-hita-sukha-daḥ（「施予眾生利益與安樂者」）',
        captionZh: '拆解長複合詞秘訣：先辨認二元小單元（Dvandva / Karmadhāraya），再由內向外、由後向前掛上格關係（Tatpuruṣa / Upapada）！',
      },
    ],
    readings: [
      {
        id: 'u12-r1',
        title: '佛典與史詩長複合詞辨析（持業釋 vs. 多財釋）',
        rawGloss: `\\num (12.1)
\\ex 同形複合詞依重音／語境區分 Karmadhāraya 與 Bahuvrīhi
\\gla महाबाहुः महाराजः धर्मक्षेत्रे तिष्ठति ।
\\glb mahā-bāhuḥ mahā-rājaḥ dharma-kṣetre tiṣṭhati |
\\glc [大-臂(Bahuvrīhi)].NOM.SG [大-王(Karmadhāraya)].NOM.SG [法-田(Tatpuruṣa)].LOC.SG 佇立.PRS.3SG |
\\ft 具大臂之大王佇立於法場之中。`,
        sandhiNoteZh: 'mahā-bāhuḥ（多財釋：形容詞「擁有強健雙臂的」修飾 mahārājaḥ）；mahā-rājaḥ（持業釋：大王）；dharma-kṣetre（依主釋：正法之田）。',
        tibetanParallel: { tibetan: 'ཕྱག་རིང་བའི་རྒྱལ་པོ་ཆེན་པོ་ཆོས་ཀྱི་ཞིང་དུ་བཞུགས་སོ། །', wylie: 'phyag ring baʼi rgyal po chen po chos kyi zhing du bzhugs so /' },
      },
    ],
    drills: [
      {
        id: 'u12-d1',
        promptZh: '複合詞 नीलोत्पलम् (nīlotpalam「青色的蓮花」= nīla + utpala) 屬於哪一類複合詞？',
        options: ['相違釋 Dvandva', '持業釋 Karmadhāraya', '副詞複合詞 Avyayībhāva', '帶數釋 Dvigu'],
        answer: '持業釋 Karmadhāraya',
        explanationZh: '形容詞 nīla（青）直接修飾同格名詞 utpala（蓮花），為標準持業釋（Karmadhāraya）；若用來修飾「湖泊」（nīlotpalaḥ saras「有青蓮之湖」）則轉為多財釋！',
      },
      {
        id: 'u12-d2',
        promptZh: '複合詞 यथाशक्ति (yathāśakti「竭盡所能／隨力」) 屬於哪一類複合詞？',
        options: ['副詞複合詞 Avyayībhāva', '多財釋 Bahuvrīhi', '相違釋 Dvandva', '依主釋 Tatpuruṣa'],
        answer: '副詞複合詞 Avyayībhāva',
        explanationZh: '由不變詞 yathā（依照）+ 名詞 śakti（力量）構成副詞，為典型的 Avyayībhāva。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §204–§235 (Syntax of Compounds & Bahuvrīhi Nuances)',
        titleZh: '多財釋（Bahuvrīhi）作「伴隨狀態」與佛典「-ādi（…等）」結構',
        summaryZh:
          '多財釋不僅作定語，還極常取代整個伴隨從句（如 baddhāñjaliḥ uvāca「合十而說」= 作為「雙掌已合者」而說）。另一佛典超高頻結構是以 ādi（「開端」）結尾的多財釋（如 buddhādayaḥ =「以佛為首者＝佛等諸尊」）。',
        examples: [
          {
            dev: 'स बद्धाञ्जलिः गुरुम् अवदत् ।',
            iast: 'sa baddhāñjaliḥ gurum avadat |',
            source: 'Speijer §222 經典句型',
            zh: '「彼合十（雙手結印）而白上師言。」（baddha + añjali 多財釋修飾主語 sa）',
          },
        ],
      },
    ],
  },
  'sa-u13': {
    unitId: 'sa-u13',
    grammarBlocks: [
      {
        titleZh: '無主題動詞六大類（Gaṇa 2, 3, 5, 7, 8, 9）強弱詞幹總訣',
        badge: 'Columbia L25–31 · UBC L7 · 葉少勇 p.11',
        bodyZh:
          '六類無主題動詞的詞尾與詞幹間沒有緩衝元音 -a-，因此會發生**詞幹強弱交替**（單數現在／未完成主動用「強詞幹」，雙複數及所有為自言用「弱詞幹」）：\n• **Cl.2（ad 類）**：詞根直接接詞尾（√as: asti / santi；√i: eti / yanti；√han: hanti / ghnanti）。\n• **Cl.3（hu 類）**：詞根前重疊音節（√dā: dadāti / dadati；√dhā: dadhāti / dadhati；3PL 不帶 n 作 -ati！）。\n• **Cl.5（su 類）**：詞根 + -no- (強) / -nu- (弱)（√śru: śṛṇoti / śṛṇvanti；√āp: āpnoti）。\n• **Cl.7（rudh 類）**：詞根內部插入中綴 -na- (強) / -n- (弱)（√yuj: yunakti / yuñjanti）。\n• **Cl.8（tan 類）**：詞根 + -o- (強) / -u- (弱)（超高頻 √kṛ: karoti / kurvanti）。\n• **Cl.9（krī 類）**：詞根 + -nā- (強) / -nī- (弱)（√jñā: jānāti / jānanti；√grah: gṛhṇāti）。',
        formula: ['Cl.2 直連', 'Cl.3 重疊(3PL -ati)', 'Cl.5 -no-/-nu-', 'Cl.7 中綴 -na-/-n-', 'Cl.8 -o-/-u-', 'Cl.9 -nā-/-nī-'],
      },
      {
        titleZh: '單純將來時（Lṛṭ: -sya / -iṣya）與條件式（Lṛṅ）',
        badge: 'Columbia L17 · UBC L16 · 葉少勇 p.14',
        bodyZh:
          '單純將來時構成法極為統一：Guṇa 詞根 + (-i)-sya- + 有主題現在式詞尾！是否插入連接元音 -i- 取決於詞根屬 seṭ（如 √bhū → bhaviṣyati、√gam → gamiṣyati）還是 aniṭ（如 √dā → dāsyati、√kṛ → kariṣyati、√dṛś → drakṣyati）。在將來時詞幹前加上 augment a- 並換次級詞尾即成**條件式（Conditional / lṛṅ）**，專表「與事實相反的假設」（如 abhaviṣyat「當時若會成為…」）。',
      },
    ],
    readings: [
      {
        id: 'u13-r1',
        title: '無主題核心動詞與將來時綜合句',
        rawGloss: `\\num (13.1)
\\ex √jñā (Cl.9) / √kṛ (Cl.8) / 將來時 -iṣya
\\gla यो धर्मं जानाति स कल्याणं करिष्यति ।
\\glb yo dharmaṃ jānāti sa kalyāṇaṃ kariṣyati |
\\glc 凡.REL.NOM 正法.ACC.SG 了知.PRS.9.3SG 彼.DEM.NOM 善業.ACC.SG 行作.FUT.3SG |
\\ft 凡了知正法者，彼必將行善業。`,
        sandhiNoteZh: 'jānāti（√jñā Cl.9 強詞幹）；kariṣyati（√kṛ Guṇa kar- + iṣya + ti，因 r 後接 s 依 RUKI 頂化律變 ṣ → kariṣyati）。',
      },
    ],
    drills: [
      {
        id: 'u13-d1',
        promptZh: '第 8 類超高頻動詞 √कृ (kṛ「作」) 的現在式主動第一人稱複數（1PL：「我們作」）為？',
        options: ['करोमः karomaḥ', 'कुर्मः kurmaḥ', 'कुरुमः kurumaḥ', 'कुर्वन्ति kurvanti'],
        answer: 'कुर्मः kurmaḥ',
        explanationZh: '√kṛ 弱詞幹為 kuru-，但在 m/v 開頭詞尾前省略 u → kurmaḥ（1DU 作 kurvaḥ）！',
      },
      {
        id: 'u13-d2',
        promptZh: '第 7 類動詞 √युज् (yuj「結合／相應」) 3SG 現在式主動為 युनक्ति (yunakti)，其詞幹插入的「中綴」是什麼？',
        options: ['-na-（強詞幹） / -n-（弱詞幹）', '-no- / -nu-', '-nā- / -nī-', '-aya-'],
        answer: '-na-（強詞幹） / -n-（弱詞幹）',
        explanationZh: '第 7 類（rudh-gaṇa）是梵語唯一使用「中綴（infix）」的動詞類：yuj → yu-na-k-ti（3PL 弱幹 yuñjanti）。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §341–§342 (Future & Conditional Counterfactuals)',
        titleZh: '條件式（Lṛṅ）表達「與過去事實相反」的假設',
        summaryZh:
          '願望式（Optative）用於一般假設（「若下雨則留」），而條件式（Lṛṅ）則嚴格用於「反事實假設（倘若當初…就不會…）」，且主從兩句通常同步使用條件式。',
        examples: [
          {
            dev: 'सुवृष्टिश् चेद् अभविष्यत् सुभिक्षम् अभविष्यत् ।',
            iast: 'suvṛṣṭiś ced abhaviṣyat, subhikṣam abhaviṣyat |',
            source: '傳統語法標準例句（Speijer §342）',
            zh: '「倘若當初風調雨順，便已五穀豐登了（惜實則不然）。」',
          },
        ],
      },
    ],
  },
  'sa-u14': {
    unitId: 'sa-u14',
    grammarBlocks: [
      {
        titleZh: '完成時（Perfect / Liṭ）：重疊音節（Abhyāsa）與迂迴完成時',
        badge: 'Columbia L36 · UBC L17 · 葉少勇 p.12',
        bodyZh:
          '古典史詩（《摩訶婆羅多》、《羅摩衍那》）與物語的招牌過去時！構成特徵：① 詞根首輔音重疊（送氣→不送氣、喉音→硬腭音，如 √kṛ→cakāra, √gam→jagāma, √bhū→babhūva, √vac→uvāca「說了」）；② 專屬完成時人稱詞尾（主動單數 -a / -tha / -a，複數 3PL -uḥ，如 ūcuḥ「眾人說」、jagmuḥ「眾人去」）；③ 無法重疊的派生態動詞或長元音開頭動詞改用「迂迴完成時（Periphrastic Perfect）」：詞幹 + -ām + āsa / babhūva / cakāra（如 cintayām āsa「他思惟了」）。',
        formula: ['√vac → uvāca / ūcuḥ', '√gam → jagāma / jagmuḥ', '√kṛ → cakāra / cakruḥ', '迂迴：-ām āsa / cakāra'],
      },
      {
        titleZh: '不定過去時（Aorist / Luṅ）與迂迴將來時（Luṭ）辨識指南',
        badge: 'Columbia L35, 37 · 葉少勇 p.13–14',
        bodyZh:
          '① **不定過去時（Aorist）**均帶 augment a-，文獻中不必死背全表，只需能一眼認出高頻形：詞根類（√bhū→abhūt, √dā→adāt, √sthā→asthāt）、-a 類（√gam→agamat, √vac→avocat）、重疊類（致使動詞專用：adudruvat）與 -s/-iṣ 類（√nī→anaiṣīt, √kṛ→akārṣīt, √śru→aśrauṣīt）。\n② **迂迴將來時（Luṭ）**由施事名詞 -tṛ（主格 -tā）加上 √as 構成（如 gantāsmi「我將必去」、bhavitā「必將成為」），傳統上表「非今日（明日以後）的確定將來」。',
      },
    ],
    readings: [
      {
        id: 'u14-r1',
        title: '史詩開篇經典完成時句式（Nala & Damayantī 1.1 風格）',
        rawGloss: `\\num (14.1)
\\ex 史詩完成時（Perfect）與不定過去時
\\gla आसीद् राजा नलो नाम स च एवं तां बभाषे ।
\\glb āsīd rājā nalo nāma sa ca evaṃ tāṃ babhāṣe |
\\glc 曾有.IPFV.3SG 王.NOM.SG 那羅.NOM.SG 名曰.ADV 彼.NOM.SG 且.CONJ 如是.ADV 彼女.ACC.SG 言說.PRF.MID.3SG |
\\ft 昔有一王名曰那羅，彼遂如是向彼而言。`,
        sandhiNoteZh: 'āsīt（√as Imperfect 3SG，遇 r- 濁化為 āsīd）；babhāṣe（√bhāṣ 為自言完成時 3SG，送氣 bh- 重疊為不送氣 ba-）。',
      },
    ],
    drills: [
      {
        id: 'u14-d1',
        promptZh: '史詩中出現頻率極高的「उवाच (uvāca)」是哪一個詞根的完成時 3SG？',
        options: ['√वद् vad（說）', '√वच् vac（說）', '√वस् vas（住）', '√वह् vah（載）'],
        answer: '√वच् vac（說）',
        explanationZh: '√vac 發生 samprasāraṇa（va → u）重疊，構成 u-vāc-a → uvāca（3PL 作 ūcuḥ「眾人言」）。',
      },
      {
        id: 'u14-d2',
        promptZh: '「चिन्तयामास (cintayām āsa：「他思惟了」)」屬於哪一種時態構造？',
        options: ['迂迴完成時（Periphrastic Perfect）', '單純將來時', '被動未完成過去式', '願望式'],
        answer: '迂迴完成時（Periphrastic Perfect）',
        explanationZh: '第 10 類動詞（√cint → cintayati）與致使動詞固定採「-ām + āsa / babhūva / cakāra」構成迂迴完成時。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §329–§340 (Imperfect vs. Perfect vs. Aorist)',
        titleZh: '古典散文與史詩中三種過去時的分工演變',
        summaryZh:
          '依波你尼嚴格定義：Perfect 表「說話者未親歷之遠古史事（parokṣa）」、Imperfect 表「非今日之過去（anadyatana）」、Aorist 表「今日剛發生或單純過去」。然而在實際古典史詩與散文中，Imperfect 與 Perfect 幾乎可互換敘事，而 Aorist 則最常保留於「mā + 無 augment Aorist（如 mā bhūt 切莫如此）」以及佛典散文對話（如 bhagavān avocat）中。',
        examples: [
          {
            dev: 'एवं मया श्रुतम् — भगवान् इदम् अवोचत् ।',
            iast: 'evaṃ mayā śrutam — bhagavān idam avocat |',
            source: '佛經標準開篇與結語（√vac Aorist 3SG）',
            zh: '「如是我聞……世尊說此語。」（avocat 為 √vac 之主題不定過去時 3SG）',
          },
        ],
      },
    ],
  },
  'sa-u15': {
    unitId: 'sa-u15',
    grammarBlocks: [
      {
        titleZh: '四大派生態動詞（Secondary Conjugations）一覽',
        badge: 'Columbia L40–43 · 葉少勇 p.15',
        bodyZh:
          '從一個簡單詞根，可透過固定後綴衍化出四大全新動詞系統（皆按有主題詞尾變位）：\n1. **致使動詞（Causative / Ṇic）**：詞根行強強化（開音節 a→ā，末元音→Vṛddhi）+ -aya-（如 √gam→gamayati 使去，√kṛ→kārayati 使作，√bhū→bhāvayati 修習／使生起，√śru→śrāvayati 使聞）。\n2. **願望動詞（Desiderative / San）**：特化重疊（常帶 i/u）+ -sa-/-iṣa-（如 √jñā→jijñāsate 欲知，√muc→mumukṣate 欲解脫，√śru→śuśrūṣate 欲聽／侍奉）。\n3. **加強／反覆動詞（Intensive / Yaṅ）**：強力重疊 + -ya- + 為自言（如 √bhū→bobhūyate 屢屢成為）。\n4. **名動詞（Denominative）**：名詞直接加 -ya- 變動詞（如 putra→putrīyati 欲得子／視如己子，namas→namasyati 頂禮）。',
        formula: ['Causative: 強詞根 + -aya-', 'Desiderative: 重疊 + -sa- (mumukṣu 欲解脫者)', 'Denominative: 名詞 + -ya-'],
      },
      {
        titleZh: '佛典與哲學論典超高頻構詞後綴（Kṛt & Taddhita）',
        badge: '葉少勇 p.18–19 · SKT_GRAMMAR_COMPLETE',
        bodyZh:
          '掌握 6 組二次派生詞綴（Taddhita），字彙量立刻倍增：① **-tva (n.) / -tā (f.)** 抽象名詞（śūnya 空 → śūnyatā 空性、buddhatva 佛性）；② **-ya / -ika**（首音節常行 Vṛddhi！）表「屬於／與…相關」（dharma → dhārmika 如法的，loka → laukika 世間的，buddha → bauddha 佛教的）；③ **-maya**「由…構成」（manomaya 意生的，hiraṇmaya 黃金製的）；④ **-mat / -vat / -in**「具有…的」。',
      },
    ],
    readings: [
      {
        id: 'u15-r1',
        title: '致使動詞與佛學抽象名詞後綴（-tā / -tva）例句',
        rawGloss: `\\num (15.1)
\\ex 致使動詞（Causative）＋抽象派生詞（Taddhita）
\\gla गुरुः शिष्यं शून्यतां भावयति धर्मं च श्रावयति ।
\\glb guruḥ śiṣyaṃ śūnyatāṃ bhāvayati dharmaṃ ca śrāvayati |
\\glc 上師.NOM.SG 弟子.ACC.SG 空性.ACC.SG 修習.CAUS.3SG 正法.ACC.SG 且.CONJ 使聞.CAUS.3SG |
\\ft 上師令弟子修習空性，並為其宣講（使聞）正法。`,
        sandhiNoteZh: 'bhāvayati（√bhū 致使「修習／使成」）；śrāvayati（√śru 致使「使聞」，佛典「聲聞 śrāvaka」即源於此！）；śūnya + -tā → śūnyatā（空性）。',
        tibetanParallel: { tibetan: 'བླ་མས་སློབ་མ་ལ་སྟོང་པ་ཉིད་སྒོམ་དུ་འཇུག་ཅིང་ཆོས་ཐོས་པར་བྱེད་དོ། །', wylie: 'bla mas slob ma la stong pa nyid sgom du ʼjug cing chos thos par byed do /' },
      },
    ],
    drills: [
      {
        id: 'u15-d1',
        promptZh: '佛教高頻術語「मुमुक्षुः (mumukṣuḥ：「希求解脫者」)」是由詞根 √मुच् (muc「解脫」) 的哪種派生態構成的？',
        options: ['願望動詞（Desiderative）派生形容詞', '致使動詞（Causative）', '名動詞（Denominative）', '過去被動分詞'],
        answer: '願望動詞（Desiderative）派生形容詞',
        explanationZh: '√muc 的願望詞幹為 mumukṣa-（重疊 mu- + muk-ṣa），改 -a 為 -u 即成願望施事形容詞 mumukṣu（「渴望解脫的」）。',
      },
      {
        id: 'u15-d2',
        promptZh: '名詞 लोक (loka「世間」) 加上二次後綴 -ika（首音節 Vṛddhi 強化）構成「世間的」應寫作？',
        options: ['लोकिक lokika', 'लौकिक laukika', 'लुकिक lukika', 'लाकिक lākika'],
        answer: 'लौकिक laukika',
        explanationZh: 'Taddhita 後綴 -ika 觸發首音節元音 Vṛddhi 強化：o → au，故 loka → laukika（出世間為 lokottara / alaukika）。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §48–§49 (Causative Construction & Causee Case)',
        titleZh: '致使句中「被使者（Causee）」用賓格還是具格？',
        summaryZh:
          '當原動詞為不及物、移動、認知或進食類動詞（如 √gam, √budh, √śru, √khād），致使句中的被使者採「賓格」（雙賓語句：guruḥ śiṣyaṃ dharmaṃ śrāvayati）；當原動詞為一般及物動詞（如 √kṛ, √pac, √han），被使者通常採「具格」（rājā bhṛtyena gṛhaṃ kārayati「王命僕人造屋」）。',
        examples: [
          {
            dev: 'राजा भृत्येन गृहं कारयति ।',
            iast: 'rājā bhṛtyena gṛhaṃ kārayati |',
            source: 'Speijer §49 標準致使句',
            zh: '「國王命僕人建造宮室。」（被使者 bhṛtyena 用具格）',
          },
        ],
      },
    ],
  },
  'sa-u16': {
    unitId: 'sa-u16',
    grammarBlocks: [
      {
        titleZh: '古典梵語格律（Chandas）核心：輕音節（Laghu ◡）與重音節（Guru —）',
        badge: '葉少勇 p.20 · Maurer Vol.2 · Goldman L22',
        bodyZh:
          '讀懂梵語詩頌（Śloka / Kārikā）與佛典偈頌的鑰匙不是重音，而是音節的「長短量（mātrā）」：\n• **輕音節（Laghu ◡）**：短元音（a, i, u, ṛ, ḷ）且後方「至多只跟 1 個輔音」。\n• **重音節（Guru —）**：凡含長元音／複合元音（ā, ī, ū, ṝ, e, ai, o, au）、或短元音後跟「兩個以上輔音（合字）」、或帶隨韻 ṃ／止聲 ḥ，一律為重音節！每句末尾（pādānta）可自由視為重音節。',
        formula: ['短元音 + ≤1 輔音 = 輕 (◡)', '長元音 / 合字前 / ṃ / ḥ = 重 (—)'],
      },
      {
        titleZh: '四大經典詩律速記（必背韻律掃描模式）',
        badge: '葉少勇 p.20 · Columbia Subhāṣitāni',
        bodyZh:
          '1. **Anuṣṭubh（Śloka，每句 8 音節 × 4）**：史詩與論典（如《中論》、《俱舍論》、《薄伽梵歌》）佔比超過八成！重點在第 5–7 音節節奏：奇數句（pāda 1/3）典型作 `◡ — — ⏓`，偶數句（pāda 2/4）嚴格作 `◡ — ◡ ⏓`！\n2. **Indravajrā / Upendravajrā / Upajāti（每句 11 音節）**：`— — ◡ — — ◡ ◡ — ◡ — ⏓`（首音節可輕可重混用即為 Upajāti）。\n3. **Vasantatilakā（春飾體，每句 14 音節）**：`— — ◡ — ◡ ◡ ◡ — ◡ ◡ — ◡ — ⏓`。\n4. **Śārdūlavikrīḍita（虎戲體，每句 19 音節，第 12 音節停頓）**：佛典讚頌與馬鳴／迦梨陀娑名篇最愛！',
      },
    ],
    readings: [
      {
        id: 'u16-r1',
        title: '龍樹《中論》（Mūlamadhyamakakārikā 1.1）Anuṣṭubh 偈頌精讀',
        rawGloss: `\\num (16.1)
\\ex Nāgārjuna MMK 1.1 · Anuṣṭubh (8×4)
\\gla न स्वतो नापि परतो न द्वाभ्यां नाप्यहेतुतः ।
\\glb na svato nāpi parato na dvābhyāṃ nāpy ahetutaḥ |
\\glc NEG 自.ABL NEG=亦 他.ABL NEG 二者.ABL.DU NEG=亦 無因.ABL |
\\ft 諸法不自生，亦不從他生，不共不無因（是故知無生）。`,
        sandhiNoteZh: '請掃描奇偶句節奏：na sva-to nā-pi pa-ra-to（8音節）；na dvā-bhyāṃ nā-pya-he-tu-taḥ（8音節，第5-7音節 a-he-tu = ◡ — ◡！）。',
        tibetanParallel: {
          tibetan: 'བདག་ལས་མ་ཡིན་གཞན་ལས་མིན། །གཉིས་ལས་མ་ཡིན་རྒྱུ་མེད་མིན། །',
          wylie: 'bdag las ma yin gzhan las min / gnyis las ma yin rgyu med min /',
        },
      },
    ],
    drills: [
      {
        id: 'u16-d1',
        promptZh: '在古典格律掃描中，單詞 धर्म (dharma) 的第一個音節「dha-」屬於輕音節（Laghu）還是重音節（Guru）？',
        options: ['重音節（Guru —），因為短元音 a 後面緊接雙輔音合字 rm', '輕音節（Laghu ◡），因為 a 是短元音', '視詩句位置而定', '屬於半元音音節'],
        answer: '重音節（Guru —），因為短元音 a 後面緊接雙輔音合字 rm',
        explanationZh: '短元音雖短，只要後面緊跟兩個以上輔音（合字 r+m），音節閉合（dhar-ma），即為重音節（Guru —）！',
      },
      {
        id: 'u16-d2',
        promptZh: 'Anuṣṭubh（Śloka）偶數句（第 2、4 句）第 5–7 音節的標準節奏型為？',
        options: ['輕—重—輕（◡ — ◡）', '重—重—重（— — —）', '輕—輕—輕（◡ ◡ ◡）', '重—輕—重（— ◡ —）'],
        answer: '輕—重—輕（◡ — ◡）',
        explanationZh: '偶數句末尾四音節固定作 ◡ — ◡ ⏓（如 pa-ra-maṃ pa-dam 的後半節奏），是朗誦 Śloka 最具辨識度的韻律落點！',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §400–§445 (Particles eva, api, hi, tu, ca, iti & Poetic Word Order)',
        titleZh: '詩頌與論典語氣助詞（Nipāta）總覽與 iti 引語結構',
        summaryZh:
          '古典梵語沒有雙引號，一切直接引語、內心想法、理由與名稱皆在結尾加上 **iti（इति，「如是」）** 收束！此外，強調詞 **eva（唯／正是）** 緊跟在被強調詞之後；**api（亦／甚至／雖）** 置於句首則變疑問標記；**hi（蓋因）**、**tu（然而）**、**ca（且）**、**vā（或）** 皆屬後置詞，絕不放句首。',
        examples: [
          {
            dev: 'धर्म एव हतो हन्ति धर्मो रक्षति रक्षितः ।',
            iast: 'dharma eva hato hanti, dharmo rakṣati rakṣitaḥ |',
            source: 'Manusmṛti 8.15 (Anuṣṭubh 名頌)',
            zh: '「正法若遭毀則反噬毀者，正法若蒙護則反護護者。」（eva 緊貼 dharma 強調）',
          },
        ],
      },
    ],
  },
};

export const YOUTUBE_RECITATIONS_ADVANCED: YouTubeRecitationItem[] = [
  {
    id: 'yt-gita-ch2',
    titleZh: '《薄伽梵歌》經典 Anuṣṭubh 吟誦示範（傳統 Śikṣā 節奏）',
    titleEn: 'Bhagavadgītā Traditional Anuṣṭubh Chanting',
    videoId: 't_5J0V2Q2eI',
    startSec: 0,
    endSec: 90,
    meter: 'Anuṣṭubh (Śloka)',
    unitId: 'sa-u16',
    verses: [
      {
        dev: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।',
        iast: 'karmaṇy evādhikāras te mā phaleṣu kadācana |',
        zh: '汝之權責唯在行作，絕不在果報之中；',
      },
      {
        dev: 'मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
        iast: 'mā karmaphalahetur bhūr mā te saṅgo ’stv akarmaṇi ||',
        zh: '切莫以果報為行因，亦莫執著於無為不作。',
      },
    ],
  },
];
