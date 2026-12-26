/* Các thí nghiệm 3D của môn Tin học. TIN_LAB(K) trả về {tên: [khai báo, hàm dựng]} */
window.TIN_LAB=(K,DV)=>{const LAB={},bai=(o,f)=>{LAB[o.tab]=[o,f]},chuong=()=>{};
const {T,C,khoi,gach,tungBuoc,BUOC,solid,dots,ball,box,cyl,cone,ring,grp,at,rod,cut,rect,on,label,screen,words,glass,M,gm,tween,ease,lerp,f}=K;
const TIM='#6b57b8',XAM='#a9b3ad',D=n=>[...Array(n).keys()];
/* nhãn in nằm trên trang, biển nhỏ đứng, bay theo cung, trượt êm */
const TB=DV.TB,{day,dau45}=TB.kh,MDAY=['#d9573a','#3f7fc4','#3f9a5c','#8a5fc0'];
const phang=(t,size,x,z,c=C.ink)=>{const l=label(t,size*1.45,c,'600 84px Inter');l.rotation.x=-Math.PI/2;solid(l,x,z,.012);return l};
const bien=(t,w,x,z,c=C.paper,y=0)=>{const m=cut(rect(w,.42,.05),c);on(m,label(t,.3,C.ink,'600 84px Inter'),0,.21,.045);return solid(m,x,z,y)};
const bay=(o,p,ms=450,cao=.8)=>{const a=o.position.clone();return tween(ms,k=>{const q=ease(k);o.position.set(lerp(a.x,p[0],q),lerp(a.y,p[1],q)+Math.sin(q*Math.PI)*cao,lerp(a.z,p[2],q))})};
const truot=(o,x,y,z,dt)=>{const k=K.em(dt,8);o.position.x+=(x-o.position.x)*k;o.position.y+=(y-o.position.y)*k;o.position.z+=(z-o.position.z)*k};

/* ================= 1. DỮ LIỆU ================= */
chuong('Dữ liệu','#bfe0c8');
bai({tab:'Cộng nhị phân',ref:'Tin học 10, Bài 4',t:['Cộng','nhị phân'],h:'Đủ hai thì nhớ một',p:'Cộng từ phải sang trái như số thập phân, nhưng tổng một cột bằng 2 là phải nhớ sang cột bên. Khối nhô cao là 1, khối thấp là 0.',
 ctl:[{id:'a',label:'Số a',min:0,max:15,val:11},{id:'b',label:'Số b',min:0,max:15,val:6},...BUOC],
 q:['Trong hệ nhị phân, 1 + 1 bằng?',['2','10','11'],1,'Hệ nhị phân chỉ có chữ số 0 và 1, nên hai được viết là 10.']},s=>{
 const X=j=>(j-2)*.95+.1,hang=(z,c,m)=>D(5).map(j=>solid(khoi(.78,.5,.62,c,'',{tren:1,co:.8,muc:m}),X(j),z)),N=hang(-2.15,C.sun,C.ink),A=hang(-1.35,C.coral),B=hang(-.6,C.blue),S=hang(.4,C.leaf);
 [['Nhớ',-2.15],['a',-1.35],['b',-.6],['Tổng',.4]].forEach(([t,z])=>phang(t,.36,-3.1,z));solid(rod(.03,C.ink,[-3.5,.03,0],[3.7,.03,0]),0,-.1);const G=[[-1.35],[-.6],[.4]].map(([z])=>solid(khoi(.95,.12,.62,C.paper,'',{tren:1,muc:C.ink}),3.2,z));
 const dat=(k,v)=>{k.visible=v!=='';k.set(v);k.position.y=+v?0:-.32};
 const lai=tungBuoc(s,()=>{const p=n=>n.toString(2).padStart(5,'0');D(5).forEach(j=>{dat(A[j],p(s.v.a)[j]);dat(B[j],p(s.v.b)[j]);dat(N[j],'');dat(S[j],'')});G[0].set(s.v.a);G[1].set(s.v.b);G[2].set('?')},async function*(){
  let c=0;const {a,b}=s.v;for(let j=4;j>=0;j--){const x=a>>(4-j)&1,y=b>>(4-j)&1,t=x+y+c,r=t&1,n=t>>1;await tween(260,k=>{const u=Math.sin(k*Math.PI)*.35;A[j].position.y=(x?0:-.32)+u;B[j].position.y=(y?0:-.32)+u});dat(S[j],String(r));if(n)dat(N[j-1],'1');
   yield[`Cột ${5-j}: ${x} + ${y}${c?' + 1 (nhớ)':''} = ${t}.<br>Viết ${r}${n?', nhớ 1':''}.`];c=n}
  G[2].set(a+b);yield[`<b>${(a+b).toString(2)}</b> đổi ra thập phân là <b>${a+b}</b>, đúng bằng ${a} + ${b}.`]});
 s.upd=({a,b})=>{lai();return `${a} = ${a.toString(2)}, ${b} = ${b.toString(2)}<br>Bấm <b>Một bước</b> để cộng cột ngoài cùng bên phải.`}});

bai({tab:'Cổng logic',ref:'Tin học 10, Bài 5',t:['Đúng, sai','và cổng logic'],h:'Đèn sáng khi nào?',p:'Hai công tắc A, B đi vào một cổng logic. Bật tắt trên bảng này, hoặc chạm thẳng vào công tắc trên sách.',
 ctl:[{id:'g',label:'Phép toán',opts:['AND','OR','XOR','NOT'],val:0},{id:'i',label:'Đầu vào',multi:1,opts:['A','B'],val:[1,0]}],
 q:['A XOR B cho kết quả đúng khi nào?',['Cả hai cùng đúng','Hai giá trị khác nhau','Cả hai cùng sai'],1,'XOR là "hoặc loại trừ": chỉ đúng khi đúng một trong hai đầu vào đúng.']},s=>{
 const F=[(a,b)=>a&b,(a,b)=>a|b,(a,b)=>a^b,a=>1-a],T0=['AND','OR','XOR','NOT'],sw=[-1.5,-.2].map((z,i)=>{const ct=TB.congTac(),n=khoi(.7,.04,.56,XAM,'',{tren:1,co:.46}),k=grp(ct,at(n,-.29,.155,0));k.nhan=n;k.bat=ct.bat;k.userData.click=()=>{s.v.i[i]^=1;s.refresh()};return solid(k,-2.95,z)}),day=[[[-2.27,.08,-1.5],[-1.8,.045,-1.5],[-1.8,.045,-1.25],[-1.03,.13,-1.25]],[[-2.27,.08,-.2],[-1.8,.045,-.2],[-1.8,.045,-.51],[-1.03,.13,-.51]],[[1.03,.13,-.88],[1.6,.045,-.88],[2.45,.045,-.88]]].map(P=>TB.kh.day(P,XAM,.045));day.forEach(d=>solid(d));
 solid(TB.boVi(),0,-.88);const cong=solid(khoi(1.36,.17,.84,'#1f2529','',{tren:1,co:.5}),0,-.88,.1),bong=TB.bongDen(1);bong.scale.setScalar(1.15);solid(cyl(.24,.32,.2,'#2a3138'),2.7,-.88);solid(bong,2.7,-.88,.13);const bang=solid(screen(2.3,1.55),0,-2.35);
 s.upd=({g,i})=>{const [a,b]=i.map(Number),r=F[g](a,b),n=g===3;sw.forEach((k,j)=>{k.bat(i[j]);k.nhan.set('AB'[j]+' = '+i[j]).mau(i[j]?C.coral:'#7d8983')});sw[1].visible=day[1].visible=!n;[a,b,r].forEach((v,j)=>day[j].material=gm(v?C.sun:XAM));bong.bat(r);cong.set(T0[g]);
  bang.draw((c,w,h)=>{const R=n?[[0],[1]]:[[0,0],[0,1],[1,0],[1,1]],H=(n?['A','NOT A']:['A','B','A '+T0[g]+' B']),cw=w/H.length,rh=h/(R.length+1);c.font='600 32px Inter';R.forEach((x,k)=>{if(x[0]===a&&(n||x[1]===b)){c.fillStyle='#f6bd35';c.fillRect(0,rh*(k+1),w,rh)}});c.fillStyle=C.ink;H.forEach((t,k)=>c.fillText(t,cw*(k+.5),rh/2));c.fillRect(0,rh-3,w,5);R.forEach((x,k)=>[...x,F[g](...x)].forEach((v,j)=>c.fillText(v,cw*(j+.5),rh*(k+1.5))))});
  return `${n?`NOT ${a}`:`${a} ${T0[g]} ${b}`} = <b>${r}</b>, đèn ${r?'sáng':'tắt'}.<br>${['Chỉ đúng khi cả hai cùng đúng.','Đúng khi có ít nhất một đầu vào đúng.','Đúng khi hai đầu vào khác nhau.','Đảo ngược đầu vào.'][g]}`}});

bai({tab:'Số hóa âm thanh',ref:'Tin học 10, Bài 6',t:['Âm thanh','thành số'],h:'Cắt sóng thành từng lát',p:'Đường đen là sóng âm thật. Máy tính đo sóng tại từng thời điểm (lấy mẫu), rồi làm tròn mỗi lần đo vào một mức có sẵn (lượng tử hóa).',
 ctl:[{id:'n',label:'Số mẫu trong đoạn này',min:4,max:40,val:12},{id:'b',label:'Số bit cho mỗi mẫu',min:1,max:6,val:3}],
 q:['Tăng tần số lấy mẫu lên gấp đôi, các yếu tố khác giữ nguyên, tệp âm thanh không nén sẽ?',['Lớn gấp đôi','Không đổi','Nhỏ đi một nửa'],0,'Số mẫu mỗi giây gấp đôi nên lượng dữ liệu cũng gấp đôi.']},s=>{
 const y=t=>.5+.27*Math.sin(t*9.4+.4)+.17*Math.sin(t*24+1),W=6.6,H=2.6,bs=D(40).map(()=>{const b=box(1,1,.5,C.coral),g=grp(b);solid(g,0,-1.1);return b}),song=dots(260,.036,C.ink);song.set(i=>[(i/259-.5)*W,y(i/259)*H,.32]);solid(song,0,-1.1);solid(grp(box(W+.2,.05,.9,C.ink)),0,-1.1,.02);
 const muc=D(9).map(()=>{const r=rod(.01,'#5f8f74',[-W/2,0,0],[W/2,0,0]);solid(r,0,-1.4);return r});
 s.upd=({n,b})=>{const L=2**b-1;let e=0;bs.forEach((m,i)=>{m.visible=i<n;if(i<n){const v=y((i+.5)/n),q=Math.round(v*L)/L;e+=Math.abs(v-q);m.scale.set(W/n*.9,Math.max(.02,q*H),1);m.position.set(((i+.5)/n-.5)*W,Math.max(.02,q*H)/2,0)}});muc.forEach((r,i)=>{r.visible=L<9&&i<=L;r.position.y=i/L*H});
  s.dl={sai:e/n*100};return `Có 2<sup>${b}</sup> = ${2**b} mức biên độ.<br>Dung lượng: ${n} × ${b} = <b>${n*b} bit</b>, sai lệch trung bình ${f(e/n*100,1)}%.<br>Đĩa CD dùng 44.100 mẫu mỗi giây, 16 bit mỗi mẫu.`}});

bai({tab:'Màu và điểm ảnh',ref:'Tin học 10, Bài 6',t:['Ba màu trộn','ra mọi màu'],h:'Mỗi điểm ảnh là ba con số',p:'Kéo ba cột đỏ, lục, lam. Máy lưu mỗi cột bằng 8 bit nên có 256 mức, từ 0 tới 255.',
 ctl:[['r','Đỏ (R)',238],['g','Lục (G)',90],['b','Lam (B)',60]].map(([id,label,val])=>({id,label,min:0,max:255,val})),
 q:['Hệ màu RGB 24 bit biểu diễn được khoảng bao nhiêu màu?',['256','65 nghìn','16,7 triệu'],2,'256 × 256 × 256 = 16.777.216 màu.']},s=>{
 const cot=['#e0322b','#2fa84f','#2f62d9'].map((c,i)=>{const b=cyl(.3,.3,1,c);solid(grp(b,at(cyl(.36,.36,.08,C.ink),0,.04,0)),-3.1+i*.85,-1.1);const t=solid(khoi(.75,.36,.12,C.paper,'',{muc:C.ink,co:.7}),-3.1+i*.85,-.55);return{b,t}});
 const mau=new T.MeshBasicMaterial(),H=['..##.##..','.#######.','#########','#########','.#######.','..#####..','...###...','....#....'];H.forEach((r,j)=>[...r].forEach((c,i)=>solid(M(new T.BoxGeometry(.36,.36,.16),c==='#'?mau:'#33453f'),(i-4)*.39+1.7,-1.5,.2+(7-j)*.39)));
 s.upd=({r,g,b})=>{[r,g,b].forEach((v,i)=>{const h=Math.max(.03,v/255*2.5);K.cao(cot[i].b,h,.08);cot[i].t.set(v)});mau.color.setRGB(r/255,g/255,b/255,T.SRGBColorSpace);const hx='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
  return `rgb(${r}, ${g}, ${b}) viết gọn là <b>${hx}</b><br>Ảnh 1920 × 1080 không nén: 1920 × 1080 × 3 byte ≈ ${f(1920*1080*3/2**20)} MB.`}});

/* ================= 2. PYTHON ================= */
chuong('Python','#f4d793');
bai({tab:'Biến và phép gán',ref:'Tin học 10, Bài 17',t:['Đổi chỗ','hai biến'],h:'Quên cốc trung gian là mất số',p:'Phép gán <b>x = y</b> chép giá trị của y vào x, và giá trị cũ của x biến mất. Thử hoán đổi a và b theo hai cách.',code:1,
 ctl:[{id:'k',label:'Cách làm',opts:['Dùng biến tạm','Gán thẳng'],val:0},...BUOC],
 q:['Sau a = 5, b = 8, a = b, b = a thì a và b bằng?',['a = 8, b = 5','a = 8, b = 8','a = 5, b = 8'],1,'Lệnh a = b làm mất số 5, nên lệnh sau chỉ chép lại số 8.']},s=>{
 const X={a:-2.4,tam:0,b:2.4},O={};for(const n in X){const h=TB.khayTen(n,'#6f8593',1.4,1.15,.5),v=khoi(.78,.78,.7,n==='a'?C.coral:n==='b'?C.blue:C.sun,'');solid(h,X[n],-1);solid(v,X[n],-1,.12);O[n]={h,v,m:n==='a'?C.coral:C.blue}}
 const bong=khoi(.78,.78,.7,C.coral,'');solid(bong,0,-1,.12);const P=[['a = 5','b = 8','tam = a','a = b','b = tam'],['a = 5','b = 8','a = b','b = a']];let V;
 const lai=tungBuoc(s,()=>{V={};for(const n in O)O[n].v.visible=false;bong.visible=false;O.tam.h.visible=!s.v.k;s.code(P[s.v.k])},async function*(){
  for(const [i,l] of P[s.v.k].entries()){const [x,y]=l.split(' = '),o=O[x],cu=V[x];if(+y){V[x]={v:+y,m:o.m};o.v.position.y=1.4;o.v.set(y).mau(o.m).visible=true;await tween(320,k=>o.v.position.y=1.4*(1-ease(k)))}
   else{V[x]={...V[y]};bong.set(V[y].v).mau(V[y].m).position.set(X[y],0,0);bong.visible=true;await bay(bong,[X[x],0,0],620,1.5);bong.visible=false;o.v.set(V[x].v).mau(V[x].m).visible=true}
   yield[`<b>${l}</b><br>`+(+y?`Tạo biến ${x}, giữ số ${y}.`:`Chép ${V[x].v} từ ${y} sang ${x}.${cu&&cu.v!==V[x].v?` Số ${cu.v} trong ${x} bị ghi đè.`:''}`),i]}
  yield[s.v.k?`a = ${V.a.v}, b = ${V.b.v}. <b>Hoán đổi thất bại</b>, số 5 đã mất.`:`a = ${V.a.v}, b = ${V.b.v}. <b>Hoán đổi thành công.</b> Python còn viết gọn được: a, b = b, a`]});
 s.dong=i=>s.code(P[s.v.k],i);s.upd=()=>{lai();return 'Chưa chạy lệnh nào, các ô còn trống.'}});

const RE=['if d >= 8:','    muc = "A"','elif d >= 6.5:','    muc = "B"','elif d >= 5:','    muc = "C"','else:','    muc = "D"'];
bai({tab:'Rẽ nhánh if',ref:'Tin học 10, Bài 19',t:['Rẽ nhánh','if, elif, else'],h:'Cổng nào mở trước thì vào cổng đó',p:'Viên bi hỏi từng điều kiện từ trái sang phải. Gặp điều kiện đúng đầu tiên là rẽ, không hỏi tiếp nữa.',code:1,
 ctl:[{id:'d',label:'Điểm d',min:0,max:10,step:.5,val:7,fmt:x=>f(x,1)}],
 q:['Với d = 9, vì sao chương trình không gán mức B dù 9 ≥ 6.5?',['Vì elif bị lỗi','Vì điều kiện đầu đã đúng nên bỏ qua các nhánh sau','Vì B đứng sau A trong bảng chữ cái'],1,'Trong một khối if, elif, else chỉ có đúng một nhánh được thực hiện.']},s=>{
 const X=[-2.3,-.2,1.9,3.4],mc=[C.leaf,C.blue,C.sun,C.coral];solid(grp(box(7.4,.06,.8,'#8d9a94')),0,-1.6,.03);[['d ≥ 8'],['d ≥ 6.5'],['d ≥ 5']].forEach(([t],i)=>solid(grp(...[-1,1].map(e=>rod(.05,C.ink,[0,0,e*.45],[0,1.25,e*.45])),at(khoi(1.2,.45,.12,C.ink,t,{co:.62}),0,1.2,.45)),X[i],-1.6));
 X.forEach((x,i)=>{solid(khoi(1.05,.4,.95,mc[i],'ABCD'[i],{tren:1,co:.7,muc:i===2?C.ink:'#fff'}),x,.1);solid(grp(box(.6,.05,.7,'#8d9a94')),x,-.8,.03)});const b=ball(.2,'#fff');solid(b,0,0,.26);b.position.set(-3.5,0,-1.6);let id=0;
 s.upd=({d})=>{const me=++id,k=d>=8?0:d>=6.5?1:d>=5?2:3;s.code(RE,k<3?[k*2,k*2+1]:[6,7]);(async()=>{b.position.set(-3.5,0,-1.6);for(const p of [[X[k],0,-1.6],[X[k],.42,-.2]]){const a=b.position.clone(),ms=p[2]<0?300+k*220:420;await tween(ms,q=>{if(me!==id)return;const e=ease(q);b.position.set(lerp(a.x,p[0],e),lerp(a.y,p[1],e)+(p[1]?Math.sin(e*Math.PI)*.5:0),lerp(a.z,p[2],e))});if(me!==id)return}})();
  return `d = ${f(d,1)}: hỏi ${Math.min(k+1,3)} điều kiện, vào nhánh <b>${'ABCD'[k]}</b>.`+(k===3?'<br>Không điều kiện nào đúng nên chạy else.':'')}});

bai({tab:'Vòng lặp for',ref:'Tin học 10, Bài 20',t:['Nhảy theo','range'],h:'range không chạm vào điểm dừng',p:'<b>range(a, b, k)</b> bắt đầu từ a, mỗi lần nhảy k, và dừng <b>trước</b> b. Cờ đỏ cắm ở b.',code:1,
 ctl:[{id:'a',label:'Bắt đầu a',min:0,max:11,val:1},{id:'b',label:'Dừng trước b',min:1,max:12,val:10},{id:'k',label:'Bước nhảy k',min:1,max:4,val:2},...BUOC],
 q:['range(2, 10, 3) sinh ra dãy nào?',['2, 5, 8','2, 5, 8, 11','3, 6, 9'],0,'Sau 8 là 11, đã vượt 10 nên dừng.']},s=>{
 const x=i=>(i-6)*.57,z=i=>i%2?.14:-.14,O=D(13).map(i=>solid(khoi(.5,.22,.62,C.paper,i,{tren:1,co:.62,muc:C.ink}),x(i),-1+z(i)*2)),co=solid(grp(rod(.03,C.ink,[0,0,0],[0,1.3,0]),at(cut(K.poly([[0,0],[.5,.17],[0,.36]]),C.coral),.02,.92,0)),0,0);
 const ech=grp(at(ball(.24,C.leaf),0,.2,0),...[-1,1].flatMap(e=>[at(ball(.08,'#fff'),e*.11,.42,.1),at(ball(.04,C.ink),e*.11,.43,.17)]));ech.children[0].scale.set(1,.85,1.1);solid(ech,0,-1,.22);
 const Q=()=>[`for i in range(${s.v.a}, ${s.v.b}, ${s.v.k}):`,'    print(i)'],dem=()=>D(13).filter(i=>i>=s.v.a&&i<s.v.b&&(i-s.v.a)%s.v.k===0);
 const lai=tungBuoc(s,()=>{const R=dem();O.forEach((o,i)=>o.mau(R.includes(i)?'#f3c9a0':C.paper));ech.position.set(x(s.v.a)-.55,-.22,z(s.v.a)*2);co.position.set(x(s.v.b)+.12,.2,-1+z(s.v.b)*2-.2);s.code(Q())},async function*(){
  const R=dem(),ra=[];for(const i of R){await bay(ech,[x(i),0,z(i)*2],420,.9);O[i].mau(C.coral);ra.push(i);yield[`i = ${i}, in ra ${i}.<br>Màn hình: ${ra.join(' ')}`,1]}
  const t=s.v.a+R.length*s.v.k;yield[`Số tiếp theo là ${t}, không nhỏ hơn ${s.v.b} nên dừng.<br>Lặp <b>${R.length} lần</b>: ${ra.join(', ')||'không in gì'}`,0]});
 s.dong=i=>s.code(Q(),i);s.upd=()=>{lai();const R=dem();return R.length?`Sẽ đi qua ${R.length} viên đá được tô màu.`:'a không nhỏ hơn b nên vòng lặp không chạy lần nào.'}});

const UC=['while a != b:','    if a > b:','        a = a - b','    else:','        b = b - a','print(a)'];
bai({tab:'Vòng lặp while',ref:'Tin học 10, Bài 21',t:['Lặp tới khi','bằng nhau'],h:'Tìm ước chung lớn nhất bằng phép trừ',p:'Chưa biết trước số lần lặp thì dùng while. Cứ lấy thanh dài trừ thanh ngắn, tới khi hai thanh bằng nhau.',code:1,
 ctl:[{id:'a',label:'a',min:1,max:24,val:18},{id:'b',label:'b',min:1,max:24,val:12},...BUOC],
 q:['Khi nào nên dùng while thay vì for?',['Khi biết chính xác số lần lặp','Khi lặp phụ thuộc một điều kiện, chưa biết số lần','Khi chương trình không có biến'],1,'while kiểm tra điều kiện trước mỗi lượt và dừng khi điều kiện sai.']},s=>{
 const A=gach(24,.24,.42,.55,C.coral),B=gach(24,.24,.42,.55,C.blue);solid(A,0,-1.65);solid(B,0,-.65);const na=solid(khoi(.7,.42,.55,C.ink,''),-3.5,-1.65),nb=solid(khoi(.7,.42,.55,C.ink,''),-3.5,-.65);
 const ve=(m,n,tu=99,cao=0)=>m.set(i=>i<n&&!(i>=tu&&cao>2.4)?[-2.9+i*.275,.22+(i>=tu?cao:0),0]:null);let a,b,n;const hien=()=>{ve(A,a);ve(B,b);na.set('a='+a);nb.set('b='+b)};
 const lai=tungBuoc(s,()=>{({a,b}=s.v);n=0;s.dl={a:[[0,a]],b:[[0,b]]};hien();s.code(UC)},async function*(){
  while(a!==b){const la=a>b,l=la?a:b,m=la?b:a;await tween(560,k=>ve(la?A:B,l,l-m,ease(k)*2.5));n++;const cu=l;la?a-=b:b-=a;s.dl.a.push([n,a]);s.dl.b.push([n,b]);hien();yield[la?`a > b nên a = ${cu} − ${m} = <b>${a}</b>`:`b > a nên b = ${cu} − ${m} = <b>${b}</b>`,la?2:4]}
  A.material=B.material;yield[`a = b = ${a}, điều kiện a != b sai nên thoát vòng lặp.<br>ƯCLN(${s.v.a}, ${s.v.b}) = <b>${a}</b> sau ${n} lượt.`,5];A.material=gm(C.coral)});
 s.dong=i=>s.code(UC,i);s.upd=()=>{A.material=gm(C.coral);lai();return `Hai thanh dài ${s.v.a} và ${s.v.b}.`}});

bai({tab:'Danh sách',ref:'Tin học 10, Bài 22 và 23',t:['Đoàn tàu','danh sách'],h:'Mỗi toa có hai số thứ tự',p:'Đếm từ đầu thì bắt đầu bằng 0, đếm từ cuối thì bắt đầu bằng −1. Thêm, chèn, xóa để xem các toa dồn chỗ.',code:1,
 ctl:[{id:'i',label:'Xem phần tử A[i], với i',min:-7,max:7,val:1},{act:'them',label:'append'},{act:'chen',label:'insert(1, …)'},{act:'bo',label:'pop(0)'},{act:'moi',label:'Làm lại'}],
 q:['Với A = [4, 9, 2], phần tử A[-1] là?',['4','9','2'],2,'Chỉ số −1 luôn là phần tử cuối cùng.']},s=>{
 const x=i=>-3.1+i*1.02,mk=()=>{const w=[-1,1].flatMap(a=>[-1,1].map(b=>{const c=cyl(.13,.13,.08,C.ink);c.rotation.x=Math.PI/2;return at(c,a*.25,.13,b*.33)})),k=at(khoi(.86,.56,.62,C.blue,''),0,.2,0),g=grp(k,...w);g.k=k;solid(g,0,-1.1);g.visible=false;return g},kho=D(9).map(mk);solid(grp(box(7.6,.05,.12,C.ink),at(box(7.6,.05,.12,C.ink),0,0,.6)),0,-1.4,.02);
 const duong=D(7).map(i=>solid(khoi(.6,.05,.42,C.paper,i,{tren:1,muc:C.ink,co:.8}),x(i),-.25)),am=D(7).map(i=>solid(khoi(.6,.05,.42,'#e8c76f','',{tren:1,muc:C.ink,co:.8}),x(i),.3));let A=[],lenh='';
 const lay=(v,i)=>{const g=kho.find(g=>!g.visible);g.v=v;g.k.set(v);g.visible=true;g.position.set(x(i),2.2,0);g.di=0;return g},moi=()=>{kho.forEach(g=>g.visible=false);A=[7,3,9,5].map((v,i)=>{const g=lay(v,i);g.position.y=0;return g});lenh='A = [7, 3, 9, 5]'};moi();
 const so=()=>2+Math.floor(Math.random()*97),lam=(f)=>{if(kho.some(g=>g.di))return;f();s.refresh()};
 s.them=()=>lam(()=>{if(A.length>6)return lenh='# Sách chỉ đủ chỗ cho 7 toa';const v=so();A.push(lay(v,A.length));lenh=`A.append(${v})`});s.chen=()=>lam(()=>{if(A.length>6)return lenh='# Sách chỉ đủ chỗ cho 7 toa';const v=so();A.splice(1,0,lay(v,1));lenh=`A.insert(1, ${v})`});s.bo=()=>lam(()=>{if(!A.length)return lenh='# IndexError: danh sách rỗng';const g=A.shift();g.di=1;lenh=`A.pop(0)   # lấy ra ${g.v}`});s.moi=()=>lam(moi);
 s.upd=({i})=>{const n=A.length,j=i<0?i+n:i,ok=j>=0&&j<n;duong.forEach((o,k)=>o.visible=k<n);am.forEach((o,k)=>{o.visible=k<n;o.set(k-n)});A.forEach((g,k)=>g.k.mau(k===j?C.coral:C.blue));s.code([lenh,`print(A)      # [${A.map(g=>g.v).join(', ')}]`,`print(A[${i}])   # ${ok?A[j].v:'IndexError'}`],2);return ok?`A[${i}] là <b>${A[j].v}</b>. Danh sách có len(A) = ${n} phần tử.`:`A[${i}] <b>không tồn tại</b>. Chỉ số hợp lệ từ ${-n} đến ${n-1}.`};
 s.tick=(t,dt)=>kho.forEach(g=>{if(!g.visible)return;if(g.di){g.position.x-=dt*3;g.position.y+=dt*4;if(g.position.y>2.5){g.visible=false;g.di=0}}else truot(g,x(A.indexOf(g)),A.indexOf(g)>=0&&g.k.b.material===gm(C.coral)?.25:0,0,dt)})});

const HAM=[['def binh_phuong(x):','    return x * x'],['def la_chan(x):','    return x % 2 == 0'],['def tong_den(x):','    t = 0','    for i in range(x + 1):','        t = t + i','    return t']],TEN=['binh_phuong','la_chan','tong_den'];
bai({tab:'Hàm',ref:'Tin học 10, Bài 26 và 27',t:['Cỗ máy','mang tên hàm'],h:'Viết một lần, gọi nhiều lần',p:'Đưa một giá trị vào (đối số), máy làm việc bên trong rồi trả kết quả ra bằng <b>return</b>.',code:1,
 ctl:[{id:'k',label:'Chọn hàm',opts:TEN,val:0},{id:'x',label:'Đối số x',min:0,max:12,val:7},{act:'goi',label:'Gọi hàm',chinh:1}],
 q:['Hàm không có lệnh return thì trả về gì?',['0','None','Chuỗi rỗng'],1,'Python tự trả về None nếu hàm kết thúc mà không gặp return.']},s=>{
 const may=khoi(2.7,1.3,1.4,'#2d4d5e','',{co:.36}),pk=TB.phuKienMay();pk.nghi();solid(grp(may,pk),0,-1.1);
 const vao=solid(khoi(.62,.62,.55,C.coral,''),0,-1.1),ra=solid(khoi(1.05,.62,.6,C.leaf,''),0,-1.1);let q=0,id=0;const kq=(k,x)=>[x*x,x%2?'False':'True',x*(x+1)/2][k];
 s.goi=async()=>{const me=++id,{k,x}=s.v;ra.visible=false;vao.visible=true;vao.position.set(-3.1,0,0);s.code([...HAM[k],'',`print(${TEN[k]}(${x}))`],HAM[k].length+1);await bay(vao,[-.85,1.6,0],650,.8);if(me!==id)return;await tween(200,e=>vao.position.y=1.6-e);if(me!==id)return;vao.visible=false;q=1;s.code([...HAM[k],'',`print(${TEN[k]}(${x}))`],D(HAM[k].length));s.say(`Máy đang chạy với x = ${x}…`);await tween(900,()=>{});if(me!==id)return;q=0;ra.set(kq(k,x)).visible=true;ra.position.set(1.4,.36,0);await tween(500,e=>{ra.position.x=1.4+ease(e)*1.14});s.say(`${TEN[k]}(${x}) trả về <b>${kq(k,x)}</b>`)};
 s.upd=({k,x})=>{id++;q=0;may.set(TEN[k]);vao.set(x).visible=true;vao.position.set(-3.1,0,0);ra.visible=false;s.code([...HAM[k],'',`print(${TEN[k]}(${x}))`]);return ['Nhân một số với chính nó.','Kiểm tra số dư khi chia cho 2.','Cộng các số từ 0 tới x.'][k]+' Bấm <b>Gọi hàm</b>.'};
 s.tick=(t,dt)=>{if(q||ra.visible&&ra.position.x<2.5)pk.chay(dt);else pk.nghi()}});

/* ================= 3. THUẬT TOÁN ================= */
chuong('Thuật toán','#b7d3ec');
const DAY=[3,7,12,15,18,22,27,31,36,40,44,49,53,58,64],TT=[['for i in range(15):','    if A[i] == k:','        return i','return -1'],['lo, hi = 0, 14','while lo <= hi:','    mid = (lo + hi) // 2','    if A[mid] == k: return mid','    if A[mid] < k: lo = mid + 1','    else: hi = mid - 1','return -1']];
bai({tab:'Tìm kiếm',ref:'Tin học 11 KHMT, Bài 19',t:['Tìm một số','trong dãy'],h:'Lật từng ô hay bỏ đi một nửa?',p:'Dãy 15 số đã xếp tăng dần. Tìm tuần tự xem lần lượt từ đầu, tìm nhị phân luôn xem ô ở giữa.',code:1,
 ctl:[{id:'c',label:'Cách tìm',opts:['Tuần tự','Nhị phân'],val:1},{id:'k',label:'Số cần tìm k',min:1,max:64,val:49},...BUOC],
 q:['Tìm nhị phân chỉ dùng được khi dãy thế nào?',['Có số phần tử chẵn','Đã được sắp xếp','Không có số trùng nhau'],1,'Nhờ dãy có thứ tự, so với ô giữa là biết phải bỏ nửa nào.']},s=>{
 const O=DAY.map((v,i)=>solid(khoi(.44,.7,.55,C.blue,v,{tren:1,co:.6}),(i-7)*.5,-1));DAY.forEach((_,i)=>phang(String(i),.24,(i-7)*.5,-.5));const mui=solid(cone(.14,.4,C.coral),0,-1);mui.rotation.x=Math.PI;let n,dich;
 const loai=i=>{O[i].mau('#8d9a94');dich[i]=-.55};s.tick=(t,dt)=>O.forEach((o,i)=>o.position.y+=(dich[i]-o.position.y)*K.em(dt,9));
 const lai=tungBuoc(s,()=>{n=0;s.dl={n:0,con:15};dich=DAY.map(()=>0);O.forEach(o=>o.mau(C.blue));mui.visible=false;s.code(TT[s.v.c])},async function*(){
  const k=s.v.k,xem=async i=>{n++;s.dl.n=n;mui.visible=true;const a=mui.position.x;await tween(300,q=>mui.position.set(lerp(a,(i-7)*.5,ease(q)),1.35,0));O[i].mau(C.sun)},thay=i=>{O[i].mau(C.leaf);dich[i]=.4;return `<b>Thấy ${k} ở vị trí ${i}</b> sau ${n} lần so sánh.`};
  if(!s.v.c){for(let i=0;i<15;i++){await xem(i);if(DAY[i]===k)return yield[thay(i),2];loai(i);s.dl.con=14-i;yield[`A[${i}] = ${DAY[i]}, khác ${k}. Xem ô kế tiếp.`,1]}}
  else{let lo=0,hi=14;while(lo<=hi){const m=lo+hi>>1;await xem(m);if(DAY[m]===k)return yield[thay(m),3];if(DAY[m]<k){for(let i=lo;i<=m;i++)loai(i);lo=m+1;s.dl.con=hi-lo+1;yield[`A[${m}] = ${DAY[m]} nhỏ hơn ${k}. Bỏ nửa trái, còn ${hi-lo+1} ô.`,4]}else{for(let i=m;i<=hi;i++)loai(i);hi=m-1;s.dl.con=hi-lo+1;yield[`A[${m}] = ${DAY[m]} lớn hơn ${k}. Bỏ nửa phải, còn ${hi-lo+1} ô.`,5]}}}
  yield[`<b>Không có ${k}</b> trong dãy. Đã so sánh ${n} lần, trả về −1.`,s.v.c?6:3]});
 s.dong=i=>s.code(TT[s.v.c],i);s.upd=({c})=>{lai();return c?'Nhiều nhất 4 lần xem ô giữa cho 15 phần tử.':'Xấu nhất phải xem cả 15 phần tử.'}});

const BB=['for i in range(n - 1):','    for j in range(n - 1 - i):','        if A[j] > A[j+1]:','            A[j], A[j+1] = A[j+1], A[j]'];
bai({tab:'Sắp xếp nổi bọt',ref:'Tin học 11 KHMT, Bài 21',t:['Sắp xếp','nổi bọt'],h:'Số lớn nổi dần về cuối',p:'So hai cột cạnh nhau, cột trái cao hơn thì đổi chỗ. Mỗi lượt có thêm một cột về đúng vị trí, tô màu lục.',code:1,
 ctl:[...BUOC,{act:'tron',label:'Xáo trộn'}],
 q:['Sau lượt duyệt đầu tiên của sắp xếp nổi bọt tăng dần, điều gì chắc chắn đúng?',['Dãy đã xếp xong','Số lớn nhất ở cuối','Số nhỏ nhất ở đầu'],1,'Số lớn nhất luôn bị đẩy dần về cuối dãy trong lượt đầu.']},s=>{
 let goc=[5,2,7,1,8,3,6,4],a,cmp,sw;const N=8,B=[],x=k=>(k-3.5)*.85;D(N).forEach(i=>{const v=i+1;B[v]=solid(khoi(.66,v*.32,.62,C.blue,'',{co:.1}),0,-1.05);const l=label(String(v),.42,'#fff');l.position.set(0,.22,.33);B[v].add(l)});
 const nguoc=()=>{let k=0;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)k+=a[i]>a[j];return k},ghi=()=>{s.dl.cmp=cmp;s.dl.sw=sw;s.dl.lich.push([cmp,nguoc()])},dem=()=>`<br>So sánh ${cmp} lần, đổi chỗ ${sw} lần.`;
 const lai=tungBuoc(s,()=>{a=[...goc];cmp=sw=0;s.dl={cmp,sw,lich:[[0,nguoc()]]};a.forEach((v,k)=>B[v].mau(C.blue).position.set(x(k),0,0));s.code(BB)},async function*(){
  for(let i=0;i<N-1;i++){for(let j=0;j<N-1-i;j++){const p=a[j],q=a[j+1];cmp++;B[p].mau(C.coral);B[q].mau(C.coral);if(p>q){sw++;a[j]=q;a[j+1]=p;await tween(380,e=>{const z=ease(e);B[p].position.set(lerp(x(j),x(j+1),z),0,Math.sin(z*Math.PI)*.8);B[q].position.set(lerp(x(j+1),x(j),z),0,-Math.sin(z*Math.PI)*.6)});ghi();yield[`${p} > ${q}: đổi chỗ.`+dem(),3]}else{await tween(200,()=>{});ghi();yield[`${p} < ${q}: giữ nguyên.`+dem(),2]}B[p].mau(C.blue);B[q].mau(C.blue)}
   B[a[N-1-i]].mau(C.leaf)}
  a.forEach(v=>B[v].mau(C.leaf));yield['<b>Đã sắp xếp xong.</b> Thêm bước kiểm tra "lượt này có đổi chỗ không" thì có thể dừng sớm hơn.'+dem()]});
 s.dong=i=>s.code(BB,i);s.tron=()=>{goc=[...goc].sort(()=>Math.random()-.5);s.refresh()};s.upd=()=>{lai();return 'Dãy ban đầu: '+goc.join(', ')+'.'}});

