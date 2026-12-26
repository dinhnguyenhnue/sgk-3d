/* Tiểu cảnh cho trang phải của sách hai trang.
   CANH['tên'] = k => ({st, ve(), nut:[{id, ten, buoc:()=>[[dòng đậm, dòng thường, async ()=>…]]}], tick?(t,dt)})
   k là bộ đồ nghề của một cảnh (xem hàm bo). Toạ độ trong cảnh: x từ -3,8 tới 3,8; z từ -4,7 (xa) tới 3,6 (gần người xem); cao tới khoảng 2. */
window.CANH=window.CANH||{};
window.BO_CANH=(K,DV,TD)=>{
const {T,C,box,cyl,ball,cone,rod,ring,grp,at,solid,khoi,label,lerp,ease,M,gm,em}=K,{TB,bang,vat,nguoi,meo}=DV,{viet,o_,day,dau45}=TB.kh;
const D=n=>[...Array(n).keys()],MUC='#17302a';
/* màu có nghĩa, giống nhau ở mọi trang */
const MAU={gui:'#c96a12',nhan:'#23875a',bo:'#6f8087',hong:'#c5372a',cho:'#3f7fc4',nguyen:'#3f7fc4',thuc:'#2a9290',xau:'#dda327',logic:'#8562c0',nen:'#f8faf9'};
const canv=(w,h,q=220)=>{const c=document.createElement('canvas');c.width=Math.round(w*q);c.height=Math.round(h*q);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{c,g:c.getContext('2d'),t}};
const mat2=(t,w,h)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.rotation.x=-Math.PI/2;return p};

/* tờ giấy nằm trên trang, vẽ được: .ve((g,w,h)=>…) */
const toGiay=(w,d,nen='#fffef8')=>{const {c,g,t}=canv(w,d),o=grp(at(box(w,.028,d,nen),0,.014,0),at(mat2(t,w,d),0,.031,0));o.ve=f=>{g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height);t.needsUpdate=true;return o};return o};
/* bảng trên giấy: cot = [[tên cột, phần rộng, canh]]; .hang(i,[…]), .sang(i,màu), .dau(chữ) đóng dấu lên bảng */
const bangGiay=(w,d,ten,cot,n)=>{const o=toGiay(w,d),R=D(n).map(()=>[]),S={},tong=cot.reduce((a,c)=>a+c[1],0);let dau='';
  const ve=()=>o.ve((g,W,H)=>{const le=W*.045,h=H/(n+(ten?2.35:1.3)),X=[];let x=le;cot.forEach(c=>{X.push(x);x+=(W-le*2)*c[1]/tong});const dy=ten?h*1.15:0;
    if(ten)viet(g,ten,le,h*.72,h*.5,'#17302a','left','800');cot.forEach(([t],j)=>viet(g,t,X[j],dy+h*.5,h*.4,'#52665f','left','600'));g.fillStyle='#17302a';g.fillRect(le,dy+h*.92,W-le*2,3);
    R.forEach((r,i)=>{const y=dy+h*(i+1);if(S[i]){g.fillStyle=S[i];g.fillRect(le*.5,y+h*.03,W-le,h*.94)}r.forEach((t,j)=>{let z=h*.5;const rong=(W-le*2)*cot[j][1]/tong-8;g.font=`600 ${z}px Inter`;while(z>14&&g.measureText(t).width>rong){z*=.95;g.font=`600 ${z}px Inter`}viet(g,String(t),X[j],y+h*.52,z,'#17302a','left',j?'600':'700')});g.fillStyle='#cfdcd6';g.fillRect(le,y+h*.97,W-le*2,2)});
    if(dau){g.fillStyle='#fffef8d8';g.fillRect(0,dy,W,H);g.save();g.translate(W/2,dy+(H-dy)/2);g.rotate(-.09);g.strokeStyle='#c93a2b';g.lineWidth=7;g.font=`800 ${h*.62}px Inter`;const r=g.measureText(dau).width+h*.8;g.strokeRect(-r/2,-h*.62,r,h*1.24);viet(g,dau,0,h*.03,h*.62,'#c93a2b','center','800');g.restore()}});
  o.hang=(i,r)=>{R[i]=r;ve();return o};o.sang=(i,c)=>{if(i==null)for(const x in S)delete S[x];else S[i]=c;ve();return o};o.dau=t=>{dau=t||'';ve();return o};ve();return o};
