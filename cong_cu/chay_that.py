"""Chạy thật mọi đoạn Python trong sách, ghi lại từng bước (dòng, biến, chữ in ra), và chụp kết quả HTML/CSS bằng trình duyệt.
Ra: sach/tin-chay-that.js. Đồng thời đối chiếu kết quả thật với kết quả ghi trong bài: lệch là báo lỗi.
Dùng: python -X utf8 cong_cu/chay_that.py"""
import base64
import dis
import builtins
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import types
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
SACH = GOC / "sach"
TOI_DA = 60  # số bước tối đa của một đoạn

LAY = """const fs=require('fs');global.window=global;for(const f of ['tin-du-lieu','tin-tu-soan'])eval(fs.readFileSync(process.argv[1]+'/'+f+'.js','utf8'));
const o={};for(const m in TIN)TIN[m].b.forEach((c,i)=>{if(c.k==='m')o[m+'/'+(i+1)]=[c.i,c.r||[]]});console.log(JSON.stringify(o))"""

NT = "def prime(n):\n    if n < 2: return False\n    for k in range(2, n):\n        if n % k == 0: return False\n    return True"
HT = types.ModuleType("hinhtron")
exec("import math\ndef chu_vi(r): return 2 * math.pi * r\ndef dien_tich(r): return math.pi * r * r", HT.__dict__)
DT = types.ModuleType("dientro")
exec("def noi_tiep(ds): return sum(ds)\ndef song_song(ds): return 1 / sum(1 / r for r in ds)\ndef hop_le(ds): return all(r > 0 for r in ds)", DT.__dict__)
sys.modules.update(hinhtron=HT, dientro=DT)

# đoạn nối tiếp cảnh trước hoặc chỉ có hàm: (mã chuẩn bị ẩn, lệnh gọi thử, lời ghi chú cho học sinh)
TRUOC = {
    "10.21/3": ("", "", "Vòng lặp này không tự dừng. Sách chỉ chạy vài vòng rồi ngắt."),
    "10.19/4": ("diem = 7", "", "Chạy thử với diem = 7"),
    "10.22/4": ("diem = [8, 7.5, 9, 6]", "", ""),
    "10.23/2": ('ds = ["An", "Bình", "Chi"]', "", ""),
    "10.23/3": ('ds = ["An", "Chi"]', "", ""),
    "10.23/4": ('ds = ["An", "Dũng", "Chi"]', "", ""),
    "10.24/3": ('s = "python"', "", ""),
    "10.27/3": ("", "prime(9)", "Chạy thử prime(9)"),
    "10.27/4": (NT, "", "Hàm prime lấy từ cảnh trước"),
    "10.31/3": ("a, b, c = 1, -3, 2", "", "Chạy thử với a = 1, b = -3, c = 2"),
    "11.17k/4": ("A = [[12, 10, 91], [11, 45, 20], [15, 34, 55]]", "", ""),
    "11.18k/2": ("marks = [8, 6.5, 9, 7]", "", ""),
    "11.19k/3": ("", "BinarySearch([1, 3, 5, 7, 9, 11], 9)", "Chạy thử tìm số 9 trong [1, 3, 5, 7, 9, 11]"),
    "11.20k/3": ('ten, diem = ["An", "Bình", "Chi"], [8.5, 9.0, 7.5]', "", ""),
    "11.21k/4": ("A, n = [5, 2, 9, 1], 4", "", "Chạy thử với A = [5, 2, 9, 1]"),
    "11.24k/2": ("A, n = [3, 1, 4, 2], 4", "", "Chạy thử với A = [3, 1, 4, 2]"),
    "11.24k/3": ("n, dem = 3, 0", "", "Chạy thử với n = 3"),
    "11.25k/1": ("", "LinearSearch([4, 7, 1, 9], 1)", "Chạy thử tìm số 1 trong [4, 7, 1, 9]"),
    "11.25k/2": ("A, n = [5, 2, 8, 1], 4", "", "Chạy thử với A = [5, 2, 8, 1]"),
    "11.28k/2": ('def NhapDL(f): return [250, 90, 120], ["Vở", "Bút", "Thước"]\ndef Sapxep(S, P):\n    d = sorted(zip(P, S)); P[:] = [a for a, _ in d]; S[:] = [b for _, b in d]\ndef GhiDL(P, S, f): pass', "", "Ba hàm đã viết ở các mô đun khác"),
    "11.29k/3": ('def nhapDL(f): return ["An", "Bình"], [[8.5, 9, 7, 9.5, 8], [7, 8, 8, 9, 6]]\ndef tinh_diem(d): return (sum(d) - max(d) - min(d)) / (len(d) - 2)\ndef ghiDL(*a): pass', "", "Ba hàm đã viết ở các mô đun khác"),
    "11.30k/2": ("", "dien_tich(2)", "Chạy thử dien_tich(2)"),
    "11.31k/2": ("", "song_song([2, 3, 6])", "Chạy thử song_song([2, 3, 6])"),
    "11.31k/3": ("", "hop_le([2, 3, 6])", "Chạy thử hop_le([2, 3, 6])"),
}
# kết quả ghi trong bài là minh họa, không so nguyên văn: lặp vô hạn, tên lỗi viết gọn
KHONG_SO = {"10.21/3"}
CSS = {  # đoạn CSS cần một trang mẫu để thấy tác dụng
    "12.13": "<h1>Lớp 12A</h1><p>Chào các bạn.</p>", "12.14": "<h1>Lớp 12A</h1><p>Chào các bạn đến với trang của lớp.</p>",
    "12.15": "<h1>Lớp 12A</h1><p>Chào các bạn.</p>", "12.16": '<div class="hop">Một chiếc hộp</div><br><div id="chinh" class="hop">Hộp chính</div>',
    "12.17": '<p>Trang web của lớp.</p><a href="#">Nháy vào đây</a>', "12.18": '<div class="row"><div class="block">Bóng rổ</div><div class="block">Tin học</div><div class="block">Âm nhạc</div></div>',
}


