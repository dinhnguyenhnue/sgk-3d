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
/* thí nghiệm đi kèm từng bài */
const TN={'3.05':['Gõ phím'],'3.08':['Cây thư mục'],'3.13':['Kéo thả'],'3.15':['Đèn giao thông'],'4.02':['Gõ phím'],'4.05':['Cây thư mục'],'4.12':['Gõ phím'],'4.14':['Mèo vẽ hình'],'5.04':['Cây thư mục'],'5.11':['Mèo vẽ hình'],'5.13':['Đèn giao thông'],
'6.03':['Cộng nhị phân'],'6.16':['Đèn giao thông'],'6.17':['Mèo vẽ hình'],'7.08':['Bảng tính sống'],'7.14':['Tìm kiếm'],'7.15':['Tìm kiếm'],'7.16':['Sắp xếp nổi bọt'],'8.07':['Biểu đồ'],'8.12':['Mèo vẽ hình'],'8.09b':['Điểm ảnh và vectơ'],'9.05':['Mô phỏng lan truyền'],'9.13a':['Biểu đồ'],
'10.04':['Cộng nhị phân'],'10.05':['Cổng logic'],'10.06':['Số hóa âm thanh','Màu và điểm ảnh'],'10.12':['Điểm ảnh và vectơ'],'10.14':['Đường cong Bézier'],'10.17':['Biến và phép gán'],'10.19':['Rẽ nhánh if'],'10.20':['Vòng lặp for'],'10.21':['Vòng lặp while'],'10.23':['Danh sách'],'10.27':['Hàm'],
'11.01':['Hệ điều hành'],'11.04':['Bên trong máy tính','Cổng logic'],'11.13':['Khóa và liên kết'],'11.14':['Truy vấn SQL'],'11.17k':['Mảng hai chiều'],'11.19k':['Tìm kiếm'],'11.21k':['Sắp xếp nổi bọt'],'11.24k':['Độ phức tạp'],'11.23u':['Khóa và liên kết'],
'12.01':['Tự động hóa và AI'],'12.03':['Hub và switch'],'12.04':['Giao thức TCP/IP','Tên miền và DNS'],'12.07':['Cây thẻ HTML'],'12.15':['Màu và điểm ảnh'],'12.16':['Mô hình hộp CSS'],'12.17':['Độ ưu tiên CSS'],'12.25k':['Học có giám sát','Học không giám sát'],'12.29k':['Mô phỏng lan truyền']};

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
window.TINH=TINH;

SACH.push({id:'tin-hoc',ten:'Tin học',dong:['Tin học'],mau:'#17302a',
/* mỗi lớp là một cuốn trên quạt sách */
tap:Object.keys(BIA).map(g=>({so:+g,ten:'Tin học '+g,dong:['Tin học'],mau:BIA[g],n:DS.find(m=>m.startsWith(g+'.')),bai:DS.filter(m=>m.startsWith(g+'.')).length,
  bia(c,w,h){c.fillStyle='#ffffff26';for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,h-i*210);c.lineTo(w,h-430-i*210);c.lineTo(w,h-300-i*210);c.lineTo(0,h-(-130)-i*210);c.fill()}c.fillStyle='#fff8e6';c.font=`800 ${g>9?600:760}px Phudu,Inter`;c.fillText(g,g>9?30:62,h-170)}})),
