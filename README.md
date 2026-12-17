# Prakriyā · प्रक्रिया

> **Sanskrit & Tibetan Interactive Philological Learning Platform**  
> Built within the **Vyutpatti** architecture and UI ecosystem (`client/` + `server/` Node.js local workbench, `Obsidian-Glass` / `Ivory` / `Sepia`, Leipzig Interlinear Gloss with 1-click LaTeX `expex` & Typst export).

## Highlights
- **Sanskrit Spiral Curriculum (16 Units, U01–U05 Complete)**: Synthesizes Maurer, Goldman, Medhā Michika (AVG), 葉少勇《梵語寶典》, McComas Taylor (*Little Red Book*), UBC, Columbia, and collapsible **Speijer *Sanskrit Syntax*** deep-dives.
- **Devanāgarī & Phonology Lab**: 5-*Sthāna* × *Prayatna* interactive matrix, *Guṇa/Vṛddhi* gradation, **471 Vr̥ddhi IPA flashcards**, blind recognition drills, and downloadable writing practice PDF.
- **Master Lexicon & SM-2 SRS**: **857 unified lemmas** (including Maurer L1–14 and structured introductory wordlists), **722 native `.mp3` pronunciations** with `0.5x–1.25x` slow shadowing & loop player, diacritic-insensitive fuzzy search, and **51 Sanskrit–Tibetan Mahāvyutpatti cross-links**.
- **Tibetan Ume (`dbu med`) & Khyug yig (`ʼkhyug yig`) Studio**: Powered by **6 bundled Qomolangma Tibetan Unicode fonts** (`Uchen`, `Ume Betsu`, `Ume Tshugs ring`, `Khyug yig`, `Drutsa`, `Dunhuang`), 30-letter 6-script comparison matrix, 7-part syllable anatomy, Old Tibetan features (*da drag*, *myi/myed*), *bskungs yig* scribal contractions, blind calligraphic quiz, and live custom-text sandbox.
- **Full 39-Unit Bilingual Roadmap & Wall Charts**: Complete cross-referenced syllabus across Sanskrit (16) + Tibetan Scripts (4) + Classical Tibetan (8, Bialek 2022/Hahn/Bentor/Hill Verbinator) + Old Tibetan (4, Bialek 2026) + Modern Lhasa Spoken & Evidentiality (5, Tournadre/周季文/Gawne & Hill) + Sanskrit–Tibetan Bridge (2).

## Quick Start (Same Local Architecture as Vyutpatti)

```bash
git clone https://github.com/LeonieGUO/prakriya.git ~/Prakriya
cd ~/Prakriya
npm --prefix client install
npm --prefix server install
npm run build
python3 install_macos_app.py
python3 start_prakriya.py
```

- Opens `http://127.0.0.1:3199` (never collides with Vyutpatti on `3188`).
- `install_macos_app.py` builds a native macOS **`~/Desktop/Prakriyā.app`** with the custom emblem via `osacompile`, while keeping the source folder cleanly tucked inside `~/Prakriya`.
- SRS progress and preferences are persisted locally to `data/prakriya_state.json`.