bai({tab:'Độ phức tạp',ref:'Tin học 11 KHMT, Bài 24',t:['Khi dữ liệu','lớn dần'],h:'Bốn thuật toán, bốn tốc độ phình ra',p:'Mỗi cột là số phép tính cần làm với n phần tử, vẽ cùng một tỉ lệ. Kéo n để thấy cột nào vọt lên trước.',
 ctl:[{id:'n',label:'Kích thước dữ liệu n',min:2,max:64,val:32}],
 q:['Hai vòng lặp lồng nhau, mỗi vòng chạy n lần, có độ phức tạp?',['O(n)','O(2n)','O(n²)'],2,'Vòng trong chạy n lần cho mỗi lượt của vòng ngoài, tổng n × n lần.']},s=>{
 const F=[n=>Math.log2(n),n=>n,n=>n*Math.log2(n),n=>n*n],T0=['O(log n)','O(n)','O(n log n)','O(n²)'],V=['Tìm nhị phân','Tìm tuần tự','Sắp xếp trộn','Nổi bọt'],c=[C.leaf,C.blue,C.sun,C.coral],B=c.map((m,i)=>{const x=(i-1.5)*1.75,b=box(1.1,1,.9,m);solid(grp(b),x,-1.5);solid(khoi(1.5,.46,.12,C.ink,T0[i],{co:.62}),x,-.85);phang(V[i],.27,x,-.45);return{b,k:solid(khoi(1.2,.06,.5,C.paper,'',{tren:1,muc:C.ink,co:.7}),x,.05)}});
 s.upd=({n})=>{B.forEach(({b,k},i)=>{const v=F[i](n),h=Math.max(.03,v/4096*3.2);K.cao(b,h);k.set(f(v,0))});return `Với n = ${n}, O(n²) làm gấp <b>${f(n/Math.log2(n),1)} lần</b> O(n log n).<br>Giả sử máy làm 100 triệu phép mỗi giây, n = 1 triệu: O(n log n) mất khoảng 0,2 giây, O(n²) mất gần 2,8 giờ.`}});

