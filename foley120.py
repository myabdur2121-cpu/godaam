# শেষ ট্রেন — কাগজ-ফোলি, ১২০ সে, EV টাইমলাইন অনুযায়ী
import numpy as np, wave
from numpy.fft import rfft, irfft

SR = 48000; DUR = 120.0
N = int(SR * DUR)
aud = np.zeros(N)
rng = np.random.default_rng(11)

def band(noise, lo, hi, soft=1.0):
    F = rfft(noise); fr = np.fft.rfftfreq(len(noise), 1 / SR)
    m = np.exp(-((fr - (lo + hi) / 2) / ((hi - lo) / 2 + 1e-9)) ** 2 * soft)
    return irfft(F * m, len(noise))

def add(sig, t0, gain=1.0):
    i0 = int(t0 * SR); L = min(len(sig), N - i0)
    if L > 0: aud[i0:i0 + L] += sig[:L] * gain

def crinkle(t0, dur, amp, seed):
    L = int(dur * SR); r = np.random.default_rng(seed)
    b = r.standard_normal(L)
    F = rfft(b); fr = np.fft.rfftfreq(L, 1 / SR); F *= np.clip(fr / 2500, 0, 1) * np.exp(-fr / 9000)
    b = irfft(F, L); b /= max(1e-9, np.abs(b).max())
    env = np.exp(-np.linspace(0, 7, L)) * np.minimum(1, np.linspace(0, 60, L))
    add(b * env, t0, amp)

# ---------- ১) রাতের ঝিঁঝি + ঘর-টোন (0–104) ----------
L = int(104.5 * SR)
n = rng.standard_normal(L)
room = band(n, 30, 220); room /= np.abs(room).max()
add(room * np.minimum(1, np.linspace(0, 8, L)), 0, .035)
# ঝিঁঝি: 4.2kHz স্পন্দন
t = np.arange(L) / SR
chirp = np.sin(2 * np.pi * 4200 * t) * (np.sin(2 * np.pi * 31 * t) > .4) * (np.sin(2 * np.pi * .21 * t + 1) * .5 + .5)
add(chirp * np.minimum(1, np.linspace(0, 4, L)) * (1 - np.clip((t - 95) / 8, 0, 1) * .8), 0, .012)

# ---------- ২) ঘড়ির টিক (22–30, ক্লোজআপে) ----------
for k in range(16):
    tt = 22.2 + k * .5
    tick = band(rng.standard_normal(1200), 1800, 3400); tick /= np.abs(tick).max()
    add(tick * np.exp(-np.linspace(0, 14, 1200)), tt, .05 if k % 2 == 0 else .04)

# ---------- ৩) ১২টার ঘণ্টা + দূরের হুইসেল ----------
def bell(t0, f, amp):
    L = int(2.8 * SR); tt = np.arange(L) / SR
    s = sum(np.sin(2 * np.pi * f * m * tt) * a for m, a in [(1, 1), (2.76, .4), (5.4, .18)])
    add(s * np.exp(-tt * 2.1), t0, amp)
bell(29.2, 620, .11); bell(30.4, 620, .09)
def whistle(t0, dur, amp, far=1.0):
    L = int(dur * SR); tt = np.arange(L) / SR
    f = 740 - 60 * np.clip(tt / dur, 0, 1)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + .5 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)
    env = np.sin(np.pi * np.clip(tt / dur, 0, 1)) ** .7
    s = band(s * env, 300, 2000, .3) if far > 0 else s * env
    add(s, t0, amp)
whistle(29.6, 1.8, .05)   # দূরে
whistle(96.8, 1.4, .07)   # ছাড়ার আগে

# ---------- ৪) ট্রেনের ছন্দ (31–44 ঢোকা, 97.5–103.5 বিদায়) ----------
def chug(t0, t1, v0, v1, amp0, amp1):
    tt0 = t0
    while tt0 < t1:
        u = (tt0 - t0) / (t1 - t0)
        rate = v0 + (v1 - v0) * u
        amp = amp0 + (amp1 - amp0) * u
        puff = band(rng.standard_normal(int(.09 * SR)), 120, 900)
        puff /= max(1e-9, np.abs(puff).max())
        env = np.exp(-np.linspace(0, 9, len(puff)))
        add(puff * env, tt0, amp)
        tt0 += 1.0 / max(.8, rate)
chug(31, 44, 5.5, 1.2, .02, .1)       # ঢোকা: দ্রুত→ধীর, দূর→কাছ
chug(97.5, 103.5, 1.2, 6.0, .09, .025)  # বিদায়: ধীর→দ্রুত, কাছ→দূর
# রেলের গুম্ গুম্ (নিচু)
for (a, b, g0, g1) in [(31, 44, .008, .05), (97.5, 103.5, .045, .006)]:
    L = int((b - a) * SR); tt = np.arange(L) / SR
    rum = band(rng.standard_normal(L), 35, 130); rum /= np.abs(rum).max()
    add(rum * np.linspace(g0, g1, L) * 12, a, .08)

