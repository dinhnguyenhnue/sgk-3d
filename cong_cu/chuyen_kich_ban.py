"""Chuyển kịch bản video (lesson.json + timing.json) thành sach/tin-du-lieu.js.
Chạy lại khi kịch bản hoặc cong_cu/chu_man_hinh.json thay đổi: python -X utf8 cong_cu/chuyen_kich_ban.py

Kịch bản viết để ĐỌC thành tiếng ("ô lớn của n bình phương"), màn hình cần chữ để NHÌN ("O(n²)").
Phần để nhìn nằm ở chu_man_hinh.json: mã bài -> mã cảnh -> {x: lời giảng, h: tiêu đề, i: các mục, r: ghi nhớ, g: ghi chú cập nhật,
q: câu hỏi, op: phương án, v: vì sao đáp án đúng, a: [bắt đầu, dài, tệp tiếng thu bổ sung], tm: mốc từng ý, goc: dấu kiểm của lời gốc,
loi: lời thu lại thay cho cả cảnh gốc (thu bằng thu_them.py, ghép bằng ghep_giong.py)}."""
import glob, hashlib, json, re
from pathlib import Path

G = Path(__file__).parent.parent
NGUON = "D:/AI/Make-AI-video/Tin_hoc"
CHU = json.loads((G / "cong_cu/chu_man_hinh.json").read_text(encoding="utf8"))
GIONG = json.loads((G / "cong_cu/giong.json").read_text(encoding="utf8"))  # mốc từng cảnh trong tieng/, do ghep_giong.py ghi
LOAI = {"flow": "f", "compare": "s", "cards": "c", "term": "k", "code": "m", "sheet": "b", "blocks": "l", "timeline": "t", "netmap": "n", "keymap": "p"}


HANG = ["1234567890", "QWERTYUIOP", "ASDFGHJKL;", "ZXCVBNM,./"]
NGON = ["út trái", "áp út trái", "giữa trái", "trỏ trái", "trỏ trái", "trỏ phải", "trỏ phải", "giữa phải", "áp út phải", "út phải"]


def phim(i, dat):
    """Mục của cảnh bàn phím: [nhãn, {r: các hàng sáng, k: phím, n: về hàng cơ sở, x: cách làm sai}]"""
    k = i.get("key")
    ng = "" if not k else "cái" if k == "Phím cách" else next(NGON[h.index(k)] for h in HANG if k in h)
    ten = i.get("label") or (f"Hai ngón {ng}: phím cách" if ng == "cái" else f"Ngón {ng}: phím {k}")
    return ["keyboard", ten, {x: y for x, y in {"r": i.get("rows") or ([i["row"]] if "row" in i else None), "k": k, "n": i.get("home"), "x": i.get("bad"), "mot": i.get("one")}.items() if y}]


def nhan(i):
    return str(i.get("label") or i.get("text") or i.get("code") or "")


def tach(s):
    return re.sub(r"[^\w\s]", " ", str(s).lower()).split()


def moc(ds, sc, a):
    """Giây (tính từ đầu cảnh) mà lời đọc nhắc tới từng ý, để mô hình chạy theo lời."""
    w = sc["words"]
    k = [re.sub(r"[^\w]", "", x["k"]) for x in w]
    ra = []
    for at in ds:
        n = 1
        if isinstance(at, list):
            at, n = at
        p, dem, t = tach(at or ""), 0, None
        for i in range(len(k) - len(p) + 1 if p else 0):
            if k[i:i + len(p)] == p:
                dem += 1
                if dem == n:
                    t = w[i]["t"] - a[0]
                    break
        ra.append(t)
    m = len(ra)
    for i, t in enumerate(ra):
        if t is None:
            ra[i] = a[1] * (i + 0.6) / (m + 0.4)
        if i and ra[i] < ra[i - 1] + 0.3:
            ra[i] = ra[i - 1] + 0.3
    return [round(min(t, a[1] - 0.2), 2) for t in ra]