def chu(v):
    if isinstance(v, bool) or v is None or isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return repr(round(v, 4))
    if isinstance(v, str):
        return f'"{v}"'
    if isinstance(v, (list, tuple)):
        return " ".join(chu(x).strip('"') for x in v)
    return "tệp đang mở" if hasattr(v, "read") else type(v).__name__


def anh(bien):
    r = {}
    for k, v in bien.items():
        if k.startswith("__") or isinstance(v, (types.FunctionType, types.ModuleType, type, types.BuiltinFunctionType)):
            continue
        r[k] = [chu(x) for x in v][:8] if isinstance(v, list) else chu(v)
    return r


def khung(fr):
    """Biến của một khung; biến ngoài mà hàm gán qua global thì ghi khoá "^tên"."""
    if fr.f_code.co_name == "<module>":
        return anh(fr.f_globals)
    g = {i.argval for i in dis.get_instructions(fr.f_code) if i.opname == "STORE_GLOBAL"}
    return anh(fr.f_locals) | {"^" + k: v for k, v in anh({k: fr.f_globals[k] for k in g if k in fr.f_globals}).items()}


def chay(ma, dong, mong):
    truoc, goi, ghi = TRUOC.get(ma, ("", "", ""))
    ra, ev, loi, cat = io.StringIO(), [], None, None
    cho = list(mong)

    def nhap(nhac=""):
        d = next((x for x in cho if x.startswith(nhac)), None)
        if d is None:
            raise ValueError(f"{ma}: không biết nhập gì cho '{nhac}'")
        cho.remove(d)
        ra.write(d + "\n")
        return d[len(nhac):].strip()

    class Dung(Exception):
        pass

    def sau(fr):
        """Đang ở sâu mấy lớp hàm của đoạn mã (không tính khung của biểu thức gộp)."""
        n = 0
        while fr and fr.f_code.co_filename == "<bai>":
            n += not fr.f_code.co_name.startswith("<")
            fr = fr.f_back
        return n

    def theo(fr, e, arg):
        if fr.f_code.co_filename != "<bai>":
            return None
        ten = fr.f_code.co_name
        if ten != "<module>" and ten.startswith("<"):
            return theo
        bien = lambda: khung(fr)
        if e == "line":
            if len(ev) >= (15 if ma in KHONG_SO else TOI_DA):
                raise Dung
            if fr.f_lineno <= len(dong):
                ev.append([fr.f_lineno - 1, ten, bien(), ra.getvalue(), None, sau(fr)])
        elif e == "return" and ev:
            if ten == "<module>":
                ev.append([None, ten, bien(), ra.getvalue(), None, 0])
            else:
                # chụp biến lúc sắp rời hàm, rồi thêm bước quay lại dòng đã gọi
                ev[-1][4] = chu(arg) if arg is not None else None
                ev[-1].append(bien())
                g_ = fr.f_back
                if g_.f_code.co_filename == "<bai>" and not (g_.f_code.co_name[0] == "<" and g_.f_code.co_name != "<module>") and g_.f_lineno <= len(dong):
                    ev.append([g_.f_lineno - 1, g_.f_code.co_name, khung(g_), ra.getvalue(), None, sau(g_)])
        return theo

    g = {"__name__": "__main__", "input": nhap, "print": lambda *a, **k: builtins.print(*a, **{**k, "file": k.get("file", ra)})}
    exec(compile(truoc, "<truoc>", "exec"), g)
    try:
        m = compile("\n".join(dong) + ("\n" + goi if goi else ""), "<bai>", "exec")
        sys.settrace(theo)
        try:
            exec(m, g)
        finally:
            sys.settrace(None)
    except Dung:
        cat = [ev[-1][0], ev[-1][5]]
        ev[-1][0] = None
    except Exception as x:
        loi = f"{type(x).__name__}: {x.msg if isinstance(x, SyntaxError) else x}"
        if isinstance(x, SyntaxError):
            ev = [[x.lineno - 1, "<module>", {}, "", None, 0]]
        if not ev or ev[-1][0] is not None:
            ev.append([None, "<module>", ev[-1][2] if ev else {}, ra.getvalue(), None, 0])
        ev[-1][3] = ra.getvalue() + loi
    # trạng thái SAU mỗi dòng là ảnh chụp ở biến cố kế tiếp
    if ev[-1][0] is not None:
        ev.append([None, ev[-1][1], ev[-1][2], ra.getvalue(), None, ev[-1][5]])
    b, v0, o0 = [], None, None
    for a, s in zip(ev, ev[1:]):
        # dòng gọi hàm: biến là của nơi gọi, không lấy ảnh chụp bên trong hàm
        v, o, h = a[6] if len(a) > 6 else a[2] if s[5] > a[5] else s[2], s[3].rstrip("\n"), a[1] if a[1] != "<module>" else ""
        b.append([a[0], v if v != v0 else 0, o if o != o0 else 0, h, a[4] or 0, a[5]])
        v0, o0 = v, o
    for x in b:
        while len(x) > 1 and x[-1] in (0, ""):
            x.pop()
    that = (o0 or "").strip()
    khop = ma in KHONG_SO or not mong or that.split() == "\n".join(mong).split() or (loi and mong[-1].split(":")[0] == loi.split(":")[0])
    return {"b": b, **({"g": ghi} if ghi else {}), **({"l": 1} if loi else {}), **({"c": cat} if cat else {})}, khop, that


