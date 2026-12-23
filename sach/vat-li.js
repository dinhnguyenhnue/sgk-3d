SACH.push({id:'vat-li',ten:'Vật lí',mau:'#5a3d9a',
bia(g,w,h){g.fillStyle='#f3a6a0';for(let i=0;i<9;i++){const a=.35+i*.3;g.beginPath();g.arc(w/2-Math.cos(a)*400,h*.47+Math.sin(a)*430,30+i*7,0,7);g.fill()}},
trang(K){const {T,C,bai,chuong,khoi,tungBuoc,BUOC,solid,dots,rod,ball,box,cyl,cone,ring,grp,at,M,glass,screen,words,label,tube,gm,tween,ease,lerp,em,cao,cut,poly,f}=K;
const TIM='#6b57b8',XAM='#a9b3ad',GO='#a9714b',D=n=>[...Array(n).keys()],UP=new T.Vector3(0,1,0),G=9.8,do_=Math.PI/180;
const phang=(t,size,x,z,c=C.ink)=>{const l=label(t,size*1.45,c,'600 84px Inter');l.rotation.x=-Math.PI/2;solid(l,x,z,.012);return l};
/* mũi tên vectơ: set(gốc, vectơ) */
const mt=(c,r=.05)=>{const t=cyl(r,r,1,c,14),d=cone(r*2.6,1,c,24),g=grp(t,d);g.set=(a,v)=>{const V=new T.Vector3(...v),L=V.length();g.visible=L>.05;if(!g.visible)return g;const h=Math.min(r*6,L*.55);g.position.set(...a);g.quaternion.setFromUnitVectors(UP,V.normalize());t.scale.y=L-h;t.position.y=(L-h)/2;d.scale.set(1,h,1);d.position.y=L-h/2;return g};return g};
const LAI=[{act:'lai',label:'Chạy lại',chinh:1}];
/* đường gấp khúc cho hạt chạy: t từ 0 tới 1 */
const doc=P=>{const L=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),S=L.reduce((a,b)=>a+b);return t=>{let d=((t%1)+1)%1*S,i=0;while(d>L[i]&&i<L.length-1)d-=L[i++];const k=d/L[i],a=P[i],b=P[i+1];return[lerp(a[0],b[0],k),.13,lerp(a[1],b[1],k)]}};

/* ================= 1. CHUYỂN ĐỘNG ================= */
chuong('Chuyển động','#bcd8f0');
bai({tab:'Đồ thị chuyển động',ref:'Lớp 10, động học',t:['Xe chạy,','đồ thị vẽ'],h:'Gia tốc bẻ cong đường tọa độ',p:'Xe xuất phát tại x = 0 với vận tốc v₀, chạy 6 giây với gia tốc không đổi. Mũi tên lục là vận tốc lúc đó.',
 ctl:[...LAI,{id:'v',label:'Vận tốc đầu v₀',min:2,max:10,val:6,fmt:x=>x+' m/s'},{id:'a',label:'Gia tốc a',min:-1.5,max:2,step:.25,val:1,fmt:x=>f(x)+' m/s²'}],
 q:['Đồ thị tọa độ theo thời gian là đường thẳng dốc lên. Vật đang chuyển động thế nào?',['Thẳng đều theo chiều dương','Nhanh dần đều','Đứng yên'],0,'Độ dốc không đổi nghĩa là vận tốc không đổi.']},s=>{
 const X=x=>-3.4+(x+20)/120*6.8,banh=D(4).map(i=>{const b=cyl(.17,.17,.1,C.ink);b.rotation.x=Math.PI/2;return at(grp(b,at(box(.05,.24,.11,'#dfe5e2'),0,0,0)),i%2?.33:-.33,.17,i>1?.3:-.3)}),xe=grp(at(box(1.15,.3,.6,C.coral),0,.36,0),at(box(.6,.28,.5,'#dff0ee'),-.06,.62,0),...banh),v=mt(C.leaf);
 solid(grp(box(7.4,.06,1.1,'#8a969c')),0,-1,.03);D(7).forEach(i=>{const x=-20+i*20;solid(grp(box(.04,.02,1.1,'#fff')),X(x),-1,.07);phang(x+'',.26,X(x),-.2)});phang('mét',.24,3.5,.2);solid(xe,0,-1,.06);solid(v,0,-1,.06);let t=0;
 s.lai=()=>{t=0;s.refresh()};s.upd=({v:u,a})=>{t=0;const d=a<0?-u/a:9;return `x = ${u}t ${a<0?'−':'+'} ${f(Math.abs(a)/2,3)}t²<br>Sau 6 giây: x = <b>${f(u*6+a*18,1)} m</b>, v = ${f(u+a*6,1)} m/s.${d<6?`<br>Xe dừng ở giây ${f(d,1)} rồi chạy lùi.`:''}`};
 s.tick=(_,dt,{v:u,a})=>{t+=dt;if(t>7.2)t=0;const q=Math.min(t,6),x=u*q+a*q*q/2,w=u+a*q;s.dl={t:q,x,v:w};xe.position.x=X(x);banh.forEach(b=>b.rotation.z=-(X(x)-X(0))/.17);v.set([X(x),1.05,0],[w*.11,0,0])}});

bai({tab:'Ném xiên',ref:'Lớp 10, động học',t:['Bắn xa nhất','là bắn góc nào?'],h:'Hai chuyển động gộp làm một',p:'Theo phương ngang quả bóng đi đều, theo phương đứng nó bị trọng lực kéo xuống. Bỏ qua sức cản không khí.',
 ctl:[...LAI,{id:'v',label:'Tốc độ ném v₀',min:8,max:20,val:18,fmt:x=>x+' m/s'},{id:'g',label:'Góc ném α',min:10,max:80,step:5,val:60,fmt:x=>x+'°'}],
 q:['Cùng tốc độ ném từ mặt đất, hai góc nào cho tầm xa bằng nhau?',['30° và 60°','30° và 45°','45° và 90°'],0,'Tầm xa tỉ lệ với sin 2α, mà sin 60° = sin 120°.']},s=>{
 const u=6.7/42,no=cyl(.17,.22,.95,C.ink),sung=grp(at(no,0,.42,0)),bx=[-.24,.24].map(z=>{const b=cyl(.27,.27,.09,GO);b.rotation.x=Math.PI/2;return at(b,0,.27,z)});solid(grp(at(sung,0,.3,0),...bx),-3.4,-1);
 solid(grp(box(7.2,.05,.7,'#8fc08a')),.1,-1,.02);D(5).forEach(i=>phang(i*10+' m',.25,-3.4+i*10*u,-.35));const vet=solid(dots(60,.035,'#6f8fb5'),-3.4,-1,.3),b=solid(ball(.16,C.coral),-3.4,-1,.3),co=solid(grp(rod(.025,C.ink,[0,0,0],[0,.8,0]),at(cut(poly([[0,0],[.35,.12],[0,.25]]),C.coral),.02,.53,0)),0,-1.2);let t=0;
 const tt=v=>{const a=v.g*do_,T=2*v.v*Math.sin(a)/G;return{a,T,R:v.v*Math.cos(a)*T,H:(v.v*Math.sin(a))**2/2/G}},P=(v,q,t)=>[v.v*Math.cos(q.a)*t*u,(v.v*Math.sin(q.a)*t-G*t*t/2)*u,0];
 s.lai=()=>s.refresh();s.upd=v=>{t=0;const q=tt(v);vet.set(i=>P(v,q,i/59*q.T));sung.rotation.z=q.a-Math.PI/2;co.position.x=-3.4+q.R*u+0;return `Tầm xa R = v₀² sin 2α / g = <b>${f(q.R,1)} m</b><br>Độ cao lớn nhất ${f(q.H,1)} m, bay ${f(q.T,2)} giây.`};
 s.tick=(_,dt,v)=>{const q=tt(v);t+=dt;if(t>q.T+.9)t=0;b.position.set(...P(v,q,Math.min(t,q.T)))}});

bai({tab:'Rơi tự do',ref:'Lớp 10, động học',t:['Bi thép đua','lông chim'],h:'Rút hết không khí thì hòa nhau',p:'Hai ống giống hệt nhau, một viên bi và một chiếc lông. Phim quay chậm 3 lần để kịp nhìn.',
 ctl:[...LAI,{id:'k',label:'Trong ống có',opts:['Không khí','Chân không'],val:0},{id:'h',label:'Độ cao thả',min:1,max:5,step:.5,val:4,fmt:x=>f(x,1)+' m'}],
 q:['Trong chân không, vật nặng rơi so với vật nhẹ thế nào?',['Nhanh hơn','Chậm hơn','Như nhau'],2,'Gia tốc rơi tự do không phụ thuộc khối lượng.']},s=>{
 const u=3/5,VT=[30,1.2],ong=[-1.3,1.3].map(x=>{const w=M(new T.CylinderGeometry(.55,.55,3.3,48,1,true),glass('#bcdde6',.3));w.castShadow=false;solid(grp(at(w,0,1.75,0),at(cyl(.62,.62,.12,C.ink),0,.06,0),at(cyl(.6,.6,.1,C.ink),0,3.42,0)),x,-1);return x}),b=ball(.17,'#7d8a90'),sh=new T.Shape();sh.moveTo(-.3,0);sh.quadraticCurveTo(0,.2,.32,.02);sh.quadraticCurveTo(0,-.16,-.3,0);const l=grp(cut(sh,'#fff',.02),at(rod(.012,C.sun,[-.42,0,0],[.3,0,0]),0,0,.01));solid(b,ong[0],-1);solid(l,ong[1],-1);phang('Bi thép',.28,-1.3,.05);phang('Lông chim',.28,1.3,.05);
 const v=(t,vt,k)=>k?G*t:vt*Math.tanh(G*t/vt),y=(t,vt,k)=>k?G*t*t/2:vt*vt/G*Math.log(Math.cosh(G*t/vt)),tg=(h,vt,k)=>k?Math.sqrt(2*h/G):vt/G*Math.acosh(Math.exp(G*h/vt/vt));s.v_=v;s.tg=(o,i)=>tg(o.h,VT[i],o.k);let t=0;
 s.lai=()=>s.refresh();s.upd=o=>{t=0;const a=s.tg(o,0),c=s.tg(o,1);return `Bi chạm đáy sau ${f(a,2)} s, lông sau <b>${f(c,2)} s</b>.<br>${o.k?'Không có lực cản, cả hai cùng gia tốc 9,8 m/s².':'Lực cản sớm cân bằng trọng lượng của lông nên lông rơi đều, chậm.'}`};
 s.tick=(q,dt,o)=>{t+=dt/3;const T1=s.tg(o,1);if(t>T1+.35)t=0;s.dl={t};[b,l].forEach((m,i)=>{m.position.y=.28+Math.max(0,o.h-y(Math.min(t,s.tg(o,i)),VT[i],o.k))*u});l.rotation.z=o.k?0:t<T1?Math.sin(q*3)*.35:0}});

/* ================= 2. LỰC ================= */
chuong('Lực','#f3cda6');
bai({tab:'Định luật II Newton',ref:'Lớp 10, động lực học',t:['Kéo mạnh,','chở nặng'],h:'Lực làm tăng tốc, khối lượng thì cản lại',p:'Mũi tên đỏ là lực kéo, xanh là ma sát. Gia tốc tính theo hợp lực: <b>a = (F − F<sub>ms</sub>) / m</b>.',
 ctl:[{id:'F',label:'Lực kéo F',min:0,max:40,val:24,fmt:x=>x+' N'},{id:'m',label:'Khối lượng m',min:1,max:10,val:4,fmt:x=>x+' kg'},{id:'u',label:'Hệ số ma sát',min:0,max:.5,step:.05,val:.2}],
 q:['Hợp lực không đổi, khối lượng tăng gấp đôi thì gia tốc?',['Tăng gấp đôi','Giảm một nửa','Không đổi'],1,'Theo a = F/m, gia tốc tỉ lệ nghịch với khối lượng.']},s=>{
 solid(grp(box(7.2,.12,1.7,GO)),0,-1,.06);const k=box(1,1,1,C.sun),nh=khoi(.8,.4,.04,C.ink,''),g=grp(k,nh),F=mt(C.coral,.07),R=mt(C.blue,.07);solid(g,0,-1,.13);solid(F,0,-1,.13);solid(R,0,-1,.13);let x=0,w=0;const tinh=v=>{const ms=Math.min(v.F,v.u*v.m*G);return{ms,a:(v.F-ms)/v.m,e:.55+.42*Math.cbrt(v.m/3)}};
 s.upd=v=>{x=w=0;const q=tinh(v);k.scale.setScalar(q.e);k.position.y=q.e/2;nh.set(v.m+' kg');nh.position.set(0,q.e/2-.2,q.e/2+.01);return `Ma sát ${f(q.ms,1)} N, hợp lực ${f(v.F-q.ms,1)} N<br>${q.a?`Gia tốc <b>${f(q.a)} m/s²</b>`:'<b>Vật đứng yên</b>: lực kéo chưa thắng được ma sát.'}`};
 s.tick=(_,dt,v)=>{const q=tinh(v);w+=q.a*dt;x+=w*dt*.55;if(x>5){x=w=0}const X=-2.6+x;g.position.x=X;F.set([X+q.e/2,q.e/2,0],[v.F*.045,0,0]);R.set([X-q.e/2,.12,0],[-q.ms*.045,0,0])}});

bai({tab:'Mặt phẳng nghiêng',ref:'Lớp 10, động lực học',t:['Dốc tới mức nào','thì trượt?'],h:'Nâng dần tấm ván',p:'Đỏ là trọng lực, lục là phản lực, xanh là ma sát. Vật bắt đầu trượt khi <b>tan α</b> vượt hệ số ma sát.',
 ctl:[{id:'g',label:'Góc nghiêng α',min:0,max:60,step:1,val:32,fmt:x=>x+'°'},{id:'u',label:'Hệ số ma sát',min:0,max:1,step:.05,val:.4}],
 q:['Góc trượt giới hạn phụ thuộc vào gì?',['Khối lượng của vật','Hệ số ma sát','Chiều dài tấm ván'],1,'tan α = μ, trong đó không có khối lượng.']},s=>{
 const L=4,H=1.9,van=grp(at(box(L,.12,1.3,GO),-L/2,.06,0)),v=box(.7,.6,.7,C.sun),chong=rod(.06,C.ink),P=mt(C.coral,.055),N=mt(C.leaf,.055),R=mt(C.blue,.055);solid(van,H,-1);solid(grp(box(6,.05,1.7,'#d8b48c')),-.1,-1,.02);[v,chong,P,N,R].forEach(o=>solid(o,0,-1));let d=.6,w=0;
 const gt=v=>{const a=v.g*do_,tr=Math.tan(a)>v.u+1e-9;return{a,tr,gt:tr?G*(Math.sin(a)-v.u*Math.cos(a)):0,ms:tr?v.u*Math.cos(a):Math.sin(a)}};
 s.upd=v=>{d=.6;w=0;const q=gt(v);return `${q.tr?`Vật trượt với a = <b>${f(q.gt)} m/s²</b>`:'<b>Vật đứng yên</b>, ma sát nghỉ vừa đủ giữ lại.'}<br>Góc giới hạn khi μ = ${f(v.u)}: ${f(Math.atan(v.u)/do_,1)}°.`};
 s.tick=(_,dt,o)=>{const q=gt(o);w+=q.gt*dt*.5;d+=w*dt;if(d>L-.45){d=.6;w=0}const c=Math.cos(q.a),n=Math.sin(q.a),e=L-d,p=[H-e*c+n*.42,e*n+c*.42];van.rotation.z=-q.a;v.rotation.z=-q.a;v.position.set(p[0],p[1],0);chong.set([H-(L-.2)*c,0,0],[H-(L-.2)*c,(L-.2)*n+.02,0]);chong.visible=o.g>3;P.set([p[0],p[1],.4],[0,-1.25,0]);N.set([p[0],p[1],.4],[n*1.25*c,c*1.25*c,0]);R.set([p[0],p[1],.4],[-c*1.25*q.ms,n*1.25*q.ms,0])}});

bai({tab:'Vật nổi, vật chìm',ref:'Lớp 10, khối lượng riêng và áp suất chất lỏng',t:['Nổi hay','chìm?'],h:'So khối lượng riêng là biết',p:'Khối hộp thể tích 1 dm³. Chất lỏng đẩy nó lên bằng đúng trọng lượng phần chất lỏng bị chiếm chỗ.',
 ctl:[{id:'d',label:'Khối lượng riêng của vật',min:100,max:3000,step:50,val:600,fmt:x=>f(x)+' kg/m³'},{id:'k',label:'Chất lỏng',opts:['Dầu ăn','Nước','Thủy ngân'],val:1}],
 q:['Khối gỗ nổi trên nước, 60% thể tích chìm. Khối lượng riêng của gỗ khoảng?',['400 kg/m³','600 kg/m³','1.000 kg/m³'],1,'Tỉ lệ thể tích chìm bằng tỉ số khối lượng riêng của vật và của nước.']},s=>{
 const CL=[[920,'#e8b93a'],[1000,'#4ea3d8'],[13600,'#aab4b9']],m=new T.MeshStandardMaterial({color:'#4ea3d8',transparent:true,opacity:.6,roughness:.12,depthWrite:false}),n=box(3.5,1.7,1.7,m);n.castShadow=false;const w=box(3.6,2.3,1.8,glass('#d5eaf0',.22));w.castShadow=false;solid(grp(at(n,0,.95,0),at(w,0,1.2,0),at(box(3.8,.1,2,C.ink),0,.05,0)),0,-1);
 const b=box(.95,.95,.95,GO),A=mt(C.leaf,.055),P=mt(C.coral,.055);[b,A,P].forEach(o=>solid(o,0,-1));let y=1.5,u=0;const gt=v=>{const r=CL[v.k][0],c=Math.min(1,v.d/r);return{r,c,P:v.d*.001*G,A:r*.001*G*c}};s.gt=gt;
 s.upd=v=>{const q=gt(v);m.color.set(CL[v.k][1]);b.material=gm(v.d<900?GO:v.d<2000?'#c9826b':'#7d8a90');return `Trọng lượng ${f(q.P,1)} N, lực đẩy ${f(q.A,1)} N<br>${v.d>q.r?'<b>Vật chìm</b>, đáy bình đỡ phần còn lại.':v.d===q.r?'<b>Vật lơ lửng</b> trong chất lỏng.':`<b>Vật nổi</b>, phần chìm ${f(q.c*100,0)}%.`}`};
 s.tick=(t,dt,v)=>{const q=gt(v),mat=1.8,dich=v.d>q.r?.58:v.d===q.r?1.1:mat+.475-q.c*.95;u+=((dich-y)*26-u*4.5)*dt;y+=u*dt;b.position.y=y+(v.d<q.r?Math.sin(t*1.8)*.02:0);b.rotation.z=v.d<q.r?Math.sin(t*1.3)*.025:0;const k=Math.min(.14,1.5/Math.max(q.P,q.A));P.set([.12,y,.55],[0,-q.P*k,0]);A.set([-.12,y,.55],[0,q.A*k,0])}});

bai({tab:'Lò xo',ref:'Lớp 10, biến dạng của vật rắn',t:['Kéo dài','bao nhiêu?'],h:'Lực gấp đôi, giãn gấp đôi',p:'Treo quả nặng vào lò xo dài tự nhiên 30 cm. Trong giới hạn đàn hồi, độ giãn tỉ lệ với lực: <b>F = k·Δl</b>.',
 ctl:[{id:'m',label:'Khối lượng quả nặng',min:0,max:2,step:.1,val:1,fmt:x=>f(x,1)+' kg'},{id:'k',label:'Độ cứng k',min:30,max:200,step:10,val:60,fmt:x=>x+' N/m'}],
 q:['Lò xo k = 100 N/m chịu lực kéo 5 N thì giãn?',['2 cm','5 cm','20 cm'],1,'Δl = F/k = 5/100 = 0,05 m.']},s=>{
 const u=2.6,cd=3.45,xo=tube(D(141).map(i=>[Math.cos(i/140*Math.PI*18)*.24,-i/140,Math.sin(i/140*Math.PI*18)*.24]),.035,'#7d8a90'),q=cyl(.3,.34,.5,C.coral),moc=rod(.02,C.ink),kim=grp(at(box(.7,.03,.03,C.coral),.35,0,0));xo.geometry.dispose();xo.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(D(181).map(i=>new T.Vector3(Math.cos(i/180*Math.PI*18)*.24,-i/180,Math.sin(i/180*Math.PI*18)*.24))),360,.032,10);
 solid(grp(at(box(3,.12,1.3,GO),0,.06,0),rod(.07,C.ink,[-1.2,0,0],[-1.2,cd+.1,0]),rod(.07,C.ink,[-1.3,cd+.05,0],[.3,cd+.05,0]),at(box(.5,2.9,.06,'#fff'),.95,1.85,-.1),...D(15).map(i=>at(box(i%5?.16:.3,.02,.02,C.ink),.85,cd-.3*u-i*.05*u*1+.0,-.06))),0,-1);solid(xo,0,-1,cd);solid(q,0,-1);solid(moc,0,-1);solid(kim,0,-1);let l=0,w=0;
 s.upd=({m,k})=>{const e=.35+.65*Math.cbrt(m/2);q.scale.setScalar(m?e:.001);q.e=e;return `Trọng lượng ${f(m*G,1)} N kéo lò xo giãn <b>${f(m*G/k*100,1)} cm</b><br>Chiều dài lúc này: ${f(30+m*G/k*100,1)} cm.`};
 s.tick=(_,dt,{m,k})=>{const d=m*G/k;w+=((d-l)*90-w*3.2)*dt;l+=w*dt;const y=(.3+l)*u;xo.scale.y=y;moc.set([0,cd-y,0],[0,cd-y-.14,0]);q.position.y=cd-y-.12-.25*q.e;kim.position.y=cd-y}});

/* ================= 3. NĂNG LƯỢNG ================= */
chuong('Năng lượng','#c3e3b8');
bai({tab:'Bảo toàn cơ năng',ref:'Lớp 10, công và năng lượng',t:['Tàu lượn','không động cơ'],h:'Xuống dốc lấy tốc độ, lên dốc trả lại',p:'Thả viên bi 1 kg trên máng. Thế năng và động năng đổi qua lại; có ma sát thì một phần hóa thành nhiệt. Phim quay chậm 2 lần.',
 ctl:[...LAI,{id:'h',label:'Độ cao thả',min:.5,max:3,step:.1,val:2.4,fmt:x=>f(x,1)+' m'},{id:'k',label:'Đường ray',opts:['Không ma sát','Có ma sát'],val:0}],
 q:['Không có ma sát, bi thả từ 0,8 m có vượt được gò cao 1,2 m không?',['Có, nhờ đà','Không, vì cơ năng không đủ','Tùy khối lượng'],1,'Muốn qua gò phải có cơ năng ít nhất bằng thế năng ở đỉnh gò.']},s=>{
 const a=.075,Yt=x=>a*(x*x-4)**2,y1=x=>4*a*x*(x*x-4),y2=x=>4*a*(3*x*x-4);s.Yt=Yt;[-.16,.16].forEach(z=>solid(tube(D(71).map(i=>{const x=-3.3+i*6.6/70;return[x,Yt(x)+.12,z]}),.045,C.ink),0,-1.2));D(9).forEach(i=>{const x=-3.2+i*.8;solid(rod(.03,XAM,[x,0,0],[x,Yt(x)+.1,0]),0,-1.2)});
 const b=solid(ball(.2,C.coral),0,-1.2),cot=[['Động',C.coral],['Thế',C.blue],['Nhiệt',C.sun]].map(([t,c],i)=>{const m=box(.5,1,.4,c);solid(grp(m),1.1+i*.95,1.35);phang(t,.27,1.1+i*.95,1.85);return m});let x,v,E;
 s.lai=()=>s.refresh();s.upd=({h,k})=>{x=-Math.sqrt(4+Math.sqrt(h/a));v=0;E=G*h;return `Cơ năng ban đầu: mgh = <b>${f(G*h,1)} J</b><br>${h>1.2?'Đủ để vượt gò cao 1,2 m ở giữa':'Không đủ để vượt gò cao 1,2 m'}${k?', nhưng ma sát sẽ lấy bớt dần.':'.'}`};
 s.tick=(_,dt,o)=>{const n=16,e=dt*.5/n;for(let i=0;i<n;i++){const p=y1(x),m=1+p*p;v+=-(G*p+p*y2(x)*v*v)/m*e-(o.k?.35*v*e:0);x+=v*e}let m=1+y1(x)**2,U=G*Yt(x),Kd=v*v*m/2;if(!o.k&&Math.abs(v)>.3){Kd=Math.max(0,E-U);v=Math.sign(v)*Math.sqrt(2*Kd/m)}const Q=o.k?Math.max(0,E-U-Kd):0;s.dl={x,Kd,U,Q,E};const L=Math.hypot(1,y1(x));b.position.set(x-y1(x)/L*.24,Yt(x)+.12+.24/L,0);b.rotation.z=-x/.2;[Kd,U,Q].forEach((w,i)=>{const h=Math.max(.02,w/29.4*1.9);cot[i].scale.y=h;cot[i].position.y=h/2})}});

bai({tab:'Va chạm',ref:'Lớp 10, động lượng',t:['Hai xe','húc nhau'],h:'Động lượng trước bằng động lượng sau',p:'Hai xe chạy trên đệm khí, không ma sát. Va chạm đàn hồi thì nảy ra, va chạm mềm thì dính vào nhau.',
 ctl:[{id:'k',label:'Kiểu va chạm',opts:['Đàn hồi','Mềm'],val:0},{id:'m',label:'Xe đỏ m₁',min:1,max:5,val:2,fmt:x=>x+' kg'},{id:'n',label:'Xe xanh m₂',min:1,max:5,val:4,fmt:x=>x+' kg'},{id:'v',label:'Vận tốc xe đỏ',min:1,max:5,val:4,fmt:x=>x+' m/s'},{id:'w',label:'Vận tốc xe xanh',min:-3,max:0,val:-1,fmt:x=>x+' m/s'}],
 q:['Trong va chạm mềm, đại lượng nào được bảo toàn?',['Động năng','Động lượng','Cả hai'],1,'Một phần động năng biến thành nhiệt và làm biến dạng vật.']},s=>{
 solid(grp(box(7.3,.16,.9,'#c9d2cf'),...D(24).map(i=>at(cyl(.025,.025,.02,C.ink,8),-3.45+i*.3,.09,.25))),0,-1,.08);const X=[C.coral,C.blue].map((c,i)=>{const k=box(.9,1,.7,c),n=khoi(.7,.34,.04,C.ink,''),g=grp(k,n),v=mt(C.leaf,.055);solid(g,0,-1,.2);solid(v,0,-1,.2);return{k,n,g,v}});let t=-1.2;
 s.sau=v=>{const S=v.m+v.n,u=(v.m*v.v+v.n*v.w)/S;return v.k?[u,u]:[2*u-v.v,2*u-v.w]};
 s.upd=v=>{t=-1.25;[v.m,v.n].forEach((m,i)=>{const h=.35+m*.13;X[i].k.scale.y=h;X[i].k.position.y=h/2;X[i].n.set(m+' kg');X[i].n.position.set(0,h/2-.17,.36);X[i].h=h});const [a,b]=s.sau(v),p=v.m*v.v+v.n*v.w,E=(x,y)=>(v.m*x*x+v.n*y*y)/2;return `Sau va chạm: v₁ = <b>${f(a)}</b>, v₂ = <b>${f(b)}</b> m/s<br>Động lượng: ${f(p)} → ${f(v.m*a+v.n*b)} kg·m/s<br>Động năng: ${f(E(v.v,v.w),1)} → ${f(E(a,b),1)} J`};
 s.tick=(_,dt,v)=>{const u=.6,q=s.sau(v);t+=dt;let P=t<0?[v.v*t*u,v.w*t*u]:[q[0]*t*u,q[1]*t*u];if(t>1.6||Math.max(...P.map(Math.abs))>2.95&&t>0){if(t>0&&!s.cho){s.cho=.5}s.cho-=dt;t-=dt;if(s.cho<=0){s.cho=0;t=-1.25}P=[q[0]*t*u,q[1]*t*u];if(t<0)P=[v.v*t*u,v.w*t*u]}const V=t<0?[v.v,v.w]:q;X.forEach((o,i)=>{const x=Math.max(-3.2,Math.min(3.2,P[i]+(i?.46:-.46)));o.g.position.x=x;o.v.set([x,o.h+.22,0],[V[i]*.22,0,0])})}});

bai({tab:'Chuyển động tròn',ref:'Lớp 10, chuyển động tròn',t:['Sợi dây','giữ quả cầu'],h:'Buông dây là bay theo tiếp tuyến',p:'Muốn đi vòng tròn phải có lực kéo vào tâm (đỏ). Vận tốc (lục) luôn vuông góc với bán kính.',
 ctl:[{act:'cat',label:'Cắt dây',chinh:1},{act:'lai',label:'Nối lại'},{id:'v',label:'Tốc độ v',min:1,max:6,step:.5,val:3,fmt:x=>f(x,1)+' m/s'},{id:'r',label:'Bán kính r',min:.5,max:1.5,step:.1,val:1.2,fmt:x=>f(x,1)+' m'},{id:'m',label:'Khối lượng',min:.5,max:3,step:.5,val:1,fmt:x=>f(x,1)+' kg'}],
 q:['Tốc độ tăng gấp đôi, giữ nguyên bán kính, lực hướng tâm?',['Tăng 2 lần','Tăng 4 lần','Không đổi'],1,'Lực hướng tâm tỉ lệ với bình phương tốc độ.']},s=>{
 solid(grp(cyl(1.85,1.95,.14,'#8fb58a',72)),.4,-.75,.07);solid(grp(cyl(.09,.11,.5,C.ink)),.4,-.75,.35);const day=rod(.02,C.ink),b=ball(1,C.sun),F=mt(C.coral,.05),V=mt(C.leaf,.05),vet=ring(1,.012,'#fff');vet.rotation.x=Math.PI/2;[day,b,F,V].forEach(o=>solid(o,.4,-.75,.35));solid(vet,.4,-.75,.16);let a=0,cat=null;
 s.cat=()=>{if(!cat)cat={a,t:0}};s.lai=()=>{cat=null};s.upd=({v,r,m})=>{cat=null;b.scale.setScalar(.12+.07*Math.cbrt(m));vet.scale.set(r*1.15,r*1.15,1);return `F = mv²/r = <b>${f(m*v*v/r,1)} N</b><br>Tốc độ góc ω = v/r = ${f(v/r)} rad/s, một vòng hết ${f(2*Math.PI*r/v)} s.`};
 s.tick=(_,dt,{v,r,m})=>{const u=1.15;let p,h;if(cat){cat.t+=dt;h=cat.a;const d=Math.min(v*cat.t,3.2)*u;p=[Math.cos(h)*r*u+Math.sin(h)*d,0,-Math.sin(h)*r*u+Math.cos(h)*d*1];p[0]=Math.cos(h)*r*u-Math.sin(h)*d;p[2]=-(Math.sin(h)*r*u+Math.cos(h)*d);if(v*cat.t>4.6)cat=null}else{a+=v/r*dt;h=a;p=[Math.cos(h)*r*u,0,-Math.sin(h)*r*u]}
  b.position.set(...p);day.visible=!cat;day.set([0,0,0],p);F.set(p,cat?[0,0,0]:[-Math.cos(h)*Math.min(1,m*v*v/r*.03+.25),0,Math.sin(h)*Math.min(1,m*v*v/r*.03+.25)]);V.set(p,[-Math.sin(h)*(.25+v*.14),0,-Math.cos(h)*(.25+v*.14)])}});

/* ================= 4. DAO ĐỘNG ================= */
chuong('Dao động','#cfc2f0');
bai({tab:'Con lắc',ref:'Lớp 11, dao động',t:['Con lắc','đơn'],h:'Dây dài thì đung đưa chậm',p:'Với góc lệch nhỏ, chu kì chỉ phụ thuộc chiều dài dây và nơi treo, theo <b>T = 2π√(l/g)</b>. Con lắc trên sách chạy đúng thời gian thật.',
 ctl:[{id:'l',label:'Chiều dài dây',min:.3,max:1.5,step:.1,val:1,fmt:x=>f(x,1)+' m'},{id:'g',label:'Treo ở đâu',opts:['Trái Đất','Mặt Trăng','Sao Hỏa'],val:0}],
 q:['Tăng chiều dài dây lên 4 lần thì chu kì?',['Tăng 4 lần','Tăng 2 lần','Không đổi'],1,'T tỉ lệ với căn bậc hai của l, mà √4 = 2.']},s=>{
 const Gs=[9.8,1.62,3.71],g=grp(box(3.6,.12,1.2,'#8a5a3c'),rod(.07,C.ink,[-1.5,0,0],[-1.5,3.1,0]),rod(.07,C.ink,[1.5,0,0],[1.5,3.1,0]),rod(.07,C.ink,[-1.6,3.1,0],[1.6,3.1,0])),p=grp(),day=rod(.018,C.ink),q=ball(.22,C.coral);p.add(day,q);p.position.y=3.1;g.add(p);solid(g,0,-.8,.06);let ph=0;
 s.upd=({l,g})=>{const L=l*1.7;day.set([0,0,0],[0,-L,0]);q.position.y=-L;return `g = ${f(Gs[g])} m/s²<br>Chu kì <b>T = ${f(2*Math.PI*Math.sqrt(l/Gs[g]))} s</b>`};
 s.tick=(t,dt,v)=>{ph+=dt*Math.sqrt(Gs[v.g]/v.l);s.dl={ph};p.rotation.z=.35*Math.cos(ph)}});

bai({tab:'Dao động điều hòa',ref:'Lớp 11, dao động',t:['Cái bóng của','vòng tròn'],h:'Quay đều nhìn nghiêng thành dao động',p:'Điểm đỏ quay đều trên vòng tròn. Chiếu xuống trục đứng ta được dao động điều hòa, kéo ra theo thời gian ta được hình sin.',
 ctl:[{id:'A',label:'Biên độ A',min:4,max:12,val:10,fmt:x=>x+' cm'},{id:'f',label:'Tần số f',min:.2,max:1.2,step:.1,val:.5,fmt:x=>f(x,1)+' Hz'},{id:'p',label:'Pha ban đầu φ',min:0,max:330,step:30,val:0,fmt:x=>x+'°'}],
 q:['Vật dao động điều hòa có tốc độ lớn nhất ở đâu?',['Vị trí biên','Vị trí cân bằng','Mọi nơi như nhau'],1,'Ở vị trí cân bằng thế năng nhỏ nhất, động năng lớn nhất.']},s=>{
 const cy=1.55,vong=ring(1,.02,C.ink),b=ball(.14,C.coral),ban=rod(.022,C.coral),noi=rod(.012,XAM),q=ball(.16,C.blue),song=dots(120,.035,C.blue),truc=grp(rod(.02,C.ink,[.2,0,0],[.2,3.1,0]),rod(.012,XAM,[-3.4,cy,0],[3.6,cy,0]),at(box(2.9,.1,.8,GO),-1.9,.05,0));[truc,at(vong,-1.9,cy,0),b,ban,noi,q,song].forEach(o=>solid(grp(o),0,-1));solid(grp(rod(.04,C.ink,[-1.9,0,-.1],[-1.9,cy,-.1])),0,-1);let ph=0;
 s.lai=()=>{};s.upd=({A,f:h,p})=>{ph=p*do_;vong.scale.setScalar(A/10*1.2);return `x = ${A} cos(${h===.5?'':f(2*h,1)}πt${p?` + ${p}°`:''}) cm<br>Chu kì ${f(1/h)} s, tốc độ lớn nhất ωA = <b>${f(2*Math.PI*h*A,1)} cm/s</b>`};
 s.tick=(_,dt,{A,f:h})=>{const w=2*Math.PI*h,R=A/10*1.2;ph+=w*dt;const x=Math.sin(ph)*R,y=cy+Math.cos(ph)*R;s.dl={x:A*Math.cos(ph),v:-w*A*Math.sin(ph)};b.position.set(-1.9-x,y,.05);ban.set([-1.9,cy,.05],[-1.9-x,y,.05]);noi.set([-1.9-x,y,.05],[.2,y,.05]);q.position.set(.2,y,.05);song.set(i=>[.2+i*.028,cy+Math.cos(ph-w*i*.028)*R,.03])}});

bai({tab:'Cộng hưởng',ref:'Lớp 11, dao động',t:['Đẩy đúng nhịp','thì bay cao'],h:'Chỉ con lắc cùng nhịp mới vung mạnh',p:'Năm con lắc treo trên một thanh đang rung với tần số f. Mỗi con lắc có tần số riêng ghi bên dưới.',
 ctl:[{id:'f',label:'Tần số rung của thanh',min:.4,max:1.6,step:.05,val:1,fmt:x=>f(x)+' Hz'},{id:'c',label:'Lực cản',opts:['Nhỏ','Vừa','Lớn'],val:0}],
 q:['Hiện tượng cộng hưởng xảy ra khi nào?',['Lực cản rất lớn','Tần số ngoại lực bằng tần số riêng','Biên độ ngoại lực bằng 0'],1,'Khi đó hệ nhận năng lượng đúng nhịp nên biên độ lớn nhất.']},s=>{
 const F=[.6,.8,1,1.2,1.4],Z=[.05,.12,.3],thanh=grp(rod(.07,C.ink,[-3,3,0],[3,3,0]));solid(grp(at(box(6.6,.1,1.2,GO),0,.05,0),rod(.06,C.ink,[-3,0,0],[-3,3,0]),rod(.06,C.ink,[3,0,0],[3,3,0]),thanh),0,-1.1);const P=F.map((h,i)=>{const L=3*G/(4*Math.PI**2*h*h),g=grp(rod(.016,C.ink,[0,0,0],[0,-L,0]),at(ball(.17,C.blue),0,-L,0));g.position.set((i-2)*1.15,3,0);thanh.add(g);phang(f(h,1)+' Hz',.27,(i-2)*1.15,-.2);return g});
 const kd=(h,f0,z)=>{const r=h/f0;return[1/Math.hypot(1-r*r,2*z*r),Math.atan2(2*z*r,1-r*r)]};s.kd=(v,f0=1)=>kd(v.f,f0,Z[v.c])[0];let ph=0;
 s.upd=v=>{const A=F.map(h=>s.kd(v,h)),i=A.indexOf(Math.max(...A));P.forEach((p,j)=>p.children[1].material=gm(j===i?C.coral:C.blue));return `Vung mạnh nhất: con lắc <b>${f(F[i],1)} Hz</b>, gấp ${f(A[i],1)} lần biên độ của thanh.<br>${['Cản nhỏ: đỉnh cộng hưởng cao và nhọn.','Cản vừa: đỉnh thấp và tù hơn.','Cản lớn: cộng hưởng gần như biến mất.'][v.c]}`};
 s.tick=(_,dt,v)=>{ph+=2*Math.PI*v.f*dt;thanh.position.z=Math.cos(ph)*.05;P.forEach((p,i)=>{const [a,d]=kd(v.f,F[i],Z[v.c]);p.rotation.x+=(Math.min(.85,a*.08)*Math.cos(ph-d)-p.rotation.x)*em(dt,14)})}});

/* ================= 5. SÓNG ================= */
chuong('Sóng','#b3dfe0');
bai({tab:'Sóng truyền đi',ref:'Lớp 11, sóng',t:['Sóng đi,','hạt ở lại'],h:'Theo dõi hạt màu đỏ',p:'Mỗi hạt chỉ dao động quanh chỗ của nó, còn hình dạng sóng thì chạy đi. Hai cờ cắm cách nhau đúng một bước sóng.',
 ctl:[{id:'k',label:'Loại sóng',opts:['Sóng ngang','Sóng dọc'],val:0},{id:'f',label:'Tần số f',min:.4,max:1.6,step:.1,val:.8,fmt:x=>f(x,1)+' Hz'},{id:'v',label:'Tốc độ truyền v',min:.8,max:2.4,step:.1,val:1.6,fmt:x=>f(x,1)+' m/s'}],
 q:['Âm thanh truyền trong không khí là sóng gì?',['Sóng ngang','Sóng dọc','Không phải sóng'],1,'Các phần tử khí dao động dọc theo phương truyền sóng.']},s=>{
 const n=74,X=i=>-3.5+i*7/(n-1),a=dots(n,.075,C.blue),d=ball(.15,C.coral),co=[0,1].map(()=>grp(rod(.02,C.ink,[0,0,0],[0,2.3,0]),at(cut(poly([[0,0],[.3,.1],[0,.2]]),C.sun),.01,2.08,0))),noi=rod(.02,C.ink);solid(grp(box(7.3,.06,.9,'#8fc3c4')),0,-1,.03);[a,d,...co,noi].forEach(o=>solid(o,0,-1));let ph=0;const m=22;
 s.upd=({f:h,v})=>{const L=v/h,x=-3.2;co[0].position.x=x;co[1].position.x=x+L;co[1].visible=noi.visible=L<6.8;noi.set([x,2,0],[x+Math.min(L,6.8),2,0]);return `Bước sóng λ = v / f = <b>${f(L)} m</b><br>${L<6.8?'Hai điểm cách nhau λ dao động cùng pha.':'Bước sóng dài hơn cả trang sách.'}`};
 s.tick=(_,dt,{k,f:h,v})=>{ph+=2*Math.PI*h*dt;const K0=2*Math.PI*h/v,p=i=>{const u=Math.cos(ph-K0*(X(i)+3.5));return k?[X(i)+u*.17*Math.min(1,1.6/K0),1,0]:[X(i),1+u*.55,0]};a.set(i=>i===m?null:p(i));d.position.set(...p(m))}});

bai({tab:'Giao thoa sóng nước',ref:'Lớp 11, sóng',t:['Hai nguồn,','một mặt nước'],h:'Chỗ cộng vào, chỗ triệt tiêu',p:'Hai nguồn rung cùng nhịp. Nơi hai sóng tới cùng pha thì nước nhấp nhô mạnh, nơi ngược pha thì gần như đứng yên.',
 ctl:[{id:'k',label:'Số nguồn',opts:['Một nguồn','Hai nguồn'],val:1},{id:'d',label:'Khoảng cách hai nguồn',min:1,max:4,step:.25,val:2.5,fmt:x=>f(x)+' cm'},{id:'l',label:'Bước sóng λ',min:.5,max:1.5,step:.1,val:.8,fmt:x=>f(x,1)+' cm'}],
 q:['Tại điểm có hiệu đường đi bằng một số nguyên lần bước sóng, nước thế nào?',['Dao động mạnh nhất','Đứng yên','Chảy đi chỗ khác'],0,'Hai sóng tới cùng pha nên tăng cường nhau.']},s=>{
 const nx=110,nz=56,g=new T.PlaneGeometry(6.8,3.3,nx,nz);g.rotateX(-Math.PI/2);const P=g.attributes.position,N=P.count,c=new Float32Array(N*3);g.setAttribute('color',new T.BufferAttribute(c,3));const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.22}));m.receiveShadow=true;m.frustumCulled=false;solid(m,0,-.85,.45);solid(grp(at(box(7,.34,3.5,'#3d7fa3'),0,.17,0)),0,-.85);
 const S=[ball(.12,C.coral),ball(.12,C.coral)];S.forEach(b=>solid(b,0,-.85,.5));let ph=0,A=[],khoa='';const lo=new T.Color('#1f6f9c'),hi=new T.Color('#c9f0f5'),q=new T.Color();
 const tinh=v=>{khoa=v.k+'|'+v.d+'|'+v.l;const k=2*Math.PI/v.l,x=v.k?v.d/2:0;A=D(N).map(i=>{const X=P.getX(i),Z=P.getZ(i),a=Math.hypot(X-x,Z),b=Math.hypot(X+x,Z);return[a*k,b*k,1/Math.sqrt(1+a*1.1),v.k?1/Math.sqrt(1+b*1.1):0]});S[0].position.x=x;S[1].position.x=-x;S[1].visible=!!v.k};
 s.so=v=>{let n=0;for(let i=-20;i<=20;i++)if(Math.abs(i)*v.l<v.d-1e-9)n++;return n};
 s.upd=v=>{if(khoa!==v.k+'|'+v.d+'|'+v.l)tinh(v);return v.k?`Trên đoạn nối hai nguồn có <b>${s.so(v)} điểm cực đại</b> (không tính hai nguồn).<br>Nguồn càng xa nhau hoặc bước sóng càng ngắn thì càng nhiều vân.`:'Một nguồn chỉ tạo các vòng tròn lan ra, không có giao thoa.'};
 s.tick=(_,dt,v)=>{ph+=dt*5;for(let i=0;i<N;i++){const a=A[i],h=(Math.cos(a[0]-ph)*a[2]+Math.cos(a[1]-ph)*a[3])*.13;P.setY(i,h);q.lerpColors(lo,hi,Math.min(1,Math.max(0,h*2.1+.5)));c[i*3]=q.r;c[i*3+1]=q.g;c[i*3+2]=q.b}P.needsUpdate=g.attributes.color.needsUpdate=true;g.computeVertexNormals();S.forEach(b=>b.position.y=Math.cos(ph)*.13)}});

