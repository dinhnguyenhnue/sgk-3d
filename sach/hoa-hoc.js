SACH.push({id:'hoa-hoc',ten:'Hóa học',dong:['Hóa','học'],mau:'#0f7f78',
bia(g,w,h){const P=[[260,h-430,110],[520,h-560,150],[790,h-400,110],[540,h-230,90]];g.strokeStyle='#fff8e6';g.lineWidth=34;[0,2,3].forEach(i=>{g.beginPath();g.moveTo(P[1][0],P[1][1]);g.lineTo(P[i][0],P[i][1]);g.stroke()});P.forEach(([x,y,r],i)=>{g.fillStyle=['#f3a6a0','#f6bd35','#f3a6a0','#bfe0e6'][i];g.beginPath();g.arc(x,y,r,0,7);g.fill()})},
trang(K){const {C,bai,solid,dots,rod,ball,box,cyl,grp,at,M,T,glass,screen,words,tube,f}=K;
bai({tab:'Phân tử',t:['Hình dạng','phân tử'],bg:'#a8ddd4',h:'Vì sao nước bị gập góc?',p:'Các cặp electron đẩy nhau nên phân tử tự chọn dáng thoáng nhất. Cặp electron riêng (màu tím) chiếm chỗ nhiều hơn.',
 ctl:[{id:'m',label:'Chọn phân tử',opts:['CH₄','NH₃','H₂O','CO₂'],val:2}],
 q:['Phân tử CO₂ có dạng gì?',['Gấp khúc','Đường thẳng','Tứ diện'],1,'Carbon trung tâm không còn cặp electron riêng, hai liên kết đôi đẩy nhau về hai phía: góc 180°.']},s=>{
 const g=grp();solid(g,0,-.8,1.75);solid(grp(cyl(1.1,1.25,.14,C.ink)),0,-.8,.07);const t=1/Math.sqrt(3),L=1.15;
 const mol=(c,cr,cs,arms,lone=[])=>{const x=grp(ball(cr,c));arms.forEach(([d,r,col,n])=>{const e=d.map(v=>v*L);for(let i=0;i<n;i++){const o=n>1?(i-.5)*.2:0;x.add(rod(.06,'#dfe3dc',[0,o,0],[e[0],e[1]+o,e[2]]))}x.add(at(ball(r,col),...e))});lone.forEach(d=>{const b=ball(.26,glass('#8b5fd0',.6));b.scale.set(1,1.5,1);b.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...d).normalize());b.position.set(...d.map(v=>v*.62));x.add(b)});g.add(x);return x};
 const H=d=>[d,.27,'#fff',1],a=52.25*Math.PI/180,c=.372,q=.928;
 const X=[mol('#3b4244',.42,0,[[t,t,t],[t,-t,-t],[-t,t,-t],[-t,-t,t]].map(H)),mol(C.blue,.42,0,[0,1,2].map(i=>H([q*Math.cos(i*2.0944),-c,q*Math.sin(i*2.0944)])),[[0,1,0]]),mol(C.coral,.46,0,[H([Math.sin(a),-Math.cos(a),0]),H([-Math.sin(a),-Math.cos(a),0])],[[0,.6,.8],[0,.6,-.8]]),mol('#3b4244',.42,0,[[[1.1,0,0],.4,C.coral,2],[[-1.1,0,0],.4,C.coral,2]])];
 const I=['Tứ diện đều, góc 109,5°. Không có cặp electron riêng.','Chóp tam giác, góc khoảng 107°. Có 1 cặp electron riêng.','Gấp khúc, góc khoảng 104,5°. Có 2 cặp electron riêng.','Đường thẳng, góc 180°. Carbon không có cặp electron riêng.'];
 s.upd=({m})=>{X.forEach((x,i)=>x.visible=i===m);return I[m]};s.tick=(t,dt)=>g.rotation.y+=dt*.6});
bai({tab:'Pin điện hóa',t:['Pin','Galvani'],bg:'#f7d28b',h:'Kim loại tự đẩy electron đi',p:'Kim loại hoạt động mạnh hơn nhường electron, dòng electron chạy qua dây dẫn sang cực kia.',
 ctl:[{id:'k',label:'Cặp điện cực',opts:['Zn – Cu','Fe – Cu','Zn – Ag'],val:0}],
 q:['Trong pin Zn–Cu, cực nào là cực âm?',['Zn','Cu','Cả hai'],0,'Zn bị oxi hóa, nhường electron nên là cực âm (anode) của pin.']},s=>{
 const cup=(x,c)=>{const l=cyl(.8,.8,1.1,new T.MeshStandardMaterial({color:c,transparent:true,opacity:.7,roughness:.2})),w=M(new T.CylinderGeometry(.86,.86,1.6,40,1,true),glass());w.castShadow=false;solid(grp(at(l,0,.57,0),at(w,0,.8,0)),x,-.7);return l};
 const la=cup(-1.7,'#cfe6ea'),lb=cup(1.7,'#4b9fd8'),ea=box(.42,1.9,.1,'#9aa7ab'),eb=box(.42,1.9,.1,'#d17a43');solid(grp(at(ea,0,1.25,0)),-1.95,-.7);solid(grp(at(eb,0,1.25,0)),1.95,-.7);
 solid(tube([[-1.35,.7,0],[-1.35,1.6,0],[-.9,1.95,0],[.9,1.95,0],[1.35,1.6,0],[1.35,.7,0]],.12,'#fff3dc'),0,-.7);
 const path=[[-1.95,2.2,0],[-1.7,2.75,0],[-.7,3,0],[.7,3,0],[1.7,2.75,0],[1.95,2.2,0]],cur=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)));solid(tube(path,.035,C.ink),0,-.7);
 const e=dots(14,.075,C.sun);solid(e,0,-.7);const m=screen(1.5,.7);solid(m,0,-.62,2.62);
 const E=[['Zn','Cu',1.10,'#9aa7ab','#d17a43','#4b9fd8'],['Fe','Cu',.78,'#70675f','#d17a43','#4b9fd8'],['Zn','Ag',1.56,'#9aa7ab','#e8ecee','#e6e9ec']];
 s.upd=({k})=>{const [a,b,v,ca,cb,cl]=E[k];ea.material=K.gm(ca);eb.material=K.gm(cb);lb.material.color.set(cl);words(m,f(v,2)+' V',100,C.coral);return `Suất điện động chuẩn <b>${f(v,2)} V</b><br>Cực âm ${a} mòn dần, cực dương ${b} dày thêm.`};
 s.tick=(t,dt,v)=>e.set(i=>cur.getPoint((i/14+t*.12*E[v.k][2])%1).toArray())});
