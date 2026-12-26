"""Ghép lời giảng với từng bước của cảnh: bước nào ứng với câu nào, câu đó bắt đầu ở giây thứ mấy.
Dùng cho thẻ hai dòng (dòng đậm = tên bước, dòng thường = câu giải thích) và để mô hình chạy đúng lúc lời nói tới."""
import re
from difflib import SequenceMatcher

BO = set("là và của các những một được có trong cho với để thì mà này đó khi ở từ ra vào như đã sẽ hay hoặc còn nhưng rồi nên vì bằng theo về nó em ta mình bạn rất cũng chỉ".split())


def tu(s):
    return re.sub(r"[^\w\s]", " ", str(s).lower().replace("_", " ")).split()


def sach(s):
    return re.sub(r"\\?\*", "", str(s)).strip()


def cat_cau(x):
    """Cắt lời thành các vế: hết câu, hai chấm, chấm phẩy; câu dài thì cắt thêm ở dấu phẩy và từ nối."""
    ve = []
    for c in re.findall(r"[^.?!;:…]+(?:[.?!;:…]+(?=\s|$)|[.:](?=\S)[^.?!;:…]*)*[”\"')]*", x):
        c = c.strip()
        if c:
            ve.append(c)
    return ve


def ve_phay(c):
    return [p.strip() for p in re.split(r"(?<=,)\s+|\s+(?=(?:còn|nhưng|rồi|sau đó|cuối cùng|thứ hai|thứ ba|thứ tư|tiếp theo)\s)", c) if p.strip()]


def diem(muc, ve, khac):
    """Vế này nói về mục này tới mức nào. Trừ điểm nếu vế nhắc nhiều mục khác (câu liệt kê)."""
    m, v = [w for w in tu(muc) if w not in BO] or tu(muc), tu(ve)
    if not m or not v:
        return 0
    s = sum(w in v for w in m) / len(m)
    if " ".join(tu(muc)) in " ".join(v):
        s += .8
    if v[:4] and m[0] in v[:4]:
        s += .25
    s -= .22 * sum(1 for k in khac if (kt := [w for w in tu(k) if w not in BO]) and all(w in v for w in kt))
    return s


def ghep(x, muc, phu=None):
    """x: lời giảng; muc: tên các bước theo thứ tự. Trả [(câu giải thích, vị trí vế đầu)], và danh sách vế."""
    phu = phu or [""] * len(muc)
    muc = [sach(m) for m in muc]
    cau = cat_cau(x)
    for muc_do in range(2):
        ve = cau if muc_do == 0 else [p for c in cau for p in ve_phay(c)]
        n, m = len(ve), len(muc)
        if n >= m or muc_do == 1:
            # quy hoạch động: mục i bắt đầu ở vế nào, tăng dần
            D = [[-1e9] * n for _ in range(m)]
            V = [[-1] * n for _ in range(m)]
            for i in range(m):
                khac = [k for j, k in enumerate(muc) if j != i]
                for j in range(n):
                    d = diem(muc[i], ve[j], khac) + .35 * diem(phu[i], ve[j], []) if phu[i] else diem(muc[i], ve[j], khac)
                    if i == 0:
                        D[i][j] = d - .001 * j
                    else:
                        for k in range(j):
                            if D[i - 1][k] + d > D[i][j]:
                                D[i][j], V[i][j] = D[i - 1][k] + d, k
            if n and max(D[-1]) > -1e8:
                j = max(range(n), key=lambda j: D[-1][j])
                tb = D[-1][j] / m
                if muc_do == 0 and tb < .55 and len([p for c in cau for p in ve_phay(c)]) > n:
                    continue
                bd = [0] * m
                for i in range(m - 1, -1, -1):
                    bd[i] = j
                    j = V[i][j]
                bd.append(n)
                return [(" ".join(ve[bd[i]:bd[i + 1]]), bd[i]) for i in range(m)], ve, tb
    return None, cau, 0


def giay(ve, words, a):
    """Giây bắt đầu của từng vế, tính từ đầu cảnh."""
    A = [w for v in ve for w in tu(v)]
    dau, n = [], 0
    for v in ve:
        dau.append(n)
        n += len(tu(v))
    B = [re.sub(r"[^\w]", "", w["k"]) for w in words]
    khop = {}
    for i, j, k in SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
        for q in range(k):
            khop[i + q] = j + q
    ra = []
    for d in dau:
        i = next((khop[p] for p in range(d, min(d + 6, len(A))) if p in khop), None)
        ra.append(None if i is None else round(max(0, words[i]["t"] - a[0]), 2))
    return ra


def gon(loi, ten):
    """Câu giải thích cho dòng thường của thẻ. Trả '' nếu chỉ lặp lại tên bước."""
    loi = re.sub(r"^(còn|nhưng|rồi|và|thứ (hai|ba|tư|năm)|tiếp theo|cuối cùng|một là|hai là|ba là|bốn là|sau đó)[ ,:]+", "", loi.strip(), flags=re.I).strip()
    moi = [w for w in tu(loi) if w not in tu(ten) and w not in BO]
    if len(moi) < 2:
        return ""
    loi = loi.rstrip(" ,;:")
    return (loi[0].upper() + loi[1:]) + ("" if loi[-1] in ".?!…" else ".")
