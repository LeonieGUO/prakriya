# Prakriyā Repository & Release Rules

1. **Always Auto-Push Completed Updates to GitHub (`origin main`)**
   - After every verified code, UI, or curriculum update on Prakriyā:
     1. Run `npm run build` and verify zero TypeScript / Vite errors.
     2. Bump `version` in `package.json` for user-facing changes.
     3. Commit all intended changes (never committing `raw_materials/` or `data/reader_library/` or `data/prakriya_state.json`) and push directly to `origin main` (`git pull --rebase origin main && git push origin main`).
     4. Whenever `server/` code is updated and a local Prakriyā server is already running on `http://127.0.0.1:3199`, gracefully shut it down (`POST /api/shutdown`) and restart the newly built server so the browser never hits stale API routes.
   - Do not leave finished updates local-only; the user's macOS `Prakriyā.app` (`start_prakriya.py`) automatically pulls from `origin main` and rebuilds on every launch.

2. **Local-Only Architecture (No Online Hosting / No GitHub Pages)**
   - Do **not** publish or re-enable GitHub Pages (`gh-pages`). Prakriyā is strictly a local-first workbench running on `http://127.0.0.1:3199` via `~/Desktop/Prakriyā.app`.

3. **Public Documentation Hygiene**
   - Keep `README.md` limited to publicly published academic textbooks and open-source tools; never list private/internal course handouts in `README.md`.
   - Never commit copyrighted raw source PDFs (`raw_materials/`) or local user SRS state (`data/`).
