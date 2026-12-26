"""Chụp nhiều cảnh thành một tờ ảnh để xem nhanh: python -X utf8 cong_cu/xem_canh.py <tên ảnh> [--trang] [--co=390x844] <sách/trang[:nút[.bước]]>…
Nút tính từ 0 (trong bài học: 0 là Mở đầu, 1…n là các phần), bước tính từ 1; bỏ bước thì chạy tới bước cuối, bỏ nút thì chụp lúc vừa mở.
--trang chụp cả màn hình, không ghi thì chỉ chụp trang phải; --khong-ten bỏ dòng chữ đỏ ghi tên cảnh. Ảnh ghi ở _anh/<tên ảnh>.jpg.
Ví dụ: xem_canh.py thu tin-hoc/6.03:1 tin-hoc/12.05:3.2 tong-hop/hub-va-switch:0 vat-li/5"""
import sys
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

goc = Path(__file__).resolve().parent.parent
ten, V = sys.argv[1], [v for v in sys.argv[2:] if not v.startswith("--")]
CA, CO = "--trang" in sys.argv, tuple(map(int, next((v[5:] for v in sys.argv if v.startswith("--co=")), "1440x900").split("x")))
CHAY = """async([i,b])=>{const m=gd.spreads[gd.active].may,ngu=t=>new Promise(r=>setTimeout(r,t));m.chay(i);await ngu(60);const n=m.n,j=b?Math.min(b,n)-1:n-1;
 for(let k=0;k<400&&m.buoc<j;k++){m.toi();await ngu(25)}if(b&&!m.het)m.cho=1;await ngu(1000);return(m.nut()[i]?.ten||'').replace(/<[^>]+>/g,'')+(n>1?' '+(m.buoc+1)+'/'+n:'')}"""


def lam(ds):
    o = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
        g, L, cu = b.new_context(viewport={"width": CO[0], "height": CO[1]}, reduced_motion="reduce").new_page(), [], None
        g.on("pageerror", lambda e: L.append((e.stack or str(e))[:300]))
        g.on("console", lambda m: L.append(m.text[:200]) if m.type in ("error", "warning") else None)
        g.add_init_script("try{localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'}catch{}")
        for q, v in ds:
            trang, _, nb = v.partition(":")
            n, _, bc = nb.partition(".")
            if trang != cu:
                g.goto((goc / "index.html").as_uri() + "#" + trang, timeout=30000)
                if cu:
                    g.reload()
                g.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=30000)
                g.wait_for_timeout(300)
                cu = trang
            chu = g.evaluate(CHAY, [int(n), int(bc or 0)]) if n else ""
            if not n:
                g.wait_for_timeout(700)
            im = Image.open(BytesIO(g.screenshot())).convert("RGB")
            o.append((q, f"{v} {chu}", im if CA else im.crop((CO[0] // 2 - 15, 55, CO[0] - 40, CO[1] - 42)), L[:]))
            L.clear()
        b.close()
    return o


nhom = {}
for q, v in enumerate(V):
    nhom.setdefault(v.partition(":")[0], []).append((q, v))
N = [[] for _ in range(4)]
for ds in sorted(nhom.values(), key=len, reverse=True):
    min(N, key=len).extend(ds)
with ThreadPoolExecutor(4) as x:
    R = sorted((a for r in x.map(lam, [n for n in N if n]) for a in r), key=lambda a: a[0])
cot, k = (2, .69) if CA and CO[0] > 600 else (4, 1.1 if CA else .62)
W, H = (int(x * k) for x in R[0][2].size)
to, chu = Image.new("RGB", (W * min(cot, len(R)), H * -(-len(R) // cot)), "#fff"), ImageFont.truetype("arial.ttf", 14)
for i, (_, t, im, L) in enumerate(R):
    im = im.resize((W, H), Image.LANCZOS)
    if "--khong-ten" not in sys.argv:
        ImageDraw.Draw(im).text((6, 3), t, fill="#c02010", font=chu)
    to.paste(im, (i % cot * W, i // cot * H))
    if L:
        print(t, "LỖI", L[:3])
(goc / "_anh").mkdir(exist_ok=True)
to.save(goc / "_anh" / f"{ten}.jpg", quality=88)
print(goc / "_anh" / f"{ten}.jpg", to.size)
