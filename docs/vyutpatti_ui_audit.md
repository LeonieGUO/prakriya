# Vyutpatti UI Design System Audit (Source for Prakriyā)

Extracted from `LeonieGUO/vyutpatti` (`/home/antigravity/vyutpatti/client/`).

## 1. Tech Stack & Dependencies
- **Framework**: React 19 + Vite 6 + TypeScript 5.7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + custom semantic CSS variables (`index.css`)
- **Icons**: `lucide-react`
- **Markdown**: `react-markdown` + `remark-gfm`

## 2. Theme Tokens (3 Themes)
1. **`obsidian` (Default — VākBod Obsidian-Glass)**:
   - Canvas: `--bg-app: #09090b`, `--bg-chrome: rgba(18, 18, 20, 0.85)`, `--bg-surface: rgba(18, 18, 20, 0.82)`
   - Hairline borders: `--border-hairline: rgba(255, 255, 255, 0.06)`, `--border-accent: rgba(231, 201, 138, 0.24)`
   - Primary Accent: Antique Gold `--accent: #e7c98a` (`--accent-hover: #f2dab0`, `--accent-soft: rgba(231, 201, 138, 0.12)`)
   - Secondary Status: `--emerald: #34d399`
   - Atmospheric Stage: `.bg-stage` → `.bg-manuscript` (`/manuscript-bg.jpg` blended with `mix-blend-mode: lighten`, `opacity: 0.26`) + `.bg-aurora` subtle indigo/amber radial vignette
   - Note for **Prakriyā**: Our custom logo (`icon_raw.jpeg`) uses deep charcoal + saffron-gold & vermilion-red interwoven stupa lines — it harmonizes natively with `obsidian` (`#09090b` + `#e7c98a`), and we can add a subtle vermilion secondary highlight token (`--vermilion: #d95333`) matching the logo's inner knot!
2. **`ivory` (Daytime Paper)**:
   - `--bg-app: #f7f4ee`, `--bg-surface: #faf8f3`, `--accent: #8b3a2b` (Cinnabar/Terracotta), `--gold: #9a6b2f`
3. **`sepia` (Warm Manuscript Paper)**:
   - `--bg-app: #efe6d5`, `--bg-surface: #f4ecde`, `--accent: #7f2f21`, `--gold: #8c5c1f`

## 3. Philological Typography & Bundled Fonts (Copy Directly from `vyutpatti/client/public/fonts/`)
- **Devanāgarī**: `TiroDevanagariSanskrit-Regular.woff2` / `Italic.woff2` (`unicode-range: U+0900-097F, U+A8E0-A8FF, U+1CD0-1CFF`)
- **IAST / Diacritics**: `CharisSIL-Regular.woff2` / `Italic.woff2` + `Gentium Plus` (with `font-feature-settings: "ccmp" 1, "mark" 1, "mkmk" 1`)
- **Tibetan (Ready for Phase 2/Tibetan Track)**: `Qomolangma-Betsu.woff2` (Ume calligraphy, already bundled!) + `Kailasa` / `Noto Serif Tibetan`
- **Editorial Display**: `Cormorant Garamond` (Hero headline with silver/gold vertical gradient clip)
- **UI & CJK**: `Plus Jakarta Sans`, `Inter`, `Noto Sans TC`, `Noto Serif TC`, `JetBrains Mono`
- **Critical Philological Rule**: Always enforce `letter-spacing: 0 !important`, `font-variant-ligatures: normal`, `text-rendering: optimizeLegibility` on `.script-safe` / `.reader-source-text` / `.leipzig-gloss-ex` so Devanāgarī conjuncts & Tibetan stacks never break.

## 4. Apple HIG × Linear Minimalist Surface Primitives
- `.chrome-surface`: frosted glass bar (`backdrop-filter: blur(16px) saturate(140%)`)
- `.ghost-btn`, `.nav-row`, `.soft-cta`, `.apple-segmented` / `.apple-segmented-item`, `.dot-tag`
- Portal Cards (`HomePortalView.tsx`): `rounded-2xl p-5 sm:p-6`, subtle translucent fill `rgba(255,255,255,0.028)`, `1px solid var(--border-hairline)`, gold hover border `rgba(231,201,138,0.22)`, colored `accentDot`, metric footer strip + monospace badge.

## 5. Reusable Philological Components to Port
- **`GlossBlock.tsx`**: Publication-grade Leipzig Interlinear Gloss renderer (`.leipzig-gloss-ex`, `.leipzig-gloss-grid`, small-caps `.leipzig-tag`) with 1-click export to **LaTeX (`expex`)** and **Typst (`@preview/leipzig-glossing:0.5.0`)**.
- **`i18n.tsx`**: Bilingual Traditional Chinese / English UI switcher (`LanguageSwitcher`, `useI18n`).
- **`Sidebar.tsx` / `ReaderOutlineSidebar.tsx` / `FootnoteSidePanel.tsx`**: Collapsible dual-sidebar academic workbench ergonomics.
