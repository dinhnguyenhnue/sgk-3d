"""Bộ kiểm thử của Giấy Dựng: mở sách bằng trình duyệt thật rồi làm như người học.
Dùng: python -X utf8 kiem_tra.py [phần…]        không ghi gì thì chạy tất cả
  bai        mọi phần, mọi bước của 243 bài (bai:10,11 để chọn lớp)
  tong       mọi nút, mọi bước của quyển Tin học tổng hợp (tong:3 để chọn chương)
  lab        trang thí nghiệm: đối chiếu đáp số tính tay, bấm mọi nút, kéo mọi thanh (lab:vat-li để chọn sách)
  cau        câu hỏi: chỉ lần chọn đầu được tính, tải lại vẫn nhớ, mục lục ghi điểm
  keo        kéo thả, lật thẻ, gõ phím ngay trên mô hình
  phim       học chỉ bằng bàn phím hoặc bút trình chiếu
  ma         sửa mã rồi chạy: Python, SQL, trang web
  lienket    đường nối giữa hai quyển, tải lại giữa chừng, địa chỉ có dấu
  dt         điện thoại
  giong      mô hình đi theo giọng đọc
  doichieu   so với SQLite, k-means viết lại, Python thật
  chu        soát chữ trong dữ liệu, không cần trình duyệt
  thuvien    mở sách từ thư viện với hiệu ứng thật
Thêm --anh để lưu ảnh từng trang thí nghiệm vào _anh/."""
import contextlib
import io
import json
import os
import re
import sqlite3
import subprocess
import sys
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

from playwright.sync_api import sync_playwright

here = Path(__file__).parent
ANH = here / "_anh"
URL = os.environ.get("SGK_URL") or (here / "index.html").as_uri()
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]
MAY = "gd.spreads[gd.active].may"
CAU = "(gd.spreads[gd.active].thu?.st||gd.spreads[gd.active].st).Q"  # các câu hỏi đang hiện, đã xáo phương án
SACH = "toan vat-li hoa-hoc sinh-hoc ngu-van lich-su dia-li kinh-te-phap-luat tieng-anh cong-nghe tong-hop".split()
KET_QUA = {  # chạy hết với giá trị mặc định phải ra đúng các chữ này
    "Cộng nhị phân": "<b>10001</b> đổi ra thập phân là <b>17</b>", "Biến và phép gán": "Hoán đổi thành công",
    "Vòng lặp for": "1, 3, 5, 7, 9", "Vòng lặp while": "ƯCLN(18, 12) = <b>6</b>", "Hàm": "binh_phuong(7) trả về <b>49</b>",
    "Tìm kiếm": "Thấy 49 ở vị trí 11", "Sắp xếp nổi bọt": "So sánh 28 lần, đổi chỗ 13 lần", "Hệ điều hành": "đã lưu",
    "Giao thức TCP/IP": "CHÀO BẠN MÌNH LÀ AN", "Tên miền và DNS": "vẽ trang web",
    "Học không giám sát": "Đã ổn định", "Mô phỏng lan truyền": "Dịch dừng sau", "Phản ứng dây chuyền": "Hết nhiên liệu",
}
BAN_DAU = {  # lời kết quả với giá trị mặc định, tính tay để đối chiếu công thức
    "Đồ thị chuyển động": "x = <b>54 m</b>, v = 12 m/s", "Ném xiên": "<b>28,6 m</b>", "Rơi tự do": "Bi chạm đáy sau 0,91 s",
    "Định luật II Newton": "<b>4,04 m/s²</b>", "Mặt phẳng nghiêng": "<b>1,87 m/s²</b>", "Vật nổi, vật chìm": "phần chìm 60%",
    "Lò xo": "<b>16,3 cm</b>", "Bảo toàn cơ năng": "<b>23,5 J</b>", "Va chạm": "v₁ = <b>-2,67</b>, v₂ = <b>2,33</b>",
    "Chuyển động tròn": "<b>7,5 N</b>", "Con lắc": "<b>T = 2,01 s</b>", "Dao động điều hòa": "<b>31,4 cm/s</b>", "Cộng hưởng": "gấp 10 lần",
    "Sóng truyền đi": "<b>2 m</b>", "Giao thoa sóng nước": "<b>7 điểm cực đại</b>", "Sóng dừng": "<b>30 Hz</b>", "Giao thoa ánh sáng": "<b>2,4 mm</b><br>Trên màn đếm được 11",
    "Điện trường": "<b>14.400 V/m</b>", "Mạch điện kín": "<b>1,2 A</b>, U = 7,2 V", "Nóng chảy và sôi": "<b>0 °C</b>, nước đá đang tan", "Khí lí tưởng": "<b>p = 83 kPa</b>",
    "Lực từ": "<b>90 mN</b>, đẩy sang trái", "Máy phát xoay chiều": "<b>302 V</b>", "Phóng xạ": "<b>64</b>/64", "Năng lượng liên kết": "<b>8,79 MeV</b>",
}
HONG = re.compile(r"NaN|undefined|Infinity|\[object")