bia(){},
trang(K){
const {T,C,box,cyl,ball,cone,rod,ring,gach,grp,at,solid,tween,ease,back,lerp,em,f,chuong,bai}=K,DV=DO_VAT(K),{vat,nguoi,meo,bang,chia}=DV,LAB=TIN_LAB(K,DV),$=s=>document.querySelector(s),D=n=>[...Array(n).keys()],MUC='#22332e',XANH='#dff3e8',DO='#fbe0d8',VANG='#ffe08a';
const BE=.26,TH=-.65,ZV=-1.25; // chiều cao bệ trưng bày, độ ngả của biển tên trước bệ
const MKHOI={events:'#e6a91f',motion:C.blue,looks:'#8a5fd0',sound:'#c85f9a',control:'#e07b2e',variables:C.coral,operators:'#3f9a5c',sensing:'#2f98a5',pen:'#1f8a5f'};

function taoBai(ma,ch){
  const b=TIN[ma],{g}=tach(ma),s=K.newSpread({tab:`Bài ${soBai(ma)}. ${b.t}`,ten:b.t,so:soBai(ma),ma,nhom:nhom(ma),color:ch.mau,ch,html:'<div id="bai" class="tin"></div>'}),st={c:0,i:0,b:-1},moi=()=>Object.assign(st,{doan:null,q:0,sai:[],dau:[],Q:b.q.map(K.xao)}),het=()=>st.q===b.q.length-1&&st.sai.includes(st.Q[st.q][2]);moi(); // Q: câu hỏi đã xáo; dau: đúng hay sai ở lần chọn đầu
  K.giay(s,'L',()=>K.pageTex(ch.mau,(c,w,h)=>{c.fillStyle=MUC;const tu=b.t.split(' ');let L,z=104;for(;;z-=4){c.font=`800 ${z}px Phudu,Inter`;L=[''];tu.forEach(t=>{const n=L.at(-1)?L.at(-1)+' '+t:t;c.measureText(n).width>w-150?L.push(t):L[L.length-1]=n});if(L.length<=(z>84?2:3)||z<56)break}L=chia(c,tu,L.length);L.forEach((l,i)=>c.fillText(l,70,h-72-(L.length-1-i)*z*1.02));c.font='800 52px Phudu,Inter';c.fillText(`Lớp ${g}, bài ${soBai(ma)}`,74,h-72-L.length*z*1.02-14)}));
  K.giay(s,'R',()=>K.pageTex(ch.mau,(c,w,h)=>{c.globalAlpha=.1;c.fillStyle=MUC;c.font='800 620px Phudu,Inter';c.textAlign='right';c.fillText(g,w-40,h-30);c.textAlign='left';c.globalAlpha=1}));

  let goc,nv=[],canh=null,hat=null,xong=0;
  /* ----- dựng cảnh ----- */
  const xoa=()=>{if(!goc)return;goc.traverse(o=>{if(o.isMesh){o.geometry.dispose();[].concat(o.material).forEach(m=>{if(m.map){m.map.dispose();m.dispose()}})}});goc.clear();nv=[];hat=null;canh=null};
  const dat=(o,x=0,z=0,{y=0,tre=0,s:co=1,ry=0}={})=>{const w=grp(o),T0=430+tre;w.position.set(x,y,z);w.rotation.y=ry;goc.add(w);w.scale.setScalar(K.calm?co:.001);if(!K.calm)tween(T0,k=>w.scale.setScalar(Math.max(.001,co*back(Math.max(0,(k*T0-tre)/430)))));return w};
  const them=(o,x,z,nghi='dung',co=1)=>{goc.add(o);o.position.set(x,0,z);o.nghi=o.kd=nghi;o.huong=0;o.scale.setScalar(K.calm?co:.001);if(!K.calm)tween(520,k=>o.scale.setScalar(Math.max(.001,co*back(k))));nv.push(o);return o};
  /* co đồ vật theo chỗ trống: tỉ lệ k, nhưng không rộng quá W, không cao quá H */
  const vua=(o,k,W=9,H=9)=>{const b=new T.Box3();o.traverse(m=>m.isMesh&&b.expandByObject(m));const r=b.getSize(new T.Vector3());o.children[0].scale.setScalar(Math.min(k,W/r.x,H/r.y));return o};
  const nhay=(o,x,z,{cao=.55,ms=430,kd='di',sau}={})=>{const a=o.position.clone(),id=o.id_=(o.id_||0)+1,dx=x-a.x,dz=z-a.z;o.kd=kd;if(Math.hypot(dx,dz)>.05)o.huong=Math.atan2(dx,dz);return tween(ms,k=>{if(o.id_!==id)return;const q=ease(k);o.position.set(lerp(a.x,x,q),Math.sin(q*Math.PI)*cao,lerp(a.z,z,q))}).then(()=>{if(o.id_!==id)return;o.kd=sau||o.nghi;o.huong=0})};
  const nghieng=(chu,w,h,o={},goc_=-.8)=>{const p=bang(chu,w,h,o);p.rotation.x=goc_;return p};
  const cham=(w,i)=>{w.userData.click=()=>chon(i)};
  const phao=()=>{const M=[C.coral,C.sun,C.blue,C.leaf].map(c=>{const m=gach(24,.1,.02,.15,c);goc.add(m);return m}),P=M.map(()=>D(24).map(()=>({x:(Math.random()-.5)*1.4,y:.7,z:-.5+Math.random()*.6,u:(Math.random()-.5)*5,v:4+Math.random()*3.6,w:(Math.random()-.5)*3})));let t=0;hat=dt=>{t+=dt;M.forEach((m,j)=>m.set(i=>{const p=P[j][i];p.v-=8*dt;p.x+=p.u*dt*.7;p.y=Math.max(.02,p.y+p.v*dt);p.z+=p.w*dt*.7;return[p.x,p.y,p.z]}));if(t>3.4){M.forEach(m=>{goc.remove(m);m.geometry.dispose()});hat=null}};if(K.calm)hat(3.5);K.hieu('thang')};
  const quay=(P,dt,t,cao=.34)=>P.forEach((p,i)=>{const n=p.y0||.17,y=p.on?n+(p.nhac??cao-.17)+Math.sin(t*3)*.04:n;p.v.position.y+=(y-p.v.position.y)*em(dt,9);if(!K.calm){p.v.rotation.y+=((p.on?Math.sin(t*1.7+i)*.55:0)-p.v.rotation.y)*em(dt,6);p.v.children[0].songs.forEach(f=>f(t))}});

  /* trạm bước: quy trình, mốc thời gian, các thiết bị nối nhau */
  const tram=c=>{const n=c.i.length,w=Math.min(2.1,7.4/n),k=Math.min(1.4,w/1.34),X=i=>(i-(n-1)/2)*w,moc=c.k==='t';
    dat(box(w*(n-1)+1.1,.05,.42,moc?'#8a969c':'#fff1cf'),0,.92);if(moc)D(Math.floor(n*w/.55)).forEach(i=>dat(box(.24,.02,.05,'#fff'),X(0)-.2+i*.55,.92,{y:.045,tre:200}));
    if(c.k==='n')D(n-1).forEach(i=>dat(rod(.035,MUC,[X(i),.1,0],[X(i+1),.1,0]),0,ZV,{tre:250}));
    const P=c.i.map(([ic,l,nam],i)=>{const v=grp(vat(ic,l));v.children[0].scale.setScalar(k);v.position.y=BE;const be=cyl(.42*k+.08,.47*k+.09,BE,'#fff'),a=dat(grp(at(be,0,BE/2,0),v),X(i),ZV,{tre:i*80}),nh=nghieng(tho(l),w*.95,.78,{co:.25},TH),p=dat(nh,X(i),-.13,{tre:i*80+80});cham(a,i);cham(p,i);if(nam){const q=dat(grp(at(bang(tho(nam),Math.min(w*.94,1.7),.42,{bg:MUC,muc:'#fff',font:'800 Inter',co:.25}),0,1.35*k+.45,0),rod(.025,MUC,[0,0,-.02],[0,1.35*k+.5,-.02])),X(i),ZV-.62,{tre:i*80});cham(q,i)}return{v,nh,y0:BE}});
    const m=them(meo(),Math.max(-3.75,X(0)-Math.min(1,w*.8)),.92);
    return{muc:c.i.map(([,l,nam])=>nam?[tho(nam),tho(l)]:[tho(l)]),buoc:i=>{P.forEach((p,j)=>{p.on=j===i;p.nh.mau(j===i?VANG:j<i?XANH:'#fff')});nhay(m,X(i),.92);K.hieu('buoc')},tick:(t,dt)=>quay(P,dt,t)}};
  /* bệ trưng bày: các ý ngang hàng */
  const ke=c=>{const n=c.i.length,hai=n>4,w=hai?2.25:Math.min(2.05,7.4/n),cot=hai?Math.ceil(n/2):n,vt=i=>hai?[(i%cot-((i<cot?cot:n-cot)-1)/2)*(cot>3?1.85:w),i<cot?-2.15:-.25]:[(i-(n-1)/2)*w,ZV],k=hai?.9:Math.min(1.4,w/1.4);
    const P=c.i.map(([ic,l],i)=>{const [x,z]=vt(i),tr=hai&&i>=cot,be=tr?.1:BE,v=vua(grp(vat(ic,l)),k,9,tr?.88:9);v.position.y=be;const a=dat(grp(at(cyl(.42*k+.08,.47*k+.09,be,'#fff'),0,be/2,0),v),x,z,{tre:i*70}),nh=nghieng(tho(l),(hai?Math.min(w,cot>3?1.8:2.1):w)*.93,hai?.58:.78,{co:.25},TH),p=dat(nh,x,z+(hai?.76:-.13-ZV),{tre:i*70+70});cham(a,i);cham(p,i);return{v,nh,x,z,y0:be,nhac:tr?.06:.33}}); // hàng trước nhấc ít, kẻo che nhãn hàng sau
    const m=them(meo(),hai?1.2:.2,1.42),hx=hai?3.25:Math.min(3.3,w*n/2+.2),h=them(nguoi(g+c.i.length),hx,1.5,'dung',.95);
    return{muc:c.i.map(([,l])=>[tho(l)]),buoc:i=>{P.forEach((p,j)=>{p.on=j===i;p.nh.mau(j===i?VANG:'#fff')});const p=P[i];nhay(m,Math.min(hx-1,p.x<-.6&&!hai?p.x+.35:Math.max(hai?-.4:-9,p.x)),hai?1.42:1.02,{sau:'mung'});h.kd='vay';K.hieu('buoc')},tick:(t,dt)=>quay(P,dt,t,.5)}};
  /* hai đảo: so sánh hai khái niệm, hoặc sai và đúng */
  const doi=c=>{const [L,R]=c.i,xau=x=>/^(cross|warning)$/.test(x[0]),tot=x=>x[0]==='check',xet=[L,R].map((x,i)=>xau(x)&&tot([R,L][i])?-1:tot(x)&&xau([R,L][i])?1:0);
    const P=[L,R].map((x,i)=>{const X=i?1.95:-1.95,d=cyl(1.5,1.62,.16,xet[i]<0?DO:xet[i]>0?XANH:i?'#e4eefb':'#fff1cf',72),v=grp(vat(x[0],x[1]));v.children[0].scale.setScalar(1.4);v.position.y=.17;const a=dat(grp(at(d,0,.08,0),v),X,-1.05,{tre:i*120}),nh=nghieng(tho(x[1]),3.1,.62,{co:.31,font:'800 Inter'}),p=dat(nh,X,.66,{tre:i*120+90});cham(a,i);cham(p,i);const h=them(nguoi(i+g),X+(i?1.05:-1.05),-.8,'dung',.9);h.position.y=.16;return{v,nh,X,h}});
    const m=them(meo(),0,-.35);return{muc:c.i.map(x=>[tho(x[1]),tho(x[2]||'')]),buoc:i=>{P.forEach((p,j)=>{p.on=j===i;p.nh.mau(j===i?VANG:'#fff');p.h.kd=j===i?(xet[j]<0?'nghi':'mung'):'dung'});nhay(m,P[i].X+(i?-1:1),-.72,{sau:xet[i]<0?'buon':'mung'});K.hieu(xet[i]<0?'sai':xet[i]>0?'dung':'buoc')},tick:(t,dt)=>quay(P,dt,t,.42)}};
  /* sân khấu: một khái niệm, biển lật ra định nghĩa */
  const san=c=>{const [ic,tn,dn]=c.i[0],v=vua(grp(vat(ic,tn)),1.95,2.5);v.position.y=.24;const a=dat(grp(at(cyl(1.25,1.4,.22,'#fff',72),0,.11,0),v,(()=>{const r=ring(1.32,.025,C.sun);r.rotation.x=Math.PI/2;return at(r,0,.24,0)})()),-2.05,-1.15),bn=bang(tho(tn),3.9,1.75,{co:.42,font:'800 Inter'}),b1=grp(bn),p=dat(grp(at(b1,0,.35,0),...[-1.5,1.5].map(x=>rod(.05,MUC,[x,0,-.06],[x,.5,-.06]))),1.45,-1.75,{tre:120});cham(a,0);cham(p,0);
    const m=them(meo(),-.1,.75),h=[them(nguoi(g),1.05,.95,'nghi'),them(nguoi(g+1),2.05,1.1,'dung')],V={v,on:1};
    return{muc:[['Lật biển xem lời giải thích']],buoc:()=>{tween(520,k=>{b1.rotation.y=ease(k)*Math.PI*2;if(k>.5)bn.set(tho(dn)).mau('#fff6d6')});if(K.calm)bn.set(tho(dn)).mau('#fff6d6');h.forEach(x=>x.kd='mung');nhay(m,.15,.85,{sau:'mung'});K.hieu('dung')},tick:(t,dt)=>quay([V],dt,t,.32),sau:()=>`<p class="gn"><b>${esc(tho(tn))}:</b> ${dam(dn)}</p>`}};
  /* bàn chạy mã. Python đã chạy thật lúc dựng sách (TIN_CHAY), trang web do trình duyệt vẽ thật (TIN_WEB); ở đây chiếu lại từng bước */
  const maLenh=c=>{const kh_=ma+'/'+(st.i+1),T_=TIN_CHAY[kh_],web=TIN_WEB[kh_],n=c.i.length,dai=Math.max(...c.i.map(x=>x.length)),d=Math.min(.5,3.3/n),mono='600 ui-monospace,Consolas,monospace',cach=x=>x.replace(/ /g,'\u00a0')||'\u00a0',ho=c.i.some(x=>x.startsWith('>>>')),kq=i=>ho&&!c.i[i].startsWith('>>>'),nen=i=>kq(i)?'#24483f':MUC,muc=i=>kq(i)?'#8fe3b0':'#eef5f1';
    /* các bước: dòng l, biến v, chữ đã in o, tên hàm h, giá trị trả về r */
    let v={},o='';const B=T_?T_.b.map(([l,a,b,h,r])=>({l,v:v=a||v,o:o=b||o,h,r})):c.i.map((x,i)=>({l:i,v:{},o:o=ho&&kq(i)?x:o}));if(!T_&&!web&&c.r?.length)B.push({l:-1,v:{},o:c.r.join('\n')});const N=B.length,ten=[...new Set(B.flatMap(b=>Object.keys(b.v)))],oMax=Math.max(1,...B.flatMap(b=>Object.values(b.v).map(x=>Array.isArray(x)?x.length:1))),wt=Math.min(1.2,Math.max(...ten.map(t=>t.length*.165+.28),.6)),
      Wm=Math.max(3.6,Math.min(4.9,ten.length?7.2-wt-oMax*.36:4.9)),co=Math.min(.25,d*.55,(Wm-.35)/(dai*.62)),W=Math.max(3,Math.min(Wm,dai*co*.62+.35));
    const L=c.i.map((x,i)=>{const p=bang(cach(x),W,d*.92,{bg:nen(i),muc:muc(i),font:mono,co,can:'left',day:.09});p.rotation.x=-Math.PI/2;const w=dat(p,-3.8+W/2,-2.2+(i+.5)*d,{y:.05,tre:i*45});w.userData.click=()=>{const k=B.findIndex(b=>b.l===i);if(k>=0)chon(k)};return{p,w}});
    /* màn hình máy tính, mèo Gấp ngồi trên nóc */
    const to=T_?1:1.35,mx=T_?2.65:2.45,mz=T_?-1.75:-.5,ra=bang('',2.05,1.25,{bg:web?'#fff':'#1c2b27',muc:'#8fe3b0',font:mono,co:.2});dat(grp(at(box(2.25,1.45,.1,MUC),0,1.08,-.06),at(ra,0,.45,0),at(box(.3,.4,.12,MUC),0,.2,-.06),at(box(1.1,.06,.5,MUC),0,.03,0)),mx,mz,{tre:150,s:to});
    const m=them(meo(),mx+.55*to,mz-.06*to,'nghi',.85);m.position.y=1.8*to;
    const hinh=web?.h.map(u=>{const t=new T.TextureLoader().load(u);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const p=at(new T.Mesh(new T.PlaneGeometry(2.05,1.25),new T.MeshBasicMaterial({map:t})),mx,1.075*to,mz+.05*to);p.scale.setScalar(to);p.visible=false;goc.add(p);return p});
    /* hộp biến: tên bên trái, giá trị bên phải; danh sách thì mỗi phần tử một ô */
    const x0=-3.8+W+.4,R=3.9-x0,dz=Math.min(.72,2.95/ten.length),z0=-.55;
    const H=ten.map((t,r)=>{const g_=B.map(b=>b.v[t]).filter(x=>x!=null),so=Math.max(1,...g_.map(x=>Array.isArray(x)?x.length:1)),rong=Math.max(...g_.flat().map(x=>x.length),1),z=z0+r*dz,w=Math.min((R-wt-.1)/so,Math.max(.6,rong*.165+.24)),tn=dat(nghieng(t,wt,.54,{bg:MUC,muc:'#fff',font:mono,co:.26}),x0+wt/2,z,{tre:250+r*60});
      return{t,z,w,tn,O:D(so).map(j=>{const p=nghieng('',w-.05,.54,{font:mono,co:.28});return{p,w:dat(p,x0+wt+.1+w*(j+.5),z,{tre:250+r*60})}})}});
    /* A[i]: mũi tên mang tên chỉ số trỏ vào ô đang xét */
    const tro=[...new Map([...c.i.join('\n').matchAll(/([A-Za-z]\w*)\[([A-Za-z]\w*)\]/g)].filter(x=>ten.includes(x[1])&&ten.includes(x[2])).map(x=>[x[1]+x[2],x])).values()].slice(0,4).map((x,k)=>{const g_=grp(at(cone(.085,.2,C.coral),0,.1,0),at(bang(x[2],Math.max(.3,x[2].length*.13+.12),.27,{bg:C.coral,muc:'#fff',font:mono,co:.2}),0,.22,0));g_.children[0].rotation.x=Math.PI;goc.add(g_);g_.visible=false;return{ds:H[ten.indexOf(x[1])],i:x[2],g_,k}});
    const bi=ball(.12,C.coral);bi.visible=false;goc.add(bi);let lan=0,nhip=0,hienB=-1;
    const hien=i=>{hienB=i;const b=B[i],c0=B[i-1]?.v||{};H.forEach(({t,tn,O})=>{const x=b.v[t],a=x==null?[]:[].concat(x),u=c0[t]==null?[]:[].concat(c0[t]);tn.visible=x!=null;O.forEach((q,j)=>{q.w.visible=j<a.length;q.on=j<a.length&&a[j]!==u[j];if(j<a.length)q.p.set(a[j]).mau(q.on?VANG:'#fff')})});
      tro.forEach(q=>{const j=+b.v[q.i];q.den=b.v[q.i]!=null&&j>=0&&j<(b.v[q.ds.t]||[]).length?j:null});if(hinh)hinh.forEach((p,j)=>p.visible=j===web.d[b.l]);else ra.set(b.o.split('\n').slice(-5).join('\n')||(T_?'(chưa in gì)':'đang chạy…'),T_?.l&&i===N-1?'#ff9c8a':b.o?'#8fe3b0':'#5f7f74');m.kd=i===N-1?(T_?.l?'buon':'mung'):'nghi'};
    const X={ma:c.i,muc:[],n:N,dong:i=>B[i]?.l??-1,them:N>1?'<button class="btn" id="chayct">Chạy hết</button>':'',gan:()=>$('#chayct')&&($('#chayct').onclick=()=>chay(0)),
      buoc:(i,tu)=>{if(!tu)lan++;const me=++nhip,b=B[i],t=B[i-1]||{v:{},o:''};L.forEach((l,j)=>{l.on=j===b.l;l.p.mau(l.on?C.sun:nen(j)).set(cach(c.i[j]),l.on?MUC:muc(j))});
        const k=H.find(h=>b.v[h.t]!=null&&String(b.v[h.t])!==String(t.v[h.t])),j=k?Math.max(0,[].concat(b.v[k.t]).findIndex((x,j)=>x!==[].concat(t.v[k.t]??[])[j])):0,den=k?[k.O[j].w.position.x,.4,k.z]:b.o!==t.o?[mx,1.1*to,mz+.1]:null;
        if(den&&!K.calm&&b.l>=0){const a=[-3.8+W-.2,.35,L[b.l].w.position.z];bi.visible=true;tween(340,q=>{if(me!==nhip)return;const e=ease(q);bi.position.set(lerp(a[0],den[0],e),lerp(a[1],den[1],e)+Math.sin(e*Math.PI)*.7,lerp(a[2],den[2],e))}).then(()=>{if(me===nhip&&canh===X){bi.visible=false;hien(i)}})}else{bi.visible=false;hien(i)}
        K.hieu(i===N-1?(T_?.l?'sai':'dung'):'go')},
      /* lời đọc nói tới dòng i: tới lượt thì chạy, chưa tới lượt (thân hàm, nhánh không vào) thì chỉ gạch chân dòng đó */
      moc:i=>{if(i>=n)return st.b<N-1&&chay(st.b+1);const k=B.findIndex((b,j)=>j>st.b&&b.l===i);if(k<0||B.slice(st.b+1,k).some(b=>b.l>i))L[i].p.mau('#4a6b5f');else chon(k)},
      tick:(t,dt)=>{L.forEach(l=>l.w.position.y+=((l.on?.2:.05)-l.w.position.y)*em(dt,10));H.forEach(h=>h.O.forEach(q=>q.w.position.y+=((q.on?.2:0)-q.w.position.y)*em(dt,12)));tro.forEach(q=>{q.g_.visible=q.den!=null;if(q.den!=null){const p=q.ds.O[q.den].w.position,x=p.x+(q.k%2?.09:-.09)*(tro.length>1);q.x=q.x==null||K.calm?x:q.x+(x-q.x)*em(dt,11);q.g_.position.set(q.x,.6+Math.sin(t*4+q.k)*.03,q.ds.z-.2)}else q.x=null})},
      sau:i=>{const b=B[i],V=Object.entries(b.v);return`${T_?.g&&!i?`<p class="gn">${esc(T_.g)}.</p>`:''}${T_?`<p class="nho">Bước ${i+1} trên ${N}${b.h?`, đang ở trong hàm ${esc(b.h)}`:''}${b.r?`, trả về ${esc(b.r)}`:''}</p>`:''}${V.length?`<p class="fx">${V.map(([t,x])=>`${esc(t)} = ${esc(Array.isArray(x)?`[${x.join(', ')}]`:x)}`).join('<br>')}</p>`:''}${b.o&&!web?`<pre class="code ra" aria-label="Màn hình">${esc(b.o)}</pre>`:''}`}};
    const chay=async tu=>{const me=++lan;for(let i=tu;i<N&&me===lan&&canh===X;i++){st.b=i;X.buoc(i,1);ve();await tween(N>24?330:520,()=>{})}};
    return X};
  /* bảng tính nổi */
  const bangTinh=c=>{const [,c1,r1,c2,r2]=c.v.match(/([A-Z])(\d+):([A-Z])(\d+)/),cot=D(c2.charCodeAt(0)-c1.charCodeAt(0)+1).map(i=>String.fromCharCode(c1.charCodeAt(0)+i)),hang=D(r2-r1+1).map(i=>+r1+i),w=Math.min(2.2,6.1/cot.length),d=Math.min(.54,3.1/hang.length),x0=-(cot.length-1)/2*w-.1,z0=-1.95,o={...c.i},O={};
    const nh=(t,x,z)=>{const p=bang(t,.4,.3,{bg:'#cfe0d8',co:.2,font:'800 Inter'});p.rotation.x=-Math.PI/2;dat(p,x,z,{y:.02})};cot.forEach((k,i)=>nh(k,x0+i*w,z0-d/2-.12));hang.forEach((k,i)=>nh(k,x0-w/2-.26,z0+i*d+.15));
    cot.forEach((k,i)=>hang.forEach((r,j)=>{const p=bang('',w-.05,d-.05,{bg:j?'#fff':'#2f6b55',muc:j?MUC:'#fff',co:Math.min(.25,d*.56),font:j?'600 Inter':'800 Inter',day:.12});p.rotation.x=-Math.PI/2;O[k+r]={p,dau:!j,w:dat(p,x0+i*w,z0+j*d+(d-.05)/2,{y:.05,tre:(i+j)*30})}}));
    const chu=v=>typeof v==='number'?(isNaN(v)?'#LỖI':f(v,2)):v===true?'ĐÚNG':v===false?'SAI':v,ve=()=>{const v=TINH(o);for(const k in O)O[k].p.set(o[k]==null?'':typeof o[k]==='string'&&o[k][0]==='='?chu(v(k)):o[k])};ve();const m=them(meo(),3.55,.9),lich=[],luu=[];
    /* chạy lại từ đầu tới bước i để bấm bước nào cũng đúng */
    const lam=(b,ve_)=>{if(b.do==='type')o[b.cell]=b.formula;if(b.do==='edit')o[b.cell]=String(b.value);if(b.do==='copy')b.to.forEach(t=>o[t]=doiO(o[b.from],b.from,t))},mt=b=>b.do==='type'?`Gõ ${b.formula} vào ô ${b.cell}`:b.do==='edit'?`Gõ ${b.value} vào ô ${b.cell}`:b.do==='copy'?`Sao chép ô ${b.from} xuống ${b.to.join(', ')}`:b.do==='mark'?`Ô ${b.cell} ${b.ok?'đúng rồi':'bị sai'}`:`Xem ô ${b.cell}`;
    let dau=null;return{muc:c.st.map(b=>[mt(b)]),buoc:i=>{for(const k in o)delete o[k];Object.assign(o,c.i);c.st.slice(0,i+1).forEach(b=>lam(b));ve();const b=c.st[i],L=b.to||[b.cell];for(const k in O){O[k].on=L.includes(k);O[k].p.mau(L.includes(k)?(b.do==='mark'?(b.ok?'#a8e3c0':'#f7b7a8'):VANG):O[k].dau?'#2f6b55':'#fff');}if(dau){goc.remove(dau);dau=null}if(b.do==='mark'&&O[b.cell]){dau=dat(vat(b.ok?'check':'cross'),O[b.cell].w.position.x+w*.32,O[b.cell].w.position.z-.1,{y:.35,s:.42})}const q=O[L.at(-1)];if(q)nhay(m,Math.min(3.75,x0+(cot.length-.5)*w+.45),q.w.position.z+.1);K.hieu(b.do==='mark'?(b.ok?'dung':'sai'):b.do==='select'?'chon':'go')},tick:(t,dt)=>{for(const k in O)O[k].w.position.y+=((O[k].on?.24:.05)-O[k].w.position.y)*em(dt,10)},
      sau:i=>{if(i<0)return'';const b=c.st[i],k=b.to?.at(-1)||b.cell;return`<p class="fx">${k}: ${esc(o[k]??'(trống)')}${String(o[k]??'')[0]==='='?` → ${esc(chu(TINH(o)(k)))}`:''}</p>`}}};
  /* khối lệnh và mèo Gấp làm theo */
  const khoiLenh=c=>{const n=c.i.length,d=Math.min(.52,3.2/n),L=c.i.map(([k,t,lv],i)=>{const w=3.75-lv*.3,p=bang(t.replace(/[[\]{}]/g,''),w,d*.92,{bg:MKHOI[k]||C.blue,muc:'#fff',co:Math.min(.24,d*.5),can:'left',day:.13});p.rotation.x=-Math.PI/2;const q=dat(p,-3.75+lv*.3+w/2,-2.2+i*d+d*.5,{y:.07,tre:i*55});cham(q,i);return{p,w:q,m:MKHOI[k]||C.blue}});
    dat(box(3.5,.06,2.5,'#e3f3d6'),2.05,-1.05,{y:.03});const m=them(meo(),.9,-.95),bong=bang('',1.9,.62,{co:.24}),bg=grp(bong);goc.add(bg);bg.visible=false;const bien=bang('',1.5,.42,{bg:C.coral,muc:'#fff',co:.22});const bb=dat(bien,2.05,-2.2,{y:.05});bb.visible=false;let id=0,B={},hx=1;
    const goc0=()=>{m.id_=(m.id_||0)+1;m.position.set(.9,0,-.95);m.huong=0;m.kd='dung';bg.visible=bb.visible=false;B={};hx=1};
    const so=t=>+(t.match(/\[(-?[\d.]+)\]/)||[])[1],lam=async(t,ms)=>{let r;if(/di chuyển|lướt|đi tới|thay đổi x/.test(t)){const u=(so(t)||60)*.02*(/thay đổi x/.test(t)?2:1);let x=m.position.x+u*hx;if(x>3.5||x<.6){hx*=-1;x=m.position.x+u*hx}await nhay(m,Math.max(.6,Math.min(3.5,x)),/lướt|đi tới/.test(t)?-1.7+Math.random()*1.3:m.position.z,{cao:.18,ms})}
      else if(r=t.match(/^nói \[(.*?)\]/)||t.match(/^nói \((.*)\)/)){bong.set(r[1].replace(/[[\]{}]/g,''));bg.visible=true;K.hieu('chon');await tween(Math.max(ms,650),()=>{});bg.visible=false}
      else if(/phát âm thanh/.test(t)){K.hieu('meo');bong.set((t.match(/\{(.*?)\}/)||[,'Meo'])[1]+'!');bg.visible=true;await tween(Math.max(ms,560),()=>{});bg.visible=false}
      else if(r=t.match(/đặt \{(.*?)\} thành (.*)/)){B[r[1]]=r[2].replace(/[[\](){}]/g,'').trim();bien.set(`${r[1]} = ${B[r[1]]}`);bb.visible=true;K.hieu('chon');await tween(ms,()=>{})}
      else if(r=t.match(/thay đổi \{(.*?)\} một lượng \[(-?\d+)\]/)){B[r[1]]=(+B[r[1]]||0)+ +r[2];bien.set(`${r[1]} = ${B[r[1]]}`);bb.visible=true;K.hieu('chon');await tween(ms,()=>{})}
      else if(/xoay|quay/.test(t)){const a=m.huong;m.huong=a-(so(t)||90)*Math.PI/180;await tween(ms,()=>{})}
      else await nhay(m,m.position.x,m.position.z,{cao:.3,ms})};
    const sang=i=>L.forEach((l,j)=>l.on=j===i),cay=()=>{const g0={con:[]},st_=[[-1,g0]];c.i.forEach(([k,t,lv],i)=>{const x={i,t,con:[]};while(st_.at(-1)[0]>=lv)st_.pop();st_.at(-1)[1].con.push(x);st_.push([lv,x])});return g0.con};
    const chay=async()=>{const me=++id;goc0();const di=async ds=>{for(const x of ds){if(me!==id||!canh)return;sang(x.i);const v=x.t.match(/lặp lại \[(\d+)\]/),lap=v?Math.min(6,+v[1]):/liên tục/.test(x.t)?6:/cho đến khi/.test(x.t)?3:0;if(lap){await tween(180,()=>{});for(let k=0;k<lap&&me===id;k++)await di(x.con)}else if(/^nếu không thì/.test(x.t)){continue}else if(x.con.length){await tween(260,()=>{});await di(x.con)}else await lam(x.t,300)}};await di(cay());if(me===id)sang(-1)};
    return{muc:c.i.map(([,t,lv])=>[t.replace(/[[\]{}]/g,''),'',lv]),them:'<button class="btn" id="chayct">Chạy cả chương trình</button>',gan:()=>$('#chayct')&&($('#chayct').onclick=chay),buoc:i=>{id++;if(!i)goc0();sang(i);lam(c.i[i][1],420)},tick:(t,dt)=>{L.forEach(l=>l.w.position.y+=((l.on?.24:.07)-l.w.position.y)*em(dt,11));bg.position.set(m.position.x,1.2+m.position.y,m.position.z)}}};

  const KIEU={f:tram,t:tram,n:tram,c:ke,s:doi,k:san,m:maLenh,b:bangTinh,l:khoiLenh};
  /* ba cảnh của chặng Đoán, Chốt, Kiểm tra */
  const canhDoan=()=>{const it=b.d.i.slice(0,3),n=it.length,P=it.map(([ic,l],i)=>{const v=grp(vat(ic,l));v.children[0].scale.setScalar(1.45);v.position.y=BE;dat(grp(at(cyl(.66,.73,BE,'#fff'),0,BE/2,0),v),(i-(n-1)/2)*2.35,-1.48,{tre:i*110});dat(nghieng(tho(l),2.15,.78,{co:.27},TH),(i-(n-1)/2)*2.35,-.36,{tre:i*110+80});return{v,on:1,y0:BE}});
    const hoi=dat(vat('question'),2.05,1.62,{y:1.4,s:.5,tre:380}),h=[them(nguoi(g),1.5,1.6,'nghi',1.08),them(nguoi(g+1),2.6,1.75,'nghi',1.08)],m=them(meo(),.45,1.5,'dung',1.08);return{m,h,tick:(t,dt)=>{quay(P,dt*.35,t,.26);hoi.position.y=1.42+Math.sin(t*2)*.07;hoi.rotation.y=Math.sin(t)*.5}}};
  const canhChot=()=>{const n=b.r.length,w=Math.min(2.5,7.3/n);b.r.forEach((r,i)=>{const x=(i-(n-1)/2)*w;dat(grp(at(bang(tho(r),w*.92,1.05,{co:.27}),0,.55,0),rod(.05,MUC,[0,0,-.06],[0,.6,-.06]),at((()=>{const k=vat('check');k.scale.setScalar(.42);return k})(),0,1.66,0)),x,-1.45-Math.abs(i-(n-1)/2)*.05,{tre:250+i*(K.calm?0:420)});if(!K.calm)setTimeout(()=>canh&&st.c===2&&K.hieu('buoc'),300+i*420)});
    them(meo(),.55,1.05,'mung',1.15);[[-.55,.85],[1.65,1.15],[2.65,1.35]].forEach(([x,z],i)=>them(nguoi(g+i),x,z,'mung'));return{}};
  const canhKiem=()=>{const [ch0,op,da]=st.Q[st.q],ch_=tho(ch0),n=op.length,w=Math.min(2.45,7.2/n),X=i=>(i-(n-1)/2)*w;dat(grp(at(bang(ch_,6.7,1.15,{co:.34,font:'800 Inter'}),0,.68,0),...[-2.6,2.6].map(x=>rod(.05,MUC,[x,0,-.06],[x,.8,-.06]))),0,-2.1);
    const P=op.map((o,i)=>{const d=cyl(.66,.74,.2,[C.blue,C.sun,C.coral,'#8a5fd0'][i],64),c=bang('ABCD'[i],.8,.8,{bg:'#fff',font:'800 Inter',co:.6,day:.05});c.rotation.x=-Math.PI/2;const a=dat(grp(at(d,0,.1,0),at(c,0,.225,.4)),X(i),-.72,{tre:i*90}),nh=nghieng(tho(o),w*.93,.72,{co:.25}),p=dat(nh,X(i),.42,{tre:i*90+70});a.userData.click=p.userData.click=()=>traLoi(i);return{a,d,nh}}),mau=i=>{P[i].d.material=K.gm(i===da?'#2f9e6b':'#c9483a');P[i].nh.mau(i===da?'#a8e3c0':'#f7b7a8')};st.sai.forEach(mau);
    const m=them(meo(),.6,1.5),h=them(nguoi(g+2),2.9,1.55,'nghi');return{P,m,h,X,mau,tick:()=>{}}};

  /* ----- bảng chữ ----- */
  const CH=['Đoán','Thử','Chốt','Kiểm tra'],nut=(id,t,c='')=>`<button class="btn ${c}" id="${id}">${t}</button>`,luaChon=(op,l)=>`<div class="chon">${op.map((o,i)=>`<button data-i="${i}" class="${l(i)||''}"><i>${'ABCD'[i]}</i>${dam(o)}</button>`).join('')}</div>`;
  const chuThu=()=>{const c=b.b[st.i],n=canh.n??canh.muc.length,het=st.b>=n-1,cuoi=st.i===b.b.length-1;
    return`<div class="canh"><span>Cảnh ${st.i+1} trên ${b.b.length}</span>${b.am?'<button id="nghe">Nghe lại</button>':''}</div><h2 class="ro">${dam(c.h)}</h2><p>${esc(c.x)}</p>${c.g?`<p class="gn"><b>Cập nhật:</b> ${dam(c.g)}</p>`:''}`+(canh.ma?`<pre class="code">${canh.ma.map((l,i)=>`<span class="${i===(canh.dong?canh.dong(st.b):st.b)?'hl':''}">${esc(l)||' '}</span>`).join('')}</pre>`:'')+
    `<ol class="muc">${canh.muc.map(([l,p,lv],i)=>`<li><button data-b="${i}" class="${i<=st.b?'qua':''}" aria-current="${i===st.b}" ${lv?`style="margin-left:${lv*18}px;width:calc(100% - ${lv*18}px)"`:''}><i>${i+1}</i><span>${esc(l)}${p?`<small>${esc(p)}</small>`:''}</span></button></li>`).join('')}</ol>${canh.sau&&st.b>=0?canh.sau(st.b):''}<div class="row act">${st.i||st.b>=0?nut('lui','Lùi lại'):''}${nut('tiep',het?(cuoi?'Chốt bài':'Cảnh tiếp theo'):st.b<0?'Bắt đầu':'Bước tiếp','main')}${canh.them||''}</div>`};
  const chuDoan=()=>{const [ch_,op]=st.Q[0];return`<h2>${dam(b.d.h)}</h2><p>${esc(b.d.x)}</p><p><b>Thử đoán trước câu này: ${dam(ch_)}</b></p>${luaChon(op,i=>st.doan===i?'em':'')}${st.doan==null?'':`<p>Em chọn ${'ABCD'[st.doan]}. Đúng hay sai, thử với mô hình rồi sẽ biết.</p><div class="row act">${nut('sang','Vào phần thử','main')}</div>`}<details><summary>Yêu cầu cần đạt của bài</summary><ul class="lay">${b.o.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`};
  const chuChot=()=>`<h2>Nhớ mấy điều này nhé</h2><ul class="lay">${b.r.map(r=>`<li>${dam(r)}</li>`).join('')}</ul><div class="row act">${nut('lui','Xem lại')}${nut('sang','Sang kiểm tra','main')}</div>`;
  const chuKiem=()=>{const [ch_,op,da,vi]=st.Q[st.q],dung=st.sai.includes(da),n=b.q.length,d=st.dau.filter(Boolean).length,ke=K.spreads[K.active+1]?.phu?'Làm thí nghiệm':'Bài tiếp theo';return`<div class="canh"><span>Câu ${st.q+1} trên ${b.q.length}</span></div><h2 class="ro">${dam(ch_)}</h2>${st.q===0&&st.doan!=null&&!st.sai.length?`<p>Lúc đầu em đoán ${'ABCD'[st.doan]}. Bây giờ em chọn gì?</p>`:''}${luaChon(op,i=>st.sai.includes(i)?(i===da?'ok':'no'):'')}${dung?`<p><b>Đúng rồi.</b> ${dam(vi)}</p>`:st.sai.length?'<p><b>Chưa đúng.</b> Nhớ lại phần thử rồi chọn lại nhé. Điểm chỉ tính lần chọn đầu tiên.</p>':''}${het()?`<p class="gn">${d===n?`<b>Xong bài!</b> Em đúng cả ${n} câu ngay lần đầu.`:`<b>Em đúng ngay ${d} trên ${n} câu.</b> Làm lại, đúng cả ${n} câu ngay lần đầu thì bài được tính là xong.`}</p>`:''}${dung?`<div class="row act">${!het()?nut('cau','Câu tiếp theo','main'):d===n?nut('baimoi',ke,'main')+nut('lamlai','Học lại bài này'):nut('lamlaikt','Làm lại kiểm tra','main')+nut('baimoi',ke)}</div>`:''}`};
  const ve=()=>{const e=$('#bai');if(!e||K.spreads[K.active]!==s)return;const cu=document.activeElement?.id;e.innerHTML=`<nav class="chang" aria-label="Các chặng của bài">${CH.map((c,i)=>`<button data-c="${i}" class="${i<st.c||(xong&&i<4)?'roi':''}" ${i===st.c?'aria-current="step"':''}>${c}</button>`).join('')}</nav>`+[chuDoan,chuThu,chuChot,chuKiem][st.c]();
    e.querySelectorAll('.chang button').forEach(x=>x.onclick=()=>chang(+x.dataset.c));e.querySelectorAll('.chon button').forEach(x=>x.onclick=()=>st.c?traLoi(+x.dataset.i):doan(+x.dataset.i));e.querySelectorAll('.muc button').forEach(x=>x.onclick=()=>chon(+x.dataset.b));
    const g_=(id,fn)=>{const x=$('#'+id);if(x)x.onclick=fn};g_('sang',()=>chang(st.c+1));g_('tiep',tiep);g_('lui',lui);g_('nghe',noi);g_('cau',cauSau);g_('lamlai',()=>{moi();chang(0)});g_('lamlaikt',()=>{moi();chang(3)});g_('baimoi',()=>K.go(K.active+1));canh?.gan?.();if(cu&&$('#'+cu))$('#'+cu).focus({preventScroll:true})};

  /* ----- điều khiển ----- */
  const dung_=()=>{K.voi(s,()=>{xoa();canh=st.c===0?canhDoan():st.c===1?KIEU[b.b[st.i].k](b.b[st.i]):st.c===2?canhChot():canhKiem();st.b=-1})};
  const noi=()=>{K.im();if(!b.am||K.spreads[K.active]!==s)return;const c=b.b[st.i],a=st.c===0?b.d.a:st.c===1?c.a:st.c===2?b.ra:null;if(a)K.doc(ma,a,st.c===1?c.tm:null,i=>{if(st.c!==1||b.b[st.i]!==c)return;if(canh.moc)canh.moc(i);else if(i>st.b&&i<(canh.n??canh.muc.length))chon(i)})};
  const chang=c=>{K.im();if(c===3&&het())moi();st.c=c;if(c===1)st.i=0;K.hieu('chon');dung_();ve();$('.panel').scrollTop=0;noi()};
  const chon=i=>{if(st.c!==1)return;st.b=i;canh.buoc(i);ve()};
  const tiep=()=>{const n=canh.n??canh.muc.length;if(st.b<n-1)return chon(st.b+1);if(st.i<b.b.length-1){st.i++;dung_();ve();$('.panel').scrollTop=0;K.hieu('nhac_len');noi()}else chang(2)};
  const cauSau=()=>{st.q++;st.sai=[];dung_();ve()};
  const lui=()=>{if(st.c===3)return chang(2);if(!st.c)return;if(st.c===2){st.c=1;st.i=b.b.length-1;dung_();ve();return noi()}if(st.b>0)return chon(st.b-1);if(st.b===0){dung_();return ve()}if(!st.i)return chang(0);K.im();st.i--;dung_();chon((canh.n??canh.muc.length)-1)}; // về đúng bước ngay trước đó
  const doan=i=>{st.doan=i;K.hieu('chon');canh.h?.forEach(x=>x.kd='mung');canh.m&&nhay(canh.m,.45,1.5,{sau:'mung'});ve()};
  const traLoi=i=>{const da=st.Q[st.q][2],n=b.q.length,ok=i===da;if(st.sai.includes(da)||st.sai.includes(i))return;if(!st.sai.length)st.dau[st.q]=ok;st.sai.push(i);canh.mau(i);nhay(canh.m,canh.X(i),-1.34,{sau:ok?'mung':'buon'}).then(()=>{if(canh?.m)canh.m.position.y=.2});canh.h.kd=canh.h.nghi=ok?'mung':'nghi';K.hieu(ok?'dung':'sai');if(het()){const d=st.dau.filter(Boolean).length;K.diem(ma,d,n);if(d===n){xong=1;K.xong(ma);phao()}}ve()};

  s.dung=()=>{if(s.xong)return;s.xong=1;K.voi(s,()=>{goc=grp();solid(goc,0,0)});dung_()};
  s.init=()=>{s.dung();if(!canh)dung_();xong=xong||(K.daXong(ma)?1:0);ve()};
  s.den=()=>noi();
  s.roi=()=>{if(st.c===3&&het()){moi();st.c=st.i=0}setTimeout(()=>{if(K.spreads[K.active]!==s){xoa()}},900)};
  /* mũi tên, PageDown, dấu cách: bước tiếp; mũi tên trái, PageUp: lùi một bước; 1–4 hoặc A–D: chọn đáp án. Chưa trả lời xong thì không rời bài */
  const toi=()=>st.c===0?chang(1):st.c===1?tiep():st.c===2?chang(3):!st.sai.includes(st.Q[st.q][2])?0:het()?K.go(K.active+1):cauSau();
  s.phim=e=>{const k=e.key,nut=/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName),i=k.length>1?-1:k>='1'&&k<='4'?k-1:'abcd'.indexOf(k.toLowerCase());
    if(k==='ArrowRight'||k==='PageDown'||k===' '&&!nut)e.repeat||toi();else if(k==='ArrowLeft'||k==='PageUp')e.repeat||lui();else if(k==='Enter'&&!nut)$('#bai .btn.main')?.click();
    else if(i>=0&&st.c%3===0&&i<st.Q[st.q][1].length)st.c?traLoi(i):doan(i);else return false;return true};
  s.tick=(t,dt)=>{nv.forEach(o=>{o.cham(t,o.kd);let d=o.huong-o.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));o.rotation.y+=d*em(dt,10)});canh?.tick?.(t,dt);hat?.(dt)};
  s.thu={st,chang,chon,tiep,traLoi,get canh(){return canh},b};
  return s}

let g0=0,ch;
DS.forEach(ma=>{const{g}=tach(ma);if(g!==g0){g0=g;ch=chuong('Lớp '+g,TRANG[g])}
  taoBai(ma,ch);(TN[ma]||[]).forEach((t,j)=>{const [o,fn]=LAB[t],s=bai({...o,nhan:'Thí nghiệm',ref:`Thí nghiệm cho bài ${soBai(ma)}, lớp ${g}`,bg:undefined},fn);s.phu=1;s.ma=`${ma}-tn${j+1}`;s.nhom=nhom(ma);s.ten=t})});
}});
})();
