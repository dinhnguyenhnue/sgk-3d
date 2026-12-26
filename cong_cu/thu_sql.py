"""Đối chiếu bộ máy SQL trong sách (sach/sql-nho.js) với SQLite: cùng dữ liệu, cùng câu lệnh, so kết quả. python -X utf8 cong_cu/thu_sql.py"""
import json
import sqlite3
import subprocess
import sys
from pathlib import Path

G = Path(__file__).resolve().parent.parent
CAU = """SELECT HoTen FROM hocsinh WHERE MaLop='L1'
SELECT * FROM lop
SELECT HoTen, Diem FROM hocsinh WHERE Diem >= 8 ORDER BY Diem DESC
SELECT HoTen, TenLop FROM hocsinh INNER JOIN lop ON hocsinh.MaLop = lop.MaLop ORDER BY HoTen
SELECT MaLop, COUNT(*), AVG(Diem) FROM hocsinh GROUP BY MaLop ORDER BY MaLop
SELECT MaLop, COUNT(*) AS SoBan FROM hocsinh GROUP BY MaLop HAVING COUNT(*) > 1 ORDER BY SoBan DESC
SELECT DISTINCT MaLop FROM hocsinh ORDER BY MaLop
SELECT MAX(Diem), MIN(Diem), SUM(Diem), COUNT(Diem) FROM hocsinh
SELECT tenNhacsi FROM nhacsi WHERE tenNhacsi LIKE '%Cao%'
SELECT tenNhacsi FROM nhacsi WHERE tenNhacsi LIKE 'V__ Cao'
SELECT b.tenBannhac, n.tenNhacsi FROM bannhac AS b JOIN nhacsi n ON b.idNhacsi = n.idNhacsi ORDER BY b.idBannhac
SELECT n.tenNhacsi, COUNT(b.idBannhac) AS so FROM nhacsi n LEFT JOIN bannhac b ON n.idNhacsi=b.idNhacsi GROUP BY n.tenNhacsi ORDER BY so DESC, n.tenNhacsi LIMIT 2
SELECT HoTen FROM hocsinh WHERE Diem BETWEEN 6 AND 8 AND NOT MaLop='L2' ORDER BY HoTen
SELECT HoTen FROM hocsinh WHERE MaLop IN ('L2','L3') OR Diem > 8.9 ORDER BY MaHS
SELECT HoTen, Diem*10 AS Thang100 FROM hocsinh WHERE Diem <> 7 ORDER BY 2 DESC LIMIT 3
UPDATE hocsinh SET Diem = Diem + 0.5 WHERE MaLop='L2'; SELECT HoTen, Diem FROM hocsinh ORDER BY MaHS
DELETE FROM hocsinh WHERE Diem < 7; SELECT COUNT(*) FROM hocsinh
INSERT INTO nhacsi (tenNhacsi) VALUES ('Trịnh Công Sơn'); SELECT * FROM nhacsi ORDER BY idNhacsi
INSERT INTO hocsinh VALUES ('HS07','Mai','L3',NULL); SELECT HoTen FROM hocsinh WHERE Diem IS NULL
INSERT INTO hocsinh VALUES ('HS07','Mai','L9',7)
INSERT INTO hocsinh VALUES ('HS01','Mai','L1',7)
DELETE FROM nhacsi WHERE idNhacsi = 1
SELECT Ten FROM hocsinh
SELECT * FROM giaovien
SELECT HoTen Diem Lop FROM hocsinh
SELECT HoTen FROM hocsinh WHERE Diem >
SELECT HoTen FROM hocsinh WHERE COUNT(*) > 1
CREATE TABLE nhaccong (id INT PRIMARY KEY, ten VARCHAR(30) NOT NULL); INSERT INTO nhaccong VALUES (1,'Bảo Yến'),(2,'Tuấn Ngọc'); SELECT * FROM nhaccong ORDER BY ten DESC
DROP TABLE IF EXISTS khongco; SELECT COUNT(*) FROM lop
SELECT lop.TenLop, hocsinh.HoTen FROM lop LEFT JOIN hocsinh ON lop.MaLop=hocsinh.MaLop AND hocsinh.Diem>8 ORDER BY lop.MaLop, hocsinh.HoTen""".split("\n")
TAO = """CREATE TABLE lop(MaLop CHAR(3) PRIMARY KEY, TenLop VARCHAR(10));CREATE TABLE hocsinh(MaHS CHAR(4) PRIMARY KEY, HoTen VARCHAR(30), MaLop CHAR(3) REFERENCES lop(MaLop), Diem REAL);
CREATE TABLE docgia(mathe CHAR(4) PRIMARY KEY, hoten VARCHAR(30), lop CHAR(4));CREATE TABLE diem(mahs CHAR(4), mon VARCHAR(20), diem REAL);CREATE TABLE casi(idCasi INTEGER PRIMARY KEY AUTOINCREMENT, ten VARCHAR(255));CREATE TABLE nhacsi(idNhacsi INTEGER PRIMARY KEY AUTOINCREMENT, tenNhacsi VARCHAR(255));CREATE TABLE bannhac(idBannhac INTEGER PRIMARY KEY AUTOINCREMENT, tenBannhac VARCHAR(255), idNhacsi INT REFERENCES nhacsi(idNhacsi));"""
js = "global.window=global;require(process.argv[1]);const C=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(JSON.stringify([SQL.mau(),C.map(c=>{const r=SQL.chay(c,SQL.mau());return[r.kq&&r.kq.dong,r.loi,r.bao]})]))"
mau, K = json.loads(subprocess.run(["node", "-e", js, str(G / "sach/sql-nho.js")], input=json.dumps(CAU), capture_output=True, encoding="utf8", check=True).stdout)
sai = 0
for c, (d, loi, bao) in zip(CAU, K):
    db = sqlite3.connect(":memory:")
    db.create_function("like", 2, lambda a, b: None if b is None else bool(__import__("re").fullmatch(__import__("re").escape(a).replace("%", ".*").replace("_", "."), b, __import__("re").I | __import__("re").S)))
    db.executescript(TAO)
    for b, t in mau.items():
        db.executemany(f"INSERT INTO {b} VALUES ({','.join('?' * len(t['cot']))})", t["dong"])
    db.commit(); db.execute("PRAGMA foreign_keys=ON")
    try:
        for x in c.split("; "):
            r = db.execute(x)
        that, l2 = [list(v) for v in r.fetchall()], None
    except sqlite3.Error as e:
        that, l2 = None, str(e)
    if (loi is None) != (l2 is None) or loi is None and [[round(x, 9) if isinstance(x, float) else x for x in r] for r in d or []] != [[round(x, 9) if isinstance(x, float) else x for x in r] for r in that or []]:
        sai += 1
        print("=" * 50, "\n", c, "\n  sách:", d, loi, "\n  thật:", that, l2)
    elif loi:
        print("  lỗi:", loi)
print(f"{len(CAU)} câu lệnh, sai {sai}")
sys.exit(bool(sai))