class Trang:
    """Một trình duyệt; mọi lỗi trong trang và mọi lần gọi ra ngoài đều được gom vào errs."""

    def __init__(self, p, hash_="", w=1440, h=900, nhanh=True, tieng=False, them=()):
        self.errs = []
        self.b = p.chromium.launch(args=[*ARGS, *them])
        self.c = self.b.new_context(viewport={"width": w, "height": h}, has_touch=w < 600, **({"reduced_motion": "reduce"} if nhanh else {}))
        self.pg = g = self.c.new_page()
        g.set_default_timeout(9000)
        g.on("pageerror", lambda e: self.errs.append((e.stack or str(e))[:300]))
        g.on("console", lambda m: self.errs.append(m.text[:220]) if m.type == "error" and "sandbox" not in m.text else None)
        g.on("request", lambda r: self.errs.append("gọi ra ngoài: " + r.url[:120]) if r.url.startswith("http") and not r.url.startswith(URL.rsplit("/", 1)[0]) else None)
        if not tieng:
            g.add_init_script("try{localStorage.gdAm='{\"giong\":0,\"hieu\":0,\"nhac\":0}'}catch{}")
        g.goto(URL + ("#" + hash_ if hash_ else ""), timeout=30000)
        if hash_:
            self.cho()

    def cho(self, them="true"):
        self.pg.wait_for_function(f"()=>window.gd?.active>=0&&!gd.turning&&({them})", timeout=25000)

    def toi(self, ma):
        """tới trang có mã hoặc tên thẻ ma trong quyển đang mở"""
        i = self.pg.evaluate("m=>gd.spreads.findIndex(s=>s.ma===m||s.tab===m)", ma)
        assert i >= 0, "không có trang " + ma
        self.pg.evaluate("async i=>{if(gd.active!==i)await gd.go(i)}", i)
        self.cho(f"gd.active==={i}")

    def js(self, s, a=None):
        return self.pg.evaluate(s, a)

    def the(self):
        return self.pg.inner_text("#the").replace("\n", " ")

    def het(self, ms=20000):
        """đi hết các bước của nút đang chạy"""
        self.js("async ms=>{const t=performance.now(),m=gd.spreads[gd.active].may;while(!m.het&&performance.now()-t<ms){m.toi();await new Promise(r=>setTimeout(r,15))}}", ms)

    def diem(self, x, y, z):
        """chỗ trên màn hình của điểm (x, y, z) trong cảnh"""
        return self.js("p=>{const s=gd.spreads[gd.active],v=new gd.T.Vector3(...p);const g=s.items[0].h.parent;g.localToWorld(v);v.project(gd.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]}", [x, y, z])


def quet(hash_, js, doi):
    with sync_playwright() as p:
        t = Trang(p, hash_, 900, 640)
        t.pg.set_default_timeout(55000)
        r = t.js(js, doi)
        t.b.close()
    return r, sorted(set(t.errs))


JS_BAI = """async lop=>{const ra=[],R=gd.renderer,ngu=ms=>new Promise(r=>setTimeout(r,ms)),I=gd.spreads.map((s,i)=>[s,i]).filter(([s])=>s.thu&&!s.phu&&s.ma.startsWith(lop+'.'));let dem=0,veN=0;
 for(const [s,i] of I){await gd.go(i);await ngu(20);const m=s.may,chu=document.querySelector('#chu').innerText;if(/undefined|NaN|\\[object/.test(chu))ra.push(s.ma+': chữ hỏng');
  for(let p=0;p<m.nut().length;p++)try{await Promise.race([m.chay(p),ngu(40)]);const X=s.thu.canh;if(!X){ra.push(s.ma+'/'+p+': không có cảnh');continue}for(let j=1;j<m.n;j++){m.nhay(j);await ngu(X.nhip?1:6)}
   const the=document.querySelector('#the').innerText;if(the.trim().length<2||/undefined|NaN|\\[object/.test(the))ra.push(s.ma+'/'+p+': thẻ hỏng «'+the.slice(0,80)+'»');s.items.forEach(it=>{it.t=1;it.apply()});R.info.reset();R.render(gd.scene,gd.cam);veN=Math.max(veN,R.info.render.calls);dem++}catch(e){ra.push(s.ma+'/'+p+': '+String(e).slice(0,160))}}
 return[I.length,dem,veN,ra]}"""
JS_TONG = """async ch=>{const ra=[],ngu=ms=>new Promise(r=>setTimeout(r,ms));let nut=0;const I=gd.spreads.map((s,i)=>[s,i]).filter(([s])=>String(s.o?.so||'').split('.')[0]===ch);
 for(const [s,i] of I){const ten=s.o.so+' '+s.ten;try{await gd.go(i);await ngu(30);const chu=document.querySelector('#chu').innerText;if(chu.length<120)ra.push(ten+': chữ quá ngắn');const x=chu.match(/.{0,20}(undefined|NaN|\\[object|\\{ma\\}|\\{doan\\}|\\{soan\\}|\\[\\[[^\\]]*\\|).{0,20}/);if(x)ra.push(ten+': chữ hỏng «'+x[0]+'»');
  const m=s.may,N=m.nut();if(!N.length&&!s.lab)ra.push(ten+': không có nút');for(let p=0;p<N.length;p++){nut++;await Promise.race([m.chay(p),ngu(s.lab?200:40)]);if(s.lab)continue;const n=m.n;for(let k=0;k<400&&!m.het&&m.buoc<n-1;k++){m.toi();await ngu(8)}
   const the=document.querySelector('#the').innerText.trim();if(the.length<2||/undefined|NaN|\\[object/.test(the))ra.push(ten+' «'+N[p].ten+'»: thẻ hỏng '+the.slice(0,80))}}catch(e){ra.push(ten+': '+String(e.stack||e).slice(0,240))}}
 return[I.length,nut,ra]}"""


def bai(lop):
    (n, dem, ve, ra), e = quet("tin-hoc/" + {"3": "3.01", "4": "4.01", "5": "5.01", "6": "6.01", "7": "7.01", "8": "8.01", "9": "9.01"}.get(lop, lop + ".01"), JS_BAI, lop)
    return f"lớp {lop}: {n} bài, {dem} cảnh, nhiều nhất {ve} lệnh vẽ", ra + e + ([] if n else ["không thấy bài nào"])


