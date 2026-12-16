"""Sintetiza 13 trechos Gemini, monta WAV e transcreve a faixa integral.

Trechos existentes não são regenerados; nunca substitui Gemini por outro motor.
"""
import json
from pathlib import Path
import subprocess
import sys
import wave

P = Path(__file__).resolve().parent
ROOT = P.parents[2]
CLIPS = P / "assets" / "trechos"
CLIPS.mkdir(parents=True, exist_ok=True)
SCRIPT = json.loads((P / "roteiro.json").read_text())
STYLE = ("Brazilian Portuguese, warm scientific documentary, natural conversational rhythm, "
         "gentle intelligent humor, clear chemical terms and articulate pronunciation; "
         "pause briefly before revelations, say only the supplied text.")


def run(args, **kw):
    return subprocess.run(args, check=True, **kw)


def info(path):
    result = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                  "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
                 capture_output=True, text=True)
    return float(result.stdout)


def main():
    for i, scene in enumerate(SCRIPT):
        file = CLIPS / f"{scene['id']}.wav"
        if not file.is_file():
            print(f"Gerando {i+1}/13 {scene['id']}", flush=True)
            run(["node", str(ROOT / "scripts/gemini_tts.mjs"), str(file), "Charon", STYLE],
                input=scene["text"], text=True)
        if info(file) < 1:
            raise ValueError(f"Áudio curto/corrompido: {file}")

    output = P / "assets" / "voz.wav"
    scenes = []
    with wave.open(str(output), "wb") as combined:
        combined.setnchannels(1)
        combined.setsampwidth(2)
        combined.setframerate(24000)
        silence = b"\0" * (round(0.32 * 24000) * 2)
        for i, scene in enumerate(SCRIPT):
            if i:
                combined.writeframes(silence)
            start = combined.tell() / 24000
            file = CLIPS / f"{scene['id']}.wav"
            with wave.open(str(file)) as fragment:
                if (fragment.getnchannels(), fragment.getsampwidth(), fragment.getframerate()) != (1, 2, 24000):
                    raise ValueError(f"Formato WAV inesperado: {file}")
                combined.writeframes(fragment.readframes(fragment.getnframes()))
            scenes.append({"id":scene["id"],"title":scene["title"],"start":round(start,6),
                           "speechEnd":round(combined.tell()/24000,6)})
        duration = combined.tell() / 24000
    total = duration + .65
    for i, scene in enumerate(scenes):
        scene["end"] = scenes[i+1]["start"] if i+1<len(scenes) else total
    (P / "assets" / "cenas.json").write_text(
        json.dumps({"width":720,"height":1280,"fps":30,"voiceDuration":duration,
                    "duration":total,"scenes":scenes}, ensure_ascii=False,indent=2)+"\n")
    print(f"Voz montada: {duration:.3f}s; alinhando palavras", flush=True)
    run([sys.executable, str(ROOT/"scripts/audio_pipeline.py"),
         " ".join(x["text"] for x in SCRIPT), str(output), "--input-audio", str(output)])
    transcript_path = output.with_suffix(".json")
    transcript = json.loads(transcript_path.read_text())
    # A faixa foi importada pelo alinhador, mas seus 13 trechos têm origem Gemini.
    transcript.update(engine="gemini-3.8-flash-tts", voice="Charon", style=STYLE)
    transcript_path.write_text(json.dumps(transcript, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
