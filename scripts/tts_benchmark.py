"""Compare Gemini voices; each voice consumes one API request."""
import argparse
import subprocess
import time
import json
from pathlib import Path

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--voices", nargs="+", default=["Charon"])
    p.add_argument("--text", default="Imagine acordar amanhã e descobrir que todo o dinheiro perdeu seu valor.")
    p.add_argument("--style", default="Brazilian Portuguese, cinematic documentary, natural pauses")
    p.add_argument("--output-dir", default="tts-lab/outputs")
    a = p.parse_args()
    folder = Path(a.output_dir)
    folder.mkdir(parents=True, exist_ok=True)
    for voice in a.voices:
        if not voice.isalpha():
            p.error("Identificador de voz inválido")
        output = folder / (voice + ".wav")
        start = time.monotonic()
        subprocess.run(["node", str(Path(__file__).with_name("gemini_tts.mjs")), str(output), voice, a.style], input=a.text, text=True, check=True)
        print(json.dumps({"voice": voice, "file": str(output), "seconds": round(time.monotonic()-start, 2)}, ensure_ascii=False))
if __name__ == "__main__":
    main()
