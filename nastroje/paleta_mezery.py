# Které barvy renderu paleta dlaždic (dzi.py) posouvá nejvíc: histogram zmenšeniny čtverců × období, hladový výběr chybějících odstínů.
#   .venv/Scripts/python nastroje/paleta_mezery.py 1,0/summer 0,1/summer …        vypíše návrh slotů (barva, zásah v bodech)
import json, os, sys, numpy as np
from concurrent.futures import ProcessPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.path.insert(0, ROOT)
from PIL import Image
import dzi
def jedno(a):
    c, v = a.split('/'); src = 'build/' + ('' if c == '0,0' else 'c' + c.replace(',', '_') + '/') + f'tiles_{v}'; I = json.load(open(src + '/info.json')); T = I['tile']
    im = Image.new('RGB', (I['width'] // 3 + 1, I['height'] // 3 + 1)); al = Image.new('L', im.size)
    for j in range(I['rows']):
        for i in range(I['cols']):
            f = f'{src}/{i}_{j}.png'
            if not os.path.exists(f): continue
            t = Image.open(f).convert('RGBA'); t = t.resize((t.width // 3, t.height // 3), Image.Resampling.NEAREST); im.paste(t.convert('RGB'), (i * T // 3, j * T // 3)); al.paste(t.getchannel('A'), (i * T // 3, j * T // 3))
    n = 160 + 3 * len(dzi.ROOF_COOL) + sum(len(getattr(dzi, k, [])) for k in ('ROOF_WARM', 'ROOF_PATINA', 'ZLUTE', 'OMITKY'))
    pal = dzi.palette_with_water(im, n); P = np.array(pal.getpalette()[:3 * (n - 1)]).reshape(-1, 3)
    px = np.array(im)[np.array(al) > 127].astype(np.int64); u, k = np.unique((px[:, 0] << 16) | (px[:, 1] << 8) | px[:, 2], return_counts=True); m = k > 15; u, k = u[m], k[m]
    C = np.stack([u >> 16, (u >> 8) & 255, u & 255], 1); d = np.min(((C[:, None] - P[None]) ** 2).sum(2), 1) ** .5
    s = d > 14; return C[s], k[s], d[s], int((k * (d > 20)).sum()), int(k.sum())
if __name__ == '__main__':
    A = sys.argv[1:]
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(jedno, A))
    for a, r in zip(A, R): print(a, 'bodů s chybou > 20:', r[3], f'({100 * r[3] / r[4]:.2f} %)')
    C = np.concatenate([r[0] for r in R]); K = np.concatenate([np.minimum(r[1], 20000) for r in R]).astype(float); D = np.concatenate([r[2] for r in R])
    for _ in range(48):
        E = K * np.maximum(0, D - 12); i = None; best = 0
        for q in np.argsort(-E)[:300]:
            nd = np.minimum(D, ((C - C[q]) ** 2).sum(1) ** .5); z = E.sum() - (K * np.maximum(0, nd - 12)).sum()
            if z > best: best, i, ND = z, q, nd
        if i is None: break
        print(tuple(C[i].tolist()), int(best)); D = ND
