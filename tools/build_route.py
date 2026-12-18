# 使い方：curl で tools/towns.rq を Wikidata に投げて towns.csv を作り、
#   python tools/build_route.py app.js route-extra.js towns.csv
# 30〜50km ごとの経由地（全国の市・町＝Wikidata から、市・人口の多い所を優先）→ route-extra.js
import re, json, math, io, sys, csv
APP, OUT, CSV = sys.argv[1], sys.argv[2], sys.argv[3]
src = io.open(APP, encoding="utf-8").read()
def course_points(key):
    blk = src[src.index(key + ": {"):]; blk = blk[blk.index("points: ["):]; blk = blk[:blk.index("\n    ]")]
    return [(m[0], m[1], float(m[2]), float(m[3])) for m in re.findall(r"\['([^']*)','([^']*)',([\d.]+),([\d.]+),", blk)]
def hav(a, b):
    R = 6371; t = math.radians
    x = math.sin(t(b[0]-a[0])/2)**2 + math.cos(t(a[0]))*math.cos(t(b[0]))*math.sin(t(b[1]-a[1])/2)**2
    return 2*R*math.asin(math.sqrt(x))
TOWN = "http://www.wikidata.org/entity/Q1059478"
towns = {}
for r in csv.DictReader(io.open(CSV, encoding="utf-8")):
    m = re.match(r"Point\(([\d.]+) ([\d.]+)\)", r["coord"])
    if not m: continue
    t = towns.setdefault(r["item"], {"name": r["label"], "lat": float(m[2]), "lng": float(m[1]), "pop": 0, "city": False, "pref": r["prefLabel"]})
    t["pop"] = max(t["pop"], int(float(r["pop"] or 0)))
    if r["type"] != TOWN: t["city"] = True
towns = list(towns.values())
def plan(pts, scale, tag):
    extra, gaps = [], []
    used = set(p[0] for p in pts) | set(p[0] + '市' for p in pts)   # 同じ町を 2 回通らない
    for i in range(len(pts) - 1):
        A, B = pts[i], pts[i+1]
        a, b = (A[2], A[3]), (B[2], B[3])
        L = hav(a, b) * scale
        if L <= 50: gaps.append(L); continue
        # 平面に直して（km）、線への近さと線の上の位置を出す
        kx = 111.32 * math.cos(math.radians((a[0]+b[0])/2)); ky = 110.57
        bx, by = (b[1]-a[1])*kx, (b[0]-a[0])*ky; LL = bx*bx + by*by
        def near(width):
            out = []
            for t in towns:
                px, py = (t["lng"]-a[1])*kx, (t["lat"]-a[0])*ky
                u = (px*bx + py*by) / LL
                if not (0.03 < u < 0.97): continue
                d = abs(px*by - py*bx) / math.sqrt(LL)
                if d > width or t["name"] in used or t["name"] in (A[0], B[0]) or t["name"].rstrip("市町") == A[0] or t["name"].rstrip("市町") == B[0]: continue
                out.append(dict(t, km=u*L, off=d))
            return out
        cands = near(15) or near(30)
        wide = near(60)
        chosen, s = [], 0.0
        while L - s > 50:
            win = [c for c in cands if s + 15 < c["km"] <= s + 50]
            if not win: win = [c for c in cands if s + 8 < c["km"] <= s + 65]
            if not win: win = [c for c in wide if s + 8 < c["km"] <= s + 65]   # 海などで町がない：もっと広く探す（島など）
            if not win:
                nxt = [c for c in cands + wide if c["km"] > s + 8]
                if not nxt: break
                win = [min(nxt, key=lambda c: c["km"])]
            # 市 ＞ 人口 ＞ 先のほう（なるべく 50km に近く）、線から遠すぎるのは少し下げる
            best = max(win, key=lambda c: (c["city"], math.log10(c["pop"] + 10) - c["off"] / 15 + (c["km"] - s) / 60))
            chosen.append(best); s = best["km"]; used.add(best["name"])
            cands = [c for c in cands if c["name"] not in used]; wide = [c for c in wide if c["name"] not in used]
        last = 0.0
        for c in chosen:
            extra.append([c["name"], c["pref"], round(c["lat"], 4), round(c["lng"], 4), "", f"{tag}{len(extra)+1}", i])
            if c["km"] - last > 60: print(f'  ★長い {A[0]}→{B[0]} の {c["name"]} まで {c["km"]-last:.0f}km', file=sys.stderr)
            gaps.append(c["km"] - last); last = c["km"]
        if L - last > 60: print(f'  ★長い {A[0]}→{B[0]} の最後 {L-last:.0f}km', file=sys.stderr)
        gaps.append(L - last)
        print(f"{A[0]}→{B[0]} {L:.0f}km: " + " / ".join(f'{c["name"]}' for c in chosen), file=sys.stderr)
    big = sorted(gaps, reverse=True)[:6]
    print(tag, "地点", len(extra), "いちばん長い区間(km)", [round(g) for g in big], file=sys.stderr)
    return extra
jp, tk = course_points("japan"), course_points("tokaido")
raw_tk = sum(hav((tk[i][2], tk[i][3]), (tk[i+1][2], tk[i+1][3])) for i in range(len(tk)-1))
res = {"japan": plan(jp, 1.25, "j"), "tokaido": plan(tk, 492 / raw_tk, "t")}
with io.open(OUT, "w", encoding="utf-8", newline="\n") as f:
    f.write("// 30〜50km ごとの経由地（Wikidata の全国の市・町から、市・人口の多い所を優先して選んだ。build_route.py で作る）\n")
    f.write("// [名前, 県, 緯度, 経度, メモ, id, この番号の決まった地点のあとに入る]\n")
    f.write("const ROUTE_EXTRA = " + json.dumps(res, ensure_ascii=False).replace("],[", "],\n[") + ";\n")
