"""Soát mọi tên đồ vật, màn hình dùng trong bài Tin học: tên lạ, mô tả sai, vật rỗng. python -X utf8 cong_cu/soat_hinh.py"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

G = Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    g = b.new_page(viewport={"width": 900, "height": 700})
    loi = []
    g.on("console", lambda m: loi.append(m.text) if m.type in ("error", "warning") and ("Không có" in m.text) else None)
    g.on("pageerror", lambda e: loi.append(str(e)[:200]))
    g.goto((G / "index.html").as_uri() + "#tong-hop/t3.2")
    g.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=60000)
    kq = g.evaluate("""()=>{const D={},them=(t,m)=>t&&(D[t]??=m);for(const m in TIN){const b=TIN[m],h=TIN_THE[m]||{c:{}};b.d.i.forEach((x,i)=>them(h.o?.[i]||x[0],m+'/0'));b.b.forEach((c,q)=>'fcstkn'.includes(c.k)&&c.i.forEach((x,i)=>them(h.c[q]?.v?.[i]||x[0],m+'/'+(q+1))))}
      const k=gd.spreads[gd.active].k,L=[];let n=0;for(const t in D){n++;try{const v=k.vat(t),b=new k.T.Box3().setFromObject(v),s=b.getSize(new k.T.Vector3());v.songs.forEach(f=>{f(.7);f(2)});if(!(s.x>.1&&s.y>.05)||s.x>6||s.y>4)L.push([D[t],t,'cỡ '+s.x.toFixed(2)+'×'+s.y.toFixed(2)]);v.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}catch(e){L.push([D[t],t,e.message])}}return[n,L]}""")
    print(kq[0], "vật khác nhau;", len(kq[1]) + len(loi), "lỗi")
    for x in kq[1]: print("  ", *x)
    for x in dict.fromkeys(loi): print("  ", x)
    b.close()
sys.exit(bool(kq[1] or loi))