def tong(ch):
    (n, nut, ra), e = quet("tong-hop", JS_TONG, ch)
    return f"tổng hợp chương {ch}: {n} trang, {nut} nút", ra + e + ([] if n else ["không thấy trang nào"])


def lab(viec):
    sach, k, n = viec
    with sync_playwright() as p:
        t = Trang(p, sach)
        g, errs, dem = t.pg, t.errs, 0
        ds = t.js("()=>{const T={};return gd.spreads.map((s,i)=>s.lab&&!T[s.tab]?(T[s.tab]=1,[i,s.tab]):0).filter(Boolean)}")
        for i, tab in ds[k::n]:
            try:
                t.js("async i=>{if(gd.active!==i)await gd.go(i)}", i)
                t.cho(f"gd.active==={i}")
                g.wait_for_timeout(120)
                ra = {g.inner_html("#the")}
                if sach == "vat-li" and BAN_DAU.get(tab, "") not in "".join(ra):
                    errs.append(f"{tab}: chờ «{BAN_DAU[tab]}», nhận «{t.the()}»")
                mong = KET_QUA.get(tab)
                if mong:
                    nut = g.locator("#nut button", has_text="Chạy hết")
                    (nut if nut.count() else g.locator("#nut button").first).last.click()
                    try:
                        g.wait_for_function("m=>document.querySelector('#the').innerHTML.includes(m)", arg=mong, timeout=9000)
                    except Exception:
                        errs.append(f"{tab}: chờ «{mong}», nhận «{t.the()}»")
                if "--anh" in sys.argv:
                    g.screenshot(path=ANH / f"{sach}_{i + 1}.png")
                for sel in ("#nut button", "#chu [data-o] button[aria-pressed]"):
                    for j in range(g.locator(sel).count()):
                        g.locator(sel).nth(j).click()
                        g.wait_for_timeout(60)
                        ra.add(g.inner_html("#the"))
                for j in range(g.locator("#chu input[type=range]").count()):
                    for phim in ("Home", "End"):
                        g.locator("#chu input[type=range]").nth(j).press(phim)
                        ra.add(g.inner_html("#the"))
                if len(ra) < 2 and tab not in ("Kéo thả", "Gõ phím", "Đường cong Bézier", "Cây thư mục"):
                    errs.append(f"{tab}: bấm gì cũng không đổi kết quả")
                if any(HONG.search(x) for x in ra) or HONG.search(g.inner_text("#chu")):
                    errs.append(f"{tab}: kết quả hỏng")
                dem += 1
            except Exception as e:
                errs.append(f"{tab}: {str(e)[:260]}")
        t.b.close()
    return f"thí nghiệm {sach} phần {k + 1}/{n}: {dem} trang", errs


def tra_loi(t, dung):
    """trả lời hết phần Tự kiểm tra: dung=True chọn đúng ngay, False chọn sai một lần rồi mới đúng"""
    n = t.js(f"{CAU}.length")
    for q in range(n):
        d, m = t.js(f"q=>[{CAU}[q][2],{CAU}[q][1].length]", q)
        for a in ([d] if dung else [(d + 1) % m, d]):
            t.pg.locator(f'#chu [data-q="{q}"] [data-p="{a}"]').click()


def cau(ma):
    sach, trang = ma.split("/")
    with sync_playwright() as p:
        t = Trang(p, ma)
        xong = lambda: t.js("([b,m])=>!!JSON.parse(localStorage.gd||'{}')[b]?.includes(m)", [sach, trang])
        tra_loi(t, False)
        if xong():
            t.errs.append("chọn sai trước mà vẫn được tính là xong")
        t.pg.reload()
        t.cho()
        if t.js("gd.spreads[gd.active].ma") != trang:
            t.errs.append("tải lại thì lạc sang trang khác")
        tra_loi(t, True)
        if not xong():
            t.errs.append("đúng cả ngay lần đầu mà không được tính")
        t.pg.click("#moMl")
        if "Xong" not in t.pg.inner_text(".panel.mo") and "Đã đúng" not in t.pg.inner_text(".panel.mo"):
            t.errs.append("mục lục không ghi là đã xong")
        t.b.close()
    return f"câu hỏi ở {ma}", t.errs