bai({tab:'Sóng dừng',ref:'Lớp 11, sóng',t:['Sợi dây','đứng nhịp'],h:'Có chỗ rung mạnh, có chỗ bất động',p:'Sóng tới gặp sóng phản xạ tạo thành bụng và nút. Dây chỉ có sóng dừng ở những tần số nhất định. Dây dài 1,2 m.',
 ctl:[{id:'k',label:'Hai đầu dây',opts:['Hai đầu cố định','Một đầu tự do'],val:0},{id:'n',label:'Số bụng sóng',min:1,max:6,val:3},{id:'v',label:'Tốc độ truyền sóng',min:12,max:60,step:6,val:24,fmt:x=>x+' m/s'}],
 q:['Khoảng cách giữa hai nút sóng liền kề bằng?',['λ','λ/2','λ/4'],1,'Mỗi bó sóng dài đúng nửa bước sóng.']},s=>{
 const n=150,X=i=>-3.2+i/(n-1)*6.4,a=dots(n,.05,C.blue),mo=dots(n,.018,'#8fb9d6'),mo2=dots(n,.018,'#8fb9d6'),nut=dots(8,.11,C.coral),t2=grp(rod(.05,C.ink,[0,0,-.3],[0,2.6,-.3]),rod(.05,C.ink,[0,0,.3],[0,2.6,.3]),ring(.13,.03,C.sun));t2.children[2].rotation.y=Math.PI/2;t2.children[2].position.y=1.4;solid(grp(box(7.2,.08,1.1,GO)),0,-1,.04);[a,mo,mo2,nut].forEach(o=>solid(o,0,-1));const tr=[-3.2,3.2].map(x=>solid(grp(at(cyl(.12,.14,1.6,C.ink),0,.8,0)),x,-1)),td=solid(t2,3.2,-1);let ph=0;
 s.tinh=v=>{const l=v.k?4*1.2/(2*v.n-1):2*1.2/v.n;return{l,f:v.v/l}};const h=(v,u)=>Math.sin((v.k?(2*v.n-1)/2:v.n)*Math.PI*u)*.85;
 s.upd=v=>{tr[1].visible=!v.k;td.visible=!!v.k;[1,-1].forEach((d,j)=>[mo,mo2][j].set(i=>[X(i),1.4+d*h(v,i/(n-1)),-.02]));const q=v.k?(2*v.n-1)/2:v.n;nut.set(i=>i<=q+1e-9?[-3.2+i/q*6.4,1.4,.04]:null);const r=s.tinh(v);return `λ = ${f(r.l)} m, tần số cần rung: <b>${f(r.f,1)} Hz</b><br>${v.n} bụng, ${v.k?v.n:v.n+1} nút (chấm đỏ).`};
 s.tick=(_,dt,v)=>{ph+=dt*7;a.set(i=>[X(i),1.4+h(v,i/(n-1))*Math.cos(ph),0])}});

