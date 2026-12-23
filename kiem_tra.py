"""Thử mọi cuốn, mọi điều khiển rồi ghép ảnh.
Dùng: python -X utf8 kiem_tra.py [id cuốn...]   (ảnh ở _anh/)
Hiệu ứng được rút ngắn (reduced motion); riêng thư viện thử với hiệu ứng thật."""
import os
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

here = Path(__file__).parent
shots = here / "_anh"
IDS = "toan vat-li hoa-hoc sinh-hoc ngu-van lich-su dia-li kinh-te-phap-luat tieng-anh tin-hoc cong-nghe tin-hoc-6".split()
KET_QUA = {  # chạy hết với giá trị mặc định phải ra đúng các chữ này
    "Cộng nhị phân": "<b>10001</b> đổi ra thập phân là <b>17</b>", "Biến và phép gán": "Hoán đổi thành công",
    "Vòng lặp for": "1, 3, 5, 7, 9", "Vòng lặp while": "ƯCLN(18, 12) = <b>6</b>", "Hàm": "binh_phuong(7) trả về <b>49</b>",
    "Tìm kiếm": "Thấy 49 ở vị trí 11", "Sắp xếp nổi bọt": "So sánh 28 lần, đổi chỗ 13 lần", "Hệ điều hành": "đã lưu",
    "Hub và switch": "Hub chép dữ liệu ra mọi cổng", "Giao thức TCP/IP": "CHÀO BẠN MÌNH LÀ AN", "Tên miền và DNS": "vẽ trang web",
    "Học không giám sát": "Đã ổn định", "Mô phỏng lan truyền": "Dịch dừng sau",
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
KET_QUA["Phản ứng dây chuyền"] = "Hết nhiên liệu"
LI = ["vat-li:1-7", "vat-li:8-14", "vat-li:15-21", "vat-li:22-28"]
URL = os.environ.get("SGK_URL") or (here / "index.html").as_uri()
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]


def watch(pg, errs):
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)


