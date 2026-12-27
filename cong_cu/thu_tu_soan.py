"""Thu giọng cho các bài soạn riêng (sach/tin-tu-soan.js) theo lời ở cong_cu/loi_tu_soan.json, ra tieng/<bài>.mp3 và sach/tin-giong.js.
Mỗi cảnh: [lời dẫn, lời bước 1, lời bước 2…]; bước nào có tệp thu riêng nên mốc chạy mô hình đúng tuyệt đối. Câu thu rồi nằm ở tieng_goc/ (không đưa lên mạng).
Dùng: python -X utf8 cong_cu/thu_tu_soan.py [mã bài/cảnh/câu cần thu lại...]"""
import hashlib
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

sys.path.insert(0, r"D:\AI\Make-AI-video\engine")
import audio as A
from ghep_giong import G, LANG, LANG_SAU, SR, THAY, doc_tep, gon

LOI = json.loads((G / "cong_cu/loi_tu_soan.json").read_text(encoding="utf8"))


def tep(ma, c, i, loi):
    return THAY / f"{ma}-{c}-{i}-{hashlib.md5(loi.encode()).hexdigest()[:6]}.wav"


if __name__ == "__main__":
    THAY.mkdir(exist_ok=True)
    cau = [(f"{ma}/{c}/{i}", tep(ma, c, i, x), x) for ma, o in LOI.items() for c, L in o.items() for i, x in enumerate(L) if x]
    can = [(p, x) for k, p, x in cau if k in sys.argv[1:] or not p.exists()]
    if can:
        with tempfile.TemporaryDirectory() as t:
            f = Path(t, "jobs.json")
            f.write_text(json.dumps({"ref": str(A.DEFAULT_REF), "items": [{"text": A.normalize_for_tts(x), "out": str(p)} for p, x in can]}, ensure_ascii=False), encoding="utf8")
            subprocess.check_call([str(A.VIENEU_PY), str(A.VOICES / "vieneu_synth.py"), str(f)])
    im = lambda s: np.zeros(int(s * SR), np.float32)
    ra = {}
    for ma, o in LOI.items():
        luc, ds, m = 0.0, [], ra.setdefault(ma, {})
        for c, L in o.items():
            x, moc = [], []
            for i, loi in enumerate(L):
                if i or c == "ra":
                    moc.append(round(sum(map(len, x)) / SR, 2))
                if loi:
                    x += [gon(doc_tep(tep(ma, c, i, loi))), im(.3)]
            w = np.concatenate(x[:-1])
            m[c] = {"a": [round(luc + LANG, 2), round(len(w) / SR, 2)], **({"tm": moc} if moc else {})}
            ds += [im(LANG), w, im(LANG_SAU)]
            luc += sum(map(len, ds[-3:])) / SR
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "alimiter=limit=0.85:level=0", "-ar", "32000",
                        "-b:a", "64k", str(G / f"tieng/{ma}.mp3")], input=np.concatenate(ds).astype(np.float32).tobytes(), check=True)
    (G / "sach/tin-giong.js").write_text(
        "/* Mốc giọng đọc của các bài soạn riêng, sinh bằng cong_cu/thu_tu_soan.py, đừng sửa tay */\nfor(const[m,o]of Object.entries(" + json.dumps(ra, separators=(",", ":")) +
        ")){const b=TIN[m];b.am=1;b.d.a=o.mo.a;b.ra=o.ra.a;(TIN_THE[m]??={c:{}}).r=o.ra.tm;b.b.forEach((c,i)=>Object.assign(c,o[i]))}\n", encoding="utf8", newline="\n")
    print(len(can), "câu mới;", len(cau), "câu,", len(ra), "bài")