const mauSong=l=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;const k=l<420?.45+.55*(l-380)/40:l>680?.45+.55*(750-l)/70:1;return[r,g,b].map(x=>Math.round(255*(x*k)**.8))};
bai({tab:'Giao thoa ánh sáng',ref:'Lớp 11, sóng',t:['Hai khe','của Young'],h:'Ánh sáng cộng ánh sáng có khi ra tối',p:'Ánh sáng đơn sắc đi qua hai khe rất hẹp rồi tới màn. Khoảng vân: <b>i = λD / a</b>. Màn rộng 24 mm được phóng to.',
 ctl:[{id:'l',label:'Bước sóng λ',min:400,max:700,step:10,val:600,fmt:x=>x+' nm'},{id:'a',label:'Khoảng cách hai khe a',min:.4,max:2,step:.1,val:.5,fmt:x=>f(x,1)+' mm'},{id:'D',label:'Khoảng cách tới màn D',min:1,max:3,step:.1,val:2,fmt:x=>f(x,1)+' m'}],
 q:['Thay ánh sáng đỏ bằng ánh sáng tím, khoảng vân sẽ?',['Rộng ra','Hẹp lại','Không đổi'],1,'Ánh sáng tím có bước sóng ngắn hơn nên i nhỏ hơn.']},s=>{
 const man=screen(6.4,1.5,'#101418');solid(man,0,-2.25,.25);const tia=new T.MeshBasicMaterial({transparent:true,opacity:.5}),t1=[0,1].map(()=>{const r=rod(.022,'#fff');r.material=tia;r.castShadow=false;return r}),v0=rod(.035,'#fff');v0.material=tia;v0.castShadow=false;const khe=grp(...[[-.42,.7],[0,.1],[.42,.7]].map(([x,w])=>at(box(w,.9,.06,C.ink),x*1.0,.45,0))),den=grp(at(box(.55,.42,.75,C.coral),0,.45,0),at(cyl(.05,.05,.45,C.ink),0,.1,0));[khe,den,...t1,v0].forEach(o=>solid(o,1.1,0));let z=0;
 s.i=v=>v.l*1e-6*v.D*1e3/v.a;s.sang=v=>2*Math.floor(12/s.i(v)+1e-9)+1;
 s.upd=v=>{const i=s.i(v),[r,g,b]=mauSong(v.l);tia.color.set(`rgb(${r},${g},${b})`);man.draw((c,w,h)=>{const o=c.createImageData(w,1);for(let x=0;x<w;x++){const mm=(x/w-.5)*24,k=Math.cos(Math.PI*mm/i)**2;o.data.set([r*k+14,g*k+16,b*k+20,255],x*4)}for(let y=0;y<h-52;y++)c.putImageData(o,0,y);c.fillStyle='#fffdf6';c.fillRect(0,h-52,w,52);c.fillStyle=C.ink;c.font='600 30px Inter';for(let m=-12;m<=12;m+=4){const x=Math.max(34,Math.min(w-40,(m/24+.5)*w));c.fillRect((m/24+.5)*w-1,h-52,3,12);c.fillText(m+(m===12?' mm':''),m===12?w-52:x,h-20)}});
  z=-2.2+v.D*.98;return `Khoảng vân i = <b>${f(i)} mm</b><br>Trên màn đếm được ${s.sang(v)} vân sáng.`};
 let zz=0;s.tick=(_,dt)=>{zz+=(z-zz)*em(dt,8);khe.position.z=zz;den.position.z=zz+.95;v0.set([0,.45,zz+.6],[0,.45,zz+.03]);t1.forEach((t,j)=>{const x=j?.07:-.07;t.set([x,.45,zz-.04],[x*9,1.05,-2.18])})}});

