/* Cảnh 3D cho từng phần của bài học Tin học (trang phải, khổ dọc: x ±3,7; z từ -4,7 ở xa tới 4,6 ở gần).
   CANH_BAI(K, DV) → (s, k, ctx) → {f, t, n, c, s, k, m, b, l, p, mo, nho, hoi}: mỗi hàm nhận dữ liệu cảnh c và trả
     {the: i → [dòng đậm, dòng thường], n, buoc: i → làm bước i (gọi bước nào cũng được, không cần chạy từ đầu), tick(t, dt), dong?: i → dòng mã đang chạy}
   ctx = {ma, g: lớp, q: số thứ tự cảnh, L: câu giải thích từng bước, nhay: j → tới bước j, tl: i → trả lời phương án i} */
window.CANH_BAI=(K,DV)=>{
const {T,C,M,gm,cyl,box,ring,ball,cone,rod,grp,at,solid,lerp,ease,em,back,tween,f}=K,{TB,vat,bang}=DV,D=n=>[...Array(n).keys()];
const MUC='#17302a',SANG='#ffd968',TRANG='#fffef8',XANH='#cfeeda',DO='#fbd7cc',LAM='#dce9fb',DAM='#23875a',HONG='#c5372a',DIA='#dfe8e3'; // đĩa kê hơi xám để đồ vật trắng vẫn nổi
const tho=s=>String(s??'').replace(/\\\*/g,'\u0001').replace(/\*([^*]+)\*/g,'$1').replace(/\u0001/g,'*');

/* ---------- chữ trên giấy: tự xuống dòng, tự thu nhỏ; *chữ* được tô dạ quang ---------- */
const cum=chu=>{const R=[];let tr=' ';String(chu).replace(/\\\*/g,'\u0001').split(/(\*[^*]+\*)/).forEach(p=>{if(!p)return;const d=p.length>2&&p[0]==='*'&&p.at(-1)==='*',x=d?p.slice(1,-1):p,cach=/^\s/.test(x)||/\s$/.test(tr);x.split(/\s+/).filter(Boolean).forEach((t,i)=>R.push({t:t.replace(/\u0001/g,'*'),d,s:i>0||cach}));tr=x});return R};
const viet=(g,chu,x,y,w,h,co,{dam=600,can='left',mau=MUC,to='#ffe28a',min=12,ho='Inter'}={})=>{const A=cum(chu);if(!A.length)return 0;let z=co,L,sp;
  const phong=a=>`${a.d?800:dam} ${z}px ${ho}`,chia=W=>{const L=[[]];let r=0;for(const a of A){const q=a.w+(a.s?sp:0);if(L.at(-1).length&&a.s&&r+q>W){L.push([]);r=0}r+=L.at(-1).length?q:a.w;L.at(-1).push(a)}return L};
  for(;;z*=.94){g.font=`${dam} ${z}px ${ho}`;sp=g.measureText(' ').width;A.forEach(a=>{g.font=phong(a);a.w=g.measureText(a.t).width});L=chia(w);if(z<=min||L.length*z*1.24<=h&&A.every(a=>a.w<=w))break}
  if(can==='center'&&L.length>1){let a=w*.4,b=w;for(let i=0;i<7;i++){const m=(a+b)/2;chia(m).length>L.length?a=m:b=m}L=chia(b)} // chia đều các dòng, không để một chữ lẻ loi
  g.textBaseline='middle';g.textAlign='left';const H=L.length*z*1.24;L.forEach((l,i)=>{const r=l.reduce((s,a,j)=>s+a.w+(j&&a.s?sp:0),0);let p=can==='center'?x+(w-r)/2:x;const yy=y+(h-H)/2+z*1.24*(i+.5);l.forEach((a,j)=>{if(j&&a.s)p+=sp;if(a.d&&to){g.fillStyle=to;const n=j&&a.s&&l[j-1].d?sp:0;g.fillRect(p-n-(n?0:3),yy+z*.02,a.w+n+(n?3:6),z*.52)}g.font=phong(a);g.fillStyle=mau;g.fillText(a.t,p,yy+z*.05);p+=a.w})});return H};
const tron=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const dauTich=(g,x,y,r,c,ok=1)=>{g.strokeStyle=c;g.lineWidth=r*.34;g.lineCap=g.lineJoin='round';g.beginPath();if(ok){g.moveTo(x-r*.55,y+r*.02);g.lineTo(x-r*.12,y+r*.45);g.lineTo(x+r*.6,y-r*.45)}else{g.moveTo(x-r*.45,y-r*.45);g.lineTo(x+r*.45,y+r*.45);g.moveTo(x+r*.45,y-r*.45);g.lineTo(x-r*.45,y+r*.45)}g.stroke()};
/* con dấu đóng chéo lên giấy */
const dongDau=(g,x,y,chu,z,c)=>{g.save();g.translate(x,y);g.rotate(-.1);g.font=`800 ${z}px Inter`;const r=g.measureText(chu).width+z*.9;g.fillStyle='#fffef8e6';g.fillRect(-r/2,-z*.78,r,z*1.56);g.strokeStyle=c;g.lineWidth=z*.12;g.strokeRect(-r/2,-z*.78,r,z*1.56);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(chu,0,z*.05);g.restore()};

K.giayViet={viet,tron,dauTich,dongDau}; // các mô hình của quyển tổng hợp dùng chung
/* dải đường cong nằm trên trang; .toi(q) tô phần đã đi */
const duong=(P,w=.36,nen='#fffdf4',mau='#f0b429')=>{const cv=new T.CatmullRomCurve3(P.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal'),n=140,lam=(w,y,c)=>{const pos=[],ix=[];for(let i=0;i<=n;i++){const p=cv.getPointAt(i/n),t=cv.getTangentAt(i/n).setLength(w/2);pos.push(p.x+t.z,y,p.z-t.x,p.x-t.z,y,p.z+t.x);if(i<n){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.8,side:T.DoubleSide}));m.receiveShadow=true;return m};
  const a=lam(w,.012,nen),b=lam(w*.5,.02,mau),o=grp(a,b);o.cv=cv;o.q=0;o.toi=q=>{o.q=q;b.geometry.setDrawRange(0,Math.round(q*n)*6)};o.toi(0);return o};

return(s,k,ctx)=>{
const {g,L,nhay}=ctx,nv=[];
/* giấy ghi tên: số thứ tự, tên, dòng phụ. .tt(0 chờ | 1 đang nói | 2 đã qua) */
const nhan=(w,d,so,ten,{co=.3,can='left',nen=TRANG,phu,dam=700}={})=>{const p=k.toGiay(w,d,nen);let cu=-1;p.tt=x=>{if(x===cu)return p;cu=x;return p.ve((c,W,H)=>{const q=W/w;c.fillStyle=x===1?SANG:nen;c.fillRect(0,0,W,H);let x0=W*.05;if(String(so??'').length>2){const h=Math.min(H*.56,.52*q),r=Math.min(W*.4,Math.max(h*1.5,String(so).length*h*.36+h*.5));x0=W*.035+r+.16*q;k.o_(c,W*.035,H/2-h/2,r,h,h/2,x===1?MUC:x===2?DAM:'#d9e5df');viet(c,so,W*.035+h*.2,H/2-h/2,r-h*.4,h,h*.62,{dam:800,can:'center',mau:x?'#fff':MUC})}else if(so!=null){const r=Math.min(H*.31,.3*q);x0=W*.035+r*2+.14*q;tron(c,W*.035+r,H/2,r,x===1?MUC:x===2?DAM:'#d9e5df');if(x===2)dauTich(c,W*.035+r,H/2,r*.72,'#fff');else viet(c,so,W*.035,H/2-r,r*2,r*2,r*(String(so).length>2?.8:1.15),{dam:800,can:'center',mau:x===1?'#fff':MUC})}
  if(phu){viet(c,ten,x0,H*.08,W*.96-x0,H*.42,co*q,{dam,can});viet(c,phu,x0,H*.5,W*.96-x0,H*.44,co*q*.72,{dam:500,can,mau:'#3b554c'})}else viet(c,ten,x0,H*.06,W*.96-x0,H*.88,co*q,{dam,can})})};return p.tt(0)};
/* đồ vật đứng giữa gốc, đáy ở y = 0; .vua(rộng, cao, sâu) trả tỉ lệ để lọt vừa ô */
const mon=(ten,nh)=>{const v=grp(vat(ten,nh)),b=new T.Box3(),b1=new T.Box3();v.updateMatrixWorld(true);v.traverse(o=>{if(!o.isMesh)return;b1.setFromObject(o);if(b1.min.y>-9&&b1.max.y<9)b.union(b1)});const c=b.getSize(new T.Vector3()),m=b.getCenter(new T.Vector3());v.position.set(-m.x,-b.min.y,-m.z);const o=grp(v);o.vua=(W,H,S=9)=>Math.min(W/c.x,H/c.y,S/c.z);o.songs=v.children[0].songs||[];o.phang=v.children[0].phang;return o}; // phang: màn hình, tờ giấy; để thẳng mặt cho dễ đọc
const dat=(o,x,z,y=0)=>solid(o,x,z,y),cham=(o,i,ten)=>{o.userData.click=()=>nhay(i);if(ten)o.userData.ten=[tho(ten)];return o};
/* nhân vật biết đi: .den(x, z) */
const them=(kieu,x,z,{s:co=1.2,ry=0,kd='dung',y:cao0=0}={})=>{const o=k.nguoi(kieu,x,z,{s:co,ry,y:cao0});o.kd=o.nghi=kd;o.huong=o.mat=ry;o.cho=[x,z];nv.push(o);
  o.den=(X,Z,{cao=.5,ms=520,sau,kd='di',y=0,mat}={})=>{const a=o.position.clone(),id=o.id_=(o.id_||0)+1,dx=X-x-a.x,dz=Z-z-a.z;o.kd=kd;if(Math.hypot(dx,dz)>.05)o.huong=Math.atan2(dx,dz);return tween(ms,q=>{if(o.id_!==id)return;const e=ease(q);o.position.set(a.x+dx*e,lerp(a.y,y,e)+Math.sin(e*Math.PI)*cao,a.z+dz*e)}).then(()=>{if(o.id_!==id)return;o.kd=sau||o.nghi;o.huong=mat??o.mat})};return o};
const nen=(w,d,z,mau,x=0)=>{const m=k.ban(w,d,z,mau);m.parent.position.x=x;return m},nenNhat='#'+new T.Color(s.color).lerp(new T.Color('#ffffff'),.62).getHexString(),nenDam=k.nen;
/* món nào đang được nói tới thì cử động, còn lại đứng yên */
const chay=(o,t,on)=>{if(on){o.t0??=t;o.songs.forEach(f=>f(t-o.t0+.6))}else o.t0=null};
const the=c=>i=>[tho(c.i[i][1]),L[i]||(c.k==='s'?tho(c.i[i][2]):'')];
const tick0=(t,dt)=>nv.forEach(o=>{let d=o.huong-o.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));o.rotation.y+=d*em(dt,9)});
const tieuDe=(chu,z=3.62,d=1.35)=>{const p=k.toGiay(7.1,d);p.ghi=(t,phu,mau=TRANG)=>p.ve((c,W,H)=>{c.fillStyle=mau;c.fillRect(0,0,W,H);if(phu){viet(c,t,W*.04,H*.07,W*.92,H*.46,H*.36,{dam:800,can:'center'});viet(c,phu,W*.05,H*.54,W*.9,H*.4,H*.21,{dam:500,can:'center',mau:'#3b554c'})}else viet(c,t,W*.04,H*.06,W*.92,H*.88,H*.36,{dam:800,can:'center'})});dat(p,0,z);return p.ghi(chu)};

/* ---------- quy trình, mốc thời gian: con đường chữ S, mèo Gấp đi từ trạm này sang trạm khác ---------- */
const tram=c=>{const n=c.i.length,moc=c.k==='t',dz=Math.min(3.05,9.1/n),z0=-.12-dz*(n-1)/2,r=Math.min(1.32,dz*.47),X=i=>(i%2?1:-1)*(3.64-r),Z=i=>z0+i*dz,kho=[r*1.75,Math.min(2.15,dz*.86),r*1.7];
  nen(7.6,9.4,-.12,nenNhat);
  const P=[];D(n).forEach(i=>{P.push([X(i),Z(i)+r*.35]);if(i<n-1)P.push([X(i)*.55,Z(i)+dz*.5],[X(i+1)*.55,Z(i)+dz*.62])});P.unshift([X(0)*1.02,Z(0)-r*.5]);const dg=duong(P,Math.min(.42,dz*.17));dat(dg,0,0);
  const M_=c.i.map(([ic,ten,nam],i)=>{const v=mon(c.vt?.[i]||ic,ten),d=cyl(r,r*1.06,.13,DIA,64),a=grp(at(d,0,.065,0),v);v.position.y=.13;v.scale.setScalar(v.vua(...kho));cham(dat(a,X(i),Z(i)),i,ten);const w=7.22-r*2,nh=nhan(w,Math.min(1.25,dz*.62),moc?nam:i+1,ten,{co:.36});cham(dat(nh,-Math.sign(X(i))*(3.7-w/2),Z(i)+dz*.03),i,ten);return{v,d,nh,a,s:v.scale.x}});
  const m=them('meo',X(0)-r*.78,Z(0)+r*.62,{s:Math.min(1.15,.62+dz*.17)});let on=-1,q=0;
  const cho=i=>[Math.sign(X(i))*3.45,Z(i)+r*.86];
  return{n,the:the(c),buoc:async i=>{on=i;M_.forEach((p,j)=>p.nh.tt(j===i?1:j<i?2:0));K.hieu('buoc');m.den(...cho(i),{ms:760,cao:.32,sau:'mung'})},tick:(t,dt)=>{const den=on<0?0:n<2?1:on/(n-1)*.985+.015;q+=(den-q)*em(dt,3.2);if(Math.abs(q-dg.q)>.002)dg.toi(q);M_.forEach((p,j)=>{const o=j===on;p.a.position.y+=((o?.1:0)-p.a.position.y)*em(dt,9);const z=p.s*(o?1.1:1);p.v.scale.setScalar(p.v.scale.x+(z-p.v.scale.x)*em(dt,8));p.v.rotation.y+=((o&&!p.v.phang?Math.sin(t*1.5)*.35:0)-p.v.rotation.y)*em(dt,5);chay(p.v,t,o)})}}};

/* ---------- các ý ngang hàng: kệ phía sau, món đang nói bước ra bàn phía trước ---------- */
const ke=c=>{const n=c.i.length,w=7.3/n,X=i=>(i-(n-1)/2)*w,ZK=-3.72,ZB=.62;
  nen(7.6,9.4,-.12,nenNhat);dat(box(7.5,.42,1.62,'#ecd9b4'),0,ZK).position.y=.21;dat(box(7.5,.62,.1,'#d9bf8e'),0,ZK-.86).position.y=.31;
  dat(grp(at(cyl(1.86,1.98,.26,DIA,72),0,.13,0),(()=>{const r=ring(1.9,.03,C.sun);r.rotation.x=Math.PI/2;return at(r,0,.27,0)})()),0,ZB);
  const P=c.i.map(([ic,ten],i)=>{const v=mon(c.vt?.[i]||ic,ten),a=v.vua(Math.min(1.75,w*.86),1.42,1.3),b=v.phang?v.vua(4.3,3.3,3.4):v.vua(3.3,2.55,2.7),h=grp(v);dat(h,X(i),ZK);h.position.y=.42;v.scale.setScalar(a);cham(h,i,ten);const nh=nhan(w*.95,.98,n>4?null:i+1,ten,{co:n>4?.23:.27,can:n>4?'center':'left'});cham(dat(nh,X(i),-2.32),i,ten);return{v,h,a,b,q:0,nh}});
  const bn=tieuDe(c.h),nk=[them(g,-2.85,1.05,{s:1.5,ry:.55}),them(g+n,2.85,1.05,{s:1.5,ry:-.55})],m=them('meo',2.3,2.5,{s:1.2,ry:-.4});let on=-1;
  return{n,the:the(c),buoc:async i=>{on=i;P.forEach((p,j)=>p.nh.tt(j===i?1:j<i?2:0));bn.ghi(c.i[i][1]);K.hieu('buoc');nk.forEach((x,j)=>x.kd=(i+j)%2?'vay':'nghi');m.den(2.3+(i%2?-.35:0),2.5,{cao:.45,ms:420,sau:'mung'})},
   tick:(t,dt)=>P.forEach((p,j)=>{const o=j===on;p.q+=((o?1:0)-p.q)*em(dt,o?5.5:7);if(p.q<.001&&!o)p.q=0;const e=p.q,x0=X(j);p.h.position.set(-x0*e,lerp(.42,.28,e)+Math.sin(Math.min(1,e)*Math.PI)*(o?1.1:.35),(ZB+(p.v.phang?.85:0)-ZK)*e);p.v.scale.setScalar(lerp(p.a,p.b,e));p.v.rotation.y=p.v.phang?0:e*Math.sin(t*1.1)*.42;chay(p.v,t,o)})}};

/* ---------- hai bên: so sánh, hoặc nên và không nên. Tới lượt bên nào thì lật giấy bên đó ---------- */
/* con dấu trên hai tờ giấy: sai thật sự thì đóng Sai, Đúng; thói quen thì Không nên, Nên; chỉ khác nhau hoặc tên đã nói rõ thì không đóng */
const KHONG_DAU='11.02/3 11.11/2 12.03/1 12.22k/2 12.06/1 6.05/6 6.08/2 12.14/4 7.08/5 11.22u/3 8.08b/3'.split(' '),SAI_DUNG='3.14/2 3.15/5 6.03/5 10.18/6 10.25/4 9.10a/4 7.15/3 6.13/3 5.16/5 5.12/4'.split(' ');
const doi=c=>{const kh=ctx.ma+'/'+(ctx.q+1),khDau=KHONG_DAU.includes(kh)||/^(không nên|nên|hiểu sai|đúng|sai|chưa tốt|tốt|định kiến|sự thật)$/i.test(tho(c.i[0][1])),chuDau=SAI_DUNG.includes(kh)?['Sai','Đúng']:['Không nên','Nên'],xau=x=>/^(cross|warning)$/.test(x[0]),tot=x=>x[0]==='check',xet=c.i.map((x,i)=>xau(x)&&tot(c.i[1-i])?-1:tot(x)&&xau(c.i[1-i])?1:0);
  const P=c.i.map((x,i)=>{const X=i?1.92:-1.92,m=xet[i]<0?DO:xet[i]>0?XANH:i?LAM:'#fff0c8',n_=nen(3.66,4.75,-2.35,m,X),v=mon((c.vt?.[i])||x[0],x[1]);v.scale.setScalar(v.phang?v.vua(3.3,2.6,2.7):v.vua(2.5,2.25,2.2));const h=cham(dat(grp(at(cyl(1.35,1.44,.14,DIA,64),0,.07,0),v),X,-2.75),i,x[1]);v.position.y=.14;const nh=nhan(3.62,1.12,null,x[1],{co:.36,can:'center',dam:800});cham(dat(nh,X,.72),i,x[1]);
    const to=k.toGiay(3.62,2.7),phu=tho(L[i]||''),chinh=x[2]||L[i]||'';let mo=0;to.ghi=()=>to.ve((g_,W,H)=>{g_.fillStyle=mo?TRANG:'#eef3f0';g_.fillRect(0,0,W,H);if(!mo)return viet(g_,'?',0,0,W,H,H*.5,{dam:800,can:'center',mau:'#b9c9c2'});viet(g_,chinh,W*.07,H*.06,W*.86,H*(xet[i]&&!khDau?.6:.86),H*.155,{can:'center'});if(xet[i]&&!khDau)dongDau(g_,W*.5,H*.82,chuDau[+(xet[i]>0)],H*.12,xet[i]<0?HONG:DAM)});to.ghi();cham(dat(to,X,2.78),i,x[1]);
    return{v,nh,X,to,mo:()=>{if(mo)return;mo=1;to.ghi()},h:them(i+g,X+(i?1.18:-1.18),-.72,{s:1.3,ry:i?-.4:.4}),s:v.scale.x}});
  const m=them('meo',0,-.35,{s:1.1});let on=-1;
  return{n:2,the:the(c),buoc:async i=>{on=i;P.forEach((p,j)=>{p.nh.tt(j===i?1:0);p.h.kd=j===i?(xet[j]<0?'nghi':'mung'):'dung';if(j<=i)p.mo()});m.den(P[i].X+(i?-1.1:1.1),-.5,{sau:xet[i]<0?'buon':'mung'});K.hieu(xet[i]<0?'sai':xet[i]>0?'dung':'buoc')},
   tick:(t,dt)=>P.forEach((p,j)=>{const o=j===on;p.v.scale.setScalar(p.v.scale.x+(p.s*(o?1.12:1)-p.v.scale.x)*em(dt,7));p.v.rotation.y+=((o&&!p.v.phang?Math.sin(t*1.3)*.4:0)-p.v.rotation.y)*em(dt,5);chay(p.v,t,o)})}};

/* ---------- một khái niệm: vật thật ở giữa, tờ định nghĩa mở ra bên dưới ---------- */
/* biểu tượng cảnh báo nhưng tiêu đề là ý đúng: không đóng dấu Chưa đúng */
const Y_DUNG='4.06/3 10.10/3 10.18/3 10.30/3 9.12b/4'.split(' ');
const san=c=>{const [ic,tn,dn]=c.i[0],lam=/^(warning|cross)$/.test(ic)&&!Y_DUNG.includes(ctx.ma+'/'+(ctx.q+1)),S=ctx.cau||[c.x],n=Math.max(1,S.length),v=mon(c.vt?.[0]||ic,tn);
  nen(7.6,5.6,-2,nenNhat);v.scale.setScalar(v.phang?v.vua(4.4,3.2,3.4):v.vua(3.6,2.7,3));v.position.set(0,.24,v.phang?.75:.1);const h=cham(dat(grp(at(cyl(2.1,2.25,.24,DIA,80),0,.12,0),(()=>{const r=ring(2.14,.032,lam?C.coral:C.sun);r.rotation.x=Math.PI/2;return at(r,0,.25,0)})(),v),0,-2.45),0,tn),s0=v.scale.x;
  const ten=k.toGiay(7.2,1.25),dnh=k.toGiay(7.2,2.35);let mo=0;const veTen=()=>ten.ve((q,W,H)=>{q.fillStyle=lam?(mo?DO:'#fff'):SANG;q.fillRect(0,0,W,H);viet(q,tn,W*.04,H*.05,W*(lam&&mo?.66:.92),H*.9,H*.44,{dam:800,can:'center'});if(lam&&mo)dongDau(q,W*.85,H*.5,'Chưa đúng',H*.24,HONG)}),veDn=()=>dnh.ve((q,W,H)=>{q.fillStyle=mo?(lam?XANH:TRANG):'#eef3f0';q.fillRect(0,0,W,H);if(mo)viet(q,dn,W*.06,H*.06,W*.88,H*.88,H*.2,{can:'center'});else viet(q,'?',0,0,W,H,H*.6,{dam:800,can:'center',mau:'#b9c9c2'})});veTen();veDn();cham(dat(ten,0,1.55),0);cham(dat(dnh,0,3.5),n-1);
  const nk=[them(g,-3,-.55,{s:1.5,ry:.5,kd:'nghi'}),them(g+1,3,-.55,{s:1.5,ry:-.5})],m=them('meo',1.75,.35,{s:1.15,ry:-.3});let on=-1;
  return{n,the:i=>[tho(tn),S[i]],buoc:async i=>{on=i;mo=+(i>=n-1);veTen();veDn();nk.forEach(x=>x.kd=mo?'mung':'nghi');m.den(mo?1.2:1.75,.35,{cao:.5,ms:420,sau:mo?'mung':0});K.hieu(mo?'dung':'buoc');if(mo&&!K.calm)await tween(420,q=>dnh.scale.set(back(q),1,1))},
   tick:(t,dt)=>{v.rotation.y=v.phang?0:Math.sin(t*.8)*.4;v.scale.setScalar(v.scale.x+(s0*(on>=0?1.06:1)-v.scale.x)*em(dt,6));chay(v,t,on>=0)}}};

/* ---------- ba cảnh của riêng bài học: mở đầu, ghi nhớ, tự kiểm tra ---------- */
const mo=c=>{const it=c.i,n=it.length,w=7.3/Math.max(n,2),X=i=>(i-(n-1)/2)*w;nen(7.6,4.9,-2.35,nenNhat);
  const P=it.map(([ic,ten],i)=>{const v=mon(c.vt?.[i]||ic,ten);v.scale.setScalar(v.phang?v.vua(w*.96,2.1,2.2):v.vua(w*.8,1.95,1.9));v.position.y=.2;cham(dat(grp(at(cyl(Math.min(1.12,w*.45),Math.min(1.2,w*.49),.2,DIA,56),0,.1,0),v),X(i),-3.05),0,ten);dat(nhan(w*.94,.92,null,ten,{co:.29,can:'center'}),X(i),-.92);return v});
  const bn=k.toGiay(7.2,1.9,TRANG).ve((q,W,H)=>{q.fillStyle=TRANG;q.fillRect(0,0,W,H);viet(q,c.h,W*.05,H*.08,W*.9,H*.84,H*.26,{dam:800,can:'center'})});dat(bn,0,3.55);
  const h=[them(g,-1.7,1.55,{s:1.75,kd:'nghi',ry:.25}),them(g+1,1.7,1.55,{s:1.75,kd:'nghi',ry:-.25})],m=them('meo',0,1.75,{s:1.45}),hoi=vat('question');hoi.scale.setScalar(.5);dat(hoi,0,1.35,1.75);
  return{n:1,h,m,the:()=>[tho(c.h),c.loi||''],buoc:async()=>{},vui:()=>{h.forEach(x=>x.kd=x.nghi='mung');m.den(0,1.75,{cao:.7,sau:'mung'})},tick:(t,dt)=>{P.forEach((v,i)=>{v.rotation.y=v.phang?0:Math.sin(t*.9+i)*.35;chay(v,t,1)});hoi.position.y=Math.sin(t*2)*.1;hoi.rotation.y=Math.sin(t)*.5}}};
const nho=r=>{const n=r.length,d=Math.min(1.55,5.4/n),cao=n>3?1.25:1.5,z0=-4.35+1.35;nen(7.6,9.4,-.12,nenNhat);dat(k.toGiay(7.1,1.05,MUC).ve((q,W,H)=>{q.fillStyle=MUC;q.fillRect(0,0,W,H);viet(q,'Ghi nhớ',0,0,W,H,H*.5,{dam:800,can:'center',mau:'#fff'})}),0,-4.1);
  const P=r.map((x,i)=>{const p=nhan(7.1,d*.88,i+1,x,{co:.42});dat(p,0,z0+d*(i+.5));return p}),m=them('meo',0,3.95,{s:cao*.9}),h=[them(g,-2.4,3.9,{s:cao}),them(g+1,2.4,3.9,{s:cao})];
  return{n,the:i=>[tho(r[i]),''],buoc:async i=>{P.forEach((p,j)=>p.tt(j===i?1:j<i?2:0));K.hieu('buoc');if(i===n-1){[m,...h].forEach(x=>x.kd=x.nghi='mung')}},tick(){}}};
const hoi=([ch,op,da],sai)=>{const n=op.length,d=Math.min(1.55,5.6/n),z0=-1.55,CH=['#3f7fc4','#c96a12','#8562c0','#2a9290'];nen(7.6,9.4,-.12,nenNhat);
  dat(k.toGiay(7.1,2.5).ve((q,W,H)=>{q.fillStyle=TRANG;q.fillRect(0,0,W,H);viet(q,ch,W*.05,H*.08,W*.9,H*.84,H*.19,{dam:800,can:'center'})}),0,-3.35);
  const P=op.map((o,i)=>{const p=k.toGiay(6.9,d*.86),z=z0+d*(i+.5);p.to=mau=>p.ve((q,W,H)=>{const r=H*.33;q.fillStyle=mau||TRANG;q.fillRect(0,0,W,H);tron(q,W*.03+r,H/2,r,mau?(i===da?DAM:HONG):CH[i]);if(mau)dauTich(q,W*.03+r,H/2,r*.72,'#fff',i===da);else viet(q,'ABCD'[i],W*.03,H/2-r,r*2,r*2,r*1.1,{dam:800,can:'center',mau:'#fff'});viet(q,o,W*.05+r*2,H*.06,W*.92-r*2,H*.88,H*.3,{dam:600})});p.userData.click=()=>ctx.tl(i);p.userData.ten=['Chọn '+'ABCD'[i]];dat(p,0,z);p.to(sai.includes(i)?(i===da?XANH:DO):0);return{p,z}}),m=them('meo',2.9,4.05,{s:1.35}),h=them(g+2,-2.9,4.05,{s:1.5,kd:'nghi'});
  return{n:1,the:()=>[tho(ch),'Chọn một đáp án trên mô hình hoặc ở trang bên trái.'],buoc:async()=>{},cham:i=>{const ok=i===da;P[i].p.to(ok?XANH:DO);h.kd=h.nghi=ok?'mung':'nghi';m.den(2.9,P[i].z,{y:.03,sau:ok?'mung':'buon'})},tick(){}}};

return{f:tram,t:tram,n:tram,c:ke,s:doi,k:san,mo,nho,hoi,tick0,mon,nhan,them,viet,tieuDe,nen,dat,cham,nenNhat,...window.CANH_MAY?.({K,DV,s,k,ctx,D,mon,nhan,them,viet,tieuDe,nen,dat,cham,nenNhat,tron,dauTich,dongDau,tho,duong,chay,L})}}};
