SACH.push({id:'tin-hoc-6',ten:'Tin học 6 giấy gấp',dong:['Giấy gấp','Tin học 6'],mau:'#c84c2b',mo:'Bản gấp nổi cho học sinh lớp 6',
bia(g,w,h){g.fillStyle='#f6bd35';g.beginPath();g.moveTo(0,h);g.lineTo(w*.5,h*.5);g.lineTo(w,h);g.fill();g.fillStyle='#ffdf8c';g.beginPath();g.moveTo(w*.5,h*.5);g.lineTo(w,h);g.lineTo(w*.5,h);g.fill()},
trang(K){
const {T,C,W,H,Y,px,cut,rect,disc,poly,on,label,mat,stand,tween,ease,lerp,newSpread,pageTex,bandTitle,quiz,tree,cloud,spreads}=K;const $=s=>document.querySelector(s);
/* 0 — trang mở đầu */
newSpread({tab:'Mở đầu',color:C.paper,
 L:pageTex(C.sky,(g,w,h)=>{g.fillStyle=C.leaf;g.beginPath();g.ellipse(w,h+80,w*1.15,430,0,0,7);g.fill()}),
 R:pageTex(C.sky,(g,w,h)=>{g.fillStyle=C.leaf;g.beginPath();g.ellipse(0,h+80,w*1.15,430,0,0,7);g.fill()}),
 html:`<h2>Lật trang, mô hình tự dựng lên</h2><p>Năm bài Tin học 6, mỗi bài là một mô hình giấy bạn điều khiển được. Kéo trên cuốn sách để xoay góc nhìn, cuộn để lại gần.</p><p>Bấm <b>Trang sau</b> hoặc phím mũi tên để bắt đầu.</p>`});
{const s=cut(rect(.16,1.5,.01),'#e9cf8a');on(s,cut(disc(.62),C.sun),0,2);stand(s,2.5,-1.9);
 const c1=cut(rect(.1,1.5,.01),C.sky);on(c1,cloud(.75),0,1.4);stand(c1,-2.6,-1.9);
 const m=cut(rect(3.1,2.2,.14),C.ink);on(m,cut(rect(2.75,1.75,.06),'#fffdf4'),0,.28);on(m,label('Xin chào!',.75,'#d9431f'),0,1.2,.08);stand(m,0,-1);
 tree(-3.2,-.6,1.1);tree(-2.3,.1,.8,'#2f8a66');tree(3.2,-.7,1.2,'#2f8a66');tree(2.4,.2,.8);
 const k=cut(rect(2.5,.42,.06),C.coral);for(let i=0;i<8;i++)on(k,cut(rect(.2,.2,.03),'#fff'),-.98+i*.28,.11);stand(k,0,.35)}

/* 1 — dữ liệu và thông tin */
newSpread({tab:'Dữ liệu',color:C.sun,L:bandTitle(1,'Thông tin','và dữ liệu',C.sun),R:pageTex(C.paper,(g,w,h)=>{g.fillStyle='#f3e5b6';g.beginPath();g.arc(w/2,h*.45,370,0,7);g.fill()}),
 html:`<h2>Con số biết nói</h2><p>Số trên nhiệt kế là <b>dữ liệu</b>. Khi hiểu số đó nghĩa là gì, bạn có <b>thông tin</b>.</p><label for="temp">Kéo để đổi nhiệt độ</label><input id="temp" type="range" min="5" max="40" value="34"><div class="out" aria-live="polite"><span class="num" id="tv"></span><div id="tm"></div></div>`,
 quiz:quiz('Chỉ ghi "39" trên giấy, chưa nói gì thêm. Đó là gì?',['Dữ liệu','Thông tin đầy đủ','Vật mang tin'],0,'Con số chưa có ngữ cảnh mới chỉ là dữ liệu.'),
 init(){const f=()=>{const v=+$('#temp').value;$('#tv').textContent=v+'°C';
   const i=v>=30?0:v>=18?1:2;$('#tm').textContent=['Trời nóng: nhớ đội mũ và uống nước.','Trời dễ chịu: hợp để ra sân chơi.','Trời lạnh: mặc thêm áo ấm.'][i];
   this.fill.scale.y=.1+(v-5)/35*.9;if(i!==this.w){this.w=i;this.sky.forEach((s,j)=>s.to(j===i?1:0))}};this.w=-1;$('#temp').oninput=f;f()}});
{const t=cut(rect(.9,3,.44),'#fff');on(t,cut(disc(.34),C.coral),0,.42);on(t,cut(rect(.3,2.15,.14),'#e4e6dd'),0,.6);
 const fill=cut(rect(.3,2.15,.05),C.coral,.03);on(t,fill,0,.6,.075);K.cur.fill=fill;for(let i=0;i<6;i++)on(t,cut(rect(.14,.03,.005),C.ink),.3,.85+i*.34);stand(t,2,-.5);
 const sun=cut(rect(.16,1.2,.01),'#c98d14');const rays=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,r=i%2?.72:1.05;rays.push([Math.cos(a)*r,Math.sin(a)*r])}on(sun,cut(poly(rays),C.coral),0,1.8);on(sun,cut(disc(.6),'#ffe08a'),0,1.8,.075);
 const cl=cut(rect(.12,1.2,.01),'#c98d14');on(cl,cloud(1),0,1.1);
 const sn=cut(rect(.12,1.2,.01),'#c98d14');for(let i=0;i<3;i++){const b=cut(poly([[-1,-.07],[1,-.07],[1,.07],[-1,.07]]),C.blue);b.rotation.z=i*Math.PI/3;on(sn,b,0,1.8,.037+i*.036)}
 K.cur.sky=[sun,cl,sn].map((m,i)=>stand(m,-2,-1.2+i*.1,{k:0}))}

/* 2 — nhị phân */
const bx=[-3.4,-2.5,-1.6,-.7,.7,1.6,2.5,3.4];
const bitPage=(from,title)=>pageTex('#f7c4bd',(g,w,h)=>{g.fillStyle=C.ink;g.textAlign='center';g.font='800 78px Phudu,Inter';
  for(let i=0;i<4;i++){const x=(bx[from+i]+(from?0:4))*px;g.fillText(2**(7-from-i),x,(2.6+.75)*px)}
  if(title){g.textAlign='left';g.font='800 60px Phudu,Inter';g.fillText('Bài 2',74,h-215);g.font='800 118px Phudu,Inter';g.fillText('Bit và số',70,h-85)}});
newSpread({tab:'Nhị phân',color:'#f3a6a0',L:bitPage(0,1),R:bitPage(4),bits:Array(8).fill(0),
 html:`<h2>Tám tấm bìa, 256 con số</h2><p>Bìa dựng là 1, bìa nằm là 0. Chạm vào từng tấm, máy tính sẽ cộng các số in phía trước.</p><div class="row" id="bits" style="gap:6px"></div><div class="out" aria-live="polite"><span class="num" id="bv"></span><div id="bm"></div></div><button class="btn" id="bn">Đổi số thử thách</button>`,
 quiz:quiz('Một byte gồm bao nhiêu bit?',['2','8','10'],1,'8 bit là 1 byte, đúng bằng 8 tấm bìa trên sách.'),
 async flip(i){if(this.busy)return;this.bits[i]^=1;this.show();await this.flaps[i].to(this.bits[i])},
 show(){const v=this.bits.reduce((a,b)=>a*2+b,0);$('#bv').textContent=v;
   $('#bm').textContent=v===this.goal?'Đúng rồi! '+this.bits.join('')+' chính là '+v+'.':'Thử thách: bật bìa để được số '+this.goal+'.';
   [...$('#bits').children].forEach((b,i)=>{b.textContent=this.bits[i];b.setAttribute('aria-pressed',!!this.bits[i])});
   this.flaps.forEach((f,i)=>{f.one.visible=!!this.bits[i];f.zero.visible=!this.bits[i];f.m.material=[mat(this.bits[i]?(i<4?C.coral:C.blue):'#fbe3de'),mat('#fffdf6')]})},
 init(){this.goal??=37;$('#bits').innerHTML=this.bits.map((_,i)=>`<button class="btn" style="padding:9px 0;width:30px" aria-label="Bit giá trị ${2**(7-i)}"></button>`).join('');
   [...$('#bits').children].forEach((b,i)=>b.onclick=()=>this.flip(i));$('#bn').onclick=()=>{this.goal=1+Math.floor(Math.random()*255);this.show()};this.show()}});
{K.cur.flaps=bx.map((x,i)=>{const m=cut(rect(.76,1.5,.1),i<4?C.coral:C.blue),f=stand(m,x,.2,{min:.06,k:0});
  f.one=on(m,label('1',1,'#fff'),0,.75,.045);f.zero=on(m,label('0',1,'#b98d86'),0,.75,.045);f.one.visible=false;m.userData.click=()=>spreads[2].flip(i);return f})}

/* 3 — mạng */
const net=[['Máy tính',-2.9,-1.9],['Điện thoại',2.9,-1.9],['Máy in',-2.9,.85],['Máy chủ',2.9,.85]];
const wire=(g,off)=>{g.strokeStyle='#fff';g.lineWidth=16;g.setLineDash([34,20]);net.forEach(([,x,z])=>{g.beginPath();g.moveTo(off*px,(2.6-.5)*px);g.lineTo((x+off)*px,(z+2.6)*px);g.stroke()})};
newSpread({tab:'Mạng',color:'#8fb9e6',L:pageTex('#8fb9e6',(g,w,h)=>{wire(g,4);g.fillStyle=C.ink;g.font='800 60px Phudu,Inter';g.fillText('Bài 3',74,h-215);g.font='800 118px Phudu,Inter';g.fillText('Mạng',70,h-85)}),R:pageTex('#8fb9e6',g=>wire(g,0)),
 up:true,html:`<h2>Thư đi đường nào?</h2><p>Các thiết bị không nối thẳng với nhau. Mọi gói tin đều ghé qua <b>bộ định tuyến</b> ở giữa.</p><b>Gửi thư từ máy tính tới</b><div class="row" id="to">${net.slice(1).map((n,i)=>`<button class="btn" data-i="${i+1}">${n[0]}</button>`).join('')}</div><button class="btn" id="plug" aria-pressed="false">Tắt bộ định tuyến</button><div class="out" id="nm" aria-live="polite">Chọn nơi nhận, hoặc chạm vào thiết bị trên sách.</div>`,
 quiz:quiz('Bộ định tuyến làm nhiệm vụ gì?',['In tài liệu','Chuyển dữ liệu tới đúng nơi nhận','Lưu ảnh cho điện thoại'],1,'Nó chọn đường và chuyển tiếp dữ liệu giữa các thiết bị, các mạng.'),
 async send(i){if(this.fly||!i)return;this.fly=true;const e=this.env,n=net[i],say=s=>{if(K.active===3)$('#nm').textContent=s};e.visible=true;say('Thư đang tới bộ định tuyến…');
   const hop=(a,b)=>tween(850,k=>{const q=ease(k);e.position.set(lerp(a[1],b[1],q),1.15+Math.sin(q*Math.PI)*1.3,lerp(a[2],b[2],q)+.3)}),mid=['',0,-.5];
   await hop(net[0],mid);
   if(this.up){say('Bộ định tuyến chuyển tiếp thư…');await hop(mid,n);say(n[0]+' đã nhận được thư.')}else{await tween(500,k=>{e.position.y=1.15-k*.9});say('Bộ định tuyến đang tắt nên thư mắc lại. Hãy bật lên rồi gửi lại.')}
   await tween(500,()=>{});e.visible=false;this.fly=false},
 init(){$('#to').onclick=e=>e.target.dataset.i&&this.send(+e.target.dataset.i);const p=$('#plug'),f=()=>{p.setAttribute('aria-pressed',!this.up);p.textContent=this.up?'Tắt bộ định tuyến':'Bật bộ định tuyến';this.lamp.material=[mat(this.up?'#5fe08f':'#7d8580'),mat('#fff')]};p.onclick=()=>{this.up=!this.up;f()};f()}});
{const L=cut(rect(1.7,1.15,.08),C.ink);on(L,cut(rect(1.5,.88,.04),'#dff0ee'),0,.18);on(L,label('>_',.5),-.4,.68,.08);
 const P=cut(rect(.85,1.55,.13),C.coral);on(P,cut(rect(.68,1.15,.04),'#fff3dc'),0,.24);
 const I=cut(rect(1.05,1.25,.03),'#fff');on(I,cut(rect(1.6,.65,.08),C.grey),0,0);on(I,cut(rect(1.1,.1,.02),C.ink),0,.38,.075);
 const S=cut(rect(1.05,1.2,.06),'#2c4f86');for(let i=0;i<2;i++){on(S,cut(rect(.82,.36,.04),'#e6edf6'),0,.2+i*.48);on(S,cut(disc(.06),C.leaf),.28,.38+i*.48,.075)}
 [L,P,I,S].forEach((m,i)=>{m.userData.click=()=>spreads[3].send(i);stand(m,net[i][1],net[i][2]);const t=cut(rect(1.5,.4,.05),C.paper);on(t,label(net[i][0],.36,C.ink,'600 84px Inter'),0,.2,.045);stand(t,net[i][1],net[i][2]+.5)});
 const R=cut(rect(1.7,.62,.1),C.sun);[-.6,.6].forEach(x=>on(R,cut(rect(.1,1.1,.04),C.ink),x,.5,-.04));K.cur.lamp=on(R,cut(disc(.11),'#5fe08f'),.55,.31);on(R,label('Bộ định tuyến',.24,C.ink,'600 84px Inter'),-.2,.31,.045);stand(R,0,-.5);
 const e=cut(poly([[-.4,-.26],[.4,-.26],[.4,.26],[-.4,.26]]),'#fff');on(e,cut(poly([[-.4,.26],[.4,.26],[0,-.06]]),C.coral,.02));e.visible=false;K.cur.g.add(e);K.cur.env=e}

/* 4 — mật khẩu */
const rules=['Dài từ 12 kí tự','Có chữ hoa','Có chữ số','Có kí hiệu như # hay !','Không dùng tên, ngày sinh'];
newSpread({tab:'Mật khẩu',color:'#8fd0ae',L:bandTitle(4,'Mật khẩu','vững vàng','#8fd0ae'),R:pageTex('#8fd0ae'),
 on:[1,0,0,0,0],html:`<h2>Xây tường cho tài khoản</h2><p>Mỗi thói quen tốt dựng thêm một lớp tường trước ngôi nhà của bạn.</p><div class="row" id="rl">${rules.map(r=>`<button class="btn">${r}</button>`).join('')}</div><div class="out" id="rm" aria-live="polite"></div>`,
 quiz:quiz('Bạn thân hỏi mật khẩu của bạn. Bạn làm gì?',['Cho mượn một hôm','Viết ra giấy đưa bạn','Không chia sẻ'],2,'Mật khẩu chỉ mình bạn biết, trừ khi cần bố mẹ hỗ trợ.'),
 init(){const b=[...$('#rl').children],f=()=>{const n=this.on.reduce((a,c)=>a+c,0);b.forEach((e,i)=>e.setAttribute('aria-pressed',!!this.on[i]));$('#rm').textContent=n+'/5 lớp. '+(n<3?'Tường còn thấp, kẻ xấu dễ trèo qua.':n<5?'Khá chắc, thêm chút nữa nhé.':'Vững vàng! Kẻ xấu đành bỏ cuộc.');this.bug.to(n<5?1:0)};
   b.forEach((e,i)=>e.onclick=()=>{this.on[i]^=1;this.walls[i].to(this.on[i]);f()});f()}});
{const h=cut(rect(1.9,1.7,.02),C.paper);on(h,cut(poly([[-1.25,0],[1.25,0],[0,1.05]]),C.coral),0,1.65);on(h,cut(rect(.5,.85,.2),C.blue),0,0);[-.6,.6].forEach(x=>on(h,cut(rect(.38,.38,.03),C.sun),x,.95));stand(h,0,-2.05);
 tree(-2.9,-1.8,1.4,'#2f8a66');tree(2.9,-1.8,1.4,'#2f8a66');
 K.cur.walls=rules.map((_,i)=>{const w=5.2+i*.35,ht=1.25-i*.17,n=9+i,p=[[-w/2,0],[w/2,0]];for(let j=n-1;j>=0;j--){const a=-w/2+j*w/n,b=a+w/n,y=j%2?ht-.2:ht;p.push([b,y],[a,y])}
  const m=cut(poly(p),['#e8a13a',C.coral,'#c94a86',C.blue,'#6b57b8'][i]);return stand(m,0,-1.35+i*.36,{k:i?0:1})});
 const v=cut(disc(.42,.62),C.ink);for(const s of[-1,1]){on(v,cut(disc(.11),'#fff'),s*.16,.7);on(v,cut(disc(.05),C.coral),s*.14,.68,.075);on(v,cut(poly([[0,0],[.1,0],[.2*s+.05,.34],[.2*s-.05,.34]]),C.ink),s*.18-.05,0,0);on(v,cut(poly([[-.09,0],[.09,0],[s*.1,.3]]),C.ink),s*.24,.93,0)}
 K.cur.bug=stand(v,2.6,1.35)}

/* 5 — thuật toán */
const G=.68,gx=c=>2+(c-2)*G,gz=r=>.05-(r-2)*G,rocks=['0,3','2,1','2,2','4,2'];
newSpread({tab:'Thuật toán',color:'#c5b3ea',L:bandTitle(5,'Thuật toán','từng bước','#c5b3ea'),R:pageTex('#c5b3ea',g=>{for(let r=0;r<5;r++)for(let c=0;c<5;c++){g.fillStyle=(r+c)%2?'#fbf9f1':'#e9e2f7';g.fillRect((gx(c)-G/2)*px,(gz(r)-G/2+2.6)*px,G*px,G*px)}}),
 cmds:[],html:`<h2>Đưa robot về cờ</h2><p>Robot chỉ làm đúng từng lệnh, đúng thứ tự. Xếp lệnh trước, rồi mới chạy.</p><div class="row" id="cm"><button class="btn" data-c="T">Tiến</button><button class="btn" data-c="L">Rẽ trái</button><button class="btn" data-c="R">Rẽ phải</button></div><div class="out" id="cl" aria-live="polite"></div><div class="row"><button class="btn main" id="run">Chạy</button><button class="btn" id="un">Bỏ lệnh cuối</button><button class="btn" id="clr">Xóa hết</button></div>`,
 quiz:quiz('Đổi thứ tự hai lệnh trong thuật toán thì sao?',['Kết quả có thể khác','Luôn như cũ','Máy tự sửa lại'],0,'Thứ tự là một phần của thuật toán, đổi thứ tự có thể đổi kết quả.'),
 home(){this.p=[0,0];this.d=0;this.bot.position.set(gx(0),Y,gz(0));this.bot.rotation.y=0},
 show(s){$('#cl').textContent=s||(this.cmds.length?this.cmds.map((c,i)=>i+1+'. '+{T:'Tiến',L:'Rẽ trái',R:'Rẽ phải'}[c]).join('  '):'Chưa có lệnh nào. Robot đang nhìn về phía trên.')},
 async run(){if(this.busy||!this.cmds.length)return;this.busy=true;this.home();let msg='';const say=s=>K.active===5&&this.show(s);
  for(const c of [...this.cmds]){if(K.active!==5)break;
   if(c==='T'){const[dx,dy]=[[0,1],[1,0],[0,-1],[-1,0]][this.d],x=this.p[0]+dx,y=this.p[1]+dy;
     if(x<0||y<0||x>4||y>4||rocks.includes(x+','+y)){await tween(260,k=>{this.bot.position.y=Y+Math.sin(k*Math.PI)*.2});msg='Robot bị chặn. Xem lại lệnh rồi chạy tiếp nhé.';break}
     const a=this.p;this.p=[x,y];await tween(380,k=>{const q=ease(k);this.bot.position.set(lerp(gx(a[0]),gx(x),q),Y+Math.sin(q*Math.PI)*.12,lerp(gz(a[1]),gz(y),q))})
   }else{const s=c==='L'?1:-1,a=this.bot.rotation.y;this.d=(this.d-s+4)%4;await tween(300,k=>{this.bot.rotation.y=a+s*Math.PI/2*ease(k)})}}
  const win=this.p+''==='4,4';if(win)await tween(700,k=>{this.bot.position.y=Y+Math.abs(Math.sin(k*Math.PI*2))*.4});
  say(win?'Tới đích sau '+this.cmds.length+' lệnh! Còn cách nào ngắn hơn không?':msg||'Hết lệnh mà chưa tới cờ. Thêm lệnh rồi chạy lại.');this.busy=false},
 init(){if(!this.busy)this.home();$('#cm').onclick=e=>{const c=e.target.dataset.c;if(c&&!this.busy&&this.cmds.length<24){this.cmds.push(c);this.show()}};$('#run').onclick=()=>this.run();$('#un').onclick=()=>{if(!this.busy){this.cmds.pop();this.show()}};$('#clr').onclick=()=>{if(!this.busy){this.cmds=[];this.home();this.show()}};this.show()}});
{rocks.forEach(k=>{const[c,r]=k.split(',').map(Number);tree(gx(c),gz(r),.6,'#2f8a66')});
 const f=cut(rect(.06,1.3,.01),C.ink);on(f,cut(poly([[0,0],[.6,.22],[0,.44]]),C.coral),.03,.84,0);stand(f,gx(4)-.15,gz(4)-.2);
 const steps=['Bắt đầu','Xếp lệnh','Chạy thử','Sửa lại'];steps.forEach((s,i)=>{const m=cut(rect(1.9,.95+(3-i)*.62,.1),[C.coral,C.sun,C.leaf,C.blue][i]);on(m,label(s,.46,i===1?C.ink:'#fff'),0,.65+(3-i)*.62,.045);stand(m,-2.5+i*.32,-1.9+i*.52)});
 const b=new T.Group(),box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;b.add(m)};
 box(.38,.3,.3,C.coral,0,.2,0);box(.32,.24,.28,'#fff',0,.48,0);box(.07,.07,.02,C.ink,-.08,.5,-.15);box(.07,.07,.02,C.ink,.08,.5,-.15);box(.03,.16,.03,C.ink,0,.67,0);box(.09,.09,.09,C.sun,0,.77,0);box(.12,.02,.2,C.sun,0,.61,-.05);
 K.cur.g.add(b);K.cur.bot=b}

}});