def repl(ma, dong, mong):
    """Cửa sổ dòng lệnh >>>: tính từng biểu thức rồi so với dòng trả lời ngay dưới."""
    L, sai = [*dong, *mong], []
    for i, d in enumerate(L):
        if d.startswith(">>> "):
            ra = io.StringIO()
            v = eval(d[4:], {"print": lambda *a: builtins.print(*a, file=ra)})
            t = ra.getvalue().strip() or repr(v)
            if i + 1 < len(L) and L[i + 1] != t:
                sai.append(f"{ma}: {d} ra {t}, bài ghi {L[i + 1]}")
    return sai


ANH_LOP = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><rect width="400" height="240" fill="#bfe3ea"/><rect y="150" width="400" height="90" fill="#8fcf9a"/><rect x="120" y="50" width="160" height="110" fill="#f6d9a8"/><path d="M105 55L200 12L295 55Z" fill="#d9573a"/><rect x="184" y="110" width="32" height="50" fill="#7a4fb5"/>%s</svg>""" % "".join(f'<circle cx="{50 + i * 60}" cy="172" r="15" fill="#e9b48c"/><path d="M{28 + i * 60} 235q22-62 44 0Z" fill="{c}"/>' for i, c in enumerate(["#e0861a", "#2f9e6b", "#4a63c2", "#c4487f", "#17857a", "#d9573a"]))


def chup(ds):
    """Trình duyệt đọc trang web nhỏ từng dòng một; mỗi dòng một ảnh, dán lên màn hình máy tính trong sách."""
    from playwright.sync_api import sync_playwright
    o = {}
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 300, "height": 183}, device_scale_factor=2)
        trang = {}
        pg.route("http://sach.test/**", lambda r: r.fulfill(body=ANH_LOP, content_type="image/svg+xml") if r.request.url.endswith(".jpg") else r.abort() if r.request.url.endswith(".mp4") else r.fulfill(body=trang["h"], content_type="text/html; charset=utf-8"))
        for ma, (dong, _) in ds.items():
            H, thu_tu = [], []
            for i in range(len(dong)):
                m = "\n".join(dong[:i + 1])
                than = f"<style>{m}</style>{CSS[ma.split('/')[0]]}" if "<" not in dong[0] else m
                trang["h"] = f"<!DOCTYPE html><style>body{{margin:10px;font:18px Arial,sans-serif}}h1{{margin:4px 0}}img,video{{max-width:270px;max-height:160px}}</style>{than}"
                pg.goto("http://sach.test/")
                u = "data:image/webp;base64," + base64.b64encode(webp(pg.screenshot())).decode()
                if u not in H:
                    H.append(u)
                thu_tu.append(H.index(u))
            o[ma] = {"h": H, "d": thu_tu}
        b.close()
    return o


def webp(png):
    from PIL import Image
    f = io.BytesIO()
    Image.open(io.BytesIO(png)).convert("RGB").save(f, "WEBP", quality=82)
    return f.getvalue()


if __name__ == "__main__":
    canh = json.loads(subprocess.run(["node", "-e", LAY, str(SACH)], capture_output=True, text=True, encoding="utf8", check=True).stdout)
    web, ra, loi, dem = {}, {}, [], 0
    os.chdir(tempfile.mkdtemp())
    Path("diem.inp").write_text("An 8.5\nBình 9\nChi 7.5\n", encoding="utf8")
    for ma, (dong, mong) in canh.items():
        m = "\n".join(dong)
        if ma.startswith("12.") and (re.search(r"</?[a-z!]", m, re.I) or re.search(r"\{[^}]*:", m)):
            web[ma] = (dong, mong)
        elif m.startswith(">>>"):
            loi += repl(ma, dong, mong)
            dem += 1
        elif re.search(r"\b(SELECT|CREATE TABLE|INSERT INTO|DELETE FROM|GRANT|DROP)\b", m) or ma == "11.20k/1":
            continue
        else:
            r, khop, that = chay(ma, dong, mong)
            ra[ma] = r
            dem += 1
            if not khop:
                loi.append(f"{ma}: chạy thật ra {that!r}, bài ghi {mong}")
    hinh = chup(web)
    (SACH / "tin-chay-that.js").write_text(
        "/* Sinh bởi cong_cu/chay_that.py, đừng sửa tay. Mỗi bước: [dòng, biến sau dòng đó (0 = như cũ), chữ đã in (0 = như cũ), đang ở hàm nào, giá trị trả về] */\n"
        f"window.TIN_CHAY={json.dumps(ra, ensure_ascii=False, separators=(',', ':'))};\nwindow.TIN_WEB={json.dumps(hinh, separators=(',', ':'))};\n"
        "/* phần mã chuẩn bị và lời gọi thử đi kèm từng đoạn, trang mẫu cho các đoạn CSS: dùng khi học sinh sửa mã rồi chạy lại */\n"
        f"window.TIN_TRUOC={json.dumps({k: v[:2] for k, v in TRUOC.items() if v[0] or v[1]}, ensure_ascii=False, separators=(',', ':'))};\nwindow.TIN_CSS={json.dumps(CSS, ensure_ascii=False, separators=(',', ':'))};\n", encoding="utf8", newline="\n")
    print(f"{dem} đoạn Python chạy thật, {len(hinh)} trang web chụp thật ({sum(len(x['h']) for x in hinh.values())} ảnh), dài nhất {max(len(x['b']) for x in ra.values())} bước")
    print("\n".join(loi) or "Mọi kết quả ghi trong bài đều khớp kết quả chạy thật")
    sys.exit(bool(loi))