def keo(_):
    kq = []
    with sync_playwright() as p:
        t = Trang(p, "tong-hop/keo-tha", nhanh=False)
        g, errs = t.pg, t.errs
        g.wait_for_timeout(900)
        y = t.js("(()=>{let r;gd.spreads[gd.active].g.traverse(o=>{if(o.userData.keo&&!r)r=o});const v=new gd.T.Vector3();r.getWorldPosition(v);gd.spreads[gd.active].g.worldToLocal(v);return v.y})()")

        def di(a, b):
            x, y0 = t.diem(a[0], y + .3, a[1])
            u, v = t.diem(b[0], y + .4, b[1])
            g.mouse.move(x, y0)
            g.mouse.down()
            g.mouse.move((x + u) / 2, (y0 + v) / 2, steps=6)
            g.mouse.move(u, v, steps=6)
            g.mouse.up()
            g.wait_for_timeout(700)
            return t.the()

        a, b = di((-1.68, .45), (-2.4, -1.6)), di((-1.68, .45), (0, -1.6))
        if "khay" not in a:
            errs.append(f"thả sai khay mà không nhắc: {a}")
        if "1 trên 6" not in b:
            errs.append(f"thả đúng khay mà không nhận: {b}")
        kq.append(b)
        t.toi("go-phim")
        g.wait_for_timeout(500)
        for c in "asdx":
            g.keyboard.press(c)
        if "Đúng 3, nhầm 1" not in t.the():
            errs.append(f"gõ phím thật không khớp: {t.the()}")
        t.toi("doi-so-sang-nhi-phan")
        g.wait_for_timeout(900)
        g.mouse.click(*t.diem(-3.5 * .93, .35, -1.85))
        g.wait_for_timeout(600)
        if t.js("gd.spreads[gd.active].may.canh.st.b[0]") != 1 or "Thừa 51" not in t.the():
            errs.append(f"chạm thẻ 128 không lật: {t.the()}")
        t.toi("tin-gia-lan-trong-lop")
        g.wait_for_timeout(900)
        x, z = t.js("(()=>{const o=gd.spreads[gd.active].k.theo.lop,v=new gd.T.Vector3();o.getWorldPosition(v);v.x+=.6;v.y+=.2;v.project(gd.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})()")
        g.mouse.click(x, z)
        g.wait_for_timeout(300)
        if "sẽ kiểm tra" not in t.the():
            errs.append(f"chạm một bạn trong lớp không chọn được: {t.the()}")
        t.toi("anh-nam-trong-chu")
        g.click("#nut button >> nth=1")
        t.het()
        g.wait_for_timeout(300)
        x0 = t.js(f"{MAY}.canh.st.x")
        a = t.js("(()=>{let r;gd.spreads[gd.active].g.traverse(o=>{if(o.userData.keo)r=o});const v=new gd.T.Vector3();r.getWorldPosition(v);v.project(gd.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})()")
        g.mouse.move(*a)
        g.mouse.down()
        g.mouse.move(a[0] + 150, a[1] + 60, steps=8)
        g.mouse.up()
        if t.js(f"{MAY}.canh.st.x") < x0 + .8:
            errs.append("kéo ảnh mà ảnh không đi theo")
        t.b.close()
    return f"kéo thả, lật thẻ, gõ phím ({kq[0]})", errs


def phim(ma):
    """chỉ dùng phím mũi tên: phải đi qua đủ các nút theo thứ tự, hết mới lật trang"""
    with sync_playwright() as p:
        t = Trang(p, ma)
        g, errs = t.pg, t.errs
        n, i0, qua = len(t.js(f"{MAY}.nut()")), t.js("gd.active"), []
        for _ in range(140):
            if t.js("gd.active") != i0:
                break
            g.keyboard.press("PageDown" if len(qua) % 2 else "ArrowRight")
            g.wait_for_timeout(25)
            d = t.js(f"gd.active==={i0}?{MAY}.dang:-1")
            if d >= 0 and (not qua or qua[-1] != d):
                qua.append(d)
        t.cho()
        if [x for x in qua if x] != list(range(1, n)) or t.js("gd.active") != i0 + 1:
            errs.append(f"mũi tên phải đi qua các nút {qua}, chờ đủ {n} nút rồi mới lật trang")
        t.js("i=>gd.go(i)", i0)
        t.cho(f"gd.active==={i0}")
        g.keyboard.press("2")
        g.wait_for_timeout(80)
        lon = t.js(f"{MAY}.nut().some(x=>x.so)")
        if t.js(f"{MAY}.dang") != (2 if lon and ma.startswith("tin-hoc") else 1):
            errs.append(f"phím 2 chạy nhầm nút {t.js(MAY + '.dang')}")
        b0 = t.js(f"{MAY}.buoc")
        g.keyboard.press("ArrowRight")
        g.wait_for_timeout(60)
        b1 = t.js(f"{MAY}.buoc")
        g.keyboard.press("ArrowLeft")
        g.wait_for_timeout(80)
        if t.js(f"{MAY}.n") > 1 and not (b1 == b0 + 1 and t.js(f"{MAY}.buoc") == b0):
            errs.append(f"mũi tên trái không lùi đúng một bước: {b0}, {b1}, {t.js(MAY + '.buoc')}")
        g.keyboard.press("Escape")
        if not g.is_visible(".panel.mo"):
            errs.append("Esc không mở mục lục")
        g.keyboard.press("Escape")
        if g.is_visible(".panel.mo"):
            errs.append("Esc lần hai không đóng mục lục")
        if ma.startswith("tin-hoc"):
            t.js("i=>{gd.spreads[gd.active].may.chay(i)}", n - 1)
            g.wait_for_timeout(80)
            d = t.js(f"{CAU}[0][2]")
            g.keyboard.press("abcd"[d])
            if "Đúng rồi" not in t.the():
                errs.append(f"trả lời bằng phím chữ không được: {t.the()}")
        t.b.close()
    return f"bàn phím ở {ma}: qua {n} nút", errs