/* phong bì: mặt trên ghi nơi nhận, cạnh và con tem mang màu trạng thái */
const phongBi=(chu,mau=MAU.gui)=>{const w=.78,d=.54,{c,g,t}=canv(w,d,260),b=box(w,.1,d,mau),o=grp(at(b,0,.05,0),at(mat2(t,w,d),0,.106,0));let a=chu,m=mau;
  const ve=()=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);o_(g,W*.045,H*.065,W*.91,H*.87,12,'#fffdf4');g.strokeStyle='#c9c2ab';g.lineWidth=4;g.beginPath();g.moveTo(W*.05,H*.08);g.lineTo(W/2,H*.44);g.lineTo(W*.95,H*.08);g.stroke();o_(g,W*.75,H*.13,W*.15,H*.24,5,m);viet(g,a,W/2,H*.68,H*.36,MUC,'center','800');t.needsUpdate=true};
  o.set=x=>{a=x;ve();return o};o.mau=x=>{m=x;b.material=gm(x);ve();return o};ve();return o};
/* chớp nổ: hai khung va nhau, dữ liệu hỏng */
const saoNo=(chu='')=>{const s=new T.Shape(),n=11;D(n*2).forEach(i=>{const a=i*Math.PI/n,r=i%2?.42:.78;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)});const m=M(new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),MAU.hong),v=M(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),'#ffd35c');v.scale.set(.66,.66,1);
  const o=grp(m,v);if(chu)o.add(at(label(chu,.42,MUC,'800 84px Inter'),0,0,.1));o.rotation.x=-.75;return o};

