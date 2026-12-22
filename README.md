# Prakriyā · प्रक्रिया

> **Prakriyā — Interactive Sanskrit & Tibetan Philological Learning Platform for beginners**  
> Local-first desktop study platform (`client/` + `server/` Node.js app) combining structured, Columbia/UBC-inspired step-by-step syllabi, native audio recordings, interactive paradigms, Leipzig Interlinear Gloss export (`LaTeX expex` & `Typst`), and a 6-font Tibetan paleography suite.

## Core Architecture & Navigation (v1.5.0)

- **Three Dedicated Learning Spaces on the Home Page**:
  1. **Sanskrit (`संस्कृतम्`, 16 Units)** — Sequential 4-stage curriculum from phonology & script to classical readings, now integrated with **DCS**, **Universal Dependencies**, **Chandojñānam**, and **Sanscript / Aksharamukha**.
  2. **Literary Tibetan (`བོད་ཡིག`, Script Studio + 14 Units)** — Multi-script paleography (*Uchen*, *Ume*, *Khyug yig*), Classical Tibetan, Old Literary Tibetan, Sanskrit–Tibetan Philological Bridge, and the Verbinator 2000 verb engine.
  3. **Spoken Lhasa Tibetan (`ཁ་སྐད།`, 5 Units)** — Dedicated spoken track covering tone generation, evidential copulas, tense-aspect auxiliaries, honorifics (*zhe sa*), and spoken ↔ literary translation.
- **Learner-First Interface & Study Ergonomics**:
  - **Context-Separated Navigation** that adapts to the active language pillar, paired with **in-app Back / Forward (`←` / `→`) page history buttons**.
  - **Per-Lesson Completion Tracking & Progress Bars** across all tracks, automatically saved to local disk (`data/prakriya_state.json`) alongside SM-2 flashcard schedules and user preferences.
  - **Global Sanskrit Script Display Toggle** (`Both` / `Devanāgarī` / `IAST`), **3 Reading Themes** (**Obsidian Manuscript** default, **Sepia**, and **Ivory**), and **in-app 1-click GitHub Auto-Update** (`GET /api/update-check` & `POST /api/update`).

## Complete Feature Overview

### 1. Sanskrit Learning Track (`संस्कृतम्`)
- **Devanāgarī Sound, Script & Multi-Script Transliteration Lab**:
  - **46 Native Devanāgarī Pronunciation MP3s** (13 *Svara* vowels + 33 *Vyañjana* consonants, recorded by Prof. Adheesh Sathaye, UBC Sanskrit Learning Tools), playable offline across the clickable vowel chart, Pāṇinian 5-*Sthāna* × *Prayatna* consonant matrix, card explorer, and blind recognition quiz.
  - **471 Vr̥ddhi-Dēvanāgarī IPA Flashcards** covering independent vowels, inherent-*a* syllables, *mātrā* signs, *Repha*, *Rakāra*, nasal stops, and double-consonant conjuncts — with self-test hide/reveal mode, seeded blind quiz, and downloadable handwriting practice PDF.
  - **Offline Multi-Script Transliterator (`indic-transliteration/sanscript.js`) & Paleographic Deep-Links (`virtualvinodh/aksharamukha`)**: Live offline conversion across Devanāgarī, IAST, ISO-15919, Harvard-Kyoto, SLP1, ITRANS, Velthuis, WX, Tibetan Mantra script, Siddham, Brāhmī, Grantha, Śāradā, Newa, and modern Indic regional scripts, plus 1-click Aksharamukha links for 120+ scripts (including Rañjanā/Lantsa and Siddham web-font rendering).