def ma(_):
    with sync_playwright() as p:
        t = Trang(p, "tin-hoc/10.20")
        g, errs = t.pg, t.errs
        o = g.locator("#bc2")

        def sua(chu):
            (o.locator("[data-n=sua]") if o.locator("[data-n=sua]").count() else o.locator("[data-n=goc]")).first.click()
            o.locator("textarea").fill(chu)
            o.locator("[data-n=chay]").click()

        sua('n = int(input("n = "))\nprint(n * n)')
        o.locator("form input").fill("12")
        o.locator("form button").click()
        if "144" not in o.inner_text():
            errs.append("nhập 12 mà không ra 144: " + o.inner_text()[-120:])
        t.het()
        if t.js("gd.spreads[gd.active].thu.canh.n") != 2:
            errs.append("mô hình không chiếu đoạn mã vừa sửa")
        sua("for i in range(3)\n    print(i)")
        if "thiếu dấu hai chấm" not in o.inner_text() or o.locator(".sai").count() != 1:
            errs.append("không chỉ ra dòng thiếu dấu hai chấm: " + o.inner_text()[-160:])
        sua("print(1 / 0)")
        if "Dòng 1, ZeroDivisionError" not in o.inner_text():
            errs.append("không giải thích lỗi chia cho 0")
        sua("while True:\n    x = 1")
        if "không dừng" not in o.inner_text():
            errs.append("vòng lặp vô hạn không bị ngắt")
        t.toi("10.21")
        t.toi("10.20")
        if "while True" not in (o.locator("textarea").input_value() if o.locator("textarea").count() else ""):
            errs.append("rời trang rồi quay lại thì mất mã đã sửa")
        o.locator("[data-n=goc]").click()
        if "while True" in o.inner_text():
            errs.append("bấm Về mã gốc mà mã cũ còn đó")
        t.toi("11.14")
        o = g.locator("#bc3")
        sua("SELECT COUNT(*) AS so FROM docgia WHERE lop <> '10A3';")
        if "Tìm được 1 dòng" not in o.inner_text():
            errs.append("SQL không chạy: " + o.inner_text())
        sua("SELEC * FROM docgia;")
        if "phải bắt đầu bằng SELECT" not in o.inner_text():
            errs.append("SQL sai mà không giải thích: " + o.inner_text())
        t.toi("12.08")
        o = g.locator("#bc1")
        sua('<h1 id="x">Chào lớp</h1><script>parent.hong=1</script>')
        g.wait_for_timeout(400)
        if g.frame_locator("#xem").locator("#x").inner_text() != "Chào lớp" or t.js("window.hong") is not None:
            errs.append("khung xem trang web không hiện đúng hoặc chạy được mã lệnh")
        t.b.close()
        errs[:] = [e for e in errs if "Blocked script" not in e]
    return "sửa mã rồi chạy: Python, SQL, HTML", errs


def lienket(_):
    with sync_playwright() as p:
        t = Trang(p, "tong-hop/dia-chi-trong-mang")
        g, errs = t.pg, t.errs
        noi = lambda x: g.wait_for_function("x=>window.gd?.active>=0&&!gd.turning&&decodeURIComponent(location.hash).includes(x)", arg=x, timeout=20000)
        g.locator("[data-bai]").first.click()
        noi("tin-hoc/12.04")
        g.locator("[data-th]").first.click()
        noi("tong-hop/")
        t.toi("mat-khau-manh-mat-khau-yeu")
        g.click("#moMl")
        o = g.locator(".ml[aria-current=true]").bounding_box()
        if not o or not 0 < o["y"] < 860:
            errs.append(f"mục lục không mở đúng chỗ đang đọc: {o}")
        g.fill("#tim", "sap xep")
        if g.locator(".panel.mo .ml").count() not in range(4, 12) or "Sắp xếp và lọc" not in g.inner_text("#ds"):
            errs.append("tìm không dấu trong mục lục không ra: " + g.inner_text("#ds")[:200])
        g.locator(".ml", has_text="Sắp xếp và lọc").click()
        t.cho("gd.spreads[gd.active].ma==='sap-xep-va-loc'")
        if g.is_visible(".panel.mo"):
            errs.append("chọn trang xong mục lục không đóng")
        t.toi("on-tap-3")
        if g.locator("#chu [data-q]").count() != 6:
            errs.append("trang ôn tập không đủ sáu câu")
        cu = g.inner_text("#chu [data-q='0']")
        for _ in range(3):
            g.click("#doiCau")
        if g.inner_text("#chu [data-q='0']") == cu:
            errs.append("đổi câu mà câu không đổi")
        g.goto(URL + "#vat-li/9")
        g.reload()
        t.cho("gd.book==='vat-li'")
        tab = t.js("gd.spreads[gd.active].tab")
        g.reload()
        t.cho()
        if t.js("gd.spreads[gd.active].tab") != tab:
            errs.append(f"địa chỉ có dấu: tải lại từ {tab} sang {t.js('gd.spreads[gd.active].tab')}")
        g.reload()
        g.wait_for_timeout(350)
        g.reload()
        t.cho()
        if t.js("gd.spreads[gd.active].tab") != tab:
            errs.append("tải lại lúc bìa đang mở thì lạc trang")
        t.b.close()
    return f"liên kết và địa chỉ trang ({tab})", errs


def dt(ma_):
    with sync_playwright() as p:
        t = Trang(p, ma_, 390, 844)
        g, errs = t.pg, t.errs
        g.wait_for_timeout(500)
        d = t.js("""()=>{const r=q=>document.querySelector(q)?.getBoundingClientRect(),c=r('#chu'),L=[...document.querySelectorAll('#lat button')].map(b=>b.getBoundingClientRect());
          return{ngang:document.scrollingElement.scrollWidth,chu:c.height,co:parseFloat(getComputedStyle(document.querySelector('#chu p')).fontSize),lat:L.map(x=>[x.height,x.right]),nut:[...document.querySelectorAll('#nut button')].slice(0,3).map(b=>b.getBoundingClientRect().height)}}""")
        if d["ngang"] > 391 or any(x[1] > 392 for x in d["lat"]):
            errs.append(f"tràn ngang: {d}")
        if d["chu"] < 150 or d["co"] < 15 or min(x[0] for x in d["lat"]) > 60 or min(d["nut"] or [44]) < 40:
            errs.append(f"chữ hoặc nút không vừa điện thoại: {d}")
        g.click("#rong")
        g.wait_for_timeout(450)
        if t.js("document.querySelector('#chu').getBoundingClientRect().height") < d["chu"] + 150:
            errs.append("bấm mở rộng mà phần chữ không lớn lên")
        g.click("#rong")
        from PIL import Image
        g.wait_for_timeout(450)
        im = Image.open(io.BytesIO(g.screenshot())).convert("RGB").crop((10, 70, 380, 410))
        if len(im.quantize(64).convert("RGB").getcolors()) < 20:
            errs.append("không thấy mô hình")
        i = t.js("gd.active")
        if not g.locator("#sau2").is_disabled():
            g.click("#sau2")
            t.cho(f"gd.active==={i + 1}")
        t.b.close()
    return f"điện thoại {ma_}", errs


