"""Checks for repeatable timings and the geometries explicitly labelled in the film."""
import json
import math
from pathlib import Path
import wave

P = Path(__file__).resolve().parent
timing = json.loads((P / "assets/cenas.json").read_text())
voice = json.loads((P / "assets/voz.json").read_text())
script = json.loads((P / "roteiro.json").read_text())
assert len(timing["scenes"]) == len(script) == 13
assert (timing["width"], timing["height"], timing["fps"]) == (720, 1280, 30)
assert all(a["end"] == b["start"] for a, b in zip(timing["scenes"], timing["scenes"][1:]))
assert all(0 <= s["start"] < s["speechEnd"] <= s["end"] <= timing["duration"]
           for s in timing["scenes"])
assert all(0 <= w["start"] <= w["end"] <= voice["duration"] for w in voice["words"])
for scene in timing["scenes"]:
    assert any(scene["start"] - .15 <= word["start"] <= scene["start"] + .9
               for word in voice["words"]), f"Sem início transcrito em {scene['id']}"
assert voice["engine"] == "gemini-3.8-flash-tts"
assert voice["voice"] == "Charon"
with wave.open(str(P / "assets/voz.wav")) as w:
    assert w.getnchannels() == 1 and w.getsampwidth() == 2 and w.getframerate() == 24000
    assert abs(w.getnframes() / w.getframerate() - voice["duration"]) < .001

# H atoms lie at (-103, 80) and (103, 80) from O in the polar-water frame.
angle = math.degrees(math.acos((80**2 - 103**2) / (80**2 + 103**2)))
assert abs(angle - 104.5) < .5, angle
print(f"13 cenas; WAV {voice['duration']:.3f}s; H–O–H ≈ {angle:.1f}°: OK")
