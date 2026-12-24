# SGK 3D: Tin học lớp 3–12

Sách 3D chạy ngay trên trình duyệt: lật trang, mô hình mọc lên, chạm vào để học.

**Mở sách:** https://dinhnguyenhnue.github.io/sgk-3d/

![Thư viện quạt sách](anh-bia.jpg)

- 243 bài Tin học lớp 3–12. Mỗi bài đi qua bốn chặng: Đoán, Thử, Chốt, Kiểm tra.
- 37 thí nghiệm Tin học và 27 thí nghiệm Vật lí, cùng các bài mở đầu của chín môn khác.
- Có giọng đọc cho 228 bài, nhạc nền và hiệu ứng, tắt riêng được từng loại.
- Dùng được trên máy tính, điện thoại, bàn phím, và cả khi mất mạng.

Đây là học liệu bổ trợ theo chương trình, không phải sách giáo khoa chính thức.

## Dùng trên lớp

- Mở thẳng một bài: thêm `#tin-hoc/<lớp>.<bài>`, ví dụ `…/sgk-3d/#tin-hoc/6.03`.
- Mở thẳng một thí nghiệm: `#tin-hoc/11.13-tn1`. Sách khác: `#vat-li/2`.
- Dùng khi không có mạng: tải kho này về (Code → Download ZIP), giải nén, nháy đúp `index.html`.

## Cho người phát triển

| Tệp | Việc |
|---|---|
| `index.html` | Máy sách: thư viện, lật trang, âm thanh, kéo thả, mục lục |
| `sach/` | Nội dung và mô hình từng cuốn; `thiet-bi.js` là kho thiết bị dựng theo vật thật |
| `tieng/` | Giọng đọc, mỗi bài một tệp |
| `thu_vien/` | Three.js 0.170 đóng gói sẵn và phông Inter |
| `cong_cu/chay_that.py` | Chạy thật các đoạn Python trong bài, đối chiếu kết quả |
| `cong_cu/xem_do_vat.py`, `cong_cu/xem_canh.py` | Chụp cận cảnh đồ vật, chụp nhiều cảnh thành một tờ ảnh |

Thử toàn bộ (cần Python và Playwright):

```
python -X utf8 kiem_tin.py
python -X utf8 kiem_tra.py
```

Đặt biến `SGK_URL` để thử bản trên mạng thay cho bản trong máy.

`thu_vien/three.js` được đóng gói bằng esbuild (`--bundle --minify --format=iife --global-name=BA_CHIEU`) từ `three` cùng `OrbitControls`, `RoomEnvironment`, `RoundedBoxGeometry`.

## Bản quyền

Nội dung, hình khối, nhân vật, nhạc và giọng đọc thuộc tác giả kho này. Three.js theo giấy phép MIT, phông Inter và Phudu theo SIL Open Font License.
