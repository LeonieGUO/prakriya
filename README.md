# Prakriyā · प्रक्रिया

> **Prakriyā — Interactive Sanskrit & Tibetan Philological Learning Platform for beginners**  
> Built within the **Vyutpatti** architecture and UI ecosystem (`client/` + `server/` Node.js local workbench, `Obsidian-Glass` / `Ivory` / `Sepia`, Leipzig Interlinear Gloss with 1-click LaTeX `expex` & Typst export).

## Highlights (v1.1.0)
- **Sanskrit Spiral Curriculum (16/16 Units Complete, U01–U16)**: Synthesizes Maurer, Goldman, Medhā Michika (AVG), 葉少勇《梵語寶典》, McComas Taylor (*Little Red Book*), UBC, Columbia, and collapsible **Speijer *Sanskrit Syntax*** deep-dives — with 6 interactive tabs per unit, Consonant/Visarga/Vowel Sandhi labs, clickable declension & conjugation paradigms, Leipzig Interlinear Gloss blocks, and curated YouTube recitations.
- **Devanāgarī & Phonology Lab**: 5-*Sthāna* × *Prayatna* interactive matrix, *Guṇa/Vṛddhi* gradation, **471 Vr̥ddhi IPA flashcards**, blind recognition drills, and downloadable writing practice PDF.
- **Master Lexicon & SM-2 SRS**: **1,750 unified lemmas** across U03–U16, **722 native `.mp3` pronunciations** with `0.5x–1.25x` slow shadowing & loop player, diacritic-insensitive fuzzy search, and **115 Sanskrit–Tibetan *Mahāvyutpatti* cross-links**.
- **Tibetan Ume (`dbu med`) & Khyug yig (`ʼkhyug yig`) Studio**: Powered by **6 bundled Qomolangma Tibetan Unicode fonts** (`Uchen`, `Ume Betsu`, `Ume Tshugs ring`, `Khyug yig`, `Drutsa`, `Dunhuang`), 30-letter 6-script comparison matrix, 7-part syllable anatomy, Old Tibetan features (*da drag*, *myi/myed*), *bskungs yig* scribal contractions, blind calligraphic quiz, and live custom-text sandbox.
- **Tibetan Three-Track Workbench & Verbinator 2000 (19/19 Units Complete)**:
  - **Classical Tibetan (8 Units)** — Joanna Bialek (2022), Michael Hahn, Yael Bentor (2013)
  - **Old Literary Tibetan (4 Units)** — Joanna Bialek (2026) with live *Dunhuang* script toggle
  - **Modern Lhasa Spoken & Evidentiality (5 Units)** — Tournadre & Dorje (2005), 周季文, Gawne & Hill (2017)
  - **Sanskrit–Tibetan Comparative Philology Bridge (2 Units)** — *Mahāvyutpatti* / *sGra sbyor bam po gnyis pa*
  - **Interactive Verbinator 2000 Engine**: Full-text Wylie & Tibetan search across **1,383 Classical Tibetan verbs** (Present / Past / Future / Imperative stems, volitionality, transitivity, and argument frames).
- **Full 39-Unit Interactive Roadmap & Wall Charts**: Every unit across all 6 tracks clicks directly into its workbench, alongside high-resolution grammar & Stenzler §45–47 retroflexion wall charts.

## Quick Start (Local-Only macOS App, Same Architecture as Vyutpatti)

```bash
git clone https://github.com/LeonieGUO/prakriya.git ~/Prakriya
cd ~/Prakriya
npm --prefix client install
npm --prefix server install
npm run build
python3 install_macos_app.py
python3 start_prakriya.py
```

- **Automatic Updates on Launch**: Every time you open **`~/Desktop/Prakriyā.app`** (or run `python3 start_prakriya.py`), it silently checks `origin/main` (6s offline-safe timeout), automatically pulls new lessons/fixes, rebuilds if needed, restarts the local server, and opens `http://127.0.0.1:3199`. Set `PRAKRIYA_NO_AUTO_UPDATE=1` to skip the check.
- Runs strictly locally on `http://127.0.0.1:3199` (never collides with Vyutpatti on `3188`).
- `install_macos_app.py` builds a native macOS **`~/Desktop/Prakriyā.app`** with the custom emblem via `osacompile`, while keeping the source folder cleanly tucked inside `~/Prakriya`.
- SRS progress and preferences are persisted locally to `data/prakriya_state.json` (gitignored and preserved across automatic updates).
