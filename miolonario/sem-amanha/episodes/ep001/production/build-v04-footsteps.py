"""Place original series-library step samples under Lucas' movement (preview mix)."""
import json
import sys
import wave
from pathlib import Path

import numpy as np

RATE = 24000


def sample(path):
    with wave.open(str(path), "rb") as wav:
        if wav.getframerate() != RATE or wav.getnchannels() != 1 or wav.getsampwidth() != 2:
            raise ValueError(f"Unexpected sample format: {path}")
        return np.frombuffer(wav.readframes(wav.getnframes()), dtype="<i2").astype(np.float32) / 32768


def main():
    if len(sys.argv) != 4:
        raise SystemExit("Usage: build-v04-footsteps.py EVENTS_JSON LIBRARY_WAV_DIR OUTPUT_WAV")
    events = json.loads(Path(sys.argv[1]).read_text())
    library = Path(sys.argv[2])
    output = Path(sys.argv[3])
    if output.exists():
        raise FileExistsError(f"Refusing to overwrite {output}")
    duration = float(events["duration"])
    a = sample(library / "passo-piso-01.wav")
    b = sample(library / "passo-piso-02.wav")
    mix = np.zeros(int(duration * RATE), dtype=np.float32)
    count = 0
    # Step tempo is provisional until animation-contact QA; no unlicensed samples.
    for start, stop, interval, level in [(25.0, 43.5, .82, .17),
                                         (73.8, 80, .49, .27),
                                         (80.2, 91.2, .42, .30),
                                         (91.4, 99, .51, .24)]:
        for t in np.arange(start, stop, interval):
            clip = (a if count % 2 == 0 else b).copy()
            clip[:96] *= np.linspace(0, 1, 96, dtype=np.float32)
            clip[-96:] *= np.linspace(1, 0, 96, dtype=np.float32)
            offset = round(t * RATE)
            end = min(len(mix), offset + len(clip))
            mix[offset:end] += clip[:end-offset] * level
            count += 1
    mix = np.clip(mix, -.95, .95)
    output.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(output), "wb") as wav:
        wav.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        wav.writeframes(np.round(mix * 32767).astype("<i2").tobytes())
    print(f"{count} original step cues, {duration:.3f}s")


if __name__ == "__main__":
    main()
