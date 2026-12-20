from pathlib import Path
import numpy as np, json, subprocess as sp, hashlib, os
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly

R = 48000
N = 145 * R
rng = np.random.default_rng(427)
tmp = Path("/tmp/opencode/sem-stems")
tmp.mkdir(parents=True, exist_ok=True)
lib = Path("../../../library/audio")
cuts = json.load(open("../production/v04-measured-cuts.json"))["cuts"]
times = [
    0.99,
    7.72,
    21.47,
    30.23,
    33.59,
    37.69,
    39.34,
    43.88,
    56.13,
    64.21,
    67.87,
    69.12,
    70.03,
    97.42,
    104.63,
    110.9,
    113.4,
    115.88,
    117.55,
    130.28,
]
assert len(set(c["id"] for c in cuts)) == len(times) == 20
tracks = {
    k: np.zeros((N, 2), np.float32)
    for k in ("voz", "ambiente", "foley", "ameaca", "transicao")
}
events = []
audit = []
lips = {}
duck = np.ones(N)
for a in json.load(open(lib / "recebidos-catalogo.json"))["items"]:
    f = (
        Path(
            os.getenv("SEM_AMANHA_AUDIO_DIR", "~/sem-amanha-audios/audios")
        ).expanduser()
        / a["arquivo"]
    )
    audit.append(
        dict(
            file=f.name,
            present=f.exists(),
            hashOK=f.exists()
            and hashlib.sha256(f.read_bytes()).hexdigest() == a["sha256"],
            used=False,
        )
    )


