"""Deterministic original mono 24 kHz sound bed: feet, breath, corridor tone.

Run with ../../../../.venv/bin/python from the repository root; no downloads.
This is authored sound design for the microtest, not a sampled recording.
"""
import math
import wave
from pathlib import Path
import numpy as np

RATE = 24000
DURATION = 5
n = RATE * DURATION
rng = np.random.default_rng(20261214)
time = np.arange(n, dtype=np.float64) / RATE
sound = (
    0.018 * np.sin(2 * np.pi * 88 * time)
    + 0.009 * np.sin(2 * np.pi * 124 * time + 0.4)
    + 0.003 * rng.standard_normal(n)
)

# 0.667 s stride / two contacts per stride, left and right in alternation.
for foot in range(16):
    start = int((foot * .3333 + .085) * RATE)
    length = min(int(.17 * RATE), n - start)
    if length <= 0:
        continue
    q = np.arange(length, dtype=np.float64) / RATE
    env = np.exp(-q * 29) * (1 - np.exp(-q * 140))
    dust = rng.standard_normal(length)
    smooth = np.convolve(dust, np.ones(95) / 95, mode="same")
    step = (0.17 * np.sin(2 * np.pi * 82 * q) + 0.28 * smooth) * env
    sound[start : start + length] += step * (1 if foot % 2 == 0 else .88)

# Breaths are intentionally soft and opposite the alternating foot contacts.
for breath in (0.28, 1.55, 3.04, 4.32):
    start = int(breath * RATE)
    length = min(int(.53 * RATE), n - start)
    q = np.arange(length, dtype=np.float64) / RATE
    noise = rng.standard_normal(length)
    smooth = np.convolve(noise, np.ones(11) / 11, mode="same")
    envelope = np.sin(np.pi * q / .53) ** 2
    sound[start : start + length] += 0.025 * smooth * envelope

sound *= 0.78 / max(1, np.max(np.abs(sound)) / .75)
dest = Path(__file__).parent / "audio" / "foley.wav"
dest.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(dest), "wb") as wav:
    wav.setnchannels(1)
    wav.setsampwidth(2)
    wav.setframerate(RATE)
    wav.writeframes((np.clip(sound, -1, 1) * 32767).astype("<i2").tobytes())
print(dest, "seconds:", len(sound) / RATE)