# ---------- ৫) ব্রেকের চিঁ + থামার হিস ----------
L = int(2.6 * SR); tt = np.arange(L) / SR
sq = np.sin(2 * np.pi * (2300 - 500 * tt / 2.6) * tt) * np.sin(np.pi * tt / 2.6) ** 1.6
add(sq, 41.5, .018)
Lh = int(2.2 * SR)
hiss = band(rng.standard_normal(Lh), 1500, 7000); hiss /= np.abs(hiss).max()
add(hiss * np.exp(-np.linspace(0, 3.2, Lh)), 44.0, .07)
add(hiss * np.exp(-np.linspace(0, 4, Lh)) * .5, 97.6, .05)

# ---------- ৬) দরজার স্লাইড (47.5 খোলা, 95 বন্ধ) ----------
def slide(t0, amp):
    L = int(1.6 * SR)
    s = band(rng.standard_normal(L), 300, 1400); s /= np.abs(s).max()
    env = np.sin(np.pi * np.linspace(0, 1, L)) ** 1.3
    add(s * env, t0, amp)
    crinkle(t0 + 1.35, .12, amp * .9, 71)
slide(47.6, .06); slide(95.1, .06)

# ---------- ৭) পায়ের কাগজ-টিক ----------
def steps(t0, t1, gap, amp, seed):
    tt0 = t0; k = 0
    while tt0 < t1:
        crinkle(tt0, .05, amp * (0.85 + .3 * ((k % 2))), seed + k * 13); tt0 += gap; k += 1
steps(13.0, 20.6, .42, .16, 100)     # মাস্টারের টহল
steps(53.2, 55.4, .3, .09, 300)      # মেয়ের নামা (হালকা)
crinkle(53.9, .1, .12, 311)          # মাটিতে নামার থপ
steps(58.7, 63.3, .42, .15, 400)     # মাস্টার এগোয়
steps(63.7, 67.3, .33, .08, 500)     # মেয়ে এগোয়
# ---------- ৮) ছবি হস্তান্তর + কাঁপুনি-খসখস ----------
crinkle(70.3, .3, .14, 600); crinkle(72.0, .35, .18, 601)
tt0 = 74.4
while tt0 < 79:
    crinkle(tt0, .07, .05, int(tt0 * 991)); tt0 += .16
# ইনসার্টের হুশ
def whoosh(t0, amp, rev=False):
    L = int(.9 * SR)
    s = band(rng.standard_normal(L), 200, 2200); s /= np.abs(s).max()
    env = np.linspace(0, 1, L) ** 2 if rev else np.sin(np.pi * np.linspace(0, 1, L)) ** 2
    add(s * env, t0, amp)
whoosh(79.0, .05); whoosh(85.4, .04)
# নিচু হৃদয়-গুম (ইনসার্টের সময়)
for k in range(5):
    L2 = int(.5 * SR); tt2 = np.arange(L2) / SR
    th = np.sin(2 * np.pi * 52 * tt2) * np.exp(-tt2 * 9)
    add(th, 79.8 + k * 1.15, .07)

# ---------- ৯) মেয়ের কথার মৃদু চাইম (89–93) ----------
for k, f in enumerate([880, 990, 830, 1050]):
    L2 = int(1.1 * SR); tt2 = np.arange(L2) / SR
    s = np.sin(2 * np.pi * f * tt2) + .4 * np.sin(2 * np.pi * f * 2 * tt2)
    add(s * np.exp(-tt2 * 4), 89.2 + k * 1.0, .016)

# ---------- ১০) ভোর: পাখি (106–118) ----------
def bird(t0, f0, amp, seed):
    r = np.random.default_rng(seed)
    for k in range(3 + int(r.random() * 3)):
        L2 = int(.14 * SR); tt2 = np.arange(L2) / SR
        f = f0 * (1 + .3 * np.sin(2 * np.pi * 28 * tt2) * r.random())
        s = np.sin(2 * np.pi * np.cumsum(f) / SR)
        add(s * np.sin(np.pi * tt2 / .14) ** 1.4, t0 + k * .19, amp)
for k, (tt_, f_) in enumerate([(106.5, 2300), (108.2, 2900), (110.0, 2500), (111.8, 3100), (113.5, 2400), (115.3, 2800)]):
    bird(tt_, f_, .022, 50 + k)
# ভোরের ঘর-টোন
Lm = N - int(104.5 * SR)
nm = band(rng.standard_normal(Lm), 60, 400); nm /= np.abs(nm).max()
add(nm * np.minimum(1, np.linspace(0, 6, Lm)), 104.5, .022)

# ---------- ১১) শেষ থাম্প (116) ----------
L2 = int(.6 * SR); tt2 = np.arange(L2) / SR
add(np.sin(2 * np.pi * (110 - 60 * tt2) * tt2) * np.exp(-tt2 * 7), 116.0, .22)

# ---------- মাস্টার ----------
aud /= max(1e-9, np.abs(aud).max()); aud *= .72
# হালকা স্টেরিও
st = np.stack([aud, np.roll(aud, 24) * .96]).T
pcm = (np.clip(st, -1, 1) * 32767).astype('<i2')
with wave.open('/tmp/foley120.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('foley120 ok')
