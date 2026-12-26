/* Số liệu sống cho từng bài: SO_LIEU['<id sách>/<tab>'] = {do, bieu}
   do(v, dl, s)   → [[tên, giá trị, đơn vị, mức tối đa (có thì vẽ thanh), số chữ số lẻ], ...]
   bieu(v, dl, s) → {x:[từ, tới, tên trục], y:[...], duong:[{ten, f | lich:[[x,y]], nhat, bac, m}], diem:[{p:[x,y] | () => [x,y], m}], moc:[{x}|{y}], vx:[vạch x], nam}
   v là giá trị điều khiển, dl là dữ liệu bài tự cập nhật (s.dl) */
(()=>{
const lich=(a,m)=>Math.max(m,a.length?a.at(-1)[0]:0),tron=x=>{const k=10**Math.floor(Math.log10(x||1));return Math.ceil(x/k)*k};
const g=[9.8,1.62,3.71],nangHN=n=>{const d=23.44*Math.PI/180*Math.sin(2*Math.PI*(284+n)/365);return 24/Math.PI*Math.acos(-Math.tan(21.03*Math.PI/180)*Math.tan(d))};
const kieuGen=v=>{const G=['AA','Aa','aa'],p=G[v.p],m=G[v.m];let x=0;for(const a of p)for(const b of m)if(a+b==='aa')x++;return x*25};
const dien=v=>{const i1=v.m?v.U/4:v.U/(4+v.R),i2=v.m?v.U/v.R:i1;return[v.m?i1+i2:i1,i1*i1*4,i2*i2*v.R]};
const AS=[1967,1967,1967,1967,1967,1984,1995,1997,1997,1999,2025],soNuoc=y=>AS.filter(n=>n<=y).length;
window.SO_LIEU={
/* Toán */
'toan/Hàm bậc hai':{do:({a,b,c})=>{const D=b*b-4*a*c;return a?[['Δ = b² − 4ac',D,'',0,2],['Số giao điểm với Ox',D<0?0:D===0?1:2,'điểm',2]]:[['Hệ số góc',b,'',0,1]]}},
'toan/Tích phân':{do:({n})=>{const r=(n+1)*(2*n+1)/(2*n*n);return[['Tổng các đĩa',16*Math.PI/3*r,'',42,2],['Sai lệch',(r-1)*100,'%',90,1]]},bieu:({n})=>{const e=n=>((n+1)*(2*n+1)/(2*n*n)-1)*100;return{x:[2,40,'Số đĩa'],y:[0,100,'Sai lệch (%)'],vx:[2,10,20,30,40],duong:[{f:e}],diem:[{p:[n,e(n)]}]}}},
'toan/Xác suất':{do:(v,d)=>[['Số lần gieo',d.n||0,'lần'],['Tỉ lệ ra tổng 7',d.lich?.at(-1)?.[1]||0,'%',50,1]],bieu:(v,d)=>({x:[0,tron(Math.max(10,d.n||0)),'Số lần gieo'],y:[0,50,'Tỉ lệ ra 7 (%)'],vx:[0,.5,1].map(k=>k*tron(Math.max(10,d.n||0))),duong:[{ten:'Thực tế',lich:d.lich||[]},{ten:'Lí thuyết 16,7%',f:()=>100/6,nhat:1}]})},
/* Hóa học */
'hoa-hoc/Pin điện hóa':{do:v=>[['Suất điện động chuẩn',[1.1,.78,1.56][v.k],'V',1.6,2]]},
'hoa-hoc/Thang pH':{do:v=>[['pH',v.p,'',14,1],['pOH (25 °C)',14-v.p,'',14,1]]},
/* Sinh học */
'sinh-hoc/ADN':{do:v=>{const A=Math.round(v.n*2*v.a/100),G=v.n-A;return[['A = T',A,'nu',30],['G = C',G,'nu',30],['Liên kết hydrogen',2*A+3*G,'',90],['Chiều dài',v.n*3.4,'Å',102]]}},
'sinh-hoc/Di truyền':{do:v=>{const x=kieuGen(v);return[['Hạt vàng',100-x,'%',100],['Hạt xanh',x,'%',100]]}},
'sinh-hoc/Sinh thái':{do:v=>['Cỏ','Châu chấu','Ếch','Rắn'].map((t,i)=>[t,v.e*10**-i,'kcal',v.e])},
/* Lịch sử */
'lich-su/ASEAN':{do:v=>[['Thành viên',soNuoc(v.y),'nước',11]],bieu:v=>({x:[1967,2025,'Năm'],y:[0,12,'Số thành viên'],vx:[1967,1984,1999,2025],nam:1,duong:[{bac:1,lich:[...new Set(AS)].map(y=>[y,soNuoc(y)])}],diem:[{p:[v.y,soNuoc(v.y)],m:1}]})},
/* Địa lí */
'dia-li/Bốn mùa':{do:v=>[['Độ dài ngày ở Hà Nội',nangHN([80,173,266,356][v.k]),'giờ',24,1]],bieu:v=>{const n=[80,173,266,356][v.k];return{x:[1,365,'Ngày thứ mấy trong năm'],y:[10,14,'Số giờ có nắng'],vx:[1,80,173,266,356],duong:[{f:nangHN}],diem:[{p:[n,nangHN(n)],m:1}]}}},
'dia-li/Gió phơn':{do:v=>{const d=28-v.h*.006;return[['Đỉnh núi',d,'°C',45,1],['Chân khuất gió',d+v.h*.01,'°C',45,1]]},bieu:v=>{const d=28-v.h*.006;return{x:[0,3000,'Độ cao (m)'],y:[0,45,'Nhiệt độ (°C)'],vx:[0,1000,2000,3000],duong:[{ten:'Sườn đón gió',f:h=>h<=v.h?28-h*.006:NaN},{ten:'Sườn khuất gió',f:h=>h<=v.h?d+(v.h-h)*.01:NaN}],diem:[{p:[0,28]},{p:[0,d+v.h*.01],m:1}]}}},
/* Kinh tế và Pháp luật */
'kinh-te-phap-luat/Cung cầu':{do:v=>[['Lượng cung',3*v.p-25,'cân',100],['Lượng cầu',100-2*v.p,'cân',100]],bieu:v=>({x:[0,100,'Lượng (cân)'],y:[0,50,'Giá (nghìn đồng)'],duong:[{ten:'Cung',f:q=>(q+25)/3},{ten:'Cầu',f:q=>(100-q)/2}],moc:[{y:v.p}],diem:[{p:[3*v.p-25,v.p]},{p:[100-2*v.p,v.p],m:1}]})},
'kinh-te-phap-luat/Chi tiêu':{do:v=>[['Thiết yếu',v.t*v.a/100,'nghìn',v.t],['Mong muốn',v.t*v.b/100,'nghìn',v.t],['Tiết kiệm',v.t*Math.max(0,100-v.a-v.b)/100,'nghìn',v.t],['Tiết kiệm một năm',v.t*Math.max(0,100-v.a-v.b)*.12,'nghìn']]},
/* Công nghệ */
'cong-nghe/Mạch điện':{do:v=>{const[I,a,b]=dien(v);return[['Dòng chính',I,'A',9,2],['Điện áp',v.U,'V',12],['Bóng 1',a,'W',36,1],['Bóng 2',b,'W',72,1]]}},
'cong-nghe/Bánh răng':{do:v=>[['Bánh dẫn',60,'vòng/phút',120],['Bánh bị dẫn',60*v.a/v.b,'vòng/phút',120,1]]},
/* Tin học */
'tong-hop/Số hóa âm thanh':{do:(v,d)=>[['Dung lượng',v.n*v.b,'bit',240],['Sai lệch trung bình',d.sai||0,'%',30,1]]},
'tong-hop/Vòng lặp while':{do:(v,d)=>[['a',d.a?.at(-1)[1]??v.a,'',24],['b',d.b?.at(-1)[1]??v.b,'',24]],bieu:(v,d)=>{const n=Math.max(4,lich(d.a||[],0));return{x:[0,n,'Lượt lặp'],y:[0,Math.max(v.a,v.b),'Giá trị'],vx:[0,n/2,n],duong:[{ten:'a',lich:d.a||[],m:1},{ten:'b',lich:d.b||[],m:0}],diem:[{p:d.a?.at(-1)||[0,v.a],m:1},{p:d.b?.at(-1)||[0,v.b],m:0}]}}},
'tong-hop/Tìm kiếm':{do:(v,d)=>[['Số lần so sánh',d.n||0,'lần',15],['Còn phải xét',d.con??15,'ô',15]]},
'tong-hop/Sắp xếp nổi bọt':{do:(v,d)=>[['So sánh',d.cmp||0,'lần',28],['Đổi chỗ',d.sw||0,'lần',28]],bieu:(v,d)=>({x:[0,28,'Số lần so sánh'],y:[0,28,'Số cặp còn sai thứ tự'],duong:[{lich:d.lich||[]}],diem:[{p:d.lich?.at(-1)||[0,0],m:1}]})},
'tong-hop/Độ phức tạp':{bieu:v=>({x:[2,64,'Kích thước dữ liệu n'],y:[0,4096,'Số phép tính'],vx:[2,16,32,48,64],moc:[{x:v.n}],duong:[{ten:'O(log n)',f:Math.log2,m:2},{ten:'O(n)',f:n=>n,m:0},{ten:'O(n log n)',f:n=>n*Math.log2(n),m:3},{ten:'O(n²)',f:n=>n*n,m:1}],diem:[{p:[v.n,v.n**2],m:1},{p:[v.n,v.n*Math.log2(v.n)],m:3}]})},
'tong-hop/Mô hình hộp CSS':{do:v=>[['Rộng nhìn thấy',200+2*(v.p+v.b),'px',400],['Rộng kể cả lề',200+2*(v.p+v.b+v.m),'px',400]]},
'tong-hop/Học có giám sát':{do:(v,d)=>[['Độ chính xác',(d.ok||0)*5,'%',100],['Đoán nhầm',20-(d.ok||0),'quả',20]]},
'tong-hop/Học không giám sát':{do:(v,d)=>[['Cách tâm trung bình',d.lich?.at(-1)?.[1]||0,'',2,2]],bieu:(v,d)=>{const n=Math.max(4,lich(d.lich||[],0));return{x:[1,n,'Lượt'],y:[0,2,'Khoảng cách tới tâm'],vx:[1,n],duong:[{lich:d.lich||[]}],diem:d.lich?.length?[{p:d.lich.at(-1),m:1}]:[]}}},
'tong-hop/Tự động hóa và AI':{do:(v,d)=>[['Nhận đúng cây lạ',(d.dg||0)/8*100,'%',100]],bieu:v=>{const D=n=>window.DUNG_CAY?window.DUNG_CAY(n)/8*100:0,L=Array.from({length:17},(_,n)=>[n,D(n)]);return{x:[0,16,'Số cây mẫu đã dạy'],y:[0,100,'Nhận đúng (%)'],vx:[0,4,8,12,16],duong:[{lich:L,bac:1}],diem:[{p:[v.n,D(v.n)],m:1}]}}},
'tong-hop/Bảng tính sống':{do:(v,d)=>[['Kết quả',d.r||0,'',50,2],['Điểm đang sửa',v.d,'điểm',10,1]]},
'tong-hop/Mô phỏng lan truyền':{do:(v,d)=>[['Đang bệnh',d.benh?.at(-1)[1]||0,'người',128],['Đã khỏi',d.khoi?.at(-1)[1]||0,'người',128]],bieu:(v,d)=>{const n=Math.max(10,lich(d.benh||[],0));return{x:[0,n,'Ngày'],y:[0,128,'Số người'],vx:[0,n/2,n],duong:[{ten:'Đang bệnh',lich:d.benh||[],m:1},{ten:'Đã khỏi',lich:d.khoi||[],m:0}],diem:[{p:d.benh?.at(-1)||[0,1],m:1},{p:d.khoi?.at(-1)||[0,0],m:0}]}}},
};
})();