/* ================= 6. ĐIỆN ================= */
chuong('Điện','#f4e08f');
bai({tab:'Điện trường',ref:'Lớp 11, điện trường',t:['Những đường','vô hình'],h:'Đường sức đi ra từ dương, đi vào âm',p:'Đổi dấu và độ lớn hai điện tích cách nhau 10 cm. Đường sức dày ở đâu, điện trường mạnh ở đó.',
 ctl:[{id:'a',label:'Điện tích trái q₁',min:-3,max:3,val:2,fmt:x=>x+' nC'},{id:'b',label:'Điện tích phải q₂',min:-3,max:3,val:-2,fmt:x=>x+' nC'}],
 q:['Hai điện tích cùng dấu thì?',['Hút nhau','Đẩy nhau','Không tương tác'],1,'Cùng dấu đẩy nhau, khác dấu hút nhau.']},s=>{
 const L=1.45,Q=[-L,L].map(x=>{const b=ball(.34,C.coral),d=khoi(.42,.42,.02,C.coral,'+',{co:1});d.b.visible=false;solid(grp(b,at(d,0,-.02,.34)),x,-.75,.42);return{b,d}}),g=grp();solid(g,0,-.75,.42);let ve=[];
 const E=(v,x,z)=>{let X=0,Z=0;[[v.a,-L],[v.b,L]].forEach(([q,c])=>{const d=x-c,r=Math.hypot(d,z)**3;X+=q*d/r;Z+=q*z/r});return[X,Z]};s.E=v=>9e9*1e-9*(v.a-v.b)/.0025;
 const duong=(v,x,z,d)=>{const P=[[x,z]];let vao=0;for(let i=0;i<420;i++){let [a,b]=E(v,x,z),m=Math.hypot(a,b);if(m<1e-4)break;const u=x+a/m*.02*d,w=z+b/m*.02*d,[a2,b2]=E(v,u,w),m2=Math.hypot(a2,b2)||1;x+=a2/m2*.04*d;z+=b2/m2*.04*d;P.push([x,z]);if(Math.abs(x)>3.65||z>1.75||z<-1.55)break;if([-L,L].some(c=>Math.hypot(x-c,z)<.3)){vao=1;break}}return{P,vao}};
 s.upd=v=>{ve.forEach(o=>{o.geometry.dispose();g.remove(o)});ve=[];[v.a,v.b].forEach((q,i)=>{Q[i].b.material=gm(q>0?C.coral:q<0?C.blue:XAM);Q[i].d.set(q>0?'+':q<0?'−':'0')});
  const them=(P,d)=>{if(P.length<6)return;const p=P.filter((_,i)=>i%7===0||i===P.length-1).map(([x,z])=>new T.Vector3(x,0,z)),c=new T.CatmullRomCurve3(p),o=new T.Mesh(new T.TubeGeometry(c,Math.min(70,p.length*2),.021,7),gm('#4a5f8f'));o.castShadow=true;const k=P[Math.min(P.length-3,Math.floor(P.length*.45))],k2=P[Math.min(P.length-1,Math.floor(P.length*.45)+2)],m=cone(.075,.2,C.ink,16);m.position.set(k[0],0,k[1]);m.quaternion.setFromUnitVectors(UP,new T.Vector3((k2[0]-k[0])*d,0,(k2[1]-k[1])*d).normalize());g.add(o,m);ve.push(o,m)};
  [[v.a,-L],[v.b,L]].forEach(([q,c])=>{const n=Math.abs(q)*6; // số chẵn: không đường nào đâm thẳng vào điểm E = 0
   for(let i=0;i<n;i++){const t=(i+.5)/n*Math.PI*2,r=duong(v,c+Math.cos(t)*.36,Math.sin(t)*.36,q>0?1:-1);if(q>0||!r.vao)them(r.P,q>0?1:-1)}});
  const e=s.E(v);return `Tại trung điểm: E = <b>${f(Math.abs(e),0)} V/m</b>${e?`, hướng sang ${e>0?'phải':'trái'}`:''}.<br>${!v.a||!v.b?'Còn một điện tích: đường sức tỏa đều.':v.a*v.b<0?'Trái dấu: đường sức nối hai điện tích, chúng hút nhau.':'Cùng dấu: đường sức né nhau, chúng đẩy nhau.'}`}});

