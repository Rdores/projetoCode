"""Generate original SFX locally. Requires numpy and scipy. No API."""
import numpy as np, wave, pathlib
from scipy.signal import butter,sosfilt
p=pathlib.Path(__file__).resolve().parent; r=24000; rng=np.random.default_rng(42)
def make(name,d,fn):
 t=np.arange(int(r*d))/r; n=rng.normal(0,1,len(t)); y=fn(t,n,d); y*=np.minimum(1,t/.008)*np.minimum(1,(d-t)/.025); y=.65*y/(max(abs(y))+1e-9)
 with wave.open(str(p/(name+'.wav')),'wb') as w:w.setparams((1,2,r,0,'NONE','not compressed'));w.writeframes((y*32767).astype('<i2').tobytes())
def band(n,a,b):return sosfilt(butter(2,[a,b],fs=r,btype='bandpass',output='sos'),n)
make('whoosh',.55,lambda t,n,d:band(n,400,4500)*np.sin(np.pi*t/d)**2)
make('pop',.16,lambda t,n,d:np.sin(2*np.pi*(650*t-1200*t*t))*np.exp(-28*t))
make('cash',.65,lambda t,n,d:sum(np.sin(2*np.pi*f*t)*np.exp(-9*t) for f in [1100,1730,2400,3100]))
make('impact',.7,lambda t,n,d:np.sin(2*np.pi*(90*t-35*t*t))*np.exp(-9*t)+.25*band(n,100,1800)*np.exp(-18*t))
make('riser',1.5,lambda t,n,d:(.6*band(n,500,6500)+.2*np.sin(2*np.pi*(180*t+500*t*t)))*(t/d)**2)
make('click',.09,lambda t,n,d:band(n,1200,6000)*np.exp(-65*t))
make('giz',1.1,lambda t,n,d:band(n,1500,7000)*(.3+.7*np.sin(2*np.pi*7*t)**2)*(.6+.4*np.sin(2*np.pi*3*t)))
make('vento',3,lambda t,n,d:band(n,100,900)*(.5+.5*np.sin(np.pi*t/d)))
