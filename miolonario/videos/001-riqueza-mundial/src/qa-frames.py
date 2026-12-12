"""Extract original-size QA frames and generate contact sheets from the final MP4."""

import argparse
import re
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont


EPISODE = Path(__file__).resolve().parent.parent
BEATS = (
    (0, "Gancho"), (3.6, "Redistribuição"), (7.9, "O planeta"), (17.8, "A amostra"),
    (22, "Cobertura"), (28.9, "População"), (34.5, "O resultado"), (36.35, "Recém-nascido"),
    (38.8, "A ficha emperra"), (43.6, "O imóvel"), (45.4, "O saldo"), (51, "Liquidez"),
    (59.75, "Os bens"), (70, "A rua à venda"), (75.4, "A parte entregue"), (80, "A família"),
    (84, "Saúde e escola"), (86.2, "A largada"), (95.4, "Os caminhos"), (99.9, "Ganhos e perdas"),
    (109.25, "Duas cidades"), (119.5, "A ponte"), (122.3, "A pergunta"), (124.53, "O professor"),
    (129.0, "O giz escreve"), (132.9, "CTA final"),
)
CLOSES = (
    (36.35, "Bebê e ficha", (215, 375, 635, 700)),
    (43.6, "Bia e celular", (97, 491, 248, 770)),
    (75.4, "Mão e ficha", (346, 654, 590, 837)),
    (123.5, "Professor · antes", (290, 420, 487, 712)),
    (123.62, "Professor · piscada", (290, 420, 487, 712)),
    (124.53, "Professor · gesto", (257, 425, 489, 717)),
)


def extract(movie, folder, at):
    png = folder / f"mp4-{at:07.2f}s.png"
    subprocess.run([
        "ffmpeg", "-nostdin", "-v", "error", "-ss", str(at), "-i", str(movie),
        "-map", "0:v:0", "-frames:v", "1", "-threads", "1", "-y", str(png),
    ], check=True)
    return Image.open(png).convert("RGB")


def contact(image_groups, destination, width, height, columns=5):
    sheet = Image.new("RGB", (columns * width, ((len(image_groups) + columns - 1) // columns) * (height + 30)), "#172e32")
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype("DejaVuSans.ttf", 14)
    for i, (image, label) in enumerate(image_groups):
        x, y = i % columns * width, i // columns * (height + 30)
        image.thumbnail((width - 6, height - 4), Image.Resampling.LANCZOS)
        sheet.paste(image, (x + (width - image.width) // 2, y + (height - image.height) // 2))
        draw.text((x + 7, y + height + 5), label, "#fff2d5", font=font)
    sheet.save(destination, quality=89, optimize=True)


def audit_frames(movie):
    pixels = subprocess.check_output([
        "ffmpeg", "-nostdin", "-v", "error", "-i", str(movie), "-map", "0:v:0",
        "-vf", "scale=72:128:flags=area", "-pix_fmt", "gray", "-f", "rawvideo", "pipe:1",
    ])
    frame_pixels = np.frombuffer(pixels, dtype=np.uint8).reshape(-1, 72 * 128)
    # A dropped scene can leave a solid backdrop even if the pixel value is not black.
    blanks = np.where(np.ptp(frame_pixels, axis=1) < 12)[0]
    if len(frame_pixels) != 3998 or len(blanks):
        raise SystemExit(f"Contagem ou cobertura incorreta: {len(frame_pixels)} quadros; vazios: {blanks.tolist()}")
    print(f"{len(frame_pixels)} quadros decodificados; nenhum quadro uniforme.")


def cuts(movie, raw, destination):
    html = (EPISODE / "index.html").read_text()
    starts = re.findall(r'id="plano-[^"]+".*?data-start="([\d.]+)"', html)
    frames = [round(float(start) * 30) for start in starts[1:]]
    images = []
    for frame in frames:
        before = extract(movie, raw, (frame - 1.5) / 30)
        after = extract(movie, raw, (frame + .5) / 30)
        pair = Image.new("RGB", (1440, 1280))
        pair.paste(before, (0, 0))
        pair.paste(after, (720, 0))
        images.append((pair, f"{frame / 30:06.2f}s  antes / depois"))
    contact(images, destination, 243, 211, columns=4)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("mp4", type=Path)
    args = parser.parse_args()
    audit_frames(args.mp4)
    raw = EPISODE / ".hyperframes/artifacts/decoded-final"
    raw.mkdir(parents=True, exist_ok=True)
    qa = EPISODE / "qa"
    qa.mkdir(exist_ok=True)
    images = [(extract(args.mp4, raw, at), f"{at:06.2f}s  {label}") for at, label in BEATS]
    contact(images[:15], qa / "mp4-atos-1-e-2.jpg", 216, 384)
    contact(images[15:], qa / "mp4-ato-3-e-encerramento.jpg", 216, 384)
    details = [(extract(args.mp4, raw, at).crop(box), f"{at:06.2f}s  {label}") for at, label, box in CLOSES]
    contact(details, qa / "mp4-closes.jpg", 238, 288, columns=3)
    cuts(args.mp4, raw, qa / "mp4-cortes.jpg")


if __name__ == "__main__":
    main()
