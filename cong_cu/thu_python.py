"""Đối chiếu trình chạy Python trong sách (sach/python-nho.js) với Python thật: chạy cùng một đoạn mã ở hai nơi rồi so chữ in ra và loại lỗi.
Dùng: python -X utf8 cong_cu/thu_python.py"""
import contextlib
import io
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

G = Path(__file__).resolve().parent.parent
MAU = [m.strip("\n") for m in (G / "cong_cu/the/mau_python.txt").read_text("utf8").split("\n#---\n")]
sys.path.insert(0, str(G / "cong_cu"))

os.chdir(tempfile.mkdtemp())


def that(ma, vao):
    ra, V = io.StringIO(), list(vao)

    def nhap(n=""):
        ra.write(str(n))
        v = V.pop(0)
        ra.write(v + "\n")
        return v

    loi = None
    with contextlib.redirect_stdout(ra):
        try:
            exec(compile(ma, "<mau>", "exec"), {"__name__": "__main__", "input": nhap})
        except BaseException as e:  # noqa
            loi = [type(e).__name__, (getattr(e, "lineno", None) or e.__traceback__.tb_next and [t for t in __import__("traceback").extract_tb(e.__traceback__) if t.filename == "<mau>"][-1].lineno or 0) - 1]
    return ra.getvalue(), loi


def tach_vao(m):
    if m.startswith("#vao:"):
        d, m = m.split("\n", 1)
        return m, d[5:].split("|")
    return m, []


V = [tach_vao(m) for m in MAU]
js = "global.window=global;require(process.argv[1]);const V=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(JSON.stringify(V.map(([m,v])=>{try{const r=PY.chay(m,{vao:v});return[r.ra,r.loi&&[r.loi.ten,r.loi.dong,r.loi.viet],r.b.length]}catch(e){return['HỎNG '+e.stack.slice(0,300),null,0]}})))"
K = json.loads(subprocess.run(["node", "-e", js, str(G / "sach/python-nho.js")], input=json.dumps(V), capture_output=True, encoding="utf8", check=True).stdout)
sai = 0
for (m, v), (ra, loi, n) in zip(V, K):
    r2, l2 = that(m, v)
    if ra != r2 or (loi and loi[0]) != (l2 and l2[0]) or loi and l2 and loi[0] not in ("SyntaxError", "IndentationError") and loi[1] != l2[1]:
        sai += 1
        print("=" * 60, f"\n{m}\n--- sách: {ra!r} {loi}\n--- thật: {r2!r} {l2}")
print(f"{len(V)} đoạn mã, sai {sai}")
# mọi đoạn mã trong bài: chữ in ra cuối cùng phải giống lần chạy thật đã ghi ở tin-chay-that.js
js = """global.window=global;const p=process.argv[1];for(const f of ['tin-du-lieu','tin-tu-soan','tin-chay-that','python-nho'])require(p+'/'+f+'.js');const R=[];
for(const k in TIN_CHAY){const[m,q]=k.split('/'),c=TIN[m].b[q-1],t=TIN_TRUOC[k]||['',''],T=TIN_CHAY[k];let o='';T.b.forEach(b=>o=b[2]||o);
const vao=(c.r||[]).filter(x=>/input\\(/.test(c.i.join(''))).map(x=>x.replace(/^[^=:?]*[=:?]\\s*/,'')),r=PY.chay([t[0],...c.i,t[1]].filter(Boolean).join('\\n'),{vao});R.push([k,o.trim()===r.ra.trim(),T.l||0,r.loi?.ten||'',o.slice(-90),r.ra.slice(-90),r.can??null,r.loi?.viet||''])}console.log(JSON.stringify(R))"""
R = json.loads(subprocess.run(["node", "-e", js, str(G / "sach")], capture_output=True, encoding="utf8", check=True).stdout)
lech = [r for r in R if not r[1] and not r[2]]
print(f"{len(R)} đoạn trong bài, khớp {sum(r[1] for r in R)}, lệch {len(lech)}")
for r in lech:
    print("  ", *r)
sys.exit(bool(sai or len(lech) > 3))  # ba đoạn đọc tệp, đo giờ, lặp vô hạn thì không so được
