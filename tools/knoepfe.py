#!/usr/bin/env python3
"""Aktionstasten der PlayStation-Modelle nach Fotos der Originale: PS3/PS2/PS1 mit Sticks und PS1 bekommen runde Tasten (vorher grobe Vielecke), PS4 wird etwas größer.
Aufruf: python3 tools/knoepfe.py, danach python3 tools/flach.py ps1 ps3 ps2 ps1d ps4"""
import base64, json, os
import numpy as np
HIER = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'pad', 'modelle')
D = dict(ps3=.965, ps1=1.1, ps4=.98)  # Durchmesser; der Controller ist rund 14 breit
en = lambda a: base64.b64encode(a.tobytes()).decode()
for f, d in D.items():
    z = os.path.join(HIER, f + '.json'); M = json.load(open(z)); m = M.get('masstab') or 3000
    for k in ('b0', 'b1', 'b2', 'b3'):
        q = M['teile'][k]; p = np.frombuffer(base64.b64decode(q['p']), np.int16).reshape(-1, 3) / m; lo, hi = p.min(0), p.max(0); x, y = (lo + hi)[:2] / 2
        if f == 'ps4':
            p = p.copy(); s = d / (hi - lo)[:2].max(); p[:, :2] = (p[:, :2] - [x, y]) * s + [x, y]; q['p'] = en(np.round(p * m).astype(np.int16)); continue
        r, h, n = d / 2, q['h'], 48; P = [(r, min(lo[2], h - .5)), (r, h - .1), (r - .012, h - .06), (r - .04, h - .03), (r - .08, h - .018), (r * .5, h - .006)]
        w = np.arange(n) * 2 * np.pi / n; V = [np.stack([x + a * np.cos(w), y + a * np.sin(w), np.full(n, b)], 1) for a, b in P] + [np.array([[x, y, h]])]; I = []
        for i in range(len(P) - 1):
            for j in range(n): a, b = i * n + j, i * n + (j + 1) % n; I += [a, b, b + n, a, b + n, a + n]
        c = len(P) * n; I += sum(([c - n + j, c - n + (j + 1) % n, c] for j in range(n)), [])
        q['p'] = en(np.round(np.concatenate(V) * m).astype(np.int16)); q['i'] = en(np.array(I, np.uint16)); q.pop('n', None); q.pop('i32', None)
    json.dump(M, open(z, 'w'), ensure_ascii=False, separators=(',', ':'))

# PS1: Vertiefungen um Steuerkreuz und Tasten und das runde Steuerkreuz, übernommen vom SixAxis-Modell (gleiche Form am Original)
A = json.load(open(os.path.join(HIER, 'ps3.json'))); z = os.path.join(HIER, 'ps1.json'); M = json.load(open(z)); ms = A.get('masstab') or 3000
flaeche = lambda y: 1.3335 + .0145 * (y + 3.4)  # Höhe der runden Felder am PS1-Gehäuse
for k in ('rille', 'kante', 'du', 'dd', 'dl', 'dr'):
    q = json.loads(json.dumps(A['teile'][k])); p = np.frombuffer(base64.b64decode(q['p']), np.int16).reshape(-1, 3) / ms; p = p.copy()
    um = lambda x: np.where(x < 0, x + 4.162 - 3.955, x - 4.162 + 4.0)
    p[:, 1] += np.where(p[:, 0] < 0, -.07, -.115); p[:, 0] = um(p[:, 0]); heb = lambda y: flaeche(y) - (1.3045 if k in ('rille', 'kante') else 1.3); p[:, 2] += heb(p[:, 1]); q['p'] = en(np.round(p * (M.get('masstab') or 3000)).astype(np.int16))
    if 'm' in q: q['m'] = [round(q['m'][0] + .207, 3), round(q['m'][1] - .07, 3), round(q['m'][2] + heb(q['m'][1]), 3)]; q['h'] = q['m'][2]; q['hub'] = .12; q.pop('boden', None)
    M['teile'][k] = q
M['quelle'] = '„Sony Playstation One Controller“ von synthetic worlds (Sketchfab), CC BY 4.0, für bl0kz in Einzelteile zerlegt, ohne Texturen; Steuerkreuz und Rillen aus „SixAxis“ von JVaughan (Sketchfab), CC BY 4.0'
json.dump(M, open(z, 'w'), ensure_ascii=False, separators=(',', ':'))
