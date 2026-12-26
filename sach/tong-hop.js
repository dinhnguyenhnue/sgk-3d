/* Quyển "Tin học tổng hợp": mười bốn chương, chia theo chủ đề, không chia theo lớp. Chương 1–7 ở tệp này, 8–14 ở tong-hop-2.js, mô hình riêng ở tong-hop-canh.js.
   Bốn loại trang:
     {lab: 'tên thí nghiệm'}                     dùng lại mô hình ở tin-lab.js, lời ở chu-them.js
     {ten, mo, phan: [['mã bài/số cảnh', tên mục, lời]…], sau, doan, nho, hoi}   gom cảnh của nhiều bài (trang-canh.js)
     {ten, mo, than, canh, doan, nho, hoi}      mô hình riêng. [[id|chữ]] là chữ chạm được; {doan} là chỗ đặt câu đoán
     {ten, loai, mau, mo, than}                 bàn chạy mã (ban-chay.js). {soan} là chỗ đặt khung soạn
   on: các bài để rút câu ôn tập cuối chương. bai: bài học liên quan, hiện ở cuối trang. */
(()=>{
const B=(h,...r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(d=>`<tr>${d.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
window.BANG_CHU=B;
window.TONG_HOP=[
/* ================= 1 ================= */
{ten:'Dữ liệu và hệ nhị phân',mau:'#cfe3f7',trang:[
{ten:'Thông tin, dữ liệu, vật mang tin',mo:'Trên giấy có đúng một con số: 37. Nó nói với em điều gì? Chưa biết được, cho tới khi em biết con số ấy nằm ở đâu.',phan:[
 ['6.01/1','Nhìn thấy và hiểu ra','<p>Đèn xanh, xe dừng lại: đó là những gì mắt em ghi nhận, gọi là <b>dữ liệu</b>. Kết luận "bây giờ sang đường được" là <b>thông tin</b>, vì nó giúp em quyết định.</p>'],
 ['10.01/3','Một con số, hai ý nghĩa','<p>37 đứng cạnh kí hiệu °C là một người khoẻ mạnh. 37 ở cột sĩ số là một lớp học. Dữ liệu không đổi, <b>ngữ cảnh</b> đổi thì thông tin đổi theo.</p>'],
 ['6.01/5','Thứ chở dữ liệu','<p>Trang vở, bảng tin, USB, thẻ nhớ đều là <b>vật mang tin</b>. Xé tờ giấy thì mất dữ liệu trên giấy, còn điều em đã hiểu vẫn ở trong đầu.</p>']],
 sau:B(['Tình huống','Dữ liệu','Thông tin','Vật mang tin'],['Xem dự báo','khả năng mưa 90%','nên mang áo mưa','màn hình điện thoại'],['Khám bệnh','39,5 °C','bạn ấy đang sốt cao','tờ phiếu khám'],['Cuối học kì','Toán 9, Văn 6','cần học thêm Văn','tệp bảng tính']),
 nho:'Dữ liệu là cái ghi lại được. Thông tin là điều người đọc hiểu ra. Vật mang tin là thứ chứa dữ liệu.',
 hoi:[['Nhiệt kế hiện 39,5 °C, mẹ nói "con sốt cao rồi". Đâu là thông tin?',['39,5 °C','Con đang sốt cao','Chiếc nhiệt kế'],1,'39,5 °C là dữ liệu, nhiệt kế là vật mang tin. Kết luận "sốt cao" mới là thông tin.'],
  ['Chép một bài hát từ USB sang điện thoại thì điều gì thay đổi?',['Dữ liệu','Vật mang tin','Cả hai'],1,'Dãy bit của bài hát giữ nguyên, chỉ đổi nơi chứa nó.']]},
{ten:'Bit, byte và các bậc đơn vị',mo:'Một tấm ảnh chụp bằng điện thoại nặng chừng 3 MB. Chiếc USB 16 GB chứa được bao nhiêu tấm như thế?',phan:[
 ['6.03/1','Bit: câu hỏi có hai đáp án','<p>Mỗi lần chia đôi một dãy, em trả lời một câu "nửa trái hay nửa phải". Câu trả lời đó là 1 <b>bit</b>. Ba câu hỏi đủ chọn đúng một số trong tám số, vì 2 × 2 × 2 = 8.</p>'],
 ['6.03/4','Mỗi bậc gấp 1024 lần','<p>Tám bit gộp thành 1 <b>byte</b>, đủ ghi một chữ cái không dấu. Sau đó mỗi bậc gấp 1024 lần bậc trước. 1024 chính là 2<sup>10</sup>, một số tròn đối với máy tính.</p>'],
 ['6.03/6','Ước lượng cho nhanh','<p>Một trang chữ khoảng vài KB, một tấm ảnh vài MB, một bộ phim vài GB. Nhớ ba mốc này là em đoán được tệp nào gửi qua thư được, tệp nào phải chia sẻ bằng đường dẫn.</p>']],
 sau:B(['Đơn vị','Bằng','Chứa được cỡ'],['1 byte','8 bit','một chữ cái không dấu'],['1 KB','1024 byte','nửa trang chữ không dấu'],['1 MB','1024 KB','một phút nhạc nén'],['1 GB','1024 MB','khoảng 340 tấm ảnh 3 MB'],['1 TB','1024 GB','khoảng 350 nghìn tấm ảnh'])+'<p>Với USB 16 GB: 16 × 1024 : 3, được khoảng 5460 tấm. Thực tế ít hơn một chút, vì nhà sản xuất tính 1 GB là một tỉ byte.</p>',
 nho:'1 byte bằng 8 bit. Từ KB trở lên, mỗi bậc gấp 1024 lần bậc liền trước.',
 hoi:[['Cần ít nhất mấy bit để đánh số 30 bạn trong lớp, mỗi bạn một mã riêng?',['4 bit','5 bit','30 bit'],1,'4 bit chỉ có 16 mã, không đủ. 5 bit có 32 mã, đủ cho 30 bạn.'],['2 GB bằng bao nhiêu MB?',['1000 MB','2000 MB','2048 MB'],2,'2 × 1024 = 2048 MB.']]},
{ten:'Đổi số sang nhị phân',canh:'nhiPhan',mo:'Trên bàn có tám tấm thẻ ghi 128, 64, 32, 16, 8, 4, 2, 1. Lật ngửa những thẻ nào để cộng lại được 77?',bai:['6.03','10.04'],
 than:`<p>Mỗi [[the|tấm thẻ]] là một <b>bit</b>. Ngửa là 1, thẻ được tính. Úp là 0, thẻ không tính. Chạm vào thẻ trên mô hình để tự lật.</p>{doan}<h2>Cách đổi: lấy thẻ lớn trước</h2><p>Nhìn từ thẻ lớn nhất. Thẻ còn vừa thì lấy và trừ đi, thẻ quá lớn thì bỏ qua. Đi tới thẻ 1 là xong. Với 77: lấy 64 còn 13, lấy 8 còn 5, lấy 4 còn 1, lấy 1 còn 0, được <b>01001101</b>.</p><h2>Vì sao các thẻ gấp đôi nhau?</h2><p>Trong số thập phân, mỗi vị trí gấp mười vị trí bên phải nó. Trong hệ nhị phân, gấp mười đổi thành gấp hai. Nhờ vậy mỗi số từ 0 đến 255 có đúng một cách lật thẻ.</p>${B(['Số','Tám thẻ','Cộng lại'],['5','00000101','4 + 1'],['77','01001101','64 + 8 + 4 + 1'],['128','10000000','128'],['255','11111111','tất cả các thẻ'])}<h2>Đếm thêm 1</h2><p>Thẻ 1 đang úp thì lật ngửa. Đang ngửa thì úp lại rồi nhớ sang thẻ bên trái, giống 9 cộng 1 phải nhớ.</p>`,
 doan:{h:'Để được 77, có cần lật thẻ 32 không?',op:['Có','Không'],dung:1,vi:'Lấy 64 rồi chỉ còn 13, nhỏ hơn 32, nên thẻ 32 để úp.',nut:'doi'},
 nho:'Số nhị phân là dãy câu trả lời "có lấy thẻ này không", đi từ thẻ lớn tới thẻ nhỏ.',
 hoi:[['00010100 là số nào?',['20','10','24'],0,'Thẻ 16 và thẻ 4 ngửa: 16 + 4 = 20.'],['Thêm một số 0 vào bên phải số nhị phân 101 thì giá trị thay đổi thế nào?',['Tăng gấp mười','Tăng gấp đôi','Không đổi'],1,'101 là 5, 1010 là 10. Mỗi chữ số dời sang vị trí lớn gấp đôi.']]},
{lab:'Cộng nhị phân'},{lab:'Cổng logic'},
{ten:'Chữ viết thành số',canh:'maChu',mo:'Bạn em gửi một tệp phụ đề, mở ra thấy "Nguyá»…n" thay vì "Nguyễn". Tệp có hỏng không?',bai:['10.03'],
 than:`<p>Máy chỉ lưu số, nên mỗi kí tự phải có một số riêng. Bảng ghép kí tự với số gọi là <b>bảng mã</b>. Gõ một phím là máy tra [[bang|bảng mã]] rồi ghi số tương ứng vào [[o|các ô nhớ]].</p>{doan}<h2>ASCII: 128 kí tự</h2><p>ASCII đủ cho chữ cái tiếng Anh, chữ số và dấu câu. A là 65, a là 97, chữ số 0 là 48. Không có chỗ cho ă, ơ, đ.</p><h2>Unicode và UTF-8</h2><p><b>Unicode</b> đánh số cho kí tự của mọi ngôn ngữ, cả hình mặt cười. <b>UTF-8</b> là cách ghi số đó thành byte: chữ không dấu tốn 1 byte, chữ nhiều dấu tốn 3 byte.</p>${B(['Kí tự','Số trong Unicode','UTF-8'],['A','65','1 byte'],['đ','273','2 byte'],['ễ','7877','3 byte'],['mặt cười','128 512','4 byte'])}<h2>Mở nhầm bảng mã</h2><p>Byte trong tệp vẫn đúng. Phần mềm đọc theo bảng khác nên hiện ra kí tự lạ. Mở lại và chọn UTF-8 là đọc được, đừng gõ lại từ đầu.</p>`,
 doan:{h:'Tệp phụ đề đó có hỏng không?',op:['Hỏng, phải xin lại tệp','Không hỏng, chỉ mở nhầm bảng mã','Do máy thiếu phông chữ'],dung:1,vi:'Các byte vẫn nguyên. Chọn lại UTF-8 là hiện đúng.',nut:'nham'},
 nho:'Mỗi kí tự là một số. Ghi và đọc phải dùng cùng một bảng mã, tốt nhất luôn chọn UTF-8.',
 hoi:[['Chữ "Lớp" lưu bằng UTF-8 chiếm mấy byte? Biết L và p tốn 1 byte, ớ tốn 3 byte.',['3 byte','5 byte','9 byte'],1,'1 + 3 + 1 = 5 byte.'],['Vì sao ASCII không viết được tiếng Việt có dấu?',['Vì chỉ có 128 chỗ, không có chữ như ă, ơ, đ','Vì ASCII chỉ ghi được chữ số','Vì bàn phím không có dấu'],0,'128 mã đã dùng hết cho chữ cái tiếng Anh, chữ số, dấu câu và lệnh điều khiển.']]},
{lab:'Số hóa âm thanh'},{lab:'Màu và điểm ảnh'},
{on:['3.01','3.02','6.01','6.02','6.03','8.02','9.02','10.01','10.03','10.04','10.05','10.06']}]},
/* ================= 2 ================= */
{ten:'Bên trong máy tính',mau:'#d9ddf5',trang:[
{lab:'Bên trong máy tính'},
{ten:'Một lệnh đi qua CPU',canh:'cpu',mo:'Em bấm nút tính 5 + 3 và thấy số 8 hiện ra ngay. Trong một phần tỉ giây đó, CPU đã làm những việc gì?',bai:['6.02','11.04'],
 than:`<p>Chương trình là một dãy lệnh nằm sẵn trong [[ram|RAM]]. CPU lấy từng lệnh về, đọc hiểu rồi làm, hết lệnh này sang lệnh khác.</p>{doan}<h2>Ba nhịp lặp lại mãi</h2>${B(['Nhịp','CPU làm gì'],['Nạp','lấy lệnh ở ô mà [[dem|bộ đếm lệnh]] đang chỉ'],['Giải mã','[[dk|khối điều khiển]] xem đó là lệnh gì, cần dữ liệu nào'],['Thực hiện','[[alu|khối tính toán]] cộng, so sánh, hoặc dữ liệu được chép đi'])}<h2>Thanh ghi và RAM</h2><p>[[tg|Thanh ghi]] nằm ngay trong CPU, chỉ giữ được vài số nhưng lấy ra tức thì. RAM lớn hơn nhiều mà ở xa, nên CPU chép số vào thanh ghi trước khi tính.</p><h2>GHz là gì?</h2><p>CPU 3 GHz có 3 tỉ nhịp mỗi giây. Nhiều nhân thì nhiều dãy lệnh chạy cùng lúc, như thêm người cùng làm.</p>`,
 doan:{h:'Để cộng 5 và 3 đang nằm trong RAM, CPU làm gì trước?',op:['Cộng ngay trong RAM','Chép hai số vào thanh ghi','Ghi kết quả ra màn hình'],dung:1,vi:'Khối tính toán chỉ làm việc với số đã nằm trong thanh ghi.',nut:'chay'},
 nho:'CPU lặp ba nhịp: nạp lệnh, giải mã, thực hiện. Số phải vào thanh ghi rồi mới tính được.',
 hoi:[['Bộ đếm lệnh dùng để làm gì?',['Nhớ lệnh kế tiếp nằm ở ô nào','Đếm số lần em bấm chuột','Cộng hai số'],0,'Sau mỗi lệnh, bộ đếm tăng thêm 1 để chỉ sang lệnh kế.'],['Vì sao CPU không tính thẳng trên ổ đĩa?',['Vì ổ đĩa chậm hơn RAM và thanh ghi rất nhiều','Vì ổ đĩa không chứa được số','Vì ổ đĩa chỉ đọc được một lần'],0,'Dữ liệu đi từ ổ đĩa lên RAM rồi vào thanh ghi, càng gần CPU càng nhanh.']]},
{ten:'RAM, ROM và ổ đĩa',mo:'Đang gõ dở bài thì mất điện. Phần đã bấm lưu còn nguyên, phần vừa gõ biến mất. Vì sao?',phan:[
 ['11.04/2','Hai loại bộ nhớ trong','<p><b>RAM</b> giữ chương trình đang chạy và bài em đang gõ, mất điện là trống trơn. <b>ROM</b> giữ sẵn đoạn lệnh khởi động, tắt máy vẫn còn. Bấm lưu là chép từ RAM xuống ổ đĩa.</p>'],
 ['11.02/3','Ổ đĩa cứng bị phân mảnh','<p>Ổ đĩa quay ghi tệp vào những chỗ còn trống, nên một tệp lớn có thể nằm rải rác. Đầu đọc phải chạy qua lại, máy chậm đi. Hợp mảnh là xếp các mảnh lại cạnh nhau.</p>'],
 ['11.02/6','Ổ SSD thì khác','<p>SSD lưu bằng chip nhớ, không có đầu đọc nên lấy chỗ nào cũng nhanh như nhau. Hợp mảnh chỉ làm chip mòn thêm.</p>']],
 sau:B(['Nơi chứa','Tắt máy','Tốc độ','Dùng để'],['Thanh ghi','mất','nhanh nhất','giữ số đang tính'],['RAM','mất','rất nhanh','chương trình đang mở'],['Ổ SSD','còn','nhanh','hệ điều hành, phần mềm, tệp'],['Ổ đĩa quay','còn','chậm hơn SSD nhiều lần','kho phim, ảnh, bản sao lưu']),
 nho:'RAM làm việc nhanh nhưng quên khi tắt máy. Ổ đĩa chậm hơn nhưng nhớ lâu. Muốn giữ thì phải lưu.',
 hoi:[['Máy đang mở 30 thẻ trình duyệt thì chậm hẳn. Thứ gì đang thiếu?',['RAM','ROM','Dung lượng USB'],0,'Mỗi thẻ chiếm một phần RAM. Hết RAM, máy phải mượn tạm ổ đĩa nên chậm.'],['Ổ nào nên chạy hợp mảnh định kì?',['Ổ SSD','Ổ đĩa quay','Cả hai'],1,'Chỉ ổ đĩa quay mới có đầu đọc phải di chuyển.']]},
{ten:'Thiết bị vào, thiết bị ra',mo:'Tai nghe có micro là thiết bị vào hay thiết bị ra? Câu trả lời tuỳ em đang nghe hay đang nói.',phan:[
 ['7.01/1','Dữ liệu đi một vòng','<p>Dữ liệu vào bằng bàn phím, chuột, micro. Bộ xử lí làm việc cùng bộ nhớ. Kết quả ra bằng màn hình, loa, máy in. Thiếu khâu nào thì vòng này đứt ở đó.</p>'],
 ['7.01/4','Vừa vào vừa ra','<p>Màn hình cảm ứng nhận chạm và hiện hình. Muốn phân loại, hãy hỏi: lúc này dữ liệu đang đi <b>vào</b> máy hay đi <b>ra</b>?</p>'],
 ['11.05/4','Cắm vào cổng nào?','<p>HDMI chở cả hình lẫn tiếng, VGA chỉ chở hình. Chiếu phim qua VGA mà không có tiếng thì máy không hỏng, hãy nối loa bằng dây khác. Cổng USB-C trên nhiều máy mới gánh cả sạc, dữ liệu và hình.</p>']],
 sau:B(['Thiết bị','Vào','Ra'],['Bàn phím, chuột, máy quét','có','không'],['Màn hình thường, loa, máy in','không','có'],['Màn hình cảm ứng, USB, tai nghe có micro','có','có']),
 nho:'Thiết bị vào đưa dữ liệu vào máy, thiết bị ra đưa kết quả tới người. Có thiết bị làm cả hai.',
 hoi:[['Máy quét mã vạch ở siêu thị là thiết bị gì?',['Thiết bị vào','Thiết bị ra','Cả hai'],0,'Nó đọc mã rồi đưa số vào máy tính tiền.'],['Nối máy tính với ti vi bằng cáp VGA, hình có mà tiếng không. Nguyên nhân là gì?',['Cáp VGA không truyền âm thanh','Ti vi hết pin','Máy tính thiếu RAM'],0,'VGA chỉ chở hình. Dùng HDMI hoặc nối thêm dây âm thanh.']]},
{lab:'Hệ điều hành'},{lab:'Cây thư mục'},{lab:'Gõ phím'},{lab:'Kéo thả'},
{ten:'Tắt máy và rút USB',mo:'Chép xong phim vào USB, bạn em rút ngay rồi chạy. Về nhà mở ra thì tệp bị lỗi.',phan:[
 ['3.04/5','Tắt máy cho đúng','<p>Khi chọn Shut down, hệ điều hành đóng từng phần mềm, ghi nốt dữ liệu còn trong RAM rồi mới ngắt điện.</p>'],
 ['3.04/6','Rút phích cắm thì sao?','<p>Dữ liệu chưa kịp ghi sẽ mất, tệp hệ thống có thể ghi dở. Lần bật sau máy phải kiểm tra lại ổ đĩa, có khi không khởi động được.</p>'],
 ['7.01/6','USB cũng vậy','<p>Thanh tiến trình chạy hết chưa chắc dữ liệu đã nằm trong USB, vì máy còn giữ tạm một phần trong RAM. Nháy vào biểu tượng USB, chọn Eject, chờ dòng thông báo rồi mới rút.</p>']],
 sau:'<h2>Khi máy treo</h2><ol><li>Chờ khoảng một phút, đừng bấm liên tục.</li><li>Nhấn Ctrl + Shift + Esc, đóng phần mềm không phản hồi.</li><li>Vẫn không được thì giữ nút nguồn chừng 5 giây. Đây là cách cuối cùng.</li></ol>',
 nho:'Máy cần vài giây để ghi nốt dữ liệu. Tắt bằng Shut down, rút USB sau khi chọn Eject.',
 hoi:[['Vì sao phải chọn Eject trước khi rút USB?',['Để máy ghi nốt phần dữ liệu còn giữ tạm','Để USB nguội bớt','Để xoá virus'],0,'Eject buộc máy ghi hết dữ liệu xuống USB rồi mới báo rút được.'],['Máy tính treo cứng. Việc nào nên thử sau cùng?',['Giữ nút nguồn 5 giây','Chờ một phút','Mở Task Manager'],0,'Giữ nút nguồn cắt điện đột ngột, dễ mất dữ liệu, nên chỉ dùng khi không còn cách khác.']]},
{ten:'Từ bàn tính tới điện thoại',mo:'Chiếc máy tính điện tử đầu tiên nặng 27 tấn và chiếm cả căn phòng. Điều gì khiến nó nhỏ lại thành chiếc điện thoại?',phan:[
 ['8.01/2','Tính bằng bánh răng','<p>Bàn tính giúp con người nhớ số, nhưng người dùng vẫn phải tự tính. Máy Pascaline năm 1642 dùng bánh răng để tự nhớ sang hàng chục. Từ năm 1834, Babbage đã nghĩ tới chiếc máy chạy theo chương trình.</p>'],
 ['8.01/3','Linh kiện nhỏ dần','<p>Mỗi thế hệ máy tính ứng với một loại linh kiện: đèn điện tử, bóng bán dẫn, mạch tích hợp, bộ vi xử lí. Linh kiện nhỏ đi thì máy vừa nhanh hơn, vừa bớt nóng và rẻ hơn.</p>'],
 ['8.01/4','So ENIAC với điện thoại','<p>ENIAC làm khoảng 5000 phép cộng mỗi giây. Điện thoại ngày nay làm hàng tỉ phép, lại chạy bằng pin.</p>']],
 nho:'Máy tính nhỏ lại vì linh kiện nhỏ lại. Còn ý tưởng chạy theo chương trình đã có từ gần hai trăm năm trước.',
 hoi:[['Pascaline khác bàn tính ở điểm nào?',['Tự nhớ sang hàng tiếp theo bằng bánh răng','Chạy bằng điện','Có màn hình'],0,'Bánh răng hàng đơn vị quay hết vòng thì đẩy bánh răng hàng chục.'],['Linh kiện nào thay đèn điện tử để máy tính nhỏ và ít hỏng hơn?',['Bóng bán dẫn','Bánh răng','Băng từ'],0,'Bóng bán dẫn nhỏ, ít nóng và bền hơn đèn điện tử.']]},
{on:['3.03','3.04','3.07','3.08','4.01','4.05','5.04','7.01','7.02','7.03','8.01','9.01','10.02','11.01','11.02','11.04','11.05']}]},
/* ================= 3 ================= */
{ten:'Mạng và Internet',mau:'#c9d2f3',trang:[
{ten:'Từ phòng máy ra Internet',mo:'Hai máy trong phòng Tin học chép bài cho nhau được dù cả trường đang mất Internet. Vậy mạng và Internet khác nhau thế nào?',phan:[
 ['10.08/1','Mạng của mình, mạng của thế giới','<p><b>LAN</b> nối các máy trong một nhà, một trường, có người quản lí. <b>Internet</b> nối vô số mạng như vậy lại với nhau, không ai làm chủ toàn bộ.</p>'],
 ['10.08/2','Cửa ra là bộ định tuyến','<p>Dữ liệu đi từ máy em tới switch hoặc Wi-Fi, qua <b>router</b>, rồi tới nhà cung cấp dịch vụ. Router là cửa duy nhất. Cửa hỏng thì trong phòng vẫn chép bài được, chỉ không ra ngoài được.</p>'],
 ['6.06/2','Internet không phải là Web','<p>Internet là đường, Web là một loại xe chạy trên đường. Thư điện tử, gọi video, trò chơi trực tuyến cũng chạy trên con đường đó mà không cần trang web.</p>']],
 sau:B(['Loại mạng','Phạm vi','Ví dụ'],['PAN','vài mét quanh người','điện thoại với tai nghe Bluetooth'],['LAN','một nhà, một trường','phòng Tin học'],['WAN','nhiều thành phố, nhiều nước','mạng nối các chi nhánh ngân hàng'],['Internet','toàn cầu','nối mọi mạng kể trên']),
 doan:{h:'Cả trường mất Internet. Máy A có chép tệp cho máy B cùng phòng được không?',op:['Được','Không được'],dung:0,vi:'Hai máy nói chuyện qua switch trong phòng, không cần ra khỏi router.',nut:'1'},
 nho:'Mạng là các thiết bị nối với nhau. Internet là mạng của các mạng. Router là cửa từ mạng nhà ra Internet.',
 hoi:[['Thiết bị nào nối mạng trong nhà với nhà cung cấp dịch vụ?',['Router','Máy in','Loa'],0,'Mọi dữ liệu ra vào Internet đều đi qua router.'],['Câu nào đúng?',['Web là một dịch vụ chạy trên Internet','Internet là một trang web','Web có trước Internet'],0,'Tiền thân của Internet có từ năm 1969, còn Web ra đời khoảng 1989 đến 1991.']]},
{ten:'Hub và switch',canh:'hub',bai:['6.04','10.08','12.22k'],
  mo:'Bốn máy trong phòng Tin học cùng cắm vào một chiếc hộp. An gửi bài cho Chi. Bình và Dũng có nhận được bài đó không?',
  than:`<p>Muốn nối nhiều máy tính bằng cáp, ta cắm chúng vào một hộp có nhiều cổng. Hộp đó có thể là [[hub|hub]] hoặc [[switch|switch]]. Nhìn ngoài hai loại gần giống nhau, chỉ khác ở cách chuyển dữ liệu.</p>
<h2>Mỗi máy có một địa chỉ</h2><p>Trong mạng cục bộ, dữ liệu đi thành từng <b>khung</b>, giống như từng phong bì. Trên khung ghi <b>địa chỉ MAC</b> của máy gửi và máy nhận. Địa chỉ này do nhà sản xuất đặt sẵn cho từng thiết bị kết nối mạng.</p>
<h2>Hai cách chuyển khung</h2><table><tr><th></th><th>Hub</th><th>Switch</th></tr>
<tr><td>Khi nhận khung</td><td>phát ra mọi cổng còn lại</td><td>chuyển ra đúng cổng của máy nhận</td></tr>
<tr><td>Ghi nhớ máy</td><td>không</td><td>có, trong [[mac|bảng địa chỉ MAC]]</td></tr>
<tr><td>Hai máy cùng gửi</td><td>hai khung va nhau, phải gửi lại</td><td>mỗi khung đi một đường</td></tr>
<tr><td>Máy thấy dữ liệu</td><td>mọi máy cắm vào hub</td><td>thường chỉ máy nhận</td></tr></table>
{doan}
<h2>Dùng loại nào?</h2><p>Switch chạy nhanh hơn khi nhiều máy cùng làm việc và ít để lộ dữ liệu cho máy khác, nên ngày nay gần như thay thế hẳn hub. Khi mất mạng, hãy nhìn đèn cổng trước: đèn tắt nghĩa là cáp hoặc máy ở đầu kia có vấn đề.</p>`,
  doan:{h:'Switch vừa cắm điện, bảng địa chỉ còn trống. A gửi cho C thì switch làm gì?',op:['Phát ra mọi cổng còn lại, giống như hub','Không gửi, vì chưa biết C ở đâu','Chọn đại một cổng để gửi'],dung:0,vi:'Chưa biết C ở cổng nào thì switch phải phát ra tất cả. Nhờ đọc địa chỉ máy gửi, nó học dần, nên chỉ những lần đầu mới phải làm vậy.',nut:'moi'},
  nho:'Hub chép dữ liệu ra mọi cổng. Switch nhớ máy nào ở cổng nào nên gửi đúng chỗ, chỉ phát ra tất cả khi chưa biết địa chỉ nhận.',
  hoi:[['Ba máy A, B, C cắm vào một hub. A gửi cho B. Máy nào nhận được khung?',['Chỉ B','B và C','Cả A, B và C'],1,'Hub phát ra mọi cổng trừ cổng vừa nhận. C cũng nhận khung, thấy không phải của mình thì bỏ đi.'],
   ['Switch dựa vào đâu để ghi "máy A ở cổng 1"?',['Địa chỉ máy gửi trên khung đi vào cổng 1','Màu của sợi cáp cắm ở cổng 1','Người quản trị luôn phải gõ tay'],0,'Khung nào đi vào cũng mang địa chỉ máy gửi, switch chép lại kèm số cổng.']]},
{ten:'Lắp mạng ở nhà',canh:'mangNha',mo:'Nhà em mất Internet nhưng máy in không dây vẫn in được. Vì sao?',bai:['6.04','10.08','12.03'],
 than:`<p>Đường vào nhà đi qua ba món: [[quang|cáp quang]], [[modem|modem]] và [[router|router Wi-Fi]]. Nhiều nhà được nhà mạng lắp sẵn một hộp gộp cả modem và router.</p>{doan}<h2>Mỗi món một việc</h2>${B(['Món','Việc','Hỏng thì sao'],['Modem','đổi tín hiệu của nhà mạng thành dữ liệu máy hiểu','mất Internet, mạng trong nhà vẫn chạy'],['Router','cấp địa chỉ, chỉ đường trong nhà và ra ngoài','mất cả hai'],['Bộ phát Wi-Fi','thay dây bằng sóng','máy cắm dây vẫn chạy'])}<h2>Đặt router ở đâu?</h2><p>Đặt chỗ cao, giữa nhà, tránh tủ sắt và lò vi sóng. Mỗi bức tường gạch làm sóng yếu đi rõ rệt. Băng tần 2,4 GHz đi xa hơn, băng tần 5 GHz nhanh hơn nhưng khó xuyên tường.</p><h2>Mất mạng thì kiểm tra theo thứ tự</h2><ol><li>Đèn modem: báo đỏ là đường bên ngoài có vấn đề.</li><li>Đèn router: tắt thì cắm lại nguồn.</li><li>Chỉ một máy mất mạng thì lỗi ở chính máy đó.</li></ol>`,
 doan:{h:'Rút cáp quang khỏi modem. Điều gì vẫn làm được?',op:['Xem phim trực tuyến','In bài qua Wi-Fi','Gửi thư điện tử'],dung:1,vi:'Lệnh in đi từ máy tính qua router tới máy in, không ra khỏi nhà.',nut:'rut'},
 nho:'Modem nối nhà với nhà mạng. Router chỉ đường trong nhà và ra ngoài. Mất Internet không có nghĩa là mất mạng trong nhà.',
 hoi:[['Điện thoại đầy vạch Wi-Fi mà không vào được trang web nào. Chỗ hỏng có thể nằm ở đâu?',['Từ router ra ngoài Internet','Màn hình điện thoại','Máy in'],0,'Vạch Wi-Fi chỉ đo sóng từ điện thoại tới router, không nói gì về đường ra Internet.'],['Phòng ngủ sóng yếu. Cách nào hợp lí nhất?',['Dời router ra giữa nhà hoặc thêm bộ phát','Mua điện thoại to hơn','Đổi mật khẩu Wi-Fi'],0,'Sóng yếu vì xa và nhiều tường. Rút ngắn khoảng cách thì sóng mạnh lên.']]},
{lab:'Giao thức TCP/IP'},{lab:'Tên miền và DNS'},
{ten:'Cáp hay sóng',mo:'Cùng một gói mạng, máy cắm dây chơi trò chơi mượt, máy dùng Wi-Fi thỉnh thoảng khựng lại.',phan:[
 ['12.23k/1','Cáp đồng và cáp quang','<p>Cáp xoắn rẻ, dễ đi dây, dùng tốt trong khoảng 100 m. Cáp quang truyền bằng ánh sáng, đi hàng chục kilômét mà ít suy giảm, nên dùng cho đường trục và nối tới nhà.</p>'],
 ['12.23k/2','Ba loại sóng','<p>Wi-Fi phủ vài chục mét. Mạng di động phủ vài kilômét quanh một trạm. Vệ tinh phủ cả vùng biển, vùng núi, đổi lại tín hiệu đi xa nên tới trễ hơn.</p>'],
 ['12.23k/3','Ba con số để so','<p><b>Băng thông</b> giống số làn xe: nhiều làn thì mỗi giây chở được nhiều. <b>Độ trễ</b> giống quãng đường: xa thì lâu tới. <b>Tỉ lệ lỗi</b> cao thì phải gửi lại.</p>']],
 sau:B(['Việc cần làm','Con số quan trọng nhất'],['Tải phim nặng','băng thông'],['Trò chơi đối kháng, gọi video','độ trễ thấp'],['Gửi hồ sơ quan trọng','ít lỗi, có kiểm tra lại']),
 nho:'Băng thông cho biết mỗi giây chở được bao nhiêu, độ trễ cho biết bao lâu thì tới. Hai con số này khác nhau.',
 hoi:[['Gọi video thấy tiếng tới chậm nửa giây dù tải tệp rất nhanh. Con số nào đang xấu?',['Băng thông','Độ trễ','Dung lượng ổ đĩa'],1,'Tải nhanh là băng thông tốt. Tới chậm là độ trễ cao.'],['Nối hai toà nhà cách nhau 2 km, nên dùng gì?',['Cáp xoắn','Cáp quang','Cáp HDMI'],1,'Cáp xoắn chỉ dùng tốt trong khoảng 100 m.']]},
{ten:'Địa chỉ trong mạng',mo:'Ngoài phong bì phải ghi địa chỉ. Gói tin trong mạng cũng vậy, và nó mang tới hai loại địa chỉ.',phan:[
 ['12.04/5','Địa chỉ MAC và địa chỉ IP','<p><b>MAC</b> gắn với phần cứng, giống số khung xe. <b>IP</b> do mạng cấp, giống địa chỉ nhà: chuyển nhà thì đổi.</p>'],
 ['12.24k/3','Ai cần địa chỉ cố định?','<p>Máy in, máy chủ nên có địa chỉ <b>tĩnh</b> để máy khác luôn tìm thấy. Máy học sinh nhận địa chỉ tự động từ dịch vụ <b>DHCP</b> trong router, đỡ phải gõ tay từng máy.</p>'],
 ['12.24k/4','Hai máy trùng địa chỉ','<p>Mạng không biết đưa gói tin cho ai, nên cả hai máy chập chờn rồi mất kết nối. Cách chữa: để DHCP cấp, hoặc ghi sổ những địa chỉ đã dùng.</p>']],
 sau:B(['','IPv4','IPv6'],['Độ dài','32 bit','128 bit'],['Ví dụ','192.168.1.20','2001:db8::20'],['Số địa chỉ','khoảng 4,3 tỉ','nhiều hơn 10<sup>38</sup>']),
 nho:'MAC đi theo thiết bị, IP đi theo mạng. Trong một mạng, hai máy không được trùng IP.',
 hoi:[['Mang máy tính xách tay từ nhà tới trường, địa chỉ nào thay đổi?',['Địa chỉ MAC','Địa chỉ IP','Cả hai'],1,'Mạng mới cấp IP mới, còn MAC gắn với phần cứng.'],['Vì sao cần IPv6?',['Vì 4,3 tỉ địa chỉ IPv4 không đủ cho mọi thiết bị','Vì IPv4 không gửi được ảnh','Vì IPv6 ngắn hơn'],0,'Điện thoại, ti vi, cảm biến đều cần địa chỉ, nên IPv4 đã cạn.']]},
{ten:'Tìm kiếm cho trúng',mo:'Gõ "vua" ra hàng triệu kết quả, từ vua bếp tới vua cờ. Thêm vài từ nữa là ra đúng thứ em cần.',phan:[
 ['4.04/5','Chọn từ khoá','<p>Từ khoá tốt là những từ <b>chắc chắn có mặt</b> trong trang em muốn tìm. Đừng gõ cả câu hỏi dài, hãy giữ lại các từ mang nghĩa.</p>'],
 ['6.07/4','Thu hẹp kết quả','<p>Dấu ngoặc kép bắt máy tìm đúng cả cụm. Bộ lọc giữ lại riêng ảnh, video hoặc tin mới trong tuần.</p>'],
 ['11.07/4','Lệnh lọc trong ô tìm kiếm','<p><code>filetype:pdf</code> chỉ lấy tệp PDF, <code>site:edu.vn</code> chỉ lấy trang có đuôi edu.vn, dấu trừ đứng sát một từ để loại từ đó.</p>']],
 sau:B(['Muốn','Gõ'],['đúng cả cụm','"cây tre Việt Nam"'],['chỉ trang giáo dục','vua Hùng site:edu.vn'],['bỏ một nghĩa khác','chuột đồng -"máy tính"'],['tài liệu in được','đề thi Tin học 11 filetype:pdf'])+'<h2>Đọc trước khi nháy</h2><p>Nhìn tên miền và đoạn trích dưới mỗi kết quả. Dòng có chữ "Được tài trợ" là quảng cáo, không phải kết quả đúng nhất.</p>',
 nho:'Chọn từ khoá ngắn, đúng ý, rồi thu hẹp bằng ngoặc kép, bộ lọc và các lệnh site, filetype.',
 hoi:[['Muốn tìm nguyên văn một câu thơ, em nên làm gì?',['Đặt câu thơ trong ngoặc kép','Gõ từng chữ cái cách nhau','Chỉ gõ tên bài thơ'],0,'Ngoặc kép yêu cầu máy tìm đúng cả cụm theo thứ tự.'],['Từ khoá nào tốt nhất để biết cá voi xanh nặng bao nhiêu?',['cá','cá voi xanh cân nặng','Em muốn biết con cá voi màu xanh nó nặng bao nhiêu ạ'],1,'Ngắn, đủ ý, và là những từ chắc chắn có trong trang cần tìm.']]},
{ten:'Thư điện tử',mo:'Em gửi thư cho thầy mà chờ mãi không thấy trả lời. Hoá ra địa chỉ gõ thiếu một dấu chấm.',phan:[
 ['6.08/3','Địa chỉ gồm ba phần','<p>Phần trước @ là tên hộp thư, phần sau là nơi giữ hộp thư. Sai một kí tự là thư tới người khác hoặc bị trả lại.</p>'],
 ['6.08/5','Soạn một lá thư tử tế','<p>Dòng <b>tiêu đề</b> nói ngay việc cần: "Nộp bài Tin học tuần 5, An lớp 6A". Mở đầu có lời chào, cuối thư kí tên. Nhắc tới tệp đính kèm thì xem đã đính kèm chưa.</p>'],
 ['6.08/2','Được gì, coi chừng gì','<p>Thư tới nơi trong vài giây, gửi được nhiều người, giữ lại làm bằng chứng. Đổi lại có thư rác và thư lừa, nên đừng mở tệp lạ.</p>']],
 sau:B(['Ô','Ai nhìn thấy','Dùng khi'],['To','mọi người nhận','người cần làm việc này'],['Cc','mọi người nhận','người cần biết'],['Bcc','chỉ người gửi','gửi cho nhiều người không quen nhau']),
 nho:'Kiểm tra địa chỉ, viết tiêu đề rõ việc, có lời chào và tên mình. Dùng Bcc khi gửi cho nhiều người lạ nhau.',
 hoi:[['Gửi thông báo cho 40 phụ huynh mà không lộ địa chỉ của nhau, điền vào ô nào?',['To','Cc','Bcc'],2,'Địa chỉ trong ô Bcc chỉ người gửi nhìn thấy.'],['Tiêu đề nào giúp người nhận xử lí nhanh nhất?',['Hi','Nộp bài Tin học tuần 5, An lớp 6A','Để trống'],1,'Đọc tiêu đề là biết thư của ai, về việc gì.']]},
{on:['3.06','4.03','4.04','5.02','5.03','6.04','6.05','6.06','6.07','6.08','7.04','10.08','11.06','11.07','12.03','12.04','12.23k','12.24k']}]},
/* ================= 4 ================= */
{ten:'An toàn và ứng xử số',mau:'#f9d3cc',trang:[
{ten:'Mật khẩu mạnh, mật khẩu yếu',canh:'matKhau',mo:'Máy dò mật khẩu thử được mười tỉ lần mỗi giây. Mật khẩu của em đứng vững được bao lâu?',bai:['3.10','6.09','10.09'],
 than:`<p>Kẻ gian không ngồi gõ tay. Chúng lấy [[so|danh sách mật khẩu hay gặp]] thử trước, sau đó [[may|máy dò]] mới thử lần lượt mọi cách ghép.</p>{doan}<h2>Vì sao dài quan trọng hơn rối?</h2><p>Thêm một kí tự là nhân số cách ghép lên hàng chục lần. Chữ thường có 26 kí tự. Thêm chữ hoa, chữ số và kí hiệu thì được khoảng 94.</p>${B(['Mật khẩu','Số cách ghép','Máy dò mất'],['123456, matkhau','có trong danh sách','chưa tới 1 giây'],['8 chữ thường ngẫu nhiên','khoảng 209 tỉ','21 giây'],['8 kí tự đủ loại','khoảng 6 triệu tỉ','7 ngày'],['12 kí tự đủ loại','khoảng 5 × 10<sup>23</sup>','1,5 triệu năm'],['6 từ ngẫu nhiên ghép lại','khoảng 2 × 10<sup>23</sup>','700 nghìn năm'])}<h2>Ba thói quen</h2><ol><li>Mỗi tài khoản một mật khẩu. Một trang bị lộ thì các trang khác vẫn an toàn.</li><li>Bật xác minh hai bước: biết mật khẩu vẫn cần mã trên điện thoại của em.</li><li>Dùng trình quản lí mật khẩu thay vì ghi ra giấy dán trên màn hình.</li></ol>`,
 doan:{h:'Mật khẩu nào lâu bị dò ra nhất?',op:['Ha@2014 (tên và năm sinh)','8 kí tự ngẫu nhiên đủ loại','Sáu từ ngẫu nhiên ghép lại'],dung:2,vi:'Sáu từ ngẫu nhiên có khoảng 2 × 10²³ cách ghép, máy dò mất hàng trăm nghìn năm.',nut:'sau'},
 nho:'Mật khẩu mạnh là mật khẩu dài và không đoán được. Mỗi tài khoản dùng một mật khẩu riêng, bật thêm xác minh hai bước.',
 hoi:[['Vì sao "matkhau123" bị dò ra gần như ngay lập tức?',['Vì nằm trong danh sách mật khẩu hay gặp','Vì có chữ số','Vì quá dài'],0,'Máy dò thử danh sách này đầu tiên, chưa cần ghép thử.'],['Bạn em dùng một mật khẩu rất mạnh cho mọi tài khoản. Nguy hiểm ở đâu?',['Một trang bị lộ là lộ hết','Mật khẩu mạnh dễ quên','Không có gì nguy hiểm'],0,'Kẻ gian lấy mật khẩu lộ ở một trang rồi thử trên các trang khác.']]},
{ten:'Tin nhắn lừa đảo',canh:'luaDao',mo:'"Tài khoản của bạn sẽ bị khoá sau 30 phút. Bấm vào đây để xác minh." Em nên làm gì trước tiên?',bai:['11.09','10.09','9.04'],
 than:`<p>Tin lừa đảo không tấn công máy, nó tấn công sự vội vàng của người đọc. Hãy tìm dấu hiệu trên [[tin|tin nhắn]] trong mô hình.</p>{doan}<h2>Năm dấu hiệu</h2>${B(['Dấu hiệu','Ví dụ'],['Người gửi lạ, hoặc gần giống thật','số lạ xưng là ngân hàng'],['Gây vội, gây sợ','"khoá sau 30 phút"'],['Đường dẫn sai tên miền','xacminh.top'],['Đòi mật khẩu, mã OTP','"gửi lại mã vừa nhận"'],['Quà quá lớn','"bạn trúng xe máy"'])}<h2>Đọc tên miền từ phải sang trái</h2><p>Với địa chỉ <code>nganhang.vn.xacminh.top</code>, phần quyết định là <b>xacminh.top</b> ở cuối. Phần đứng trước ai cũng đặt được.</p><h2>Lỡ bấm rồi thì sao?</h2><ol><li>Ngắt mạng, đừng điền gì thêm.</li><li>Đổi mật khẩu trên một máy khác.</li><li>Gọi ngân hàng theo số in sau thẻ và báo người lớn.</li></ol>`,
 doan:{h:'Nhận được tin nhắn như trên, việc nào an toàn nhất?',op:['Bấm vào xem thử rồi thoát ra','Tự mở ứng dụng ngân hàng, hoặc gọi số in sau thẻ','Nhắn lại hỏi cho chắc'],dung:1,vi:'Kiểm tra bằng một đường khác, do em tự mở. Đừng dùng đường dẫn hay số máy trong chính tin nhắn đó.',nut:'dung'},
 nho:'Tin nào vừa giục vừa đòi mật khẩu hoặc mã OTP thì coi là lừa đảo. Kiểm tra bằng con đường do mình tự mở.',
 hoi:[['Trường em dùng tên miền truongem.edu.vn. Trang nào thật sự thuộc về trường?',['truongem.edu.vn.dangki.xyz','tuyensinh.truongem.edu.vn','truongem-edu.vn'],1,'Phần cuối là truongem.edu.vn. Hai địa chỉ còn lại kết thúc bằng tên miền khác.'],['Có người xưng là nhân viên ngân hàng xin mã OTP em vừa nhận. Vì sao không được đưa?',['Mã OTP là bước cuối để xác nhận giao dịch','Mã OTP chỉ dùng được ban đêm','Đưa mã thì điện thoại hết pin'],0,'Ngân hàng không hỏi mã OTP. Ai có mã là xác nhận được giao dịch thay em.']]},
{ten:'Virus, worm và trojan',mo:'Cả phòng máy nhiễm mã độc chỉ sau một đêm, dù không ai mở tệp nào. Loại nào làm được việc đó?',phan:[
 ['10.09/3','Ba cách vào máy','<p><b>Virus</b> bám vào một tệp, chờ người mở. <b>Worm</b> tự bò từ máy này sang máy khác qua lỗ hổng, không cần ai mở. <b>Trojan</b> giả làm phần mềm có ích để được mời vào.</p>'],
 ['10.09/5','Bốn thói quen','<p>Phần lớn mã độc vào máy vì người dùng mở cửa. Riêng worm thì tự tìm lỗ hổng, nên phải cập nhật hệ điều hành để vá.</p>'],
 ['7.03/6','Tấm lưới cuối cùng','<p>Mã độc tống tiền khoá hết tệp rồi đòi chuộc. Có bản sao để ở nơi khác thì chỉ cần cài lại máy và chép về.</p>']],
 sau:B(['Loại','Cần người mở?','Đường vào','Cách chặn'],['Virus','có','tệp đính kèm, USB','không mở tệp lạ, quét USB'],['Worm','không','lỗ hổng chưa vá','cập nhật, tường lửa'],['Trojan','có','phần mềm bẻ khoá, trò chơi lạ','chỉ tải từ trang chính thức']),
 doan:{h:'Loại nào lây sang máy khác mà không cần ai mở tệp?',op:['Virus','Worm','Trojan'],dung:1,vi:'Worm tự lây qua lỗ hổng của hệ điều hành hay phần mềm.',nut:'0'},
 nho:'Cập nhật để chặn worm, không mở tệp lạ để chặn virus, chỉ cài phần mềm chính thức để chặn trojan, và luôn có bản sao lưu.',
 hoi:[['Trò chơi bẻ khoá chạy tốt nhưng lén gửi mật khẩu đi. Đó là loại nào?',['Virus','Worm','Trojan'],2,'Nó giả làm phần mềm có ích để người dùng tự cài.'],['Việc nào cứu được dữ liệu khi máy đã bị khoá tống tiền?',['Chép lại từ bản sao lưu','Tắt màn hình','Cài thêm trò chơi'],0,'Bản sao để ở nơi khác không bị khoá theo.']]},
{ten:'Thông tin nào cần giữ kín',mo:'Một tấm ảnh khoe vé máy bay có thể lộ họ tên, ngày đi và cả việc nhà em sẽ vắng người.',phan:[
 ['3.10/1','Những gì thuộc về riêng em','<p>Họ tên, ngày sinh, địa chỉ, số điện thoại, mật khẩu. Từng mẩu riêng lẻ có vẻ vô hại, ghép lại thì đủ để giả làm em.</p>'],
 ['3.10/2','Người xấu dùng để làm gì?','<p>Biết giờ bố mẹ đi vắng là biết lúc nhà không có người lớn. Biết tên lớp, tên cô giáo là đủ để dựng một câu chuyện lừa người thân của em.</p>'],
 ['6.09/2','Trước khi đăng một tấm ảnh','<p>Nhìn kĩ nền ảnh: biển số nhà, thẻ học sinh, màn hình máy tính đều đọc được khi phóng to. Điện thoại còn có thể ghi vị trí chụp vào tệp ảnh.</p>']],
 sau:B(['Chia sẻ được','Chỉ với người thân','Không đưa cho ai'],['sở thích, bài vẽ của em','số điện thoại, lịch đi học','mật khẩu, mã OTP'],['ảnh phong cảnh','ảnh người trong nhà','ảnh giấy tờ tuỳ thân']),
 nho:'Thông tin nhỏ ghép lại thành thông tin lớn. Trước khi đăng, hãy hỏi: người lạ biết điều này thì làm được gì?',
 hoi:[['Đăng ảnh kèm dòng "đang ở sân bay cùng cả nhà" thì lộ điều gì?',['Nhà em đang không có ai','Điện thoại em hãng nào','Không lộ gì'],0,'Kẻ gian đoán được nhà vắng người. Hãy đăng khi đã về.'],['Trò chơi trắc nghiệm hỏi tên thú cưng đầu tiên và tên trường tiểu học của em. Vì sao nên bỏ qua?',['Đó thường là câu hỏi bảo mật để lấy lại mật khẩu','Vì mất thời gian','Vì trò chơi không hay'],0,'Trả lời công khai là đưa luôn chìa khoá dự phòng của tài khoản.']]},
{ten:'Tin giả lan trong lớp',canh:'tinGia',mo:'8 giờ sáng một bạn đăng "mai được nghỉ học". Nếu ai thấy cũng chuyển cho hai bạn khác thì bao lâu cả lớp 30 bạn biết?',bai:['8.02','9.02','9.04','11.09'],
 than:`<p>Mỗi hình người là một bạn trong [[lop|lớp]]. Bạn nào nhận tin thì ô dưới chân đổi màu, rồi chuyển tiếp cho hai bạn khác.</p>{doan}<h2>Vì sao lan nhanh đến vậy?</h2><p>Số người mới biết tin gấp đôi sau mỗi lượt: 1, 2, 4, 8, 16. Cộng lại, tới lượt thứ tư là gần cả lớp. Tin càng gây sốc thì càng nhiều người bấm chuyển mà chưa đọc hết.</p><h2>Một người dừng lại có ích gì?</h2><p>Mỗi bạn kiểm tra trước khi gửi là cắt hẳn một nhánh. Bấm "Hai bạn kiểm tra" trong mô hình rồi so [[phieu|phiếu đếm]] hai lần chạy.</p><h2>Kiểm tra trong một phút</h2><ol><li>Nguồn là ai? Trang của trường có đăng không?</li><li>Tin ra ngày nào? Có phải tin cũ đăng lại?</li><li>Có nơi thứ hai đáng tin cùng nói không?</li></ol>`,
 doan:{h:'Mỗi người nhận tin chuyển cho hai bạn mới. Sau mấy lượt thì gần cả lớp 30 bạn đều biết?',op:['4 lượt','15 lượt','29 lượt'],dung:0,vi:'1 + 2 + 4 + 8 + 16 = 31, nên sang lượt thứ tư là đủ cả lớp.',nut:'lan'},
 nho:'Tin lan theo cấp số nhân. Dừng lại kiểm tra một phút là cắt được cả một nhánh lan truyền.',
 hoi:[['Tin nào đáng nghi nhất?',['"Theo một nguồn tin, chia sẻ ngay kẻo bị xoá!"','Thông báo đăng trên trang của trường','Bản tin có tên phóng viên và ngày đăng'],0,'Không rõ nguồn và giục chia sẻ là hai dấu hiệu quen thuộc.'],['Lỡ chia sẻ tin sai thì nên làm gì?',['Gỡ bài và báo lại cho những người đã nhận','Im lặng','Chia sẻ thêm cho chắc'],0,'Đính chính giúp chặn các nhánh còn đang lan.']]},
{ten:'Bản quyền và giấy phép',mo:'Ảnh trên mạng tải về được, không có nghĩa là dùng thế nào cũng được.',phan:[
 ['10.11/4','Tác giả có những quyền gì?','<p><b>Quyền nhân thân</b> như đứng tên tác phẩm thì gắn với tác giả. <b>Quyền tài sản</b> như sao chép, bán, cho thuê thì có thể chuyển cho người khác.</p>'],
 ['11.03/1','Ba kiểu phần mềm','<p>Miễn phí không đồng nghĩa với nguồn mở. Có phần mềm cho dùng miễn phí nhưng vẫn giấu mã. Nguồn mở cho xem và sửa cả mã nguồn.</p>'],
 ['5.05/3','Dùng lại cho đúng','<p>Ghi đủ ba thứ: tên tác giả, tên tác phẩm, nơi lấy. Dùng để bán hoặc quảng cáo thì phải xin phép, ghi nguồn thôi chưa đủ.</p>']],
 sau:B(['Giấy phép','Được làm','Phải làm'],['CC BY','dùng, sửa, kể cả bán','ghi tên tác giả'],['CC BY-NC','dùng, sửa, không bán','ghi tên tác giả'],['GNU GPL','dùng, sửa, phân phối','công bố phần đã sửa khi phân phối'],['Giữ mọi quyền','xem','xin phép trước khi dùng']),
 nho:'Tải được không có nghĩa là được dùng. Đọc giấy phép, ghi nguồn, và xin phép khi dùng để kiếm tiền.',
 hoi:[['Em dùng một ảnh CC BY trong bài trình chiếu. Cần làm gì?',['Ghi tên tác giả và nguồn','Trả tiền cho tác giả','Không cần làm gì'],0,'CC BY cho dùng tự do với điều kiện ghi tên tác giả.'],['Mua một phần mềm thương mại tức là mua gì?',['Quyền sử dụng phần mềm','Toàn bộ mã nguồn','Quyền bán lại cho người khác'],0,'Người mua được dùng theo giấy phép, còn quyền tác giả vẫn thuộc về nhà sản xuất.']]},
{ten:'Khi có người bị bắt nạt trên mạng',mo:'Một tấm ảnh chế được thả 50 mặt cười. Với bạn trong ảnh, đó là 50 người đang cười mình.',phan:[
 ['12.06/3','Người chứng kiến làm được gì?','<p>Im lặng hoặc thả cười đều khiến kẻ bắt nạt thấy mình được ủng hộ. Một tin nhắn hỏi thăm riêng có khi là điều bạn ấy cần nhất.</p>'],
 ['10.09/2','Nếu người đó là em','<p>Không đáp trả, vì đó là thứ họ chờ. Chụp màn hình có cả tên và giờ trước khi chặn, vì chặn rồi có thể không xem lại được.</p>'],
 ['7.05/5','Nói với người lớn không phải là mách lẻo','<p>Bố mẹ, thầy cô, hoặc Tổng đài quốc gia bảo vệ trẻ em <b>111</b> đều nhận những chuyện này. Gọi 111 miễn phí, cả ngày lẫn đêm.</p>']],
 sau:'<h2>Trước khi gửi một câu đùa</h2><ul><li>Mình có dám nói trước mặt bạn ấy không?</li><li>Nếu người trong ảnh là mình thì sao?</li><li>Bạn ấy đã đồng ý đăng ảnh chưa?</li></ul>',
 nho:'Không cười theo, không chuyển tiếp, lưu bằng chứng, hỏi thăm bạn và báo người lớn. Số 111 luôn có người nghe máy.',
 hoi:[['Trước khi chặn tài khoản bắt nạt mình, nên làm gì?',['Chụp màn hình làm bằng chứng','Nhắn lại cho hả giận','Xoá hết tin nhắn'],0,'Chặn rồi có thể không còn xem được nội dung để báo cáo.'],['Nhóm lớp chế ảnh một bạn. Em chỉ đọc, không nói gì. Điều đó có ảnh hưởng không?',['Có, im lặng dễ bị hiểu là đồng tình','Không ảnh hưởng gì','Có, nhưng tốt cho bạn ấy'],0,'Chỉ cần một người lên tiếng hoặc nhắn hỏi thăm là không khí đã khác.']]},
{on:['3.10','4.06','5.05','6.09','7.05','8.04','9.04','10.09','10.11','11.09','12.06']}]},
/* ================= 5 ================= */
{ten:'Văn bản và trình chiếu',mau:'#f7dfb8',trang:[
{ten:'Gõ và sửa chữ',mo:'Em muốn đổi chỗ hai khổ thơ. Gõ lại mất năm phút, dùng phím tắt mất năm giây.',phan:[
 ['4.10/2','Gõ có dấu','<p>Kiểu Telex gõ dấu bằng chữ cái: <b>s</b> sắc, <b>f</b> huyền, <b>r</b> hỏi, <b>x</b> ngã, <b>j</b> nặng. Gõ <code>tieengs Vieetj</code> ra "tiếng Việt".</p>'],
 ['4.10/3','Hai phím xoá','<p>Backspace xoá về bên trái, Delete xoá về bên phải con trỏ. Giữ thêm Ctrl thì xoá cả một từ.</p>'],
 ['4.11/3','Chép và chuyển','<p>Ctrl+C để lại bản cũ, Ctrl+X mang bản cũ đi. Cả hai đặt vào <b>bảng nhớ tạm</b>, chờ Ctrl+V. Bảng nhớ chỉ giữ thứ chép gần nhất.</p>']],
 sau:B(['Phím','Việc'],['Ctrl+Z','quay lại một bước'],['Ctrl+Y','làm lại bước vừa bỏ'],['Ctrl+A','chọn tất cả'],['Ctrl+S','lưu'],['Ctrl+mũi tên','nhảy từng từ'])+'<p>Dấu chấm, dấu phẩy đứng sát chữ phía trước, sau đó mới tới một dấu cách.</p>',
 nho:'Chọn trước rồi mới ra lệnh. Copy thêm một bản, Cut đổi chỗ, Ctrl+Z cứu mọi lần lỡ tay.',
 hoi:[['Con trỏ đứng giữa "máy" và "tính". Muốn xoá "tính", nhấn phím nào?',['Backspace','Delete','Enter'],1,'Chữ "tính" nằm bên phải con trỏ nên dùng Delete.'],['Chép đoạn A, rồi chép đoạn B, sau đó dán. Cái gì hiện ra?',['Đoạn A','Đoạn B','Cả hai'],1,'Bảng nhớ tạm chỉ giữ lần chép gần nhất.']]},
{ten:'Căn lề và khoảng cách',mo:'Hai bài viết cùng một nội dung. Bài này nhìn là muốn đọc, bài kia nhìn là muốn gấp lại.',phan:[
 ['6.11/2','Bốn kiểu căn lề','<p>Căn trái dễ đọc nhất cho đoạn dài. Căn giữa dành cho tiêu đề. Căn phải dành cho chỗ kí tên. Căn đều hai bên làm trang gọn, nhưng dòng ngắn dễ bị thưa chữ.</p>'],
 ['6.11/3','Đừng căn bằng phím cách','<p>Dấu cách là một kí tự có bề rộng. Đổi phông hay cỡ chữ là bề rộng đổi theo, tiêu đề lệch ngay. Nút căn giữa ghi lại <b>ý định</b>, nên luôn đúng.</p>'],
 ['6.11/4','Khoảng trống cũng là trình bày','<p>Giãn dòng từ 1,15 tới 1,5 giúp mắt không nhảy nhầm dòng. Dùng khoảng cách đoạn thay cho việc nhấn Enter hai lần.</p>']],
 sau:B(['Muốn','Đừng','Hãy'],['chữ nằm giữa trang','gõ nhiều dấu cách','nút Center'],['sang trang mới','nhấn Enter nhiều lần','Ctrl+Enter'],['thụt đầu dòng','gõ 5 dấu cách','phím Tab hoặc First line']),
 nho:'Đừng dùng dấu cách và phím Enter để tạo hình. Dùng lệnh căn lề, giãn dòng, ngắt trang.',
 hoi:[['Vì sao nên dùng Ctrl+Enter để sang trang mới?',['Thêm bớt chữ phía trên thì trang mới vẫn bắt đầu đúng chỗ','Vì nhanh hơn một chút','Vì Enter bị hỏng'],0,'Ngắt trang là một lệnh, không phụ thuộc số dòng phía trên.'],['Trong đơn xin nghỉ học, phần kí tên nên căn thế nào?',['Căn trái','Căn phải','Căn đều hai bên'],1,'Theo thói quen trình bày, chỗ kí tên nằm bên phải.']]},
{ten:'Danh sách và bảng',mo:'Một đoạn văn kể tên, lớp, sở thích của mười bạn. Tìm bạn thích bơi mất bao lâu? Đổi thành bảng thì sao?',phan:[
 ['8.08/1','Dấu đầu dòng hay đánh số?','<p>Đổi chỗ các dòng mà nghĩa vẫn đúng thì dùng dấu đầu dòng. Đổi chỗ là sai thì đánh số.</p>'],
 ['8.08/2','Ý lớn, ý nhỏ','<p>Tab lùi vào thành ý con, Shift+Tab đưa ra. Đừng quá ba cấp, người đọc sẽ lạc.</p>'],
 ['6.12/1','Khi nào cần bảng?','<p>Nhiều thứ được mô tả bằng <b>cùng một bộ đặc điểm</b> thì kẻ bảng. Mỗi hàng một thứ, mỗi cột một đặc điểm.</p>']],
 sau:B(['Nội dung','Cách trình bày hợp'],['các bước nấu mì','danh sách đánh số'],['đồ cần mang đi trại','dấu đầu dòng'],['lịch học cả tuần','bảng'],['cảm nghĩ về một cuốn sách','đoạn văn']),
 nho:'Thứ tự quan trọng thì đánh số. Ngang hàng thì dấu đầu dòng. Nhiều thứ chung đặc điểm thì kẻ bảng.',
 hoi:[['So sánh giá, pin, cân nặng của bốn điện thoại, trình bày thế nào?',['Bảng','Danh sách đánh số','Một đoạn văn'],0,'Bốn thứ có chung ba đặc điểm: kẻ bảng bốn hàng, ba cột.'],['Thêm một bước vào giữa danh sách đánh số tự động thì sao?',['Các số phía sau tự tăng','Phải gõ lại từng số','Danh sách bị xoá'],0,'Số do phần mềm đánh nên tự cập nhật.']]},
{ten:'Ảnh nằm trong chữ',canh:'anhChu',mo:'Chèn ảnh xong, gõ thêm một dòng ở trên là ảnh chạy mất. Không phải lỗi máy.',bai:['5.06','8.08'],
 than:`<p>Phần mềm soạn thảo coi ảnh theo hai cách: như một chữ cái khổng lồ nằm trong dòng, hoặc như một tờ giấy dán nổi trên [[trang|trang giấy]].</p>{doan}<h2>Các kiểu Wrap Text</h2>${B(['Kiểu','Chữ và ảnh'],['In Line with Text','ảnh đứng trong dòng, chữ đẩy thì ảnh đi theo'],['Square','chữ chạy vòng quanh ảnh'],['Top and Bottom','chữ dừng ở trên, tiếp tục ở dưới ảnh'],['Behind Text','ảnh nằm sau chữ, làm nền'])}<h2>Vì sao ảnh nhảy sang trang sau?</h2><p>Ảnh In Line cần đủ chiều cao. Cuối trang không đủ chỗ thì cả dòng có ảnh sang trang sau, để lại một khoảng trắng. Thu nhỏ ảnh hoặc đổi sang Square là hết.</p><h2>Giữ ảnh đứng yên</h2><p>Chọn kiểu Square, rồi chọn Fix position on page. Ảnh ghim vào trang, chữ thêm bớt thế nào cũng không kéo theo.</p>`,
 doan:{h:'Ảnh để kiểu In Line. Gõ thêm hai dòng phía trên thì ảnh thế nào?',op:['Đứng yên','Bị đẩy xuống theo chữ','Biến mất'],dung:1,vi:'Ảnh In Line được coi như một chữ cái lớn, nên đi theo dòng của nó.',nut:'dong'},
 nho:'In Line: ảnh đi theo chữ. Square: chữ tránh ảnh. Behind Text: ảnh làm nền. Muốn ảnh đứng yên thì ghim vào trang.',
 hoi:[['Muốn ảnh mờ làm nền cho tấm thiệp, chọn kiểu nào?',['In Line with Text','Square','Behind Text'],2,'Ảnh nằm sau chữ, chữ viết đè lên được.'],['Kéo góc ảnh thay vì kéo cạnh để làm gì?',['Giữ đúng tỉ lệ, ảnh không méo','Ảnh nét hơn','Ảnh đổi màu'],0,'Kéo góc thì bề rộng và chiều cao đổi cùng nhau.']]},
{ten:'Tìm và thay thế',mo:'Bài 20 trang viết nhầm tên một nhân vật tới 35 lần. Sửa tay từng chỗ mất cả buổi.',phan:[
 ['6.13/1','Tìm trước đã','<p>Ctrl+F cho biết từ đó xuất hiện mấy lần, ở đâu. Con số này giúp em biết sau khi thay có đủ không.</p>'],
 ['6.13/2','Thay hàng loạt','<p>Ctrl+H mở hai ô: tìm gì, thay bằng gì. Để trống ô thứ hai nghĩa là xoá.</p>'],
 ['6.13/3','Coi chừng thay nhầm','<p>Thay "An" thành "Bình" thì "Anh" cũng thành "Bìnhh". Bật Match case và Find whole words only, hoặc xem từng chỗ bằng Find Next.</p>']],
 sau:B(['Việc','Tìm','Thay bằng'],['bỏ dấu cách thừa','hai dấu cách','một dấu cách'],['đổi tên nhân vật','Lan','Mai'],['xoá một từ','từ đó','để trống']),
 nho:'Tìm để đếm, thay thử một chỗ, rồi mới Replace All. Lỡ tay thì Ctrl+Z.',
 hoi:[['Em đếm có 35 chỗ cần sửa, Replace All báo đã thay 41 chỗ. Điều gì có thể đã xảy ra?',['Có chỗ bị thay nhầm nằm trong từ khác','Máy đếm sai','Bài dài thêm'],0,'Số chỗ thay nhiều hơn số chỗ cần thay là dấu hiệu thay nhầm. Nhấn Ctrl+Z rồi xem lại.'],['Muốn xoá mọi chữ "nhé" trong bài, ô Replace with để gì?',['Để trống','Gõ chữ "xoá"','Gõ dấu cách'],0,'Thay bằng rỗng tức là xoá.']]},
{ten:'Đầu trang, chân trang',mo:'In xong bài 12 trang, gió thổi bay hết. Không có số trang thì xếp lại bằng cách nào?',phan:[
 ['8.09/1','Viết một lần, hiện ở mọi trang','<p>Nội dung ở đầu trang và chân trang không thuộc phần thân bài. Sửa ở một trang là mọi trang đổi theo.</p>'],
 ['8.09/2','Nên ghi gì?','<p>Đầu trang: tên trường, tên bài. Chân trang: tên em, số trang. Giữ chữ nhỏ và nhạt hơn thân bài để không tranh chỗ.</p>'],
 ['8.09/4','Số trang tự đếm','<p>Số trang do máy tự tính, không phải chữ gõ tay. Thêm một trang ở giữa, các trang sau tự đánh lại.</p>']],
 sau:'<h2>Trang bìa không cần số</h2><p>Nháy đúp vào vùng đầu trang, đánh dấu <b>Different First Page</b>. Trang bìa sạch, các trang sau vẫn đếm tiếp.</p>',
 nho:'Thứ lặp lại ở mọi trang thì đặt vào đầu trang hoặc chân trang, đừng chép tay.',
 hoi:[['Gõ tay số "3" ở cuối trang 3 có gì không ổn?',['Thêm trang phía trước là số sai','Không in được','Chữ bị mờ'],0,'Số gõ tay không tự cập nhật khi bài dài ra.'],['Muốn trang bìa không có đầu trang, chọn gì?',['Different First Page','Page Break','Bullets'],0,'Tuỳ chọn này tách riêng trang đầu.']]},
{ten:'Trang chiếu đọc được từ cuối lớp',canh:'trangChieu',mo:'Bạn ngồi bàn cuối cách màn chiếu 8 mét. Trang chiếu của em có đọc được không?',bai:['4.08','7.12','8.10'],
 than:`<p>[[man|Trang chiếu]] không phải để người xem đọc hết bài. Nó giúp họ nhìn vào đúng một ý trong lúc em nói.</p>{doan}<h2>Bốn lần sửa</h2>${B(['Sửa','Vì sao'],['bỏ bớt chữ, giữ ý chính','người xem không vừa đọc vừa nghe được'],['phóng to chữ, từ 24 điểm trở lên','bàn cuối nhìn rõ'],['chữ đậm trên nền sáng, hoặc ngược lại','đủ tương phản'],['thay đoạn mô tả bằng một hình','mắt hiểu hình nhanh hơn chữ'])}<h2>Quy tắc sáu và sáu</h2><p>Mỗi trang nhiều nhất sáu dòng, mỗi dòng khoảng sáu từ. Dài hơn thì tách thành hai trang.</p><h2>Thử trước khi trình bày</h2><p>Mở toàn màn hình rồi lùi ra xa ba mét. Chữ nào phải nheo mắt thì phóng to.</p>`,
 doan:{h:'Trang chiếu đầy chữ cỡ 14. Nên sửa gì trước?',op:['Thêm hiệu ứng bay','Cắt bớt chữ, giữ ý chính','Đổi màu nền cho sặc sỡ'],dung:1,vi:'Bớt chữ rồi mới có chỗ để phóng to.',nut:'sua'},
 nho:'Một trang một ý, chữ to, tương phản rõ, hình thay cho đoạn dài.',
 hoi:[['Chữ vàng nhạt trên nền trắng có vấn đề gì?',['Tương phản thấp, khó đọc','Tốn mực','Không có vấn đề'],0,'Chữ và nền sáng gần như nhau nên mắt khó tách.'],['Trang chiếu có 14 dòng chữ. Cách xử lí nào tốt nhất?',['Thu nhỏ chữ cho vừa','Tách thành hai, ba trang, mỗi trang một ý','Nói nhanh hơn'],1,'Giữ chữ to và mỗi trang một ý.']]},
{ten:'Hiệu ứng vừa đủ',mo:'Mỗi chữ bay vào kèm một tiếng "vèo". Sau ba trang, cả lớp nhớ tiếng vèo chứ không nhớ bài.',phan:[
 ['7.13/1','Hai loại hiệu ứng','<p><b>Transitions</b> nằm giữa hai trang. <b>Animations</b> nằm trong một trang, áp cho từng đối tượng.</p>'],
 ['4.09/2','Ba hiệu ứng nên biết','<p>Fade êm, hợp với mọi bài. Push cho cảm giác đi tiếp. Wipe hợp với sơ đồ mở dần.</p>'],
 ['7.13/4','Bao nhiêu là đủ?','<p>Dùng hiệu ứng khi nó giúp hiểu: hiện từng bước của quy trình, từng cột của biểu đồ. Còn lại để yên.</p>']],
 sau:'<h2>Cài một lần cho cả bài</h2><p>Chọn một kiểu chuyển trang rồi nháy <b>Apply To All</b>. Cả bài đồng nhất và em đỡ mất công.</p>',
 nho:'Mỗi hiệu ứng phải trả lời được câu: nó giúp người xem hiểu thêm điều gì?',
 hoi:[['Muốn năm bước của quy trình hiện lần lượt theo lời nói, dùng gì?',['Animations','Transitions','Header'],0,'Animations áp cho từng đối tượng trong trang.'],['Nút nào áp kiểu chuyển trang đang chọn cho cả bài?',['Apply To All','Save As','Crop'],0,'Nút này chép kiểu chuyển trang đang chọn cho mọi trang.']]},
{on:['3.11','4.07','4.08','4.09','4.10','4.11','5.06','5.07','6.10','6.11','6.12','6.13','7.11','7.12','7.13','8.08','8.09','8.10','8.11','9.07']}]},
/* ================= 6 ================= */
{ten:'Bảng tính và biểu đồ',mau:'#c8e8c3',trang:[
{ten:'Ô, vùng và công thức',mo:'Cửa hàng đổi giá một món, ba chỗ trong bảng tính đổi theo ngay. Bí mật nằm ở dấu bằng.',phan:[
 ['7.06/2','Mỗi ô một địa chỉ','<p>Cột đứng trước, hàng đứng sau: ô ở cột B, hàng 6 là <b>B6</b>, không viết 6B.</p>'],
 ['7.06/4','Vùng là một hình chữ nhật','<p>Ghi góc trên trái và góc dưới phải, nối bằng dấu hai chấm: <b>B4:D6</b> có 3 cột và 3 hàng, tất cả 9 ô.</p>'],
 ['7.07/4','Công thức trỏ tới ô','<p><code>=25*10</code> chỉ cho một con số chết. <code>=C4*D4</code> trỏ tới hai ô, nên đổi số trong ô là kết quả đổi theo.</p>']],
 sau:B(['Gõ vào','Bảng tính hiểu là','Nằm về phía'],['7,5','số','phải'],['Hoa hồng','chữ','trái'],['=A1+B1','công thức','tuỳ kết quả'],["'0912345678",'chữ, giữ được số 0 ở đầu','trái']),
 nho:'Công thức bắt đầu bằng dấu bằng và trỏ tới địa chỉ ô. Vùng ghi bằng hai góc.',
 hoi:[['Vùng A2:C5 có bao nhiêu ô?',['8','12','10'],1,'3 cột nhân 4 hàng là 12 ô.'],['Gõ số điện thoại 0912345678 thì mất số 0 ở đầu. Vì sao?',['Bảng tính hiểu đó là số','Ô quá hẹp','Bàn phím hỏng'],0,'Số thì không cần số 0 ở đầu. Gõ dấu nháy đơn phía trước để giữ như chữ.']]},
{ten:'Sao chép công thức và dấu $',mo:'Công thức ở ô đầu đúng, kéo xuống các ô dưới thì ra toàn số 0.',phan:[
 ['7.07/5','Địa chỉ tự dời theo','<p>Chép công thức xuống một hàng, mọi địa chỉ trong đó cũng dời xuống một hàng. Nhờ vậy viết một lần dùng cho cả cột.</p>'],
 ['8.05/1','Khi không muốn nó dời','<p>Tỉ giá chỉ nằm ở một ô F4. Chép xuống thì F4 thành F5, mà F5 trống, nên kết quả bằng 0.</p>'],
 ['8.05/4','Dấu $ là cái đinh ghim','<p><code>$F$4</code> ghim cả cột lẫn hàng. Nhấn phím <b>F4</b> khi con trỏ đứng ở địa chỉ để thêm dấu $ thật nhanh.</p>']],
 sau:B(['Viết','Chép sang phải 1, xuống 1','Dùng khi'],['A1','B2','mỗi hàng một số riêng'],['$A$1','$A$1','tỉ giá, thuế, hằng số'],['$A1','$A2','luôn lấy cột A'],['A$1','B$1','luôn lấy hàng 1']),
 doan:{h:'Ô E4 ghi =C4*D4*F4. Chép xuống E5, công thức thành gì?',op:['=C4*D4*F4','=C5*D5*F5','=C5*D5*F4'],dung:1,vi:'Cả ba địa chỉ đều dời xuống một hàng, kể cả F4.',nut:'1'},
 nho:'Không có dấu $ thì địa chỉ dời theo. Dấu $ đứng trước cái gì thì cái đó đứng yên.',
 hoi:[['Muốn mọi hàng đều nhân với thuế ở ô H1, viết thế nào?',['=B2*H1','=B2*$H$1','=$B$2*H1'],1,'Ghim H1, để B2 tự dời theo từng hàng.'],['$A1 chép sang phải một cột thành gì?',['$A1','$B1','B1'],0,'Dấu $ đứng trước A nên cột không đổi. Hàng cũng giữ nguyên vì chỉ chép sang phải.']]},
{lab:'Bảng tính sống'},
{ten:'COUNTIF, SUMIF và IF',mo:'Sổ chi tiêu có 200 dòng. Tháng này ăn uống mấy lần, hết bao nhiêu, có vượt hạn mức không?',phan:[
 ['9.10a/2','COUNTIF: đếm có điều kiện','<p><code>=COUNTIF(vùng, điều kiện)</code> trả lời câu "mấy lần". Điều kiện là chữ hoặc có dấu so sánh thì đặt trong ngoặc kép.</p>'],
 ['9.11a/2','SUMIF: cộng có điều kiện','<p><code>=SUMIF(vùng xét, điều kiện, vùng cộng)</code> trả lời câu "hết bao nhiêu". Vùng xét và vùng cộng phải dài bằng nhau.</p>'],
 ['9.12a/2','IF: rẽ hai hướng','<p><code>=IF(câu hỏi, nếu đúng, nếu sai)</code>. Câu hỏi phải là thứ trả lời được đúng hoặc sai.</p>'],
 ['9.12a/3','IF lồng nhau','<p>Ba mức thì cần hai hàm IF. Xét mức chặt nhất trước, vì bảng tính dừng ở điều kiện đúng đầu tiên.</p>']],
 nho:'Đếm dùng COUNTIF, cộng dùng SUMIF, kết luận dùng IF. Điều kiện chữ luôn nằm trong ngoặc kép.',
 hoi:[['Đếm số bạn có điểm từ 8 trở lên ở C2:C41, viết thế nào?',['=COUNTIF(C2:C41,"&gt;=8")','=COUNTIF(C2:C41,&gt;=8)','=SUMIF(C2:C41,8)'],0,'Điều kiện có dấu so sánh phải nằm trong ngoặc kép.'],['=IF(B2&gt;=5,"Đạt","Chưa đạt") với B2 = 5 cho kết quả gì?',['Đạt','Chưa đạt','Báo lỗi'],0,'Dấu &gt;= tính cả trường hợp bằng, nên 5 được xếp vào Đạt.']]},
{ten:'Sắp xếp và lọc',mo:'Danh sách 300 học sinh, cần tìm các bạn chọn Python và xếp từ điểm cao xuống thấp.',phan:[
 ['8.06/1','Trước khi bấm nút','<p>Mỗi hàng là một bạn, hàng tiêu đề ở trên cùng, không để dòng trống ở giữa. Bảng gọn thì Sort và Filter mới hiểu đúng.</p>'],
 ['8.06/3','Sắp xếp: đổi chỗ cả hàng','<p>Chọn cả bảng, đừng chọn riêng một cột. Nếu chỉ sắp cột điểm thì điểm bạn này chạy sang tên bạn khác.</p>'],
 ['8.06/5','Lọc: giấu tạm','<p>Các hàng không khớp chỉ bị ẩn. Xoá bộ lọc là hiện lại đủ, không mất dòng nào.</p>']],
 sau:B(['','Sắp xếp','Lọc'],['Thứ tự hàng','đổi','giữ nguyên'],['Số hàng nhìn thấy','đủ','ít đi'],['Quay lại ban đầu','Ctrl+Z, hoặc sắp theo cột số thứ tự','xoá bộ lọc']),
 nho:'Sắp xếp đổi thứ tự cả hàng. Lọc chỉ giấu tạm. Muốn trở lại thứ tự cũ, hãy có sẵn cột số thứ tự.',
 hoi:[['Lọc xong còn thấy 12 hàng trong 300. Các hàng kia ở đâu?',['Đã bị xoá','Vẫn còn, chỉ bị ẩn','Chuyển sang trang tính khác'],1,'Số thứ tự hàng bên trái nhảy cóc là dấu hiệu có hàng đang ẩn.'],['Sắp xếp riêng cột điểm mà không kèm cột tên thì hậu quả là gì?',['Điểm không còn khớp với tên','Không sao cả','Cột điểm bị xoá'],0,'Tên đứng yên còn điểm đổi chỗ, dữ liệu sai hoàn toàn.']]},
{lab:'Biểu đồ'},
{ten:'Chặn nhập sai từ đầu',mo:'Tổng chi tiêu ra số âm. Tìm mãi mới thấy một ô ghi -500 thay vì 500.',phan:[
 ['9.09a/1','Một ô sai làm hỏng cả bảng','<p>Ô ghi "ba trăm" là chữ, hàm SUM lẳng lặng bỏ qua, tổng thiếu mà không báo lỗi. Đó là kiểu lỗi khó thấy nhất.</p>'],
 ['9.09a/3','Đặt hàng rào','<p>Data Validation kiểm tra <b>lúc nhập</b>. Dữ liệu sai đã có từ trước thì nó không tự sửa.</p>'],
 ['9.09a/5','Nhắc và chặn','<p>Lời nhắc tốt nói rõ cần gì: "Nhập số từ 0 đến 10" hữu ích hơn "Dữ liệu không hợp lệ".</p>']],
 sau:B(['Cần','Chọn ở ô Allow'],['điểm từ 0 đến 10','Decimal, từ 0 đến 10'],['chỉ chọn trong danh sách','List'],['ngày trong năm học','Date'],['mã đúng 6 kí tự','Text length']),
 nho:'Chặn lỗi lúc nhập dễ hơn tìm lỗi lúc cộng sổ. Dùng List cho mục cố định, giới hạn cho con số.',
 hoi:[['Cột Khoản chi có "Ăn uống", "ăn uông", "An uong". Cách phòng từ đầu là gì?',['Dùng kiểu List để chọn','Tô màu ô','Phóng to chữ'],0,'Chọn từ danh sách thì không gõ sai được.'],['Mức cảnh báo nào không cho nhập dữ liệu sai?',['Stop','Warning','Information'],0,'Warning và Information vẫn cho giữ giá trị sai.']]},
{ten:'Gom số liệu bằng PivotTable',mo:'Một nghìn dòng khách hàng. Câu hỏi chỉ có một: nhóm thu nhập nào trả nợ tốt nhất?',phan:[
 ['12.28k/3','Kéo thả ba vùng','<p>Thả một cột vào <b>Rows</b>, một cột vào <b>Columns</b>, và thứ cần đếm hoặc cộng vào <b>Values</b>. Không phải viết công thức nào.</p>'],
 ['12.28k/4','Số lượng hay tỉ lệ?','<p>So số lượng giữa nhóm 500 người và nhóm 50 người là không công bằng. Đổi sang phần trăm của hàng, hai nhóm mới so được với nhau.</p>']],
 sau:B(['Muốn biết','Rows','Columns','Values'],['mỗi lớp mượn bao nhiêu sách','lớp','để trống','đếm mã sách'],['doanh thu từng tháng theo món','tháng','món','cộng số tiền']),
 nho:'PivotTable trả lời câu "theo từng nhóm thì sao" chỉ bằng kéo thả. Nhóm to nhỏ khác nhau thì so bằng phần trăm.',
 hoi:[['Lớp A có 40 bạn, 20 bạn đạt. Lớp B có 20 bạn, 15 bạn đạt. Lớp nào đạt tốt hơn?',['Lớp A, vì 20 nhiều hơn 15','Lớp B, vì 75% cao hơn 50%','Bằng nhau'],1,'Sĩ số khác nhau nên phải so tỉ lệ.'],['Thêm dữ liệu mới vào bảng gốc mà PivotTable chưa đổi. Cần làm gì?',['Nháy Refresh','Tạo lại từ đầu','Khởi động lại máy'],0,'PivotTable chỉ tính lại khi được yêu cầu.']]},
{on:['7.06','7.07','7.08','7.09','7.10','8.05','8.06','8.07','9.09a','9.10a','9.11a','9.12a','9.13a']}]},
/* ================= 7 ================= */
{ten:'Ảnh, âm thanh và phim',mau:'#f4cbe0',trang:[
{lab:'Điểm ảnh và vectơ'},{lab:'Đường cong Bézier'},
{ten:'Các lớp ảnh',mo:'Muốn đổi màu chiếc áo mà không động tới khuôn mặt. Hoạ sĩ làm được vì mỗi thứ nằm trên một tấm kính riêng.',phan:[
 ['11.27u/1','Những tấm kính chồng lên nhau','<p>Chỗ không vẽ gì thì trong suốt, nhìn xuyên xuống lớp dưới. Sửa một lớp, các lớp khác giữ nguyên.</p>'],
 ['10.12/5','Trên che dưới','<p>Trong phần mềm vẽ vectơ, mỗi hình tự nằm trên một tầng, vẽ sau thì nằm trên. Trong Inkscape, phím Page Up đưa hình lên, Page Down đưa hình xuống.</p>']],
 sau:'<h2>Thói quen tốt</h2><ol><li>Đặt tên lớp: "chữ", "nền", "nhân vật".</li><li>Khoá lớp nền để khỏi kéo nhầm.</li><li>Giữ bản có lớp (.xcf) để sửa sau, xuất bản phẳng (.png) để dùng.</li></ol>',
 nho:'Mỗi thứ một lớp. Lớp trên che lớp dưới. Giữ tệp gốc có lớp thì lúc nào cũng sửa lại được.',
 hoi:[['Chữ vừa gõ không thấy đâu dù lớp chữ vẫn còn. Nguyên nhân hay gặp là gì?',['Lớp chữ nằm dưới lớp nền','Máy thiếu RAM','Chưa đặt tên lớp'],0,'Lớp nền che mất. Kéo lớp chữ lên trên là thấy.'],['Lưu ảnh đang làm dở bằng định dạng nào để sửa tiếp được từng lớp?',['.jpg','.xcf','.png'],1,'.xcf giữ đủ các lớp. .jpg và .png đã ép phẳng thành một.']]},
{ten:'Cắt, xoay, đổi cỡ',mo:'Cùng một tấm ảnh, cắt khéo một chút là người xem biết ngay phải nhìn vào đâu.',phan:[
 ['8.09b/1','Ba thao tác, ba loại lỗi','<p>Thừa cảnh thì cắt, nghiêng thì xoay, quá nặng thì đổi cỡ.</p>'],
 ['8.09b/2','Giữ tỉ lệ','<p>Ảnh 4000 × 3000 có tỉ lệ 4 : 3. Rộng còn 800 thì cao phải là 600. Khoá tỉ lệ để máy tự tính.</p>'],
 ['8.09b/3','Cắt khác thu nhỏ','<p>Cắt bỏ hẳn phần ngoài khung. Thu nhỏ vẫn đủ cảnh, chỉ ít điểm ảnh hơn nên tệp nhẹ đi.</p>'],
 ['8.09b/4','Quy tắc một phần ba','<p>Đặt nhân vật ở một trong bốn giao điểm của lưới, chừa khoảng trống ở phía họ đang nhìn.</p>']],
 nho:'Cắt để bỏ phần thừa, xoay để thẳng, đổi cỡ để nhẹ. Luôn khoá tỉ lệ và giữ lại ảnh gốc.',
 hoi:[['Ảnh 3000 × 2000, muốn rộng 600 mà không méo thì cao bao nhiêu?',['400','600','200'],0,'600 bằng một phần năm của 3000, nên cao 2000 : 5 = 400.'],['Phóng một ảnh rộng 200 điểm ảnh lên khổ áp phích thì sao?',['Vỡ hình, thấy ô vuông','Nét hơn','Không đổi'],0,'Phóng to không sinh thêm chi tiết, mỗi điểm ảnh chỉ to ra.']]},
{ten:'Ghép hình trong phần mềm vẽ',mo:'Không ai vẽ trăng khuyết bằng tay. Lấy một hình tròn trừ đi một hình tròn là xong.',phan:[
 ['10.13/3','Bốn phép ghép','<p>Hai hình chồng lên nhau tạo ba vùng: riêng A, chung, riêng B. Mỗi phép ghép giữ lại những vùng khác nhau.</p>'],
 ['10.13/4','Trăng khuyết từ hai hình tròn','<p>Phép Hiệu lấy hình <b>dưới</b> trừ hình <b>trên</b>. Nhầm thứ tự thì ra miếng khuyết phía bên kia.</p>']],
 sau:B(['Phép','Giữ lại','Dùng để vẽ'],['Hợp','riêng A, chung, riêng B','đám mây từ nhiều hình tròn'],['Hiệu','riêng hình dưới','trăng khuyết, bánh bị cắn'],['Giao','phần chung','hạt gạo, con mắt'],['Hiệu đối xứng','riêng A và riêng B','vòng khuyên']),
 doan:{h:'Hình tròn vàng nằm dưới, hình tròn khác đè lệch lên trên. Phép Hiệu cho ra gì?',op:['Trăng khuyết màu vàng','Hình hạt gạo','Hai hình tròn dính nhau'],dung:0,vi:'Lấy hình dưới trừ đi phần bị hình trên che, còn lại trăng khuyết vàng.',nut:'1'},
 nho:'Hợp để gộp, Hiệu để khoét, Giao để lấy phần chung. Với phép Hiệu, hình nằm trên là cái dao cắt.',
 hoi:[['Vẽ đám mây từ bốn hình tròn, dùng phép nào?',['Hợp','Giao','Hiệu'],0,'Hợp gộp bốn hình thành một đường viền duy nhất.'],['Hai hình tròn chồng lệch nhau, phép Giao cho hình gì?',['Hình như hạt gạo','Hình vòng khuyên','Trăng khuyết'],0,'Phần chung của hai hình tròn có hai đầu nhọn, giống hạt gạo.']]},
{ten:'Dựng phim trên dòng thời gian',mo:'Quay 20 phút, phim chỉ dài 1 phút. Dựng phim phần lớn là chọn cái để bỏ đi.',phan:[
 ['9.09b/2','Ba vùng trên màn hình','<p>Kho tư liệu chứa mọi thứ đã quay. Bảng phân cảnh là thứ tự người xem sẽ thấy. Khung xem trước để kiểm tra trước khi xuất.</p>'],
 ['9.11b/2','Trim và Split','<p>Trim bỏ đầu, bỏ đuôi của một đoạn. Split cắt đôi, dùng khi chỗ hỏng nằm ở giữa: cắt hai nhát rồi xoá đoạn giữa.</p>'],
 ['11.30u/3','Phụ đề khớp lời','<p>Phụ đề hiện sớm quá thì lộ trước, hiện muộn thì người xem hụt. Mỗi dòng nên đứng đủ lâu để đọc hai lần.</p>']],
 sau:B(['Loại cảnh','Nên dài'],['ảnh tĩnh có ít chữ','3 đến 5 giây'],['cảnh có người nói','hết câu rồi thêm nửa giây'],['chuyển cảnh','dưới 1 giây'])+'<p>Tệp gốc không bị sửa. Phần mềm chỉ ghi lại danh sách việc cần làm, tới lúc xuất mới tạo ra tệp mới.</p>',
 nho:'Chọn đoạn hay, bỏ phần thừa, xếp đúng thứ tự, khớp lời với hình. Tệp gốc vẫn còn nguyên.',
 hoi:[['Giữa đoạn phim có 5 giây bị che ống kính. Làm thế nào?',['Split hai chỗ rồi xoá đoạn giữa','Trim đầu đoạn phim','Quay lại từ đầu'],0,'Trim chỉ bỏ được ở hai đầu.'],['Gửi tệp dự án cho bạn, bạn mở không xem được phim. Vì sao?',['Tệp dự án chỉ ghi cách dựng, phải xuất ra MP4','Phim quá ngắn','Bạn chưa đăng nhập'],0,'Save giữ dự án để sửa tiếp. Muốn người khác xem thì phải xuất tệp phim.']]},
{ten:'Ảnh động từng khung',mo:'Chiếu 12 hình mỗi giây là mắt người đã tưởng chúng chuyển động. Phim hoạt hình sống nhờ sự nhầm lẫn đó.',phan:[
 ['11.28u/1','Mỗi lớp là một khung','<p>Trong GIMP, lớp dưới cùng chiếu đầu tiên rồi lần lượt lên trên. Vẽ khác nhau một chút giữa hai lớp là có chuyển động.</p>'],
 ['11.28u/2','Thời gian của từng khung','<p>200 ms mỗi khung là 5 khung một giây. Khung cuối để lâu hơn thì người xem kịp nhìn kết quả.</p>'],
 ['11.28u/4','Nhờ máy vẽ khung giữa','<p>Blend tự sinh các khung trung gian mờ dần, hình chuyển êm hơn. Đổi lại tệp nặng hơn vì nhiều khung.</p>']],
 sau:B(['Số khung mỗi giây','Cảm giác'],['5','giật, hợp với ảnh vui'],['12','hoạt hình vẽ tay'],['24','phim điện ảnh'],['60','trò chơi, thể thao']),
 nho:'Chuyển động là ảo giác do nhiều hình gần giống nhau hiện nhanh. Thời gian mỗi khung quyết định nhịp.',
 hoi:[['Ảnh động có 8 khung, mỗi khung 250 ms thì dài bao lâu?',['2 giây','8 giây','0,25 giây'],0,'8 × 250 = 2000 ms, tức 2 giây.'],['Ảnh động chạy quá nhanh, nhìn không kịp. Sửa gì?',['Tăng thời gian mỗi khung','Thêm màu','Thu nhỏ ảnh'],0,'Mỗi khung đứng lâu hơn thì nhịp chậm lại.']]},
{on:['5.08','5.09','8.08b','8.09b','8.10b','9.09b','9.10b','9.11b','9.12b','9.13b','10.12','10.13','10.14','10.15','11.25u','11.26u','11.27u','11.28u','11.29u','11.30u']}]}
];
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* đánh số trang và đặt mã địa chỉ cho cả quyển, chỉ làm một lần sau khi mọi tệp đã nạp */
const day=()=>{if(!TONG_HOP.xong){TONG_HOP.xong=1;TONG_HOP.forEach((c,i)=>c.trang.forEach((t,j)=>{t.so=`${i+1}.${j+1}`;if(t.on)t.ten=`Ôn tập chương ${i+1}`;t.ma=t.on?`on-tap-${i+1}`:slug(t.ten||t.lab)}))}return TONG_HOP};
/* các trang tổng hợp cùng chủ đề với một bài: [[mã trang, tên], …] nhiều nhất ba trang */
let LK=null;window.LIEN_TONG_HOP=ma=>{if(!LK){LK={};day().forEach(c=>c.trang.forEach(t=>{const L=t.phan?t.phan.map(p=>p[0].split('/')[0]):t.bai||[];new Set([...L,...(t.bai||[])]).forEach(m=>(LK[m]??=[]).push([t.ma,t.ten]))}))}return(LK[ma]||[]).slice(0,3)};
SACH.push({id:'tong-hop',ten:'Tin học tổng hợp',dong:['Tin học','tổng hợp'],mau:'#23445c',
bia(c,w,h){const X=[.2,.5,.8,.35,.68],Y=[.52,.44,.56,.78,.82];c.strokeStyle='#ffffff40';c.lineWidth=9;[[0,1],[1,2],[0,3],[1,3],[1,4],[2,4],[3,4]].forEach(([a,b])=>{c.beginPath();c.moveTo(X[a]*w,Y[a]*h);c.lineTo(X[b]*w,Y[b]*h);c.stroke()});['#f6bd35','#ee5a3c','#4fa678','#7fb4e8','#c9a5ee'].forEach((m,i)=>{c.fillStyle=m;c.beginPath();c.arc(X[i]*w,Y[i]*h,i===1?78:58,0,7);c.fill()})},
trang(K){const DV=K.DV0,LAB=TIN_LAB(K,DV),TC=TRANG_CANH(K,DV),NG=window.TIN_TN||{};
 day().forEach((c,i)=>{const ch=K.chuong(c.ten,c.mau);ch.so=i+1;c.trang.forEach(t=>{
  if(t.lab){const[o,fn]=LAB[t.lab],s=K.bai({...o,nguon:'tong-hop',so:t.so,ma:t.ma,bg:undefined},fn);return TC.lien(s,Object.keys(NG).filter(m=>NG[m].includes(t.lab)))}
  if(t.phan)return TC.canh(t,ch);if(t.on)return TC.on(t,ch);if(t.loai)return TC.BC.trang(t,ch);
  TC.lien(K.TD.trang(t,ch),t.bai||[])})})}});
})();
