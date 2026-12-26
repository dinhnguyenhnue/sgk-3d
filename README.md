# SGK 3D: Tin học lớp 3–12

Sách 3D chạy ngay trên trình duyệt: lật trang, mô hình mọc lên, chạm vào để học.

**Mở sách:** https://dinhnguyenhnue.github.io/sgk-3d/

![Thư viện quạt sách](anh-bia.jpg)

- **Tin học tổng hợp**: 14 chương, 121 trang xếp theo chủ đề, từ hệ nhị phân, mạng, bảng tính tới Python, cơ sở dữ liệu, trang web, AI. Cuối mỗi chương có trang ôn tập rút câu hỏi ngẫu nhiên.
- **Tin học lớp 3–12**: 243 bài. Trang trái là bài đọc, bảng tra, chỗ hay nhầm, câu hỏi; trang phải là mô hình chạy từng bước theo giọng đọc.
- 112 đoạn mã trong bài **sửa và chạy lại được ngay**: Python, SQL, HTML, CSS. Mô hình chiếu lại đúng đoạn mã vừa sửa, sai thì giải thích bằng tiếng Việt.
- 27 thí nghiệm Vật lí và 27 trang mở đầu của chín môn khác, có số liệu và biểu đồ sống.
- Có giọng đọc cho 228 bài, nhạc nền và hiệu ứng, tắt riêng được từng loại.
- Dùng được trên máy tính, điện thoại, bàn phím, và cả khi mất mạng.

Đây là học liệu bổ trợ theo chương trình, không phải sách giáo khoa chính thức.

## Dùng trên lớp

- Mở thẳng một bài: thêm `#tin-hoc/<lớp>.<bài>`, ví dụ `…/sgk-3d/#tin-hoc/6.03`.
- Mở thẳng một trang của quyển tổng hợp: `#tong-hop/hub-va-switch`, `#tong-hop/ban-chay-python`. Thí nghiệm đi kèm bài: `#tin-hoc/11.13-tn1`. Sách khác: `#vat-li/2`.
- Ba kiểu nhìn ở góc trên: Đọc chữ, Cả cuốn, Mô hình.
- Bút trình chiếu và bàn phím: mũi tên phải hoặc PageDown đi từng bước, hết bước thì sang phần kế, hết phần thì lật trang; mũi tên trái để lùi; phím cách để dừng; số 1–9 chọn phần; A–D chọn đáp án; Esc mở mục lục.
- Phần kiểm tra xáo đáp án mỗi lần mở và chỉ tính lần chọn đầu tiên. Đúng cả hai câu thì bài được đánh dấu xong.
- Dùng khi không có mạng: tải kho này về (Code → Download ZIP), giải nén, nháy đúp `index.html`.

## Cho người phát triển

| Tệp | Việc |
|---|---|
| `index.html` | Máy sách: thư viện, lật trang, âm thanh, kéo thả, mục lục |
| `sach/trang-doi.js` | Khuôn sách hai trang và máy chạy kịch bản từng bước |
| `sach/bai-hoc.js` | Trang bài học; `canh-bai.js`, `canh-may.js`, `khoi-lenh.js`, `ban-phim.js` dựng cảnh |
| `sach/tong-hop.js`, `tong-hop-2.js` | Lời của quyển Tin học tổng hợp; `trang-canh.js` là khuôn trang chủ đề và ôn tập; `tong-hop-canh.js`, `tong-hop-canh-2.js` là 11 mô hình riêng |
| `sach/ban-chay.js` | Khung sửa và chạy mã; `python-nho.js` chạy Python, `sql-nho.js` chạy SQL, không cần mạng |
| `sach/tin-lab.js`, `chu-them.js`, `so-lieu.js` | Mô hình thí nghiệm, lời đọc và số liệu đi kèm |
| `sach/thiet-bi.js`, `do-vat.js`, `do-vat-2.js`, `man-hinh.js` | Kho đồ vật dựng theo vật thật, màn hình và giấy tờ |
| `tieng/` | Giọng đọc, mỗi bài một tệp; câu thu bổ sung có tên `<bài>-<cảnh>.mp3` |
| `thu_vien/` | Three.js 0.170 đóng gói sẵn và phông Inter |
| `cong_cu/chuyen_kich_ban.py` | Sinh `sach/tin-du-lieu.js` từ kịch bản video và `chu_man_hinh.json` |
| `cong_cu/gop_the.py` | Sinh `sach/tin-the.js`: lời giải thích từng bước, bảng, chỗ hay nhầm, từ `cong_cu/the/*.txt` |
| `cong_cu/chay_that.py` | Chạy thật các đoạn Python trong bài, chụp thật các trang web mẫu |
| `cong_cu/thu_python.py`, `cong_cu/thu_sql.py` | Đối chiếu hai bộ chạy mã trong sách với Python thật và SQLite |
| `cong_cu/xem_canh.py`, `cong_cu/xem_do_vat.py` | Chụp nhiều trang thành một tờ ảnh, chụp cận cảnh đồ vật |

Thử toàn bộ (cần Python và Playwright):

```
python -X utf8 kiem_tra.py            # chạy hết 63 phép thử, khoảng ba phút
python -X utf8 kiem_tra.py lab ma dt  # chỉ chạy vài phần, danh sách phần ở đầu tệp
```

Đặt biến `SGK_URL` để thử bản trên mạng thay cho bản trong máy.

`thu_vien/three.js` được đóng gói bằng esbuild (`--bundle --minify --format=iife --global-name=BA_CHIEU`) từ `three` cùng `OrbitControls`, `RoomEnvironment`, `RoundedBoxGeometry`.

## Bản quyền

Nội dung, hình khối, nhân vật, nhạc và giọng đọc thuộc tác giả kho này. Three.js theo giấy phép MIT, phông Inter và Phudu theo SIL Open Font License.
