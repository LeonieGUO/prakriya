# Prakriyā · प्रक्रिया

> **Prakriyā — Interactive Sanskrit, Tibetan & Tangut Philological Learning Platform for beginners**  
> Local-first desktop study platform (`client/` + `server/` Node.js app) combining structured step-by-step syllabi, native audio recordings, interactive paradigms, Chandas prosodic analysis, DCS & Universal Dependencies treebanks, offline multi-script transliteration, Leipzig Interlinear Gloss export (`LaTeX expex` & `Typst`), a 6-font Tibetan paleography suite, and a 12-chapter Tangut (西夏語) curriculum with an interactive 14-slot verb template studio.

## Core Architecture & Navigation (v2.10.0)

- **Five Dedicated Learning Spaces on the Home Page + Bilingual Textbook Reader**:
  1. **Sanskrit (`संस्कृतम्`, 16 Units)** — Sequential 4-stage curriculum from phonology & script to classical readings, integrated with **DCS**, **Universal Dependencies**, **Chandojñānam**, **IE-CoR v1.1**, and **Sanscript / Aksharamukha**.
  2. **Classical Literary Tibetan (`བོད་ཡིག་གསར་བཅད།`, Script & 10 Units)** — Dedicated strictly to post-reform Classical Literary & Buddhist Tibetan (8 units) + Sanskrit–Tibetan Philology (2 units), paired with 6-font paleography, 748-verb + Verbinator 2000 conjugation center, and classical word-family studio (completely separated from Old Literary Tibetan).
  3. **Old Literary Tibetan (`བོད་ཡིག་རྙིང་པ།`, 20 Chapters — Joanna Bialek 2026)** — Standalone Dunhuang & Imperial Tibetan pillar structured strictly chapter-by-chapter across **all 20 Chapters of Joanna Bialek (*Old Literary Tibetan*, Brill, 2026)**, defaulting to *Qomolangma-Dunhuang* script with *Old Tibetan Annals* (`PT 1288`, `IOL Tib J 750`, `Or.8212/187`, `Dx 12851v`) glossed readings and 1-click PDF deep-links.
  4. **Spoken Lhasa Tibetan (`ཁ་སྐད།`, 15 Units)** — Structured strictly in the exact 15-unit progression of **Jonathan Samuels (*Colloquial Tibetan: The Complete Course for Beginners*, Routledge, 2014)**, enriched with **Nicolas Tournadre & Sangda Dorje (*Manual of Standard Tibetan*, Snow Lion, 2005)** and **Gawne & Hill (2017)**, plus an integrated **Spoken Vocabulary, Flip Flashcards, 15-Unit Situational Dialogues & Spoken-vs-Literary Register Studio**.
  5. **Tangut (`𗼇𗟲`, 12 Chapters in 3 Parts)** — Standalone West Gyalrongic philological pillar structured sequentially across **3 Parts (Ch. 1–2 Preliminaries & Writing System → Ch. 3–8 Systematic Grammar → Ch. 9–12 Four-Genre Chrestomathy)**, synthesizing **Kirill Solonin** (*Introduction to Tangut Grammar*, 2026), **Mathieu Beaudoin** (*Grammaire du tangoute*, INALCO, 2024), **Guillaume Jacques** (*Esquisse de phonologie et de morphologie historique du tangoute*, Brill, 2014; 2011), **Yunfan Lai, Xun Gong, Jesse P. Gates & Guillaume Jacques** (*Folia Linguistica*, 2020), **Xun Gong** (*Tone Values of Tangut*, *BCL* 18.1, 2025; *Rime R.21 -aw*, 2025), **Ji Yue** (*Acta Orientalia Hung.* 76.4, 2023), and **Tatsuo Nishida** (*The Story of Tangut Script*, 1989), paired with a bundled **Tangut N4694** Unicode font and an interactive **14-Slot Verb Template, Person-Agreement Simulator & 222-Entry Curated Verb Dictionary Studio**.
- **Unified 23-Step Linear Sanskrit Learning Flow (`第 1–7 步字母入門` → `第 8–23 步 16 課正課`)**:
  - Single unmistakable **"現在應該學這一步"** hero action card on Home and Syllabus (reading unified progress across both the 7 Devanāgarī Bootcamp stages and 16 core lessons — zero competing CTAs).
  - Direct 1-click access to all 7 Devanāgarī Bootcamp stages inline in the syllabus, collapsed background primer by default, and **sticky floating bottom 1-click "下一步 →" bars** across both the 7-unit Bootcamp and all 16 core lessons so learners never scroll or click through nested sub-tabs to advance.