def giong(ma_):
    """Bật giọng đọc, bấm số 1 rồi để yên: các bước phải tự sáng lên theo lời và dừng ở bước cuối."""
    with sync_playwright() as p:
        t = Trang(p, ma_, nhanh=False, tieng=True, them=("--autoplay-policy=no-user-gesture-required",))
        t.pg.mouse.click(700, 60)
        t.pg.locator("#nut button", has_text="1").first.click()
        n, lan, t0 = t.js(f"{MAY}.n"), [], time.time()
        while time.time() - t0 < 22 and not t.js(f"{MAY}.het"):
            x = t.js(f"{MAY}.buoc")
            if not lan or lan[-1] != x:
                lan.append(x)
            t.pg.wait_for_timeout(90)
        if lan and lan[-1] != t.js(f"{MAY}.buoc"):
            lan.append(t.js(f"{MAY}.buoc"))
        if lan != list(range(n)) or not t.js(f"{MAY}.het"):
            t.errs.append(f"bước không chạy theo giọng: {lan} trên {n}")
        t.b.close()
    return f"giọng đọc {ma_}: {n} bước tự sáng trong {time.time() - t0:.1f} giây", t.errs


def doichieu(_):
    """Ba trang thí nghiệm so với công cụ độc lập: SQLite, k-means viết lại bằng Python, Python thật."""
    nguon = (here / "sach" / "tin-lab.js").read_text(encoding="utf8")
    doc = lambda ten: json.loads(re.search(rf"\b{ten}=(\[\[.*?\]\])", nguon, re.S)[1].replace("'", '"'))
    HS, LP, R = doc("HS"), doc("LP"), json.loads(re.search(r"const R=(\[\['An'.*?\]\])\.map", nguon)[1].replace("'", '"'))
    db, dem = sqlite3.connect(":memory:"), 0
    db.executescript("CREATE TABLE LOP(MaLop TEXT PRIMARY KEY, TenLop TEXT);CREATE TABLE HOCSINH(MaHS TEXT PRIMARY KEY, HoTen TEXT, MaLop TEXT REFERENCES LOP(MaLop))")
    db.executemany("INSERT INTO LOP VALUES(?,?)", LP)
    db.executemany("INSERT INTO HOCSINH VALUES(?,?,?)", HS)
    with sync_playwright() as p:
        t = Trang(p, "tong-hop/khoa-va-lien-ket")
        g, errs = t.pg, t.errs
        for i in range(len(HS)):
            g.locator("#chu [data-o] button").nth(i).click()
            that = ", ".join(db.execute(g.inner_text("#code")).fetchone())
            dem += 1
            if not t.the().strip().endswith("Kết quả: " + that):
                errs.append(f"JOIN {HS[i][0]}: SQLite ra {that}, sách ghi {t.the()}")
        t.toi("truy-van-sql")
        db.executescript("DROP TABLE HOCSINH;CREATE TABLE HOCSINH(HoTen TEXT, Lop TEXT, Diem REAL)")
        db.executemany("INSERT INTO HOCSINH VALUES(?,?,?)", R)
        for k in range(5):
            for sx in (0, 1):
                g.locator('#chu [data-o="0"] button').nth(k).click()
                g.locator('#chu [data-o="1"] button').nth(sx).click()
                L = [x[0] for x in db.execute(g.inner_text("#code"))]
                dem += 1
                if t.the().strip() != f"Trả về {len(L)} bản ghi: {', '.join(L)}":
                    errs.append(f"SQL {g.inner_text('#code')!r}: SQLite ra {L}, sách ghi {t.the()}")
        r_ = [7]

        def n():
            r_[0] = r_[0] * 16807 % 2147483647
            return r_[0] / 2147483647 - .5

        D = [(x + (n() + n()) * 1.35, z + (n() + n()) * .75) for x, z in ((-2, -.9), (1.9, -1), (.3, .7)) for _ in range(12)]
        t.toi("hoc-khong-giam-sat")
        for k in (2, 3, 4):
            tam, nhom = [D[i] for i in (3, 14, 26, 8)[:k]], None
            while True:
                moi = [min(range(k), key=lambda j: (tam[j][0] - x) ** 2 + (tam[j][1] - z) ** 2) for x, z in D]
                if moi == nhom:
                    break
                nhom = moi
                tam = [tuple(sum(q[c] for q, m in zip(D, nhom) if m == j) / nhom.count(j) for c in (0, 1)) for j in range(k)]
            x = g.locator("#chu input[type=range]").first
            x.press("Home")
            for _ in range(k - 2):
                x.press("ArrowRight")
            g.locator("#nut button", has_text="Chạy hết").click()
            mong = ", ".join(str(nhom.count(j)) for j in range(k)) + " điểm"
            dem += 1
            try:
                g.wait_for_function("m=>{const x=document.querySelector('#the').innerText;return x.includes('Đã ổn định')&&x.includes(m)}", arg=mong, timeout=9000)
            except Exception:
                errs.append(f"k-means k={k}: Python ra {mong}, sách ghi {t.the()}")
        for ten, truoc, mong in (("vong-lap-while", "a, b = 18, 12", "6"), ("vong-lap-for", "", "1\n3\n5\n7\n9")):
            t.toi(ten)
            ra = io.StringIO()
            with contextlib.redirect_stdout(ra):
                exec(truoc + "\n" + g.inner_text("#code"), {})
            dem += 1
            if ra.getvalue().strip() != mong:
                errs.append(f"{ten}: Python ra {ra.getvalue()!r}")
        t.b.close()
    return f"đối chiếu với SQLite, k-means viết lại và Python: {dem} phép", errs