const MT=[[4,8,1,6,3],[7,2,9,5,0],[3,6,4,8,2],[1,5,7,2,9]];
bai({tab:'Mảng hai chiều',ref:'Tin học 11 KHMT, Bài 17',t:['Bảng số','có tọa độ'],h:'Hàng trước, cột sau',p:'Mảng hai chiều trong Python là danh sách chứa các danh sách. <b>A[i][j]</b> là phần tử ở hàng i, cột j.',code:1,
 ctl:[{id:'c',label:'Lấy ra',opts:['Một phần tử','Cả hàng i','Cả cột j'],val:0},{id:'i',label:'Hàng i',min:0,max:3,val:1},{id:'j',label:'Cột j',min:0,max:4,val:2}],
 q:['Mảng 4 hàng, 5 cột. Phần tử ở góc dưới bên phải là?',['A[4][5]','A[3][4]','A[5][4]'],1,'Chỉ số bắt đầu từ 0, nên hàng cuối là 3 và cột cuối là 4.']},s=>{
 const O=MT.map((r,i)=>r.map((v,j)=>solid(khoi(.82,.3,.62,C.blue,v,{tren:1,co:.72}),(j-2)*.95+.2,-1.75+i*.75)));D(5).forEach(j=>phang(String(j),.32,(j-2)*.95+.2,-2.33));D(4).forEach(i=>phang(String(i),.32,-2.5,-1.75+i*.75));phang('cột j',.28,3.1,-2.33);phang('hàng i',.28,-3.2,.5);const y=MT.map(r=>r.map(()=>0));
 s.tick=(t,dt)=>O.forEach((r,i)=>r.forEach((o,j)=>o.position.y+=(y[i][j]-o.position.y)*K.em(dt,9)));
 s.upd=({c,i,j})=>{let L=[];O.forEach((r,a)=>r.forEach((o,b)=>{const ok=c===0?a===i&&b===j:c===1?a===i:b===j;y[a][b]=ok?.5:0;o.mau(ok?C.coral:C.blue);if(ok)L.push(MT[a][b])}));s.code(c===0?[`print(A[${i}][${j}])   # ${L[0]}`]:c===1?['tong = 0','for j in range(5):',`    tong += A[${i}][j]`]:['tong = 0','for i in range(4):',`    tong += A[i][${j}]`],c?2:0);return c?`${L.join(' + ')} = <b>${L.reduce((a,b)=>a+b)}</b><br>Giữ nguyên ${c===1?'hàng, cho cột':'cột, cho hàng'} chạy.`:`A[${i}][${j}] = <b>${L[0]}</b>`}});

/* ================= 4. MÁY TÍNH ================= */
chuong('Máy tính','#e9c3b2');
bai({tab:'Bên trong máy tính',ref:'Tin học 11, Bài 4',t:['Tháo tung','máy tính'],h:'Mỗi bộ phận lo một việc',p:'Kéo thanh trượt để tách các bộ phận ra khỏi thùng máy, rồi chọn từng bộ phận để xem nhiệm vụ. Chạm thẳng vào bộ phận trên sách cũng được.',
 ctl:[{id:'t',label:'Độ tách rời',min:0,max:100,val:70,fmt:x=>x+'%'},{id:'k',label:'Bộ phận',opts:['CPU','RAM','SSD','Card đồ họa','Bo mạch chủ','Nguồn'],val:0}],
 q:['Tắt máy đột ngột, dữ liệu ở đâu bị mất?',['SSD','RAM','ROM'],1,'RAM cần điện để giữ dữ liệu, mất điện là mất nội dung.']},s=>{
 solid(TB.vongMay(5,2.95),.05,-.98);
 /* [vật, x, z, độ cao lúc lắp, quãng nhấc lên] theo thứ tự nút chọn; CPU gồm con chip và bộ tản nhiệt nằm trên nó */
 const chip=TB.boXuLi();chip.rotation.x=-Math.PI/2;chip.position.set(0,.03,.32);chip.scale.setScalar(.64);const tan=TB.tanNhiet(),ram=[0,.26].map(x=>at(TB.thanhRam(),x,0,0)),card=TB.cardDoHoa(),nguon=TB.boNguon();
 const P=[[grp(chip,tan),-.95,-1.58,.12,1],[grp(...ram),-.15,-1.43,.14,1.05],[TB.oSSD(),1.75,.02,.06,.6],[card,-.95,-.45,.16,1.45],[TB.boMach(3,2.4),-.7,-.98,.07,.22],[nguon,1.78,-1.62,.06,.55]].map(([g,x,z,y,d],i)=>{solid(g,x,z);g.userData.click=()=>{s.v.k=i;s.refresh()};return{g,d,y}}),Q=[...tan.canh,...card.canh,...nguon.canh];
 const mui=solid(grp(at(cone(.13,.3,C.coral),0,0,0),at(cyl(.045,.045,.26,C.coral),0,.27,0)),0,0);mui.children[0].rotation.x=Math.PI;let e=0;const M0=['<b>CPU</b>: bộ xử lí trung tâm, thực hiện lệnh. Tốc độ tính bằng GHz, thường có nhiều nhân. Quạt và lá nhôm phía trên giúp nó không quá nóng.','<b>RAM</b>: bộ nhớ trong, giữ chương trình và dữ liệu đang dùng. Mất điện là mất dữ liệu.','<b>SSD</b>: bộ nhớ ngoài, lưu tệp lâu dài kể cả khi tắt máy.','<b>Card đồ họa</b>: dựng hình ảnh, còn dùng để tính toán song song.','<b>Bo mạch chủ</b>: nối tất cả bộ phận, dữ liệu đi lại trên các tuyến kết nối của nó.','<b>Nguồn</b>: đổi điện xoay chiều trong nhà thành điện một chiều cho linh kiện.'],cao=[1.35,.95,.6,1,.95,1.15];
 s.upd=({k})=>M0[k];s.tick=(t,dt,v)=>{e+=(v.t/100-e)*K.em(dt,6);P.forEach(p=>p.g.position.y=p.y+p.d*e);tan.position.y=.02+e*.62;ram.forEach((m,i)=>{m.rotation.z=-e*1.15;m.position.x=i*(.26+e*.36)}); // thanh RAM ngả ra khi nhấc lên để thấy mặt có chip
  Q.forEach((q,i)=>q.rotation.y-=dt*(9+i));const h=P[v.k].g,w=h.parent.position;mui.position.set(w.x+(v.k===4?1.1:0),h.position.y+cao[v.k]+(v.k?0:e*.6)+Math.sin(t*4)*.06,w.z)}});