bai({tab:'Mạch điện kín',ref:'Lớp 11, dòng điện và mạch điện',t:['Pin cũng','có điện trở'],h:'Tăng điện trở chưa chắc đèn sáng hơn',p:'Nguồn có suất điện động E và điện trở trong r. Kéo điện trở mạch ngoài R để xem dòng điện và công suất đổi ra sao.',
 ctl:[{id:'E',label:'Suất điện động E',min:3,max:12,val:9,fmt:x=>x+' V'},{id:'r',label:'Điện trở trong r',min:.5,max:3,step:.5,val:1.5,fmt:x=>f(x,1)+' Ω'},{id:'R',label:'Điện trở ngoài R',min:0,max:12,step:.5,val:6,fmt:x=>f(x,1)+' Ω'}],
 q:['Khi nào xảy ra đoản mạch?',['R rất lớn','R gần bằng 0','r bằng R'],1,'Khi đó dòng điện I = E/r rất lớn, có thể làm hỏng nguồn.']},s=>{
 const d=[[-.65,.6],[-2.7,.6],[-2.7,-1.5],[2.7,-1.5],[2.7,.6],[.65,.6]],T0=doc([...d,d[0]]);solid(grp(...d.slice(1).map((p,i)=>rod(.04,C.ink,[d[i][0],.06,d[i][1]],[p[0],.06,p[1]]))));const pin=grp(at(cyl(.3,.3,1.3,C.leaf),0,0,0),at(cyl(.3,.3,.3,C.ink),0,-.52,0),at(cyl(.11,.11,.14,'#cfd6d3'),0,.71,0));pin.rotation.z=-Math.PI/2;solid(grp(pin),0,.6,.3);
 const m=new T.MeshStandardMaterial({color:'#8f8b78',emissive:'#ffc21a',emissiveIntensity:0}),q=ball(.42,m);solid(grp(at(cyl(.24,.3,.34,C.ink),0,.17,0),at(q,0,.74,0)),0,-1.5);const am=screen(1.25,.62),vo=screen(1.25,.62);solid(grp(am,at(box(1.4,.1,.5,C.coral),0,.02,0)),-2.7,-.35,.05);solid(grp(vo,at(box(1.4,.1,.5,C.blue),0,.02,0)),2,-2.2,.05);solid(tube([[1.4,.1,-1.95],[.9,.1,-1.7],[.5,.1,-1.55]],.025,C.blue),0,0);const e=dots(34,.075,C.coral);solid(e);let p=0;
 s.tinh=v=>{const I=v.E/(v.r+v.R);return{I,U:I*v.R,P:I*I*v.R}};s.upd=v=>{const r=s.tinh(v);m.emissiveIntensity=Math.min(1.5,Math.sqrt(r.P)/4);words(am,f(r.I)+' A',64,C.coral);words(vo,f(r.U)+' V',64,C.blue);return v.R?`I = E/(R + r) = <b>${f(r.I)} A</b>, U = ${f(r.U)} V<br>Công suất mạch ngoài ${f(r.P,1)} W, lớn nhất là ${f(v.E*v.E/4/v.r,1)} W khi R = r = ${f(v.r,1)} Ω.`:`<b>Đoản mạch!</b> I = E/r = ${f(r.I)} A. Đèn không sáng, toàn bộ năng lượng làm nóng nguồn.`};
 s.tick=(_,dt,v)=>{p-=dt*s.tinh(v).I*.022;e.set(i=>T0(i/34+p))}});

