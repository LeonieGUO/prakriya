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


def ensure_short_gadya_ref() -> tuple[str, str]:
    """Ensure the crisp 3.43s Sanskrit Paṇḍit prose reference clip exists."""
    bank_dir = VAGDHENU_DIR / "src" / "reference_bank"
    short_wav = bank_dir / "gadya_short.wav"
    if not short_wav.exists():
        with wave.open(str(bank_dir / "gadya.wav"), "rb") as w:
            raw = w.readframes(w.getnframes())
            sr_in = w.getframerate()
        pcm = np.frombuffer(raw, dtype="<i2")
        short_pcm = pcm[int(sr_in * 4.45) :]
        with wave.open(str(short_wav), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(sr_in)
            w.writeframes(short_pcm.tobytes())
    return str(short_wav), "ಶಿವಸ್ತುತಿಃ ಸಂಪೂರ್ಣಾ"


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
        gate,
        n_aksharas,
    )
    from vagdhenu_mlx.cfm import Reference, Request, Synth
    from vagdhenu_mlx.model import load_bigvgan, load_dit

    model_dir = str(VAGDHENU_DIR / "models" / "mlx")
    short_wav, short_text = ensure_short_gadya_ref()
    ref = Reference.load(short_wav, short_text, clip_short=True)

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
        "gate": gate,
        "n_aksharas": n_aksharas,
        "prep_fn": lambda deva: _vocalic_l(_danda_fix(_visarga_ksha(_anusvara_m(PT.model_text(deva))))),
        "ends_halant": _ends_halant,
    }


def normalize_for_vagdhenu(deva: str) -> str:
    t = deva.strip()
    # Pure halanta consonant (e.g. क्, त्) -> "अक्" so the Paṇḍit articulates a clean coda stop
    if re.fullmatch(r"[\u0915-\u0939]\u094D", t):
        return f"अ{t}"
    return t


def extract_single_clean(w: np.ndarray, gate_fn, sr: int = 24000, fric: bool = False, halant: bool = False) -> np.ndarray:
    """From a repeated 'X.  X.' utterance, extract one crisp isolated 'X'."""
    w = gate_fn(w, fric=fric, halant=halant)
    if len(w) < int(sr * 0.65):
        return w
    win = int(sr * 0.025)
    hop = int(sr * 0.010)
    rms = np.array([np.sqrt(np.mean(w[i : i + win] ** 2)) for i in range(0, max(1, len(w) - win), hop)])
    if len(rms) < 20:
        return w
    lo = int(len(rms) * 0.25)
    hi = int(len(rms) * 0.75)
    valley = lo + int(np.argmin(rms[lo:hi]))
    if rms[valley] < float(rms.max()) * 0.24:
        split_pt = valley * hop + win // 2
        part1 = gate_fn(w[:split_pt], fric=fric, halant=halant)
        part2 = gate_fn(w[split_pt:], fric=fric, halant=halant)
        r1 = float(np.sqrt(np.mean(part1**2))) if len(part1) > 100 else 0.0
        r2 = float(np.sqrt(np.mean(part2**2))) if len(part2) > 100 else 0.0
        if len(part2) >= int(sr * 0.20) and r2 >= 0.07:
            return part2
        if len(part1) >= int(sr * 0.20) and r1 >= 0.07:
            return part1
    return w


def postprocess_wave(w: np.ndarray, sr: int = 24000) -> np.ndarray:
    mxv = float(np.abs(w).max())
    if mxv > 1e-4:
        w = w / mxv * 0.90
    fade = min(192, len(w) // 4)
    if fade > 0:
        w = w.copy()
        w[:fade] *= np.linspace(0.0, 1.0, fade, dtype=np.float32)
        w[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)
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
    gate = engine["gate"]
    prep_fn = engine["prep_fn"]
    n_aksharas = engine["n_aksharas"]
    ends_halant = engine["ends_halant"]

    results: dict[str, np.ndarray] = {}
    pending = list(tokens)

    for attempt in range(4):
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
                nsyll = max(1, n_aksharas(piece))
                is_short = nsyll <= 1
                if is_short:
                    gen_text = f"{piece}.  {piece}."
                    gen_sec = 1.65
                else:
                    gen_text = f"{piece}."
                    gen_sec = max(1.25, nsyll * 0.44 + 0.35)
                dur = Synth.fixed_duration(ref.duration_s + gen_sec)
                seed = 200 + attempt * 97 + i + j * 13
                reqs.append(Request(ref, gen_text, duration=dur, seed=seed))
                meta.append((raw, deva, piece, is_short, ends_halant(piece)))

            bt0 = time.time()
            mels = engine["synth"].generate(reqs, steps=nfe, cfg_strength=cfg, sway_coef=-1.0)
            ok_in_batch = 0
            for mel, (raw, deva, _piece, is_short, halant) in zip(mels, meta):
                w = np.asarray(engine["vocoder"](mx.array(mel[None])), dtype=np.float32)[0]
                raw_rms = float(np.sqrt(np.mean(w**2)))
                fric = bool(deva) and deva[0] in ("श", "ष", "स", "ह")
                if raw_rms < 0.045:
                    next_pending.append(raw)
                    continue
                mxv = float(np.abs(w).max())
                if mxv > 1e-4:
                    w = w / mxv * 0.90
                seg = (
                    extract_single_clean(w, gate, sr=sr, fric=fric, halant=halant)
                    if is_short
                    else gate(w, fric=fric, halant=halant)
                )
                seg_rms = float(np.sqrt(np.mean(seg**2))) if len(seg) > 100 else 0.0
                if (seg_rms < 0.075 or len(seg) < int(sr * 0.18)) and attempt < 3:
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
    ap.add_argument("--batch-size", type=int, default=6)
    args = ap.parse_args()

    if not args.full:
        ap.error("Pass --full to build client/public/audio/sanskrit_neural/")

    items = collect_bootcamp_items()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT_DIR / "manifest.json"
    manifest: dict[str, str] = {}
    if manifest_path.exists():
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
        if not (OUT_DIR / fname).exists():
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