const LOP=['Phần cứng','Hệ điều hành','Phần mềm ứng dụng','Người dùng'],VIEC=[['Lưu bài văn',[[3,'Bạn bấm Lưu trong phần mềm soạn thảo.'],[2,'Phần mềm yêu cầu hệ điều hành ghi tệp.'],[1,'Hệ điều hành tìm chỗ trống và quản lí tên tệp, thư mục.'],[0,'Ổ đĩa ghi dữ liệu xuống.'],[1,'Hệ điều hành nhận tín hiệu đã ghi xong.'],[3,'Bạn thấy thông báo đã lưu.']]],['Mở hai ứng dụng',[[3,'Bạn vừa nghe nhạc vừa lướt web.'],[2,'Hai phần mềm cùng xin dùng CPU và RAM.'],[1,'Hệ điều hành chia thời gian CPU và cấp vùng nhớ riêng cho từng phần mềm.'],[0,'CPU chuyển qua lại rất nhanh giữa hai việc.'],[3,'Bạn thấy cả hai chạy cùng lúc.']]],['Cắm USB',[[0,'USB được cắm vào cổng, phần cứng phát tín hiệu.'],[1,'Hệ điều hành nhận ra thiết bị và nạp trình điều khiển.'],[2,'Trình quản lí tệp hiện ổ đĩa mới.'],[3,'Bạn mở USB và chép tệp.']]]];
bai({tab:'Hệ điều hành',ref:'Tin học 11, Bài 1',t:['Người đứng','ở giữa'],h:'Ứng dụng không tự chạm vào phần cứng',p:'Mọi yêu cầu đều đi qua hệ điều hành. Chọn một việc hằng ngày rồi theo viên bi qua từng tầng.',
 ctl:[{id:'k',label:'Việc cần làm',opts:VIEC.map(v=>v[0]),val:0},...BUOC],
 q:['Việc nào thuộc về hệ điều hành?',['Soạn thảo văn bản','Quản lí tệp và thiết bị','Vẽ tranh'],1,'Soạn thảo và vẽ là việc của phần mềm ứng dụng.']},s=>{
 const c=['#6c7a80',C.coral,C.blue,C.leaf],L=LOP.map((t,i)=>solid(khoi(4.9-i*.45,.5,1.5-i*.18,c[i],t,{co:.66}),0,-1.3,i*.78));[-1.6,1.6].forEach(x=>solid(rod(.06,C.ink,[0,0,0],[0,2.4,0]),x,-1.3));const b=solid(ball(.19,C.sun),0,-1.3);let o;
 const pos=i=>[2.15-i*.22,i*.78+.62,.95-i*.09],sang=i=>L.forEach((l,j)=>l.b.material=gm(j===i?C.sun:c[j])),lai=tungBuoc(s,()=>{o=VIEC[s.v.k][1][0][0];b.position.set(...pos(o));sang(-1)},async function*(){for(const [i,m] of VIEC[s.v.k][1]){await bay(b,pos(i),420,.15);sang(i);yield[`<b>${LOP[i]}</b><br>${m}`]}});
 s.upd=()=>{lai();return 'Bấm <b>Một bước</b> để bắt đầu.'}});

/* ================= 5. CƠ SỞ DỮ LIỆU ================= */
chuong('Cơ sở dữ liệu','#f3cd9d');
const HS=[['HS01','An','L1'],['HS02','Bình','L2'],['HS03','Chi','L1'],['HS04','Dũng','L3'],['HS05','Hà','L2']],LP=[['L1','12A1'],['L2','12A2'],['L3','12A3']];
bai({tab:'Khóa và liên kết',ref:'Tin học 11, Bài 13 và 14',t:['Hai bảng','một sợi dây'],h:'Tên lớp chỉ cần ghi một lần',p:'Cột vàng là <b>khóa chính</b>, không được trùng. Cột đỏ là <b>khóa ngoài</b>, trỏ sang khóa chính của bảng LOP.',code:1,
 ctl:[{id:'k',label:'Chọn học sinh',opts:HS.map(r=>r[1]),val:3}],
 q:['Vì sao không ghi thẳng tên lớp vào từng học sinh?',['Vì bảng không đủ cột','Để tránh lặp dữ liệu và sửa sót','Vì SQL không cho phép'],1,'Đổi tên lớp chỉ cần sửa một dòng trong bảng LOP.']},s=>{
 const bang=(x0,cw,dau,R,mc)=>{let x=x0;const X=cw.map(w=>{const c=x+w/2;x+=w;return c});dau.forEach((t,j)=>solid(khoi(cw[j]-.06,.12,.4,C.ink,t,{tren:1,co:.58}),X[j],-1.95));return R.map((r,i)=>r.map((t,j)=>solid(khoi(cw[j]-.06,.2,.4,mc[j],t,{tren:1,co:.68,muc:mc[j]===C.coral?'#fff':C.ink}),X[j],-1.48+i*.47)))};
 phang('HOCSINH',.32,-2.95,-2.37);phang('LOP',.32,1.45,-2.37);const A=bang(-3.7,[.95,1.15,.95],['MaHS','HoTen','MaLop'],HS,[C.sun,C.paper,C.coral]),B=bang(1,[1,1.6],['MaLop','TenLop'],LP,[C.sun,C.paper]),day=solid(rod(.05,C.coral)),hat=solid(ball(.13,'#fff'));let p,q,Y=[];
 s.upd=({k})=>{const j=LP.findIndex(l=>l[0]===HS[k][2]);Y=[k,j];p=[-.65,.42,-1.48+k*.47];q=[1.02,.42,-1.48+j*.47];day.set(p,q);s.code(['SELECT HoTen, TenLop','FROM HOCSINH INNER JOIN LOP','ON HOCSINH.MaLop = LOP.MaLop',`WHERE MaHS = '${HS[k][0]}'`],[2,3]);return `${HS[k][1]} có MaLop = ${HS[k][2]}, dò sang bảng LOP được <b>${LP[j][1]}</b>.<br>Kết quả: ${HS[k][1]}, ${LP[j][1]}`};
 s.tick=(t,dt)=>{[A,B].forEach((G,g)=>G.forEach((r,i)=>r.forEach(o=>o.position.y+=((i===Y[g]?.1:0)-o.position.y)*K.em(dt,9))));const u=t*.7%1;hat.position.set(lerp(p[0],q[0],u),p[1],lerp(p[2],q[2],u))}});

const DK=["Lop = '12A'",'Diem >= 8',"Lop = '12A' AND Diem >= 8","Lop = '12A' OR Diem >= 8","NOT Lop = '12A'"];
bai({tab:'Truy vấn SQL',ref:'Tin học 11, Bài 14',t:['Hỏi dữ liệu','bằng SQL'],h:'Bản ghi nào thỏa điều kiện?',p:'Mỗi khối là một học sinh trong bảng HOCSINH. Chọn điều kiện sau WHERE, bản ghi phù hợp sẽ nổi lên.',code:1,
 ctl:[{id:'k',label:'Điều kiện',opts:DK,val:0},{id:'o',label:'Sắp xếp',opts:['Không','Điểm giảm dần'],val:0}],
 q:['Muốn bản ghi phải thỏa cả hai điều kiện, dùng từ khóa nào?',['OR','AND','NOT'],1,'AND chỉ đúng khi cả hai điều kiện cùng đúng.']},s=>{
 const R=[['An','12A',9],['Bình','12B',7],['Chi','12A',6.5],['Dũng','12B',8.5],['Giang','12A',8],['Hà','12B',5.5],['Khoa','12A',7],['Lan','12B',9.5]].map(([n,l,d],i)=>{const g=khoi(1.4,.45,.95,l==='12A'?C.coral:C.blue,n+'  '+f(d),{tren:1,co:.4});solid(g,0,0);g.position.set((i%4-1.5)*1.65,0,i<4?-1.75:-.6);return{n,l,d,g,x:(i%4-1.5)*1.65,z:i<4?-1.75:-.6}});phang('Đỏ: lớp 12A',.27,-2.3,.35);phang('Xanh: lớp 12B',.27,0,.35);
 const F=[r=>r.l==='12A',r=>r.d>=8,r=>r.l==='12A'&&r.d>=8,r=>r.l==='12A'||r.d>=8,r=>r.l!=='12A'];let o=[];
 s.upd=({k,o:sx})=>{o=R.filter(F[k]);if(sx)o.sort((a,b)=>b.d-a.d);s.code(['SELECT HoTen, Diem','FROM HOCSINH','WHERE '+DK[k],...(sx?['ORDER BY Diem DESC']:[])],2);return `Trả về ${o.length} bản ghi: <b>${o.map(r=>r.n).join(', ')}</b>`};
 s.tick=(t,dt,v)=>R.forEach(r=>{const i=o.indexOf(r),on=i>=0;v.o?truot(r.g,on?((i%4)-1.5)*1.65:r.x,on?.95:-.38,on?-1.75+(i>>2)*1.15:r.z,dt):truot(r.g,r.x,on?.75:0,r.z,dt)})});

/* ================= 6. MẠNG ================= */
chuong('Mạng','#c3c7ee');
/* vật chạy dọc theo dây; dao=1 thì đi ngược */
const chayDay=(o,d,ms,dao=0,cao=.12)=>tween(ms,k=>{const q=ease(k),p=d.duong.getPointAt(Math.min(1,Math.max(0,dao?1-q:q)));o.position.set(p.x,p.y+cao,p.z)});
/* sợi cáp mạng: đầu cắm vào cổng ở (x, y, z) mặt +z, rồi nằm trên trang qua các điểm P */
const cap=(x,y,z,P,mau,k=1)=>{const d=day([[x,y,z+.16*k],[x,y*.55,z+.27*k],[x,.024,z+.36*k],...P.map(p=>[p[0],.024,p[1]])],mau,.021*Math.max(.8,k));solid(d);const c=dau45(mau,k);solid(c,x,z+.045*k,y);return d};
bai({tab:'Hub và switch',ref:'Tin học 12, Bài 3',t:['Phát cho tất cả','hay gửi đúng người'],h:'Hub hét to, switch gọi tên',p:'Máy A gửi dữ liệu cho một máy khác. Đổi thiết bị ở giữa để xem dữ liệu chạy theo những sợi cáp nào.',
 ctl:[{id:'k',label:'Thiết bị ở giữa',opts:['Hub','Switch'],val:0},{id:'n',label:'Gửi tới',opts:['B','C','D'],val:2},{act:'gui',label:'Gửi dữ liệu',chinh:1}],
 q:['Switch biết gửi dữ liệu ra cổng nào nhờ đâu?',['Bảng địa chỉ MAC đã học được','Màu dây cáp','Tên người dùng'],0,'Switch ghi nhớ địa chỉ MAC ứng với từng cổng.']},s=>{
 /* A, B ở hàng sau; C, D ở hàng trước; thùng máy quay vào phía trong, cáp đi vòng ra sau thùng */
 const VT=[[-2.95,-1.8,1],[2.95,-1.8,-1],[-2.95,.2,1],[2.95,.2,-1]],L=VT.map(([x,z,d],i)=>{const m=TB.tramMay('Máy '+'ABCD'[i],d);m.scale.setScalar(1.18);return solid(m,x,z)});
 const TT=[TB.boChiaMang('HUB 8 CỔNG','#7d6a4c','100 Mbps'),TB.boChiaMang()].map(g=>{g.scale.setScalar(1.6);return solid(g,0,-1.1)}),X=i=>(-.245+i*.1)*1.6,zc=-1.1+.235*1.6,yc=.16;
 const D_=[[0,[[X(0),-.22],[-1.38,-.22],[-1.38,-2.37],[-2.08,-2.37],[-2.08,-2.26]]],[7,[[X(7),-.22],[1.38,-.22],[1.38,-2.37],[2.08,-2.37],[2.08,-2.26]]],[1,[[X(1),-.06],[-1.52,-.06],[-1.52,-.37],[-2.08,-.37],[-2.08,-.26]]],[6,[[X(6),-.06],[1.52,-.06],[1.52,-.37],[2.08,-.37],[2.08,-.26]]]].map(([c,P],i)=>cap(X(c),yc,zc,P,MDAY[i],1.15));
 const goi=D(3).map(()=>{const b=solid(khoi(.4,.26,.3,C.sun,'',{tren:1,co:.6,muc:C.ink}));b.visible=false;return b});let id=0,nong=0;const S=TT.flatMap(g=>g.song?[g.song]:[]);
 const ghi=(i,t,m)=>L[i].ghi(t,m);
 s.gui=async()=>{const me=++id,{k,n}=s.v,to=n+1,ten='ABCD'[to];D(4).forEach(i=>ghi(i));goi.forEach(b=>{b.visible=false;b.set('Gửi '+ten)});ghi(0,'Đang gửi cho '+ten,'#d9822b');goi[0].visible=true;s.say('A gửi khung dữ liệu theo cáp tới thiết bị ở giữa…');await chayDay(goi[0],D_[0],1100,1);if(me!==id)return;nong=1;
  const D1=k?[to]:[1,2,3];D1.forEach((_,j)=>goi[j].visible=true);await Promise.all(D1.map((d,j)=>chayDay(goi[j],D_[d],1200)));nong=0;if(me!==id)return;goi.forEach(b=>b.visible=false);ghi(0,'Đã gửi xong','#3f7fc4');D1.forEach(d=>d===to?ghi(d,'Đã nhận dữ liệu','#2f9e6b'):ghi(d,'Không phải tôi, bỏ','#b8443a'));
  s.say(k?`Switch tra bảng địa chỉ, chỉ gửi tới <b>${ten}</b>. Hai máy còn lại không bị làm phiền.`:`Hub chép dữ liệu ra mọi cổng. <b>${ten}</b> nhận, còn ${D1.filter(d=>d!==to).map(d=>'ABCD'[d]).join(' và ')} phải bỏ đi.<br>Tốn đường truyền và kém riêng tư.`)};
 s.tick=t=>S.forEach(f=>f(nong?t*2.4:t));
 s.upd=({k,n})=>{id++;nong=0;goi.forEach(b=>b.visible=false);D(4).forEach(i=>ghi(i));TT.forEach((g,i)=>g.visible=i===k);return `A muốn gửi cho ${'BCD'[n]}. Bấm <b>Gửi dữ liệu</b>.`+(k?'<br>Giả sử switch đã học địa chỉ của cả bốn máy.':'')}});

