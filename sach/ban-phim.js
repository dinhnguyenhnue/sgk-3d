/* Bàn phím và hai bàn tay: phím mang màu của ngón phụ trách, ngón vươn tới phím cần gõ rồi về hàng cơ sở.
   BAN_PHIM(B, c): c.lay = rows (sáng cả hàng) | dat (đặt từng ngón) | hands (gõ phím) | bumps (gờ nổi); mục = [_, nhãn, {k phím, r các hàng, n về hàng cơ sở, x đặt sai, mot một tay}] */
window.BAN_PHIM=(B,c)=>{
const {K,DV,k,ctx,D,them,viet,nen,dat,nenNhat}=B,{T,C,M,gm,box,ball,cyl,rod,khoi,grp,at,lerp,ease,em,tween}=K,MUC='#17302a',N=c.i.length;
const HP=['1234567890','QWERTYUIOP','ASDFGHJKL;','ZXCVBNM,./'],NG=[0,1,2,3,3,4,4,5,6,7],MN=['#ef9a96','#f3b868','#f4d768','#8fd09a','#79c9cf','#93aeea','#b69ce4','#e4a0ca'],P={},PZ=.76,ZB=-2.55,X=(r,j)=>-3.12+j*.665+[0,.2,.32,.5][r],Z=r=>ZB+r*PZ;
nen(7.6,4.55,ZB+1.5*PZ+.36,'#c5d6ce');
HP.forEach((h,r)=>[...h].forEach((t,j)=>{const p=khoi(.6,.26,.68,MN[NG[j]],t,{tren:1,co:.5,muc:MUC,font:'700 Inter'});if('FJ'.includes(t))p.add(at(box(.22,.035,.045,MUC),0,.27,.22));dat(p,X(r,j),Z(r));p.userData.ten=['Phím '+t,''];P[t]={p,r,ng:NG[j],m:MN[NG[j]],x:X(r,j),z:Z(r),y:0,on:0}}));
{const p=khoi(3.6,.26,.62,'#f7f4ea','phím cách',{tren:1,co:.4,muc:MUC});dat(p,.05,Z(4)-.05);P['Phím cách']={p,r:4,ng:8,m:'#f7f4ea',x:.05,z:Z(4)-.05,y:0,on:0}}
/* dải chữ phía trên: chữ mẫu hoặc tên việc đang làm */
const man=k.toGiay(7.1,1.05);let mau=c.mau||'',vt=-1;man.ghi=(t,s=TRANG_)=>man.ve((g,W,H)=>{g.fillStyle=s;g.fillRect(0,0,W,H);viet(g,t,W*.03,H*.05,W*.94,H*.9,H*.44,{dam:800,can:'center'})});const TRANG_='#fffef8';man.ghi(mau||c.h);dat(man,0,-4.05);
const veMau=()=>man.ve((g,W,H)=>{g.fillStyle=TRANG_;g.fillRect(0,0,W,H);const z=H*.56;g.font=`700 ${z}px ui-monospace,Consolas,monospace`;g.textBaseline='middle';const r=g.measureText('m').width,x0=(W-r*mau.length)/2;[...mau].forEach((t,i)=>{if(i===vt){g.fillStyle='#ffd968';g.fillRect(x0+i*r-3,H*.14,r+6,H*.72)}g.fillStyle=i<vt?'#9db3aa':MUC;g.fillText(t,x0+i*r,H*.54)})});if(mau)veMau();
/* ----- tay: lòng bàn tay, bốn ngón, ngón cái. Mỗi ngón là hai đốt nối khớp gốc tới đầu ngón ----- */
const DA='#f0c6a0',CO=['A','S','D','F','J','K','L',';'],TAY=[-1,1].map((s,t)=>{const cx=t?1.62:-1.72,cz=1.62,g=grp();
  /* mu bàn tay thon dần về cổ tay, tay áo tròn */
  const mu=at(ball(.8,DA),0,.6,.16);mu.scale.set(1,.3,.74);const co=at(ball(.5,DA),0,.62,.62);co.scale.set(.86,.42,.9);const ao=cyl(.44,.48,1.05,['#3f7fc4','#d9573a'][t],40);ao.rotation.x=Math.PI/2;ao.position.set(0,.6,1.33);const vien=cyl(.5,.5,.16,'#ffffff',40);vien.rotation.x=Math.PI/2;vien.position.set(0,.6,.86);g.add(mu,co,ao,vien);dat(g,cx,cz);return{g,cx,cz,s}});
const ngon=CO.map((t,i)=>{const T_=TAY[+(i>3)],j=i%4,g=[T_.cx+(j-1.5)*.4,.64,T_.cz-.28+Math.abs(j-1.5)*.05],a=rod(.15,DA,[0,0,0],[0,0,1]),b=rod(.135,DA,[0,0,0],[0,0,1]),q=ball(.142,DA),o=ball(.152,DA),mg=at(box(.17,.05,.14,MN[i]),0,0,0),h=grp(a,b,q,o,mg);dat(h,0,0);const n={g,T_,i,a,b,q,o,mg,h,x:P[t].x,z:P[t].z+.12,y:.3,dx:P[t].x,dz:P[t].z+.12,dy:.62,nha:t};return n});
const cai=TAY.map((T_,t)=>{const a=rod(.17,DA,[0,0,0],[0,0,1]),o=ball(.17,DA),h=grp(a,o);dat(h,0,0);return{a,o,h,g:[T_.cx+(t?-.72:.72),.62,T_.cz+.12],x:t?.75:-.65,z:P['Phím cách'].z+.1,y:.5,dy:.5}});
const veNgon=()=>{ngon.forEach(n=>{const e=[n.x,n.y,n.z],m=[lerp(n.g[0],e[0],.52),Math.max(n.g[1],n.y)+.24,lerp(n.g[2],e[2],.52)];n.a.set(n.g,m);n.b.set(m,e);n.o.position.set(...m);n.q.position.set(...e);n.mg.position.set(e[0],e[1]+.125,e[2]-.02)});cai.forEach(n=>{const e=[n.x,n.y,n.z];n.a.set(n.g,e);n.o.position.set(...e)})};veNgon();
/* bảng màu: ngón nào giữ phím màu nào */
dat(k.toGiay(7.2,1.3).ve((g,W,H)=>{g.fillStyle=TRANG_;g.fillRect(0,0,W,H);['Tay trái','Tay phải'].forEach((t,s)=>{const x0=W*(.03+s*.49);viet(g,t,x0,H*.08,W*.44,H*.3,H*.21,{dam:800});(s?['trỏ','giữa','áp út','út']:['út','áp út','giữa','trỏ']).forEach((v,j)=>{const x=x0+j*W*.113;k.o_(g,x,H*.46,W*.106,H*.42,H*.09,MN[s*4+j]);viet(g,v,x,H*.46,W*.106,H*.42,H*.22,{dam:700,can:'center'})})})}),0,4.22);
const nk=[them('meo',3.2,2.75,{s:1.15,ry:-.5})];let on=-1,lac=0,dem=0;
const veNha=cao=>ngon.forEach(n=>{n.dx=P[n.nha].x;n.dz=P[n.nha].z+.12;n.dy=cao}),timNgon=t=>{const p=P[t];return p.ng<8?ngon[p.ng]:null};
const anTay=(co,sai=0)=>{ngon.forEach(n=>n.h.visible=!!co&&!(sai&&n.i>3));cai.forEach((n,t)=>n.h.visible=!!co&&!(sai&&t));TAY.forEach((t,i)=>t.g.visible=!!co&&!(sai&&i))};
if(c.lay==='rows')anTay(0);
const TENH=['Hàng phím số','Hàng phím trên','Hàng phím cơ sở','Hàng phím dưới','Hàng phím cách'];
return{huy:()=>{dem++},n:N,the:i=>[c.i[i][1],ctx.L[i]||''],buoc:async i=>{const o=c.i[i][2]||{},me=++dem;on=i;lac=0;for(const t in P)P[t].on=0;K.hieu(o.x?'sai':'go');nk.forEach(x=>x.kd=o.x?'nghi':'mung');if(!mau)man.ghi(c.i[i][1],o.x?'#fbd7cc':'#fffef8');
  if(o.r&&!o.x){for(const t in P)P[t].on=+o.r.includes(P[t].r);return}
  if(c.lay==='bumps'){anTay(1);veNha(.62);P.F.on=P.J.on=1;[ngon[3],ngon[4]].forEach(n=>n.dy=.36);return}
  if(o.x){anTay(1,o.mot);const r=o.r?.[0]??2;ngon.forEach((n,j)=>{n.dx=X(r,j<4?j:j+2);n.dz=Z(r)+.12;n.dy=.36});lac=1;return}
  if(mau){veNha(.5);if(i===0){vt=-1;veMau();return}for(let j=0;j<mau.length;j++){if(me!==dem)return;vt=j;veMau();const t=mau[j]===' '?'Phím cách':mau[j].toUpperCase(),n=timNgon(t);for(const x in P)P[x].on=+(x===t);if(n&&i===2){n.dx=P[t].x;n.dz=P[t].z+.1;n.dy=.32}else if(!n)cai[1].dy=.34;await tween(K.calm?1:620,()=>{});veNha(.5);cai[1].dy=.5}if(me===dem){vt=0;veMau();for(const x in P)P[x].on=+(x===mau[0].toUpperCase())}return}
  if(c.lay==='dat'){anTay(1);veNha(.95);cai.forEach(n=>n.dy=.8);c.i.slice(0,i+1).forEach(([,,q])=>{if(!q?.k)return;const n=timNgon(q.k);if(n)n.dy=.36;else cai.forEach(x=>x.dy=.36)});if(o.k)P[o.k].on=1;else{veNha(.36);cai.forEach(n=>n.dy=.36)}return}
  veNha(.4);if(o.k){const n=timNgon(o.k);if(n){n.dx=P[o.k].x;n.dz=P[o.k].z+.1;n.dy=.32}P[o.k].on=1;await tween(K.calm?1:520,()=>{});if(me===dem)P[o.k].y=-.08}else CO.forEach(t=>P[t].on=1)},
 tick:(t,dt)=>{for(const x in P){const p=P[x],d=p.on?(c.lay==='rows'?.2:.05):0;p.y+=(d-p.y)*em(dt,10);p.p.position.y=p.y;const m=p.on?C.sun:c.lay==='rows'&&on>=0?'#e6ece9':p.m;if(m!==p.cu){p.cu=m;p.p.mau(m)}}
  ngon.forEach((n,j)=>{const l=lac?Math.sin(t*3+j)*.06:0;n.x+=(n.dx+l-n.x)*em(dt,9);n.z+=(n.dz-n.z)*em(dt,9);n.y+=(n.dy+Math.sin(t*2+j)*.012-n.y)*em(dt,9)});cai.forEach(n=>n.y+=(n.dy-n.y)*em(dt,9));if(ngon[0].h.visible||cai[0].h.visible)veNgon()}}};
