"""Validate production PCM and derive frame-accurate dialogue cues."""
import hashlib
import json
import math
import struct
import wave
from pathlib import Path


EPISODE = Path(__file__).resolve().parent.parent
manifest = json.loads((EPISODE / "manifesto-audio.json").read_text())


def read_pcm(relative_path):
    with wave.open(str(EPISODE / relative_path)) as source:
        assert (source.getnchannels(), source.getsampwidth(), source.getframerate()) == (1, 2, 24000)
        return source.readframes(source.getnframes())


def sample(seconds):
    return round(seconds * 24000)


reference = read_pcm(manifest["audio_sequencial"])
sources = {path: read_pcm(path) for path in manifest["fontes_por_personagem"].values()}
assert len(reference) == sample(manifest["duracao_total_s"]) * 2
lines = {line["id"]: line for line in manifest["falas"]}
order = manifest["ordem_narrativa"]
assert len(order) == len(set(order)) == len(lines) == 28
assert set(order) == set(lines)
cursor = 0
cues = {}
for key in order:
    line = lines[key]
    start, end = (line[f"{edge}_na_referencia_s"] for edge in ("inicio", "fim"))
    lo, hi = sample(start) * 2, sample(end) * 2
    assert lo >= cursor and not any(reference[cursor:lo]), key
    source = sources[manifest["fontes_por_personagem"][line["personagem"]]]
    assert line["wav"] in sources and sources[line["wav"]] is source, key
    pcm = reference[lo:hi]
    assert pcm and pcm == source[2 * sample(line["inicio_s"]):2 * sample(line["fim_s"])], key
    cursor = hi
    frames = []
    if key.startswith("L"):
        samples = struct.unpack(f"<{len(pcm) // 2}h", pcm)
        offset = start - line["inicio_s"]
        for frame in range(math.ceil(start * 30), math.ceil(end * 30)):
            time = frame / 30
            left = max(0, sample(time - start) - 240)
            window = samples[left:left + 800]
            rms = math.sqrt(sum(value * value for value in window) / max(len(window), 1))
            word = next((item["word"].strip(" ,.!?…").lower() for item in line["palavras"]
                         if item["start"] + offset - .035 <= time <= item["end"] + offset + .035), "")
            if word and rms > 260:
                shape = "round" if any(vowel in word for vowel in "ouóô") else "wide" if "e" in word else "open"
                frames.append([frame, shape, round(min(1, .34 + rms / 4700), 2)])
    cues[key] = {"start": start, "end": end, "speaker": line["personagem"], "mouth": frames}

assert cursor == len(reference)
for gap in manifest["pausas_de_montagem"]:
    assert sample(cues[gap["antes"]]["start"]) - sample(cues[gap["apos"]]["end"]) == sample(gap["duracao_s"])

state = {"seconds": manifest["duracao_total_s"], "fps": 30, "lines": cues,
         "pcm_sha256": hashlib.sha256(reference).hexdigest()}
encoded = json.dumps(state, ensure_ascii=False, separators=(",", ":"))
(EPISODE / "production/cues.js").write_text(f"window.broncaCues = {encoded};\n")
print(f"{len(cues)} falas idênticas às fontes; silêncio digital validado; {state['seconds']:.3f} s.")