const TIN=['CHÀO','BẠN','MÌNH','LÀ AN'];
bai({tab:'Giao thức TCP/IP',ref:'Tin học 12, Bài 4',t:['Chia nhỏ rồi','ráp lại'],h:'Bức thư đi bằng bốn chuyến xe',p:'IP lo tìm đường cho từng gói tin qua các router. TCP đánh số, phát hiện gói bị mất và ráp lại đúng thứ tự.',
 ctl:[{id:'m',label:'Tình huống',opts:['Mạng ổn định','Mất gói số 3'],val:0},...BUOC],
 q:['Các gói tin đến sai thứ tự thì ai sắp lại?',['Giao thức TCP ở máy nhận','Dây cáp mạng','Người dùng'],0,'Mỗi gói có số thứ tự nên TCP ở máy nhận ráp lại đúng.']},s=>{
 const A=TB.xachTayTen('Máy gửi'),B=TB.xachTayTen('Máy nhận');[A,B].forEach((m,i)=>{m.scale.setScalar(1.12);solid(m,i?3.15:-3.15,-1.05)});
 const Z=[-2.2,-1.1,0],k=.8,R=Z.map(z=>{const g=TB.boDinhTuyen(2);g.scale.setScalar(k);return solid(g,0,z)}),V=Z.map((z,i)=>{const zf=z+.25*k,yc=.13*k,zd=zf+.36,q=1.35+i*.17,zl=-1.05+(i-1)*.13;return[cap(-.26*k,yc,zf,[[-.26*k,zd],[-q,zd],[-q,zl],[-2.62,zl]],MDAY[i],.8),cap(.292*k,yc,zf,[[.292*k,zd],[q,zd],[q,zl],[2.62,zl]],MDAY[i],.8)]});
 const G=TIN.map((t,i)=>solid(khoi(.86,.3,.46,[C.coral,C.sun,C.leaf,TIM][i],(i+1)+' '+t,{tren:1,co:.56,muc:i===1?C.ink:'#fff'}))),duong=[0,1,2,1],cho=j=>[.65+j*.93,.02,1.05],ve=j=>[.65+j*.93,.02,1.75],toi=async(g,i)=>{const [a,b]=V[duong[i]];await bay(g,[-2.62,.14,-1.05+(duong[i]-1)*.13],260,.3);await chayDay(g,a,620,1);return b};
 const lai=tungBuoc(s,()=>{A.ghi();B.ghi('Đang chờ tin');G.forEach(g=>{g.visible=false;g.position.set(-3.15,.9,-1.05)})},async function*(){
  A.ghi('Cắt thành 4 gói','#d9822b');G.forEach(g=>g.visible=true);await Promise.all(G.map((g,i)=>bay(g,[-3.4+(i%2)*.92,.02+(i>>1)*.32,.35],400,.3)));yield['Máy gửi cắt thông điệp thành 4 gói và đánh số 1, 2, 3, 4.'];
  let n=0;const den=[];A.ghi('Đang gửi','#d9822b');for(const i of [1,0,3,2]){const b=await toi(G[i],i);if(i===2&&s.v.m){await tween(420,q=>{G[i].position.y=.3+q*.7;G[i].rotation.z=q*2;G[i].scale.setScalar(1-q*.95)});G[i].visible=false;G[i].rotation.z=0;G[i].scale.setScalar(1);yield['<b>Gói 3 bị mất</b> ở giữa đường vì đường truyền quá tải.'];A.ghi('Gửi lại gói 3','#b8443a');yield['Máy nhận không báo đã nhận được gói 3. Chờ quá lâu, TCP ở máy gửi quyết định gửi lại.'];G[i].position.set(-3.15,.9,-1.05);G[i].visible=true;await toi(G[i],i)}
   await chayDay(G[i],b,620);await bay(G[i],cho(n),420,.5);den.push(i+1);n++;B.ghi(`Đã nhận ${n} trên 4`,'#3f7fc4');yield[`Gói ${i+1} tới nơi${i===2&&s.v.m?' ở lần gửi thứ hai':''}.<br>Thứ tự đã đến: ${den.join(', ')}`]}
  await Promise.all(G.map((g,i)=>bay(g,ve(i),500,.5)));A.ghi('Đã gửi xong','#3f7fc4');B.ghi('Chào bạn, mình là An','#2f9e6b');yield['TCP xếp lại theo số thứ tự: <b>CHÀO BẠN MÌNH LÀ AN</b>.']});
 s.upd=({m})=>{lai();return m?'Đường mạng đang chập chờn.':'Máy gửi có một thông điệp dài.'}});

const DN=[['Bạn gõ <b>truong.example</b> vào trình duyệt.',0,'truong.example'],['Trình duyệt hỏi máy chủ DNS: tên này có địa chỉ IP nào?',1,'truong.example ?'],['DNS tra danh bạ, trả về <b>203.0.113.10</b>.',0,'203.0.113.10'],['Trình duyệt gửi yêu cầu HTTP tới địa chỉ đó.',2,'GET /'],['Máy chủ web trả về mã HTML của trang.',0,'<html>…'],['Trình duyệt đọc HTML và vẽ trang web lên màn hình.',0,'Trang chủ trường']];
bai({tab:'Tên miền và DNS',ref:'Mở rộng cho Tin học 12, Bài 4',t:['Danh bạ của','Internet'],h:'Người nhớ tên, máy cần số',p:'Máy tính tìm nhau bằng địa chỉ IP. DNS đổi tên miền dễ nhớ thành địa chỉ đó. Tên và địa chỉ ở đây chỉ là ví dụ.',
 ctl:BUOC,q:['DNS làm nhiệm vụ gì?',['Chống virus','Đổi tên miền thành địa chỉ IP','Tăng tốc màn hình'],1,'Nhờ DNS, ta không phải nhớ dãy số của từng trang web.']},s=>{
 const {viet,o_}=TB.kh,P=[[-2.55,-.95],[.55,-1.85],[2.95,-.95]],mh=TB.manViet(900,506),man=TB.manHinh(mh.m,2);solid(man,P[0][0],P[0][1]);bien('Trình duyệt',1.6,P[0][0],.32);
 const phim=TB.banPhim({u:.054});solid(phim,P[0][0],-.28);phim.position.z=0;
 const may=['Máy chủ DNS','Máy chủ web'].map((t,i)=>{const g=TB.mayChu();g.scale.setScalar(1.42);solid(g,...P[i+1]);bien(t,1.75,P[i+1][0],P[i+1][1]+.62);return g}),S=may.map(g=>g.song);S.push(phim.song);
 const g=khoi(1.75,.42,.12,C.ink,'',{co:.55});solid(g);const cho=i=>[P[i][0],[1.95,1.95,1.95][i],P[i][1]+.35],trang=k=>mh.ve((c,w,h)=>{c.fillStyle='#dfe5e9';c.fillRect(0,0,w,h*.1);viet(c,k>1?'Trang chủ trường':'Trang mới',w*.03,h*.054,34,'#41525b','left','600');c.fillStyle='#f0f3f5';c.fillRect(0,h*.1,w,h*.16);o_(c,w*.025,h*.117,w*.95,h*.126,30,'#fff');viet(c,k?'truong.example':'Nhập địa chỉ trang web',w*.055,h*.183,50,k?'#22332e':'#6b7a82','left','600');c.fillStyle='#fff';c.fillRect(0,h*.26,w,h*.74);if(k>1){c.fillStyle='#2f6fb3';c.fillRect(0,h*.26,w,h*.23);viet(c,'Trường học của em',w*.05,h*.378,80,'#fff','left','800');o_(c,w*.05,h*.54,w*.4,h*.4,8,'#bfe3f2');c.fillStyle='#4fa678';c.beginPath();c.moveTo(w*.05,h*.94);c.quadraticCurveTo(w*.18,h*.64,w*.45,h*.94);c.fill();[.56,.63,.7,.77,.84,.91].forEach((y,i)=>o_(c,w*.5,h*y,w*[.42,.38,.4,.3,.41,.24][i],14,7,'#b7c3c9'))}else viet(c,k?'Đang tìm địa chỉ…':'',w/2,h*.62,72,'#4d5d66','center','600')});
 const lai=tungBuoc(s,()=>{g.visible=false;trang(0)},async function*(){let o=0;for(const [i,[m,d,t]] of DN.entries()){g.set(t).visible=true;if(!i)g.position.set(...cho(0));if(d!==o)await bay(g,cho(d),700,.5);o=d;if(!i)trang(1);if(i===5){g.visible=false;trang(2)}yield[`${i+1}. ${m}`]}},600);
 s.tick=t=>S.forEach(f=>f?.(t));s.upd=()=>{lai();return 'Bấm <b>Một bước</b> để mở một trang web.'}});

/* ================= 7. WEB ================= */
chuong('Trang web','#f2bcc9');
const HT=['<html>','  <head>','    <title>Lớp em</title>','  </head>','  <body>','    <h1>Lớp 12A1</h1>','    <p>Chào các bạn.</p>','    <ul>','      <li>Ảnh</li>','      <li>Lịch học</li>','    </ul>','  </body>','</html>'],NUT=[['html',0,3.2,-1,[0,12],'Bao trọn toàn bộ trang web.'],['head',-2.2,2.3,0,[1,3],'Chứa thông tin về trang, không hiện trong nội dung.'],['title',-2.2,1.35,1,[2],'Tên hiện trên thẻ của trình duyệt.'],['body',1,2.3,0,[4,11],'Chứa mọi thứ người xem nhìn thấy.'],['h1',-.6,1.35,3,[5],'Tiêu đề lớn nhất, có từ h1 tới h6.'],['p',.8,1.35,3,[6],'Một đoạn văn bản.'],['ul',2.4,1.35,3,[7,10],'Danh sách không đánh số, chứa các mục li.'],['li',1.8,.35,6,[8],'Một mục trong danh sách.'],['li',3,.35,6,[9],'Một mục trong danh sách.']];
bai({tab:'Cây thẻ HTML',ref:'Tin học 12, Bài 7',t:['Trang web là','một cái cây'],h:'Thẻ nằm trong thẻ',p:'Mỗi thẻ là một nút, thẻ bên trong là nút con. Chọn thẻ, hoặc chạm vào nút trên sách, để thấy đường đi từ gốc.',code:1,
 ctl:[{id:'k',label:'Chọn thẻ',opts:['html','head','title','body','h1','p','ul','li'],val:6}],
 q:['Nội dung hiện trên trang phải đặt trong thẻ nào?',['head','body','title'],1,'head chứa thông tin mô tả, body chứa nội dung hiển thị.']},s=>{
 const N=NUT.map(([t,x,y],i)=>{const k=solid(khoi(1.02,.5,.16,C.blue,'<'+t+'>',{co:.6}),x,-1.3,y-.25);k.userData.click=()=>{s.v.k=Math.min(i,7);s.refresh()};return k}),E=NUT.map(([,x,y,c])=>c<0?null:solid(rod(.035,XAM,[x,y+.25,-1.3],[NUT[c][1],NUT[c][2]-.25,-1.3])));
 s.upd=({k})=>{const on=new Set();for(let i=k;i>=0;i=NUT[i][3])on.add(i);if(k===7)on.add(8);N.forEach((n,i)=>n.mau(i===k||(k===7&&i===8)?C.coral:on.has(i)?C.sun:C.blue).set('<'+NUT[i][0]+'>',on.has(i)&&i!==k&&!(k===7&&i===8)?C.ink:'#fff'));E.forEach((e,i)=>e&&(e.material=gm(on.has(i)?C.coral:XAM)));s.code(HT,k===7?[8,9]:NUT[k][4]);const P=[];for(let i=k;i>=0;i=NUT[i][3])P.unshift(NUT[i][0]);return `Đường đi: ${P.join(' › ')}<br>${NUT[k][5]}`};
 s.tick=(t,dt,v)=>N.forEach((n,i)=>n.position.z+=((i===v.k||(v.k===7&&i===8)?.35:0)-n.position.z)*K.em(dt,8))});

bai({tab:'Mô hình hộp CSS',ref:'Tin học 12, Bài 16',t:['Mỗi phần tử','là một chiếc hộp'],h:'Từ trong ra ngoài: nội dung, đệm, viền, lề',p:'Phần nội dung rộng 200px, cao 100px. Kéo từng lớp để xem hộp phình ra và chiếm bao nhiêu chỗ trên trang.',code:1,
 ctl:[{id:'p',label:'Vùng đệm padding',min:0,max:40,step:5,val:20,fmt:x=>x+'px'},{id:'b',label:'Viền border',min:0,max:20,step:2,val:10,fmt:x=>x+'px'},{id:'m',label:'Lề margin',min:0,max:40,step:5,val:30,fmt:x=>x+'px'}],
 q:['Muốn chữ cách xa viền hơn thì tăng thuộc tính nào?',['margin','padding','width'],1,'padding là khoảng giữa nội dung và viền, còn margin nằm ngoài viền.']},s=>{
 const lop=['#fff6d6',C.coral,'#8fd0ae',C.blue].map((c,i)=>{const b=box(1,1,1,c);solid(grp(b),0,-.95);return b}),nd=solid(khoi(1.9,.02,.8,C.blue,'Nội dung',{tren:1,co:.5}),0,-.95,1.0);[['margin','#fff6d6'],['border',C.coral],['padding','#8fd0ae'],['nội dung',C.blue]].forEach(([t,c],i)=>{solid(grp(box(.28,.1,.28,c)),.35+(i%2)*1.75,1.35+(i>>1)*.5,.05);phang(t,.28,1.05+(i%2)*1.75,1.35+(i>>1)*.5)});
 s.upd=({p,b,m})=>{const u=1/90,T0=[p+b+m,p+b,p,0];lop.forEach((l,i)=>{const e=T0[i]*2,h=[.12,.45,.7,1][i];l.scale.set((200+e)*u,h,(100+e)*u);l.position.y=h/2});lop[1].visible=b>0;s.code(['.hop {','  width: 200px;','  height: 100px;',`  padding: ${p}px;`,`  border: ${b}px solid;`,`  margin: ${m}px;`,'}'],[3,4,5]);const w=200+2*(p+b);return `Hộp nhìn thấy: 200 + 2 × (${p} + ${b}) = <b>${w}px</b><br>Tính cả lề: ${w+2*m}px.<br>Đây là cách tính mặc định, box-sizing: content-box.`}});

const BC=[['p',C.blue,'(0, 0, 1)'],['.nhan',C.leaf,'(0, 1, 0)'],['#mo-dau',C.coral,'(1, 0, 0)'],['style="…"',TIM,'viết trong thẻ']];
bai({tab:'Độ ưu tiên CSS',ref:'Tin học 12, Bài 17',t:['Luật nào','thắng?'],h:'Càng chỉ đích danh càng mạnh',p:'Nhiều luật cùng đòi đổi màu một dòng chữ. Bật tắt từng luật để xem dòng chữ nghe theo ai.',code:1,
 ctl:[{id:'k',label:'Luật đang có',multi:1,opts:[...BC.map(b=>b[0]),'!important ở luật p'],val:[1,1,0,0,0]}],
 q:['Luật nào thắng nếu không dùng !important?',['p { color: blue }','.nhan { color: green }','#mo-dau { color: red }'],2,'Bộ chọn theo id mạnh hơn class, class mạnh hơn tên thẻ.']},s=>{
 const cot=BC.map(([t,c],i)=>{const x=(i-1.5)*1.7,b=box(1.25,1,1,c);solid(grp(b),x,-1.15);solid(khoi(1.5,.4,.12,C.ink,t,{co:.62}),x,-.5);const vm=solid(cone(.2,.35,C.sun,5),x,-1.15);return{b,vm,h:.05}}),chu=screen(3.2,.95);solid(chu,0,-2.35,1.2);
 let thang=-1;s.upd=({k})=>{const A=BC.map((_,i)=>i).filter(i=>k[i]);thang=k[4]&&k[0]?0:A.length?A.at(-1):-1;chu.draw((c,w,h)=>{c.fillStyle=thang<0?C.ink:BC[thang][1];c.font='800 78px Inter';c.fillText('Xin chào',w/2,h/2)});
  s.code([`<p class="nhan" id="mo-dau"${k[3]?' style="color: purple"':''}>`,...(k[0]?[`p { color: blue${k[4]?' !important':''} }`]:[]),...(k[1]?['.nhan { color: green }']:[]),...(k[2]?['#mo-dau { color: red }']:[])]);
  return thang<0?'Không có luật nào, chữ dùng màu mặc định.':`Thắng: <b>${BC[thang][0]}</b>, trọng số ${BC[thang][2]}${k[4]&&k[0]?'.<br>!important vượt mọi mức, nên chỉ dùng khi thật cần':''}.`};
 s.tick=(t,dt,{k})=>cot.forEach((o,i)=>{const g=k[i]?.6+i*.5+(i===0&&k[4]?2:0):.05;o.h+=(g-o.h)*K.em(dt,7);o.b.scale.y=o.h;o.b.position.y=o.h/2;o.vm.visible=i===thang;o.vm.position.y=o.h+.3+Math.sin(t*4)*.05;o.vm.rotation.y=t})});

