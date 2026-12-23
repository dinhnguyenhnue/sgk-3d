SACH.push({id:'dia-li',ten:'Địa lí',mau:'#1f7fa6',
bia(g,w,h){const c=['#17566f','#4fa678','#9ccf8a','#f6e3a1','#fff8e6'];c.forEach((x,i)=>{g.fillStyle=x;g.beginPath();for(let a=0;a<6.3;a+=.1){const r=(430-i*88)*(1+.13*Math.sin(a*3+i*.5)+.06*Math.cos(a*5));g.lineTo(w/2+Math.cos(a)*r,h*.68+Math.sin(a)*r*.8)}g.fill()})},
trang(K){const {T,C,bai,solid,dots,ball,box,cyl,cone,grp,at,rod,ring,cut,poly,rect,on,screen,M,f,lerp}=K;
bai({tab:'Bốn mùa',t:['Vì sao có','bốn mùa?'],bg:'#a9bfe0',h:'Trái Đất nghiêng nên có mùa',p:'Trục Trái Đất nghiêng 23,5° và luôn hướng một phía. Chọn ngày để xem nửa cầu nào ngả về Mặt Trời.',
 ctl:[{id:'k',label:'Ngày trong năm',opts:['Xuân phân 21/3','Hạ chí 22/6','Thu phân 23/9','Đông chí 22/12'],val:1}],
 q:['Nguyên nhân chính tạo ra mùa là gì?',['Trái Đất gần hay xa Mặt Trời','Trục nghiêng không đổi hướng khi quay quanh Mặt Trời','Mặt Trăng che nắng'],1,'Trục nghiêng khiến góc chiếu sáng và độ dài ngày thay đổi trong năm.']},s=>{
 const cz=-.7,sun=ball(.5,new T.MeshBasicMaterial({color:'#ffc93c'}));sun.castShadow=false;solid(sun,0,cz,1.1);const o=ring(1,.012,'#fff');o.rotation.x=Math.PI/2;o.scale.set(2.8,1.6,1);o.castShadow=false;solid(o,0,cz,1.1);
 const day=ball(.55,'#3f8fd0'),nua=M(new T.SphereGeometry(.56,32,20,0,Math.PI),new T.MeshBasicMaterial({color:'#081428',transparent:true,opacity:.62,side:T.DoubleSide}));nua.castShadow=false;
 const truc=grp(day,rod(.02,C.ink,[0,-.85,0],[0,.85,0]),at(ball(.05,C.coral),0,.87,0)),ln=(lat,c)=>{const r=ring(.553*Math.cos(lat),.012,c);r.rotation.x=Math.PI/2;r.position.y=.553*Math.sin(lat);truc.add(r)};ln(0,C.coral);ln(.409,'#fff');ln(-.409,'#fff');
 const p=1.15,q=.367,hn=at(ball(.05,C.sun),.56*Math.cos(q),.56*Math.sin(q),0),spin=grp(hn);truc.add(spin);truc.rotation.z=-.409;const E=grp(truc,nua);solid(E,0,cz,1.1);
 const A=[-Math.PI/2,Math.PI,Math.PI/2,0].map(a=>a),pos=a=>[Math.cos(a)*2.8,0,Math.sin(a)*1.6];let ang=Math.PI,first=1;
 const tg=k=>[-Math.PI/2,-Math.PI,-Math.PI*1.5,0][k];
 s.tick=(t,dt,v)=>{let d=tg(v.k)-ang;d=Math.atan2(Math.sin(d),Math.cos(d));ang+=d*K.em(dt,3);const[x,,z]=pos(ang);E.position.set(x,0,z);nua.rotation.y=-Math.atan2(z,x)+Math.PI/2;spin.rotation.y=t*.8};
 s.upd=({k})=>{const dl=[0,23.44,0,-23.44][k]*Math.PI/180,D=24/Math.PI*Math.acos(-Math.tan(.367)*Math.tan(dl)),h=Math.floor(D),m=Math.round((D-h)*60);return [`Hai nửa cầu nhận sáng như nhau.`,`Bán cầu Bắc ngả về Mặt Trời.`,`Hai nửa cầu nhận sáng như nhau.`,`Bán cầu Nam ngả về Mặt Trời.`][k]+`<br>Ngày ở Hà Nội dài khoảng <b>${h} giờ${m?` ${m} phút`:''}</b> (chưa tính khúc xạ).`}});
bai({tab:'Gió phơn',t:['Gió vượt','qua núi'],bg:'#c5e0b4',h:'Một dãy núi, hai kiểu trời',p:'Sườn đón gió, hơi nước ngưng tụ, lên 100 m giảm khoảng 0,6 °C. Sang bên kia không khí khô, xuống 100 m tăng 1 °C.',
 ctl:[{id:'h',label:'Độ cao núi',min:500,max:3000,step:100,val:2000,fmt:x=>f(x)+' m'}],
 q:['Gió phơn khô nóng thổi ở sườn nào?',['Sườn đón gió','Sườn khuất gió','Đỉnh núi'],1,'Không khí đã mất ẩm, khi xuống sườn khuất gió lại nóng nhanh.']},s=>{
 const nui=grp(cone(2,1,'#6d8f5a',7),at(cone(.62,.31,'#fff',7),0,.36,0));solid(nui,0,-1,0);nui.children.forEach(m=>m.position.y+=.5);solid(grp(box(2.6,.07,2.6,'#4f9a4a')),-2.5,-1,.03);solid(grp(box(2.6,.07,2.6,'#d9b56a')),2.5,-1,.03);
 for(let i=0;i<5;i++)solid(grp(at(cyl(.05,.05,.3,'#7a5230',6),0,.15,0),at(cone(.22,.55,'#2f7a35',8),0,.5,0)),-3.5+i%3*.6,-1.7+i*.35,.06);for(let i=0;i<3;i++)solid(grp(at(cyl(.08,.08,.5,'#5c9a4e',10),0,.25,0)),2.5+i*.45,-1.4+i*.5,.06);
 const may=grp(...[[0,0,.35],[-.35,-.05,.26],[.35,-.05,.28]].map(([x,y,r])=>at(ball(r,'#e9eef0'),x,y,0))),mua=dots(30,.03,C.blue),gio=dots(26,.06,'#fff');solid(may,-1.2,-.6,0);solid(mua,-1.2,-.6,0);solid(gio,0,-.35,0);let H=2;
 s.upd=({h})=>{H=h/1000;nui.scale.y=H;may.position.y=H*.75+.75;const d=28-h*.006,k=d+h*.01;return `Chân đón gió: 28 °C, có mưa<br>Đỉnh núi: ${f(d,1)} °C<br>Chân khuất gió: <b>${f(k,1)} °C</b>, khô nóng`};
 s.tick=t=>{mua.set(i=>{const y=((i*.37-t*1.6)%1+1)%1;return[(i*17%30)/30-.5,.15+y*(H*.75+.45),(i*7%10)/25-.2]});gio.set(i=>{const x=((i/26+t*.09)%1)*7-3.5;return[x,.35+Math.exp(-x*x/1.7)*H*.98,.0]})}});
bai({tab:'Dân số',t:['Đọc tháp','dân số'],bg:'#f3d3a0',h:'Hình dáng kể tuổi của một nước',p:'Mỗi tầng là một nhóm tuổi, trái là nam, phải là nữ. Ba kiểu tháp dưới đây là <b>mô hình minh họa</b>, không phải số liệu của một nước cụ thể.',
 ctl:[{id:'k',label:'Kiểu tháp',opts:['Mở rộng','Ổn định','Thu hẹp'],val:0}],
 q:['Tháp có đáy hẹp, thân phình to cho biết điều gì?',['Mức sinh cao','Dân số đang già đi','Dân số rất trẻ'],1,'Ít trẻ em, nhiều người trung niên và cao tuổi: dân số đang già hóa.']},s=>{
 const D=[[10,8.6,7.2,5.8,4.5,3.3,2.2,1.2,.5],[6,6,6,5.9,5.7,5.3,4.4,2.9,1.3],[3.6,4.1,4.8,5.7,6.6,6.7,5.6,4,2.2]],now=D[0].slice();
 const B=now.map((_,i)=>[-1,1].map(d=>{const b=box(1,.27,.7,d<0?C.blue:C.coral);solid(grp(b),0,-1.1,.2+i*.31);return b}));solid(rod(.04,C.ink,[0,0,0],[0,3,0]),0,-1.1);
 s.tick=(t,dt,v)=>B.forEach((p,i)=>{now[i]+=(D[v.k][i]-now[i])*K.em(dt,5);p.forEach((b,j)=>{const w=now[i]*.27;b.scale.x=w;b.position.x=(j?1:-1)*(w/2+.06)})});
 s.upd=({k})=>['Đáy rộng, đỉnh nhọn: sinh nhiều, dân số trẻ. Cần thêm trường học, việc làm.','Các tầng dưới gần bằng nhau: sinh và tử cân bằng.','Đáy co lại: sinh ít, dân số già. Cần chú trọng chăm sóc người cao tuổi.'][k]});
}});