/* ================= 7. NHIỆT VÀ KHÍ ================= */
chuong('Nhiệt và khí','#f6c1ae');
const NH=[[-20,0],[0,42],[0,376],[100,796],[100,3056],[110,3076]],nhietDo=Q=>{for(let i=1;i<NH.length;i++)if(Q<=NH[i][1])return lerp(NH[i-1][0],NH[i][0],(Q-NH[i-1][1])/(NH[i][1]-NH[i-1][1]));return 110};
bai({tab:'Nóng chảy và sôi',ref:'Lớp 12, vật lí nhiệt',t:['Đun mãi mà','không nóng thêm'],h:'Nhiệt đi đâu khi nhiệt độ đứng yên?',p:'Đun 1 kg nước đá từ −20 °C. Lúc tan và lúc sôi, nhiệt lượng dùng để phá liên kết giữa các phân tử nên nhiệt độ không tăng.',
 ctl:[{act:'dun',label:'Đun liên tục',chinh:1},{act:'dung_',label:'Dừng'},{id:'Q',label:'Nhiệt lượng đã cấp',min:0,max:3076,step:1,val:200,fmt:x=>f(x)+' kJ'}],
 q:['Nước đang sôi, vặn lửa to hơn thì nhiệt độ của nước?',['Tăng nhanh hơn','Vẫn 100 °C, chỉ hóa hơi nhanh hơn','Giảm đi'],1,'Ở áp suất chuẩn, nhiệt cấp thêm dùng để hóa hơi.']},s=>{
 const w=M(new T.CylinderGeometry(1.15,1.15,2.1,56,1,true),glass());w.castShadow=false;const n=cyl(1.1,1.1,1,new T.MeshStandardMaterial({color:'#4ea3d8',transparent:true,opacity:.7,roughness:.12}));n.castShadow=false;solid(grp(at(cyl(1.35,1.45,.22,C.ink),0,.11,0),at(cyl(1.18,1.18,.05,'#ff8a4a'),0,.24,0),at(w,0,1.32,0),at(n,0,.5,0)),0,-1);const da=D(9).map(i=>{const b=box(.52,.52,.52,new T.MeshStandardMaterial({color:'#dff3fb',transparent:true,opacity:.85,roughness:.1}));b.rotation.set(i,i*2,i*.7);b.goc=[Math.cos(i*2.4)*(i%3?.6:.15),Math.sin(i*2.4)*(i%3?.6:.15),Math.floor(i/4)*.5];solid(grp(b),0,-1);return b}),hoi=dots(40,.09,'#ffffff');hoi.material=new T.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.55});hoi.castShadow=false;solid(hoi,0,-1);
 const nk=cyl(.07,.07,1,C.coral);solid(grp(at(box(.42,2.5,.05,'#fff'),0,1.5,-.12),...D(6).map(i=>at(box(.14,.02,.02,C.ink),.13,.5+i*.4,-.08)),at(ball(.17,C.coral),0,.3,0),nk),2.1,-1);let chay=0;
 s.pha=Q=>{const d=Q<=42?1:Q<376?1-(Q-42)/334:0,h=Q<=796?0:Math.min(1,(Q-796)/2260);return{d,h,n:Math.max(0,1-d-h)}};
 s.dun=()=>{if(s.v.Q>=3070)s.v.Q=0;chay=1};s.dung_=()=>{chay=0};s.upd=({Q})=>{const t=nhietDo(Q),p=s.pha(Q),h=Math.max(.02,(p.n+p.d*.35)*1.45);n.visible=p.n>.004;cao(n,h,.27);da.forEach((b,i)=>{const k=Math.max(0,Math.min(1,p.d*9-i));b.scale.setScalar(Math.max(.001,Math.cbrt(k)));b.position.set(b.goc[0],.55+(p.n>.05?p.n*1.0:b.goc[2]*p.d),b.goc[1])});cao(nk,.15+(t+20)/130*2,.35);
  return `<b>${f(t,1)} °C</b>, ${Q<42?'nước đá nóng dần':Q<=376?'nước đá đang tan':Q<796?'nước nóng dần':Q<=3056?'nước đang sôi':'chỉ còn hơi nước'}<br>${Q>=42&&Q<=376?'Nhiệt nóng chảy riêng: 334 kJ/kg':Q>=796&&Q<=3056?'Nhiệt hóa hơi riêng: khoảng 2.260 kJ/kg':'Nhiệt lượng Q = mcΔT'}`};
 let dl=0;s.tick=(t,dt,v)=>{if(chay){dl+=dt*190;if(dl>8){v.Q=Math.min(3076,v.Q+Math.floor(dl));dl%=1;s.refresh()}if(v.Q>=3076)chay=0}const p=s.pha(v.Q),k=v.Q>796?Math.min(40,8+p.h*32):0;hoi.set(i=>{if(i>=k)return null;const u=(t*.45+i*.137)%1;return[Math.cos(i*2.4+t*.4)*(.25+u*.75),1.1+u*2.1,Math.sin(i*2.4+t*.4)*(.25+u*.6)]})}});