- **Learner-First Interface & Academic Ergonomics**:
  - **Context-Separated Navigation** that adapts to the active language pillar, paired with **in-app Back / Forward (`←` / `→`) page history buttons** and concise academic terminology across all headings, tabs, and syllabi.
  - **Per-Lesson Completion Tracking & Progress Bars** across all tracks, automatically saved to local disk (`data/prakriya_state.json`) alongside SM-2 flashcard schedules and user preferences.
  - **Global Sanskrit Script Display Toggle** (`Both` / `Devanāgarī` / `IAST`), **3 Reading Themes** (**Obsidian Manuscript** default, **Sepia**, and **Ivory**), and **in-app 1-click GitHub Auto-Update** (`GET /api/update-check` & `POST /api/update`) with automatic macOS proxy detection and lockfile conflict recovery.

---

## Complete Feature Overview

### 1. Sanskrit Learning Track (`संस्कृतम्`)
- **Devanāgarī Script, Phonology & Transliteration (`天城體字母與發音`)**:
  - **46 Native Devanāgarī Pronunciation MP3s + 152 Bundled Vāgdhenu Classical Sanskrit Paṇḍit Audio Clips + Local TTS Fallback**:
    - 13 *Svara* vowels + 33 *Vyañjana* consonants recorded by Prof. Adheesh Sathaye (UBC Sanskrit Learning Tools).
    - **152 offline Classical Indian Sanskrit Paṇḍit recordings** (`client/public/audio/sanskrit_neural/`) synthesized via IISc Bengaluru's open-source **[Vāgdhenu](https://github.com/prathoshap/vagdhenu)** (`Apache-2.0`, DiT 337M + BigVGAN-v2 on Apple Silicon MLX, conditioned on non-colophon Sanskrit Paṇḍit prose `gadya_prose.wav` with **Pāṇinian *Chandas* *laghu* (1-mātrā) / *guru* (2-mātrā) prosodic timing calibration**) covering **all 91 Mātrā combinations (`का..कः, क्` × 7 base consonants), all 19 *Saṃyuktākṣara* conjuncts (`त्य स्त न्त म्य प्त त्त्व र्म र्व प्र क्र द्ध द्य द्व क्त क्ष ज्ञ त्र श्र ह्म`), all 19 conjunct example words, and all 12 real-word decoder items & syllable breakdowns** — with crisp 1-mātrā word-final short vowels, clear *hrasva*/*dīrgha* duration contrast, intact final clusters (e.g. `सूत्र` *sūtra*), and zero modern Hindi/Telugu accent or schwa deletion.
    - Plus 722 lexicon recordings and local cached schwa-preserving TTS (`GET /api/tts/sanskrit`) for all 471 Vr̥ddhi cards and 167 Vedic IE-CoR headwords.
  - **Interactive Pāṇinian Vocal-Tract Articulation Visualizer (`VocalTractDiagram`)**: Original MIT-licensed midsagittal SVG showing live tongue posture, *Sthāna* contact points, nasal velum opening (*anusvāra* / nasals), glottal voicing, and aspiration burst (*mahāprāṇa* / *visarga*), paired with a direct link to **[VoxFigura](https://github.com/Nephelium/VoxFigura)** (`GPL-3.0`) for 3D VocalTractLab acoustic experimentation.
  - **471 Vr̥ddhi-Dēvanāgarī IPA Cards** covering independent vowels, inherent-*a* syllables, *mātrā* signs, *Repha*, *Rakāra*, nasal stops, and double-consonant conjuncts — with self-test hide/reveal mode, seeded quiz, and downloadable handwriting practice PDF.
  - **Offline Multi-Script Transliterator (`文字轉寫`)**: Powered by `@indic-transliteration/sanscript` (`indic-transliteration/sanscript.js`), supporting automatic source detection and live offline conversion across **Devanāgarī, IAST, ISO-15919, Harvard-Kyoto, SLP1, ITRANS, Velthuis, WX, Tibetan mantra script, Siddham, Brāhmī, Grantha, Śāradā, Newa**, and modern regional Indic scripts — plus direct **Aksharamukha** (`virtualvinodh/aksharamukha`) links for 120+ scripts (including Rañjanā/Lantsa and Siddham web-font rendering).
- **16-Unit Sequential Sanskrit Curriculum (U01–U16)**:
  - Synthesizes Walter Maurer (*The Sanskrit Language*), Robert & Sally Goldman (*Devavāṇīpraveśikā*), Medhā Michika (*Arsha Vidya Gurukulam*), McComas Taylor (*Little Red Book*), 葉少勇《梵語寶典》, UBC Sanskrit Learning Tools, and Columbia Introductory Sanskrit.
  - Organized into 4 progressive stages (*Sound & Script* → *Elementary Grammar* → *Intermediate Morphology & Samāsa* → *Advanced Tenses & Readings*) with 6 structured tabs per lesson (*Overview*, *Phonetics & Sandhi*, *Grammar & Paradigms*, *Lesson Glossary*, *Readings & Recitations*, *Exercises* + optional collapsible **J. S. Speijer *Sanskrit Syntax*** notes).
  - **Multi-Textbook Matched Examples, Readings & Exercises Across All 61 Learning Units**: Every grammar knowledge point embeds curated textbook-matched example sentences with inline morphological breakdowns and 1-click deep-links to the corresponding page in the local Bilingual Textbook Reader; every lesson's *Readings* and *Exercises* tabs include textbook-filtered Leipzig interlinear passages, auto-graded MCQs, and active-recall translation / sandhi / transformation / parsing drills with step-by-step knowledge-point explanations.
  - **Unit-Matched DCS & UD Treebank Sentences** embedded directly in *Readings* (Units 3–16) and an embedded **Chandas Prosody Analyzer** inside Lesson 16 (*Classical Meter & Readings*).
- **Sanskrit Grammar Reference (`語法參考`)**:
  - **9 Interactive Nominal & Verbal Paradigm Tables** (click any inflected form to inspect stem + ending decomposition) & **Interactive Color-Coded Sandhi Lab (`互動彩色連音實驗室`)**:
    - 4-family semantic color system (*Vowel* amber, *Visarga* emerald, *Retroflexion* rose, *Consonant* blue) plus 3-color collision-zone highlighting (`left ending` + `right onset` → `merged sound`) across both Grammar Reference and per-lesson tabs.
    - **8 × 7 Color-Clustered Vowel Sandhi Matrix** spotlighting the 5 structural rules (*Savarna-dīrgha*, *Guṇa*, *Vṛddhi*, *Yaṇ*, *Avagraha/Ayādi*) with a live collision stage & Paṇḍit audio playback, an **interactive Visarga (`-ḥ`) & Consonant (`-t/-m/-k`) live combiner**, **self-test mask mode** with 1-line mnemonics across all 18 rules, a **bidirectional quiz (Forward Merge + Reverse *Padaccheda* word splitting)**, and a visual 4-step *Simple → Guṇa → Vṛddhi → Yaṇ* vowel gradation ladder.
  - **Sanskrit Prosody & Meter Analysis (`詩律分析`)**: Powered by `hrishikeshrt/chanda` (*Chandojñānam*), supporting **190+ official *Samavṛtta* & *Ardhasamavṛtta* meters** plus *Anuṣṭubh/Śloka* (*Pathyā* & *Vipulā*), *Upajāti*, and *Āryā* (*Mātrāvṛtta*). Accepts Devanāgarī, IAST, Harvard-Kyoto, or SLP1 input, splits syllables (*akṣaras*), computes *Laghu* (`⏑`) / *Guru* (`—`) weights with per-syllable rule explanations (*saṃyoga*, *anusvāra*, *visarga*, *pādānte guruvikalpa*), derives Piṅgala *Gaṇas*, and includes a searchable 190-meter catalog and classic verse presets.
  - **DCS Corpus & Universal Dependencies Syntax Treebank (`語料與樹庫`)**: Interactive CoNLL-U explorer built from `OliverHellwig/sanskrit` (DCS), `UniversalDependencies/UD_Sanskrit-UFAL` (*Pañcatantra*), and `UniversalDependencies/UD_Sanskrit-Vedic`. Covers *Abhidharmakośa*, *Aṣṭasāhasrikā*, *Avadānaśataka*, *Pañcatantra*, and Vedic prose/verse. Click any token to inspect its human-verified **DCS Lemma & LemmaId**, **Unsandhied form**, morphological tags (`Case`, `Gender`, `Number`, `Tense`, `Mood`, `Voice`), and highlighted **UD syntactic head (`head` & `deprel`)**, with 1-click handoff to the Chandas meter analyzer.
  - **Indo-European Historical-Comparative Linguistics Lab (`印歐比較 · IE-CoR`)**: Offline integration of the open-source **IE-CoR v1.1** database (`lexibank/iecor`, Max Planck Institute for Evolutionary Anthropology, CC BY 4.0) covering **167 Early Vedic Sanskrit core lexemes** (accented IAST, Devanāgarī, IPA), **136 reconstructed PIE roots**, cross-branch cognates across **10 Indo-European branches** (Anatolian, Tocharian A/B, Indo-Iranic including Avestan/Pāli/Khotanese/Sogdian, Hellenic, Italic, Celtic, Germanic, Balto-Slavic, Armenian, Albanian), peer-reviewed EWAia/LIV²/NIL etymological justifications, an **interactive PIE → Proto-Indo-Iranian → Vedic Sanskrit Sound-Law Derivation Simulator** (10 core sound laws + 18 classical presets), a cognate recognition quiz, and **81 direct cross-links** inside the Sanskrit Lexicon & SRS flashcards.
  - **High-Resolution Grammar Wall Charts** (*SKT_GRAMMAR_COMPLETE* & Stenzler §45–47 *Cerebralisations-Gesetze*) and a complete 65-unit syllabus index.
- **Sanskrit Lexicon & Spaced Repetition (`梵語詞彙表`)**:
  - **1,750 unified lemmas** across U03–U16 with multi-scheme fuzzy search (**Devanāgarī, IAST, diacritic-free ASCII, Harvard-Kyoto `kRSNa`, and SLP1 `kfzRa`**), part-of-speech & unit filters, **722 native `.mp3` pronunciations** with `0.5x–1.25x` slow shadowing & loop player, SM-2 spaced-repetition grading, and **115 Sanskrit–Tibetan *Mahāvyutpatti* cross-links**.

### 2. Classical Literary Tibetan Track (`བོད་ཡིག་གསར་བཅད།`)
- **Tibetan Script, Paleography & Historical-to-Modern Reading Lab (`藏文字母與書體`)**:
  - Powered by **6 bundled Qomolangma Tibetan Unicode fonts** (`Uchen`, `Ume Betsu`, `Ume Tshugs ring`, `Khyug yig`, `Drutsa`, `Dunhuang`).
  - Features a 30-letter 6-script comparison table, **interactive Historical-to-Modern Tibetan Reading Decoder (`古今音折合與拼讀實驗室`)** covering the 4-tone system, root-letter detection, suffix umlaut/tone shifts, subjoined palatalization/retroflexion, `db-`/`zl-` exceptions, disyllabic sandhi (`前無變調・後無低調`, prenasal & `b-` coda transfer), searchable Initial & Rhyme correspondence tables, reading drills, 7-part syllable anatomy, Old Tibetan features, *bskungs yig* contractions, and calligraphic recognition quiz.
- **10 Classical Literary Tibetan Units (Separated from Old Tibetan)**:
  - **Classical Tibetan (8 Units)** — Joanna Bialek (*A Textbook in Classical Tibetan*, 2022), Michael Hahn, Yael Bentor (*A Classical Tibetan Reader*, 2013).
  - **Sanskrit–Tibetan Comparative Philology (2 Units)** — *Mahāvyutpatti* & *sGra sbyor bam po gnyis pa* grammatical translation correspondences.
- **Classical Tibetan Verb Conjugation Center (`動詞變位全表中心`)**:
  - Combines the complete **748 Inflected Tibetan Verbs table** (*Bod rgya tshig mdzod chen mo* / 《藏漢大辭典》 with Chinese glosses, high-frequency tags, and 6-font Unicode rendering), **7-Class Morphological Conjugation Rules** + 4 historical phonological derivation laws + **147 irregular verbs**, and Nathan W. Hill's **Verbinator 2000** (**1,383 Classical Tibetan verbs**).
- **Tibetan Core Lexicon, 4-Tier Disyllabic Words & Word-Family Studio (`詞庫與詞族工坊`)**:
  - **1,638 Common Tibetan Words** across 22 semantic/POS categories with Lhasa pronunciation cues and mask-to-test mode.
  - **3,177 Graded Disyllabic Tibetan Words** across 4 progressive tiers (`一級–四級`) in all 6 Qomolangma fonts.
  - **660 Cognate Word Families (Groups A–J)**, **247 Automated ↔ Causative Voice Pairs**, consonant affix functions (`s-`, `l-`, `r-`, `m-`, `ʼ-`, `b-`, `g-/d-`, `-s/-d`, `-n`, `-r`, `-g`), and the **10 Tibetan Particle Attachment Rules** (*Zhang Jichuan, Research on Tibetan Word Families*).

### 3. Old Literary Tibetan Track (`བོད་ཡིག་རྙིང་པ།` — Standalone Pillar)
- **20-Chapter Dedicated Old Literary Tibetan Course (Joanna Bialek, *Old Literary Tibetan*, Brill 2026)** — Completely separated from Classical Tibetan with its own Home pillar, 5-part syllabus, top navigation bar, and *Qomolangma-Dunhuang* default script:
  - **Part 1 (Ch. 1–2)**: Textual Study of the *Old Tibetan Annals* (`PT 1288`, `IOL Tib J 750`, `Or.8212/187`, `Dx 12851v`) & Morphological Annotation Conventions (`:`, `+`, `=`, `~`, `_`).
  - **Part 2A (Ch. 3–6)**: Text Grammar Methodology, Late Gupta / Siddhamātṛkā Script & pre-820s Alphabet Ordering, Orthography (*Table 68* 13-point OLT vs. CT contrast), Early Old Tibetan Phonology & Foreign Loanwords (*Table 82*).
  - **Part 2B (Ch. 7–11)**: Ten Word Classes & Honorific Classifiers, Clitic Morphonology (Sonorants vs. Obstruents & *da drag* conditioning), Non-syllabic Derivation (`s-`, `ɣ-`, circumfix `s—s`), Syllabic/Compound Derivations (`bag ma`), and Zero-Analytical `v1–v4` Verb Inflexion (*Table 148*).
  - **Part 2C (Ch. 12–16)**: Ten-Case NP Architecture & Event Nominalisation, Verb Families / Light Verbs / 4 True Compound Verbs, Simple Clauses & `re ma skan`, Five Valency-Changing Constructions (`ɣchal` ↔ `scol`), and Semantic-Role-to-GR Mapping Hierarchy.
  - **Part 2D (Ch. 17–20)**: Clause-Chaining Converbs & Nested Quotations (`=čes`), Subject- & Topic-Prominent Discourse (*Table 189*), Pragmatics (Honorification, Humiliation & `khram dmar po` vs. `khram skya`), and Imperial Lexicology (Phraseology, Demonyms, Titles/Offices, Kinterms & Appendices 1–2).

### 4. Spoken Lhasa Tibetan Track (`ཁ་སྐད།`)
- **15-Unit Sequential Spoken Curriculum (Samuels U1–U15 + Tournadre Supplements)** — Strictly following **Jonathan Samuels (*Colloquial Tibetan: The Complete Course for Beginners*, Routledge, 2014)** Units 1–15, enriched with **Nicolas Tournadre & Sangda Dorje (*Manual of Standard Tibetan*, Snow Lion, 2005)** (Lessons 1–35 & Appendix 1), 周季文《拉薩音》, and **Lauren Gawne & Nathan W. Hill (*Evidential Systems of Tibetan Languages*, 2017)**:
  - **Stage 1 (U1–U5)**: Pronunciation, Alphabet & Syllables → Greetings & *yin/red* Copulas + Anticipation Rule → Origins, Possessives, Numerals & Days → Existential Evidentials (*yod / ʼdug / yod red*) & Locations → Guesthouse Requests, Leave-taking & Comparatives.
  - **Stage 2 (U6–U10)**: Likes/Dislikes & *zhe drags* → Teahouse Banter, Ergative & Past Evidentials (*pa yin / song / pa red / bzhag*) → Telling Time, Imperfective/Future & Causal *tsang* → Food, Restaurants, *dgos* & Purposive *-gar* → Shopping, Bargaining, Excessive *-drags* & Habitual Aspect.
  - **Stage 3 (U11–U15)**: Health, Non-volitional Verbs & Egophoric Receptive *byung* → Travel, Modals (*thub / shes / chog*), Speculation & Conditionals → Reported Speech (*zer / za / lo*) & Relative Clauses (*-mkhan / -sa / -yag*) → Full Honorific System (*zhe sa*) & Humilifics (*zhu / phul*) → Perspective-Taking & Spoken (*kha skad*) ↔ Classical Literary (*yig skad*) Diglossia.
- **Spoken Tibetan Vocabulary, Flip Flashcards, 15-Unit Dialogues & Register Traps Studio (`詞卡・對話・避坑`)**:
  - **109 Curated Pure-Spoken & Honorific Vocabulary Items** mapped unit-by-unit to Samuels U1–U15, tagged by register (`純口語常用` / `口語敬語` / `口書共用`) with Lhasa pronunciation, EWTS Wylie, explicit Classical-only trap notes, and persistent flip-flashcard mastery tracking.
  - **15 Unit-Matched Situational Dialogue Tables** embedded directly inside each Samuels lesson and in the standalone Spoken Studio, with 1-click **Hide Chinese (遮中文練聽讀)** and **Hide Tibetan (遮藏文練口譯)** practice modes.
  - **26 High-Risk Spoken (`ཁ་སྐད`) vs. Classical Literary-Only (`ཡིག་སྐད`) Contrast Traps** plus a dedicated register-distinction notice inside the Classical Lexicon Studio so learners never accidentally speak Classical literary forms (*bdag, khyod, rnams, ci, shin tu, zas, glegs bam, yin no*) in everyday Lhasa conversation.

### 5. Tangut Philology & Grammar Track (`𗼇𗟲` · 西夏語)
- **3-Part, 12-Chapter Sequential Tangut Curriculum (`Ch. 1–12`)**:
  - **Part I — Preliminaries & Writing System (`Ch. 1–2`)**: Tangut historiography (1038–1502 CE), West Gyalrongic affiliation (*Lai, Gong, Gates & Jacques 2020*), 1036 script creation, Six Principles (*liushu*), native *Sea of Characters* (`《文海》`) 8-term component formulae (`A = f(B) + g(C)`), and Four-Corner / Cangjie Unicode lookup (`U+17000–U+18AFF`).
  - **Part II — Systematic Grammar (`Ch. 3–8`)**: Open-syllable phonology, **Xun Gong (2025)** HL/M tone-value reconstruction & R.21 `-aw`, 105 rimes & 4 cycles (tense `< *s-`, retroflex `< *r-`, uvularization), morphophonological valence alternations, "Black-headed" vs. "Red-faced" registers & Buddhist loanword strata, *Gruppenflexion* nominal morphology & 5 nominalizers, **14-Slot Tangut Verb Template (`-6` to `+7`)**, 13 directional prefixes & limited orientability, 4 negative prefixes & 14 modal verbs, **Ablaut Classes I–IV** (including Class III TAM alternation), hierarchical person agreement, applicative `𘃡/𗣬` (`𘙇𗋚𘃡`), SOV/OSV ergative & anti-ergative syntax, **Solonin's 11 Major Function Words**, constituent question particle `𘄢 ˑja¹` (*Ji Yue 2023*), and coordinate/adverbial/relative/quotative clause combination.
  - **Part III — Four-Genre Chrestomathy (`Ch. 9–12`)**: Leipzig-glossed primary readings with Modern Chinese translations across *Ars Grammatica* (`《番漢合時掌中珠》《文海》《同音》《五音切韻》`), *Tanguto-Sinica I* (Buddhist Jātaka *Hungry Tigress* & Chan *Platform Sūtra*), *Tanguto-Sinica II* (Secular *Leilin*《類林》, *Twelve Kingdoms*《十二國》, *Analects*《論語全解》, and *Tiansheng Code*), and *Tanguto-Tibetica* (Tantric *Vairocana* narrative, *Nāmasaṃgīti*, and Gsang phu scholasticism).
- **Interactive Tangut Script & 14-Slot Verb Studio (`西夏文與動詞工坊`)**:
  - **14-Slot Verb Template Inspector** (`-6/-5` Directionals → `-4` Interrogative/Negation → `-3/-2` Modal/TAME → `-1/0` Noun Incorporation & `ΣA/ΣB` Stem → `+1..+4` Applicative / Associated Motion / Causative / Necessitative → `+5..+7` Person Agreement / Future / Perfect-Inferential).
  - **Live Hierarchical Person-Agreement & A/B Stem Simulator** across `1SG/2SG/1PL/2PL/3 × 1SG/2SG/1PL/2PL/3/REFL`.
  - **222-Entry Curated Tangut Verb & Stem-Alternation Dictionary** (covering all 67 alternating verbs with dual Gong Hwang-cherng `GHC` and Xun Gong `GX` reconstructions, volitionality, directional prefixes, and Tibetan parallels) plus `《文海》` 8 positional terms and Four-Corner `0–9` lookup guide.

### 6. Philological Glossing & Export
- **Publication-Grade Leipzig Interlinear Gloss Blocks**: Aligned Devanāgarī / Tibetan / Tangut Unicode, IAST / EWTS / Gong-GX transliteration, morpheme-by-morpheme small-caps grammatical tags, and free translation, with 1-click copy to **LaTeX (`expex`)** and **Typst**.

### 7. Bilingual Textbook & Online Resources Reader (`教材閱讀器`)
- **Migrated Vyutpatti 3-Pane Academic Reader**: Resizable Library & multi-level Outline TOC sidebar with Scroll-Spy, 4-mode bilingual layout switcher (`上下雙語` / `左右對照` / `僅原文` / `僅譯文`), synchronized right-side Footnotes panel, personal paragraph notes & bookmarks, adjustable typography, focus mode, and `⌘K` diacritic-insensitive & Traditional/Simplified full-text search.
- **Original PDF + Split Side-by-Side Mode**: Import any local PDF / Markdown / TXT textbook (zero-token offline extraction via `unpdf`) and view extracted searchable text alongside the original PDF with page-synced jumping.
- **Curated Online Resources Built In**: Pre-loaded bilingual study guides and live embedded web previews for **Columbia Introductory Sanskrit** (43 lessons), **UBC Sanskrit Learning Tools** (18 lessons), **LearnSanskrit.org**, plus an open Tibetan & Buddhist philological directory (**DharmaMitra**, **BDRC**, **THL**, **Rangjung Yeshe Wiki**, **OTDO**, **Verbinator 2000**, **Lotsawa House**) and high-resolution grammar wall charts.

---

## Quick Start (Local-First macOS App)

```bash
git clone https://github.com/LeonieGUO/prakriya.git ~/Prakriya
cd ~/Prakriya
npm --prefix client install
npm --prefix server install
npm run build
python3 install_macos_app.py
python3 start_prakriya.py
```

- **Automatic Updates on Launch & In-App 1-Click Update**: Every time you double-click **`~/Desktop/Prakriyā.app`** (or run `python3 start_prakriya.py`), it detects macOS system proxies, clears platform-generated lockfile diffs safely, pulls updates from `origin/main`, installs updated dependencies, rebuilds if needed, and opens `http://127.0.0.1:3199`. You can also click the update button in the top navigation bar at any time to update directly in-app.
- **Strict Local-First Design**: Runs exclusively on `http://127.0.0.1:3199` with offline-bundled fonts, audio (`.woff2` & `.mp3`), Chandas meter definitions, Sanscript transliteration, and DCS/UD corpus datasets.
- **Native macOS Desktop App**: `install_macos_app.py` builds **`~/Desktop/Prakriyā.app`** via `osacompile` with the custom emblem while keeping the repository tucked inside `~/Prakriya`.
- **Persistent Local Progress**: SRS review schedules, completed lessons, script display mode, and theme preferences are stored in `data/prakriya_state.json` (gitignored and preserved across updates).

---

## Acknowledgements / 致謝

Prakriyā stands on the shoulders of the open-source Sanskrit, Tibetan, and digital philology community. We gratefully acknowledge and thank the authors, scholars, and maintainers of the following open-source projects, corpora, educational tools, and font families:

### Sanskrit Corpora, Treebanks & Philological Tools
- **[Digital Corpus of Sanskrit (DCS) — `OliverHellwig/sanskrit`](https://github.com/OliverHellwig/sanskrit)** (Oliver Hellwig) — Gold-standard sandhi-split, lemmatized, and morphologically tagged CoNLL-U Sanskrit corpus powering our Buddhist and classical corpus readings (*Abhidharmakośa*, *Aṣṭasāhasrikā*, *Avadānaśataka*).
- **[Universal Dependencies Classical Sanskrit — `UniversalDependencies/UD_Sanskrit-UFAL`](https://github.com/UniversalDependencies/UD_Sanskrit-UFAL)** (Charles University, UFAL) — CoNLL-U dependency syntax treebank of the *Pañcatantra*, enabling interactive syntactic head & relation inspection.
- **[Universal Dependencies Vedic Sanskrit — `UniversalDependencies/UD_Sanskrit-Vedic`](https://github.com/UniversalDependencies/UD_Sanskrit-Vedic)** (Oliver Hellwig, Salvatore Scarlata, Elia Ackermann, Paul Widmer) — Vedic prose and verse dependency treebank in CoNLL-U format.
- **[IE-CoR — Indo-European Cognate Relationships (`lexibank/iecor`)](https://github.com/lexibank/iecor)** (Paul Heggarty, Cormac Anderson, Matthew Scarborough et al., Max Planck Institute for Evolutionary Anthropology, [iecor.clld.org](https://iecor.clld.org/), CC BY 4.0; *Science* 2023 & *Scientific Data* 2025, DOI `10.1038/s41597-025-05445-3`) — Peer-reviewed open-source CLDF database of 160 Indo-European languages and 170 core concepts powering Prakriyā's offline Vedic–PIE comparative cognate explorer and Sanskrit lexicon cross-links.
- **[PROIEL Treebank (`proiel/proiel-treebank`)](https://github.com/proiel/proiel-treebank)** (University of Oslo) & **[UT Austin LRC Indo-European Lexicon / EIEOL](https://lrc.la.utexas.edu/lex)** — Referenced open-source comparative syntax and Pokorny PIE root resources.
- **[Vāgdhenu (`prathoshap/vagdhenu`)](https://github.com/prathoshap/vagdhenu)** (Prof. Prathosh, Indian Institute of Science, Bengaluru, `Apache-2.0`) & **[IndicF5 (`ai4bharat/IndicF5`)](https://huggingface.co/ai4bharat/IndicF5)** (`MIT`) — Authentic Classical Sanskrit Paṇḍit neural speech synthesis (DiT + BigVGAN-v2) used via Apple Silicon MLX to pre-generate Prakriyā's offline Mātrā, *Saṃyuktākṣara*, and Classical Sanskrit word pronunciation pack.
- **[VoxFigura (`Nephelium/VoxFigura`)](https://github.com/Nephelium/VoxFigura)** (`GPL-3.0-or-later`) — Inspiration for physical vocal-tract articulatory pedagogy; linked externally for learners seeking full 3D VocalTractLab acoustic synthesis while Prakriyā's built-in SVG vocal-tract visualizer remains 100% original MIT code.
- **[Chandojñānam (`hrishikeshrt/chanda`)](https://github.com/hrishikeshrt/chanda)** (Hrishikesh Terdalkar) — Comprehensive open-source Sanskrit meter (*Chandas*) dataset (190+ classical *Samavṛtta* & *Ardhasamavṛtta* meters) and Piṅgala prosodic analysis framework.
- **[Sanscript.js (`indic-transliteration/sanscript.js`)](https://github.com/indic-transliteration/sanscript.js)** (Arun Prasad, Vishvas Vasuki & the Indic Transliteration community) — Offline multi-script Sanskrit and Indic transliteration engine powering live conversion and Harvard-Kyoto / SLP1 lexicon search.
- **[Aksharamukha (`virtualvinodh/aksharamukha`)](https://github.com/virtualvinodh/aksharamukha)** (Vinodh Rajan) — Script conversion platform covering 120+ Indic and Buddhist paleographic scripts (Siddham, Rañjanā/Lantsa, Brāhmī, Grantha, Śāradā, Newa, Tibetan).

### Open Educational & Lexicographical Resources
- **[UBC Sanskrit Learning Tools](https://ubcsanskrit.ca/)** (Prof. Adheesh Sathaye, University of British Columbia) — 46 native Devanāgarī vowel and consonant pronunciation recordings and open pedagogical design.
- **[Introductory Sanskrit (Columbia University)](https://www.introductory-sanskrit.com/)** — Inspiration for clean, student-first syllabus progression and interactive paradigm tables.
- **[Vr̥ddhi-Dēvanāgarī Flashcard Dataset](https://github.com/ambuda-org)** — 471 Devanāgarī independent vowel, *mātrā*, and conjunct (*saṃyuktākṣara*) IPA cards.
- **[Verbinator 2000](https://github.com/tibetan-nlp)** (Nathan W. Hill, *A Lexicon of Tibetan Verb Stems as Reported by the Grammatical Tradition*) — 1,383 Classical Tibetan verb stems, volitionality classifications, and syntactic frames.

### Open-Source Typography & Software Stack
- **Tangut N4694 Unicode Font (`Tangut_N4694_V17.woff2`)** — Comprehensive Unicode Tangut (`U+17000–U+18AFF`) typeface rendering all Tangut characters, paradigms, and Leipzig interlinear glosses offline.
- **Qomolangma Tibetan Unicode Font Suite (珠穆朗瑪藏文字體系列)** — *Uchen*, *Ume Betsu*, *Ume Tshugs ring*, *Khyug yig*, *Drutsa*, and *Dunhuang* Unicode typefaces enabling 6-script Tibetan paleography comparison.
- **[Tiro Devanagari Sanskrit](https://github.com/TiroTypeworks/Indigo)** (Tiro Typeworks) & **[Charis SIL](https://software.sil.org/charis/)** (SIL International) — High-legibility scholarly Devanāgarī and IAST/IPA serif fonts.
- **Open-Source Web Toolchain** — [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/), [Tailwind CSS](https://tailwindcss.com/), [Express](https://expressjs.com/), [Lucide Icons](https://lucide.dev/), and the [Leipzig Glossing Rules](https://www.eva.mpg.de/lingua/resources/glossing-rules.php) (`LaTeX expex` & `Typst`).
