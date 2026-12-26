"""Original music and Foley, synchronized to the measured edit cues."""
import json
from pathlib import Path
import wave

import numpy as np


project = Path(__file__).parent
cue = json.loads((project / "cues.json").read_text())
rate = 48_000
duration = cue["duration"]
timeline = np.arange(round(rate * duration)) / rate
music = np.zeros((len(timeline), 2))
foley = np.zeros_like(music)
rng = np.random.default_rng(6026)


def place(bus, start, signal, gain, pan=0):
    first = max(0, round(start * rate))
    count = min(len(signal), len(bus) - first)
    left = np.sqrt((1 - pan) * 0.5)
    right = np.sqrt((1 + pan) * 0.5)
    bus[first:first + count] += signal[:count, None] * [left * gain, right * gain]


def tone(note, seconds, attack=0.013, decay=0.60):
    time = np.arange(round(seconds * rate)) / rate
    hz = 440 * 2 ** ((note - 69) / 12)
    phase = 2 * np.pi * hz * time
    air = np.sin(phase) + 0.19 * np.sin(phase * 2.001) + 0.059 * np.sin(phase * 3.004)
    env = (1 - np.exp(-time / attack)) * np.exp(-time / decay)
    return air * env * np.clip((seconds - time) / 0.19, 0, 1)


def tap(start, kind, pan=0):
    seconds, gain, frequency, decay = {
        "key": (0.09, 0.037, 810, 0.013),
        "case": (0.22, 0.046, 126, 0.043),
        "paper": (0.43, 0.055, 230, 0.115),
        "signal": (0.24, 0.027, 580, 0.052),
    }[kind]
    time = np.arange(round(seconds * rate)) / rate
    noise = rng.uniform(-1, 1, len(time))
    rough = noise - np.r_[0.0, noise[:-1]] * 0.68
    body = np.sin(2 * np.pi * (frequency - 22 * time) * time)
    if kind == "paper":
        body *= 0.14
        rough *= 0.68 * (0.70 + 0.30 * np.cos(2 * np.pi * 41 * time))
    elif kind == "signal":
        rough *= 0.07
    else:
        rough *= 0.32
    env = (1 - np.exp(-time / (0.024 if kind == "paper" else 0.002))) * np.exp(-time / decay)
    place(foley, start, (body + rough) * env, gain, pan)


progression = [(45, 52, 55, 59), (41, 48, 52, 55), (48, 55, 60, 64), (43, 50, 57, 62)]
bar = 3.02
for index, start in enumerate(np.arange(2.55, duration - 0.7, bar)):
    chord = progression[index % len(progression)]
    for offset, note, pan in zip([0, 0.19, 0.41, 0.80], chord, [0, -0.26, 0.29, 0.05]):
        place(music, start + offset, tone(note, 2.8, .058, 1.06), 0.017, pan)
    for offset, note in ((0.79, chord[0] + 12), (2.02, chord[1] + 12), (2.53, chord[2] + 12)):
        place(music, start + offset, tone(note, 0.73), 0.009, 0.15)

for offset, note in enumerate((57, 60, 64, 71)):
    place(music, cue["end"] + 0.17 * offset, tone(note, 2.6, .09, .98), 0.022, (offset - 1.5) / 6)

# Pull the score away underneath the objection, the lull, and the direct ask.
curve = [
    (0, 0), (2.45, 0), (3.10, .78), (cue["prompt"] - .28, .73),
    (cue["prompt"] + .06, .08), (cue["peel"] - .18, .08), (cue["peel"] + .48, .70),
    (cue["quiet"] - .49, .76), (cue["quiet"] + .19, .15), (cue["belief"] - .3, .12),
    (cue["belief2"], 1.04), (cue["appeal"] - .34, .96), (cue["appeal"] + .18, .10),
    (cue["follow"] + .17, .11), (cue["resume"], .81), (cue["end"], .99),
    (duration - .50, .72), (duration, 0),
]
music *= np.interp(timeline, *zip(*curve))[:, None]

for start, kind, pan in [
    (.11, "key", -.18), (cue["reveal"] + .15, "case", -.06),
    (cue["gallery2"], "key", .26), (cue["ram"] + .11, "case", .1),
    (cue["firstPrompt"] - .14, "paper", -.43), (cue["peel"] - .31, "paper", .47),
    (cue["peel"] + .23, "case", -.24), (cue["compare"] + .15, "paper", -.19),
    (cue["payoff"] + .13, "signal", .15), (cue["belief2"], "case", -.15),
    (cue["follow"] + .19, "key", 0), (cue["end"] + .35, "signal", .1),
]:
    tap(start, kind, pan)
for i in range(5):
    tap(cue["method"] + .67 + i * .53, "key" if i < 4 else "signal", (i - 2) / 7)
for i, offset in enumerate((.13, .25, .49, .58, .81)):
    tap(cue["edit"] + offset, "key", -.17 + i * .07)

# Low, nonperiodic room tone is kept continuous across the cuts.
knots = rng.uniform(-1, 1, round(duration * 320) + 2)
room = np.interp(timeline * 320, np.arange(len(knots)), knots) * 0.0025
room *= np.minimum(np.clip(timeline / .28, 0, 1), np.clip((duration - timeline) / .4, 0, 1))
sound = (music + foley + room[:, None]).clip(-1, 1)
with wave.open(str(project / "assets/som.wav"), "wb") as output:
    output.setparams((2, 2, rate, 0, "NONE", "not compressed"))
    output.writeframes(np.rint(sound * 32767).astype("<i2").tobytes())