def lenh(tep):
    """các phép đối chiếu chạy ngoài trình duyệt"""
    r = subprocess.run([sys.executable, "-X", "utf8", str(here / "cong_cu" / tep)], capture_output=True, encoding="utf8")
    d = r.stdout.strip().splitlines()
    return f"{tep}: " + next((x for x in d if "đoạn" in x or "câu lệnh" in x), "")[:120], [] if not r.returncode else d[-6:] + r.stderr.splitlines()[-3:]


DOC = "không|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười"
CHU_DOC = [  # dấu hiệu lời viết để đọc thành tiếng còn sót trên màn hình
    r"đê đê|đê một|pi đi ép|ô lớn|lô ga|âm (một|năm)\b|HS không|a còng bắt|hexa thăng|Shift Tab|(?<!!)important,",
    r"\bchấm (py|html|css|wav|png|jpe?g|pdf|sql)\b|hai chấm pdf|gạch (dưới|ngang) (hai|b)\b",
    rf"\b(cộng|trừ|nhân|chia|mũ|phẩy|chỉ số|dư|đến|range|gán) ({DOC})\b(?! (số|phần|loại|hàm|tệp|bước|nhóm|kiểu|mảng|vào|xâu|cách|mức|trường|vật|đối|câu|hàng|lần|dòng|biến|ô|máy|thập|bit|khối|bài|trang|phông|màu))",
    rf"({DOC}) phẩy ({DOC})|bằng ({DOC})(?= *[,.;!?]| và | thì )",
]


def chu(_):
    """Lời trên màn hình: không còn lời viết theo tiếng đọc, dấu sao không bị nuốt, lời giải thích phải nói vì sao, câu hỏi có đáp án hợp lệ."""
    js = """global.window=global;global.SACH=[];const p=process.argv[1]+'/';for(const f of ['tin-du-lieu','tin-tu-soan','tin-the','chu-them','tong-hop','tong-hop-2'])require(p+f+'.js');console.log(JSON.stringify([TIN,TONG_HOP,CHU_THEM]))"""
    TIN, TH, CT = json.loads(subprocess.run(["node", "-e", js, str(here / "sach")], capture_output=True, encoding="utf8", check=True).stdout)
    errs, sach = [], lambda s: re.sub(r"[*.,:;!?\"“”()]", "", s.lower()).strip()
    for m_, b in TIN.items():
        if not b["d"]["x"].strip():
            errs.append(f"{m_}: chặng Đoán không có lời mở")
        doan = [("Đoán", b["d"]["x"])] + [(f"cảnh {i + 1}", c["x"]) for i, c in enumerate(b["b"])] + [(f"câu {i + 1}", " | ".join([q[0], *q[1], q[3]])) for i, q in enumerate(b["q"])]
        for cho, x in doan:
            for r in CHU_DOC:
                m = re.search(r, x, re.I)
                if m:
                    errs.append(f"{m_} {cho}: «{x[max(0, m.start() - 25):m.end() + 15]}»")
        for i, c in enumerate(b["b"]):
            if c["x"] == b["d"]["x"]:
                errs.append(f"{m_} cảnh {i + 1}: lặp lại lời mở đầu")
            if c["k"] == "b" and not (isinstance(c["i"], dict) and all(re.fullmatch(r"[A-Z]+[0-9]+", o) for o in c["i"])):
                errs.append(f"{m_} cảnh {i + 1}: bảng tính không có ô nào")
        ngan = [b["d"]["h"], *b["r"], *(c["h"] for c in b["b"]), *(str(x) for c in b["b"] if c["k"] in "ftncsk" for i in c["i"] for x in i[1:]), *(x for q in b["q"] for x in (q[0], *q[1], q[3]))]
        for x in ngan:
            y = x.replace("\\*", "")
            if "***" in y or y.count("*") > 1 and re.search(r"[A-Z0-9)]\*[$A-Z0-9(]", y) or y.count("*") % 2 and " * " not in y and not re.search(r"[\w)]\*[$\w(]", y):
                errs.append(f"{m_}: dấu sao sẽ hiện sai «{x}»")
        for i, q in enumerate(b["q"]):
            if len(sach(q[3]).replace(sach(q[1][q[2]]), "").split()) <= 3:
                errs.append(f"{m_} câu {i + 1}: lời giải thích chỉ nhắc lại đáp án «{q[3]}»")
    tho = lambda s: re.sub(r"<[^>]+>", " ", re.sub(r"</?(b|i|u|sup|sub|small|button|code)\b[^>]*>", "", s or ""))
    loi = [(r"[a-zà-ỹ] [,.;:](\s|$)", "dấu câu đứng rời"), (r"(?<!\.)\.\.(?!\.)|,,|\?\.|!\.", "dấu câu thừa"), (r"—|\s–\s", "gạch ngang dài"), (r"\S  +\S", "hai dấu cách")]
    for noi, x in [(f"{t.get('ten') or t.get('lab')}", t) for c in TH for t in c["trang"]] + list(CT.items()):
        van = [x.get("mo"), x.get("than"), x.get("sau"), x.get("nho"), *(p for ph in x.get("phan", []) for p in ph[1:])]
        for q in x.get("hoi", []) + ([[x["doan"]["h"], x["doan"]["op"], x["doan"]["dung"], x["doan"]["vi"]]] if x.get("doan") else []):
            if not 0 <= q[2] < len(q[1]) or len(set(q[1])) < len(q[1]) or len(q[3].split()) < 4:
                errs.append(f"{noi}: câu hỏi hỏng «{q[0]}»")
            van += [q[0], q[3]]
        for v in van:
            y = re.sub(r"<code>.*?</code>|<pre.*?</pre>|<table.*?</table>", " _ ", v or "", flags=re.S)
            for r, ten in loi[:3]:
                m = re.search(r, tho(y))
                if m:
                    errs.append(f"{noi}: {ten} «{tho(y)[max(0, m.start() - 25):m.end() + 12]}»")
    return f"soát chữ: {len(TIN)} bài, {sum(len(c['trang']) for c in TH)} trang tổng hợp, {len(CT)} trang thí nghiệm", errs