def canh(s, tg, sc):
    k = LOAI[s["kind"]]
    a = tg.get(s["id"])
    c = {"k": k, "h": s.get("title") or s.get("term") or "", "x": s["text"], "a": a}
    ds = {"s": lambda: [s["left"].get("at"), s["right"].get("at")], "k": lambda: [s.get("def_at")], "b": lambda: [t.get("at") for t in s["steps"]],
          "n": lambda: [i.get("at") for i in (s.get("nodes") or s["items"])]}.get(k, lambda: [i.get("at") for i in s["items"]])()
    if a and ds:
        c["tm"] = moc(ds, sc[s["id"]], a)
    if k in "fc":
        c["i"] = [[i.get("icon", "star"), nhan(i)] for i in s["items"]]
    elif k == "p":
        c["i"] = [phim(i, s.get("place")) for i in s["items"]]
        c["lay"] = "dat" if s.get("place") else s["layout"]
        if s.get("demo"):
            c["mau"] = s["demo"]
    elif k == "t":
        c["i"] = [[i.get("icon", "star"), nhan(i), str(i.get("year", ""))] for i in s["items"]]
    elif k == "n":
        c["i"] = [[i.get("dev") or i.get("icon", "computer"), nhan(i)] for i in (s.get("nodes") or s["items"])]
    elif k == "s":
        c["i"] = [[s[x].get("icon", "star"), nhan(s[x]), str(s[x].get("desc", ""))] for x in ("left", "right")]
    elif k == "k":
        c["i"] = [[s.get("icon", "book"), s["term"], s["def"]]]
    elif k == "m":
        c["i"] = [i.get("code", "") for i in s["items"]]
        c["r"] = [o["text"] for o in s.get("output") or []]
    elif k == "b":
        c["i"] = s["cells"]
        c["v"] = s["range"]
        c["st"] = [{x: y for x, y in t.items() if x not in ("at", "paste_at")} for t in s["steps"]]
    elif k == "l":
        c["i"] = [[i["cat"], i["text"], i.get("indent", 0)] for i in s["items"]]
    return c


def kich_ban():
    """Lần lượt (mã bài, thư mục, kịch bản)."""
    for p in sorted(glob.glob(NGUON + "/Lop_*/Bai_*")):
        m = re.search(r"Lop_(\d+)[\\/]Bai_(\d+[ab]?)(_KHMT|_UD)?", p)
        yield f"{m[1]}.{m[2]}{ {'_KHMT': 'k', '_UD': 'u'}.get(m[3], '') }", p, json.load(open(p + "/lesson.json", encoding="utf8"))


nhin = lambda c: {k: v for k, v in c.items() if k not in ("goc", "doc", "at", "loi")}  # phần để hiện; bốn khoá kia chỉ để soát lời gốc và thu tiếng


if __name__ == "__main__":
    ra = {}
    for ma, p, j in kich_ban():
        t = {s["id"]: s for s in json.load(open(p + "/timing.json", encoding="utf8"))["scenes"]}
        tg = {k: [round(s["start"], 2), round(s["duration"], 2)] for k, s in t.items()}
        b = {"t": j["title"], "o": j["objectives"], "b": [], "q": [], "am": 1}
        chu = CHU.get(ma, {})
        for s in j["scenes"]:
            k = s["kind"]
            c = chu.get(s["id"], {})
            if "goc" in c and c["goc"] != hashlib.md5(s["text"].encode()).hexdigest()[:6]:
                print(f"lời gốc đã đổi, xem lại chu_man_hinh.json: {ma} {s['id']}")
            if k == "hook" or s["id"] == "hook" and k == "keymap":
                b["d"] = {"h": s["title"], "x": s["text"], "i": [[i.get("icon", "star" if k == "hook" else "keyboard"), nhan(i)] for i in s["items"]][:3], "a": GIONG[ma][s["id"]]}
                b["d"].update(nhin(c))
            elif k == "quiz":
                b["q"].append([c.get("q", s["question"]), c.get("op", s["options"]), s["answer"], c.get("v") or re.sub(r"^Đáp án [A-D]\s*[:,.]\s*", "", s["answer_text"])])
            elif k == "recap":
                b["r"] = c.get("r") or [nhan(i) for i in s["items"]]
                b["ra"] = GIONG[ma][s["id"]]
            elif k in LOAI and s["id"] != "goals":
                tb = GIONG[ma].get(s["id"] + ":buoc")  # lúc đọc tới từng bước, tính từ đầu cảnh
                b["b"].append({**canh(s, tg, t), "a": GIONG[ma][s["id"]], **nhin(c), **({"tb": tb} if tb else {})})
        b.setdefault("d", {"h": j["title"], "x": "", "i": b["b"][0].get("i", [])[:3] if isinstance(b["b"][0].get("i"), list) and b["b"][0]["k"] in "fcts" else [["question", "Em nghĩ sao?"]], "a": None, **nhin(chu.get("mo_dau", {}))})  # bài không có cảnh mở đầu; "mo_dau" không trùng mã cảnh nào
        ra[ma] = b
    (G / "sach/tin-du-lieu.js").write_text("/* Sinh tự động từ kịch bản video bằng cong_cu/chuyen_kich_ban.py, đừng sửa tay */\nwindow.TIN=" + json.dumps(ra, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf8")
    print(len(ra), "bài", sum(len(b["b"]) for b in ra.values()), "cảnh; bài có phần chốt dưới 2 giây:", [k for k, b in ra.items() if b["ra"][1] < 2])
