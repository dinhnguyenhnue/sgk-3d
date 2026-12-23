SACH.push({id:'sinh-hoc',ten:'Sinh học',dong:['Sinh','học'],mau:'#3a843c',
bia(g,w,h){for(let i=0;i<22;i++){const y=h-90-i*32,a=i*.42,x=Math.sin(a)*330;g.strokeStyle='#cfe9b8';g.lineWidth=12;g.beginPath();g.moveTo(w/2-x,y);g.lineTo(w/2+x,y);g.stroke();g.fillStyle='#f6bd35';g.beginPath();g.arc(w/2-x,y,24,0,7);g.fill();g.fillStyle='#fff8e6';g.beginPath();g.arc(w/2+x,y,24,0,7);g.fill()}},
trang(K){const {C,bai,solid,dots,rod,ball,box,cyl,cone,grp,at,screen,words,f}=K;
bai({tab:'ADN',t:['Chuỗi xoắn','kép'],bg:'#bfe0ae',h:'Đọc cuộn dây sự sống',p:'A nối T bằng 2 liên kết hydrogen, G nối C bằng 3. Biết số cặp và tỉ lệ A là tính được cả đoạn ADN.',
 ctl:[{id:'n',label:'Số cặp nucleotide',min:10,max:30,step:5,val:20},{id:'a',label:'Tỉ lệ A',min:10,max:40,step:10,val:30,fmt:x=>x+'%'}],
 q:['Một gene có 20% A. Tỉ lệ G là bao nhiêu?',['20%','30%','80%'],1,'A + G = 50% tổng số nucleotide, nên G = 50% − 20% = 30%.']},s=>{
 const g=grp();solid(g,0,-1,.15);const B=[...Array(30)].map(()=>{const p=grp(rod(.035,C.coral),rod(.035,C.sun),ball(.085,'#fff'),ball(.085,'#5b3f8f'));g.add(p);return p}),S1=dots(290,.06,'#fff'),S2=dots(290,.06,'#5b3f8f');g.add(S1,S2);
 const col=[[C.coral,C.sun],[C.blue,C.leaf]];
 s.upd=({n,a})=>{const A=Math.round(n*2*a/100),h=3.3/30;B.forEach((p,i)=>{p.visible=i<n;const t=i*Math.PI/5,x=Math.cos(t)*.75,z=Math.sin(t)*.75,y=i*h,at_=((i*7)%n)<A?0:1,fl=i%2;const[u,v,b1,b2]=p.children;u.set([x,y,z],[0,y,0]);v.set([0,y,0],[-x,y,-z]);u.material=K.gm(col[at_][fl]);v.material=K.gm(col[at_][1-fl]);b1.position.set(x,y,z);b2.position.set(-x,y,-z)});
  const st=q=>i=>{const k=i/10;if(k>n-1)return null;const t=k*Math.PI/5;return[q*Math.cos(t)*.75,k*h,q*Math.sin(t)*.75]};S1.set(st(1));S2.set(st(-1));const G=n-A;return `A = T = ${A}, G = C = ${G}<br>Liên kết hydrogen: 2A + 3G = <b>${2*A+3*G}</b><br>Chiều dài: ${n} × 3,4 = ${f(n*3.4)} Å`};
 s.tick=(t,dt)=>g.rotation.y+=dt*.5});
bai({tab:'Di truyền',t:['Phép lai','Mendel'],bg:'#f5e2a0',h:'Hạt đậu con màu gì?',p:'Gene A (hạt vàng) trội hoàn toàn so với a (hạt xanh). Chọn kiểu gene bố mẹ để xem bốn tổ hợp.',
 ctl:[{id:'p',label:'Bố',opts:['AA','Aa','aa'],val:1},{id:'m',label:'Mẹ',opts:['AA','Aa','aa'],val:1}],
 q:['Lai Aa × aa, tỉ lệ hạt xanh ở đời con là?',['1/4','1/2','3/4'],1,'Đời con gồm 1/2 Aa (vàng) và 1/2 aa (xanh).']},s=>{
 const Y='#f0b71f',X='#55a83a',par=[-1.5,1.5].map(x=>{const b=ball(.42,Y),t=screen(.8,.45);solid(grp(b),x,-1.9,.45);solid(t,x,-1.35);return[b,t]});
 const kid=[...Array(4)].map((_,i)=>{const x=-1.8+i*1.2,b=ball(.34,Y),t=screen(.75,.42);solid(grp(b),x,-.05,.36);solid(t,x,.42);[par[0],par[1]].forEach((_,j)=>solid(rod(.018,'#a58a3a',[j?1.5:-1.5,.03,-1.2],[x,.03,-.3]),0,0));return[b,t]});
 s.upd=({p,m})=>{const g=['AA','Aa','aa'],P=g[p],Q=g[m];par.forEach(([b,t],i)=>{const k=i?Q:P;b.material=K.gm(k==='aa'?X:Y);words(t,k,58,C.ink,'Inter')});const cnt={AA:0,Aa:0,aa:0};kid.forEach(([b,t],i)=>{const k=[P[i>>1],Q[i&1]].sort().join('');cnt[k]++;b.material=K.gm(k==='aa'?X:Y);words(t,k,54,C.ink,'Inter')});
  return `Kiểu gene: ${Object.entries(cnt).filter(e=>e[1]).map(e=>e[1]+'/4 '+e[0]).join(', ')}<br>Kiểu hình: <b>${4-cnt.aa} vàng : ${cnt.aa} xanh</b>`}});
bai({tab:'Sinh thái',t:['Tháp','năng lượng'],bg:'#b7dfe6',h:'Mỗi bậc chỉ giữ khoảng một phần mười',p:'Phần lớn năng lượng mất qua hô hấp, chất thải và phần không ăn được. Tính với hiệu suất trung bình 10%.',
 ctl:[{id:'e',label:'Năng lượng ở thực vật',min:1e4,max:1e5,step:1e4,val:5e4,fmt:x=>f(x)+' kcal'},{id:'b',label:'Xem bậc',opts:['Cỏ','Châu chấu','Ếch','Rắn'],val:0}],
 q:['Vì sao chuỗi thức ăn thường ngắn?',['Vì động vật ăn thịt lười','Vì năng lượng hao hụt nhiều qua mỗi bậc','Vì thiếu nước'],1,'Lên cao, năng lượng còn quá ít để nuôi thêm một bậc nữa.']},s=>{
 const cs=['#4c9a3f','#c9b02c','#3a8f8a',C.coral],R=[1.9,1.4,.95,.5],L=cs.map((c,i)=>{const b=cyl(R[i]-.18,R[i],.62,c,4);b.rotation.y=Math.PI/4;const g=grp(b);solid(g,0,-1,.35+i*.66);return g});
 for(let i=0;i<14;i++)solid(grp(at(cone(.05,.4,'#2f7a35',6),0,.2,0)),Math.cos(i*.45)*2.4,-1+Math.sin(i*.45)*1.5);
 const sun=ball(.38,C.sun);solid(sun,3,-2,2.6);
 s.upd=({e,b})=>{L.forEach((g,i)=>g.position.z=i===b?.35:0);const v=e*10**-b,N=['Sinh vật sản xuất','Sinh vật tiêu thụ bậc 1','Sinh vật tiêu thụ bậc 2','Sinh vật tiêu thụ bậc 3'];return `${N[b]}: <b>${f(v)} kcal</b><br>${b?`Bằng 1/${f(10**b)} năng lượng ở cỏ.`:'Lấy năng lượng trực tiếp từ ánh sáng mặt trời.'}`};
 s.tick=t=>sun.scale.setScalar(1+Math.sin(t*2)*.04)});
}});