- **16-Unit Sequential Sanskrit Curriculum (U01–U16)**:
  - Synthesizes Walter Maurer (*The Sanskrit Language*), Robert & Sally Goldman (*Devavāṇīpraveśikā*), Medhā Michika (*Arsha Vidya Gurukulam*), McComas Taylor (*Little Red Book*), 葉少勇《梵語寶典》, UBC Sanskrit Learning Tools, and Columbia Introductory Sanskrit.
  - Organized into 4 progressive stages (*Sound & Script* → *Elementary Grammar* → *Intermediate Morphology & Samāsa* → *Advanced Tenses & Readings*) with 6 structured tabs per lesson (*Overview*, *Phonetics & Sandhi*, *Grammar & Paradigms*, *Lesson Glossary*, *Readings & Recitations*, *Exercises* + optional collapsible **J. S. Speijer *Sanskrit Syntax*** deep-dives), unit-matched **DCS & UD treebank sentences** embedded directly in *Readings*, an embedded interactive **Chandas Meter Lab** inside Lesson 16, direct syllabus sub-links, and Prev/Next lesson navigation.
- **Reference Tables, Chandas Prosody & Corpus Treebank Hub (`語法總表`)**:
  - **9 Interactive Nominal & Verbal Paradigm Tables** (click any inflected form to inspect stem + ending decomposition) & **18 Filterable Sandhi Rules** (*Vowel*, *Visarga*, *Retroflexion*, *Consonant*) + *Simple → Guṇa → Vṛddhi* gradation chart.
  - **Chandas Sanskrit Meter Analyzer (`hrishikeshrt/chanda` / Chandojñānam)**: Offline Piṅgala prosodic scanner supporting **190+ official Samavṛtta & Ardhasamavṛtta meters** plus *Anuṣṭubh/Śloka* (*Pathyā* & *Vipulā*), *Upajāti*, and *Āryā* (*Mātrāvṛtta*). Accepts Devanāgarī, IAST, HK, or SLP1 input, splits syllables (*akṣaras*), computes *Laghu* (`⏑`) / *Guru* (`—`) weights with per-syllable rule explanations, derives Piṅgala *Gaṇas*, and includes a searchable catalog of 190+ meters.
  - **DCS Gold Corpus & Universal Dependencies Syntax Treebank (`OliverHellwig/sanskrit`, `UniversalDependencies/UD_Sanskrit-UFAL`, `UniversalDependencies/UD_Sanskrit-Vedic`)**: Interactive CoNLL-U explorer covering *Abhidharmakośa*, *Aṣṭasāhasrikā*, *Avadānaśataka*, *Pañcatantra*, and Vedic prose/verse. Click any word to inspect its human-verified **DCS Lemma & LemmaId**, **Unsandhied form**, morphological tags (`Case`, `Gender`, `Number`, `Tense`, `Mood`, `Voice`), and highlighted **UD syntactic head (`head` & `deprel`)**, with 1-click handoff to the Chandas meter scanner.
  - **High-Resolution Grammar Wall Charts** (*SKT_GRAMMAR_COMPLETE* & Stenzler §45–47 *Cerebralisations-Gesetze*) and a full 39-unit syllabus index.
- **Master Lexicon & SM-2 SRS Flashcards**:
  - **1,750 unified lemmas** across U03–U16 with multi-scheme fuzzy search (**Devanāgarī, IAST, diacritic-free ASCII, Harvard-Kyoto `kRSNa`, and SLP1 `kfzRa`**), part-of-speech & unit filters, **722 native `.mp3` pronunciations** with `0.5x–1.25x` slow shadowing & loop player, SM-2 spaced-repetition grading, and **115 Sanskrit–Tibetan *Mahāvyutpatti* cross-links**.

### 2. Literary Tibetan Track (`བོད་ཡིག`)
- **Tibetan Ume (`dbu med`) & Khyug yig (`ʼkhyug yig`) Paleography Studio**:
  - Powered by **6 bundled Qomolangma Tibetan Unicode fonts** (`Uchen`, `Ume Betsu`, `Ume Tshugs ring`, `Khyug yig`, `Drutsa`, `Dunhuang`).
  - Features a 30-letter 6-script comparison matrix, 7-part syllable anatomy, Old Tibetan orthographic features (*da drag*, reversed *gi gu*, *myi/myed*), *bskungs yig* scribal contractions, blind calligraphic recognition quiz, and a live custom-text script converter sandbox.