def read(f):
    sr, x = wavfile.read(f)
    x = x.astype(float) / 32768
    db = lambda a: round(20 * np.log10(max(a, 1e-7)), 2)
    pk = abs(x).max()
    sil = np.where(abs(x) > 0.002)[0]
    audit.append(
        dict(
            file=str(f),
            codec="PCM s16",
            sr=sr,
            channels=x.ndim,
            peak=db(pk),
            duration=len(x) / sr,
            start=sil[0] / sr,
            end=sil[-1] / sr,
            sha=hashlib.sha256(f.read_bytes()).hexdigest(),
        )
    )
    return resample_poly(x, R // sr, 1)


sfx = {
    a["id"]: read(lib / a["file"])
    for a in json.load(open(lib / "catalog.json"))["items"]
}


def band(x, l, h):
    return sosfilt(butter(2, [l, h], fs=R, btype="bandpass", output="sos"), x)


def time(d):
    return np.arange(round(d * R)) / R


def rms(x):
    return np.sqrt(np.mean(x * x) + 1e-15)


def cue(k, id, t, x, db, pan=0, echo=0, where="", wall=0):
    start = round(t * R)
    x = x[: N - start]
    n = len(x)
    u = np.arange(n) / R
    gain = 10 ** (db / 20) / rms(x)
    gain = min(gain, 0.86 / np.max(np.abs(x)))
    x = x * gain * np.minimum(1, np.minimum(u / 0.006, (u[-1] - u) / 0.016))
    p = np.linspace(*pan, n) if type(pan) == tuple else pan
    if wall:
        x = sosfilt(butter(2, wall, fs=R, output="sos"), x)
    for j in range(2):
        a = x * np.sqrt((1 + p * (2 * j - 1)) / 2)
        tracks[k][start : start + n, j] += a
        if echo:
            for i, h in enumerate((0.049, 0.093, 0.142)):
                m = start + int((h + j * 0.009) * R)
                tracks[k][m : m + n, j] += a[: max(0, N - m)] * echo * 0.61**i
    events.append(
        dict(
            id=id,
            stem=k,
            t=t,
            frame=round(t * 30),
            trim=[0, n / R],
            gain=round(gain, 5),
            pan=pan,
            echo=echo,
            lowpass=wall,
            source=where or id,
        )
    )


for i, (a, t) in enumerate(zip(cuts, times)):
    id = a["id"]
    x = read(Path("../audio/cuts-v04") / (id + ".wav"))
    assert abs(len(x) / R - a["duration"]) < 0.031
    v = np.array([rms(x[j : j + 1600]) for j in range(0, len(x), 1600)])
    lips[id] = [
        t,
        np.round(np.clip((v / np.percentile(v, 89)) ** 0.65 - 0.047, 0, 1), 2).tolist(),
    ]
    x = band(x, 76, 15200)
    x = np.tanh(x * 0.18 / rms(x))
    cue(
        "voz",
        id,
        t,
        x,
        -17.6 if i != 15 else -20,
        0 if id[0] == "L" else 0.09 if id[0] == "C" else -0.09,
        0 if i < 3 else 0.065,
        a["path"],
    )
    a0 = int((t - 0.12) * R)
    idx = np.arange(len(x) + 16000) / R
    duck[a0 : a0 + len(idx)] = np.minimum(
        duck[a0 : a0 + len(idx)],
        1 - 0.44 * np.clip(np.minimum(idx / 0.12, (idx[-1] - idx) / 0.18), 0, 1),
    )
Path("speech.mjs").write_text(
    "export default " + json.dumps(lips, separators=(",", ":")) + ";\n"
)


def fx(id, t, db, p=0, e=0.09, k="foley", d=10):
    cue(k, id, t, sfx[id][: int(d * R)], db, p, e, "library/audio/wav/" + id + ".wav")


fx("alarme-celular", 0, -23, 0, 0, d=1.42)
for t in [1.42, 5.58, 9.9, 112.58, 116.6]:
    fx("toque-tela", t, -28)
fx("porta-trinco", 17.56, -23)
fx("impacto-transicao", 26, -17, 0, 0.17, "transicao")
fx("sinal-escolar", 29, -22, 0, 0.05, "transicao")
fx("vibracao-celular", 55.46, -25, -0.36)
fx("vibracao-celular", 119.81, -22)
fx("porta-trinco", 89.88, -22)
fx("porta-fechar", 95.45, -15)
fx("porta-trinco", 128.36, -22)
for t, db in [(126.28, -15), (128.24, -13), (144.51, -13)]:
    fx("pancada-porta", t, db, -0.18, 0.19, "ameaca")
for j, t in enumerate(np.arange(18.12, 25.95, 0.51)):
    fx("passo-piso-0" + str(j % 2 + 1), t, -34, 0, 0.05)
for step in json.loads(sp.check_output(["node", "steps.mjs"])):
    fx(
        "passo-piso-0" + str(1 + step["foot"]),
        step["t"],
        step["gain"] + rng.uniform(-1, 1),
        step["pan"],
        0.24 if step["stairs"] else 0.085,
    )
    events[-1].update(emitter=step["emitter"], xyz=step["xyz"], stairs=step["stairs"])


def noise(id, t, d, db, l, h, p=0, k="ambiente", edge=0.28):
    u = time(d)
    x = band(rng.normal(size=len(u)), l, h) * np.minimum(1, np.minimum(u, d - u) / edge)
    cue(k, id, t, x, db, p, 0.08)


for a, b, db in [
    (0, 18, -48),
    (17.67, 26, -34),
    (26.17, 53.8, -42),
    (53.75, 67, -51),
    (67, 95.55, -37),
    (95.42, 145, -46),
]:
    noise("ar", a, b - a, db, 68, 605, (-0.3, 0.3))
for j in range(6):
    u = time(0.25)
    tone = sum(np.sin(2 * np.pi * freq * u) for freq in [2187, 3134 + j * 7, 7243])
    cue("foley", "chaves", 16.05 + j * 0.054, tone * np.exp(-29 * u), -42, 0.37, 0.08)
for j in range(4):
    u = time(0.2)
    cue(
        "ambiente",
        "amanhecer",
        3.36 + j * 0.249 + 1.65 * (j > 1),
        np.sin(2 * np.pi * (1700 + 200 * j + 650 * u) * u) * np.sin(5 * np.pi * u) ** 2,
        -47,
        -0.37,
        0.12,
    )
for t in [0.66, 2.49, 4.56, 14.81, 16.28, 53.68, 63.82, 69.84, 90.21, 94.71, 120.8]:
    noise("tecido", t, 0.55, -35, 550, 3200, 0.19, "foley")
for t, d, db, p in [
    (18.27, 7.65, -26, (0.8, -0.81)),
    (53.9, 5.4, -38, -0.53),
    (99, 15, -36, 0.52),
]:
    u = time(d)
    env = np.sin(np.pi * u / d) ** 2
    ph = np.cumsum(677 + 169 * np.sin(u * 4.2) - u * 67 / d) * 2 * np.pi / R
    cue(
        "ambiente",
        "ambulância",
        t,
        env * (np.sin(ph) + 0.24 * np.sin(ph * 2)),
        db,
        p,
        0.1,
        wall=1150 if t > 40 else 0,
    )
noise("motor", 20.9, 3, -28, 60, 310, (0.68, -0.63))
noise("impacto-corredor", 60.68, 0.38, -23, 70, 299, -0.52, "ameaca")
noise("contato", 67.04, 0.29, -16, 48, 408, 0.2, "ameaca")


# Formantes não verbais. Osciladores de glote, modulação aperiódica e ruído de ar.
def crowd(id, t, d, count, db, freq, pan, wall=0):
    u = time(d)
    x = np.zeros(len(u))
    for j in range(count):
        f = freq * rng.uniform(0.71, 1.32)
        a = rng.uniform(0, 6)
        pitch = f * (
            1
            + 0.095 * np.sin(u * 12 + a)
            + 0.17 * np.sin(u * 3 + a)
            + 0.021 * np.sin(u * 39)
        )
        ph = 2 * np.pi * np.cumsum(pitch) / R
        v = (
            np.sin(ph)
            + 0.41 * np.sin(2 * ph)
            + 0.29 * np.sin(3 * ph)
            + 0.12 * np.sin(6 * ph)
            + 0.06 * rng.normal(size=len(u))
        )
        v = band(v, 340, 2500)
        x += (
            v
            * (0.54 + 0.46 * np.sin(u * rng.uniform(8, 24) + a))
            * (0.6 + 0.4 * np.sin(u * 4 + a))
        )
    cue(
        "ambiente" if t < 60 else "ameaca",
        id,
        t,
        x * np.sin(np.pi * u / d) ** 0.62,
        db,
        pan,
        0.18,
        wall=wall,
    )


# Small unvoiced/voiced grains with no consecutive words, drawn from the cleared cast.
voices = tracks["voz"][: int(R * 59), 0]


def murmur(id, t, d, count, db, pan):
    x = np.zeros(round(R * d))
    pad = round(R * 0.235)
    for j in range(count):
        i = rng.integers(0, pad)
        while i < len(x) - pad:
            q = rng.integers(0, len(voices) - pad)
            n = rng.integers(2700, 6200)
            speed = rng.uniform(0.77, 1.44)
            v = np.interp(np.arange(n) * speed, np.arange(pad), voices[q : q + pad])
            if rms(v) < 0.009:
                continue
            x[i : i + n] += v * np.sin(np.linspace(0, np.pi, n)) ** 1.28
            i += int(n * rng.uniform(0.81, 1.52))
    cue(
        "ambiente",
        id,
        t,
        band(x, 160, 2400) * np.sin(np.linspace(0, np.pi, len(x))) ** 0.62,
        db,
        pan,
        0.26,
        "grãos Gemini próprios",
        1650,
    )


for t in [26.19, 29, 32.4, 35.72, 39, 42.46, 45.76, 49.3]:
    murmur("conversas", t, 4.4, 11, -32 if t < 48 else -39, (-0.55, 0.58))
murmur("aula", 53.83, 6.33, 2, -34, 0.31)
crowd("grito fora", 60.23, 1.02, 1, -22, 564, -0.42, 1900)
crowd("aluno", 63, 0.93, 1, -32, 87, 0.23)
crowd("susto", 67.21, 1.81, 7, -22, 422, (-0.55, 0.42))
for t, d, p, f in [
    (69.43, 1.8, -0.72, 305),
    (71, 2.9, 0.58, 91),
    (73.31, 2.63, -0.53, 386),
    (76.4, 2.07, 0.47, 117),
    (81.1, 2, -0.38, 323),
    (84.72, 2.24, -0.29, 97),
    (89.74, 3.01, 0.5, 347),
    (93.92, 1.53, -0.6, 102),
    (95.45, 2.63, -0.6, 102),
    (101, 5, 0.27, 314),
    (108, 3, 0.32, 477),
    (125, 3, 0.29, 89),
    (139, 4, -0.23, 121),
]:
    crowd(
        "distância", t, d, 2, -29 if t < 95.45 else -37, f, p, 850 if t >= 95.45 else 0
    )
for t in np.arange(70, 112, 1.39):
    f = np.interp(t, [70, 85, 96, 112], [-38, -28, -26, -43])
    noise("Lucas inspira", t, 0.48, f, 420, 1600, 0.04, "foley")
    noise("Lucas expira", t + 0.55, 0.66, f + 1, 180, 840, -0.04, "foley")
master = np.zeros((N, 2))
for k, x in tracks.items():
    if k != "voz":
        x *= duck[:, None]
    master += x
    wavfile.write(tmp / (k + ".wav"), R, np.int16(32767 * np.clip(x, -1, 1)))
wavfile.write(tmp / "pre.wav", R, np.int16(np.tanh(master) * 32767))
json.dump(
    dict(heard=False, sources=audit, cues=sorted(events, key=lambda e: e["t"])),
    open("cues.json", "w"),
    ensure_ascii=False,
    indent=1,
)
sp.run(
    [
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-i",
        str(tmp / "pre.wav"),
        "-af",
        "loudnorm=I=-14.6:TP=-1.85:LRA=10",
        "-ar",
        "48000",
        str(tmp / "master.wav"),
    ],
    check=True,
)
import shutil

shutil.copyfile(tmp / "master.wav", "assets/master.wav")
