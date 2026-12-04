"""Narração genérica: python make_vo2.py <pasta do modelo> <roteiro.json> <saida sem extensão>
roteiro.json = [{"k": "s1", "text": "...", "gap": 0.4}, ...] -> saida.wav e saida.json (início e duração de cada parte)."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
MODEL, SCRIPT, OUT = Path(sys.argv[1]), json.load(open(sys.argv[2], encoding='utf-8')), sys.argv[3]
k = Kokoro(str(MODEL / 'kokoro.onnx'), str(MODEL / 'voices.bin')); SR = 24000
t, audio, segs = 0.35, [np.zeros(int(.35 * SR), np.float32)], []
for p in SCRIPT:
    a, sr = k.create(p['text'], voice='pm_alex', speed=p.get('speed', 1.06), lang='pt-br')
    idx = np.where(np.abs(a) > .01)[0]; a = a[max(0, idx[0] - 240): idx[-1] + 2400] if len(idx) else a
    d = len(a) / SR; segs.append({'k': p['k'], 'start': round(t, 3), 'dur': round(d, 3)})
    g = p.get('gap', .35); audio += [a.astype(np.float32), np.zeros(int(g * SR), np.float32)]; t += d + g
audio.append(np.zeros(int(3.2 * SR), np.float32))
sf.write(OUT + '.wav', np.concatenate(audio), SR)
json.dump({'segs': segs, 'D': round(t + 3.2, 2)}, open(OUT + '.json', 'w'), indent=1)
print(round(t + 3.2, 2), [(x['k'], x['start'], x['dur']) for x in segs])