/* ---------- bộ đồ nghề của một cảnh ---------- */
const bo=s=>{const nguois=[],songs=[],theo={},may=s.may,tw=may.tw;
  const k={nen:'#'+new T.Color(s.color).lerp(new T.Color('#2d4a63'),.16).getHexString(),nhat:'#'+new T.Color(s.color).lerp(new T.Color('#ffffff'),.62).getHexString(),may,TD,K,DV,TB,T,C,D,MAU,MUC,box,cyl,ball,cone,rod,ring,grp,at,khoi,label,bang,vat,lerp,ease,em,M,gm,toGiay,bangGiay,phongBi,saoNo,viet,o_,tw,solid,nguois,songs,theo,
    /* đặt một món lên trang; có tên thì chạm vào sẽ hiện tên và nhiệm vụ */
    dat(o,x=0,z=0,{y=0,ry=0,s:co=1,ten,viec,id}={}){solid(o,x,z,y);if(ry)o.rotation.y=ry;if(co!==1)o.scale.multiplyScalar(co);if(ten)k.ten(o,ten,viec,id);o.traverse(m=>m.song&&songs.push(m.song));return o},
    ten(o,ten,viec,id){o.userData.ten=[ten,viec];o.userData.s0=o.scale.x;if(id)theo[id]=o;return o},
    /* tấm nền gom các món thành một cảnh */
    ban(w=7.4,d=7.1,z=-1.2,mau=k.nen){const p=new T.Shape(),x=w/2,y=d/2,r=.22;p.moveTo(-x+r,-y);p.lineTo(x-r,-y);p.quadraticCurveTo(x,-y,x,-y+r);p.lineTo(x,y-r);p.quadraticCurveTo(x,y,x-r,y);p.lineTo(-x+r,y);p.quadraticCurveTo(-x,y,-x,y-r);p.lineTo(-x,-y+r);p.quadraticCurveTo(-x,-y,-x+r,-y);
      const m=M(new T.ExtrudeGeometry(p,{depth:.05,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),mau);m.rotation.x=-Math.PI/2;solid(m,0,z,-.045);return m},
    nguoi(kieu,x,z,{ry=0,s:co=1,ten,viec,id,y=0}={}){const o=kieu==='meo'?meo():nguoi(kieu);k.dat(o,x,z,{ry,s:co,ten,viec,id,y});o.kd=o.nghi='dung';o.le=nguois.length*1.3;nguois.push(o);return o},
    phang(t,co,x,z,mau=MUC,dam=600){const l=label(t,co*1.45,mau,`${dam} 84px Inter`);l.rotation.x=-Math.PI/2;solid(l,x,z,.02);return l},
    /* biển nhỏ đứng trên trang */
    bien(t,x,z,{w=1.5,h=.42,mau='#fff',muc=MUC,y=0,co=.27}={}){const b=bang(t,w,h,{bg:mau,muc,co,font:'800 Inter'});solid(b,x,z,y);b.rotation.x=-.32;return b},
    /* cáp mạng: cắm vào cổng ở (x, y, z) mặt +z rồi nằm trên trang qua các điểm P. .duong là đường đi, .dau là đầu cắm */
    cap(x,y,z,P,mau,q=1){const d=day([[x,y,z+.16*q],[x,y*.55,z+.27*q],[x,.03,z+.36*q],...P.map(p=>[p[0],.03,p[1]])],mau,.021*Math.max(.8,q));solid(d);d.dau=dau45(mau,q);solid(d.dau,x,z+.045*q,y);d.dai=d.duong.getLength();return d},
    /* cho vật chạy dọc dây; nguoc=1 thì đi từ cuối về đầu */
    chay(o,d,{nguoc=0,ms=300+d.dai*165,cao=.05,tu=0,toi=1}={}){o.visible=true;const p=new T.Vector3();return tw(ms,q=>{const e=tu+(toi-tu)*ease(q);d.duong.getPointAt(Math.min(1,Math.max(0,nguoc?1-e:e)),p);o.position.set(p.x,p.y+cao,p.z)})},
    bay(o,x,y,z,ms=520,cao=.7){const a=o.position.clone();o.visible=true;return tw(ms,q=>{const e=ease(q);o.position.set(lerp(a.x,x,e),lerp(a.y,y,e)+Math.sin(e*Math.PI)*cao,lerp(a.z,z,e))})},
    cho:ms=>tw(ms,()=>{}),
    /* hiện chớp nổ rồi tắt */
    async no(o,x,y,z,giu=700){o.position.set(x,y,z);o.visible=true;await tw(260,q=>o.scale.setScalar(Math.max(.001,K.back(q))));await tw(giu,()=>{});await tw(200,q=>o.scale.setScalar(Math.max(.001,1-q)));o.visible=false},
    /* bong bóng thoại trên đầu nhân vật */
    noi(o,t,w=1.9,h=.62){if(!o.bong){o.bong=bang('',w,h,{bg:'#fff',co:.24});const x=o.getWorldPosition(new T.Vector3());solid(o.bong,0,0,0);o.bong.rotation.x=-.45}const p=o.parent.position,q=o.position;o.bong.position.set(p.x+q.x,p.y-.18+q.y+1.35*o.scale.x,p.z+q.z);o.bong.visible=!!t;if(t)o.bong.set(t)}};
  return k};
const nhun=o=>{const u=o.userData,a=u.s0||o.scale.x,m=u.nh=(u.nh||0)+1;K.tween(420,q=>{if(u.nh===m)o.scale.setScalar(a*(1+Math.sin(q*Math.PI)*.13))})};

/* chạm vào một món có tên: món nhún lên, thẻ hiện tên và nhiệm vụ */
const gan=(s,k)=>{s.k=k;s.chiVat=id=>k.theo[id]&&s.chamVat(k.theo[id]);
  s.chamVat=o=>{const [a,b]=o.userData.ten,m=s.may;nhun(o);K.hieu('chon');const chu=typeof b==='function'?b():b;if(m.dang>=0&&!m.het){if(!m.cho)m.tam();TD.datThe(a,chu,s,m.buoc)}else TD.datThe(a,chu)}};
return Object.assign((s,ten)=>{const k=bo(s),c=(typeof ten==='function'?ten:CANH[ten])(k);gan(s,k);
  s.tick=(t,dt)=>{k.nguois.forEach(o=>o.cham(t+o.le,o.kd));k.songs.forEach(f=>f(t));c.tick?.(t,dt)};
  return c},{bo,gan})};

