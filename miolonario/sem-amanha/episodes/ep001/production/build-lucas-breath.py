"""Original, deterministic, close-miked subjective breath stem for V04.1.

No sampled voices, no external media. The mixed stem is intentionally quieter
under dialogue; in/out positions come from the V04 timeline, never V03.
Usage: .venv/bin/python production/build-lucas-breath.py TIMING_JSON OUT_WAV
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

RATE = 48000


def clamp(x):
    return max(0.0, min(1.0, x))


def ramp(t, start, end):
    return clamp((t - start) / max(end - start, .001))


def build(timeline):
    duration = float(timeline["duration"])
    cues = timeline["events"]
    def at(key):
        return float(cues[key])
    rise = at("lucas_stands_to_flee")
    stairs = at("stairs_first_tread")
    close = at("p1_latches_after_lucas")
    recover = at("lucas_reaches_window")
    if not 0 < rise < stairs < close < recover < duration:
        raise ValueError("Breath needs physically ordered V04 actions")
    rng = np.random.default_rng(140207)
    pcm = np.zeros(round(duration * RATE), dtype=np.float32)
    times = []
    time = rise + .22
    event = 0
    while time < min(duration, recover + 5):
        effort = (ramp(time, rise, stairs) * .62 +
                  (ramp(time, stairs, close) * .38 if time < close else 0))
        if time >= close:
            effort = max(.10, 1 - ramp(time, close, recover + 4))
        effort = clamp(effort)
        # Different but repeatable inhale/exhale lengths. Faster while sprinting,
        # longer recoveries and occasional involuntary breaks after the door.
        period = 2.65 - 1.42 * effort + rng.uniform(-.095, .095)
        if time >= close:
            period += .25 * ramp(time, close, recover)
        inhale = .34 * period
        exhale = .53 * period
        times.append({"at":round(time, 3),"effort":round(effort, 3),
                      "inhale":round(inhale, 3),"exhale":round(exhale, 3)})
        for phase, length, offset, low, high, gain in (
            ("inhale", inhale, 0, 180, 2100, .105),
            ("exhale", exhale, inhale + .10 * period, 110, 1250, .085)
        ):
            start = time + offset
            a = max(0, int(start * RATE))
            b = min(len(pcm), int((start + length) * RATE))
            n = b - a
            if n < 1:
                continue
            duration_local = n / RATE
            raw = rng.standard_normal(n).astype(np.float32)
            # A narrow warm/muffled band puts the microphone in Lucas's chest,
            # not at a disembodied room position. No binaural claims.
            band = butter(2, [low, high], btype="bandpass", fs=RATE, output="sos")
            filtered = sosfilt(band, raw)
            u = np.linspace(0, 1, n, endpoint=False)
            attack = np.minimum(1, u * (7.4 if phase == "inhale" else 5.8))
            release = np.minimum(1, (1-u) * 4.5)
            envelope = np.maximum(0, attack * release) ** .85
            wobble = 1 + .10*np.sin(2*np.pi*(3.8 + effort*2)*u*duration_local)
            audible = (.42 + effort*.58) * gain
            pcm[a:b] += filtered * envelope * wobble * audible
        time += period
        event += 1
    # Soft protect only; this stem is mixed below speech.
    pcm = np.tanh(pcm * 1.7) / 1.7
    return pcm, times


def main():
    if len(sys.argv) != 3:
        raise SystemExit("Usage: build-lucas-breath.py V04_TIMING_JSON OUT_WAV")
    timeline = json.loads(Path(sys.argv[1]).read_text())
    pcm, events = build(timeline)
    target = Path(sys.argv[2])
    if target.exists():
        raise FileExistsError(f"Refusing to overwrite existing stem: {target}")
    target.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(target), "wb") as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(RATE)
        out.writeframes(np.round(np.clip(pcm, -1, 1) * 32767).astype("<i2").tobytes())
    manifest = {
        "schema": 1, "origin": "original deterministic filtered noise; no external samples",
        "emitter": "listener/Lucas", "rate": RATE,
        "timingSource": str(sys.argv[1]), "seconds": len(pcm)/RATE,
        "peakDbFS": round(float(20*np.log10(max(np.max(np.abs(pcm)), 1e-9))), 2),
        "breaths": events,
        "status": "synthetic close-miked breath candidate; audition pending; no dialogue or steps"
    }
    target.with_suffix(".json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+"\n")
    print(f"{len(events)} distinct breaths; {manifest['seconds']:.3f} s; {manifest['peakDbFS']} dBFS")


if __name__ == "__main__":
    main()
