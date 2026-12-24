"""Đi hết từng bài Tin học: đủ bốn chặng, mọi cảnh, mọi bước, trả lời sai rồi đúng; chụp mọi cảnh thành tờ ảnh nhỏ.
Dùng: python -X utf8 kiem_tin.py [lớp...] [lab] [keo] [mau] [giong] [--soi] [--anh]
Không ghi gì thì thử tất cả. Thêm --soi để tìm biển bị che, chữ nhỏ (ghi ở _anh/soi_*.txt). Thêm --anh để chụp mọi cảnh thành tờ ảnh _anh/tin_<lớp>_<phần>_<tờ>.jpg (chậm gấp đôi)."""
import json
import os
import sys
from io import BytesIO
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

here = Path(__file__).parent
shots = here / "_anh"
URL = os.environ.get("SGK_URL") or (here / "index.html").as_uri()
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]
W, H, COT = 400, 300, 6
ANH = "--anh" in sys.argv
XEM = "--soi" in sys.argv or ANH

DI = """async i=>{const cho=ms=>new Promise(r=>setTimeout(r,ms));gd.go(i);for(let k=0;k<400&&(gd.turning||gd.active!==i);k++)await cho(15);await cho(60);return gd.active===i}"""


# Soi mọi biển chữ đang hiện: bắn tia từ máy quay tới 21 điểm trên biển xem bị vật khác che bao nhiêu, chữ cao mấy điểm ảnh, có lọt khỏi vùng nhìn không.
SOI = """()=>{const{T,cam,scene}=gd,M=[],B=[];scene.updateMatrixWorld(true);cam.updateMatrixWorld();
scene.traverseVisible(o=>{if(o.isMesh&&!o.material.isShadowMaterial){M.push(o);if(o.parent?.chu&&o.material.map&&o.geometry.type==='PlaneGeometry')B.push(o)}});
const px=v=>{const q=v.clone().project(cam);return[(q.x+1)/2*innerWidth,(1-q.y)/2*innerHeight]},ra=[],R=new T.Raycaster(),goc=cam.getWorldPosition(new T.Vector3());
for(const b of B){if(!b.parent.chu.trim())continue;const{width:w,height:h}=b.geometry.parameters;let che=0,n=0,ai={};
 const dai=Math.min(.44,b.parent.chu.length*b.parent.co*.3/w+.06);
 for(const y of[-.22,0,.22])for(let i=-3;i<=3;i++){const P=b.localToWorld(new T.Vector3(i/3*dai*w,y*h,0)),d=P.distanceTo(goc);R.set(goc,P.clone().sub(goc).normalize());R.far=d-.03;n++;
  const k=R.intersectObjects(M,false).find(x=>x.object.parent!==b.parent);if(k){che++;let o=k.object;while(o&&!o.chu&&!o.ten&&o.parent)o=o.parent;const t=(o&&(o.chu||o.ten))||k.object.geometry.type;ai[t]=(ai[t]||0)+1}}
 const A=px(b.localToWorld(new T.Vector3(0,0,0))),C=px(b.localToWorld(new T.Vector3(0,b.parent.co,0))),L=px(b.localToWorld(new T.Vector3(-dai*w,0,0))),P=px(b.localToWorld(new T.Vector3(dai*w,0,0)));
 ra.push([b.parent.chu.replace(/\\s+/g,' ').slice(0,40),Math.round(che/n*100),+Math.hypot(C[0]-A[0],C[1]-A[1]).toFixed(1),Math.round(Math.min(L[0],P[0])),Math.round(Math.max(L[0],P[0])),Math.round(A[1]),Object.keys(ai).join('+').slice(0,30)])}
return ra}"""


# Hai nhân vật đứng gần hơn một thân người thì xuyên vào nhau.
GAN = """()=>{const N=[],r=[];gd.scene.traverseVisible(o=>{if(o.kd!==undefined)N.push(o.getWorldPosition(new gd.T.Vector3()))});
 N.forEach((a,i)=>N.slice(i+1).forEach(b=>{const d=Math.hypot(a.x-b.x,a.z-b.z);if(d<.75)r.push(+d.toFixed(2))}));return r}"""


# Bấm như người dùng nhưng gọn trong một lượt gọi: nút phải có thật, nằm trong khung nhìn và không bị thứ khác đè lên.
BAM = """([q,n])=>{const e=document.querySelectorAll(q)[n];if(!e)return'không có nút '+q;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
if(!r.width||e.disabled)return'nút '+q+' không bấm được';if(!e.contains(h))return'nút '+q+' bị đè bởi '+(h?.id||h?.className||h?.tagName);e.click();return''}"""