/* ================= 8. AI VÀ MÔ PHỎNG ================= */
chuong('AI và mô phỏng','#cfe0a6');
bai({tab:'Học có giám sát',ref:'Tin học 12 KHMT, Bài 25',t:['Máy học','phân loại'],h:'Dạy máy phân biệt cam và chanh',p:'Dữ liệu đã dán nhãn sẵn: cam hoặc chanh. Trục ngang là cân nặng, chiều sâu là độ ngọt. Đặt vách ngăn sao cho máy đoán đúng nhiều nhất.',
 ctl:[{id:'x',label:'Vị trí vách',min:-2.4,max:2.4,step:.2,val:-1.6,fmt:x=>f(x,1)},{id:'g',label:'Độ nghiêng',min:-45,max:45,step:5,val:0,fmt:x=>x+'°'}],
 q:['Vì sao phải thử mô hình trên dữ liệu chưa từng thấy?',['Để máy chạy nhanh hơn','Để biết nó có đoán tốt với dữ liệu mới không','Để tiết kiệm bộ nhớ'],1,'Đoán đúng dữ liệu đã học chưa chứng tỏ mô hình dùng được ngoài thực tế.']},s=>{
 solid(grp(box(6.4,.1,3.3,'#fff')),0,-.85,.05);const Q=[[-2.6,.9],[-2.1,-.3],[-1.9,1.2],[-1.6,.3],[-1.3,-.9],[-1.1,.8],[-.6,.5],[-.4,1.2],[-2.4,-1.1],[.1,.9]].map(p=>[...p,0]).concat([[2.6,-.9],[2.1,.4],[1.9,-1.2],[1.5,.1],[1.2,1],[1,-.7],[.5,-.4],[.3,-1.1],[2.4,1.1],[-.4,-.7]].map(p=>[...p,1]));
 const B=Q.map(([x,z,c])=>{const r=ring(.24,.03,C.ink);r.rotation.x=Math.PI/2;r.position.y=-.12;solid(grp(ball(.17,c?'#f08a24':'#7cb82f'),r),x,-.85+z,.28);return r}),v=box(.06,1.1,3.7,new T.MeshStandardMaterial({color:C.blue,transparent:true,opacity:.45}));v.castShadow=false;const V=grp(v);solid(V,0,-.85,.65);
 s.upd=({x,g})=>{const a=g*Math.PI/180;V.position.x=x;V.rotation.y=a;let ok=0;Q.forEach(([X,Z,c],i)=>{const side=(X-x)*Math.cos(a)-Z*Math.sin(a)>0?1:0;B[i].visible=side!==c;ok+=side===c});s.dl={ok};return `Đoán đúng ${ok}/20, <b>chính xác ${ok*5}%</b><br>${ok===20?'Tách trọn hai loại quả.':'Quả có vòng đen là quả bị đoán nhầm.'}`}});

const DIEM=(()=>{let r=7;const n=()=>(r=(r*16807)%2147483647)/2147483647-.5;return [[-2,-.9],[1.9,-1],[.3,.7]].flatMap(([x,z])=>D(12).map(()=>[x+(n()+n())*1.35,z+(n()+n())*.75]))})();
bai({tab:'Học không giám sát',ref:'Tin học 12 KHMT, Bài 25',t:['Tự gom','thành cụm'],h:'Không ai dán nhãn, máy tự tìm nhóm',p:'Thuật toán k-means: mỗi điểm theo về tâm gần nhất, rồi tâm dời vào giữa nhóm. Lặp tới khi tâm đứng yên.',
 ctl:[{id:'k',label:'Số cụm k',min:2,max:4,val:3},...BUOC,{act:'khac',label:'Đổi tâm ban đầu'}],
 q:['Khác biệt chính của học không giám sát là gì?',['Dữ liệu không có nhãn','Không cần máy tính','Luôn chính xác hơn'],0,'Máy tự tìm cấu trúc trong dữ liệu chưa được dán nhãn.']},s=>{
 solid(grp(box(6.8,.1,3.4,'#fff')),0,-.85,.05);const c=[C.coral,C.blue,C.sun,TIM],G=c.map(m=>solid(dots(36,.13,m),0,-.85,.23)),chua=solid(dots(36,.13,XAM),0,-.85,.23),TM=c.map(m=>solid(grp(at(cone(.2,.55,m),0,.28,0),at(ball(.13,C.ink),0,.62,0)),0,-.85,.1));let giong=[3,14,26,8],tam,nhom;
 const veD=()=>{G.forEach((g,j)=>g.set(i=>nhom[i]===j?[DIEM[i][0],0,DIEM[i][1]]:null));chua.set(i=>nhom[i]<0?[DIEM[i][0],0,DIEM[i][1]]:null)};
 const lai=tungBuoc(s,()=>{tam=giong.slice(0,s.v.k).map(i=>[...DIEM[i]]);nhom=DIEM.map(()=>-1);s.dl={lich:[]};TM.forEach((t,j)=>{t.visible=j<s.v.k;if(tam[j])t.position.set(tam[j][0],0,tam[j][1])});veD()},async function*(){
  for(let l=1;l<20;l++){let doi=0;nhom=nhom.map((o,i)=>{const d=tam.map(([x,z])=>(x-DIEM[i][0])**2+(z-DIEM[i][1])**2),j=d.indexOf(Math.min(...d));doi+=j!==o;return j});if(!doi)break;veD();s.dl.lich.push([l,DIEM.reduce((q,p,i)=>q+Math.hypot(p[0]-tam[nhom[i]][0],p[1]-tam[nhom[i]][1]),0)/36]);yield[`Lượt ${l}: gán mỗi điểm vào tâm gần nhất.<br>${doi} điểm đổi nhóm.`];
   const moi=tam.map((t,j)=>{const P=DIEM.filter((_,i)=>nhom[i]===j);return P.length?[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length]:t});await tween(500,q=>TM.forEach((t,j)=>tam[j]&&t.position.set(lerp(tam[j][0],moi[j][0],ease(q)),0,lerp(tam[j][1],moi[j][1],ease(q)))));tam=moi;yield[`Lượt ${l}: dời tâm vào giữa nhóm của nó.`]}
  yield[`<b>Đã ổn định.</b> Các cụm có ${tam.map((_,j)=>nhom.filter(n=>n===j).length).join(', ')} điểm.<br>Đổi tâm ban đầu có thể ra kết quả khác.`]});
 s.khac=()=>{giong=D(36).sort(()=>Math.random()-.5).slice(0,4);s.refresh()};s.upd=({k})=>{lai();return `${k} tâm xuất phát từ ${k} điểm có sẵn. Các điểm còn chưa thuộc nhóm nào.`}});

bai({tab:'Mô phỏng lan truyền',ref:'Tin học 12 KHMT, Bài 29 và 30',t:['Thử trên máy','trước khi làm thật'],h:'Một ca bệnh lan ra thế nào?',p:'Mỗi khối là một người. Mỗi ngày, người bệnh (đỏ) có thể lây cho 8 người xung quanh, và khỏi sau 3 ngày. Đây là mô hình rất đơn giản, không dùng để dự báo thật.',
 ctl:[{id:'p',label:'Khả năng lây mỗi ngày',min:5,max:50,step:5,val:20,fmt:x=>x+'%'},{id:'v',label:'Tỉ lệ đã tiêm phòng',min:0,max:80,step:10,val:0,fmt:x=>x+'%'},...BUOC],
 q:['Lợi ích lớn nhất của mô phỏng là gì?',['Luôn cho kết quả đúng tuyệt đối','Thử được nhiều tình huống mà không gây hại ngoài đời','Không cần dữ liệu'],1,'Kết quả vẫn phụ thuộc giả thiết, nhưng ta được thử an toàn và rẻ.']},s=>{
 const cx=16,cz=8,n=cx*cz,pos=(i,y)=>[(i%cx-7.5)*.44,y,(Math.floor(i/cx)-3.5)*.36],S=[['#7fa9d8',.3],[C.coral,.62],['#9aa59f',.16],[C.leaf,.3]].map(([c,h])=>{const m=solid(gach(n,.32,h,.26,c),0,-.95);m.h=h;return m}),cot=D(24).map(i=>{const b=box(.12,1,.3,C.coral);solid(grp(b),.35+i*.145,1.7);return b});phang('Số người đang bệnh theo ngày',.25,2,2.1);let A,ng,ls;
 const ve=()=>{S.forEach((m,k)=>m.set(i=>(A[i]>0?1:A[i]===0?0:A[i]===-1?2:3)===k?pos(i,m.h/2):null));cot.forEach((b,i)=>{b.visible=ls[i]!=null;K.cao(b,Math.max(.02,(ls[i]||0)/n*2.6))})},benh=()=>A.filter(a=>a>0).length;
 const lai=tungBuoc(s,()=>{A=Array(n).fill(0);let c=Math.round(n*s.v.v/100);const x=D(n).filter(i=>i!==68).sort(()=>Math.random()-.5);x.slice(0,c).forEach(i=>A[i]=-2);A[68]=3;ng=0;ls=[1];s.dl={benh:[[0,1]],khoi:[[0,0]]};ve()},async function*(){
  while(benh()&&ng<60){const B=[...A];A.forEach((a,i)=>{if(a<=0)return;const x=i%cx,z=Math.floor(i/cx);for(let u=-1;u<2;u++)for(let w=-1;w<2;w++){const X=x+u,Z=z+w,j=Z*cx+X;if(X>=0&&Z>=0&&X<cx&&Z<cz&&B[j]===0&&Math.random()*100<s.v.p)B[j]=3.5}B[i]=a>1?Math.ceil(a)-1:-1});A=B.map(a=>a===3.5?3:a);ng++;ls.push(benh());s.dl.benh.push([ng,benh()]);s.dl.khoi.push([ng,A.filter(a=>a===-1).length]);if(ls.length>24)ls.shift();ve();yield[`Ngày ${ng}: <b>${benh()} người đang bệnh</b>, ${A.filter(a=>a===-1).length} người đã khỏi.`]}
  const m=A.filter(a=>a===-1).length;yield[`Dịch dừng sau ${ng} ngày. Tổng cộng <b>${m}/${n}</b> người từng mắc (${f(m/n*100,0)}%).<br>Chạy lại sẽ ra số khác vì có yếu tố ngẫu nhiên.`]},180);
 s.upd=({v})=>{lai();return `128 người, 1 người bệnh${v?`, ${Math.round(n*v/100)} người đã tiêm (lục)`:''}. Bấm <b>Chạy hết</b>.`}});
/* ================= NGHỊCH THÊM: tiểu học, THCS và vài bài THPT ================= */
const {vat,nguoi,meo,bang}=DV;
const HP=['1234567890','QWERTYUIOP','ASDFGHJKL;','ZXCVBNM,./'],NG=[0,1,2,3,3,4,4,5,6,7],MN=['#ef9a96','#f3b868','#f4d768','#8fd09a','#79c9cf','#93aeea','#b69ce4','#e4a0ca'],TENN=['út trái','áp út trái','giữa trái','trỏ trái','trỏ phải','giữa phải','áp út phải','út phải'],MAP={Semicolon:';',Comma:',',Period:'.',Slash:'/',Space:' '};
bai({tab:'Gõ phím',t:['Mười ngón','trên bàn phím'],h:'Mỗi ngón giữ mấy phím riêng',p:'Màu phím cho biết ngón nào phụ trách. Gõ bằng <b>bàn phím thật</b>, hoặc nháy vào phím trên sách. Phím nhô cao là phím cần gõ.',
 ctl:[{id:'k',label:'Bài tập',opts:['Hàng cơ sở','Hàng trên','Hàng dưới','Câu ngắn'],val:0},{act:'lai',label:'Gõ lại từ đầu',chinh:1}],
 q:['Hai phím nào có gờ nổi để ngón trỏ tìm đúng chỗ?',['F và J','A và L','T và Y'],0,'Sờ thấy gờ ở F và J là biết hai tay đã đặt đúng hàng phím cơ sở.']},s=>{
 const BT=['asdf jkl; fj dk sl a;','qwer uiop ty ei wo','zxcv bnm, xm cn vb','em yeu lop hoc cua em'],P={};let tx='',i=0,dg=0,sa=0;solid(grp(at(box(7.1,.1,3.05,'#cfdad5'),0,.05,0)),.12,-.82);
 const go=c=>{if(i>=tx.length||!P[c])return;const p=P[c];p.y=-.16;if(c===tx[i]){i++;dg++;K.hieu(i===tx.length?'thang':'go')}else{sa++;p.k.mau('#e0604a');K.hieu('sai');tween(260,()=>{}).then(()=>p.k.mau(p.m))}ve();s.say(noi())},them=(c,x,z,w,m)=>{const k=khoi(w,.24,.5,m,c===' '?'phím cách':c,{tren:1,co:c===' '?.5:.66,muc:C.ink});if('FJ'.includes(c))k.add(at(box(.2,.03,.04,C.ink),0,.25,.17));solid(k,x,z,.1);k.userData.click=()=>go(c.toLowerCase());P[c.toLowerCase()]={k,m,y:0,n:0}};
 HP.forEach((h,r)=>[...h].forEach((c,j)=>them(c,-3+j*.64+r*.16,-1.98+r*.58,.57,MN[NG[j]])));them(' ',.12,.36,3.4,'#f7f4ea');const man=solid(screen(5.6,.7),0,-2.52,.05);
 const ngon=c=>{if(c===' ')return'cái';for(const h of HP){const j=h.indexOf(c.toUpperCase());if(j>=0)return TENN[NG[j]]}},cx=()=>dg+sa?Math.round(dg/(dg+sa)*100):100;
 const noi=()=>i>=tx.length?`<b>Xong bài gõ!</b> Chính xác ${cx()}%, nhầm ${sa} lần.<br>${sa?'Gõ lại chậm hơn một chút để không nhầm phím nào nhé.':'Không nhầm phím nào. Thử bài khó hơn đi!'}`:`Gõ <b>${tx[i]===' '?'phím cách':'phím '+tx[i].toUpperCase()}</b> bằng ngón ${ngon(tx[i])}.<br>Đúng ${dg}, nhầm ${sa}, chính xác ${cx()}%.`;
 const ve=()=>{man.draw((g,w,h)=>{g.font='600 60px ui-monospace,Consolas,monospace';g.textAlign='left';const cw=g.measureText('m').width,x0=(w-cw*tx.length)/2;[...tx].forEach((c,j)=>{if(j===i){g.fillStyle='#f6bd35';g.fillRect(x0+j*cw-2,14,cw+4,h-28)}g.fillStyle=j<i?'#9db3aa':C.ink;g.fillText(c,x0+j*cw,h/2+2)})});for(const c in P)P[c].n=i<tx.length&&c===tx[i]?1:0};
 s.phim=e=>{if(e.ctrlKey||e.altKey||e.metaKey)return false;const c=MAP[e.code]||(/^Key/.test(e.code)?e.code[3].toLowerCase():/^Digit/.test(e.code)?e.code[5]:'');if(!c||!P[c])return false;if(!e.repeat)go(c);return true};
 s.lai=()=>s.refresh();s.upd=({k})=>{tx=BT[k];i=dg=sa=0;ve();return noi()};s.tick=(t,dt)=>{for(const c in P){const p=P[c],m=p.n?.19+Math.sin(t*5)*.03:0;p.y+=(m-p.y)*K.em(dt,14);p.k.position.y=p.y}}});

