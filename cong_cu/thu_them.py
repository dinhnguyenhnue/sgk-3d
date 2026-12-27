"""Thu những câu trong cong_cu/loi_them.json chưa có tiếng (lời từng bước, đọc sau lời gốc của cảnh). Câu giống nhau chỉ thu một lần.
Dùng: python -X utf8 cong_cu/thu_them.py   rồi ghep_giong.py, chuyen_kich_ban.py"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, r"D:\AI\Make-AI-video\engine")
import audio as A
from ghep_giong import THAY, THEM, tep_them

if __name__ == "__main__":
    THAY.mkdir(exist_ok=True)
    can = [x for x in dict.fromkeys(x for o in THEM.values() for L in o.values() for x in L) if not tep_them(x).exists()]
    if can:
        with tempfile.TemporaryDirectory() as t:
            f = Path(t, "jobs.json")
            f.write_text(json.dumps({"ref": str(A.DEFAULT_REF), "items": [{"text": A.normalize_for_tts(x), "out": str(tep_them(x))} for x in can]}, ensure_ascii=False), encoding="utf8")
            subprocess.check_call([str(A.VIENEU_PY), str(A.VOICES / "vieneu_synth.py"), str(f)])
    print(len(can), "câu mới")
