#!/usr/bin/env python3
r"""Generate authentic Classical Sanskrit Paṇḍit pronunciation audio for Prakriyā
using IISc Bengaluru's open-source Vāgdhenu (Apache-2.0) neural DiT + BigVGAN-v2
on Apple Silicon MLX, conditioned on authentic Sanskrit Paṇḍit prose (gadya.wav).

Usage:
  "$HOME/Library/Application Support/Prakriya/vagdhenu/.venv/bin/python" scripts/build_sanskrit_neural_audio.py --full
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import wave
from pathlib import Path

import numpy as np

PROJECT_ROOT = Path(__file__).resolve().parent.parent
VAGDHENU_DIR = Path.home() / "Library" / "Application Support" / "Prakriya" / "vagdhenu"
OUT_DIR = PROJECT_ROOT / "client" / "public" / "audio" / "sanskrit_neural"
BOOTCAMP_TS = PROJECT_ROOT / "client" / "src" / "data" / "devanagari_bootcamp.ts"
DEVANAGARI_MANIFEST = PROJECT_ROOT / "client" / "public" / "audio" / "devanagari" / "manifest.json"


def collect_bootcamp_items() -> list[str]:
    """Collect all Mātrā syllables, Saṃyuktākṣara conjuncts, example words, and Stage 7 syllables."""
    ts = BOOTCAMP_TS.read_text(encoding="utf-8")

    # Existing 46 UBC single letters (already authentic human recordings by Prof. Adheesh Sathaye)
    existing_ubc: set[str] = set()
    if DEVANAGARI_MANIFEST.exists():
        m = json.loads(DEVANAGARI_MANIFEST.read_text(encoding="utf-8"))
        if isinstance(m, dict):
            existing_ubc = set(m.keys())

    items: list[str] = []
    seen: set[str] = set()

    def add(tok: str) -> None:
        t = tok.strip()
        if not t or t in seen or t in existing_ubc:
            return
        seen.add(t)
        items.append(t)

    # 1. Stage 5 Mātrās: 7 base consonants × 14 signs
    bases = re.findall(r"\{\s*dev:\s*'([^']+)',\s*stem:", ts)
    signs = re.findall(r"sign:\s*'([^']*)'", ts)
    for b in bases:
        for s in signs:
            add(f"{b}{s}")

    # 2. Stage 6 Conjuncts + Example Words
    conj_block = ts[ts.find("export const CONJUNCT_RULES") : ts.find("export const WORD_DECODE_DECK")]
    for res, wd in re.findall(r"result:\s*'([^']+)',\s*iast:\s*'[^']+',\s*wordDev:\s*'([^']+)'", conj_block):
        add(res)
        add(wd)

    # 3. Stage 7 Words + Syllables
    word_block = ts[ts.find("export const WORD_DECODE_DECK") : ts.find("export const BOOTCAMP_STAGES")]
    for wd in re.findall(r"id:\s*'w-[^']+',\s*dev:\s*'([^']+)'", word_block):
        add(wd)
    for sy in re.findall(r"\{\s*dev:\s*'([^']+)',\s*breakdown:", word_block):
        add(sy)

    return items


def ensure_prose_gadya_ref() -> tuple[str, str]:
    """Ensure the crisp 5.05s non-colophon Sanskrit Paṇḍit prose reference clip exists.

    Slices the first clause of gadya.wav (0.00–5.05s, ~0.147s/mātrā brisk prose) and
    excludes the closing colophon ('śivastutiḥ sampūrṇā~~~') so F5-TTS never learns
    a drawn-out chant finale on short word-final vowels.
    """
    bank_dir = VAGDHENU_DIR / "src" / "reference_bank"
    prose_wav = bank_dir / "gadya_prose.wav"
    if not prose_wav.exists():
        with wave.open(str(bank_dir / "gadya.wav"), "rb") as w:
            raw = w.readframes(w.getnframes())
            sr_in = w.getframerate()
        pcm = np.frombuffer(raw, dtype="<i2")
        prose_pcm = pcm[: int(sr_in * 5.05)]
        with wave.open(str(prose_wav), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sr_in)
            w.writeframes(prose_pcm.tobytes())
    return str(prose_wav), "ಇತಿ ಶ್ರೀಮಲ್ಲಿಕುಚಿಸೂರಿಸೂನುನಾರಯಣಪಣ್ಡಿತಾಚಾರ್ಯವಿರಚಿತಾ"


LONG_INDEP = set("आ ई ऊ ॠ ए ऐ ओ औ".split())
SHORT_INDEP = set("अ इ उ ऋ ऌ".split())
LONG_MATRA = set("ा ी ू ॄ े ै ो ौ".split())
SHORT_MATRA = set("ि ु ृ ॢ".split())
VIRAMA = "\u094d"
ANUSVARA_VISARGA = set("\u0902\u0903")


def _is_dev_cons(ch: str) -> bool:
    return 0x0915 <= ord(ch) <= 0x0939


def analyze_sanskrit_prosody(deva: str) -> tuple[list[int], int, bool, int]:
    """Compute Pāṇinian Chandas syllable weights (laghu=1 mātrā, guru=2 mātrās).

    Rules:
    - Short vowel (a, i, u, ṛ, ḷ) in open syllable -> laghu (1 mātrā)
    - Long vowel (ā, ī, ū, ṝ, e, ai, o, au), anusvāra (ं), visarga (ः), word-final
      halanta coda, or short vowel followed by a consonant cluster (saṃyoga) -> guru (2 mātrās).
    Returns: (syllable_weights, total_matras, ends_short_vowel, onset_cluster_count).
    """
    s = deva.strip()
    aks: list[str] = []
    i = 0
    n = len(s)
    while i < n:
        ch = s[i]
        if ch in SHORT_INDEP or ch in LONG_INDEP:
            j = i + 1
            while j < n and s[j] in ANUSVARA_VISARGA:
                j += 1
            aks.append(s[i:j])
            i = j
        elif _is_dev_cons(ch):
            j = i + 1
            while j + 1 < n and s[j] == VIRAMA and _is_dev_cons(s[j + 1]):
                j += 2
            if j < n and s[j] == VIRAMA:
                j += 1
                if aks:
                    aks[-1] += s[i:j]
                else:
                    aks.append(s[i:j])
                i = j
                continue
            if j < n and (s[j] in SHORT_MATRA or s[j] in LONG_MATRA):
                j += 1
            while j < n and s[j] in ANUSVARA_VISARGA:
                j += 1
            aks.append(s[i:j])
            i = j
        else:
            i += 1

    weights: list[int] = []
    clusters = 0
    for idx, ak in enumerate(aks):
        has_long = any(c in LONG_INDEP or c in LONG_MATRA for c in ak)
        has_av = any(c in ANUSVARA_VISARGA for c in ak)
        has_coda = ak.endswith(VIRAMA)
        nxt_cluster = (idx + 1 < len(aks)) and (VIRAMA in aks[idx + 1][:-1])
        if VIRAMA in ak[:-1]:
            clusters += 1
        w = 2 if (has_long or has_av or has_coda or nxt_cluster) else 1
        weights.append(w)

    if not weights:
        return [1], 1, True, 0
    ends_short = weights[-1] == 1
    return weights, sum(weights), ends_short, clusters


def target_matra_duration(
    weights: list[int],
    matras: int,
    ends_short: bool,
    clusters: int,
    attempt: int = 0,
) -> tuple[float, float, float]:
    """Return (gen_sec, min_valid_seg_sec, max_valid_seg_sec) honoring Pāṇinian mātrās."""
    nsyll = len(weights)
    if nsyll == 1 and matras == 1:
        # Single laghu syllable (1 mātrā): crisp 0.22–0.44s; give clusters +50ms onset room
        gen_sec = (0.55 if clusters > 0 else 0.50) + min(attempt, 2) * 0.025
        min_seg = 0.18
        max_seg = 0.48 if clusters > 0 else 0.43
        return gen_sec, min_seg, max_seg
    if nsyll == 1:
        # Single guru syllable (2 mātrās: kā, kī, kū, ke, kai, ko, kau, kaṃ, kaḥ, ak)
        gen_sec = 0.64 + (0.04 if clusters > 0 else 0.0) + min(attempt, 2) * 0.02
        return gen_sec, 0.30, 0.66
    # Multi-syllable Sanskrit words: 1 mātrā ≈ 0.175s, cluster release ≈ 0.055s
    gen_sec = matras * 0.175 + clusters * 0.055 + (0.14 if ends_short else 0.18)
    min_seg = max(0.36, matras * 0.135)
    max_seg = gen_sec + 0.08
    return gen_sec, min_seg, max_seg


def load_vagdhenu():
    src_dir = str(VAGDHENU_DIR / "src")
    if src_dir not in sys.path:
        sys.path.insert(0, src_dir)
    import mlx.core as mx
    import prep_text as PT
    from chant_text import (
        SR,
        _anusvara_m,
        _danda_fix,
        _ends_halant,
        _visarga_ksha,
        _vocalic_l,
    )
    from vagdhenu_mlx.cfm import Reference, Request, Synth
    from vagdhenu_mlx.model import load_bigvgan, load_dit

    model_dir = str(VAGDHENU_DIR / "models" / "mlx")
    prose_wav, prose_text = ensure_prose_gadya_ref()
    ref = Reference.load(prose_wav, prose_text, clip_short=False)

    dit, vocab = load_dit(model_dir, dtype=mx.bfloat16)
    synth = Synth(dit, vocab, dtype=mx.bfloat16, compile=True)
    vocoder = load_bigvgan(model_dir, dtype=mx.float32)

    return {
        "mx": mx,
        "SR": SR,
        "synth": synth,
        "vocoder": vocoder,
        "ref": ref,
        "Request": Request,
        "Synth": Synth,
        "prep_fn": lambda deva: _vocalic_l(_danda_fix(_visarga_ksha(_anusvara_m(PT.model_text(deva))))),
        "ends_halant": _ends_halant,
    }


def normalize_for_vagdhenu(deva: str) -> str:
    t = deva.strip()
    # Pure halanta consonant (e.g. क्, त्) -> "अक्" so the Paṇḍit articulates a clean coda stop
    if re.fullmatch(r"[\u0915-\u0939]\u094D", t):
        return f"अ{t}"
    return t


def gentle_trim(au: np.ndarray, sr: int = 24000, has_onset_cluster: bool = False) -> np.ndarray:
    """Trim leading/trailing silence gently so soft final syllables (e.g. त्र in सूत्र)
    and initial voiceless stop clusters (e.g. क्त, त्य) are never clipped."""
    win = int(0.015 * sr)
    hop = int(0.005 * sr)
    if len(au) <= win:
        return au
    rms = np.array([float(np.sqrt(np.mean(au[i : i + win] ** 2))) for i in range(0, len(au) - win, hop)])
    peak = float(rms.max()) if len(rms) else 0.0
    if peak < 1e-4:
        return au
    start_thr = peak * 0.015
    end_thr = peak * 0.022
    active_s = np.where(rms > start_thr)[0]
    active_e = np.where(rms > end_thr)[0]
    if len(active_s) == 0 or len(active_e) == 0:
        return au
    lead_s = 0.045 if has_onset_cluster else 0.028
    s_idx = max(0, int(active_s[0]) * hop - int(lead_s * sr))
    e_idx = min(len(au), int(active_e[-1]) * hop + win + int(0.045 * sr))
    out = au[s_idx:e_idx].copy()
    fi = min(int(0.006 * sr), len(out) // 4)
    fo = min(int(0.022 * sr), len(out) // 4)
    if fi > 0:
        out[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
    if fo > 0:
        out[-fo:] *= np.cos(np.linspace(0.0, np.pi, fo, dtype=np.float32)) * 0.5 + 0.5
    return out


def postprocess_wave(w: np.ndarray, sr: int = 24000) -> np.ndarray:
    mxv = float(np.abs(w).max())
    if mxv > 1e-4:
        w = w / mxv * 0.90
    return w


def synthesize_items_with_retry(
    engine: dict,
    tokens: list[str],
    batch_size: int = 6,
    nfe: int = 28,
    cfg: float = 2.5,
) -> dict[str, np.ndarray]:
    mx = engine["mx"]
    sr = engine["SR"]
    ref = engine["ref"]
    Synth = engine["Synth"]
    Request = engine["Request"]
    prep_fn = engine["prep_fn"]

    results: dict[str, np.ndarray] = {}
    pending = list(tokens)

    for attempt in range(6):
        if not pending:
            break
        next_pending: list[str] = []
        for i in range(0, len(pending), batch_size):
            batch = pending[i : i + batch_size]
            reqs = []
            meta = []
            for j, raw in enumerate(batch):
                deva = normalize_for_vagdhenu(raw)
                piece = prep_fn(deva)
                weights, matras, ends_short, clusters = analyze_sanskrit_prosody(deva)
                gen_sec, min_seg, max_seg = target_matra_duration(
                    weights, matras, ends_short, clusters, attempt=attempt
                )
                gen_text = f"{piece}."
                dur = Synth.fixed_duration(ref.duration_s + gen_sec)
                seed = 701 + attempt * 131 + i * 7 + j * 19
                reqs.append(Request(ref, gen_text, duration=dur, seed=seed))
                meta.append((raw, deva, matras, clusters, min_seg, max_seg))

            bt0 = time.time()
            mels = engine["synth"].generate(reqs, steps=nfe, cfg_strength=cfg, sway_coef=-1.0)
            ok_in_batch = 0
            for mel, (raw, deva, matras, clusters, min_seg, max_seg) in zip(mels, meta):
                w = np.asarray(engine["vocoder"](mx.array(mel[None])), dtype=np.float32)[0]
                raw_rms = float(np.sqrt(np.mean(w**2)))
                if raw_rms < 0.055:
                    if attempt < 5:
                        next_pending.append(raw)
                        continue
                mxv = float(np.abs(w).max())
                if mxv > 1e-4:
                    w = w / mxv * 0.90
                seg = gentle_trim(w, sr=sr, has_onset_cluster=(clusters > 0))
                seg_dur = len(seg) / sr
                seg_rms = float(np.sqrt(np.mean(seg**2))) if len(seg) > 100 else 0.0
                bad_dur = seg_dur < min_seg or (len(deva) <= 3 and seg_dur > max_seg)
                if (seg_rms < 0.065 or bad_dur) and attempt < 5:
                    next_pending.append(raw)
                    continue
                results[raw] = postprocess_wave(seg, sr=sr)
                ok_in_batch += 1
            print(
                f"[att={attempt}] {len(results)}/{len(tokens)} done | batch={batch} ({ok_in_batch}/{len(batch)} ok, {time.time() - bt0:.1f}s)",
                flush=True,
            )
        pending = next_pending

    return results


def write_wav_int16(path: Path, samples: np.ndarray, sr: int = 24000) -> None:
    clipped = np.clip(samples, -1.0, 1.0)
    pcm = (clipped * 32767.0).astype("<i2").tobytes()
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm)


def wav_to_m4a(wav_path: Path, m4a_path: Path) -> None:
    subprocess.run(
        ["afconvert", "-f", "m4af", "-d", "aac", "-b", "64000", str(wav_path), str(m4a_path)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--full", action="store_true", help="Synthesize full Bootcamp Mātrā/Conjunct/Word audio pack")
    ap.add_argument("--force", action="store_true", help="Regenerate all existing clips from scratch")
    ap.add_argument("--batch-size", type=int, default=6)
    args = ap.parse_args()

    if not args.full:
        ap.error("Pass --full to build client/public/audio/sanskrit_neural/")

    items = collect_bootcamp_items()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT_DIR / "manifest.json"
    manifest: dict[str, str] = {}
    if manifest_path.exists() and not args.force:
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception:
            manifest = {}

    todo: list[str] = []
    token_to_fname: dict[str, str] = {}
    for tok in items:
        key = hashlib.sha1(tok.encode("utf-8")).hexdigest()[:12]
        fname = f"vg_{key}.m4a"
        token_to_fname[tok] = fname
        manifest[tok] = f"/audio/sanskrit_neural/{fname}"
        if args.force or not (OUT_DIR / fname).exists():
            todo.append(tok)

    print(f"Total Bootcamp items: {len(items)} | New to synthesize: {len(todo)}", flush=True)
    if todo:
        t0 = time.time()
        engine = load_vagdhenu()
        sr = engine["SR"]
        print(f"Vāgdhenu MLX loaded in {time.time() - t0:.1f}s", flush=True)
        synth_map = synthesize_items_with_retry(engine, todo, batch_size=args.batch_size)
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            for tok, wave_arr in synth_map.items():
                fname = token_to_fname[tok]
                wav_p = tmp_dir / f"{fname}.wav"
                write_wav_int16(wav_p, wave_arr, sr)
                wav_to_m4a(wav_p, OUT_DIR / fname)

    # Keep only entries whose audio file actually exists
    clean_manifest = {
        tok: url
        for tok, url in manifest.items()
        if (OUT_DIR / Path(url).name).exists()
    }
    manifest_path.write_text(json.dumps(clean_manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    total_kb = sum(p.stat().st_size for p in OUT_DIR.glob("*.m4a")) / 1024.0
    print(f"Complete! {len(clean_manifest)}/{len(items)} audio files ready ({total_kb:.1f} KB total)", flush=True)


if __name__ == "__main__":
    main()
