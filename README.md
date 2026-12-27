# Prakriyā · प्रक्रिया

> **Prakriyā — Local-First Interactive Learning Workbench for Sanskrit, Tibetan, Tangut & Chinese Historical Phonology**  
> A self-contained desktop study platform (`client/` + `server/` Node.js app) combining structured step-by-step curricula across six classical and modern Asian philological tracks, neural & native audio recordings, interactive morphology & sandhi labs, prosodic meter analysis, corpus dependency treebanks, Indo-European comparative tools, Leipzig Interlinear Gloss export (`LaTeX expex` & `Typst`), a 6-font Tibetan paleography suite, a 14-slot Tangut verb template studio, and a Middle-to-Modern Chinese historical phonology sound-change lab.

---

## Core Architecture & Navigation (v2.12.0)

- **Six Dedicated Learning Pillars + Bilingual Document Reader + Online Resource Directory**:
  1. **Sanskrit (`संस्कृतम्`, 7-Step Script Bootcamp + 16 Core Units)** — Linear 23-step progression from Devanāgarī phonology, *mātrā* signs, and conjuncts (*saṃyuktākṣara*) to classical grammar, sandhi, compounds (*samāsa*), verbal morphology, meter (*chandas*), and treebank-backed readings.
  2. **Classical Literary Tibetan (`བོད་ཡིག་གསར་བཅད།`, Script Studio + 10 Units)** — Dedicated to post-reform Classical Literary & Buddhist Tibetan (8 grammar & reading units) plus Sanskrit–Tibetan Comparative Philology (2 units), paired with 6-script paleography, a historical-to-modern reading decoder, a verb conjugation center, and a lexicon & word-family studio.
  3. **Old Literary Tibetan (`བོད་ཡིག་རྙིང་པ།`, 20 Units)** — Standalone pre-reform Dunhuang & Imperial Tibetan track defaulting to *Qomolangma-Dunhuang* script, covering manuscript paleography, archaic orthography (*da drag*, inverted *gi gu*), non-syllabic derivation, verbal stem inflection, clause chaining, pragmatics, and annotated *Old Tibetan Annals* (`PT 1288`, `IOL Tib J 750`, `Or.8212/187`, `Dx 12851v`) readings.
  4. **Spoken Lhasa Tibetan (`ཁ་སྐད།`, 15 Units)** — Sequential modern colloquial curriculum focused on Lhasa tone & pronunciation rules, copular and existential evidentiality (*yin / red / yod / ʼdug / yod red*), past/imperfective evidential auxiliaries, honorifics (*zhe sa*), situational dialogues, flip flashcards, and spoken-vs-literary register contrasts.
  5. **Tangut (`𗼇𗟲`, 12 Units in 3 Parts)** — Standalone West Gyalrongic philological pillar progressing from historiography, script composition, and open-syllable phonology to nominal/verbal morphology, syntax, clause combination, and four-genre primary readings — powered by an offline **Tangut N4694** font and an interactive **14-Slot Verb Template & Curated Verb Studio**.
  6. **Chinese Historical Phonology (`切韻・廣韻`, 12 Units)** — Standalone diachronic phonology track progressing from *fanqie* spelling, four tones, 36 traditional initials, and *Yunjing*/*Qiyinlüe* rime tables through the *Guangyun* 37-initial / 206-rime (*chongniu*) system, Middle-to-Mandarin sound-change laws, Old Chinese 30 rime groups & consonant clusters, to Early Mandarin *Zhongyuan Yinyun* and Ming–Qing rime culture — paired with an interactive **Sound-Change Simulator & 206-Rime Studio**.
- **Learner-First Interface & Academic Ergonomics**:
  - **Context-Separated Navigation** tailored to each language pillar, with in-app **Back / Forward (`←` / `→`)** history navigation and sticky floating bottom 1-click **"Next Step →"** bars.
  - **Persistent Local Progress & Study State**: Per-unit completion tracking, progress bars, SM-2 spaced-repetition schedules, script toggles, and reading theme preferences stored locally in `data/prakriya_state.json`.
  - **Global Sanskrit Script Display Toggle** (`Both` / `Devanāgarī` / `IAST`), **3 Reading Themes** (**Obsidian Manuscript** default, **Sepia**, and **Ivory**), and **in-app 1-click GitHub Auto-Update** (`GET /api/update-check` & `POST /api/update`).

---

## Feature Overview

### 1. Sanskrit (`संस्कृतम्`)
- **Devanāgarī Script, Phonology & Transliteration**:
  - **46 Native Pronunciation Recordings + 152 Offline Classical Sanskrit Neural Audio Clips + Local TTS Fallback**: Covers 13 *Svara* vowels, 33 *Vyañjana* consonants, all 91 *Mātrā* combinations, 19 *Saṃyuktākṣara* conjuncts and example words, 12 word-decoder drills, and 722 lexicon headword recordings with `0.5x–1.25x` slow shadowing and loop playback.
  - **Interactive Articulatory Vocal-Tract Visualizer**: Original midsagittal SVG illustrating live tongue posture, *sthāna* contact zones, nasal velum opening, glottal voicing, and aspiration burst.
  - **471 Devanāgarī IPA Flashcards** (independent vowels, inherent-*a* syllables, *mātrā* signs, *repha*, *rakāra*, nasal stops, and conjuncts) with self-test reveal mode, quiz, and printable handwriting practice sheet.
  - **Offline Multi-Script Transliterator**: Live automatic-detection conversion across Devanāgarī, IAST, ISO-15919, Harvard-Kyoto, SLP1, ITRANS, Velthuis, WX, Tibetan mantra script, Siddham, Brāhmī, Grantha, Śāradā, Newa, and modern Indic scripts, plus external Aksharamukha links.
- **23-Step Linear Curriculum (7-Stage Script Bootcamp → 16 Core Units)**:
  - Structured across four stages (*Sound & Script* → *Elementary Grammar* → *Intermediate Morphology & Samāsa* → *Advanced Tenses & Readings*), with 6 focused tabs per unit (*Overview*, *Phonetics & Sandhi*, *Grammar & Paradigms*, *Lesson Glossary*, *Readings & Recitations*, *Exercises*) and unit-matched treebank readings & drills.
- **Grammar Reference, Interactive Sandhi Lab, Chandas Prosody & Comparative Labs**:
  - **9 Interactive Nominal & Verbal Paradigm Tables** (click any inflected form to inspect stem + ending segmentation) & **Interactive Color-Coded Sandhi Lab** (8 × 7 vowel sandhi matrix, live visarga/consonant combiner, self-test mask mode, bidirectional Forward Merge / Reverse *Padaccheda* quiz, and *Simple → Guṇa → Vṛddhi → Yaṇ* gradation ladder).
  - **Sanskrit Prosody & Meter Analyzer**: Identifies **190+ *Samavṛtta* & *Ardhasamavṛtta* meters** plus *Anuṣṭubh/Śloka*, *Upajāti*, and *Āryā*, computing per-syllable *Laghu* (`⏑`) / *Guru* (`—`) weights and Piṅgala *gaṇas*.
  - **Corpus & Dependency Syntax Treebank Explorer**: Interactive CoNLL-U viewer covering classical Buddhist texts (*Abhidharmakośa*, *Aṣṭasāhasrikā*, *Avadānaśataka*), *Pañcatantra*, and Vedic prose/verse, with clickable lemma, morphological feature, and dependency head inspection.
  - **Indo-European Historical-Comparative Lab (IE-CoR v1.1)**: Offline explorer of **167 Early Vedic core lexemes**, **136 reconstructed PIE roots**, cognates across **10 Indo-European branches**, a PIE → Proto-Indo-Iranian → Vedic sound-law derivation simulator, cognate quiz, and **81 direct lexicon cross-links**.
- **Unified Sanskrit Lexicon & SRS**: **1,750 lemmas** with multi-scheme fuzzy search (Devanāgarī, IAST, ASCII, Harvard-Kyoto, SLP1), POS/unit filters, SM-2 review scheduling, and **115 Sanskrit–Tibetan *Mahāvyutpatti* cross-links**.

### 2. Classical Literary Tibetan (`བོད་ཡིག་གསར་བཅད།`)
- **6-Font Paleography & Historical-to-Modern Reading Lab**:
  - Bundled **Qomolangma Tibetan Unicode fonts** (*Uchen*, *Ume Betsu*, *Ume Tshugs ring*, *Khyug yig*, *Drutsa*, *Dunhuang*) with a 30-letter 6-script comparison matrix, 7-part syllable anatomy, *bskungs yig* contractions, calligraphic quiz, and an interactive **Historical-to-Modern Tibetan Reading Decoder** (4-tone system, root-letter detection, suffix umlaut/tone shifts, subjoined palatalization/retroflexion, `db-`/`zl-` exceptions, and disyllabic sandhi).
- **10 Literary & Comparative Units**: 8 Classical Literary Tibetan grammar/reading units + 2 Sanskrit–Tibetan Translation Philology units (*Mahāvyutpatti* & *sGra sbyor bam po gnyis pa* correspondences).
- **Tibetan Verb Conjugation Center**: Combines a **748-verb inflected table**, 7-class morphological rules & 147 irregular verb patterns, and **1,383 Classical Tibetan verbs** with stem, volitionality, and syntactic frame filtering.
- **Lexicon, 4-Tier Disyllabic Words & Word-Family Studio**: **1,638 core words** across 22 categories, **3,177 graded disyllabic words** across 4 tiers in all 6 scripts, **660 cognate word families**, **247 automated ↔ causative voice pairs**, affix summaries, and the 10 particle attachment rules.

### 3. Old Literary Tibetan (`བོད་ཡིག་རྙིང་པ།`)
- **20-Unit Pre-Reform Dunhuang & Imperial Tibetan Curriculum**:
  - Completely separated from Classical Literary Tibetan with *Qomolangma-Dunhuang* default typography across 5 progressive modules: *Old Tibetan Annals* textual structure & morphological annotation conventions (`:`, `+`, `=`, `~`, `_`) → script origins, archaic orthography & Early Old Tibetan phonology → word classes, clitic morphonology, non-syllabic derivation (`s-`, `ɣ-`, `s—s`) & four-stem verb inflection → ten-case NP syntax, light/compound verbs, valency-changing constructions & semantic-role mapping → clause chaining, topic/subject discourse, honorification pragmatics & imperial lexicology.

### 4. Spoken Lhasa Tibetan (`ཁ་སྐད།`)
- **15-Unit Sequential Colloquial Curriculum**:
  - Progresses across three stages: pronunciation, greetings, copulas (*yin / red*) & existential evidentials (*yod / ʼdug / yod red*) → likes/dislikes, past evidentials (*pa yin / song / pa red / bzhag*), time, dining & shopping → health, non-volitional *byung*, modals, conditionals, reported speech (*zer / za / lo*), full honorifics (*zhe sa*), and spoken (*kha skad*) vs. classical literary (*yig skad*) diglossia.
- **Spoken Vocabulary, Flip Flashcards, Situational Dialogues & Register Studio**:
  - **109 curated spoken & honorific vocabulary cards** with register tags and persistent mastery tracking, **15 unit-matched situational dialogues** with hide-Chinese and hide-Tibetan practice toggles, and **26 spoken-vs-literary register traps**.

### 5. Tangut (`𗼇𗟲` · 西夏語)
- **3-Part, 12-Unit Systematic Tangut Curriculum**:
  - **Part I — Preliminaries & Writing System (Units 1–2)**: Historiography (1038–1502 CE), West Gyalrongic affiliation, 1036 script creation, Six Principles (*liushu*) structural analysis, native *Sea of Characters* (`《文海》`) 8-term component formulae (`A = f(B) + g(C)`), and Four-Corner / Unicode (`U+17000–U+18AFF`) lookup.
  - **Part II — Systematic Grammar (Units 3–8)**: Open-syllable phonology, tone values (HL / M), 105 rimes & 4 cycles (tense `< *s-`, retroflex `< *r-`, uvularization), morphophonological valence alternations, "Black-headed" vs. "Red-faced" registers & loanword strata, *Gruppenflexion* nominal morphology, inclusive/exclusive pronouns & 5 nominalizers, **14-Slot Tangut Verb Template (`-6` to `+7`)**, 13 directional prefixes & orientability, 4 negative prefixes & modal verbs, **Ablaut Classes I–IV** (including Class III TAM alternation), hierarchical person agreement, applicative `𘃡/𗣬`, SOV/OSV ergative & anti-ergative syntax, core function words & constituent question particle `𘄢`, and clause combination.
  - **Part III — Four-Genre Chrestomathy (Units 9–12)**: Leipzig-glossed primary readings with Modern Chinese translations spanning native philological works (`《番漢合時掌中珠》《文海》《同音》《五音切韻》`), Sinic Buddhist narratives & Chan dialogues, secular classics (`《類林》《十二國》《論語全解》` & legal codes), and Tibetan-origin Tantric & scholastic Buddhist translations.
- **Interactive Tangut Script & 14-Slot Verb Studio**:
  - **14-Slot Verb Template Inspector** (`-6/-5` Directionals → `-4` Interrogative/Negation → `-3/-2` Modal/TAME → `-1/0` Noun Incorporation & `ΣA/ΣB` Stem → `+1..+4` Applicative / Associated Motion / Causative / Necessitative → `+5..+7` Person Agreement / Future / Perfect-Inferential).
  - **Live Hierarchical Person-Agreement & A/B Stem Simulator** across `1SG/2SG/1PL/2PL/3 × 1SG/2SG/1PL/2PL/3/REFL`.
  - **222-Entry Curated Tangut Verb & Stem-Alternation Dictionary** (including all 67 alternating verbs with dual phonetic reconstructions, volitionality, directional prefixes, and Tibetan parallels) plus `《文海》` 8 positional terms and a Four-Corner `0–9` lookup guide.

### 6. Chinese Historical Phonology (`切韻・廣韻` · 漢語音韻學)
- **12-Unit Diachronic Chinese Phonology Curriculum**:
  - **Foundations (Units 1–3)**: Periodization & evidence of sound change (rhymes, *xiesheng* series, dialects, Sino-Xenic readings, historical transcriptions), *fanqie* mechanics, Yongming four tones, *Qieyun*/*Guangyun* 206-rime exclusive/shared usage, 36 traditional initials, and *Yunjing*/*Qiyinlüe* 43-turn rime tables.
  - **Middle Chinese *Guangyun* System (Units 4–5)**: Nature of the *Qieyun* diasystem, *fanqie* chaining (*xilian*), 37 Middle Chinese initials with IPA values, 61 rime series across 16 *she* (*Grades I–IV* laws), *chongniu* (重紐 A vs. B), and Tang tone values.
  - **Middle Chinese → Modern Mandarin Evolution (Units 6–8)**: Devoicing (*ping* aspirated vs. *ze* unaspirated), labiodentalization, retroflex & palatal mergers (*jiantuan* merger), coda mergers (`-p/-t/-k` loss, `-m > -n`), literary/colloquial entering-tone doublets, tone splits, voiced-rising shift, and entering-tone redistribution.
  - **Old Chinese & Early Mandarin (Units 9–12)**: Historical progression from 10 to 30 Old Chinese rime groups (*yin–yang–ru* correspondences), tonogenesis (`*-s` / `*-ʔ`), Old Chinese initials, `*-r-` medial & `*Cl-` / `*sC-` clusters, 1324 *Zhongyuan Yinyun* 20 initials & 19 rime groups, Yuan drama rhyming, and Ming–Qing phonetic encounters.
- **Interactive Chinese Historical Phonology Studio (`漢語音韻互動工坊`)**:
  - **Live Middle Chinese → Modern Mandarin Sound-Change Simulator**: Combine any of the 37 Middle Chinese initials × Open/Closed (*kaihe*) × Grades I–IV × Four Tones to derive the modern Mandarin reflex, four-*hu* medial class, and exact sound-change rules, alongside interactive *fanqie* practice cards.
  - **Searchable *Guangyun* 206-Rime Table**: Complete 61 rime series aligned across *Ping*, *Shang*, *Qu*, and *Ru* tones with *she* filters and exclusive (`獨用`) vs. shared (`同用`) usage tags, plus the **Old Chinese 30-Group Matrix**.

### 7. Philological Glossing, Local Document Reader & Online Resource Directory
- **Online Philological Resource Directory (`梵學、藏學及佛教學在線資源導航`, 59 Sites across 8 Categories)**:
  - Structured, searchable directory of 59 curated scholarly websites across **Dictionaries** (Cologne Sanskrit Lexicon, Gandhari.org, CPD, DSAL Apte, Nitartha, Yalasoo, Ogihara, Rangjung Yeshe, DharmaMitra), **Texts & Corpora** (Ancient Buddhist Texts, SuttaCentral, UiO Bibliotheca Polyglotta, GRETIL, TITUS, DCS, CBETA, SAT, Jiaxing & Koryo Canons, BDRC, DSBC, 84000, rKTs, Adarshah), **Manuscripts** (Tokyo, Cambridge, PKU, OTDO), **Himalayan Art** (DataThangka, HAR), **Input/Parsing/Meter Tools** (PKU IME, Abkai, INRIA Heritage Reader & Grammar, Sanskrit Metres, Aksharamukha), **History of Indology** (*Persons of Indian Studies*), **Buddhist Studies** (DILA Glossaries, DDB, ITLR, Tokyo Abhidharma/Yogācāra Database, PKU FDict, Budaedu), and **Portals & Open Courses** (Tools for Buddhist Studies, Columbia, UBC, IE-CoR).
  - Supports instant fuzzy search, category & language-tag filtering, persistent starred favorites, modern HTTPS canonical links with legacy fallback, and 1-click jumps to Prakriyā's offline equivalents.
- **Publication-Grade Leipzig Interlinear Gloss Blocks**: Word-aligned Devanāgarī, Tibetan, and Tangut Unicode with transliteration/phonetic transcription, small-caps grammatical tags, and Modern Chinese free translations, with 1-click export to **LaTeX (`expex`)** and **Typst**.
- **3-Pane Bilingual Document Reader**: Resizable library & multi-level outline TOC with Scroll-Spy, 4-mode bilingual layout switcher, synchronized footnotes, personal notes & bookmarks, offline local PDF / Markdown / TXT import (`unpdf`) with original-PDF split view, `⌘K` diacritic- and script-insensitive full-text search, and open online philological directories.

---

## Quick Start (Local-First Desktop App)

```bash
git clone https://github.com/LeonieGUO/prakriya.git ~/Prakriya
cd ~/Prakriya
npm --prefix client install
npm --prefix server install
npm run build
python3 install_macos_app.py
python3 start_prakriya.py
```

- **Strict Local-First Design**: Runs exclusively on `http://127.0.0.1:3199` with offline-bundled fonts (`.woff2`), audio (`.mp3`), prosody tables, transliteration engines, and corpus datasets.
- **Native macOS Launcher**: `install_macos_app.py` builds `~/Desktop/Prakriyā.app`, which automatically checks updates, rebuilds if needed, and opens the local workbench.
- **Persistent Local Progress**: User study state and imported local documents remain strictly on disk under `data/` (gitignored).

---

## Acknowledgements (Open-Source Projects, Corpora & Fonts)

Prakriyā builds upon the open-source digital philology, linguistics, and typography community:

### Open-Source Corpora, Treebanks & Tools
- **[Digital Corpus of Sanskrit (DCS) — `OliverHellwig/sanskrit`](https://github.com/OliverHellwig/sanskrit)** — Sandhi-split, lemmatized, and morphologically tagged CoNLL-U Sanskrit corpus.
- **[Universal Dependencies Sanskrit — `UD_Sanskrit-UFAL`](https://github.com/UniversalDependencies/UD_Sanskrit-UFAL)** & **[`UD_Sanskrit-Vedic`](https://github.com/UniversalDependencies/UD_Sanskrit-Vedic)** — Classical and Vedic Sanskrit dependency syntax treebanks in CoNLL-U format.
- **[IE-CoR — Indo-European Cognate Relationships (`lexibank/iecor`)](https://github.com/lexibank/iecor)** (CC BY 4.0, [iecor.clld.org](https://iecor.clld.org/)) — Open-source CLDF comparative database powering the offline Vedic–PIE cognate lab.
- **[Vāgdhenu (`prathoshap/vagdhenu`)](https://github.com/prathoshap/vagdhenu)** (`Apache-2.0`) & **[IndicF5 (`ai4bharat/IndicF5`)](https://huggingface.co/ai4bharat/IndicF5)** (`MIT`) — Open-source Classical Sanskrit neural speech synthesis used to pre-generate offline syllable and conjunct audio clips.
- **[VoxFigura (`Nephelium/VoxFigura`)](https://github.com/Nephelium/VoxFigura)** (`GPL-3.0-or-later`) — Linked external 3D VocalTractLab tool for physical acoustic experimentation.
- **[Chandojñānam (`hrishikeshrt/chanda`)](https://github.com/hrishikeshrt/chanda)** — Open-source Sanskrit meter (*Chandas*) dataset and prosodic analysis framework.
- **[Sanscript.js (`indic-transliteration/sanscript.js`)](https://github.com/indic-transliteration/sanscript.js)** & **[Aksharamukha (`virtualvinodh/aksharamukha`)](https://github.com/virtualvinodh/aksharamukha)** — Multi-script Indic transliteration engines.

### Open Educational & Lexicographical Datasets
- **[UBC Sanskrit Learning Tools](https://ubcsanskrit.ca/)** — Open-access Devanāgarī vowel and consonant pronunciation audio recordings.
- **[Introductory Sanskrit (Columbia University)](https://www.introductory-sanskrit.com/)** — Open online Sanskrit educational resource.
- **[Vr̥ddhi-Dēvanāgarī Flashcard Dataset](https://github.com/ambuda-org)** — Open-source Devanāgarī syllable and conjunct IPA card dataset.
- **[Verbinator 2000](https://github.com/tibetan-nlp)** — Open-access Classical Tibetan verb stem lexicon.

### Open-Source Fonts & Software Stack
- **Tangut N4694 Unicode Font (`Tangut_N4694_V17.woff2`)** — Offline Unicode Tangut (`U+17000–U+18AFF`) typeface.
- **Qomolangma Tibetan Unicode Font Suite** — Six calligraphic Tibetan Unicode typefaces (*Uchen*, *Ume Betsu*, *Ume Tshugs ring*, *Khyug yig*, *Drutsa*, *Dunhuang*).
- **[Tiro Devanagari Sanskrit](https://github.com/TiroTypeworks/Indigo)** & **[Charis SIL](https://software.sil.org/charis/)** — Scholarly Devanāgarī and IAST/IPA serif fonts.
- **Web & Philology Stack** — [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/), [Tailwind CSS](https://tailwindcss.com/), [Express](https://expressjs.com/), [Lucide Icons](https://lucide.dev/), and the [Leipzig Glossing Rules](https://www.eva.mpg.de/lingua/resources/glossing-rules.php).