def cuon(viec):
    """viec: "vat-li" (cả cuốn) hoặc "tin-hoc:7-13" (từ bài 7 tới bài 13)."""
    bid, _, khoang = viec.partition(":")
    tu, den = map(int, khoang.split("-")) if khoang else (1, 999)
    errs, imgs = [], []
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        try:
            pg = b.new_page(viewport={"width": 1280, "height": 800}, reduced_motion="reduce")
            watch(pg, errs)
            pg.goto(f"{URL}#{bid}/{tu}")
            pg.wait_for_function(f"()=>window.gd?.active==={tu - 1}&&!gd.turning", timeout=15000)
            n = min(den, pg.evaluate("gd.spreads.length"))
            for i in range(tu - 1, n):
                pg.wait_for_function(f"()=>gd.active==={i}&&!gd.turning", timeout=20000)
                pg.wait_for_timeout(900)
                f = shots / f"{bid}_{i}.png"
                pg.screenshot(path=f)
                imgs.append(f)
                if bid != "tin-hoc-6":
                    out = {pg.inner_html("#out")}
                    mong = KET_QUA.get(pg.evaluate("gd.spreads[gd.active].tab")) if bid in ("tin-hoc", "vat-li") else None
                    dau = BAN_DAU.get(pg.evaluate("gd.spreads[gd.active].tab")) if bid == "vat-li" else None
                    if dau and dau not in "".join(out):
                        errs.append(f"trang {i + 1}: chờ '{dau}', nhận '{out}'")
                    if mong:
                        pg.locator("[data-a]", has_text="Chạy hết").or_(pg.locator("[data-a].main")).last.click()
                        try:
                            pg.wait_for_function("m=>document.querySelector('#out').innerHTML.includes(m)", arg=mong, timeout=15000)
                        except Exception:
                            errs.append(f"trang {i + 1}: chờ '{mong}', nhận '{pg.inner_html('#out')}'")
                        pg.wait_for_timeout(300)
                        f = shots / f"{bid}_{i}c.png"
                        pg.screenshot(path=f)
                        imgs[-1] = f
                    for j in range(pg.locator("[data-a]").count()):
                        pg.locator("[data-a]").nth(j).click()
                        pg.wait_for_timeout(250)
                        out.add(pg.inner_html("#out"))
                    for j in range(pg.locator("[data-o] button").count()):
                        pg.locator("[data-o] button").nth(j).click()
                        out.add(pg.inner_html("#out"))
                    for j in range(pg.locator("input[type=range]").count()):
                        r = pg.locator("input[type=range]").nth(j)
                        for k in ("Home", "End"):
                            r.press(k)
                            out.add(pg.inner_html("#out"))
                    if len(out) < 2:
                        errs.append(f"trang {i}: điều khiển không đổi kết quả")
                    if any(w in x for x in out for w in ("NaN", "undefined", "Infinity")):
                        errs.append(f"trang {i}: kết quả hỏng {out}")
                    pg.wait_for_timeout(700)
                    f = shots / f"{bid}_{i}b.png"
                    pg.screenshot(path=f)
                    imgs.append(f)
                if pg.locator(".quiz").count():
                    pg.locator(".quiz button").nth(pg.evaluate("gd.spreads[gd.active].quiz.right")).click()
                    if not pg.locator(".quiz .ok").count():
                        errs.append(f"trang {i}: câu hỏi")
                if i < n - 1:
                    pg.click("#next")
            pg.keyboard.press("Escape")
            pg.wait_for_function("()=>!gd.book&&!gd.turning", timeout=20000)
        except Exception as e:
            errs.append(str(e)[:300])
        b.close()
    if imgs:
        s = Image.new("RGB", (1500, 470 * ((len(imgs) + 1) // 2)))
        for k, f in enumerate(imgs):
            s.paste(Image.open(f).resize((750, 469)), (k % 2 * 750, k // 2 * 470))
        s.save(shots / f"to_{viec.replace(chr(58), chr(95))}.jpg", quality=85)
    return viec, errs


def thu_vien(_):
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS)
        for name, w, h in (("pc", 1440, 900), ("dt", 390, 844)):
            pg = b.new_page(viewport={"width": w, "height": h})
            watch(pg, errs)
            pg.goto(URL)
            pg.wait_for_function("()=>window.gd", timeout=15000)
            pg.wait_for_timeout(900)
            pg.screenshot(path=shots / f"thu_vien_{name}.png")
            pg.locator(".ds button").nth(1).click()
            pg.wait_for_function("()=>gd.active===0&&!gd.turning", timeout=30000)
            pg.click("#next")
            pg.wait_for_function("()=>gd.active===1&&!gd.turning", timeout=20000)
            pg.wait_for_timeout(400)
            pg.screenshot(path=shots / f"mo_{name}.png")
            # sách phải thật sự hiện ra: vùng 3D có nhiều màu, không chỉ là nền
            im = Image.open(shots / f"mo_{name}.png").convert("RGB")
            vung = im.crop((0, 70, w, h // 2 - 10) if name == "dt" else (420, 60, w - 140, h - 220))
            mau = len(vung.quantize(64).convert("RGB").getcolors())
            lech = max(b - a for a, b in vung.getextrema())
            if mau < 20 or lech < 120:
                errs.append(f"{name}: không thấy sách ({mau} màu, tương phản {lech})")
            pg.click("#ve")
            pg.wait_for_function("()=>!gd.book&&!gd.turning", timeout=20000)
            if pg.evaluate("document.documentElement.scrollWidth>innerWidth"):
                errs.append(name + " tràn ngang")
        b.close()
    return "thu-vien", errs


def run(x):
    return thu_vien(x) if x == "thu-vien" else cuon(x)


if __name__ == "__main__":
    shots.mkdir(exist_ok=True)
    bad = 0
    # sách Tin học lớp 3–12 thử bằng kiem_tin.py
    ds = sys.argv[1:] or ["thu-vien", *LI, *(i for i in IDS if i not in ("tin-hoc", "vat-li"))]
    with ProcessPoolExecutor(7) as ex:
        for bid, errs in ex.map(run, ds):
            bad += bool(errs)
            print(bid, "LỖI" if errs else "đạt", *errs[:4])
    print("CÓ LỖI" if bad else "ĐẠT")
    sys.exit(bool(bad))