/* vật kéo được: o ở toạ độ trang, tha(x,z) trả về chỗ mới hoặc null để về nhà */
const keoDuoc=(o,x,z,tha)=>{o.nha=o.dich=[x,0,z];o.position.set(x,0,z);solid(o);o.userData.keo={di:(a,b)=>{o.cam=1;o.position.set(a,.42,b)},tha:()=>{o.cam=0;o.dich=tha(o.position.x,o.position.z)||o.nha}};return o};
const veCho=(ds,dt)=>ds.forEach(o=>{if(!o.cam)truot(o,...o.dich,dt)});
bai({tab:'Kéo thả',t:['Nhấn giữ,','kéo rồi thả'],h:'Đưa mỗi món về khay cùng màu',p:'Đưa con trỏ tới món đồ, <b>nhấn giữ nút trái</b>, kéo tới khay cùng màu rồi thả tay. Trên điện thoại thì chạm giữ và kéo.',
 ctl:[{act:'lai',label:'Bày lại từ đầu',chinh:1}],
 q:['Khi kéo thả, lúc nào em mới buông nút chuột?',['Ngay khi vừa nhấn','Khi vật đã tới chỗ mới','Không bao giờ buông'],1,'Giữ nút trái suốt lúc kéo, tới nơi mới thả tay.']},s=>{
 const mau=[C.coral,C.sun,C.blue],ten=['đỏ','vàng','xanh'],kh=mau.map((c,i)=>{const x=(i-1)*2.4;solid(grp(at(box(2,.08,1.3,'#fff'),0,.04,0),...[-1,1].map(d=>at(box(.1,.3,1.3,c),d*.98,.17,0)),...[-1,1].map(d=>at(box(2,.3,.1,c),0,.17,d*.63))),x,-1.6);return{x,n:0}});let dg=0,sa=0;
 const X=[4,0,5,2,1,3],mon=D(6).map(i=>{const m=i%3,o=grp(at([()=>ball(.28,mau[m]),()=>cone(.32,.58,mau[m])][i>2?1:0](),0,.3,0));o.m=m;return keoDuoc(o,(X[i]-2.5)*1.12,.45,(x,z)=>{const k=kh.findIndex(k=>Math.abs(x-k.x)<1.1&&Math.abs(z+1.6)<.95);if(k<0)return null;if(k!==m){sa++;K.hieu('sai');s.say(`Đây là khay ${ten[k]}, còn món này màu ${ten[m]}. Thử lại nhé.`);return null}delete o.userData.keo;dg++;K.hieu(dg===6?'thang':'dung');const q=[kh[k].x+(kh[k].n++?.45:-.45),.08,-1.6];s.say(noi());return q})});
 const giu=mon.map(o=>o.userData.keo),noi=()=>dg===6?`<b>Xếp xong cả 6 món!</b> Thả nhầm ${sa} lần.`:`Đã xếp ${dg} trên 6 món, nhầm ${sa} lần.`;
 s.lai=()=>{dg=sa=0;kh.forEach(k=>k.n=0);mon.forEach((o,i)=>{o.dich=o.nha;o.userData.keo=giu[i]});s.refresh()};s.upd=()=>noi();s.tick=(t,dt)=>{veCho(mon,dt);mon.forEach((o,i)=>{if(!o.cam&&o.userData.keo)o.children[0].position.y=.3+Math.abs(Math.sin(t*2+i))*.05})}});

bai({tab:'Cây thư mục',t:['Tệp nào','vào ngăn nấy'],h:'Nhìn đuôi tệp là biết cất ở đâu',p:'Kéo từng tệp vào đúng thư mục. Đuôi tệp cho biết loại: <b>.docx, .txt</b> là văn bản, <b>.jpg, .png</b> là hình ảnh, <b>.mp3, .wav</b> là âm thanh.',
 ctl:[{act:'lai',label:'Trộn lại',chinh:1}],
 q:['Xóa một thư mục thì các tệp bên trong thế nào?',['Vẫn còn nguyên','Bị xóa theo','Tự chuyển ra ngoài'],1,'Thư mục chứa tệp, nên xóa thư mục là xóa cả những gì bên trong.']},s=>{
 const F=['Văn bản','Hình ảnh','Âm thanh'],Z=[-2.05,-1.05,-.05],T_=[['Bài văn.docx',0],['Bãi biển.jpg',1],['Trống hội.mp3',2],['Con mèo.png',1],['Bài thơ.txt',0],['Ru con.wav',2]];
 const o1=vat('data');o1.scale.setScalar(.8);solid(o1,-3.35,-1.15);phang('Ổ đĩa D',.24,-3.3,-.5);const o2=vat('folder');o2.scale.setScalar(.95);solid(o2,-1.75,-1.15);phang('Lớp em',.24,-1.7,-.5);solid(rod(.03,C.ink,[-2.95,.12,-1.15],[-2.2,.12,-1.15]));
 const nam=[0,0,0],fd=F.map((t,i)=>{solid(rod(.03,C.ink,[-1.25,.12,-1.15],[.05,.12,Z[i]]));const g=vat('folder');solid(g,.55,Z[i]);const n=bang(t,.86,.3,{co:.2,font:'800 Inter',bg:'#fff6d6',day:.02});n.rotation.x=-.12;solid(n,.55,Z[i]+.14,.17);return g});let sa=0,cuoi='';
 const MT=['#dcebfb','#fde3c8','#e6dcf7'],tep=T_.map(([t,l],i)=>{const g=grp(at(khoi(1.12,.1,.6,MT[l],t,{tren:1,co:.36,muc:C.ink}),0,.02,0));g.l=l;return keoDuoc(g,[.3,1.6,2.9][i%3],i<3?1.15:1.9,(x,z)=>{const k=Z.findIndex(q=>Math.abs(z-q)<.55&&x>-.5&&x<3.9);if(k<0)return null;const d=t.split('.')[1];if(k!==l){sa++;K.hieu('sai');s.say(`Đuôi <b>.${d}</b> là ${F[l].toLowerCase()}, không hợp với thư mục ${F[k]}.`);return null}delete g.userData.keo;K.hieu('dung');cuoi=`D:\\Lớp em\\${F[l]}\\${t}`;const v=[1.85+nam[l]++*1.18,.05,Z[l]];s.say(noi());return v})});
 const giu=tep.map(o=>o.userData.keo),noi=()=>{const n=nam.reduce((a,b)=>a+b);return (n===6?`<b>Cất xong cả 6 tệp.</b> Nhầm ${sa} lần.`:`Đã cất ${n} trên 6 tệp.`)+(cuoi?`<br>Đường dẫn: ${cuoi}`:'')};
 s.lai=()=>{nam.fill(0);sa=0;cuoi='';tep.forEach((o,i)=>{o.dich=o.nha;o.userData.keo=giu[i]});s.refresh()};s.upd=()=>noi();s.tick=(t,dt)=>veCho(tep,dt)});

bai({tab:'Đèn giao thông',t:['Nếu đèn xanh','thì qua đường'],h:'Một câu hỏi, hai ngả đường',p:'Bạn nhỏ kiểm tra điều kiện rồi mới làm. Đổi màu đèn, đổi dạng câu lệnh rồi bấm chạy để xem dòng nào được thực hiện.',code:1,
 ctl:[{id:'d',label:'Đèn cho người đi bộ',opts:['Đỏ','Xanh'],val:0},{id:'k',label:'Dạng câu lệnh',opts:['nếu … thì','nếu … thì … nếu không thì'],val:1},{act:'chay',label:'Chạy',chinh:1}],
 q:['Đèn đỏ, câu lệnh là "nếu đèn xanh thì qua đường". Chuyện gì xảy ra?',['Vẫn qua đường','Bỏ qua, không làm gì','Máy báo lỗi'],1,'Dạng thiếu: điều kiện sai thì bỏ qua lệnh bên trong.']},s=>{
 solid(TB.doanPho(),0,-1.15);[-3.2,3.3].forEach((x,i)=>{const c=vat('tree');c.scale.setScalar(.95-i*.1);solid(c,x,-2.33,.12)});
 const den=solid(TB.denBoHanh(),2.95,-.02,.12);
 const be=nguoi(1);solid(be,0,0,.12);const xe=[['#d9432f',-1.56],['#3f7fc4',-.74]].map(([c,z],i)=>{const x=TB.xeHoi(c);x.rotation.y=i*Math.PI;return solid(x,0,z,.05)});xe[0].position.x=-3;xe[1].position.x=3.2;let id=0,co='dung';const V=[1.4,.1];
 const L=k=>k?['nếu đèn xanh thì','    qua đường','nếu không thì','    đứng chờ trên vỉa hè']:['nếu đèn xanh thì','    qua đường'];
 s.chay=async()=>{const me=++id,{d,k}=s.v,cho=ms=>tween(ms,()=>{}),con=()=>me===id;be.position.set(V[0],0,V[1]);be.rotation.y=Math.PI;co='nghi';s.code(L(k),0);s.say('Kiểm tra điều kiện: đèn có xanh không?');await cho(900);if(!con())return;
  if(d){s.code(L(k),1);K.hieu('dung');s.say('Điều kiện <b>đúng</b>: làm lệnh trong nhánh "thì".');co='di';await tween(2300,q=>{if(con())be.position.z=lerp(V[1],-2.35,q)});if(!con())return;co='mung';s.say('Đã qua đường an toàn.'+(k?' Nhánh "nếu không thì" bị bỏ qua.':''))}
  else{K.hieu('buoc');s.code(L(k),k?[2,3]:-1);co=k?'vay':'dung';s.say(k?'Điều kiện <b>sai</b>: chạy nhánh "nếu không thì", bạn đứng chờ.':'Điều kiện <b>sai</b> và không có nhánh khác, nên <b>bỏ qua</b>, không làm gì cả.')}};
 s.upd=({d,k})=>{id++;co='dung';be.position.set(V[0],0,V[1]);be.rotation.y=Math.PI*.9;den.bat(d);s.code(L(k));return `Đèn đang ${d?'xanh':'đỏ'}. Bấm <b>Chạy</b> để bạn nhỏ quyết định.`};
 s.tick=(t,dt)=>{be.cham(t,co);const xanh=s.v.d||be.position.z<-.4&&be.position.z>-2;[[xe[0],1,.1-1.0],[xe[1],-1,3.2]].forEach(([x,h,moc])=>{const toi=(moc-x.position.x)*h,cu=x.position.x;if(xanh&&toi>-.1&&toi<1.6){x.position.x+=Math.max(0,Math.min(2.4,toi*2))*h*dt}else x.position.x+=2.4*h*dt;x.banh.forEach(b=>b.rotation.z-=(x.position.x-cu)*h/.128);if(x.position.x*h>3.75)x.position.x=-3.75*h;const mo=Math.min(1,(3.75-Math.abs(x.position.x))/.45);x.scale.setScalar(Math.max(.001,mo))})}});

const HINH={'3,120':'tam giác đều','4,90':'hình vuông','5,72':'ngũ giác đều','6,60':'lục giác đều','5,144':'ngôi sao năm cánh','10,36':'thập giác đều','12,30':'hình mười hai cạnh đều','2,180':'một đoạn thẳng đi rồi về'};
bai({tab:'Mèo vẽ hình',t:['Lặp lại để','vẽ thành hình'],h:'Đổi hai con số, ra cả trăm hình',p:'Mèo Gấp đặt bút, rồi lặp: đi thẳng, xoay phải. Đi trọn một vòng nghĩa là xoay tổng cộng đúng 360°.',code:1,
 ctl:[{id:'n',label:'Lặp lại',min:1,max:12,val:4,fmt:x=>x+' lần'},{id:'g',label:'Xoay phải',min:30,max:180,step:6,val:90,fmt:x=>x+'°'},{act:'ve',label:'Chạy',chinh:1},{act:'lai',label:'Xóa nét vẽ'}],
 q:['Muốn vẽ tam giác đều, mỗi lần xoay bao nhiêu độ?',['60°','90°','120°'],2,'Ba lần xoay phải đủ 360°, nên mỗi lần 360 : 3 = 120°.']},s=>{
 solid(grp(box(5.2,.05,3.3,'#fff')),1.15,-.85,.03);const m=meo(),b=D(12).map(()=>{const r=rod(.045,C.coral);r.visible=false;solid(r);return r});m.scale.setScalar(.62);solid(m,0,0,.05);let id=0,P=[],co='dung',huong=0;
 const lenh=({n,g})=>['đặt bút',`lặp lại ${n} lần`,'    di chuyển 100 bước',`    xoay phải ${g} độ`,'nhấc bút'];
 const tinh=({n,g})=>{const q=[[0,0]];let a=90;for(let i=0;i<n;i++){const [x,y]=q.at(-1);q.push([x+Math.cos(a*Math.PI/180),y+Math.sin(a*Math.PI/180)]);a-=g}const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2,u=Math.min(1.35,4.3/(Math.max(...xs)-Math.min(...xs)||1),2.5/(Math.max(...ys)-Math.min(...ys)||1));return{P:q.map(([x,y])=>[1.15+(x-mx)*u,.08,-.85-(y-my)*u]),kin:Math.hypot(q.at(-1)[0],q.at(-1)[1])<1e-6}};
 const kq=v=>{const {kin}=tinh(v),t=HINH[v.n+','+v.g];return `Xoay tổng cộng ${v.n} × ${v.g}° = <b>${v.n*v.g}°</b>.<br>${kin?`Nét vẽ khép kín${t?': '+t:''}.`:'Nét vẽ chưa khép kín. Thử chọn để tổng góc là 360°.'}`};
 s.ve=async()=>{const me=++id;b.forEach(r=>r.visible=false);const v={...s.v},ms=Math.max(160,2600/v.n);m.position.set(...P[0]);let a=0;s.code(lenh(v),0);co='di';
  for(let i=0;i<v.n;i++){s.code(lenh(v),[1,2]);K.hieu('buoc');const p=P[i],q=P[i+1];huong=Math.atan2(q[0]-p[0],q[2]-p[2]);await tween(ms,k=>{if(me!==id)return;const x=[lerp(p[0],q[0],k),.08,lerp(p[2],q[2],k)];m.position.set(...x);b[i].visible=k>.02;b[i].set(p,x)});if(me!==id)return;s.code(lenh(v),[1,3]);await tween(ms*.35,()=>{});if(me!==id)return}
  co='mung';huong=0;s.code(lenh(v),4);K.hieu(tinh(v).kin?'dung':'chon');s.say(kq(v))};
 s.lai=()=>s.refresh();s.upd=v=>{id++;P=tinh(v).P;b.forEach(r=>r.visible=false);m.position.set(...P[0]);co='dung';huong=0;s.code(lenh(v));return `Bấm <b>Chạy</b> để mèo vẽ. ${v.n} lần, mỗi lần xoay ${v.g}°.`};
 s.tick=(t,dt)=>{m.cham(t,co);let d=huong-m.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));m.rotation.y+=d*K.em(dt,12)}});

const BT_=['An','Bình','Chi','Dũng','Hà'],HMOI=['SUM','AVERAGE','MAX','MIN','COUNT'];
bai({tab:'Bảng tính sống',t:['Sửa một ô,','cả bảng đổi'],h:'Hàm tự tính lại ngay khi em sửa',p:'Cột cao là điểm của từng bạn, nằm ở vùng <b>B2:B6</b>. Chọn hàm, chọn bạn, kéo điểm mới rồi nhìn ô kết quả.',code:1,
 ctl:[{id:'h',label:'Hàm',opts:HMOI,val:1},{id:'o',label:'Sửa điểm của',opts:BT_,val:2},{id:'d',label:'Điểm mới',min:0,max:10,step:.5,val:6,fmt:x=>f(x,1)}],
 q:['Một ô trong vùng ghi chữ "vắng". Hàm AVERAGE xử lí thế nào?',['Tính ô đó là 0','Bỏ qua ô đó','Báo lỗi'],1,'Các hàm này chỉ tính những ô chứa số, ô chữ và ô trống bị bỏ qua.']},s=>{
 const A=[8,9,6,10,7],cot=BT_.map((t,i)=>{const x=-2.9+i*1.08,b=box(.72,1,.62,C.blue);solid(grp(b),x,-1.45);const o=solid(khoi(.96,.1,.44,C.paper,'',{tren:1,muc:C.ink,co:.66}),x,-.72);solid(khoi(.96,.1,.36,'#2f6b55',t,{tren:1,co:.62}),x,-.24);return{b,o}});const mp=box(5.6,.03,.9,new T.MeshStandardMaterial({color:C.sun,transparent:true,opacity:.55}));mp.castShadow=false;solid(mp,-.74,-1.45);const kqb=solid(bang('',1.55,1.05,{co:.5,font:'800 Inter'}),2.95,-1.6,.25);solid(grp(rod(.04,C.ink,[-.5,0,-.05],[-.5,.4,-.05]),rod(.04,C.ink,[.5,0,-.05],[.5,.4,-.05])),2.95,-1.6);const mp_=meo();solid(mp_,2.95,-.35);let cu=2,hp=0;
 s.upd=v=>{if(v.o!==cu){cu=v.o;v.d=A[cu];queueMicrotask(()=>s.refresh())}A[v.o]=v.d;const h=HMOI[v.h],o={};A.forEach((a,i)=>o['B'+(i+2)]=String(a));o.B7=`=${h}(B2:B6)`;const r=TINH(o)('B7');cot.forEach((c,i)=>{K.cao(c.b,Math.max(.04,A[i]*.24));c.o.set(f(A[i],1));c.b.material=gm(i===v.o?C.coral:(h==='MAX'||h==='MIN')&&A[i]===r?C.leaf:C.blue)});mp.visible=v.h>0&&v.h<4;hp=r*.24;kqb.set(f(r,2));s.dl={r};s.code([`B7:  =${h}(B2:B6)`,`     ${A.map(a=>f(a,1)).join('   ')}`],0);
  return `${h} = <b>${f(r,2)}</b><br>${['Cộng tất cả các ô số trong vùng.','Tổng chia cho số ô có số. Tấm vàng nằm đúng mức trung bình.','Ô lớn nhất, cột màu lục.','Ô nhỏ nhất, cột màu lục.','Đếm xem có bao nhiêu ô chứa số.'][v.h]}`};
 s.tick=(t,dt)=>{mp.position.y+=(hp-mp.position.y)*K.em(dt,9);mp_.cham(t,'dung')}});

