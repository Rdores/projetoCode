"""Render the original score for episode 001. Run from the episode directory."""

import subprocess
from pathlib import Path

import numpy as np


RATE = 24_000
LENGTH = 133.0
mix = np.zeros(round(LENGTH * RATE))

# Each passage has its own pulse and register. The break at 37 s leaves room for the jam.
PASSAGES = [
    (0.0, 36.85, 0.79, [(45, 52, 57, 60), (41, 48, 55, 57), (43, 50, 55, 59), (40, 47, 55, 59)], 0.83),
    (40.40, 70.90, 0.91, [(45, 52, 55, 60), (43, 50, 53, 58), (41, 48, 52, 57), (40, 47, 50, 56)], 0.62),
    (71.12, 101.35, 0.76, [(48, 55, 59, 64), (45, 52, 57, 60), (41, 48, 57, 60), (43, 50, 57, 59)], 0.78),
    (101.64, 122.9, 0.86, [(41, 48, 53, 57), (43, 50, 55, 59), (45, 52, 57, 60), (48, 55, 60, 64)], 0.72),
    (123.17, 132.96, 0.73, [(48, 55, 59, 64), (41, 48, 55, 60), (48, 55, 60, 64)], 0.67),
]


def pluck(start, stop, midi, gain, tail):
    first = round(start * RATE)
    size = max(0, round(min(stop - start, tail) * RATE))
    t = np.arange(size) / RATE
    phase = 2 * np.pi * 440 * 2 ** ((midi - 69) / 12) * t
    attack = 1 - np.exp(-t / .027)
    release = np.minimum(1, (size / RATE - t) / .13)
    partials = np.sin(phase) + .22 * np.sin(phase * 2.01) + .08 * np.sin(phase * 3.02)
    mix[first:first + size] += gain * attack * release * np.exp(-t / (tail * .35)) * partials


for start, stop, pulse, chords, level in PASSAGES:
    for bar, left in enumerate(np.arange(start, stop, pulse * 4)):
        chord = chords[bar % len(chords)]
        pluck(left, stop, chord[0] - 7, .021 * level, 2.1)
        for slot, step in enumerate((.0, .99, 2.26, 3.49)):
            at = left + pulse * step
            if at < stop:
                pluck(at, stop, chord[(slot + 1) % len(chord)], .019 * level, 1.36)
        if left + pulse * 2 < stop:
            pluck(left + pulse * 2, stop, chord[0] + 12, .011 * level, 1.13)

output = Path("assets/score.mp3")
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1",
     "-i", "pipe:0", "-c:a", "libmp3lame", "-b:a", "96k", str(output)],
    input=np.round(32767 * mix).astype("<i2").tobytes(),
    check=True,
)
