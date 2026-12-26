# Prakriyā Repository & Release Rules

1. **Always Update `README.md` & Auto-Push Completed Updates to GitHub (`origin main`)**
   - After every verified code, UI, or curriculum update on Prakriyā:
     1. Run `npm run build` and verify zero TypeScript / Vite errors.
     2. Bump `version` in `package.json` for user-facing changes and update `README.md` (version headings, features, and open-source Acknowledgements).
     3. Commit all intended changes (never committing `raw_materials/` or `data/reader_library/` or `data/prakriya_state.json`) and automatically deliver to `origin main` via the GitHub Issue + Branch + PR + Merge workflow (syncing local `main` afterwards).
     4. Whenever `server/` or `package.json` is updated and a local Prakriyā server is already running on `http://127.0.0.1:3199`, gracefully restart it so the browser never hits stale builds or API routes.
   - Do not leave finished updates local-only; the user's macOS `Prakriyā.app` (`start_prakriya.py`) automatically pulls from `origin main` and rebuilds on every launch.

2. **Local-Only Architecture (No Online Hosting / No GitHub Pages)**
   - Do **not** publish or re-enable GitHub Pages (`gh-pages`). Prakriyā is strictly a local-first workbench running on `http://127.0.0.1:3199` via `~/Desktop/Prakriyā.app`.

3. **Public Documentation Hygiene**
   - Keep `README.md` limited to publicly published academic textbooks and open-source tools; never list private/internal course handouts in `README.md`.
   - Never commit copyrighted raw source PDFs (`raw_materials/`) or local user SRS state (`data/`).
