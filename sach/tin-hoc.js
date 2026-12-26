/* Sách Tin học lớp 3–12. Mỗi bài đi qua bốn chặng: Đoán, Thử, Chốt, Kiểm tra.
   Dữ liệu ở tin-du-lieu.js (từ kịch bản video) và tin-tu-soan.js; đồ vật, nhân vật ở do-vat.js; thí nghiệm ở tin-lab.js. */
(()=>{
const TRANG={3:'#ffdcaa',4:'#f9c9bb',5:'#f4cbe0',6:'#decff2',7:'#cad5f4',8:'#bfe2f2',9:'#b9e6df',10:'#c8e8c3',11:'#e2eab0',12:'#f7e09c'};
const BIA={3:'#c57617',4:'#d9573a',5:'#c4487f',6:'#7a4fb5',7:'#4a63c2',8:'#2684b8',9:'#17857a',10:'#3a8a3f',11:'#7f8a1a',12:'#b5811a'};
/* chủ đề của từng lớp: [bài cuối, tên] */
const CD={3:[[5,'Máy tính và em'],[6,'Mạng máy tính và Internet'],[9,'Sắp xếp và tìm thông tin'],[10,'Giữ an toàn thông tin'],[13,'Ứng dụng tin học'],[16,'Giải quyết vấn đề']],
4:[[2,'Máy tính và em'],[3,'Mạng máy tính và Internet'],[5,'Tìm kiếm và lưu trữ'],[6,'Bản quyền phần mềm'],[12,'Ứng dụng tin học'],[16,'Lập trình trực quan']],
5:[[1,'Máy tính và em'],[2,'Mạng máy tính và Internet'],[4,'Tìm kiếm và lưu trữ'],[5,'Bản quyền thông tin'],[9,'Ứng dụng tin học'],[16,'Lập trình trực quan']],
6:[[3,'Máy tính và cộng đồng'],[5,'Mạng máy tính và Internet'],[8,'Tìm kiếm và trao đổi thông tin'],[9,'An toàn thông tin'],[14,'Ứng dụng tin học'],[17,'Thuật toán và chương trình']],
7:[[3,'Máy tính và cộng đồng'],[4,'Trao đổi thông tin'],[5,'Ứng xử trên mạng'],[10,'Bảng tính'],[13,'Trình chiếu'],[16,'Thuật toán']],
8:[[1,'Máy tính và cộng đồng'],[3,'Thông tin trong môi trường số'],[4,'Đạo đức và văn hóa số'],[7,'Bảng tính'],[11,'Văn bản và trình chiếu'],[15,'Lập trình trực quan'],[16,'Hướng nghiệp']],
9:[[1,'Thế giới kĩ thuật số'],[4,'Chất lượng thông tin và pháp lí'],[8,'Mô phỏng và hợp tác'],[13,'Bảng tính nâng cao'],[16,'Giải quyết vấn đề'],[17,'Hướng nghiệp']],
10:[[7,'Máy tính và xã hội tri thức'],[10,'Mạng máy tính và Internet'],[11,'Đạo đức, pháp luật, văn hóa số'],[15,'Thiết kế đồ họa'],[32,'Lập trình Python'],[34,'Hướng nghiệp']],
11:[[5,'Máy tính và hệ điều hành'],[8,'Lưu trữ, tìm kiếm, trao đổi'],[9,'Giao tiếp an toàn'],[15,'Cơ sở dữ liệu'],[16,'Hướng nghiệp']],
12:[[2,'Trí tuệ nhân tạo'],[5,'Mạng máy tính'],[6,'Ứng xử trong không gian mạng'],[18,'Trang web với HTML và CSS'],[21,'Hướng nghiệp']]};
const NHANH={'5b':'Làm đồ thủ công theo video','8b':'Chỉnh sửa ảnh số','9b':'Làm video'};
/* trang thí nghiệm đi kèm từng bài: tên mô hình ở tin-lab.js, hoặc tên một trang của quyển Tin học tổng hợp.
   Thêm trang mới thì thêm vào cuối, vì địa chỉ -tn1, -tn2 của trang cũ đã được chia sẻ */
const TN={'3.05':['Gõ phím'],'3.08':['Cây thư mục'],'3.10':['Mật khẩu mạnh, mật khẩu yếu'],'3.14':['Sai thứ tự thì hỏng'],'3.13':['Kéo thả'],'3.15':['Đèn giao thông'],'4.02':['Gõ phím'],'4.05':['Cây thư mục'],'4.08':['Trang chiếu đọc được từ cuối lớp'],'4.12':['Gõ phím'],'4.14':['Mèo vẽ hình'],'5.04':['Cây thư mục'],'5.06':['Ảnh nằm trong chữ'],'5.10':['Sai thứ tự thì hỏng'],'5.11':['Mèo vẽ hình'],'5.13':['Đèn giao thông'],
'6.03':['Cộng nhị phân','Đổi số sang nhị phân'],'6.04':['Lắp mạng ở nhà'],'6.09':['Mật khẩu mạnh, mật khẩu yếu','Tin nhắn lừa đảo'],'6.15':['Đưa robot về cờ'],'6.16':['Đèn giao thông'],'6.17':['Mèo vẽ hình'],'7.08':['Bảng tính sống'],'7.14':['Tìm kiếm'],'7.15':['Tìm kiếm'],'7.16':['Sắp xếp nổi bọt'],'8.02':['Tin giả lan trong lớp'],'8.07':['Biểu đồ'],'8.08':['Ảnh nằm trong chữ'],'8.10':['Trang chiếu đọc được từ cuối lớp'],'8.12':['Mèo vẽ hình'],'8.09b':['Điểm ảnh và vectơ'],'9.05':['Mô phỏng lan truyền'],'9.14':['Đưa robot về cờ'],'9.13a':['Biểu đồ'],
'10.03':['Chữ viết thành số'],'10.04':['Cộng nhị phân','Đổi số sang nhị phân'],'10.05':['Cổng logic'],'10.06':['Số hóa âm thanh','Màu và điểm ảnh'],'10.08':['Lắp mạng ở nhà'],'10.09':['Mật khẩu mạnh, mật khẩu yếu','Tin nhắn lừa đảo'],'10.12':['Điểm ảnh và vectơ'],'10.14':['Đường cong Bézier'],'10.16':['Bàn chạy Python'],'10.17':['Biến và phép gán'],'10.19':['Rẽ nhánh if'],'10.20':['Vòng lặp for'],'10.21':['Vòng lặp while'],'10.23':['Danh sách'],'10.27':['Hàm'],
'11.01':['Hệ điều hành'],'11.04':['Bên trong máy tính','Cổng logic','Một lệnh đi qua CPU'],'11.09':['Tin nhắn lừa đảo'],'11.13':['Khóa và liên kết'],'11.14':['Truy vấn SQL','Bàn chạy SQL'],'11.17k':['Mảng hai chiều'],'11.19k':['Tìm kiếm'],'11.21k':['Sắp xếp nổi bọt'],'11.24k':['Độ phức tạp'],'11.23u':['Khóa và liên kết'],
'12.01':['Tự động hóa và AI'],'12.03':['Hub và switch'],'12.04':['Giao thức TCP/IP','Tên miền và DNS'],'12.07':['Cây thẻ HTML','Bàn dựng trang web'],'12.15':['Màu và điểm ảnh'],'12.16':['Mô hình hộp CSS'],'12.17':['Độ ưu tiên CSS'],'12.25k':['Học có giám sát','Học không giám sát'],'12.29k':['Mô phỏng lan truyền']};

window.TIN_TN=TN;
const tach=ma=>{const m=ma.match(/^(\d+)\.(\d+)([abku]?)$/);return{g:+m[1],n:+m[2],x:m[3]}};
const soBai=ma=>{const{g,n,x}=tach(ma);if(g===4&&n===12)return x==='a'?'12A':'12B';if((g===5&&(n===8||n===9)||g===8&&n>=8&&n<=11))return n+(x==='b'?'B':'A');return n+(x==='a'?'A':x==='b'?'B':'')};
const nhom=ma=>{const{g,n,x}=tach(ma);if(x==='k')return g===11?'Khoa học máy tính: kĩ thuật lập trình':n<25?'Khoa học máy tính: thiết kế mạng':'Khoa học máy tính: học máy, dữ liệu, mô phỏng';
  if(x==='u')return g===11?(n<25?'Tin học ứng dụng: thực hành cơ sở dữ liệu':'Tin học ứng dụng: ảnh và phim'):n<23?'Tin học ứng dụng: kết nối thiết bị':'Tin học ứng dụng: làm trang web';return x==='b'&&NHANH[g+'b']||CD[g].find(c=>n<=c[0])[1]};
const thuTu=ma=>{const{g,n,x}=tach(ma);let nh=0;if(g>10)nh={'':0,k:1,u:2}[x];else if(g===9)nh=n<9?0:x==='a'?1:x==='b'?2:3;else if(g===8)nh=n<8?0:n>11?3:x==='b'?2:1;else if(g===5)nh=n<8?0:n>9?3:x==='b'?2:1;return g*1e6+nh*1e4+n*10+(x==='a'?0:1)};
const DS=Object.keys(TIN).sort((a,b)=>thuTu(a)-thuTu(b));

/* *chữ* là in đậm; dấu sao thật (phép nhân, luỹ thừa) viết \* */
const sao=(s,b)=>s.replace(/\\\*/g,'\u0001').replace(/\*([^*]+)\*/g,b).replace(/\u0001/g,'*'),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),dam=s=>sao(esc(s),'<b>$1</b>'),tho=s=>sao(String(s),'$1');

/* ---------- máy tính công thức nhỏ cho cảnh bảng tính ---------- */
const TINH=o=>{const nho={},so=v=>{if(typeof v==='number')return v;const s=String(v??'').trim();return /^-?\d+([.,]\d+)?%?$/.test(s)?(s.endsWith('%')?.01:1)*parseFloat(s.replace(',','.')):NaN};
  const ph=v=>v===''?0:so(v); // ô trống trong phép tính là 0
  const lay=r=>{r=r.replace(/\$/g,'');if(r in nho)return nho[r];nho[r]=NaN;const v=o[r];return nho[r]=typeof v==='string'&&v[0]==='='?tinh(v.slice(1)):v==null?'':isNaN(so(v))?String(v):so(v)};
  const vung=(a,b)=>{const p=x=>x.replace(/\$/g,'').match(/([A-Z]+)(\d+)/),[,c1,r1]=p(a),[,c2,r2]=p(b),R=[];for(let r=+r1;r<=+r2;r++)for(let c=c1.charCodeAt(0);c<=c2.charCodeAt(0);c++)R.push(lay(String.fromCharCode(c)+r));return R};
  const tinh=s=>{const T=s.match(/"[^"]*"|\$?[A-Z]+\$?\d+|[A-Z]+(?=\()|\d+(?:\.\d+)?|<=|>=|<>|[-+*\/^&()=<>,;:%]/gi)||[];let i=0;
    const dk=c=>{const m=String(c).match(/^(<=|>=|<>|<|>|=)?(.*)$/),x=so(m[2]),d=m[1]||'=';return v=>{const a=isNaN(x)?String(v).toLowerCase():so(v),b=isNaN(x)?m[2].toLowerCase():x;return d==='='?a===b:d==='<>'?a!==b:d==='<'?a<b:d==='>'?a>b:d==='<='?a<=b:a>=b}};
    const HAM={SUM:(...a)=>a.flat().map(so).filter(x=>!isNaN(x)).reduce((x,y)=>x+y,0),COUNT:(...a)=>a.flat().filter(x=>!isNaN(so(x))&&x!=='').length,COUNTA:(...a)=>a.flat().filter(x=>x!=='').length,MAX:(...a)=>Math.max(...a.flat().map(so).filter(x=>!isNaN(x))),MIN:(...a)=>Math.min(...a.flat().map(so).filter(x=>!isNaN(x))),
      AVERAGE:(...a)=>HAM.SUM(...a)/HAM.COUNT(...a),IF:(c,a,b)=>c?a:b??false,AND:(...a)=>a.every(Boolean),OR:(...a)=>a.some(Boolean),ROUND:(x,n)=>Math.round(x*10**n)/10**n,COUNTIF:(v,c)=>v.filter(dk(c)).length,SUMIF:(v,c,t)=>v.reduce((s,x,k)=>s+(dk(c)(x)?so((t||v)[k])||0:0),0)};
    const goc=()=>{const t=T[i++];if(t==='('){const v=ss();i++;return v}if(t==='-')return-ph(goc());if(t==='+')return goc();if(t[0]==='"')return t.slice(1,-1);if(T[i]==='('&&/^[A-Z]+$/i.test(t)){i++;const a=[];while(T[i]!==')'){a.push(ss());if(T[i]===','||T[i]===';')i++}i++;return(HAM[t.toUpperCase()]||(()=>NaN))(...a)}
      if(/^\$?[A-Z]+\$?\d+$/i.test(t)){if(T[i]===':'){i++;return vung(t,T[i++])}return lay(t)}return parseFloat(t)};
    const mu=()=>{let a=goc();while(T[i]==='^'){i++;a=ph(a)**ph(goc())}if(T[i]==='%'){i++;a=ph(a)/100}return a},nhan=()=>{let a=mu();while(T[i]==='*'||T[i]==='/'){const d=T[i++],b=mu();a=d==='*'?ph(a)*ph(b):ph(a)/ph(b)}return a},cong=()=>{let a=nhan();while(T[i]==='+'||T[i]==='-'||T[i]==='&'){const d=T[i++],b=nhan();a=d==='&'?''+a+b:d==='+'?ph(a)+ph(b):ph(a)-ph(b)}return a};
    const ss=()=>{let a=cong();while(['=','<','>','<=','>=','<>'].includes(T[i])){const d=T[i++],b=cong();a=dk(d+b)(a)}return a};return ss()};
  return lay};
const doiO=(f,a,b)=>{const p=x=>x.match(/([A-Z]+)(\d+)/),[,ca,ra]=p(a),[,cb,rb]=p(b),dc=cb.charCodeAt(0)-ca.charCodeAt(0),dr=rb-ra;return f.replace(/(\$?)([A-Z])(\$?)(\d+)/g,(m,x,c,y,r)=>x+(x?c:String.fromCharCode(c.charCodeAt(0)+dc))+y+(y?r:+r+dr))};
window.TINH=TINH;window.TIN_TIEN_ICH={TINH,doiO};

SACH.push({id:'tin-hoc',ten:'Tin học',dong:['Tin học'],mau:'#17302a',
/* mỗi lớp là một cuốn trên quạt sách */
tap:Object.keys(BIA).map(g=>({so:+g,ten:'Tin học '+g,dong:['Tin học'],mau:BIA[g],n:DS.find(m=>m.startsWith(g+'.')),bai:DS.filter(m=>m.startsWith(g+'.')).length,
  bia(c,w,h){c.fillStyle='#ffffff26';for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,h-i*210);c.lineTo(w,h-430-i*210);c.lineTo(w,h-300-i*210);c.lineTo(0,h-(-130)-i*210);c.fill()}c.fillStyle='#fff8e6';c.font=`800 ${g>9?600:760}px Inter`;c.fillText(g,g>9?30:62,h-170)}})),
bia(){},
trang(K){
const {T,C,box,cyl,ball,cone,rod,ring,gach,grp,at,solid,tween,ease,back,lerp,em,f,chuong,bai}=K,DV=DO_VAT(K),{vat,nguoi,meo,bang,chia}=DV,LAB=TIN_LAB(K,DV),$=s=>document.querySelector(s),D=n=>[...Array(n).keys()],MUC='#22332e',XANH='#dff3e8',DO='#fbe0d8',VANG='#ffe08a';
const BE=.26,TH=-.65,ZV=-1.25; // chiều cao bệ trưng bày, độ ngả của biển tên trước bệ
const MKHOI={events:'#e6a91f',motion:C.blue,looks:'#8a5fd0',sound:'#c85f9a',control:'#e07b2e',variables:C.coral,operators:'#3f9a5c',sensing:'#2f98a5',pen:'#1f8a5f'};

const TC=TRANG_CANH(K,DV),rieng=Object.fromEntries(TONG_HOP.flatMap(c=>c.trang).filter(t=>t.canh||t.loai).map(t=>[t.ten,t]));
const taoBai=BAI_HOC(K,DV,{soBai,nhom,dam,tho,esc,lop:ma=>tach(ma).g,TN});

let g0=0,ch;
DS.forEach(ma=>{const{g}=tach(ma);if(g!==g0){g0=g;ch=chuong('Lớp '+g,TRANG[g]);ch.cuon=1}
  taoBai(ma,ch);(TN[ma]||[]).forEach((t,j)=>{const r=rieng[t],x={so:`Thí nghiệm bài ${soBai(ma)}`,ma:`${ma}-tn${j+1}`},s=r?(r.loai?TC.BC.trang:K.TD.trang)({...r,...x},ch):bai({...LAB[t][0],nguon:'tong-hop',...x,bg:undefined},LAB[t][1]);s.phu=1;s.soT=soBai(ma);s.ma=`${ma}-tn${j+1}`;s.nhom=nhom(ma);s.ten=t})});
}});
})();