bai({tab:'Khí lí tưởng',ref:'Lớp 12, khí lí tưởng',t:['Khí trong','xilanh'],h:'Nén khí và nung nóng',p:'0,1 mol khí lí tưởng trong xilanh. Phân tử đập vào thành bình càng dồn dập thì áp suất càng lớn: <b>pV = nRT</b>.',
 ctl:[{id:'V',label:'Thể tích',min:1,max:5,step:.5,val:3,fmt:x=>f(x)+' lít'},{id:'T',label:'Nhiệt độ',min:200,max:600,step:20,val:300,fmt:x=>x+' K'}],
 q:['Giữ nguyên nhiệt độ, nén thể tích còn một nửa thì áp suất?',['Giảm một nửa','Không đổi','Tăng gấp đôi'],2,'Quá trình đẳng nhiệt có pV không đổi, V giảm 2 lần thì p tăng 2 lần.']},s=>{
 const R=1.05,wall=M(new T.CylinderGeometry(R,R,2.9,48,1,true),glass()),pis=grp(cyl(R*.98,R*.98,.16,C.blue),at(cyl(.09,.09,1.1,C.grey),0,.6,0),at(cyl(.4,.4,.1,C.ink),0,1.15,0)),d=dots(60,.06,C.coral),fire=[-.5,0,.5].map(x=>at(K.cone(.16,.4,C.sun),x,.2,1.35));
 wall.castShadow=false;const g=grp(at(cyl(1.2,1.2,.1,C.ink),0,.05,0),at(wall,0,1.5,0),pis,d);solid(g,0,-.9);fire.forEach(x=>solid(grp(x),0,-1));
 const P=[...Array(60)].map(()=>{const a=Math.random()*7,r=Math.random()*.8,u=Math.random()*2-1,b=Math.random()*7,q=Math.sqrt(1-u*u);return{x:Math.cos(a)*r,z:Math.sin(a)*r,y:.2+Math.random(),v:[q*Math.cos(b),u,q*Math.sin(b)]}});
 const top=V=>.1+V*.48;let hv=null;
 s.upd=({V,T:t})=>{fire.forEach(x=>x.scale.setScalar(Math.max(.01,(t-200)/250)));return `Áp suất <b>p = ${f(.1*8.314*t/V,0)} kPa</b><br>${t>300?'Nóng hơn, phân tử chạy nhanh hơn.':t<300?'Lạnh hơn, phân tử chạy chậm lại.':'Gần nhiệt độ phòng.'}`};
 s.tick=(t,dt,v)=>{hv=hv==null?v.V:hv+(v.V-hv)*em(dt,8);pis.position.y=top(hv)+.08;const sp=1.7*Math.sqrt(v.T/300),h=top(hv)-.07;P.forEach(p=>{p.x+=p.v[0]*sp*dt;p.y+=p.v[1]*sp*dt;p.z+=p.v[2]*sp*dt;if(p.y<.17){p.y=.17;p.v[1]=Math.abs(p.v[1])}if(p.y>h){p.y=h;p.v[1]=-Math.abs(p.v[1])}
  const r=Math.hypot(p.x,p.z);if(r>.96){const a=p.x/r,b=p.z/r,k=p.v[0]*a+p.v[2]*b;if(k>0){p.v[0]-=2*k*a;p.v[2]-=2*k*b}p.x=a*.96;p.z=b*.96}});d.set(i=>[P[i].x,P[i].y,P[i].z])}});

/* ================= 8. TỪ TRƯỜNG ================= */
chuong('Từ trường','#d9c8ec');
bai({tab:'Lực từ',ref:'Lớp 12, từ trường',t:['Dòng điện','bị đẩy ngang'],h:'Dây dẫn đu đưa giữa nam châm',p:'Thanh đồng dài 10 cm nằm giữa hai cực. Vàng là chiều dòng điện, xanh là từ trường <b>B</b>, đỏ là lực từ. Ba mũi tên vuông góc với nhau.',
 ctl:[{id:'B',label:'Cảm ứng từ B',min:.05,max:.5,step:.05,val:.3,fmt:x=>f(x)+' T'},{id:'I',label:'Dòng điện I',min:-5,max:5,step:.5,val:3,fmt:x=>f(x,1)+' A'},{id:'k',label:'Cực nam châm phía dưới',opts:['Bắc (N)','Nam (S)'],val:0}],
 q:['Đổi cả chiều dòng điện lẫn chiều từ trường, lực từ sẽ?',['Đổi chiều','Giữ nguyên chiều','Bằng 0'],1,'Mỗi lần đổi một yếu tố lực đảo chiều một lần, đổi hai lần thì trở lại như cũ.']},s=>{
 const trong=[C.blue,C.coral].map(c=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:.34,roughness:.3,depthWrite:false})),d=khoi(2.5,.42,1.25,C.coral,'N',{co:.8}),t=khoi(2.5,.42,1.25,C.blue,'S',{co:.8});solid(grp(d,at(t,0,2.1,0),at(box(.4,2.52,1.25,'#6c7a80'),-1.45,1.26,0)),0,-1.05);const xa=grp(rod(.03,C.ink,[0,0,-1],[0,-1.75,-1]),rod(.03,C.ink,[0,0,1],[0,-1.75,1]),rod(.08,'#c77b3e',[0,-1.75,-1.05],[0,-1.75,1.05]));solid(xa,.1,-1.05,3.05);solid(grp(...[-1.05,1.05].flatMap(z=>[rod(.05,C.ink,[1.75,0,z],[1.75,3.05,z]),rod(.05,C.ink,[-.1,3.05,z],[1.8,3.05,z])])),.1,-1.05);
 const F=mt(C.coral,.06),B=mt(C.blue,.05),I=mt(C.sun,.05);[F,B,I].forEach(o=>solid(o,.1,-1.05));let a=0,w=0;s.F=v=>v.B*v.I*.1*(v.k?-1:1);
 s.upd=v=>{d.set(v.k?'S':'N').mau(v.k?C.blue:C.coral);t.set(v.k?'N':'S');t.b.material=trong[v.k];const q=s.F(v);return `F = BIL = <b>${f(Math.abs(q)*1000,0)} mN</b>${q?`, đẩy sang ${q>0?'trái':'phải'}`:''}.<br>${v.I?'Đổi chiều dòng điện hoặc đảo cực thì lực đổi chiều.':'Không có dòng điện thì không có lực từ.'}`};
 s.tick=(_,dt,v)=>{const q=s.F(v),g=-q/.25*.42;w+=((g-a)*30-w*2.4)*dt;a+=w*dt;xa.rotation.z=a;const p=[Math.sin(a)*1.75,3.05-Math.cos(a)*1.75,1.12];F.set(p,[-q*6.4,0,0]);B.set([.85,v.k?1.85:.65,.75],[0,(v.k?-1:1)*(.4+v.B*1.6),0]);I.set([p[0],p[1]+.2,v.I>0?-.6:.6],[0,0,v.I*.24])}});

bai({tab:'Cảm ứng điện từ',ref:'Lớp 12, từ trường',t:['Lắc nam châm','ra điện'],h:'Từ thông phải thay đổi mới có dòng điện',p:'Nam châm trượt qua lại trong lòng cuộn dây. Nó đứng yên thì kim cũng đứng yên, dù từ trường vẫn còn đó.',
 ctl:[{id:'f',label:'Nhịp lắc',min:0,max:1.5,step:.1,val:.6,fmt:x=>x?f(x,1)+' lần/giây':'đứng yên'},{id:'N',label:'Số vòng dây',min:100,max:500,step:50,val:300},{id:'k',label:'Đầu nam châm vào trước',opts:['Bắc (N)','Nam (S)'],val:0}],
 q:['Suất điện động cảm ứng phụ thuộc vào gì?',['Độ lớn từ thông','Tốc độ biến thiên từ thông','Màu cuộn dây'],1,'Theo định luật Faraday, e tỉ lệ với tốc độ biến thiên từ thông.']},s=>{
 const vong=D(15).map(i=>{const r=ring(.72,.045,'#c77b3e');r.rotation.y=Math.PI/2;return at(r,-.75+i*.107,1.05,0)});solid(grp(...vong,at(box(2,.14,1.5,GO),0,.07,0),...[-.8,.8].map(x=>at(box(.1,.4,1,GO),x,.25,0))),-.4,-1.1);const n1=khoi(.85,.5,.5,C.coral,'N',{co:.8}),n2=khoi(.85,.5,.5,C.blue,'S',{co:.8}),nc=grp(at(n1,.425,0,0),at(n2,-.425,0,0));solid(nc,-.4,-1.1,.8);
 const mat=screen(1.9,1.1);solid(mat,2.7,-1.3,.1);const kim=grp(rod(.025,C.coral,[0,0,0],[0,.72,0]),ball(.07,C.ink));solid(kim,2.7,-1.22,.38);solid(tube([[.35,.35,.45],[1,.05,.75],[1.7,.05,.5],[2,.15,.05]],.03,C.ink),-.4,-1.1);solid(tube([[.35,.35,-.45],[1.1,.05,-.35],[2.1,.1,-.15]],.03,C.ink),-.4,-1.1);mat.draw((c,w,h)=>{c.beginPath();c.arc(w/2,h-26,150,Math.PI*1.18,Math.PI*1.82);c.stroke();c.font='600 34px Inter';c.fillText('0',w/2,26);c.fillText('−',46,h-70);c.fillText('+',w-46,h-70)});let ph=0;
 const Ph=2e-5,wd=.04,A=.12;s.e=(v,p)=>{const x=A*Math.cos(p),xd=-A*2*Math.PI*v.f*Math.sin(p);return v.N*Ph*3*x/wd/wd*(1+(x/wd)**2)**-2.5*xd*1000*(v.k?-1:1)};s.dinh=v=>{let m=0;for(let i=0;i<200;i++)m=Math.max(m,Math.abs(s.e(v,i/100*Math.PI)));return m};
 s.upd=v=>{n1.set(v.k?'S':'N').mau(v.k?C.blue:C.coral);n2.set(v.k?'N':'S').mau(v.k?C.coral:C.blue);return v.f?`Suất điện động lớn nhất khoảng <b>${f(s.dinh(v),0)} mV</b><br>Lắc nhanh gấp đôi hoặc quấn gấp đôi số vòng thì e tăng gấp đôi.`:'<b>e = 0.</b> Từ thông không đổi nên không có dòng điện cảm ứng.'};
 s.tick=(_,dt,v)=>{ph+=2*Math.PI*v.f*dt;const e=s.e(v,ph);s.dl={e,ph};nc.position.x=A*Math.cos(ph)/.05*.95;kim.rotation.z=-Math.max(-1,Math.min(1,e/260))}});

