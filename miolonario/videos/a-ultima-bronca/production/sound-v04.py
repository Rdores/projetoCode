"""Prepare the recut from approved PCM and synthesize an independent Foley stem."""
import json
import math
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np


episode = Path(__file__).resolve().parent.parent
manifest = json.loads((episode / "manifesto-audio.json").read_text())
edit = json.loads((episode / "production/edicao-v04.json").read_text())
lines = {line["id"]: line for line in manifest["falas"]}
insert = lines[edit["inserir_antes_da_fala"]]["inicio_na_referencia_s"]
extra = edit["respiro_adicional_s"]
duration = manifest["duracao_total_s"] + extra
fps = edit["fps"]
sample_rate = 24000


def samples(seconds):
    return round(seconds * sample_rate)


def cue(name, edge="inicio"):
    value = lines[name][f"{edge}_na_referencia_s"]
    return value + (extra if value >= insert else 0)


def wave_file(path, data):
    with wave.open(str(path), "wb") as source:
        source.setparams((1, 2, sample_rate, 0, "NONE", "not compressed"))
        source.writeframes(data)


with wave.open(str(episode / manifest["audio_sequencial"]), "rb") as source:
    assert (source.getnchannels(), source.getsampwidth(), source.getframerate()) == (1, 2, sample_rate)
    approved = source.readframes(source.getnframes())
splice = samples(insert) * 2
dialogue = approved[:splice] + bytes(samples(extra) * 2) + approved[splice:]
assert dialogue[:splice] + dialogue[splice + samples(extra) * 2:] == approved

audio = episode / "audio"
effects = np.zeros(samples(duration), dtype=np.float64)
random = np.random.default_rng(1403)


def timebase(length):
    return np.arange(samples(length)) / sample_rate


def noise(t, low, high):
    freqs = np.fft.rfftfreq(len(t), 1 / sample_rate)
    spectrum = np.fft.rfft(random.standard_normal(len(t)))
    high_pass = 1 - np.exp(-(freqs / low) ** 2)
    low_pass = np.exp(-(freqs / high) ** 2)
    audio = np.fft.irfft(spectrum * high_pass * low_pass, len(t))
    return audio / max(np.max(np.abs(audio)), 1e-8)


def put(at, data, peak):
    level = np.max(np.abs(data))
    assert level > 0
    start = samples(at)
    stop = start + len(data)
    assert 0 <= start < stop <= len(effects)
    effects[start:stop] += data / level * peak


def fabric(at, length, peak, weight):
    t = timebase(length)
    cloth = noise(t, 180, 2100) * (.63 + .37 * np.sin(51 * t + 1.3) ** 2)
    mattress = np.sin(2 * np.pi * (93*t - 25*t*t)) * np.exp(-t*9)
    put(at, (cloth + weight*mattress) * np.sin(np.pi * t / length)**1.7, peak)


def tone(at, length, first, last, peak):
    t = timebase(length)
    phase = 2 * np.pi * (first*t + (last-first)*t*t/(2*length))
    vibration = np.sin(phase) + .27*np.sin(phase*2.01) + .085*np.sin(phase*3.03)
    softened = .82*vibration + .18*noise(t, 110, 1080)
    envelope = np.sin(np.pi*t/length)**1.65
    put(at, softened * envelope, peak)


def clock(at, peak):
    length = .14
    t = timebase(length)
    strike = .7*noise(t, 490, 2860) + .3*np.sin(2*np.pi*960*t)
    put(at, strike * np.minimum(1,t/.018) * np.exp(-t*36) * np.sin(np.pi*t/length)**.36, peak)


rest_start = cue("L06", "fim")
fabric(cue("L05") + .87, .72, .047, .04)
fabric(rest_start + .38, 1.45, .066, .25)
fabric(rest_start + 1.58, .87, .067, .55)
tone(rest_start + 2.23, 4.7, 120, 176, .052)
for index, shift in enumerate((2.28, 3.10, 3.94, 4.83, 5.82)):
    clock(rest_start + shift, .069 - index*.008)
tone(rest_start + 5.55, 1.53, 175, 140, .043)
tone(cue("L03")-.24, 1.45, 154, 131, .026)
fabric(cue("L11","fim")+.58, .87, .063, .22)
tone(cue("N02")+1.2, 3.8, 108, 158, .032)
for name, lead, pitch in (("N03",.7,170), ("N03",3.30,195),("N05",2.55,152),("N07",2.0,179),("N13",3.36,144)):
    tone(cue(name)+lead, 1.62, pitch, pitch*.83, .030)
tone(cue("N14"), 2.25, 142, 120, .025)
assert np.max(np.abs(effects)) < .16

for label, pcm in (("falas-v04",dialogue), ("efeitos-v04", np.round(effects*32767).astype("<i2").tobytes())):
    with tempfile.TemporaryDirectory() as work:
        path = Path(work) / "track.wav"
        wave_file(path, pcm)
        subprocess.run(["ffmpeg","-v","error","-y","-i",str(path),"-c:a","flac",str(audio / f"{label}.flac")],check=True)

formatted = {"sourceCut": insert, "extra": extra, "fps": fps,
             "duration": math.ceil(duration * fps) / fps, "sourceSeconds": duration}
(episode / "production/edit-v04.js").write_text("window.broncaEdit = " + json.dumps(formatted) + ";\n")
print(f"PCM sem alterações: {duration:.3f}s após inserir {extra:.2f}s. Pico foley: {np.max(np.abs(effects)):.3f}.")
