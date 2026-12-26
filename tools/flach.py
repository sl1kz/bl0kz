#!/usr/bin/env python3
"""Zeichnet die mitgelieferten 3D-Modelle (src/pad/modelle/*.json) genau von vorn ab und schreibt daraus die 2D-Fassungen (src/pad/modelle/flach-<typ>.json).
Je Teil: Umriss als Pfad (einfärbbar) und eine Schattierung als durchsichtiges Bild. Braucht numpy, opencv, scikit-image, Pillow und gcc.
Aufruf: python3 tools/flach.py [typ …]"""
import base64, ctypes, io, json, os, subprocess, sys, tempfile
import cv2, numpy as np
from PIL import Image
from skimage import measure

HIER = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'pad', 'modelle')
PPE, X0, Y0, BR, HO = 100, -8.4, 1.6, 16.8, 14.6  # Bildpunkte je Einheit; Ausschnitt wie in der Zeichnung
W, H = int(BR * PPE), int(HO * PPE)
LEER = -99.0
C = r"""
#include <math.h>
void malen(const float*p,const float*n,const int*ix,int t,float*Z,float*N,int W,int H){for(int i=0;i<t;i++){const float*a=p+3*ix[3*i],*b=p+3*ix[3*i+1],*c=p+3*ix[3*i+2];const float*na=n+3*ix[3*i],*nb=n+3*ix[3*i+1],*nc=n+3*ix[3*i+2];
float d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(fabsf(d)<1e-9f)continue;int x0=ceilf(fminf(a[0],fminf(b[0],c[0]))),x1=floorf(fmaxf(a[0],fmaxf(b[0],c[0]))),y0=ceilf(fminf(a[1],fminf(b[1],c[1]))),y1=floorf(fmaxf(a[1],fmaxf(b[1],c[1])));
if(x0<0)x0=0;if(y0<0)y0=0;if(x1>=W)x1=W-1;if(y1>=H)y1=H-1;for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float u=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/d,v=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/d;if(u<-1e-4f||v<-1e-4f||u+v>1.0001f)continue;float z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]);int k=y*W+x;if(z>Z[k]){Z[k]=z;for(int q=0;q<3;q++)N[3*k+q]=na[q]+u*(nb[q]-na[q])+v*(nc[q]-na[q]);}}}}
"""
_t = tempfile.mkdtemp(); open(_t + '/m.c', 'w').write(C)
subprocess.check_call(['gcc', '-O3', '-shared', '-fPIC', '-o', _t + '/m.so', _t + '/m.c', '-lm']); LIB = ctypes.CDLL(_t + '/m.so')
zg = lambda a: a.ctypes.data_as(ctypes.c_void_p)


