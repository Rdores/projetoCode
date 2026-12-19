"""Corta lotes do Gemini nos limites transcritos sem regravar frases."""
import csv
import re
import subprocess
import sys
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

from faster_whisper import WhisperModel


def terms(text):
    text = unicodedata.normalize("NFKD", text.lower()).encode("ascii", "ignore").decode()
    return re.findall(r"[a-z0-9]+", text)


directory = Path(sys.argv[1]).resolve() / "voz"
with Path(__file__).with_name("roteiro.tsv").open() as source:
    script = {line[0]: line[3] for line in csv.reader(source, delimiter="\t")}
for batch in sorted(directory.glob("*-*.wav")):
    ids = batch.stem.split("-")
    if not all(item in script for item in ids):
        continue
    if all((directory / f"{item}.wav").exists() for item in ids):
        continue
    try:
        model
    except NameError:
        model = WhisperModel("base", device="cpu", compute_type="int8", local_files_only=True)
    segments, info = model.transcribe(str(batch), language="pt", word_timestamps=True,
                                      condition_on_previous_text=False, beam_size=5)
    words = [(token, word.start, word.end) for segment in segments for word in segment.words or []
             for token in terms(word.word)]
    cuts = [0]
    lower = 0
    for item in ids[1:]:
        wanted = terms(script[item])[:7]
        options = []
        for i in range(lower + 5, len(words) - len(wanted)):
            if wanted[0] != words[i][0]:
                continue
            score = max(SequenceMatcher(None, wanted, [word[0] for word in words[i:i + width]],
                                        autojunk=False).ratio()
                        for width in range(len(wanted) - 2, len(wanted) + 2))
            if score >= 0.61:
                options.append((score, -i))
        if not options:
            raise RuntimeError(f"{batch.name}: início de {item} não identificado: {' '.join(wanted)}")
        i = -max(options)[1]
        boundary = (words[i - 1][2] + words[i][1]) / 2
        cuts.append(boundary)
        lower = i
    cuts.append(info.duration)
    for item, start, end in zip(ids, cuts, cuts[1:]):
        dest = directory / f"{item}.wav"
        if dest.exists():
            continue
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-n", "-ss", str(start),
                        "-i", str(batch), "-t", str(end - start), "-c:a", "pcm_s16le", str(dest)],
                       check=True)
        print(f"{item} / {batch.name}: {start:.3f}–{end:.3f}s", flush=True)