def lop(viec):
    g, phan, tong = viec
    errs, o, soi = [], [], []
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        pg = b.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg.set_default_timeout(6000)
        # tắt giọng đọc: giọng tự chạy các bước, sẽ tranh với thao tác bấm của phép thử (phần chạy theo giọng thử ở hàm theo_giong)
        pg.add_init_script("localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'")
        dang = {"ma": ""}
        pg.on("pageerror", lambda e: errs.append(f"{dang['ma']}: {str(e)[:220]}"))
        pg.on("console", lambda m: errs.append(f"{dang['ma']}: {m.text[:220]}") if m.type == "error" else None)
        pg.goto(f"{URL}#tin-hoc/{g}.01", timeout=60000)
        pg.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=40000)
        if not ANH:  # chỉ thử chức năng thì vẽ ảnh thô cho nhẹ máy
            pg.evaluate("()=>{gd.renderer.setPixelRatio(.35);gd.renderer.setPixelRatio=()=>{}}")
        ds = [x for x in pg.evaluate("gd.spreads.map((s,i)=>[i,s.ma,!!s.phu])") if x[1].startswith(f"{g}.") and not x[2]]
        ds = ds[len(ds) * phan // tong:len(ds) * (phan + 1) // tong]

        def bam(q, n=0):
            loi = pg.evaluate(BAM, [q, n])
            if loi:
                raise RuntimeError(loi)

        def chup(nhan):
            # bảng tính và bàn chạy mã xếp dòng sát nhau: dòng dưới luôn đè mép dòng trên, chưa chạm tới chữ
            for chu, che, co, x0, x1, y, ai in pg.evaluate(SOI) if XEM else []:
                vi = ([f"bị che {che}% bởi {ai}"] if che > (34 if nhan[-1] in "bm" else 9) else []) + ([f"chữ cao {co}px"] if co < 8 else []) + (["ra ngoài khung"] if x0 < 384 or x1 > 1372 or not 10 < y < 880 else [])
                if vi:
                    soi.append(f"{nhan} «{chu}» {', '.join(vi)}")
            soi.extend(f"{nhan}: hai nhân vật chồng nhau, cách {d}" for d in (pg.evaluate(GAN) if XEM else []))
            if not ANH:
                return
            pg.wait_for_timeout(45)
            f = BytesIO(pg.screenshot(type="jpeg", quality=88, clip={"x": 380, "y": 60, "width": 1060, "height": 795}))
            im = Image.open(f).convert("RGB").resize((W, H), Image.LANCZOS)
            ImageDraw.Draw(im).text((8, 6), nhan, fill="#c02010")
            o.append(im)

        for i, ma, _ in ds:
            dang["ma"] = ma
            try:
                if not pg.evaluate(DI, i):
                    errs.append(ma + ": không lật tới được")
                    continue
                chup(ma + " doan")
                bam(".chon button", 0)
                bam("#sang")
                n = pg.evaluate(f"gd.spreads[{i}].thu.b.b.length")
                for c in range(n):
                    buoc = pg.evaluate(f"(()=>{{const c=gd.spreads[{i}].thu.canh;return c.n??c.muc.length}})()")
                    for k in range(min(buoc, 4 if buoc > 8 else buoc)):
                        bam("#tiep")
                        if pg.evaluate(f"gd.spreads[{i}].thu.st.b") != k:
                            errs.append(f"{ma} cảnh {c + 1}: bước {k + 1} không chạy")
                    t = pg.inner_text("#bai")
                    if any(x in t for x in ("undefined", "NaN", "null", "[object")):
                        errs.append(f"{ma} cảnh {c + 1}: chữ hỏng")
                    if pg.locator("#chayct").count():
                        bam("#chayct")
                        pg.wait_for_timeout(120)
                    if buoc > 8:
                        try:
                            pg.wait_for_function(f"gd.spreads[{i}].thu.st.b==={buoc - 1}", timeout=9000)
                        except Exception:
                            errs.append(f"{ma} cảnh {c + 1}: chạy hết không tới bước cuối")
                    chup(f"{ma} canh {c + 1}{pg.evaluate(f'gd.spreads[{i}].thu.b.b[{c}].k')}")
                    bam("#tiep")
                if pg.evaluate(f"gd.spreads[{i}].thu.st.c") != 2:
                    errs.append(ma + ": không tới chặng Chốt")
                chup(ma + " chot")
                bam("#sang")
                for q in range(2):
                    d = pg.evaluate(f"gd.spreads[{i}].thu.b.q[{q}][2]")
                    sai = 0 if d else 1
                    bam(".chon button", sai)
                    if pg.locator(".chon .no").count() != 1:
                        errs.append(f"{ma}: câu {q + 1} không báo sai")
                    bam(".chon button", d)
                    if pg.locator(".chon .ok").count() != 1:
                        errs.append(f"{ma}: câu {q + 1} không báo đúng")
                    if q == 0:
                        bam("#cau")
                chup(ma + " kiem")
                if ma not in json.loads(pg.evaluate("localStorage.gd||'{}'")).get("tin-hoc", []):
                    errs.append(ma + ": không đánh dấu xong bài")
            except Exception as e:
                errs.append(f"{ma}: {str(e)[:260]}")
        b.close()
    MOI = COT * 14
    for t in range(0, len(o), MOI):
        P = o[t:t + MOI]
        s = Image.new("RGB", (W * COT, H * ((len(P) + COT - 1) // COT)), "white")
        for k, im in enumerate(P):
            s.paste(im, (k % COT * W, k // COT * H))
        s.save(shots / f"tin_{g}_{phan}_{t // MOI}.jpg", quality=84)
    (shots / f"soi_{g}_{phan}.txt").write_text("\n".join(soi), encoding="utf8")
    return f"lớp {g} phần {phan + 1}/{tong}: {len(ds)} bài, {len(soi)} biển cần xem lại", errs


def thi_nghiem(viec):
    """Mỗi thí nghiệm một lần: bấm mọi nút, kéo mọi thanh, đối chiếu đáp số, trả lời câu hỏi."""
    from kiem_tra import KET_QUA
    phan, tong = viec
    errs, o = [], []
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        pg = b.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg.set_default_timeout(8000)
        pg.add_init_script("localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'")
        dang = {"t": ""}
        pg.on("pageerror", lambda e: errs.append(f"{dang['t']}: {str(e)[:220]}"))
        pg.on("console", lambda m: errs.append(f"{dang['t']}: {m.text[:220]}") if m.type == "error" else None)
        pg.goto(f"{URL}#tin-hoc/3.01", timeout=60000)
        pg.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=40000)
        gap = {}
        for i, t, phu in pg.evaluate("gd.spreads.map((s,i)=>[i,s.tab,!!s.phu])"):
            if phu:
                gap.setdefault(t, i)
        ds = list(gap.items())
        ds = ds[len(ds) * phan // tong:len(ds) * (phan + 1) // tong]
        for t, i in ds:
            dang["t"] = t
            try:
                if not pg.evaluate(DI, i):
                    errs.append(t + ": không lật tới được")
                    continue
                pg.wait_for_timeout(500)
                mong = KET_QUA.get(t)
                if mong:
                    pg.locator("[data-a]", has_text="Chạy hết").or_(pg.locator("[data-a].main")).last.click()
                    try:
                        pg.wait_for_function("m=>document.querySelector('#out').innerHTML.includes(m)", arg=mong, timeout=15000)
                    except Exception:
                        errs.append(f"{t}: chờ '{mong}', nhận '{pg.inner_html('#out')}'")
                    pg.wait_for_timeout(250)
                f = shots / f"_l{phan}.png"
                pg.screenshot(path=f)
                o.append((t, Image.open(f).convert("RGB").resize((720, 450), Image.LANCZOS)))
                ra = {pg.inner_html("#out")}
                for sel in ("[data-a]", "[data-o] button"):
                    for j in range(pg.locator(sel).count()):
                        pg.locator(sel).nth(j).click()
                        pg.wait_for_timeout(60)
                        ra.add(pg.inner_html("#out"))
                for j in range(pg.locator("#bai input[type=range], #body input[type=range]").count()):
                    x = pg.locator("#body input[type=range]").nth(j)
                    for k in ("Home", "End"):
                        x.press(k)
                        ra.add(pg.inner_html("#out"))
                if any(w in x for x in ra for w in ("NaN", "undefined", "Infinity")):
                    errs.append(f"{t}: kết quả hỏng")
                pg.locator(".quiz button").nth(pg.evaluate("gd.spreads[gd.active].quiz.right")).click()
                if not pg.locator(".quiz .ok").count():
                    errs.append(t + ": câu hỏi không báo đúng")
            except Exception as e:
                errs.append(f"{t}: {str(e)[:260]}")
        b.close()
    s = Image.new("RGB", (1440, 450 * ((len(o) + 1) // 2)), "white")
    for k, (t, im) in enumerate(o):
        s.paste(im, (k % 2 * 720, k // 2 * 450))
    s.save(shots / f"lab_{phan}.jpg", quality=86)
    return f"thí nghiệm phần {phan + 1}/{tong}: {len(o)} trang", errs


def keo_tha(_):
    """Kéo thật bằng chuột trong 3D: thả sai khay phải bị trả về, thả đúng phải nhận. Gõ phím thật ở bài bàn phím."""
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        pg = b.new_page(viewport={"width": 1440, "height": 900})
        pg.add_init_script("localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'")
        pg.on("pageerror", lambda e: errs.append(str(e)[:220]))
        pg.goto(f"{URL}#tin-hoc/3.13-tn1")
        pg.wait_for_function("()=>window.gd?.active>=0&&!gd.turning&&gd.spreads[gd.active].tab==='Kéo thả'", timeout=40000)
        pg.wait_for_timeout(900)
        diem = "([x,z])=>gd.chieu(x,.45,z)"

        def keo(a, b_):
            x, y = pg.evaluate(diem, a)
            u, v = pg.evaluate(diem, b_)
            pg.mouse.move(x, y)
            pg.mouse.down()
            pg.mouse.move((x + u) / 2, (y + v) / 2, steps=6)
            pg.mouse.move(u, v, steps=6)
            pg.mouse.up()
            pg.wait_for_timeout(700)
            return pg.inner_text("#out")

        # món thứ hai trên hàng (x = -1,68) màu vàng: khay đỏ ở x = -2,4 phải từ chối, khay vàng ở giữa phải nhận
        t1 = keo([-1.68, 0.45], [-2.4, -1.6])
        if "khay" not in t1:
            errs.append(f"thả sai khay mà không nhắc: {t1}")
        t2 = keo([-1.68, 0.45], [0, -1.6])
        if "1 trên 6" not in t2:
            errs.append(f"thả đúng khay mà không nhận: {t2}")
        pg.evaluate("gd.go(gd.spreads.findIndex(s=>s.tab==='Gõ phím'))")
        pg.wait_for_function("()=>!gd.turning&&gd.spreads[gd.active].tab==='Gõ phím'", timeout=20000)
        pg.wait_for_timeout(500)
        for c in "asdx":
            pg.keyboard.press(c)
        t3 = pg.inner_text("#out")
        if "Đúng 3, nhầm 1" not in t3:
            errs.append(f"gõ phím thật không khớp: {t3}")
        b.close()
    return f"kéo thả bằng chuột và gõ phím thật ({t2} | {t3[:60]})".replace("\n", " "), errs


def ban_phim(_):
    """Học trọn một đoạn chỉ bằng bàn phím: Tab tới đáp án, Enter để chọn và đi tiếp, mũi tên lật trang, Esc về thư viện."""
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        pg = b.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg.add_init_script("localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'")
        pg.on("pageerror", lambda e: errs.append(str(e)[:220]))
        pg.goto(f"{URL}#tin-hoc/6.01", timeout=60000)
        pg.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=40000)
        st = lambda: pg.evaluate("(()=>{const t=gd.spreads[gd.active].thu.st;return [t.c,t.b,t.doan]})()")
        for _ in range(25):
            pg.keyboard.press("Tab")
            if pg.evaluate("document.activeElement.matches('.chon button')"):
                break
        else:
            errs.append("Tab không tới được đáp án")
        if pg.evaluate("getComputedStyle(document.activeElement).outlineStyle") == "none":
            errs.append("nút đang chọn bằng bàn phím không có viền báo")
        pg.keyboard.press("Enter")
        if st()[2] is None:
            errs.append("Enter không chọn được đáp án")
        for mong in ([1, -1], [1, 0], [1, 1]):
            pg.keyboard.press("Enter")
            pg.wait_for_timeout(120)
            if st()[:2] != mong:
                errs.append(f"Enter: chờ {mong}, nhận {st()[:2]}")
        pg.keyboard.press("ArrowRight")
        pg.wait_for_function("()=>!gd.turning&&gd.spreads[gd.active]?.ma==='6.02'", timeout=20000)
        pg.keyboard.press("Escape")
        pg.wait_for_function("()=>!gd.book&&!gd.turning", timeout=20000)
        ten = pg.evaluate("[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&!(e.innerText.trim()||e.getAttribute('aria-label')||e.title)).length")
        if ten:
            errs.append(f"{ten} nút không có tên cho trình đọc màn hình")
        b.close()
    return "học bằng bàn phím, viền báo, tên nút", errs


def doi_chieu(_):
    """Ba bài mẫu so với công cụ độc lập: câu SQL đang hiện trên trang chạy bằng SQLite, k-means viết lại bằng Python, mã Python chạy bằng Python."""
    import contextlib
    import io
    import re
    import sqlite3
    nguon = (here / "sach" / "tin-lab.js").read_text(encoding="utf8")
    doc = lambda ten: json.loads(re.search(rf"\b{ten}=(\[\[.*?\]\])", nguon, re.S)[1].replace("'", '"'))
    errs, dem = [], 0
    db = sqlite3.connect(":memory:")
    HS, LP, R = doc("HS"), doc("LP"), json.loads(re.search(r"const R=(\[\['An'.*?\]\])\.map", nguon)[1].replace("'", '"'))
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        pg = b.new_page(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg.add_init_script("localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'")
        pg.on("pageerror", lambda e: errs.append(str(e)[:220]))
        pg.goto(f"{URL}#tin-hoc/11.13-tn1", timeout=60000)
        toi = lambda t: (pg.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=40000), pg.evaluate("t=>gd.go(gd.spreads.findIndex(s=>s.tab===t))", t), pg.wait_for_function("t=>!gd.turning&&gd.spreads[gd.active].tab===t", arg=t, timeout=20000), pg.wait_for_timeout(300))
        # 1. JOIN: chạy đúng câu lệnh đang hiện
        toi("Khóa và liên kết")
        db.execute("CREATE TABLE LOP(MaLop TEXT PRIMARY KEY, TenLop TEXT)")
        db.execute("CREATE TABLE HOCSINH(MaHS TEXT PRIMARY KEY, HoTen TEXT, MaLop TEXT REFERENCES LOP(MaLop))")
        db.executemany("INSERT INTO LOP VALUES(?,?)", LP)
        db.executemany("INSERT INTO HOCSINH VALUES(?,?,?)", HS)
        for i in range(len(HS)):
            pg.locator('[data-o] button').nth(i).click()
            that = ", ".join(db.execute(pg.inner_text("#code")).fetchone())
            dem += 1
            if not pg.inner_text("#out").strip().endswith("Kết quả: " + that):
                errs.append(f"JOIN {HS[i][0]}: SQLite ra {that}, sách ghi {pg.inner_text('#out')}")
        # 2. WHERE và ORDER BY
        toi("Truy vấn SQL")
        db.execute("DROP TABLE HOCSINH")
        db.execute("CREATE TABLE HOCSINH(HoTen TEXT, Lop TEXT, Diem REAL)")
        db.executemany("INSERT INTO HOCSINH VALUES(?,?,?)", R)
        for k in range(5):
            for sx in (0, 1):
                pg.locator('[data-o="0"] button').nth(k).click()
                pg.locator('[data-o="1"] button').nth(sx).click()
                L = [x[0] for x in db.execute(pg.inner_text("#code"))]
                dem += 1
                if pg.inner_text("#out").strip() != f"Trả về {len(L)} bản ghi: {', '.join(L)}":
                    errs.append(f"SQL {pg.inner_text('#code')!r}: SQLite ra {L}, sách ghi {pg.inner_text('#out')}")
        # 3. k-means viết lại độc lập, cùng dữ liệu và cùng tâm ban đầu
        r_ = [7]

        def n():
            r_[0] = r_[0] * 16807 % 2147483647
            return r_[0] / 2147483647 - .5
        D = [(x + (n() + n()) * 1.35, z + (n() + n()) * .75) for x, z in ((-2, -.9), (1.9, -1), (.3, .7)) for _ in range(12)]
        toi("Học không giám sát")
        for k in (2, 3, 4):
            tam, nhom = [D[i] for i in (3, 14, 26, 8)[:k]], None
            while True:
                moi = [min(range(k), key=lambda j: (tam[j][0] - x) ** 2 + (tam[j][1] - z) ** 2) for x, z in D]
                if moi == nhom:
                    break
                nhom = moi
                tam = [tuple(sum(q[c] for q, m in zip(D, nhom) if m == j) / nhom.count(j) for c in (0, 1)) for j in range(k)]
            x = pg.locator("#body input[type=range]").first
            x.focus()
            pg.keyboard.press("Home")
            for _ in range(k - 2):
                pg.keyboard.press("ArrowRight")
            pg.locator("[data-a]", has_text="Chạy hết").click()
            mong = ", ".join(str(nhom.count(j)) for j in range(k)) + " điểm"
            dem += 1
            try:
                pg.wait_for_function("m=>document.querySelector('#out').innerText.includes('Đã ổn định')&&document.querySelector('#out').innerText.includes(m)", arg=mong, timeout=9000)
            except Exception:
                errs.append(f"k-means k={k}: Python ra {mong}, sách ghi {pg.inner_text('#out')}")
        # 4. mã Python hiện trên trang chạy bằng Python
        for t, truoc, mong in (("Vòng lặp while", "a, b = 18, 12", "6"), ("Vòng lặp for", "", "1\n3\n5\n7\n9")):
            toi(t)
            ra = io.StringIO()
            with contextlib.redirect_stdout(ra):
                exec(truoc + "\n" + pg.inner_text("#code"), {})
            dem += 1
            if ra.getvalue().strip() != mong:
                errs.append(f"{t}: Python ra {ra.getvalue()!r}")
        b.close()
    return f"ba bài mẫu so với SQLite, k-means viết lại và Python: {dem} phép đối chiếu", errs


def theo_giong(ma):
    """Bật giọng đọc, không bấm gì thêm: các bước phải tự sáng lên theo lời và dừng ở bước cuối."""
    with sync_playwright() as p:
        b = p.chromium.launch(args=[*ARGS, "--autoplay-policy=no-user-gesture-required"])
        pg = b.new_page(viewport={"width": 1440, "height": 900})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        pg.goto(f"{URL}#tin-hoc/{ma}", timeout=60000)
        pg.wait_for_function("()=>window.gd?.active>=0&&!gd.turning", timeout=40000)
        pg.locator(".chon button").nth(0).click()
        pg.click("#sang")
        lan, t = [], 0
        while t < 14000 and (not lan or lan[-1] < pg.evaluate("(()=>{const c=gd.spreads[gd.active].thu.canh;return (c.n??c.muc.length)-1})()")):
            pg.wait_for_timeout(100)
            t += 100
            x = pg.evaluate("gd.spreads[gd.active].thu.st.b")
            if x >= 0 and (not lan or x != lan[-1]):
                lan.append(x)
        b.close()
    if lan != sorted(lan) or not lan:
        errs.append(f"bước không chạy theo giọng: {lan}")
    return f"giọng đọc {ma}: các bước tự sáng {lan} sau {t / 1000:.1f} giây", errs


if __name__ == "__main__":
    A = sys.argv[1:]
    lops = [int(x) for x in A if x.isdigit()]
    muc = [x for x in A if x in ("lab", "giong", "keo", "mau")]
    tat = not lops and not muc
    viec = [(lop, (g, k, n)) for g in (lops or (range(12, 2, -1) if tat else [])) for n in [{10: 3, 11: 4, 12: 4, 9: 2}.get(g, 2)] for k in range(n)]
    if tat or "lab" in muc:
        viec += [(thi_nghiem, (k, 5)) for k in range(5)]
    if tat or "keo" in muc:
        viec += [(keo_tha, 0), (ban_phim, 0)]
    if tat or "mau" in muc:
        viec += [(doi_chieu, 0)]
    if tat or "giong" in muc:
        viec += [(theo_giong, m) for m in ("3.02", "6.01", "11.04")]
    bad = 0
    with ProcessPoolExecutor(min(8, len(viec))) as ex:
        cho = {ex.submit(f, x): f"{f.__name__} {x}" for f, x in viec}
        for w in as_completed(cho):
            try:
                ten, errs = w.result()
            except Exception as e:
                ten, errs = cho[w], [f"phép thử hỏng: {str(e)[:300]}"]
            bad += len(errs)
            print(ten, "đạt" if not errs else f"LỖI {len(errs)}", *errs[:8], sep="\n   " if errs else " ", flush=True)
    print("ĐẠT" if not bad else f"CÓ {bad} LỖI")
    sys.exit(bool(bad))
