"""Chụp cận cảnh một nhóm đồ vật để soi độ giống thật: python -X utf8 cong_cu/xem_do_vat.py <tên ảnh> <số cột> <đồ vật...>
Ví dụ: xem_do_vat.py mang 4 router switch hub modem. Ảnh ghi ở _anh/<tên ảnh>.jpg, kèm số lệnh vẽ và số tam giác của từng món."""
import base64
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

goc = Path(__file__).resolve().parent.parent
ten, cot, mon = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
CHUP = """([T_,cot])=>{const{T,scene,cam,renderer}=gd,h=Math.ceil(T_.length/cot);
 scene.children.forEach(o=>{if(!o.isLight&&!(o.isMesh&&o.geometry.type==='PlaneGeometry'))o.visible=false});
 const G=new T.Group(),nen=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshStandardMaterial({color:'#decff2',roughness:.95}));nen.rotation.x=-Math.PI/2;nen.position.y=.01;nen.receiveShadow=true;G.add(nen);
 const L=T_.map((n,i)=>{const v=DV_.vat(n),w=new T.Group();w.add(v);w.position.set((i%cot-(cot-1)/2)*1.55,.01,(Math.floor(i/cot)-(h-1)/2)*1.75);G.add(w);v.songs.forEach(f=>f(1.3));return v});scene.add(G);
 document.querySelectorAll('.panel,.tabs,#so').forEach(e=>e.style.display='none');renderer.setPixelRatio(1.5);
 cam.clearViewOffset();cam.zoom=1;cam.fov=30;const d=Math.max((cot*1.55+.9)/1.6,h*1.75*.95+.6)/(2*Math.tan(15*Math.PI/180));cam.position.set(0,d*.62+.3,d*.78);cam.lookAt(0,.35,0);cam.updateProjectionMatrix();
 scene.fog.near=90;scene.fog.far=99;renderer.info.reset?.();renderer.render(scene,cam);const anh=renderer.domElement.toDataURL('image/jpeg',.92);
 const dem=T_.map((n,i)=>{let m=0,t=0;L[i].traverse(o=>{if(o.isMesh){m++;const g=o.geometry;t+=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)}});return n+': '+m+' khối, '+Math.round(t)+' tam giác'});
 return{anh,dem}}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    g = b.new_page(viewport={"width": 1600, "height": 1000})
    g.on("pageerror", lambda e: print("LỖI", str(e)[:300]))
    g.add_init_script("localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'")
    g.goto((goc / "index.html").as_uri())
    g.wait_for_function("()=>window.gd")
    # giữ lại kho đồ vật mà sách Tin học tạo ra khi mở
    g.evaluate("()=>{const cu=window.DO_VAT;window.DO_VAT=K=>window.DV_=cu(K);gd.open(gd.KE.findIndex(k=>k.so===6))}")
    g.wait_for_function("()=>gd.active>=0&&!gd.turning", timeout=30000)
    kq = g.evaluate(CHUP, [mon, cot])
    f = goc / "_anh" / f"{ten}.jpg"
    f.parent.mkdir(exist_ok=True)
    f.write_bytes(base64.b64decode(kq["anh"].split(",")[1]))
    print(f, *kq["dem"], sep="\n")
    b.close()
