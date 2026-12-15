"""Trilha e efeitos originais sintetizados, 48 kHz mono. Não há material de terceiros."""
from pathlib import Path
import numpy as np
import wave

OUT = Path(__file__).parent / "assets"
SR = 48000
RNG = np.random.default_rng(405)

def wav(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    data = np.clip(data, -.94, .94)
    with wave.open(str(path), "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((data*32767).astype("<i2").tobytes())

def fade(a, seconds=.15):
    n = min(int(SR*seconds),len(a)//2)
    a[:n] *= np.linspace(0,1,n)
    a[-n:] *= np.linspace(1,0,n)
    return a

def tone(freq, dur, amp=.1):
    t = np.arange(int(dur*SR))/SR
    return amp*(np.sin(2*np.pi*freq*t)+.24*np.sin(2*np.pi*freq*2*t))

dur=86.2
t=np.arange(round(dur*SR))/SR
bed=np.zeros(len(t),dtype=np.float32)
# Four harmonic stages; calm exploration -> pressure -> terrain -> reflective resolve.
chords=[(0,19.4,[110,164.81,220,261.63]),(19.4,43.7,[98,146.83,196,233.08]),
        (43.7,68.3,[87.31,130.81,174.61,207.65]),(68.3,dur,[110,164.81,220,329.63])]
for lo,hi,notes in chords:
    ix=(t>=lo)&(t<hi)
    tt=t[ix]-lo
    env=np.minimum(1,tt/1.8)*np.minimum(1,(hi-lo-tt)/1.8)
    for n in notes:
        bed[ix]+=(.013*np.sin(2*np.pi*n*tt)+.004*np.sin(2*np.pi*(n*2.002)*tt))*env
for hit in np.arange(0,dur,2.7):
    if 42.9<hit<45.4: continue
    idx=int(hit*SR)
    l=min(int(.52*SR),len(bed)-idx)
    tt=np.arange(l)/SR
    bed[idx:idx+l]+=.023*np.sin(2*np.pi*61*tt)*np.exp(-tt*12)
# Breath and restrained broad noise swells; duck at the "Mas existe um problema" reveal.
noise=RNG.normal(0,1,len(t)).astype(np.float32)
smooth=np.convolve(noise[::48],np.ones(100)/100,mode="same")
bed+=.013*np.interp(np.arange(len(t)),np.arange(len(smooth))*48,smooth).astype(np.float32)
duck=(t>=42.2)&(t<43.65)
bed[duck]*=.08
bed*=np.minimum(1,t/.7)*np.minimum(1,(dur-t)/2)
wav(OUT/"trilha.wav",bed)
sfx=OUT/"sfx"
engine=np.arange(SR*9)/SR
wav(sfx/"turbinas.wav",fade(.022*np.sin(2*np.pi*92*engine)+
                            .012*np.sin(2*np.pi*184*engine)+
                            .008*RNG.normal(size=len(engine)),.7))
for name,duration,kind in [("ar",3,"noise"),("mascaras",2,"click"),
                            ("impacto",3,"boom"),("vento",7,"wind")]:
    tt=np.arange(round(SR*duration))/SR
    if kind=="noise": x=.045*RNG.normal(size=len(tt))*np.exp(-tt*.9)
    elif kind=="click":
        x=.015*RNG.normal(size=len(tt))
        for at in [0,.23,.46]:
            pos=int(at*SR); n=int(.12*SR)
            x[pos:pos+n]+=.12*RNG.normal(size=n)*np.exp(-np.arange(n)/SR*27)
    elif kind=="boom":
        x=.18*np.sin(2*np.pi*(59*tt-8*tt*tt))*np.exp(-tt*1.8)+.025*RNG.normal(size=len(tt))*np.exp(-tt*3)
    else:
        x=.025*RNG.normal(size=len(tt))*(.65+.35*np.sin(2*np.pi*.37*tt))
    wav(sfx/(name+".wav"),fade(x,.04))