- **14 Literary Tibetan Units**:
  - **Classical Tibetan (8 Units)** — Joanna Bialek (*A Textbook in Classical Tibetan*, 2022), Michael Hahn, Yael Bentor (*A Classical Tibetan Reader*, 2013).
  - **Old Literary Tibetan (4 Units)** — Joanna Bialek (2026) with automatic *Dunhuang* script rendering.
  - **Sanskrit–Tibetan Comparative Philology Bridge (2 Units)** — *Mahāvyutpatti* & *sGra sbyor bam po gnyis pa* grammatical translation correspondences.
- **Interactive Verbinator 2000 Engine**:
  - Full-text Wylie, Tibetan, and gloss search across **1,383 Classical Tibetan verbs** (Nathan W. Hill), displaying Present / Past / Future / Imperative stems, volitionality (*tha dad pa* / *tha mi dad pa*), transitivity, and syntactic argument frames.

### 3. Spoken Lhasa Tibetan Track (`ཁ་སྐད།`)
- **5 Dedicated Spoken Tibetan Units** — Based on Nicolas Tournadre & Sangda Dorje (*Manual of Standard Tibetan*, 2005), 周季文, and Lauren Gawne & Nathan W. Hill (*Evidential Systems of Tibetan Languages*, 2017):
  1. Lhasa phonological reading rules & high/low tone generation
  2. Core copulas & evidentiality (`yin` / `red` / `yod` / `ʼdug` / `yod red`)
  3. Tense-aspect & evidential auxiliaries (`song` / `byung` / `bzhag` / `gi ʼdug`)
  4. Honorific system (*zhe sa*) & everyday dialogues
  5. Modern Lhasa Spoken ↔ Classical Literary Tibetan bidirectional translation

### 4. Philological Glossing & Export
- **Publication-Grade Leipzig Interlinear Gloss Blocks**: Aligned Devanāgarī / Tibetan, IAST / EWTS transliteration, morpheme-by-morpheme small-caps grammatical tags, and free translation, with 1-click copy to **LaTeX (`expex`)** and **Typst**.

### 5. Integrated Open-Source Sanskrit Philology Repositories
- **[`OliverHellwig/sanskrit`](https://github.com/OliverHellwig/sanskrit)** — Digital Corpus of Sanskrit (DCS) CoNLL-U gold sandhi-split & morphological corpus.
- **[`UniversalDependencies/UD_Sanskrit-UFAL`](https://github.com/UniversalDependencies/UD_Sanskrit-UFAL)** & **[`UniversalDependencies/UD_Sanskrit-Vedic`](https://github.com/UniversalDependencies/UD_Sanskrit-Vedic)** — Classical (*Pañcatantra*) and Vedic Universal Dependencies syntax treebanks.
- **[`hrishikeshrt/chanda`](https://github.com/hrishikeshrt/chanda)** — *Chandojñānam* Sanskrit meter database (190+ classical meters) & Piṅgala prosodic analysis rules.
- **[`indic-transliteration/sanscript.js`](https://github.com/indic-transliteration/sanscript.js)** & **[`virtualvinodh/aksharamukha`](https://github.com/virtualvinodh/aksharamukha)** — Offline multi-script Indic transliteration & 120-script paleographic converter integration.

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

- **Automatic Updates on Launch & In-App 1-Click Update**: Every time you double-click **`~/Desktop/Prakriyā.app`** (or run `python3 start_prakriya.py`), it detects macOS system proxies, pulls updates from `origin/main`, installs updated dependencies, rebuilds if needed, and opens `http://127.0.0.1:3199`. You can also click the version/update button in the top navigation bar at any time to check and apply updates directly in-app.
- **Strict Local-First Design**: Runs exclusively on `http://127.0.0.1:3199` with offline-bundled fonts, audio (`.woff2` & `.mp3`), Chandas meter definitions, Sanscript transliteration, and DCS/UD corpus datasets.
- **Native macOS Desktop App**: `install_macos_app.py` builds **`~/Desktop/Prakriyā.app`** via `osacompile` with the custom emblem while keeping the repository tucked inside `~/Prakriya`.
- **Persistent Local Progress**: SRS review schedules, completed lessons, script display mode, and theme preferences are stored in `data/prakriya_state.json` (gitignored and preserved across updates).
