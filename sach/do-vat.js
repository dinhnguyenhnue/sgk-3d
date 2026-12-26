/* Kho đồ vật và nhân vật 3D dùng chung. DO_VAT(K) trả {vat(tên), nguoi(kiểu), meo(), bang(chữ, rộng, cao)}. vat(tên).songs là các hàm (t) làm vật cử động, gọi mỗi khung hình
   Mỗi đồ vật cao khoảng 1 đơn vị, đáy ở y = 0, mặt trước hướng +z. */
window.DO_VAT=K=>{
const {T,C,box,cyl,ball,ring,grp,at,M,gm}=K;
const D='#22332e',TIM='#7a63c7';
const R=n=>[...Array(n).keys()],q=(m,x=0,y=0,z=0)=>{m.rotation.set(x,y,z);return m};
/* chuyển động riêng của từng đồ vật: song(vật, (t, các con) => …). vat() gom mọi hàm của vật và các phần bên trong */
const {sin,max,min}=Math,song=(o,fn)=>{o.song=t=>fn(t,o.children,o);return o},nhun=(t,i=0,v=3)=>max(0,sin(t*v-i));
const lac=(o,k=.06,v=2)=>song(o,(t,c,g)=>g.rotation.z=sin(t*v)*k);
/* chia các từ thành k dòng sao cho dòng dài nhất ngắn nhất, để không còn một chữ lẻ loi ở dòng cuối */
const chia=(c,tu,k)=>{const W=tu.map(t=>c.measureText(t).width),sp=c.measureText(' ').width,n=tu.length,nho={},dai=(i,j)=>{let s=-sp;for(;i<j;i++)s+=W[i]+sp;return s},
  hay=(i,k)=>nho[i+'/'+k]??=k<2?[dai(i,n),[n]]:R(n-k-i+1).reduce((m,x)=>{const j=i+1+x,r=hay(j,k-1),w=max(dai(i,j),r[0]);return w<m[0]?[w,[j,...r[1]]]:m},[1e9]);
  let i=0;return hay(0,min(k,n))[1].map(j=>{const s=tu.slice(i,j).join(' ');i=j;return s})};
/* bảng chữ tự xuống dòng */
const bang=(chu,w,h,{bg='#ffffff',muc=D,font='600 Inter',co=.3,can='center',day=.06}={})=>{const s=170,c=document.createElement('canvas');c.width=w*s;c.height=h*s;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  const b=at(box(w,h,day,bg),0,h/2,0),p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.position.set(0,h/2,day/2+.007);const o=grp(b,p);let cu;
  o.set=(chu,m=muc)=>{chu=String(chu);if(cu===chu+m)return o;cu=chu+m;let z=Math.min(co*s,h*s*.62),L;const dam=font.slice(0,3),ho=font.slice(4);for(;;){g.font=`${dam} ${z}px ${ho}`;L=[];for(const doan of chu.split('\n')){let d='';for(const w0 of doan.split(' ')){const n=d?d+' '+w0:w0;if(g.measureText(n).width>c.width*.9&&d){L.push(d);d=w0}else d=n}L.push(d)}if(z<14||(L.length*z*1.18<c.height*.92&&L.every(l=>g.measureText(l).width<=c.width*.93)))break;z*=.92}
    if(can==='center'&&L.length>1&&!chu.includes('\n'))L=chia(g,chu.split(' '),L.length);
    g.clearRect(0,0,c.width,c.height);g.fillStyle=m;g.textBaseline='middle';g.textAlign=can;const x=can==='left'?c.width*.04:c.width/2;L.forEach((l,i)=>g.fillText(l,x,c.height/2+(i-(L.length-1)/2)*z*1.18+z*.05));t.needsUpdate=true;o.chu=chu;o.co=z/s;return o};
  o.mau=x=>{b.material=gm(x);return o};return o.set(chu)};
const kh=(chu,bg=C.blue,muc='#fff')=>lac(TB.khoiChu(chu,bg,muc),.05,2.3);
const TB=THIET_BI(K,song),MH=window.MAN_HINH(K,TB);
const V={...TB.V,question:()=>kh('?',TIM),info:()=>kh('i'),text:()=>kh('Aa'),copyright:()=>kh('©',D),number:()=>{const g=grp(at(kh('1',C.coral),-.5,0,0),at(kh('2','#e9a72c',D),.5,0,.12));g.scale.setScalar(.64);return g},people:()=>nhomNguoi(),users:()=>nhomNguoi()};
const nhomNguoi=()=>{const L=[[1,-.36,-.12],[2,.36,-.12],[3,0,.2]].map(([k,x,z])=>{const n=nguoi(k);n.scale.setScalar(.72);return at(n,x,0,z)});return song(grp(...L),t=>L.forEach((n,i)=>{n.cham(t+i,i===Math.floor(t*.6)%3?'vay':'dung');n.position.y=.08*nhun(t,i*1.3,3.2)}))};
/* nhãn gọi đích danh vật nào thì hiện đúng vật đó: [nhãn, đồ vật, chỉ thay khi bài đang chọn một trong các đồ vật này] */
const DUNG=[
[/^(bộ định tuyến|router)/i,'router'],[/^(wap\b|access point|điểm phát wi-fi|điểm truy cập)/i,'ap'],[/^switch$/i,'switch'],[/^hub$/i,'hub'],[/^modem/i,'modem'],[/^(máy chủ|server|mysql: máy chủ|kết nối máy chủ)/i,'server'],
[/^cáp quang$/i,'fiber'],[/^cáp xoắn$/i,'cable'],[/^(bộ vi xử lí|bộ xử lí|cpu)/i,'chip'],[/^ram$/i,'ram'],[/^rom$/i,'rom'],[/^(ổ đĩa( cứng| d)?)$/i,'ssd'],
[/^máy chiếu/i,'projector'],[/^máy quét/i,'scanner'],[/^webcam/i,'webcam'],[/^đồng hồ thông minh/i,'watch'],[/^robot lau nhà/i,'vacuum'],[/^robot$/i,'robot'],[/^cảm biến/i,'sensor'],[/^nhấn nút nguồn/i,'power'],
[/^máy tính bảng$/i,'tablet'],[/^(laptop|máy tính xách tay)$/i,'laptop'],[/^tai nghe/i,'headphones'],[/^loa$/i,'speaker'],[/^máy in$/i,'printer'],
[/^(virus|worm|nhiễm virus|phát tán mã độc)/i,'virus'],[/rô-bốt/i,'robot','ai'],[/^chi tiết bằng nhánh/i,'sodo','branch'],
[/^(chọn lớp|chia|tách|liên kết|nhị phân|ghép|làm mịn|song song|kế thừa|e f|thiết kế|cấu trúc|sơ đồ|cây (2|thư)|không lồng|nhánh|các nhánh|thêm nhánh|phân rã|lập kế hoạch)/i,'sodo','tree'],
[/^nháy đúp/i,'nhayDup','mouse touch'],[/^nháy (nút )?phải/i,'nhayPhai','mouse hand'],[/^nháy/i,'nhayTrai','mouse'],[/^lăn nút cuộn/i,'cuonChuot'],[/^cuộn xuống/i,'cuonChuot','arrow'],[/^kéo (thả$|chuột|chọn)/i,'keoChuot','mouse folder hand'],[/^di chuyển chuột/i,'diChuot']
];
const vat=(ten,nhan)=>{const d=nhan&&DUNG.find(([r,,cu])=>(!cu||cu.split(' ').includes(ten))&&r.test(String(nhan).replace(/\*/g,'')));if(d)ten=d[1];let o=mon(ten);const S=[];if(o.scale.x!==1)o=grp(o); // đồ vật tự mang tỉ lệ thì bọc lại, để cảnh gán tỉ lệ mới không xoá mất
  const phang=o.phang||o.children[0]?.phang;o.traverse(x=>x.song&&S.push(x.song));o.songs=S;o.phang=phang;return o};
const mon=ten=>{if(ten?.startsWith?.('op+:'))return kh(ten.slice(4),'#38854f','#fff');if(ten?.startsWith?.('op:'))return kh(ten.slice(3),ten.length>7?C.sun:C.blue,ten.length>7?D:'#fff');if(/^(\w+!)?\w+:/.test(ten||''))return MH(ten);const [a,b]=(ten||'').split(/=(.*)/s);V2??=window.DO_VAT_2(K,{TB,bang,nguoi,meo,song,kh});if(!V[a]&&!V2[a])console.warn('Không có đồ vật: '+ten);return(V[a]||V2[a]||V.star)(b)};let V2=null;

/* ---------- nhân vật ---------- */
const DA=['#f1c9a5','#e3b088','#c98f66'],AO=[C.blue,C.coral,'#2f9e6b',TIM,C.sun];
const nguoi=(kieu=0)=>{const da=DA[kieu%3],ao=AO[kieu%5],toc=['#2b2320','#4a3327','#1f1a18'][kieu%3],nu=kieu%2;
  const {tinh}=TB.kh,cau=(r,c,n=24)=>M(new T.SphereGeometry(r,n,Math.round(n*.68)),c),ma=kieu%3+'_'+nu;
  const dau=tinh('dau'+ma,()=>[at(cau(.25,da,32),0,.02,0),at(M(new T.SphereGeometry(.275,32,14,0,Math.PI*2,0,Math.PI*.52),toc),0,.045,-.025),...[-.085,.085].map(x=>at(cau(.027,D,12),x,.01,.235)),at(q(M(new T.TorusGeometry(.055,.012,8,18,Math.PI),'#a4513f'),0,0,Math.PI),0,-.075,.232),...(nu?[-.27,.27].map(x=>at(cau(.1,toc,18),x,.02,-.08)):[at(box(.3,.06,.12,toc),.03,.2,.17)])]);
  const than=at(cyl(.15,.23,.44,ao,32),0,.52,0),co=at(cyl(.17,.17,.05,'#fff',28),0,.74,0);
  const tay=[-1,1].map(s=>{const g=tinh('tay'+kieu%5+kieu%3,()=>[at(cyl(.058,.058,.32,ao,24),0,-.16,0),at(cau(.068,da,16),0,-.36,0)]);g.position.set(s*.22,.7,0);return g}),chan=[-1,1].map(s=>{const g=tinh('chan'+ma,()=>[at(cyl(.07,.07,.3,nu?da:'#33465a',24),0,-.15,0),at(box(.15,.08,.24,D),0,-.29,.04)]);g.position.set(s*.095,.32,0);return g});
  if(nu)than.scale.set(1.12,1,1.12);dau.position.y=.98;const g=grp(than,co,dau,...tay,...chan);
  g.cham=(t,kieuDong='dung')=>{const s=Math.sin(t*2+kieu);dau.rotation.z=s*.05;dau.rotation.x=0;than.scale.y=1+Math.sin(t*2.4+kieu)*.015;tay.forEach((a,i)=>{const d=i?1:-1;a.rotation.set(0,0,d*.16);if(kieuDong==='vay'&&i)a.rotation.set(0,0,2.5+Math.sin(t*9)*.35);if(kieuDong==='di')a.rotation.x=Math.sin(t*9+i*Math.PI)*.7;if(kieuDong==='mung')a.rotation.set(0,0,d*(2.6+Math.sin(t*10+i)*.2));if(kieuDong==='nghi'&&i){a.rotation.set(-2.1,0,-.45);dau.rotation.z=.16+s*.03}});chan.forEach((c,i)=>c.rotation.x=kieuDong==='di'?Math.sin(t*9+i*Math.PI)*.6:0)};g.cham(0);return g};

/* Gấp, chú mèo giấy: thân gấp nếp màu ngọc, khăn vàng */
const giay=c=>new T.MeshStandardMaterial({color:c,roughness:.75,flatShading:true}),G1=giay('#4bb5a8'),G2=giay('#7fd0c4'),G3=giay('#2f8d82');
const mm=(geo,m)=>{const x=new T.Mesh(geo,m);x.castShadow=x.receiveShadow=true;return x};
const meo=()=>{const dg=new T.OctahedronGeometry(.34,0);dg.scale(1.12,.82,.8);const dau=grp(mm(dg,G1),...[-1,1].map(s=>{const t=mm(new T.ConeGeometry(.12,.3,4),G3);t.position.set(s*.2,.25,-.02);t.rotation.z=-s*.28;return t}),...[-1,1].map(s=>at(ball(.042,D),s*.12,.035,.22)),at(ball(.028,'#f08a7a'),0,-.05,.265));
  const tn=new T.ConeGeometry(.31,.62,5),than=mm(tn,G2);than.position.y=.34;const khan=at(q(ring(.17,.05,C.sun),Math.PI/2),0,.56,0),duoiKhan=q(at(box(.1,.2,.04,C.sun),.12,.46,.17),0,0,.2),duoi=grp(...R(3).map(i=>{const m=mm(new T.OctahedronGeometry(.11-i*.018,0),i%2?G2:G3);m.position.set(0,i*.15,-i*.06);return m}));duoi.position.set(0,.16,-.3);duoi.rotation.x=-.5;
  const chan=[-1,1].map(s=>{const m=mm(new T.OctahedronGeometry(.1,0),G3);m.position.set(s*.15,.07,.14);return m});dau.position.y=.84;const g=grp(than,dau,khan,duoiKhan,duoi,...chan);
  g.cham=(t,k='dung')=>{dau.rotation.z=Math.sin(t*1.7)*.07;dau.rotation.y=Math.sin(t*.9)*.18;duoi.rotation.z=Math.sin(t*3)*.4;than.scale.y=1+Math.sin(t*2.6)*.02;chan.forEach((c,i)=>c.position.y=.07+(k==='di'?Math.max(0,Math.sin(t*10+i*Math.PI))*.1:0));if(k==='mung')dau.rotation.z=Math.sin(t*9)*.16;if(k==='buon'){dau.rotation.x=.35}else dau.rotation.x=0};return g};
return{vat,nguoi,meo,bang,kh,chia,TB,MH};
};
