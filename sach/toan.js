SACH.push({id:'toan',ten:'Toán học',dong:['Toán','học'],mau:'#2b5fa8',
bia(g,w,h){g.strokeStyle='#f6bd35';g.lineWidth=26;for(let i=0;i<7;i++){g.beginPath();g.ellipse(w/2,h-150-i*78,400-i*58,120-i*17,0,0,7);g.stroke()}},
trang(K){const {C,bai,solid,dots,rod,ball,box,ring,grp,at,M,T,screen,words,f,tween,ease}=K;
bai({tab:'Hàm bậc hai',t:['Parabol'],bg:'#a9c8ee',h:'Uốn cong một parabol',p:'Đổi ba hệ số của <b>y = ax² + bx + c</b> và theo dõi đỉnh cùng các giao điểm với trục Ox.',
 ctl:[{id:'a',label:'a',min:-2,max:2,step:.25,val:1},{id:'b',label:'b',min:-4,max:4,step:.5,val:-2},{id:'c',label:'c',min:-3,max:3,step:.5,val:-1}],
 q:['Phương trình bậc hai có Δ < 0. Parabol cắt trục Ox tại mấy điểm?',['0','1','2'],0,'Δ âm nghĩa là phương trình vô nghiệm thực, nên không có giao điểm.']},s=>{
 const g=grp(),S=.42;for(let i=-6;i<=6;i++)g.add(rod(.008,'#7fa3cf',[i*S,-3*S,0],[i*S,4*S,0]));for(let i=-3;i<=4;i++)g.add(rod(.008,'#7fa3cf',[-6*S,i*S,0],[6*S,i*S,0]));
 g.add(rod(.028,C.ink,[-6.3*S,0,0],[6.3*S,0,0]),rod(.028,C.ink,[0,-3.2*S,0],[0,4.3*S,0]));
 const d=dots(361,.055,C.coral),v=ball(.12,C.sun),r=[ball(.11,'#fff'),ball(.11,'#fff')];g.add(d,v,...r);solid(g,0,-1.1,3.25*S);
 s.upd=({a,b,c})=>{d.set(i=>{const x=-6+i/30,y=a*x*x+b*x+c;return y<-3||y>4?null:[x*S,y*S,.03]});
  const D=b*b-4*a*c,x0=-b/2/a,y0=-D/4/a;v.visible=!!a&&Math.abs(y0)<=4&&y0>=-3&&Math.abs(x0)<=6;if(a)v.position.set(x0*S,y0*S,.06);
  let R=a?(D<0?[]:D===0?[x0]:[(-b-Math.sqrt(D))/2/a,(-b+Math.sqrt(D))/2/a]):b?[-c/b]:[];r.forEach((m,i)=>{m.visible=R[i]!=null&&Math.abs(R[i])<=6;if(m.visible)m.position.set(R[i]*S,0,.06)});
  return a?`Đỉnh (${f(x0)}; ${f(y0)}), Δ = ${f(D)}<br>${R.length?'Cắt Ox tại x = '+[...R].sort((p,q)=>p-q).map(x=>f(x)).join(' và x = '):'Không cắt trục Ox'}.`:'a = 0: đây không còn là hàm bậc hai mà là đường thẳng.'}});
bai({tab:'Tích phân',t:['Thể tích','từ lát cắt'],bg:'#f4d58a',h:'Xếp đĩa thành khối nón',p:'Quay đoạn thẳng y = x/2 (từ 0 tới 4) quanh trục Ox được khối nón. Cắt càng mỏng, tổng các đĩa càng sát thể tích thật.',
 ctl:[{id:'n',label:'Số đĩa',min:2,max:40,val:5}],
 q:['Quay hình dưới đồ thị y = f(x) quanh Ox, thể tích là?',['∫ f(x) dx','π ∫ f²(x) dx','2π ∫ f(x) dx'],1,'Mỗi lát là một đĩa có diện tích π·f²(x), cộng lại thành tích phân.']},s=>{
 const g=grp(),ghost=M(new T.ConeGeometry(1.2,2.8,48,1,true),K.glass('#3f7fc4',.22));solid(g,0,-.9,.05);g.add(ghost);ghost.position.y=1.4;let ds=[];
 s.upd=({n})=>{ds.forEach(d=>{g.remove(d);d.geometry.dispose()});ds=[];let V=0;for(let i=1;i<=n;i++){const r=i/n;V+=Math.PI*(2*r)**2*4/n;const d=M(new T.CylinderGeometry(1.2*r,1.2*r,2.8/n*.94,48),i%2?C.coral:'#fff3dc');d.position.y=2.8-(i-.5)*2.8/n;ds.push(d);g.add(d)}
  const E=16*Math.PI/3;return `Tổng ${n} đĩa: <b>${f(V)}</b><br>Thể tích đúng 16π/3 ≈ ${f(E)}, lệch ${f((V/E-1)*100,1)}%.`}});
bai({tab:'Xác suất',t:['Hai con','xúc xắc'],bg:'#b9dcc3',h:'Tổng nào hay ra nhất?',p:'Gieo hai xúc xắc rồi cộng số chấm. Gieo ít thì lộn xộn, gieo nhiều thì hình tháp hiện ra.',
 ctl:[{act:'mot',label:'Gieo 1 lần'},{act:'tram',label:'Gieo 200 lần'},{act:'xoa',label:'Làm lại'}],
 q:['Xác suất để tổng hai xúc xắc bằng 7 là?',['1/12','1/6','7/36'],1,'Có 6 cách ra tổng 7 trong 36 kết quả đồng khả năng: 6/36 = 1/6.']},s=>{
 const die=c=>{const g=grp(box(.62,.62,.62,c)),F=[[1,[0,0,1]],[6,[0,0,-1]],[2,[0,1,0]],[5,[0,-1,0]],[3,[1,0,0]],[4,[-1,0,0]]],P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[1,-1],[-1,1]],5:[[-1,-1],[1,1],[1,-1],[-1,1],[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]};
  F.forEach(([n,d])=>P[n].forEach(([u,v])=>{const b=ball(.055,C.ink),a=[u*.17,v*.17];b.position.set(...(d[0]?[d[0]*.3,a[0],a[1]]:d[1]?[a[0],d[1]*.3,a[1]]:[a[0],a[1],d[2]*.3]));g.add(b)}));return g};
 const D=[die('#fff'),die('#fff')];solid(D[0],1.2,1.3,.33);solid(D[1],2.5,1.1,.33);
 const top={1:[-Math.PI/2,0],6:[Math.PI/2,0],2:[0,0],5:[Math.PI,0],3:[0,Math.PI/2],4:[0,-Math.PI/2]};
 const bars=[...Array(11)].map((_,i)=>{const b=box(.46,1,.46,i===5?C.coral:C.leaf);solid(grp(b),-3+i*.6,-1.3);const l=K.label(String(i+2),.34);l.rotation.x=-1.1;solid(l,-3+i*.6,-.78,.08);return b});
 let c=Array(11).fill(0),last='';const show=()=>{const n=c.reduce((a,b)=>a+b,0),m=Math.max(6,...c);bars.forEach((b,i)=>{const h=Math.max(.03,c[i]/m*2.5);K.cao(b,h)});return n?`${last}Đã gieo ${n} lần. Tổng 7 ra ${f(c[5]/n*100,1)}% (lí thuyết 16,7%).`:'Chưa gieo lần nào.'};
 const moi=()=>s.dl={n:0,lich:[]};moi();const roll=()=>{const a=[0,0].map(()=>1+Math.floor(Math.random()*6)),d=s.dl;c[a[0]+a[1]-2]++;d.n++;d.lich.push([d.n,c[5]/d.n*100]);if(d.lich.length>500)d.lich=d.lich.filter((_,i)=>i%2);return a};
 s.mot=async()=>{if(s.b)return;s.b=1;const a=roll();const r=D.map(d=>[d.rotation.x,d.rotation.z]);await tween(700,k=>D.forEach((d,i)=>{const q=ease(k),t=top[a[i]];d.position.y=Math.sin(k*Math.PI)*1.3;d.rotation.x=r[i][0]+(t[0]+Math.PI*4-r[i][0])*q;d.rotation.z=r[i][1]+(t[1]+Math.PI*2-r[i][1])*q}));D.forEach((d,i)=>d.rotation.set(top[a[i]][0],0,top[a[i]][1]));last=`Ra ${a[0]} và ${a[1]}, tổng ${a[0]+a[1]}.<br>`;s.b=0;s.say(show())};
 s.tram=()=>{last='';for(let i=0;i<200;i++)roll();s.say(show())};s.xoa=()=>{c.fill(0);moi();last='';s.say(show())};s.upd=show});
}});
