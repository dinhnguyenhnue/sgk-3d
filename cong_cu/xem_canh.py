"""Chụp nhiều cảnh bài học thành một tờ ảnh: python -X utf8 cong_cu/xem_canh.py <tên ảnh> <mã bài:cảnh:bước...>
Cảnh là số thứ tự ở chặng Thử, hoặc d (Đoán), c (Chốt), k (Kiểm tra); bước là số từ 0, hoặc - nếu không chọn.
Ví dụ: xem_canh.py thu 6.03:1:0 7.01:3:1 12.05:d:- 10.01:k:1. Ảnh ghi ở _anh/<tên ảnh>.jpg, mỗi cảnh 960 x 600."""
import sys
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

goc = Path(__file__).resolve().parent.parent
J = [x.split(":") for x in sys.argv[2:]]


def chup(v):
    ma, c, b = v
    with sync_playwright() as p:
        br = p.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
        g = br.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        g.on("pageerror", lambda e: print("LỖI", ma, str(e)[:200]))
        g.add_init_script("localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'")
        g.goto(f"{(goc / 'index.html').as_uri()}#tin-hoc/{ma}", timeout=60000)
        g.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=60000)
        g.evaluate("""([c,b])=>{const t=gd.spreads[gd.active].thu;if(c==='d')return;
          if(c==='c'||c==='k'){t.chang(c==='c'?2:3);if(c==='k'&&b!=='-')t.traLoi(+b);return}
          t.chang(1);for(let i=0;i<400&&t.st.i<c-1;i++)t.tiep();if(b!=='-')t.chon(Math.min(+b,(t.canh.n??t.canh.muc.length)-1))}""", [c, b])
        g.wait_for_timeout(500)
        im = Image.open(BytesIO(g.screenshot())).convert("RGB").resize((960, 600), Image.LANCZOS)
        br.close()
    ImageDraw.Draw(im).text((380, 6), ":".join(v), fill="#c02010")
    return im


with ThreadPoolExecutor(6) as x:
    anh = list(x.map(chup, J))
cot = min(3, len(anh))
to = Image.new("RGB", (cot * 960, -(-len(anh) // cot) * 600))
for k, im in enumerate(anh):
    to.paste(im, (k % cot * 960, k // cot * 600))
f = goc / "_anh" / f"{sys.argv[1]}.jpg"
f.parent.mkdir(exist_ok=True)
to.save(f, quality=88)
print(f)