bai({tab:'Máy phát xoay chiều',ref:'Lớp 12, từ trường',t:['Quay khung dây','thắp sáng đèn'],h:'Dòng điện trong nhà bạn sinh ra như thế này',p:'Khung dây diện tích 200 cm² quay trong từ trường đều. Suất điện động đổi chiều mỗi nửa vòng. Khung trên sách quay chậm lại để dễ nhìn.',
 ctl:[{id:'n',label:'Tốc độ quay',min:10,max:60,step:5,val:50,fmt:x=>x+' vòng/giây'},{id:'N',label:'Số vòng dây',min:50,max:300,step:10,val:160},{id:'B',label:'Cảm ứng từ B',min:.05,max:.5,step:.05,val:.3,fmt:x=>f(x)+' T'}],
 q:['Ổ điện ghi 220 V là giá trị nào?',['Cực đại','Hiệu dụng','Trung bình cộng'],1,'Giá trị cực đại lớn hơn √2 lần, khoảng 311 V.']},s=>{
 const n=khoi(.9,2,1.7,C.coral,'N',{co:.4}),b=khoi(.9,2,1.7,C.blue,'S',{co:.4});solid(n,-2.2,-1.05,.1);solid(b,2.2,-1.05,.1);const kh=grp(rod(.06,'#c77b3e',[-.95,0,-.75],[.95,0,-.75]),rod(.06,'#c77b3e',[-.95,0,.6],[.95,0,.6]),rod(.06,'#c77b3e',[-.95,0,-.75],[-.95,0,.6]),rod(.06,'#c77b3e',[.95,0,-.75],[.95,0,.6]),rod(.05,C.ink,[0,0,-1.1],[0,0,1.6]),at(cyl(.2,.2,.12,C.sun),0,0,1.15),at(cyl(.2,.2,.12,C.sun),0,0,1.4));kh.children.slice(5).forEach(c=>c.rotation.x=Math.PI/2);solid(kh,0,-1.05,1.15);solid(grp(rod(.05,C.ink,[0,0,-1.1],[0,1.15,-1.1]),rod(.05,C.ink,[0,0,1.58],[0,1.15,1.58])),0,-1.05);
 const m=new T.MeshStandardMaterial({color:'#8f8b78',emissive:'#ffc21a',emissiveIntensity:0});solid(grp(at(cyl(.2,.26,.3,C.ink),0,.15,0),at(ball(.34,m),0,.6,0)),2,1.15);solid(tube([[.2,.75,.2],[.7,.1,.6],[1.3,.06,1.1],[1.8,.1,1.15]],.028,C.ink),0,0);const Bm=D(3).map(i=>{const a=mt('#6f8fd0',.03);solid(a,0,-1.05,.1);return a});let ph=0;s.E0=v=>v.N*v.B*.02*2*Math.PI*v.n;
 s.upd=v=>{Bm.forEach((a,i)=>a.set([-1.6,.45+i*.7,-.9],[.35+v.B*1.2,0,0]));return `E₀ = NBSω = <b>${f(s.E0(v),0)} V</b><br>Giá trị hiệu dụng ${f(s.E0(v)/Math.SQRT2,0)} V, tần số ${v.n} Hz.`};
 s.tick=(_,dt,v)=>{ph+=dt*(.8+v.n*.045);kh.rotation.z=ph;const e=s.E0(v)*Math.sin(ph);s.dl={e,ph:ph%(4*Math.PI)};m.emissiveIntensity=Math.min(1.5,Math.abs(e)/220)}});

/* ================= 9. HẠT NHÂN ================= */
chuong('Hạt nhân','#bfe3cf');
bai({tab:'Phóng xạ',ref:'Lớp 12, vật lí hạt nhân',t:['Chu kì','bán rã'],h:'Cứ mỗi chu kì, còn một nửa',p:'64 hạt nhân đỏ đang chờ phân rã. Kéo thời gian để thấy số hạt còn lại giảm theo <b>N = N₀·2<sup>−t/T</sup></b>.',
 ctl:[{id:'t',label:'Thời gian',min:0,max:6,step:.5,val:0,fmt:x=>f(x,1)+' chu kì'}],
 q:['Sau 3 chu kì bán rã, còn lại bao nhiêu phần hạt nhân ban đầu?',['1/3','1/6','1/8'],2,'Mỗi chu kì còn một nửa: 1/2 · 1/2 · 1/2 = 1/8.']},s=>{
 const A=dots(64,.17,C.coral),B=dots(64,.12,'#8d9a94'),ord=[...Array(64).keys()].sort((a,b)=>(a*37%64)-(b*37%64));solid(grp(box(4.6,.1,3,'#2f6b55'),A,B),0,-.75,.05);
 const pos=(i,y)=>[(i%8-3.5)*.54,y,(Math.floor(i/8)-3.5)*.35],bars=D(7).map(i=>{const h=1.5*2**-i+.02,b=at(box(.2,h,.2,C.sun),-1.6+i*.3,h/2,0);solid(grp(b),2.75,1.75);return b});
 s.upd=({t})=>{const n=Math.round(64*2**-t);A.set(i=>ord[i]<n?pos(i,.24):null);B.set(i=>ord[i]<n?null:pos(i,.16));bars.forEach((b,i)=>b.material=gm(Math.round(t)===i?C.coral:C.sun));return `Còn <b>${n}</b>/64 hạt nhân (${f(100*2**-t,1)}%).<br>Đã phân rã ${64-n} hạt.`};
 s.tick=t=>{const n=Math.round(64*2**-s.v.t);A.set(i=>{if(ord[i]>=n)return null;const p=pos(i,.24);p[1]+=Math.sin(t*9+i*2)*.025;return p})}});

const HN=[['²H',1,2,1.11],['⁴He',2,4,7.07],['¹²C',6,12,7.68],['⁵⁶Fe',26,56,8.79],['¹³²Xe',54,132,8.43],['²³⁵U',92,235,7.59]];
bai({tab:'Năng lượng liên kết',ref:'Lớp 12, vật lí hạt nhân',t:['Hạt nhân nào','bền nhất?'],h:'Sắt đứng trên đỉnh',p:'Đỏ là proton, xanh là neutron. Năng lượng liên kết tính cho mỗi hạt càng lớn thì hạt nhân càng khó tách.',
 ctl:[{id:'k',label:'Hạt nhân',opts:HN.map(h=>h[0]),val:3}],
 q:['Vì sao phân hạch urani giải phóng năng lượng?',['Vì urani nặng nhất','Vì các mảnh có năng lượng liên kết riêng lớn hơn','Vì urani có nhiều electron'],1,'Các mảnh bền hơn hạt nhân ban đầu, phần chênh lệch tỏa ra ngoài.']},s=>{
 const L=[];for(let x=-5;x<6;x++)for(let y=-5;y<6;y++)for(let z=-5;z<6;z++)if((x+y+z)%2===0)L.push([x,y,z].map((v,i)=>v+Math.sin(x*7+y*13+z*5+i*9)*.12));L.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));const p=dots(240,.175,C.coral),n=dots(240,.175,C.blue),g=grp(p,n);solid(g,0,-.9,1.75);solid(grp(cyl(1.1,1.25,.12,C.ink)),0,-.9,.06);
 s.upd=({k})=>{const [t,Z,A,e]=HN[k],lech=k===0?[.5,0,0]:[0,0,0],q=(a)=>i=>{if(i>=A)return null;const la=Math.floor((i+1)*Z/A)>Math.floor(i*Z/A);return la===a?L[i].map((v,j)=>(v-lech[j])*.205):null};p.set(q(true));n.set(q(false));return `${t}: ${Z} proton, ${A-Z} neutron<br>Năng lượng liên kết riêng <b>${f(e)} MeV</b> mỗi hạt, cả hạt nhân khoảng ${f(e*A,0)} MeV.`};
 s.tick=(_,dt)=>g.rotation.y+=dt*.35});

bai({tab:'Phản ứng dây chuyền',ref:'Lớp 12, vật lí hạt nhân',t:['Một thành hai,','hai thành bốn'],h:'Một con số quyết định tất cả',p:'Mỗi phân hạch sinh ra vài neutron, nhưng chỉ trung bình k neutron gây được phân hạch tiếp theo. Mô hình bắt đầu với 4 phân hạch.',
 ctl:[{id:'k',label:'Hệ số nhân neutron k',min:.5,max:2,step:.1,val:1.5,fmt:x=>f(x,1)},...BUOC],
 q:['Lò phản ứng chạy ổn định khi k bằng?',['0','1','2'],1,'k = 1 thì số phân hạch mỗi thế hệ không đổi, công suất giữ nguyên.']},s=>{
 const n=128,X=i=>[(i%16-7.5)*.42,.2,(Math.floor(i/16)-3.5)*.36],ord=D(n).sort((a,b)=>(a*53%n)-(b*53%n)),A=dots(n,.15,C.leaf),B=dots(n,.17,'#ffb21a'),Q=dots(n,.09,'#a9b3ad');solid(grp(box(7,.1,3,'#3f5f56'),A,B,Q),0,-.85,.05);let het,moi,so,g;
 const ve=()=>{A.set(i=>ord[i]>=het+moi?X(i):null);B.set(i=>ord[i]>=het&&ord[i]<het+moi?X(i):null);Q.set(i=>ord[i]<het?[X(i)[0],.13,X(i)[2]]:null)};
 const lai=tungBuoc(s,()=>{het=0;moi=0;so=4;g=0;s.dl={lich:[[0,4]],tong:0};ve()},async function*(){
  while(g<10){const c=Math.min(n-het-moi,Math.round(so));het+=moi;moi=c;g++;s.dl.lich.push([g,so*s.v.k]);s.dl.tong=het+moi;await tween(260,()=>{});ve();const cu=so;so*=s.v.k;yield[`Thế hệ ${g}: <b>${f(Math.round(cu))} phân hạch</b>.<br>Tổng cộng đã có ${het+moi} hạt nhân vỡ.`];if(het+moi>=n)return yield[`<b>Hết nhiên liệu trong mô hình</b> sau ${g} thế hệ. k > 1 thì phản ứng tăng vọt.`];if(so<.5)return yield[`<b>Phản ứng tắt</b> sau ${g} thế hệ vì k < 1.`]}
  yield[s.v.k===1?'<b>Phản ứng ổn định.</b> Mỗi thế hệ đều có 4 phân hạch, giống lò phản ứng đang chạy đều.':`Sau 10 thế hệ, tổng cộng ${het+moi} hạt nhân đã vỡ.`]},260);
 s.upd=({k})=>{lai();return k<1?'k < 1: dưới hạn, phản ứng sẽ tắt dần.':k===1?'k = 1: tới hạn, phản ứng tự duy trì.':'k > 1: vượt hạn, phản ứng tăng rất nhanh.'}});
}});
