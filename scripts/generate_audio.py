#!/usr/bin/env python3
"""
Generatore Audio MP3 HD per le Videolezioni di Teoria dei Segnali (9 CFU)
Usa Microsoft Edge Neural TTS (edge-tts) con la voce it-IT-DiegoNeural.

Per ogni modulo:
  1. Legge gli step e i beat estratti da esame/videolezione-*.js
  2. Genera ogni beat con it-IT-DiegoNeural (parlato naturale italiano)
  3. Unisce i beat dello stesso step con una breve pausa pulita (0.45s di silenzio
     MPEG-2 Layer III a 24kHz 48kbps mono, identico al formato di edge-tts!)
  4. Salva audio/<mod_id>/step-01.mp3 ... step-NN.mp3
  5. Salva audio/<mod_id>/manifest.json e audio/<mod_id>/manifest.js
     con i timestamp ESATTI (start, end, dur) di ogni beat per la sincronizzazione
     1-a-1 tra audio.currentTime e timeline GSAP!
"""

import asyncio
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts
from mutagen.mp3 import MP3

VOICE = "it-IT-DiegoNeural"
RATE = "-14%"   # Ritmo calmo, disteso e chiaro come una spiegazione di un professore in aula
PITCH = "-2Hz"  # Timbro leggermente più caldo e posato
PAUSE_SEC = 0.85  # Respiro naturale tra una formula e la successiva

ROOT = Path(__file__).resolve().parent.parent
AUDIO_ROOT = ROOT / "audio"

MODULES = [
    ("mod-1a", ROOT / "esame" / "videolezione-t01-02.js"),
    ("mod-1b", ROOT / "esame" / "videolezione-t03.js"),
    ("mod-2",  ROOT / "esame" / "videolezione-t04-05.js"),
    ("mod-3",  ROOT / "esame" / "videolezione-t06-07.js"),
    ("mod-4a", ROOT / "esame" / "videolezione-t08-09.js"),
    ("mod-4b", ROOT / "esame" / "videolezione-t10-12.js"),
    ("mod-4c", ROOT / "esame" / "videolezione-t17.js"),
    ("mod-5a", ROOT / "esame" / "videolezione-t13-14.js"),
    ("mod-5b", ROOT / "esame" / "videolezione-t15-16.js"),
    ("mod-6",  ROOT / "esame" / "videolezione-t20-21.js"),
    ("mod-7",  ROOT / "esame" / "videolezione-t22-24.js"),
    ("mod-8a", ROOT / "esame" / "videolezione-t25.js"),
    ("mod-9",  ROOT / "esame" / "videolezione-t27-28.js"),
]


