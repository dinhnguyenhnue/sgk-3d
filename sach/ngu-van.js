SACH.push({id:'ngu-van',ten:'Ngữ văn',dong:['Ngữ','văn'],mau:'#b23a48',
bia(g,w,h){g.fillStyle='#fff3dc';g.beginPath();g.moveTo(w*.2,h-120);g.quadraticCurveTo(w*.35,h*.55,w*.85,h*.4);g.quadraticCurveTo(w*.8,h*.75,w*.3,h-190);g.fill();g.strokeStyle='#17302a';g.lineWidth=12;g.beginPath();g.moveTo(w*.12,h-60);g.quadraticCurveTo(w*.4,h*.7,w*.8,h*.44);g.stroke()},
trang(K){const {T,C,bai,solid,dots,ball,box,cyl,cone,grp,at,rod,ring,label,cut,rect,poly,on,screen,words,tween,ease,M}=K;
bai({tab:'Nghị luận',t:['Ngôi nhà','nghị luận'],bg:'#f2c1b8',h:'Bài văn đứng vững nhờ cột nào?',p:'Luận đề là mái nhà. Luận điểm là các cột đỡ mái. Lí lẽ và bằng chứng là nền móng. Bật từng phần để dựng.',
 ctl:[{id:'k',label:'Phần đã có',multi:1,opts:['Bằng chứng','Lí lẽ','Luận điểm','Luận đề'],val:[1,1,0,0]}],
 q:['Số liệu, câu chuyện thật đưa vào bài nghị luận đóng vai trò gì?',['Luận đề','Bằng chứng','Kết bài'],1,'Đó là bằng chứng, giúp lí lẽ đáng tin hơn.']},s=>{
 const tag=(t,w)=>{const m=cut(rect(w,.42,.05),C.paper);on(m,label(t,.34),0,.21,.045);return m};
 const a=grp(at(box(4.4,.4,1.8,'#8d6b58'),0,.2,0),at(tag('Bằng chứng',1.7),0,0,.92)),b=grp(at(box(3.9,.36,1.5,'#c99a6b'),0,.18,0),at(tag('Lí lẽ',1),0,0,.78)),c=grp(...[-1.4,0,1.4].map(x=>at(cyl(.2,.24,1.4,'#fff3dc'),x,.7,0)),at(tag('Luận điểm',1.5),0,.5,.3)),r=cone(2.7,1,C.coral,4);r.rotation.y=Math.PI/4;r.scale.z=.55;const d=grp(at(r,0,.5,0),at(tag('Luận đề',1.3),0,.15,1.05));
 const P=[a,b,c,d],Y=[0,.4,.76,2.16];P.forEach((p,i)=>solid(p,0,-1,Y[i]));
 s.upd=({k})=>{let ok=1;P.forEach((p,i)=>{p.visible=!!k[i];const lech=!!k[i]&&!ok;p.rotation.z=lech?.07*(i%2?1:-1):0;if(!k[i])ok=0});const m=['bằng chứng','lí lẽ','luận điểm','luận đề'].filter((_,i)=>!k[i]);return m.length?`Còn thiếu ${m.join(', ')}. ${k[3]||k[2]?'Phần phía trên đang chênh vênh.':''}`:'<b>Đủ bốn phần.</b> Người đọc biết bạn muốn nói gì, vì sao và dựa vào đâu.'}});
bai({tab:'Cốt truyện',t:['Ngọn núi','cốt truyện'],bg:'#bcd3e8',h:'Leo lên tới cao trào',p:'Nhiều truyện đi theo hình ngọn núi. Kéo viên bi để đi qua từng chặng.',
 ctl:[{id:'x',label:'Chặng',min:0,max:4,step:1,val:0,fmt:x=>['Mở đầu','Thắt nút','Cao trào','Gỡ nút','Kết thúc'][x]}],
 q:['Đoạn căng thẳng nhất của truyện gọi là gì?',['Mở đầu','Cao trào','Gỡ nút'],1,'Cao trào là đỉnh núi, nơi xung đột bật ra mạnh nhất.']},s=>{
 const Z=[[-3,.35],[-1.6,1.1],[0,2.7],[1.6,1.2],[3,.45]],sh=poly([[-3.6,0],[3.6,0],[3.4,.3],...[...Z].reverse(),[-3.4,.25]]),m1=cut(sh,'#5b8fbf',.5),m2=cut(poly([[-3.6,0],[3.6,0],[2.4,1.1],[1.1,.7],[-.6,1.7],[-2.2,.8]]),'#7fb0d6',.3);solid(m2,0,-2.1);solid(m1,0,-1.6);on(m1,cut(poly([[-.62,2],[.0,2.7],[.65,2.1],[.3,2.2],[0,2],[-.3,2.2]]),'#fff'),0,0,.5);
 const b=ball(.2,C.coral);b.position.set(-3,.55,.25);solid(b,0,-1.6);b.position.set(-3,.55,.25);Z.forEach(([x,y],i)=>on(m1,cut(K.disc(.09),C.sun),x*.97,y-.25,.51));let run=0;
 const D=['Giới thiệu nhân vật, nơi chốn. Mọi thứ còn yên.','Một sự việc phá vỡ sự yên ổn, nhân vật phải lựa chọn.','Xung đột căng nhất, không thể lùi lại.','Hệ quả lộ ra, các nút lần lượt được mở.','Nhân vật đã khác. Người đọc giữ lại một dư âm.'];
 s.upd=({x})=>{const id=++run,a=b.position.clone(),[u,v]=Z[x];tween(500,k=>{if(id!==run)return;const q=ease(k);b.position.x=a.x+(u-a.x)*q;b.position.y=a.y+(v+.2-a.y)*q+Math.sin(q*Math.PI)*.35});return D[x]}});
bai({tab:'Tu từ',t:['Vầng trăng','bốn cách tả'],bg:'#c9bfe6',h:'Một mặt trăng, bốn biện pháp',p:'Cùng một hình ảnh, đổi biện pháp tu từ là đổi cảm giác của câu văn.',
 ctl:[{id:'k',label:'Biện pháp',opts:['So sánh','Ẩn dụ','Nhân hóa','Điệp ngữ'],val:0}],
 q:['"Gió thì thầm kể chuyện với hàng tre" dùng biện pháp nào?',['Nhân hóa','So sánh','Điệp ngữ'],0,'Gió được gán hành động của con người: thì thầm, kể chuyện.']},s=>{
 const back=cut(rect(6.6,3,.1),'#2b2f5c');solid(back,0,-2);for(let i=0;i<16;i++)on(back,cut(K.disc(.03),'#fff'),-3+i*.4,.4+(i*37%23)/23*2.4);
 const M1=ball(.62,'#ffe7a3'),dia=grp(cyl(.66,.5,.1,'#9fb0bd'),at(cyl(.46,.46,.02,'#c9d5dd'),0,.06,0)),f2=grp(at(ball(.07,C.ink),-.2,.1,.6),at(ball(.07,C.ink),.2,.1,.6)),mi=ring(.2,.03,C.ink,Math.PI);mi.rotation.z=Math.PI;mi.position.set(0,-.1,.58);f2.add(mi);dia.rotation.x=1.2;
 const A=solid(grp(M1,f2),0,-1.2,1.9),B=solid(grp(dia),0,-1.2,1.9),E=[solid(grp(ball(.45,'#ffe7a3')),-2,-1.2,1.6),solid(grp(ball(.45,'#ffe7a3')),2,-1.2,1.6)];
 const nha=grp(at(box(1.1,.7,.7,'#fff3dc'),0,.35,0),at(box(.25,.4,.05,C.sun),0,.35,.36)),mai=cone(.95,.5,C.coral,4);mai.rotation.y=Math.PI/4;nha.add(at(mai,0,.95,0));solid(nha,2.4,.3);K.tree(1.3,.4,.8);
 const S=['Trăng tròn <b>như</b> chiếc đĩa bạc.','<b>Chiếc đĩa bạc</b> treo lơ lửng đầu ngõ.','Trăng <b>ghé cửa sổ chào</b> em.','<b>Trăng soi</b> sân, <b>trăng soi</b> ngõ, <b>trăng soi</b> lối em về.'],W=['Đặt hai sự vật cạnh nhau, có từ so sánh.','Gọi thẳng trăng bằng tên vật khác, người đọc tự liên tưởng.','Trăng có hành động của con người.','Lặp lại để tạo nhịp và nhấn mạnh.'];
 s.upd=({k})=>{A.visible=k!==1;B.visible=k<2;f2.visible=k===2;A.position.x=k===0?-.9:k===2?1.2:0;A.position.y=k===2?-.25:0;B.position.x=k===0?.9:0;E.forEach(e=>e.visible=k===3);return S[k]+'<br>'+W[k]};
 s.tick=(t,dt,v)=>{A.rotation.z=v.k===2?Math.sin(t*2)*.12:0}});
}});