bai({tab:'Thang pH',t:['Acid','hay base?'],bg:'#f3b9c6',h:'Mỗi nấc cách nhau mười lần',p:'Kéo pH để đổi dung dịch trong cốc có chỉ thị vạn năng. pH tính bằng <b>−lg[H⁺]</b>.',
 ctl:[{id:'p',label:'pH',min:0,max:14,step:.5,val:7,fmt:x=>f(x,1)}],
 q:['Dung dịch pH 3 có [H⁺] gấp mấy lần dung dịch pH 5?',['2 lần','20 lần','100 lần'],2,'Hai nấc pH là 10² = 100 lần.']},s=>{
 const l=cyl(1,1,1.5,new T.MeshStandardMaterial({roughness:.2,transparent:true,opacity:.85})),w=M(new T.CylinderGeometry(1.07,1.07,2.3,48,1,true),glass());w.castShadow=false;solid(grp(at(l,0,.77,0),at(w,0,1.15,0)),0,-1);
 const H=dots(40,.05,C.coral),O=dots(40,.05,C.blue);solid(grp(H,O),0,-1);
 const col=p=>'#'+new T.Color('#d8262c').lerpColors(...(p<4?['#d8262c','#f08a24',p/4]:p<7?['#f08a24','#4fae52',(p-4)/3]:p<10?['#4fae52','#2f6fc0',(p-7)/3]:['#2f6fc0','#5a2a90',(p-10)/4]).map((x,i)=>i<2?new T.Color(x):x)).getHexString();
 for(let i=0;i<=14;i++)solid(grp(box(.4,.12,.55,col(i))),(i-7)*.45,.75,.06);const pin=K.cone(.17,.4,C.ink);pin.rotation.x=Math.PI;solid(pin,0,.75,.5);
 const R=[...Array(40)].map((_,i)=>{const a=i*2.4,r=.85*Math.sqrt((i+.5)/40);return[Math.cos(a)*r,.15+(i*7%40)/40*1.2,Math.sin(a)*r]});
 s.upd=({p})=>{l.material.color.set(col(p));pin.position.x=(p-7)*.45;H.set(i=>i<40-p*2.86+.1?R[i].map((v,j)=>j===1?v:v*1.17):null);O.set(i=>i<p*2.86-.1?R[39-i].map((v,j)=>j===1?v:v*1.17):null);
  const e=Math.floor(-p),m=10**(-p-e);return `${p<7?'Môi trường acid':p>7?'Môi trường base':'Trung tính (ở 25 °C)'}<br>[H⁺] = ${f(m,1)}·10<sup>${e}</sup> mol/L`}});
}});