def thuvien(viec):
    ten, w, h = viec
    from PIL import Image
    with sync_playwright() as p:
        t = Trang(p, "", w, h, nhanh=False)
        g, errs = t.pg, t.errs
        g.wait_for_function("()=>window.gd", timeout=15000)
        g.wait_for_timeout(1800)
        if ten == "máy tính":  # nháy thẳng vào cuốn sách nằm trên cùng của quạt
            x, y = t.js("(()=>{const k=gd.KE.find(k=>k.id==='tong-hop'),v=new gd.T.Vector3();k.g.getWorldPosition(v);v.y+=.25;v.project(gd.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})()")
            g.mouse.move(x, y, steps=4)
            g.wait_for_timeout(250)
            g.mouse.click(x, y)
        else:
            g.locator(".tong").click()
        t.cho("gd.active===0")
        if t.js("gd.book") != "tong-hop":
            errs.append("nháy quyển tổng hợp mà mở quyển " + str(t.js("gd.book")))
        g.click("#sau2")
        t.cho("gd.active===1")
        g.wait_for_timeout(500)
        im = Image.open(io.BytesIO(g.screenshot())).convert("RGB").crop((w // 2 + 20, 90, w - 120, h - 220) if w > 820 else (10, 70, w - 10, h // 2 - 20))
        mau = len(im.quantize(64).convert("RGB").getcolors())
        if mau < 20:
            errs.append(f"không thấy mô hình ({mau} màu)")
        toc = t.js("()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>++n<90?requestAnimationFrame(f):r((performance.now()-t)/90);requestAnimationFrame(f)})")
        g.click("#ve2, .ve >> visible=true")
        g.wait_for_function("()=>!gd.book&&!gd.turning", timeout=15000)
        if not g.is_visible(".panel h1"):
            errs.append("về thư viện mà không thấy bảng chọn sách")
        t.b.close()
    return f"thư viện trên {ten}: {toc:.0f} mili giây một khung hình", errs


def viec_cua(muc):
    ten, _, ct = muc.partition(":")
    L = ct.split(",") if ct else None
    return {
        "bai": lambda: [(bai, x) for x in L or map(str, range(12, 2, -1))],
        "tong": lambda: [(tong, x) for x in L or map(str, range(1, 15))],
        "lab": lambda: [(lab, (s, k, n)) for s in L or SACH for n in [3 if s in ("vat-li", "tong-hop") else 1] for k in range(n)],
        "cau": lambda: [(cau, x) for x in ("tin-hoc/6.01", "tong-hop/hub-va-switch", "tong-hop/on-tap-2", "tong-hop/cong-nhi-phan")],
        "keo": lambda: [(keo, 0)],
        "phim": lambda: [(phim, x) for x in ("tin-hoc/6.05", "tong-hop/hub-va-switch", "tong-hop/xau-ki-tu")],
        "ma": lambda: [(ma, 0)],
        "lienket": lambda: [(lienket, 0)],
        "dt": lambda: [(dt, x) for x in ("tin-hoc/10.20", "tong-hop/doi-so-sang-nhi-phan", "vat-li/5", "tong-hop/ban-chay-python", "tin-hoc/12.12")],
        "giong": lambda: [(giong, x) for x in ("tin-hoc/3.02", "tin-hoc/6.01", "tong-hop/ram-rom-va-o-dia")],
        "doichieu": lambda: [(doichieu, 0), (lenh, "thu_python.py"), (lenh, "thu_sql.py")],
        "chu": lambda: [(chu, 0)],
        "thuvien": lambda: [(thuvien, x) for x in (("máy tính", 1440, 900), ("điện thoại", 390, 844))],
    }[ten]()


if __name__ == "__main__":
    ANH.mkdir(exist_ok=True)
    A = [a for a in sys.argv[1:] if not a.startswith("--")] or "bai tong lab cau keo phim ma lienket dt giong doichieu chu thuvien".split()
    V, bad, t0 = [v for a in A for v in viec_cua(a)], 0, time.time()
    with ProcessPoolExecutor(min(5, len(V))) as ex:
        cho = {ex.submit(f, x): f"{f.__name__} {x}" for f, x in V}
        for w in as_completed(cho):
            try:
                ten, errs = w.result()
            except Exception as e:
                ten, errs = cho[w], [f"phép thử hỏng: {str(e)[:420]}"]
            bad += len(errs)
            print("HỎNG" if errs else "ĐẠT ", ten)
            for e in errs[:12]:
                print("       ", e.replace("\n", " ")[:420])
    print(f"{len(V)} phép thử, {bad} lỗi, {time.time() - t0:.0f} giây")
    sys.exit(bool(bad))