def karte(q, mass):
    p = np.frombuffer(base64.b64decode(q['p']), np.int16).astype(np.float32).reshape(-1, 3) / mass + np.array(q.get('c') or [0, 0, 0], np.float32)
    ix = np.frombuffer(base64.b64decode(q['i']), np.uint32 if q.get('i32') else np.uint16).astype(np.int32)
    if q.get('n'): n = np.frombuffer(base64.b64decode(q['n']), np.int8).astype(np.float32).reshape(-1, 3) / 127
    else:
        n = np.zeros_like(p); t = ix.reshape(-1, 3); f = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]])
        for k in range(3): np.add.at(n, t[:, k], f)
    b = p.copy(); b[:, 0] = (p[:, 0] - X0) * PPE - .5; b[:, 1] = (Y0 - p[:, 1]) * PPE - .5
    b, n = np.ascontiguousarray(b, np.float32), np.ascontiguousarray(n, np.float32); Z = np.full((H, W), LEER, np.float32); N = np.zeros((H, W, 3), np.float32); N[..., 2] = 1
    LIB.malen(zg(b), zg(n), zg(ix), len(ix) // 3, zg(Z), zg(N), W, H)
    # einzelne Bildpunkte, die an einer Naht durch das Modell hindurchfallen, aus der Umgebung füllen
    ho = cv2.dilate(Z, np.ones((3, 3))); tief = ((Z > LEER + 1) & (Z < ho - .5)).astype(np.float32); m = (tief > 0) & (cv2.boxFilter(tief, -1, (7, 7), normalize=False) <= 9)
    if m.any(): g = ((Z > LEER + 1) & (tief == 0)).astype(np.float32); w = np.maximum(cv2.blur(g, (5, 5)), 1e-6); N[m] = (cv2.blur(N * g[..., None], (5, 5)) / w[..., None])[m]; Z[m] = ho[m]
    N[N[..., 2] < 0] *= -1; N /= np.maximum(np.linalg.norm(N, axis=2, keepdims=True), 1e-6); return Z, N


def pfad(m, eps=.7):
    """Maske → glatter Umriss (Löcher inbegriffen, evenodd)"""
    g = cv2.GaussianBlur(np.pad(m.astype(np.float32), 4), (0, 0), 1.3); d = ''
    for k in measure.find_contours(g, .5):
        if len(k) < 14 or abs(cv2.contourArea(k.astype(np.float32))) < 40: continue
        k = measure.approximate_polygon(k, eps * .5)
        if len(k) < 4: continue
        P = [((x - 4 + .5) / PPE + X0, (y - 4 + .5) / PPE - Y0) for y, x in k[:-1]]; d += 'M' + 'L'.join('%g %g' % (round(x, 3), round(y, 3)) for x, y in P) + 'Z'
    return d


L = np.array([-.42, .58, .70]); L /= np.linalg.norm(L); HV = L + np.array([0, 0, 1]); HV /= np.linalg.norm(HV)


def schatten(N, Zeig, Zall, m, stark=1.0):
    """Licht von links oben, dunkle Fugen und Ränder → Bild, das über die Farbe gelegt wird (schwarz oder weiß, unterschiedlich deckend)"""
    s = (N @ L - L[2]) * .62 + np.clip(N @ HV, 0, 1) ** 26 * .10 - HV[2] ** 26 * .10
    s -= .20 * np.clip(1 - N[..., 2], 0, 1) ** 1.5
    Zf = np.where(Zall > LEER, Zall, -2.0).astype(np.float32); ao = np.zeros_like(Zf)
    for r, w in ((5, .55), (16, .30)): ao += w * np.clip(cv2.GaussianBlur(np.clip(Zf, None, 9), (0, 0), r) - Zeig, 0, .7)
    s = s - ao; s = cv2.GaussianBlur(s.astype(np.float32), (0, 0), .7) * stark
    # am Rand mit den Werten von innen weiterführen, sonst bleibt außen ein heller Saum
    g = cv2.erode(m.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32); b1 = cv2.GaussianBlur(g, (0, 0), 1.5); s = np.where(g > 0, s, cv2.GaussianBlur(s * g, (0, 0), 1.5) / np.maximum(b1, 1e-4))
    a = np.clip(np.abs(s) * np.where(s > 0, 1.15, 1.0), 0, .72) * np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), .8) * 1.5, 0, 1); a[b1 < .002] = 0; ys, xs = np.nonzero(m)
    if not len(ys): return None
    x0, x1, y0, y1 = max(0, xs.min() - 2), min(W, xs.max() + 3), max(0, ys.min() - 2), min(H, ys.max() + 3)
    A = np.round(a[y0:y1, x0:x1] * 255).clip(0, 255).astype(np.uint8); G = np.where(s[y0:y1, x0:x1] > 0, 255, 0).astype(np.uint8)
    G[A == 0] = 0; b = io.BytesIO(); Image.fromarray(np.dstack([G, G, G, A]), 'RGBA').save(b, 'WEBP', quality=70, alpha_quality=88, method=6)
    return dict(d='data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode(), x=round(x0 / PPE + X0, 3), y=round(y0 / PPE - Y0, 3), w=round((x1 - x0) / PPE, 3), h=round((y1 - y0) / PPE, 3))


RI = dict(du='up', dd='down', dl='left', dr='right')


def stick_teilen(teile, mass):
    """Kappe des Sticks von Hals und Kuppel trennen (wie stickTeilen in pad3d.js): nur die Kappe bewegt sich und leuchtet"""
    neu = {}
    for k, q in teile.items():
        if k not in ('ls', 'rs') or not q or not q.get('p'): neu[k] = q; continue
        p = np.frombuffer(base64.b64decode(q['p']), np.int16).astype(np.float32).reshape(-1, 3) / mass; ty = np.uint32 if q.get('i32') else np.uint16; ix = np.frombuffer(base64.b64decode(q['i']), ty).reshape(-1, 3)
        n = 40; u, o = p[:, 2].min(), p[:, 2].max(); h = (o - u) / n; b = np.minimum(n - 1, ((p[:, 2] - u) / h).astype(int)); r = np.hypot(p[:, 0], p[:, 1]); R = np.array([r[b == i].max() if (b == i).any() else 0 for i in range(n)])
        hut = n // 2 + int(np.argmax(R[n // 2:])); gut = [i for i in range(hut) if R[i] > 0]; hals = min(gut, key=lambda i: R[i]) if gut else -1
        if hals < 0 or R[hals] >= R[hut] * .8 or not (R[:hals] > R[hals] * 1.15).any(): neu[k] = q; continue
        c = hals
        for i in range(hals + 1, hut):
            if R[i]:
                if R[i] > R[hals] * 1.15: break
                c = i
        oben = p[ix][:, :, 2].mean(1) > u + (c + 1) * h; en = lambda s: base64.b64encode(ix[s].astype(ty).tobytes()).decode()
        neu[k + 'unten'] = {**{a: v for a, v in q.items() if a != 'm'}, 'i': en(~oben), 'fest': 1}; neu[k] = {**{a: v for a, v in q.items() if a != 'boden'}, 'i': en(oben)}
    return neu


def bauen(teile, mass):
    teile = stick_teilen(teile, mass)
    K = {k: karte(q, mass) for k, q in teile.items() if q and q.get('p')}
    hinter = lambda k: k in ('l1', 'r1', 'l2', 'r2'); fest = lambda k: k == 'body' or teile[k].get('fest')
    leer = lambda: np.full((H, W), LEER, np.float32)
    F, A = leer(), leer()
    for k in K:
        if fest(k): F = np.maximum(F, K[k][0])
        if not hinter(k): A = np.maximum(A, K[k][0])
    out = []
    for k, (Z, N) in K.items():
        q = teile[k]; da = Z > LEER
        if hinter(k): m = da; Zu = np.maximum(F, Z)
        elif fest(k): m = da & (Z >= F - 1e-4); Zu = A
        else: m = da & (Z >= F - .004); Zu = np.maximum(F, Z)
        if not fest(k) and not hinter(k) and da.any():  # kleine Reste unter dem Gehäuse weglassen
            n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); g = st[1:, 4].max() if n > 1 else 0; m = np.isin(lab, [i for i in range(1, n) if st[i, 4] > g * .04])
        m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)) > 0
        if k in ('b0', 'b1', 'b2', 'b3') and len(q['i']) < 1200 and m.any():  # grob gebaute runde Tasten: echter Kreis
            ys, xs = np.nonzero(m); r = np.sqrt(m.sum() / np.pi) * 1.01; yy, xx = np.mgrid[:H, :W]; m = np.hypot(xx - (xs.min() + xs.max()) / 2, yy - (ys.min() + ys.max()) / 2) <= r
            rd = np.clip(1 - (r - np.hypot(xx - (xs.min() + xs.max()) / 2, yy - (ys.min() + ys.max()) / 2)) / 7, 0, 1) * m; N = np.dstack([(xx - xs.mean()) / r * rd * .8, -(yy - ys.mean()) / r * rd * .8, np.ones_like(rd)]).astype(np.float32); N /= np.linalg.norm(N, axis=2, keepdims=True); Zu = np.where(m, Z[da].max(), Zu); Z = np.where(m, Z[da].max(), Z); da = da | m
        if k in ('leuchte', 'inn', 'innl', 'innr', 'unten'):  # winzige Reste, die nur durchblitzen
            n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8)); m = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 350])
        if k in ('du', 'dd', 'dl', 'dr'):  # Steuerkreuz: Nachbararme mitzeichnen, sonst sieht man die Schnitte
            U = np.zeros((H, W), bool); Zk = leer(); Nk = N.copy()
            for q2 in ('du', 'dd', 'dl', 'dr'):
                if q2 in K: o2 = K[q2][0] > Zk; Zk = np.where(o2, K[q2][0], Zk); Nk[o2] = K[q2][1][o2]; U |= K[q2][0] > LEER
            m = m | ((cv2.dilate(m.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0) & U); Z, N = np.where(U, Zk, Z), Nk; da = da | U; Zu = np.maximum(F, Z)
        if fest(k): m = m | ((cv2.dilate(m.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0) & (F > LEER))  # reicht etwas unter die Nachbarteile, damit keine Fugen entstehen
        d = pfad(m)
        if not d: continue
        e = dict(k=RI.get(k, k), d=d); s = schatten(N, np.where(da, np.maximum(Z, F) if k in ('body', 'unten') else Z, -2), Zu, m)
        if s: e['s'] = s
        for a in ('farbe', 'rolle', 'seite', 'fest', 'stick', 'm', 'zeichen', 'hand'):
            if q.get(a) is not None: e[a] = q[a]
        if q.get('boden'): e['boden'] = [q['boden'][0], q['boden'][1], q['boden'][3]]
        e['_o'] = -9 + float(Z[da].max()) if hinter(k) else 0 if k == 'body' else 1 if fest(k) else 2 + float(Z[m].max()) if m.any() else 2
        out.append(e)
    out.sort(key=lambda e: e['_o'])
    for e in out:
        if e['_o'] < -1: e['hinten'] = 1
        del e['_o']
    return out


def main(nur):
    for f in sorted(os.listdir(HIER)):
        if not f.endswith('.json') or f in ('hand.json',) or f.startswith('flach-'): continue
        M = json.load(open(os.path.join(HIER, f))); mass = M.get('masstab') or 3000; V = {M['typ']: {}}
        for t, v in (M.get('varianten') or {}).items(): V[t] = M['varianten'][v] if isinstance(v, str) else v
        for t, v in V.items():
            if nur and t not in nur: continue
            T = {**M['teile'], **v}; o = dict(art='bl0kz-gamepad-flach', v=1, typ=t, quelle=M['quelle'], teile=bauen(T, mass))
            for k in ('licht', 'lichtrand', 'innen', 'pfeile', 'akzent'):
                if M.get(k) is not None: o[k] = M[k]
            if M.get('schlaufe'): o['schlaufe'] = bauen({**T, **M['schlaufe']['teile']}, mass)
            z = os.path.join(HIER, 'flach-%s.json' % t); json.dump(o, open(z, 'w'), ensure_ascii=False, separators=(',', ':')); print(t, os.path.getsize(z) // 1024, 'KB', [e['k'] for e in o['teile']], flush=True)


main(sys.argv[1:])