const BDN=['Python','Làm video','Robot','Đồ họa'],BDM=[C.blue,C.coral,C.leaf,TIM];
bai({tab:'Biểu đồ',t:['Cùng số liệu,','ba cách nhìn'],h:'Câu hỏi nào, biểu đồ nấy',p:'Số bạn đăng kí bốn nhóm học (số liệu giả định). Kéo số lượng rồi đổi loại biểu đồ xem cách nào trả lời câu hỏi rõ nhất.',
 ctl:[{id:'k',label:'Loại biểu đồ',opts:['Cột','Đường','Tròn'],val:0},...BDN.map((t,i)=>({id:'v'+i,label:t,min:0,max:20,val:[14,9,6,11][i],fmt:x=>x+' bạn'}))],
 q:['Muốn thấy mỗi khoản chiếm bao nhiêu phần trăm tổng chi tiêu, em chọn?',['Biểu đồ cột','Biểu đồ đường','Biểu đồ tròn'],2,'Biểu đồ tròn cho thấy tỉ lệ từng phần so với cả tổng.']},s=>{
 const X=i=>(i-1.5)*1.55,gC=grp(),gD=grp(),gT=grp();[gC,gD,gT].forEach(g=>solid(g,0,-1.35));solid(grp(box(6.8,.06,1.5,'#fff')),0,-1.35,.03);const cot=BDN.map((t,i)=>{const b=box(.85,1,.7,BDM[i]);gC.add(at(b,X(i),0,0));return b}),hat=BDN.map((t,i)=>{const b=ball(.16,BDM[i]);gD.add(b);return b}),noi=D(3).map(()=>{const r=rod(.05,C.ink);gD.add(r);return r}),nh=BDN.map((t,i)=>{solid(khoi(1.42,.1,.4,BDM[i],t,{tren:1,co:.62}),X(i),-.25);return solid(khoi(1.42,.1,.42,C.paper,'',{tren:1,co:.66,muc:C.ink}),X(i),.22)});
 s.upd=v=>{const A=BDN.map((_,i)=>v['v'+i]),S=A.reduce((a,b)=>a+b)||1,h=x=>Math.max(.03,x*.125);[gC,gD,gT].forEach((g,i)=>g.visible=i===v.k);A.forEach((a,i)=>{K.cao(cot[i],h(a),.06);hat[i].position.set(X(i),.2+a*.125,0);if(i)noi[i-1].set([X(i-1),.2+A[i-1]*.125,0],[X(i),.2+a*.125,0]);nh[i].set(v.k===2?f(a/S*100,0)+'%':a)});
  [...gT.children].forEach(c=>{c.geometry.dispose();gT.remove(c)});let g0=Math.PI/2;A.forEach((a,i)=>{if(!a)return;const g1=g0-a/S*Math.PI*2,sh=new T.Shape();sh.moveTo(0,0);sh.absarc(0,0,1.28,g0,g1,true);sh.lineTo(0,0);const p=cut(sh,BDM[i],.34),q=(g0+g1)/2;p.rotation.x=-Math.PI/2;p.position.set(Math.cos(q)*.05,.08,-Math.sin(q)*.05);gT.add(p);g0=g1});
  const mx=Math.max(...A),i=A.indexOf(mx);return ['<b>Biểu đồ cột</b> để so sánh: nhìn là biết nhóm nào đông nhất.','<b>Biểu đồ đường</b> để xem xu hướng theo thời gian. Bốn nhóm học không phải mốc thời gian, nên đường nối ở đây <b>không có ý nghĩa</b>.','<b>Biểu đồ tròn</b> để xem tỉ lệ từng phần trong tổng.'][v.k]+`<br>Đông nhất: ${BDN[i]}, ${mx} trên ${S} bạn (${f(mx/S*100,0)}%).`}});

bai({tab:'Điểm ảnh và vectơ',t:['Phóng to mãi','ai vỡ trước?'],h:'Một bên là ô màu, một bên là công thức',p:'Hai hình giống hệt nhau lúc nhỏ. Kéo mức phóng to và nhìn thật kĩ phần đầu cánh sao.',
 ctl:[{id:'z',label:'Phóng to',min:1,max:12,val:1,fmt:x=>x+' lần'}],
 q:['Logo cần in cả lên danh thiếp lẫn lên tấm biển lớn. Nên lưu dạng nào?',['Vectơ','Ảnh điểm cỡ nhỏ','Ảnh chụp màn hình'],0,'Hình vectơ được tính lại theo công thức nên cỡ nào cũng nét.']},s=>{
 const hinh=(g,S)=>{g.fillStyle='#fff6dc';g.fillRect(0,0,S,S);g.fillStyle='#3f7fc4';g.beginPath();g.arc(S/2,S/2,S*.44,0,7);g.fill();g.fillStyle='#f6bd35';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=S*(i%2?.15:.37);g.lineTo(S/2+Math.cos(a)*r,S*.52+Math.sin(a)*r)}g.fill()},nho=document.createElement('canvas');nho.width=nho.height=28;hinh(nho.getContext('2d'),28);
 const A=solid(screen(3,2.35),-1.75,-1.75,.05),B=solid(screen(3,2.35),1.75,-1.75,.05);phang('Ảnh điểm, 28 × 28 ô',.25,-1.75,-1.15);phang('Ảnh vectơ, công thức hình',.25,1.75,-1.15);const m=meo();solid(m,0,.3);let z=1,cu=0;
 const ve=()=>{const F=[.845,.41],S=460*z,c=F.map(x=>.5+(x-.5)*(1-1/z));[A,B].forEach((e,j)=>e.draw((g,w,h)=>{g.save();g.translate(w/2-c[0]*S,h/2-c[1]*S);if(j)hinh(g,S);else{g.imageSmoothingEnabled=false;g.drawImage(nho,0,0,S,S)}g.restore()}))};
 s.upd=({z:q})=>{ve();return q===1?'Lúc chưa phóng, hai hình trông gần như nhau.':`Phóng ${q} lần: bên trái mỗi điểm ảnh phình thành một ô vuông, <b>răng cưa lộ ra</b>. Bên phải máy tính lại đường viền nên vẫn nét.`};s.tick=(t,dt,v)=>{z+=(v.z-z)*K.em(dt,7);if(Math.abs(z-cu)>.004){cu=z;ve()}m.cham(t,'dung')}});

bai({tab:'Đường cong Bézier',t:['Bốn điểm','uốn một đường'],h:'Kéo tay nắm, đường cong tự uốn',p:'Kéo bốn quả cầu trên sách: hai quả đỏ là <b>điểm neo</b>, hai quả vàng là <b>điểm điều khiển</b>. Kéo t để xem máy dựng ra từng điểm của đường cong.',
 ctl:[{id:'t',label:'Vị trí t',min:0,max:1,step:.02,val:.4,fmt:x=>f(x)},{act:'lai',label:'Đặt lại bốn điểm',chinh:1}],
 q:['Đường cong Bézier luôn đi qua những điểm nào?',['Cả bốn điểm','Hai điểm neo ở đầu và cuối','Hai điểm điều khiển'],1,'Đường cong bắt đầu và kết thúc ở điểm neo, điểm điều khiển chỉ kéo nó về phía mình.']},s=>{
 const G0=[[-2.9,-.1],[-2.1,-2.2],[1.5,-2.3],[2.9,.1]];solid(grp(box(7.4,.05,3.5,'#fff')),0,-.85,.03);const P=G0.map(([x,z],i)=>{const o=grp(at(ball(i%3?.17:.21,i%3?C.sun:C.coral),0,.24,0));o.position.set(x,0,z);solid(o);o.userData.keo={di:(a,b)=>{o.position.set(Math.max(-3.6,Math.min(3.6,a)),0,Math.max(-2.5,Math.min(.8,b)));s.refresh()},tha(){}};return o}),R=c=>{const r=rod(c===C.leaf?.022:.028,c);solid(r);return r},tay=[R(XAM),R(XAM),R(XAM)],a=[R(C.leaf),R(C.leaf)],cc=solid(dots(140,.055,C.blue)),B=solid(ball(.13,'#fff')),Q=D(5).map(()=>solid(ball(.075,C.leaf)));
 const L=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t),diem=t=>{const p=P.map(o=>[o.position.x,.24,o.position.z]),q=[L(p[0],p[1],t),L(p[1],p[2],t),L(p[2],p[3],t)],r=[L(q[0],q[1],t),L(q[1],q[2],t)];return{p,q,r,b:L(r[0],r[1],t)}};
 s.lai=()=>{P.forEach((o,i)=>o.position.set(G0[i][0],0,G0[i][1]));s.refresh()};s.upd=({t})=>{const d=diem(t);tay.forEach((r,i)=>r.set(d.p[i],d.p[i+1]));a[0].set(d.q[0],d.q[1]);a[1].set(d.q[1],d.q[2]);cc.set(i=>diem(i/139).b);[...d.q,...d.r].forEach((q,i)=>Q[i].position.set(...q));B.position.set(...d.b);return `t = ${f(t)}: chia mỗi đoạn theo cùng một tỉ lệ, nối lại rồi chia tiếp, được điểm trắng.<br>${t<.02?'Ở t = 0, điểm trắng nằm đúng tại điểm neo đầu.':t>.98?'Ở t = 1, điểm trắng nằm đúng tại điểm neo cuối.':'Kéo hai quả vàng để thấy đường cong bị hút theo.'}`}});

/* cây hoa và cỏ dại: [chiều cao, độ rộng lá, là hoa?] */
const DAYC=[[.88,.36,1],[.46,.52,0],[.78,.3,1],[.42,.72,0],[.7,.42,1],[.35,.6,0],[.52,.66,0],[.62,.28,1],[.3,.78,0],[.74,.5,1],[.83,.24,1],[.38,.7,0],[.66,.38,1],[.55,.8,0],[.58,.4,1],[.48,.6,0]],THIC=[[.8,.38,1],[.4,.64,0],[.6,.36,1],[.33,.74,0],[.72,.46,1],[.5,.7,0],[.56,.47,1],[.52,.55,0]],doanC=(h,w,n)=>{if(!n)return 1;const k=n>=5?3:1,g=DAYC.slice(0,n).map(d=>[Math.hypot(d[0]-h,d[1]-w),d[2]]).sort((a,b)=>a[0]-b[0]).slice(0,k);return g.reduce((s,x)=>s+x[1],0)*2>k?1:0},dungC=n=>THIC.filter(([h,w,c])=>doanC(h,w,n)===c).length;window.DUNG_CAY=dungC;
bai({tab:'Tự động hóa và AI',t:['Làm theo lệnh','hay biết học?'],h:'Vòi tưới hẹn giờ và robot nhổ cỏ',p:'Bên trái, vòi tưới chỉ biết bật lúc 6 giờ. Bên phải, robot nhận ra cỏ dại nhờ xem các cây mẫu. Đổi thời tiết và số cây mẫu để thấy khác biệt.',
 ctl:[{id:'m',label:'Thời tiết lúc 6 giờ',opts:['Nắng','Mưa'],val:1},{id:'n',label:'Số cây mẫu đã dạy robot',min:0,max:16,val:2,fmt:x=>x+' cây'}],
 q:['Cửa siêu thị tự mở khi có người tới gần. Đó là gì?',['Trí tuệ nhân tạo','Tự động hóa theo quy tắc có sẵn','Học máy'],1,'Cửa chỉ làm theo một quy tắc viết sẵn, không học và không thích nghi.']},s=>{
 solid(TB.luong('co',2.6,2.5),-2.35,-.95);solid(TB.luong('dat',4.3,2.5),1.45,-.95);const mua=vat('rain'),nang=vat('sun'),dh=vat('clock');mua.scale.setScalar(1.45);solid(mua,-2.4,-1.55,.06);solid(nang,-2.4,-1.75,1.05);solid(dh,-3.25,-.2,.05);dh.scale.setScalar(.75);const hoa=vat('tree');hoa.scale.setScalar(.75);solid(hoa,-2.1,-.85,.05);solid(TB.voiPhun(),-2.85,-1.0,.08);solid(TB.kh.day([[-2.85,.1,-1.0],[-2.85,.1,.12],[-3.55,.1,.12]],'#2f8f5b',.035));const giot=solid(dots(34,.028,'#7cc4f0'),-2.85,-1.0,.08);
 const cay=THIC.map(([h,w,c],i)=>{const x=.05+(i%4)*.98,z=i<4?-1.75:-.6,H=h*1.05,g=grp(TB.cayMau(i,H,w*.62,c)),v=ring(.3,.022,C.leaf),d=grp(vat('check')),e=grp(vat('cross'));v.rotation.x=Math.PI/2;v.position.y=.03;g.add(v);[d,e].forEach(o=>{o.scale.setScalar(.26);o.position.set(.3,H-.02,.05);g.add(o)});solid(g,x,z,.06);return{v,d,e,h,w,c}});
 const rb=vat('robot');rb.scale.setScalar(.72);solid(rb,0,0,.08);let mt=[0,0];
 s.upd=({m,n})=>{mua.visible=!!m;nang.visible=!m;let dg=0;cay.forEach(c=>{const p=doanC(c.h,c.w,n),ok=p===c.c;dg+=ok;c.v.material=gm(p?'#e8709a':'#8aa04a');c.d.visible=ok;c.e.visible=!ok});s.dl={dg};return `<b>Vòi tưới:</b> 6 giờ là phun nước${m?', dù trời đang mưa. Nó không biết nhìn trời.':'.'}<br><b>Robot:</b> ${n?`học từ ${n} cây mẫu, nhận đúng <b>${dg} trên 8</b> cây lạ.`:'chưa học cây nào nên cây gì cũng đoán là hoa.'}`};
 s.tick=(t,dt,v)=>{giot.set(i=>{const u=(t*.9+i/34)%1,a=i*2.4;return[Math.cos(a)*u*.75,.58+u*.7-u*u*1.22,Math.sin(a)*u*.75]});[v.m?mua:nang,dh,hoa,rb].forEach(o=>o.songs.forEach(f=>f(t)));const i=Math.floor(t/1.3)%8,x=.05+(i%4)*.98,z=(i<4?-1.75:-.6)+.52;rb.position.x+=(x-rb.position.x)*K.em(dt,4);rb.position.z+=(z-rb.position.z)*K.em(dt,4);rb.position.y=.08+Math.abs(Math.sin(t*7))*.03}});
return LAB};
