"""Gộp phần bổ sung của từng bài thành sach/tin-the.js. Chạy sau chuyen_kich_ban.py: python -X utf8 cong_cu/gop_the.py
Mỗi bài: c = {cảnh: {d: lời dẫn trước bước đầu, l: [câu giải thích từng bước], m: [giây lời nói tới từng bước]}},
b = [tên bảng, [tên cột], [các dòng]], t = việc em tự làm, n = [nghĩ sai, đúng ra]. Nguồn: cong_cu/the/lop*.txt và lời giảng."""
import json, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from chuyen_kich_ban import CHU, GIONG, kich_ban
from ghep_loi import ghep, giay, gon, tu

G = Path(__file__).parent.parent
TAY = {}
for f in sorted((G / "cong_cu/the").glob("lop*.txt")):
    for so, d in enumerate(f.read_text("utf8").splitlines(), 1):
        if not d.strip() or d.startswith("#"):
            continue
        k, v = d.split("=", 1)
        m = re.fullmatch(r"([\d.]+[abku]?)(?:/(\d+)\.(\d+)|\+(bang|thu|nham))", k)
        assert m and v.strip(), f"{f.name}:{so}: {d}"
        b = TAY.setdefault(m[1], {})
        if m[4]:
            assert m[4] not in b, f"trùng {k}"
            b[m[4]] = v
        else:
            o = b.setdefault(int(m[2]), {})
            assert int(m[3]) not in o, f"trùng {k}"
            o[int(m[3])] = v


# hinh.txt: "mã/cảnh=vật ; vật ; vật" (cảnh 0 là mở đầu, bỏ trống thì giữ hình cũ). Tên vật: do-vat.js, do-vat-2.js, man-hinh.js
HINH = {}
for so, d in enumerate((G / "cong_cu/the/hinh.txt").read_text("utf8").splitlines(), 1):
    if d.strip() and not d.startswith("#"):
        k, v = d.split("=", 1)
        ma, q = k.strip().split("/")
        assert int(q) not in HINH.setdefault(ma, {}), f"hinh.txt:{so}: trùng {k}"
        HINH[ma][int(q)] = [x.strip() or None for x in v.split(" ;")]


def doc_js(ten, bien):
    lenh = f"const vm=require('vm'),fs=require('fs'),w={{TIN:{{}}}};w.window=w;vm.createContext(w);vm.runInContext(fs.readFileSync({json.dumps(str(G / 'sach' / ten))},'utf8'),w);process.stdout.write(JSON.stringify(w.{bien}))"
    return json.loads(subprocess.run(["node", "-e", lenh], capture_output=True, check=True).stdout.decode("utf8"))


TIN = {**doc_js("tin-du-lieu.js", "TIN"), **doc_js("tin-tu-soan.js", "TIN")}
MOC, CHOT = {}, {}
for ma, p, j in kich_ban():
    t = json.load(open(p + "/timing.json", encoding="utf8"))["scenes"]
    MOC[ma] = [s for s in t]
    CHOT[ma] = next(((x["text"], s) for x, s in zip(j["scenes"], t) if x["kind"] == "recap"), None)


def cau_day(x):
    """Cắt lời thành câu trọn vẹn."""
    return [c.strip() for c in re.split(r"(?<=[.?!…])\s+(?=[A-ZÀ-ỸĐ0-9\"“])", x) if c.strip()]


def khuc(c):
    """Khái niệm: tối đa hai khúc lời, khúc sau là lúc tờ định nghĩa mở ra. Câu hỏi kiểu "có đúng không?" thì ngắt trước chữ Không."""
    A = cau_day(c["x"])
    i = next((i for i, a in enumerate(A) if i and re.match(r"(không|chưa|sai|nhầm|đừng)\b", a, re.I)), 1)
    return [" ".join(A[:i]), " ".join(A[i:])] if len(A) > 1 else A


def canh_giay(ma, a):
    """Mốc từng chữ của kịch bản gốc cho cảnh có đoạn tiếng a. Cảnh đã thu lại lời khác (khoá "loi" trong chu_man_hinh.json) thì mốc cũ không còn dùng được."""
    ten = next((k for k, v in GIONG.get(ma, {}).items() if v == a), None)
    return None if "loi" in CHU.get(ma, {}).get(ten, {}) else next((s for s in MOC.get(ma, []) if s["id"] == ten), None)


