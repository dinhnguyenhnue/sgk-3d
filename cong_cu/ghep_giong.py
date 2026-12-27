"""Ghép lại giọng đọc của sách từ tệp gốc từng cảnh, có khoảng lặng hai đầu để máy nào cũng không mất chữ.
Mỗi cảnh trong tieng/<bài>.mp3:  LANG giây lặng | lời | LANG_SAU giây lặng.  Mốc ghi vào cong_cu/giong.json: {bài: {mã cảnh: [lúc lời bắt đầu, độ dài lời]}}
Trình phát vào sớm hơn lời một chút và dừng trong khoảng lặng phía sau (index.html, hàm doc của am).
Dùng: python -X utf8 cong_cu/ghep_giong.py [mã bài...]   rồi chạy chuyen_kich_ban.py"""
import hashlib
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

from chuyen_kich_ban import CHU, G, LOAI, kich_ban

SR, LANG, LANG_SAU, MUC = 48000, .4, .8, -19.0
THAY = G / "tieng_goc"  # câu thu lại vì bản gốc đọc hụt: tieng_goc/<bài>-<cảnh>.wav thay cho cảnh gốc
THEM = json.loads((G / "cong_cu/loi_them.json").read_text(encoding="utf8"))  # {bài: {mã cảnh: [lời từng bước]}}: đọc sau lời gốc, mỗi bước một câu; thu bằng thu_them.py
tep_them = lambda x: THAY / f"b-{hashlib.md5(x.encode()).hexdigest()[:10]}.wav"
db = lambda w: 20 * np.log10(np.sqrt((w ** 2).mean()) + 1e-7)


def doc_tep(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()


def khung(w, n=SR // 100):
    return np.array([db(w[i:i + n]) for i in range(0, len(w) - n + 1, n)])


def gon(w):
    """bỏ lặng hai đầu, chừa 60 ms trước và 120 ms sau; đưa về cùng mức to"""
    L = khung(w)
    co = np.where(L > -45)[0]
    n = SR // 100
    w = w[max(0, co[0] - 6) * n:(co[-1] + 13) * n]
    L = khung(w)
    w = w * 10 ** ((MUC - 10 * np.log10((10 ** (L[L > -40] / 10)).mean())) / 20)
    w[:240] *= np.linspace(0, 1, 240)
    w[-240:] *= np.linspace(1, 0, 240)
    return w


def cat_kenh(w, tu):
    """Bỏ câu mời theo dõi kênh ở cuối: cắt ở khoảng lặng cuối cùng quanh chỗ câu đó bắt đầu (tu, giây, là mốc ước lượng nên có thể lệch vài phần mười)."""
    L = khung(w)
    im = [i for i in range(max(0, int(tu * 100) - 110), min(len(L), int(tu * 100) + 40)) if L[i] < -42]
    doan = [d for d in np.split(im, np.where(np.diff(im) > 1)[0] + 1) if len(d) >= 8]
    if not doan:
        raise ValueError(f"không thấy khoảng lặng trước {tu:.2f} giây")
    return w[: int(doan[-1][0] + min(len(doan[-1]) - 2, 10)) * SR // 100]


def ghep(viec):
    ma, p, j = viec
    t = {s["id"]: s for s in json.load(open(p + "/timing.json", encoding="utf8"))["scenes"]}
    ra, moc, luc = [], {}, 0.0
    for s in j["scenes"]:
        k = s["kind"]
        if s["id"] == "goals" or not (k in LOAI or k in ("hook", "recap")):
            continue
        thay = THAY / f"{ma}-{s['id']}.wav"
        w = doc_tep(thay if thay.exists() else f"{p}/assets/scene_{s['id']}.mp3")
        if k == "recap" and not thay.exists():
            tu = t[s["id"]]["words"]
            tu_kenh = next((tu[n]["t"] - t[s["id"]]["start"] for n in range(len(tu) - 2, -1, -1) if tu[n]["k"] == "theo" and tu[n + 1]["k"].startswith("dõi")), None)
            if tu_kenh:
                w = cat_kenh(w, tu_kenh)
        L = khung(w)
        w *= 10 ** ((MUC - 10 * np.log10((10 ** (L[L > -40] / 10)).mean())) / 20)
        m = SR // 200
        w[:m] *= np.linspace(0, 1, m)
        w[-m:] *= np.linspace(1, 0, m)
        tb = []
        for x in THEM.get(ma, {}).get(s["id"], []):
            w = np.concatenate([w, np.zeros(int((.35 if tb else .5) * SR), np.float32)])
            tb.append(round(len(w) / SR, 2))
            w = np.concatenate([w, gon(doc_tep(tep_them(x)))]).astype(np.float32)
        moc[s["id"]] = [round(luc + LANG, 2), round(len(w) / SR, 2)]
        if tb:
            moc[s["id"] + ":buoc"] = tb
        x = np.concatenate([np.zeros(int(LANG * SR), np.float32), w, np.zeros(int(LANG_SAU * SR), np.float32)])
        x = np.pad(x, (0, -len(x) % (SR // 100)))
        ra.append(x)
        luc += len(x) / SR
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "alimiter=limit=0.85:level=0", "-ar", "32000",
                    "-b:a", "64k", str(G / f"tieng/{ma}.mp3")], input=np.concatenate(ra).tobytes(), check=True)
    return ma, moc


if __name__ == "__main__":
    f = G / "cong_cu/giong.json"
    M = json.loads(f.read_text(encoding="utf8")) if f.exists() else {}
    viec = [v for v in kich_ban() if not sys.argv[1:] or v[0] in sys.argv[1:]]

    def thu(v):
        try:
            return ghep(v)
        except ValueError as e:
            print(v[0], e)
    with ThreadPoolExecutor(6) as ex:
        M.update(r for r in ex.map(thu, viec) if r)
    f.write_text(json.dumps(M, ensure_ascii=False, separators=(",", ":")), encoding="utf8", newline="\n")
    print(len(viec), "bài;", sum(len(m) for m in M.values()), "cảnh")
