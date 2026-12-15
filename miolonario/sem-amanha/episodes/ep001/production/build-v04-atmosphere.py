"""Original deterministic air/room/traffic bed; not sampled crowd dialogue.

Usage: .venv/bin/python production/build-v04-atmosphere.py EVENTS_JSON OUT_WAV
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

RATE = 24000


def smooth(a, b, t):
    x = np.clip((t - a) / max(b - a, .001), 0, 1)
    return x * x * (3 - 2 * x)


def main():
    if len(sys.argv) != 3:
        raise SystemExit("Usage: build-v04-atmosphere.py EVENTS_JSON OUT_WAV")
    events = json.loads(Path(sys.argv[1]).read_text())
    duration = float(events["duration"])
    out = Path(sys.argv[2])
    if out.exists():
        raise FileExistsError(f"Refusing to overwrite {out}")
    rng = np.random.default_rng(20261215)
    length = int(duration * RATE)
    time = np.arange(length, dtype=np.float32) / RATE
    wind = sosfilt(butter(2, [85, 650], btype="bandpass",
                           fs=RATE, output="sos"),
                   rng.standard_normal(length).astype(np.float32))
    distant_traffic = sosfilt(butter(2, [48, 220], btype="bandpass",
                                      fs=RATE, output="sos"),
                             rng.standard_normal(length).astype(np.float32))
    room = sosfilt(butter(2, 105, btype="lowpass", fs=RATE, output="sos"),
                   rng.standard_normal(length).astype(np.float32))
    street = smooth(17.7, 18.2, time) * (1 - smooth(21.8, 23, time))
    campus = smooth(23.8, 24.4, time) * (1 - smooth(45, 46, time))
    classroom = smooth(46, 47, time) * (1 - smooth(68, 70, time))
    escape = smooth(68, 72, time) * (1 - smooth(98, 100, time))
    shelter = smooth(99.4, 102, time)
    traffic = .021 * (street + .36 * campus + .26 * shelter) * distant_traffic
    air = .014 * (street + .45 * campus + .23 * escape + .18 * shelter) * wind
    interior = .012 * (.5 * classroom + .32 * shelter) * room
    pressure = .0018 * escape * np.sin(2 * np.pi * 57 * time)
    audio = np.tanh((traffic + air + interior + pressure) * 1.8)
    out.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out), "wb") as file:
        file.setnchannels(1)
        file.setsampwidth(2)
        file.setframerate(RATE)
        file.writeframes(np.round(np.clip(audio, -1, 1) * 32767).astype("<i2").tobytes())
    out.with_suffix(".json").write_text(json.dumps({
        "origin": "original deterministic filtered noise; no external media",
        "duration": duration,
        "features": ["air", "distant traffic/room pressure"],
        "notIncluded": ["crowd voices", "alarm", "sirens", "footsteps"],
        "status": "synthetic atmosphere candidate; audition pending",
        "peakDbFS": round(float(20*np.log10(max(np.max(np.abs(audio)), 1e-9))), 2)
    }, indent=2) + "\n")
    print(f"original atmosphere {duration:.3f}s, peak {np.max(np.abs(audio)):.5f}")


if __name__ == "__main__":
    main()