ra, thieu, tk = {}, [], {"buoc": 0, "tay": 0, "moc": 0}
for ma, b in TIN.items():
    T, R = TAY.get(ma, {}), {"c": {}}
    for q, c in enumerate(b["b"], 1):
        if c["k"] == "p":
            R["c"][q - 1] = {"l": [T.get(q, {}).get(i + 1, "") for i in range(len(c["i"]))], **({"m": c["tm"]} if c.get("tm") else {})}
        if c["k"] == "k":
            v = khuc(c)
            sc = canh_giay(ma, c.get("a"))
            g = giay(v, sc["words"], [round(sc["start"], 2), c["a"][1]]) if sc else [None]
            R["c"][q - 1] = {"s": v, **({"m": [round(max(0, x - .1), 2) for x in g]} if None not in g else {})}
            if not sc and len(c.get("tm") or []) == len(v):  # cảnh thu lại lời khác: mốc từng khúc nằm sẵn ở "tm"
                R["c"][q - 1]["m"] = c["tm"]
        if c["k"] not in "fstcn":
            continue
        muc = [i[1] for i in c["i"]]
        phu = [i[2] if c["k"] == "s" and len(i) > 2 else "" for i in c["i"]]
        r, ve, _ = ghep(c["x"], muc, phu)
        t = T.get(q, {})
        loi = [t.get(i + 1) or (gon(a, m) if r else "") for i, ((a, _), m) in enumerate(zip(r or [("", 0)] * len(muc), muc))]
        tk["buoc"] += len(muc)
        tk["tay"] += sum(i + 1 in t for i in range(len(muc)))
        for i, x in enumerate(loi):
            if not x and not (c["k"] == "s" and phu[i]):
                thieu.append(f"{ma}/{q}.{i + 1} {muc[i]}")
        o = {"l": loi}
        if r and r[0][1]:
            o["d"] = " ".join(ve[:r[0][1]])
        # mốc giọng đọc: lúc bắt đầu câu giải thích, thay cho lúc nhắc tên lần đầu
        if c.get("a") and len(c["a"]) == 2 and r and ma in MOC:
            sc = canh_giay(ma, c["a"])
            if sc:
                g = giay(ve, sc["words"], [round(sc["start"], 2), c["a"][1]])
                m = [g[k] for _, k in r]
                cu = c.get("tm") or [None] * len(m)
                m = [x if x is not None else y for x, y in zip(m, cu)]
                if all(x is not None for x in m):
                    for i in range(1, len(m)):
                        m[i] = max(m[i], m[i - 1] + .5)
                    if m[-1] < c["a"][1] - .3:
                        o["m"] = [round(max(0, x - .15), 2) for x in m]
                        tk["moc"] += 1
        R["c"][q - 1] = o
    for q, v in HINH.get(ma, {}).items():
        n = len((b["d"] if q == 0 else b["b"][q - 1])["i"])
        assert len(v) <= n and (q == 0 or b["b"][q - 1]["k"] in "fcstkn"), f"hinh.txt {ma}/{q}: {len(v)} vật cho {n} mục"
        if q == 0:
            R["o"] = v
        else:
            R["c"].setdefault(q - 1, {})["v"] = v
    if CHOT.get(ma):
        x, sc = CHOT[ma]
        r, ve, _ = ghep(x, b["r"])
        g = giay(ve, sc["words"], [sc["start"], 0]) if r else []
        m = [g[k] for _, k in r] if r else [None]
        if None not in m and all(p < q for p, q in zip(m, m[1:])) and m[-1] < b["ra"][1]:
            R["r"] = [round(max(0, x - .15), 2) for x in m]
    if "bang" in T:
        ph = [x.replace("\0", "#") for x in T["bang"].replace("\\#", "\0").split("#")]
        dau, dong = ph[1].split("|"), [x.split("|") for x in ph[2:]]
        assert len(dong) > 1 and all(len(x) == len(dau) for x in dong), f"bảng lệch cột: {ma} {[len(x) for x in dong]} / {len(dau)}"
        R["b"] = [ph[0], dau, dong]
    if "thu" in T:
        R["t"] = T["thu"]
    if "nham" in T:
        R["n"] = T["nham"].split("|", 1)
        assert len(R["n"]) == 2, ma
    ra[ma] = R
la = (set(TAY) | set(HINH)) - set(TIN)
assert not la, f"mã bài lạ: {la}"
for ma, T in TAY.items():
    for q, o in T.items():
        if isinstance(q, int):
            n = len(TIN[ma]["b"][q - 1]["i"])
            assert TIN[ma]["b"][q - 1]["k"] in "fstcnp" and max(o) <= n, f"{ma}/{q} có {n} bước"
(G / "sach/tin-the.js").write_text("/* Sinh tự động bằng cong_cu/gop_the.py, sửa ở cong_cu/the/ */\nwindow.TIN_THE=" + json.dumps(ra, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf8")
print("mốc ghi nhớ", sum("r" in r for r in ra.values()), "mốc khái niệm", sum("s" in c and "m" in c for r in ra.values() for c in r["c"].values()), end="; ")
print(tk, "bảng", sum("b" in r for r in ra.values()), "thử", sum("t" in r for r in ra.values()), "nhầm", sum("n" in r for r in ra.values()), "thiếu", len(thieu))
print("\n".join(thieu[:60]))