def extract_steps_from_js(js_path: Path):
    """Estrae STEPS (id, title, beats[].speak) dal file JS tramite Node VM."""
    extractor = r"""
const fs = require('fs');
const vm = require('vm');
const code = fs.readFileSync(process.argv[1], 'utf8');
let captured = null;
const sandbox = {
  window: {
    TDSVideoLesson: {
      gfx: { COL: {}, clearBoard(){}, drawPill(){}, drawArrow(){}, drawAxes(){}, clamp(v,a,b){return Math.max(a,Math.min(b,v));}, easeOutCubic(x){return x;} },
      svg: { COL: {} },
      mount(steps) { captured = steps; }
    }
  },
  Math, Number, String, Array, Object, Float64Array, console
};
vm.runInNewContext(code, sandbox);
if (!Array.isArray(captured)) {
  console.error('Failed to capture STEPS from ' + process.argv[1]);
  process.exit(1);
}
const out = captured.map((s, idx) => ({
  index: idx,
  id: s.id,
  beats: (s.beats || []).map((b, bIdx) => ({
    index: bIdx,
    speak: (b.speak || b.text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  }))
}));
process.stdout.write(JSON.stringify(out));
"""
    proc = subprocess.run(
        ["node", "-e", extractor, str(js_path)],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(proc.stdout)


def make_silence_mp3_24k_48k(duration_sec: float = 0.45) -> bytes:
    """
    Genera frame MP3 silenziosi MPEG-2 Layer III, 24 kHz, 48 kbps, mono (CBR),
    ESATTAMENTE compatibili con l'output standard di edge-tts (audio-24khz-48kbitrate-mono-mp3).
    Ogni frame MPEG-2 Layer III ha 576 campioni -> 576 / 24000 = 0.024 secondi/frame.
    Dimensione frame = int(72 * 48000 / 24000) = 144 byte.
    Header 4 byte: 0xFF 0xF3 0x64 0xC4
      - 0xFF 0xF3: sync (11 bit) + MPEG-2 (10) + Layer III (01) + no CRC (1)
      - 0x64: bitrate index 6 (48 kbps in MPEG-2 L3) + sample rate index 0 (24000 Hz) + padding 0 + private 0
      - 0xC4: mono (11) + mode ext 00 + copyright 0 + original 1 + emphasis 00
    """
    frame_dur = 576.0 / 24000.0  # 0.024 s
    n_frames = max(1, int(round(duration_sec / frame_dur)))
    header = bytes([0xFF, 0xF3, 0x64, 0xC4])
    frame = header + bytes(144 - 4)
    return frame * n_frames


def strip_id3_tags(mp3_bytes: bytes) -> bytes:
    """Rimuove eventuali tag ID3v2 all'inizio e ID3v1 alla fine per concatenazione pulita."""
    data = mp3_bytes
    if data[:3] == b"ID3" and len(data) >= 10:
        size = (
            ((data[6] & 0x7F) << 21)
            | ((data[7] & 0x7F) << 14)
            | ((data[8] & 0x7F) << 7)
            | (data[9] & 0x7F)
        )
        data = data[10 + size :]
    if len(data) >= 128 and data[-128:-125] == b"TAG":
        data = data[:-128]
    return data


async def synthesize_beat_bytes(text: str, retries: int = 3) -> bytes:
    """Sintetizza un singolo beat in MP3 tramite edge-tts it-IT-DiegoNeural."""
    last_err = None
    for attempt in range(1, retries + 1):
        try:
            comm = edge_tts.Communicate(text, voice=VOICE, rate=RATE, pitch=PITCH)
            chunks = []
            async for chunk in comm.stream():
                if chunk["type"] == "audio":
                    chunks.append(chunk["data"])
            raw = b"".join(chunks)
            if len(raw) < 200:
                raise RuntimeError("Audio stream troppo corto")
            return strip_id3_tags(raw)
        except Exception as exc:
            last_err = exc
            if attempt < retries:
                await asyncio.sleep(1.5 * attempt)
    raise RuntimeError(f"edge-tts fallito dopo {retries} tentativi: {last_err}")


def measure_mp3_duration(mp3_bytes: bytes) -> float:
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
        tf.write(mp3_bytes)
        tmp_path = tf.name
    try:
        info = MP3(tmp_path).info
        return float(info.length)
    finally:
        try:
            os.remove(tmp_path)
        except OSError:
            pass


async def generate_module(mod_id: str, js_path: Path):
    print(f"\n=== Modulo {mod_id} ({js_path.name}) ===")
    steps = extract_steps_from_js(js_path)
    out_dir = AUDIO_ROOT / mod_id
    out_dir.mkdir(parents=True, exist_ok=True)

    silence_gap = make_silence_mp3_24k_48k(PAUSE_SEC)
    gap_dur = measure_mp3_duration(silence_gap)
    manifest_steps = []

    for step in steps:
        s_idx = step["index"]
        s_id = step["id"]
        step_filename = f"step-{s_idx + 1:02d}.mp3"
        step_path = out_dir / step_filename

        combined_parts = []
        beats_meta = []
        cursor = 0.0

        print(f"  Step {s_idx + 1:02d}/{len(steps):02d} [{s_id}] ({len(step['beats'])} beat)...", flush=True)

        for b_idx, beat in enumerate(step["beats"]):
            if b_idx > 0:
                combined_parts.append(silence_gap)
                cursor += gap_dur

            beat_bytes = await synthesize_beat_bytes(beat["speak"])
            beat_dur = measure_mp3_duration(beat_bytes)

            beats_meta.append({
                "index": b_idx,
                "start": round(cursor, 3),
                "end": round(cursor + beat_dur, 3),
                "dur": round(beat_dur, 3),
            })
            combined_parts.append(beat_bytes)
            cursor += beat_dur

        combined_mp3 = b"".join(combined_parts)
        step_path.write_bytes(combined_mp3)
        real_total = round(MP3(str(step_path)).info.length, 3)

        # Riallinea l'ultimo beat alla durata reale esatta del file MP3 finale
        if beats_meta:
            beats_meta[-1]["end"] = real_total
            beats_meta[-1]["dur"] = round(max(0.5, real_total - beats_meta[-1]["start"]), 3)

        manifest_steps.append({
            "index": s_idx,
            "id": s_id,
            "src": f"../audio/{mod_id}/{step_filename}",
            "duration": real_total,
            "beats": beats_meta,
        })
        print(f"    -> {step_filename}: {real_total:.2f}s ({len(combined_mp3) // 1024} KB)", flush=True)

    total_sec = round(sum(s["duration"] for s in manifest_steps), 3)
    manifest = {
        "module": mod_id,
        "voice": VOICE,
        "rate": RATE,
        "totalDuration": total_sec,
        "steps": manifest_steps,
    }

    json_path = out_dir / "manifest.json"
    js_manifest_path = out_dir / "manifest.js"
    json_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    js_manifest_path.write_text(
        f"window.TDS_AUDIO_MANIFEST = {json.dumps(manifest, indent=2, ensure_ascii=False)};\n",
        encoding="utf-8",
    )
    print(f"  OK {mod_id}: {len(manifest_steps)} MP3 generati, durata totale {total_sec:.1f}s ({total_sec/60:.1f} min)")


async def main():
    filter_ids = set(sys.argv[1:])
    targets = [(mid, path) for mid, path in MODULES if not filter_ids or mid in filter_ids]
    if not targets:
        print("Nessun modulo selezionato.")
        sys.exit(1)
    for mod_id, js_path in targets:
        await generate_module(mod_id, js_path)
    print("\nTUTTI I FILE AUDIO DIEGO NEURAL MP3 SONO STATI GENERATI CON SUCCESSO!")


if __name__ == "__main__":
    asyncio.run(main())