/* ================= MẠNG ================= */
/* bốn máy cắm vào một hộp nối; đổi hub thành switch mà không động tới máy và cáp */
CANH.hub=k=>{
 const {D,MAU,TB,C,grp,at,ball,tw,ease,lerp,gm}=k,TEN='ABCD',BAN=['An','Bình','Chi','Dũng'],CONG=[1,8,2,7],DAY=['#d9573a','#3f7fc4','#3f9a5c','#8a5fc0'];
 const st={sw:0,hoc:[1,1,1,1],cam:1,phieu:[['','',''],['','','']]};
 k.ban();k.phang('Mạng cục bộ của phòng Tin học',.25,0,2.1);
 const VT=[[-2.25,-3.3,1],[2.25,-3.3,-1],[-2.25,.75,1],[2.25,.75,-1]];
 const may=VT.map(([x,z,d],i)=>{const m=TB.tramMay('Máy '+TEN[i],d);return k.dat(m,x,z,{s:1.24,id:TEN[i],ten:'Máy '+TEN[i],viec:()=>`Máy của ${BAN[i]}, cắm vào cổng ${CONG[i]}. Địa chỉ MAC tận cùng là 0${TEN[i]}.`})});
 const ban=VT.map(([x,z,d],i)=>k.nguoi(i,-d*3.33,z+.12,{s:.92,ry:d*.35,ten:BAN[i],viec:`Người dùng máy ${TEN[i]}.`}));
 /* hộp nối: hub và switch đặt cùng một chỗ, bốn đèn cổng dùng chung */
 const X=i=>(-.245+i*.1)*1.6,O=[0,7,1,6],zh=-1.25,zc=zh+.376,yc=.16;
 const hop=[TB.boChiaMang('HUB 8 CỔNG','#7d6a4c','100 Mbps'),TB.boChiaMang('SWITCH 8 CỔNG','#3b5f86','1000 Mbps')].map((g,i)=>k.dat(g,0,zh,{s:1.6,id:i?'switch':'hub',ten:i?'Switch':'Hub',viec:i?'Đọc địa chỉ trên khung rồi chuyển ra đúng một cổng.':'Nhận khung ở một cổng rồi phát ra mọi cổng còn lại.'}));
 const bien=k.bien('Hub',0,zh-.62,{w:1.35,y:.02}),den=O.map(c=>{const b=ball(.05,'#9fb0a9');k.dat(b,X(c),zc-.02,{y:.33});return b});
 const DD=[[[X(0),-.36],[-.98,-.36],[-.98,-3.92],[-1.33,-3.92],[-1.33,-3.8]],[[X(7),-.36],[.98,-.36],[.98,-3.92],[1.33,-3.92],[1.33,-3.8]],[[X(1),-.14],[-1.33,-.14],[-1.33,.25]],[[X(6),-.14],[1.33,-.14],[1.33,.25]]];
 const cap=DD.map((P,i)=>k.cap(X(O[i]),yc,zc,P,DAY[i],1.15));cap.forEach((d,i)=>k.ten(d,'Cáp mạng của máy '+TEN[i],`Nối máy ${TEN[i]} với cổng ${CONG[i]} của hộp nối.`));
 const goi=D(4).map(()=>k.dat(k.phongBi('')));const no=k.dat(k.saoNo('Va!')),mat_=k.dat(k.saoNo('Mất'));
 /* giấy tờ phía trước */
 const mac=k.dat(k.bangGiay(3.62,2.3,'Bảng địa chỉ của switch',[['Cổng',.75],['Máy',.75],['Địa chỉ MAC',2.3]],4),-1.89,3.72,{id:'mac',ten:'Bảng địa chỉ MAC',viec:'Switch ghi ở đây: máy nào đang ở cổng nào.'});
 const phieu=k.dat(k.bangGiay(3.62,2.3,'Phiếu đếm lần chạy gần nhất',[['',1.75],['Hub',.8],['Switch',.9]],3),1.89,3.72,{id:'phieu',ten:'Phiếu đếm',viec:'So số bản sao, số máy nhận thừa và số lần va nhau.'});
 const HANG=[0,2,3,1]; // thứ tự ghi trong bảng theo số cổng: A, C, D, B
 const veBang=()=>{HANG.forEach((i,r)=>mac.hang(r,st.hoc[i]?[CONG[i],TEN[i],'00-00-5E-00-53-0'+TEN[i]]:[CONG[i],'?','chưa biết']));mac.sang().dau(st.sw?'':'Hub không có bảng này')};
 const vePhieu=()=>['Bản sao phát ra','Máy nhận thừa','Số lần va nhau'].forEach((t,i)=>phieu.hang(i,[t,st.phieu[0][i],st.phieu[1][i]]));
 const ghi=(i,t,m)=>may[i].ghi(t,m);
 const ve=()=>{hop.forEach((g,i)=>{g.visible=i===st.sw;g.position.set(0,0,0)});bien.set(st.sw?'Switch':'Hub');goi.forEach(b=>{b.visible=false;b.rotation.set(0,0,0);b.scale.setScalar(1)});no.visible=mat_.visible=false;den.forEach((b,i)=>b.material=gm(i===2&&!st.cam?'#9fb0a9':MAU.nhan));
  D(4).forEach(i=>{const mat=i===2&&!st.cam;ghi(i,mat?'Mất kết nối':'Sẵn sàng',mat?MAU.hong:undefined);ban[i].kd=mat?'nghi':'dung'});cap[2].dau.position.z=cap[2].position.z=st.cam?0:.34;cap[2].material=k.gm(st.cam?DAY[2]:'#b9c4bf');veBang();vePhieu()};
 const dem=(b,t,v)=>{st.phieu[st.sw]=[b,t,v];vePhieu()};
 const song=i=>i!==2||st.cam;
 /* máy tu gửi khung cho máy den. Trả số bản đã phát */
 const toi=async(tu,den_,o)=>{o.set('Tới '+TEN[den_]).mau(MAU.gui);ghi(tu,'Gửi cho '+TEN[den_],MAU.gui);ban[tu].kd='dung';den[tu].material=gm('#f6bd35');await k.chay(o,cap[tu],{nguoc:1});den[tu].material=gm(MAU.nhan)};
 const nhanTin=(i,den_,tu)=>{if(i===den_){ghi(i,'Đã nhận bài',MAU.nhan);ban[i].kd='mung'}else{ghi(i,'Bỏ qua',MAU.bo);ban[i].kd='nghi'}};
 const raCong=async(L,den_,tu,dau=0)=>{L.forEach((_,j)=>{const g=goi[dau+j];g.set('Tới '+TEN[den_]).mau(MAU.gui);g.position.copy(goi[dau].position)});await Promise.all(L.map(async(i,j)=>{const g=goi[dau+j],[x,z]=VT[i];await k.chay(g,cap[i],{toi:.9});g.mau(i===den_?MAU.nhan:MAU.bo);await k.bay(g,x,.02,z+1.02,460,.9);nhanTin(i,den_,tu)}))};
 const khac=tu=>D(4).filter(i=>i!==tu&&song(i));
 const thay=async m=>{const a=hop[1-m],b=hop[m];if(st.sw===m)return;await tw(420,q=>a.position.z=-ease(q)*.7);await tw(480,q=>{a.position.y=ease(q)*1.9;a.position.x=ease(q)*(m?-1.4:1.4);a.scale.setScalar(1.6*(1-q*.9))});a.visible=false;a.scale.setScalar(1.6);
  st.sw=m;b.visible=true;b.position.set(0,1.9,-.7);await tw(480,q=>b.position.y=1.9*(1-ease(q)));await tw(360,q=>b.position.z=-.7*(1-ease(q)));bien.set(m?'Switch':'Hub');veBang();K_('tha')};
 const K_=x=>k.K.hieu(x);
 return{st,ve,nut:[
  {id:'gui',ten:'A gửi cho C',buoc:()=>{const hub=!st.sw,L=khac(0),mat=!st.cam;if(st.sw&&!st.hoc[2])st.hoc[2]=0;return[
    ['Khung dữ liệu rời máy A','Trên khung ghi địa chỉ MAC của máy gửi A và máy nhận C.',()=>toi(0,2,goi[0])],
    hub?['Hub chép ra mọi cổng còn lại','Hub không đọc địa chỉ, có mấy cổng thì phát ra bấy nhiêu bản.',()=>raCong(L,2,0)]:mat?['Switch không thấy C ở cổng 2','Đèn cổng 2 đang tắt nên khung không đi tiếp được.',async()=>{goi[0].mau(MAU.hong);await k.no(mat_,goi[0].position.x,.6,goi[0].position.z+.2,500);goi[0].visible=false}]:['Switch tra bảng: C ở cổng 2','Dòng của máy C sáng lên, các dòng khác không cần xem.',async()=>{mac.sang(1,'#ffe08a');await k.cho(700)}],
    ...(hub||mat?[]:[['Khung đi thẳng tới máy C','B và D không nhận gì, đường của hai máy vẫn rảnh.',()=>raCong([2],2,0)]]),
    mat?['Bài không tới được máy C','C đang bị rút cáp. Hãy cắm lại rồi gửi lần nữa.',async()=>{ghi(0,'Không gửi được',MAU.hong);ban[0].kd='nghi';dem(hub?L.length:0,hub?L.length:0,0);goi.forEach(g=>g.visible=false)}]:hub?['Chỉ C cần, nhưng B và D cũng nhận','Ba bản sao, hai bản thừa. Đổi sang switch rồi gửi lại để so.',async()=>{dem(3,2,0);phieu.sang(1,'#ffd9cf')}]:['Một bản sao, không thừa bản nào','Phiếu đếm ghi lại để em so với hub.',async()=>{dem(1,0,0);phieu.sang(1,'#cdeedd')}]]}},
  {id:'cung',ten:'A và B cùng gửi',buoc:()=>st.sw?[
    ['A và B bấm gửi cùng lúc','A gửi cho C, B gửi cho D.',()=>Promise.all([toi(0,2,goi[0]),toi(1,3,goi[1])])],
    ['Switch mở hai đường riêng','Khung của A ra cổng 2, khung của B ra cổng 7.',async()=>{mac.sang(1,'#ffe08a').sang(2,'#ffe08a');await Promise.all([st.cam&&raCong([2],2,0,0),raCong([3],3,1,1)])}],
    ['Cả hai bài tới nơi cùng lúc','Không va nhau nên không phải gửi lại.',async()=>dem(2,0,0)]]:[
    ['A và B bấm gửi cùng lúc','Hai khung cùng chạy về phía hub.',()=>Promise.all([toi(0,2,goi[0]),toi(1,3,goi[1])])],
    ['Hai khung va nhau trong hub','Hub chỉ là một đường chung, mỗi lúc chở được một khung.',async()=>{[0,1].forEach(i=>{goi[i].mau(MAU.hong);ghi(i,'Khung hỏng',MAU.hong);ban[i].kd='nghi'});K_('sai');await k.no(no,0,.62,-.45,650);goi.forEach(g=>g.visible=false)}],
    ['Mỗi máy chờ một khoảng ngẫu nhiên','A chờ 2 nhịp, B chờ 5 nhịp, nên lần này không va nữa.',async()=>{for(let i=5;i>=0;i--){ghi(0,i>3?`Chờ ${i-3} nhịp`:'Gửi được rồi',i>3?MAU.cho:MAU.gui);ghi(1,i?`Chờ ${i} nhịp`:'Gửi được rồi',i?MAU.cho:MAU.gui);await k.cho(330)}}],
    ['A gửi lại trước, rồi tới B','Cả hai bài đều tới nơi nhưng tốn thêm thời gian.',async()=>{const L=khac(0);await toi(0,2,goi[0]);await raCong(L,2,0);goi.forEach(g=>g.visible=false);await toi(1,3,goi[0]);await raCong(khac(1),3,1);dem(L.length+khac(1).length,L.length+khac(1).length-2,1);phieu.sang(2,'#ffd9cf')}]]},
  {id:'doi',ten:()=>st.sw?'Thay bằng hub':'Thay bằng switch',buoc:()=>{const m=1-st.sw;return[[m?'Rút hub ra, giữ nguyên máy và cáp':'Rút switch ra, lắp lại hub','Chỉ thay một món thì mới biết khác biệt do đâu.',()=>thay(m)],
    m?['Switch có bảng địa chỉ của riêng nó','Bảng ghi máy nào ở cổng nào. Giờ gửi lại xem khác gì.',async()=>{mac.sang(0,'#dff1e6').sang(1,'#dff1e6').sang(2,'#dff1e6').sang(3,'#dff1e6')}]:['Hub không ghi nhớ gì','Khung nào tới nó cũng phát ra mọi cổng.',async()=>{}]]}},
  {id:'moi',ten:'Switch mới cắm điện',buoc:()=>[
    ['Switch vừa bật, bảng còn trống','Nó chưa biết máy nào cắm ở cổng nào.',async()=>{st.hoc=[0,0,0,0];await thay(1);veBang()}],
    ['A gửi cho C, switch ghi lại A','Khung vào từ cổng 1 nên máy A ở cổng 1.',async()=>{await toi(0,2,goi[0]);st.hoc[0]=1;veBang();mac.sang(0,'#ffe08a')}],
    ['Chưa biết C nên phát ra mọi cổng','Riêng lần đầu này switch đành làm giống hub.',async()=>{const L=khac(0);await raCong(L,2,0);dem(L.length,L.length-1,0)}],
    st.cam?['C trả lời, switch ghi tiếp C','Từ giờ A và C gửi thẳng cho nhau, không phiền ai nữa.',async()=>{goi.forEach(g=>g.visible=false);await toi(2,0,goi[0]);st.hoc[2]=1;veBang();mac.sang(1,'#ffe08a');await raCong([0],0,2)}]:['C không trả lời vì cáp đang rút','Switch vẫn chưa biết C ở đâu.',async()=>ghi(0,'Không gửi được',MAU.hong)]]},
  {id:'rut',ten:()=>st.cam?'Rút cáp máy C':'Cắm lại cáp máy C',buoc:()=>st.cam?[
    ['Cáp của C rời khỏi cổng 2','Đèn cổng tắt ngay, máy C báo mất kết nối.',async()=>{K_('nhac_len');await tw(420,q=>cap[2].dau.position.z=cap[2].position.z=.34*ease(q));st.cam=0;ve()}],
    ['A gửi cho C mà không ai trả lời','Khung tới hộp nối rồi mất ở cổng trống.',async()=>{await toi(0,2,goi[0]);goi[0].mau(MAU.hong);K_('sai');await k.no(mat_,X(1),.55,-.47,600);goi[0].visible=false;ghi(0,'Không gửi được',MAU.hong);ban[0].kd='nghi'}],
    ['Mất mạng thì xem đèn cổng trước','Đèn tắt là cáp lỏng, cáp đứt hoặc máy đang tắt.',async()=>{for(let i=0;i<3;i++){den[2].material=gm(MAU.hong);await k.cho(230);den[2].material=gm('#9fb0a9');await k.cho(180)}}]]:[
    ['Cắm lại, đèn cổng 2 sáng lên','C trở lại mạng, gửi và nhận được ngay.',async()=>{await tw(420,q=>cap[2].dau.position.z=cap[2].position.z=.34*(1-ease(q)));st.cam=1;K_('tha');ve();ban[2].kd='mung'}]]}]}};
