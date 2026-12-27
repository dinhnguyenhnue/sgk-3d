"""Thu bổ sung từng câu bằng giọng mặc định, cho chỗ lời cũ sai hoặc còn thiếu.
Câu cần thu là mục có khoá "doc" (lời đọc) trong chu_man_hinh.json; "at" là chữ báo tới lượt từng ý, bỏ trống thì lấy trong kịch bản.
Dùng: python -X utf8 cong_cu/thu_giong.py [mã bài...]   (không ghi mã thì thu những câu chưa có tiếng), rồi chạy lại chuyen_kich_ban.py
Tiếng ra ở tieng/<mã bài>-<mã cảnh>.mp3, cùng định dạng với các tệp khác. In kèm lời máy nghe được để soát."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, r"D:\AI\Make-AI-video\engine")
import audio as A
from chuyen_kich_ban import CHU, G, kich_ban, moc

LOC = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,"
       "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,loudnorm=I=-16:TP=-1.5:LRA=11,adelay=400:all=1,apad=pad_dur=0.8")  # khoảng lặng hai đầu như ghep_giong.py

if __name__ == "__main__":
    chon = sys.argv[1:]
    viec = [(ma, cid, c) for ma, o in CHU.items() for cid, c in o.items() if "doc" in c and (ma in chon if chon else "a" not in c)]
    KB = {ma: j for ma, _, j in kich_ban()}
    with tempfile.TemporaryDirectory() as t:
        tho = [str(Path(t, f"{i}.wav")) for i in range(len(viec))]
        jobs = Path(t, "jobs.json")
        jobs.write_text(json.dumps({"ref": str(A.DEFAULT_REF), "items": [{"text": A.normalize_for_tts(c["doc"], KB[ma].get("pronounce", {})), "out": w} for (ma, _, c), w in zip(viec, tho)]}, ensure_ascii=False), encoding="utf8")
        subprocess.check_call([str(A.VIENEU_PY), str(A.VOICES / "vieneu_synth.py"), str(jobs)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for (ma, cid, c), w in zip(viec, tho):
            ra = G / f"tieng/{ma}-{cid}.mp3"
            subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", w, "-af", LOC, "-ar", "32000", "-ac", "1", "-b:a", "64k", str(ra)])
            nghe = A.transcribe(ra)
            dai = round(A.probe(ra) - 1.2, 2)
            c["a"] = [0.4, dai, ra.stem]
            canh = next((s for s in KB[ma]["scenes"] if s["id"] == cid), {})
            at = c.get("at") or [i.get("at") for i in canh.get("items", [])]
            if at:
                c["tm"] = moc(at, {"words": A.align(c["doc"], nghe, 0)}, [0.4, dai])
            print(f"{ma} {cid}: {dai} giây, mốc {c.get('tm')}\n   viết: {c['doc']}\n   nghe: {' '.join(x['w'] for x in nghe)}")
    (G / "cong_cu/chu_man_hinh.json").write_text(json.dumps(CHU, ensure_ascii=False, indent=1), encoding="utf8", newline="\n")