/* Vật lí */
(()=>{
const G=9.8,rad=Math.PI/180,gs=[9.8,1.62,3.71],d=(s,k)=>()=>s.dl?.[k]||0;
Object.assign(SO_LIEU,{
'vat-li/Đồ thị chuyển động':{do:(v,_,s)=>[['Vận tốc',d(s,'v'),'m/s',22,1],['Tọa độ',d(s,'x'),'m',96,1]],bieu:(v,_,s)=>({x:[0,6,'Thời gian (s)'],y:[-20,100,'Tọa độ (m)'],vx:[0,2,4,6],duong:[{f:t=>v.v*t+v.a*t*t/2}],diem:[{p:()=>[s.dl?.t||0,s.dl?.x||0],m:1}]})},
'vat-li/Ném xiên':{do:v=>{const a=v.g*rad;return[['Tầm xa',v.v**2*Math.sin(2*a)/G,'m',42,1],['Độ cao',(v.v*Math.sin(a))**2/2/G,'m',21,1]]},bieu:v=>{const R=g=>v.v**2*Math.sin(2*g*rad)/G;return{x:[0,90,'Góc ném (độ)'],y:[0,42,'Tầm xa (m)'],vx:[0,30,45,60,90],duong:[{f:R}],diem:[{p:[v.g,R(v.g)],m:1}]}}},
'vat-li/Rơi tự do':{do:(v,_,s)=>[['Bi chạm đáy',s.tg?.(v,0)||0,'s',2,2],['Lông chạm đáy',s.tg?.(v,1)||0,'s',5,2]],bieu:(v,_,s)=>{const T=s.tg?.(v,1)||1,B=s.tg?.(v,0)||1,F=(vt,E)=>t=>t<=E+1e-9?(v.k?G*t:vt*Math.tanh(G*t/vt)):NaN;const y=Math.ceil(G*Math.sqrt(2*v.h/G));return{x:[0,T,'Thời gian (s)'],y:[0,y,'Tốc độ (m/s)'],vx:[0,T/2,T],duong:v.k?[{ten:'Cả hai',f:F(1,T)}]:[{ten:'Bi thép',f:F(30,B)},{ten:'Lông chim',f:F(1.2,T)}],diem:v.k?[{p:()=>{const t=Math.min(s.dl?.t||0,T);return[t,F(1,T)(t)]}}]:[{p:()=>{const t=Math.min(s.dl?.t||0,B);return[t,F(30,B)(t)]}},{p:()=>{const t=Math.min(s.dl?.t||0,T);return[t,F(1.2,T)(t)]},m:1}]}}},
'vat-li/Định luật II Newton':{do:v=>{const m=Math.min(v.F,v.u*v.m*G);return[['Gia tốc',(v.F-m)/v.m,'m/s²',40,2],['Hợp lực',v.F-m,'N',40,1]]},bieu:v=>{const a=F=>Math.max(0,(F-v.u*v.m*G)/v.m),y=Math.max(2,Math.ceil(40/v.m));return{x:[0,40,'Lực kéo (N)'],y:[0,y,'Gia tốc (m/s²)'],duong:[{f:a}],diem:[{p:[v.F,a(v.F)],m:1}]}}},
'vat-li/Mặt phẳng nghiêng':{do:v=>{const a=v.g*rad;return[['Gia tốc trượt',Math.tan(a)>v.u?G*(Math.sin(a)-v.u*Math.cos(a)):0,'m/s²',9,2],['Góc giới hạn',Math.atan(v.u)/rad,'°',60,1]]},bieu:v=>{const h=g=>Math.max(0,G*(Math.sin(g*rad)-v.u*Math.cos(g*rad)));return{x:[0,60,'Góc nghiêng (độ)'],y:[0,9,'Gia tốc (m/s²)'],vx:[0,15,30,45,60],duong:[{f:h}],moc:[{x:Math.atan(v.u)/rad}],diem:[{p:[v.g,h(v.g)],m:1}]}}},
'vat-li/Vật nổi, vật chìm':{do:v=>{const r=[920,1000,13600][v.k],c=Math.min(1,v.d/r);return[['Phần chìm',c*100,'%',100],['Trọng lượng',v.d*.001*G,'N',30,1],['Lực đẩy',r*.001*G*c,'N',30,1]]}},
'vat-li/Lò xo':{do:v=>[['Lực kéo',v.m*G,'N',20,1],['Độ giãn',v.m*G/v.k*100,'cm',70,1]],bieu:v=>({x:[0,70,'Độ giãn (cm)'],y:[0,20,'Lực (N)'],duong:[{f:x=>v.k*x/100}],diem:[{p:[v.m*G/v.k*100,v.m*G],m:1}]})},
'vat-li/Bảo toàn cơ năng':{do:(v,_,s)=>[['Động năng',d(s,'Kd'),'J',30,1],['Thế năng',d(s,'U'),'J',30,1]],bieu:(v,_,s)=>{const U=x=>G*.075*(x*x-4)**2;return{x:[-3.3,3.3,'Vị trí trên máng (m)'],y:[0,30,'Năng lượng (J)'],vx:[-2,0,2],duong:[{ten:'Thế năng',f:U},{ten:'Cơ năng lúc thả',f:()=>G*v.h,nhat:1}],diem:[{p:()=>[s.dl?.x??-3,s.dl?.U||0],m:1}]}}},
'vat-li/Va chạm':{do:(v,_,s)=>{const [a,b]=s.sau?.(v)||[0,0],E=(x,y)=>(v.m*x*x+v.n*y*y)/2;return[['Động lượng trước',v.m*v.v+v.n*v.w,'kg·m/s',0,1],['Động lượng sau',v.m*a+v.n*b,'kg·m/s',0,1],['Động năng trước',E(v.v,v.w),'J',85,1],['Động năng sau',E(a,b),'J',85,1]]}},
'vat-li/Chuyển động tròn':{do:v=>[['Lực hướng tâm',v.m*v.v**2/v.r,'N',216,1],['Chu kì',2*Math.PI*v.r/v.v,'s',9.5,2]],bieu:v=>{const F=x=>v.m*x*x/v.r,y=Math.max(5,Math.ceil(F(6)));return{x:[0,6,'Tốc độ (m/s)'],y:[0,y,'Lực hướng tâm (N)'],vx:[0,2,4,6],duong:[{f:F}],diem:[{p:[v.v,F(v.v)],m:1}]}}},
'vat-li/Con lắc':{do:v=>{const T=2*Math.PI*Math.sqrt(v.l/gs[v.g]);return[['Chu kì T',T,'s',7,2],['Tần số f',1/T,'Hz',1,2]]},bieu:(v,_,s)=>{const w=Math.sqrt(gs[v.g]/v.l);return{x:[0,4*Math.PI/w,'Thời gian (s)'],y:[-20,20,'Góc lệch (độ)'],duong:[{f:t=>20*Math.cos(w*t)}],diem:[{p:()=>{const p=(s.dl?.ph||0)%(4*Math.PI);return[p/w,20*Math.cos(p)]},m:1}]}}},
'vat-li/Dao động điều hòa':{do:(v,_,s)=>[['Li độ x',d(s,'x'),'cm',0,1],['Vận tốc',d(s,'v'),'cm/s',0,0],['Chu kì',1/v.f,'s',5,2],['Tần số góc',2*Math.PI*v.f,'rad/s',7.6,2]]},
'vat-li/Cộng hưởng':{bieu:(v,_,s)=>({x:[.4,1.6,'Tần số rung (Hz)'],y:[0,10,'Biên độ con lắc 1 Hz (lần)'],vx:[.4,.7,1,1.3,1.6],duong:[{f:x=>s.kd?.({...v,f:x})||0}],diem:[{p:[v.f,s.kd?.(v)||0],m:1}]})},
'vat-li/Sóng truyền đi':{do:v=>[['Bước sóng',v.v/v.f,'m',6,2],['Chu kì',1/v.f,'s',2.5,2]]},
'vat-li/Giao thoa sóng nước':{do:(v,_,s)=>v.k?[['Điểm cực đại giữa hai nguồn',s.so?.(v)||0,'điểm',15],['Tỉ số d / λ',v.d/v.l,'',8,1]]:[['Bước sóng',v.l,'cm',1.5,1]]},
'vat-li/Sóng dừng':{do:(v,_,s)=>{const r=s.tinh?.(v)||{l:1,f:1};return[['Bước sóng',r.l,'m',4.8,2],['Tần số',r.f,'Hz',150,1]]}},
'vat-li/Giao thoa ánh sáng':{do:(v,_,s)=>[['Khoảng vân',s.i?.(v)||0,'mm',5.3,2],['Số vân sáng',s.sang?.(v)||0,'vân',121]]},
'vat-li/Điện trường':{do:(v,_,s)=>[['Cường độ tại trung điểm',Math.abs(s.E?.(v)||0),'V/m',21600]]},
'vat-li/Mạch điện kín':{do:v=>{const I=v.E/(v.r+v.R);return[['Dòng điện',I,'A',24,2],['Hiệu điện thế',I*v.R,'V',12,2]]},bieu:v=>{const P=R=>v.E**2*R/(R+v.r)**2;return{x:[0,12,'Điện trở ngoài (Ω)'],y:[0,Math.ceil(P(v.r)*1.1),'Công suất (W)'],duong:[{f:P}],moc:[{x:v.r}],diem:[{p:[v.R,P(v.R)],m:1}]}}},
'vat-li/Nóng chảy và sôi':{do:(v,_,s)=>{const p=s.pha?.(v.Q)||{d:1,n:0,h:0};return[['Nước đá',p.d,'kg',1,2],['Nước lỏng',p.n,'kg',1,2]]},bieu:v=>{const N=[[0,-20],[42,0],[376,0],[796,100],[3056,100],[3076,110]],t=Q=>{for(let i=1;i<6;i++)if(Q<=N[i][0])return N[i-1][1]+(Q-N[i-1][0])/(N[i][0]-N[i-1][0])*(N[i][1]-N[i-1][1]);return 110};return{x:[0,3076,'Nhiệt lượng (kJ)'],y:[-20,120,'Nhiệt độ (°C)'],vx:[0,796,1500,3056],duong:[{lich:N}],diem:[{p:[v.Q,t(v.Q)],m:1}]}}},
'vat-li/Khí lí tưởng':{do:v=>[['Áp suất p',.1*8.314*v.T/v.V,'kPa',500],['Nhiệt độ',v.T-273,'°C',330]],bieu:v=>({x:[1,5,'Thể tích (lít)'],y:[0,500,'Áp suất (kPa)'],vx:[1,2,3,4,5],duong:[{ten:v.T+' K',f:V=>.8314*v.T/V},...(v.T===300?[]:[{ten:'300 K',f:V=>.8314*300/V,nhat:1}])],diem:[{p:[v.V,.8314*v.T/v.V],m:1}]})},
'vat-li/Lực từ':{do:v=>[['Lực từ',Math.abs(v.B*v.I*.1)*1000,'mN',250]],bieu:v=>({x:[0,5,'Dòng điện (A)'],y:[0,250,'Lực từ (mN)'],vx:[0,1,2,3,4,5],duong:[{f:I=>v.B*I*100}],diem:[{p:[Math.abs(v.I),v.B*Math.abs(v.I)*100],m:1}]})},
'vat-li/Cảm ứng điện từ':{do:(v,_,s)=>[['Suất điện động',d(s,'e'),'mV',0,0],['Giá trị lớn nhất',s.dinh?.(v)||0,'mV',340]],bieu:(v,_,s)=>{const T=v.f?1/v.f:1,m=Math.max(50,Math.ceil((s.dinh?.(v)||0)/50)*50);return{x:[0,T,'Thời gian (s)'],y:[-m,m,'Suất điện động (mV)'],vx:[0,T/2,T],duong:[{f:t=>s.e?s.e(v,2*Math.PI*v.f*t):0}],diem:[{p:()=>{const p=(s.dl?.ph||0)%(2*Math.PI);return[p/2/Math.PI*T,s.e?.(v,p)||0]},m:1}]}}},
'vat-li/Máy phát xoay chiều':{do:(v,_,s)=>[['Tức thời',d(s,'e'),'V',0,0],['Hiệu dụng',(s.E0?.(v)||0)/Math.SQRT2,'V',800]],bieu:(v,_,s)=>{const E=s.E0?.(v)||1,m=Math.ceil(E/50)*50,T=2000/v.n;return{x:[0,T,'Thời gian (ms)'],y:[-m,m,'Suất điện động (V)'],vx:[0,T/2,T],duong:[{f:t=>E*Math.sin(2*Math.PI*v.n*t/1000)}],diem:[{p:()=>{const p=s.dl?.ph||0;return[p/4/Math.PI*T,E*Math.sin(p)]},m:1}]}}},
'vat-li/Phóng xạ':{do:v=>[['Còn lại',Math.round(64*2**-v.t),'hạt',64],['Đã phân rã',64-Math.round(64*2**-v.t),'hạt',64]],bieu:v=>({x:[0,6,'Số chu kì bán rã'],y:[0,64,'Hạt nhân còn lại'],vx:[0,1,2,3,4,5,6],duong:[{f:t=>64*2**-t}],diem:[{p:[v.t,64*2**-v.t],m:1}]})},
'vat-li/Năng lượng liên kết':{do:v=>[['Liên kết riêng',[1.11,7.07,7.68,8.79,8.43,7.59][v.k],'MeV',9,2]],bieu:v=>{const P=[[2,1.11],[3,2.57],[4,7.07],[7,5.61],[12,7.68],[16,7.98],[20,8.03],[56,8.79],[84,8.72],[120,8.5],[132,8.43],[197,7.92],[208,7.87],[235,7.59],[238,7.57]];return{x:[0,240,'Số khối A'],y:[0,10,'MeV mỗi hạt'],vx:[0,56,120,180,240],duong:[{lich:P}],diem:[{p:[[2,1.11],[4,7.07],[12,7.68],[56,8.79],[132,8.43],[235,7.59]][v.k],m:1}]}}},
'vat-li/Phản ứng dây chuyền':{do:(v,q)=>[['Hạt nhân đã vỡ',q.tong||0,'hạt',128]],bieu:(v,q)=>{const L=q.lich||[[0,4]],y=Math.max(8,...L.map(p=>p[1]));return{x:[0,10,'Thế hệ'],y:[0,Math.ceil(y),'Số phân hạch'],vx:[0,2,4,6,8,10],duong:[{lich:L}],diem:[{p:L.at(-1),m:1}]}}},
});
})();
