SACH.push({id:'lich-su',ten:'Lịch sử',mau:'#8a4b22',
bia(g,w,h){g.strokeStyle='#f0c987';for(let i=0;i<7;i++){g.lineWidth=i%2?26:10;g.beginPath();g.arc(w/2,h*.68,50+i*52,0,7);g.stroke()}g.fillStyle='#f0c987';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(w/2+Math.cos(a-.12)*50,h*.68+Math.sin(a-.12)*50);g.lineTo(w/2+Math.cos(a)*150,h*.68+Math.sin(a)*150);g.lineTo(w/2+Math.cos(a+.12)*50,h*.68+Math.sin(a+.12)*50);g.fill()}},
trang(K){const {T,C,bai,solid,ball,box,cyl,cone,grp,at,rod,cut,rect,poly,on,label,screen,words,tween,ease,f,M}=K;
bai({tab:'Bạch Đằng',t:['Bạch Đằng','năm 938'],bg:'#e3c79a',h:'Mượn thủy triều làm vũ khí',p:'Ngô Quyền cho đóng cọc nhọn dưới lòng sông. Kéo mực nước để thấy vì sao phải chờ triều rút.',
 ctl:[{id:'n',label:'Mực nước triều',min:0,max:100,step:5,val:100,fmt:x=>x+'%'}],
 q:['Thời điểm quân ta tổng phản công là khi nào?',['Triều đang lên cao nhất','Triều rút, cọc nhô lên','Lúc trời bão'],1,'Triều rút nhanh, thuyền giặc mắc cọc và vỡ, quân ta đánh úp.']},s=>{
 solid(grp(box(7,.12,3,'#9b7b4c')),0,-.9,.06);const nuoc=box(6.9,1,2.9,new T.MeshStandardMaterial({color:'#3f8fb0',transparent:true,opacity:.72,roughness:.15}));nuoc.castShadow=false;const w=grp(nuoc);solid(w,0,-.9,.12);
 for(let i=0;i<30;i++){const x=(i%10-4.5)*.42,z=(Math.floor(i/10)-1)*.75+(i%2)*.2,c=grp(at(cyl(.07,.07,.75,'#5d4023',8),0,.37,0),at(cone(.075,.25,C.ink,8),0,.86,0));c.rotation.z=-.3;solid(c,x,-1+z,.1)}
 const boat=(x,z)=>{const h=cut(poly([[-.75,.35],[-.5,0],[.5,0],[.8,.4]]),'#7a3b26',.45);h.position.z=-.22;const b=grp(h,at(rod(.03,C.ink,[0,0,0],[0,1.4,0]),0,.1,0),at(cut(poly([[0,0],[.7,.1],[.6,.9],[0,1]]),'#f1e3c2'),.02,.4,0));solid(b,x,z,.1);return b},B=[boat(-1.7,-1.5),boat(.2,-.5),boat(1.9,-1.4)];
 let lv=1;s.tick=(t,dt,v)=>{const g=v.n/100;lv+=(g-lv)*K.em(dt,4);const h=.15+lv*1.15;nuoc.scale.y=h;nuoc.position.y=h/2;const mac=h<1.05;B.forEach((b,i)=>{b.position.y=Math.max(.78,h-.12)+(mac?0:Math.sin(t*1.6+i)*.04);b.rotation.z=mac?[.28,-.22,.3][i]:Math.sin(t+i)*.04;b.rotation.x=mac?.15:0})};
 s.upd=({n})=>n>80?'Triều cao, cọc chìm hẳn. Thuyền nhẹ của ta ra khiêu chiến, nhử quân Nam Hán vượt qua bãi cọc.':n>45?'Nước bắt đầu rút, đầu cọc lấp ló dưới đáy thuyền.':'Cọc nhô lên, thuyền lớn mắc kẹt. Chiến thắng này chấm dứt hơn một nghìn năm Bắc thuộc.'});
bai({tab:'1945–1975',t:['Năm mốc','ba mươi năm'],bg:'#efb9a4',h:'Từ độc lập tới thống nhất',p:'Chọn một mốc để cột của năm đó vươn lên và đọc sự kiện chính.',
 ctl:[{id:'k',label:'Chọn năm',opts:['1945','1954','1968','1973','1975'],val:0}],
 q:['Hiệp định Paris về Việt Nam được kí năm nào?',['1954','1968','1973'],2,'Hiệp định Paris được kí ngày 27/1/1973.']},s=>{
 solid(grp(box(7,.08,.5,'#a4552f')),0,-.6,.04);const Ys=[1945,1954,1968,1973,1975],X=[-3,-1.4,.3,1.65,2.9],P=Ys.map((y,i)=>{const c=box(.7,1,.7,i%2?C.sun:C.coral),t=screen(1.02,.48);solid(grp(c),X[i],-.9);const g=grp(t);solid(g,X[i],-.52);words(t,String(y),64);return[c,g]}),co=cut(rect(1,.62,.01),'#d42a23');
 const st=[];for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.085:.22;st.push([Math.cos(a)*r,Math.sin(a)*r])}on(co,cut(poly(st),'#ffd93b',.02),0,.31);const flag=grp(rod(.03,C.ink,[0,0,0],[0,1.3,0]),at(co,.52,.66,0));solid(flag,0,-.9);
 let cur=[.4,.4,.4,.4,.4];const D=['<b>2/9/1945</b>: Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa.','<b>7/5/1954</b>: Chiến thắng Điện Biên Phủ. Tháng 7, Hiệp định Giơ-ne-vơ được kí.','<b>Tết Mậu Thân 1968</b>: Tổng tiến công và nổi dậy, làm lung lay ý chí xâm lược của Mỹ.','<b>27/1/1973</b>: Kí Hiệp định Paris. Mỹ phải rút quân khỏi miền Nam.','<b>30/4/1975</b>: Chiến dịch Hồ Chí Minh toàn thắng, miền Nam được giải phóng.'];
 s.upd=({k})=>D[k];s.tick=(t,dt,v)=>P.forEach(([c],i)=>{const g=i===v.k?1.5:.4;cur[i]+=(g-cur[i])*K.em(dt,6);c.scale.y=cur[i];c.position.y=cur[i]/2;if(i===v.k)flag.position.set(X[i],cur[i],0)})});
bai({tab:'ASEAN',t:['ASEAN','lớn dần'],bg:'#b8d6cf',h:'Từ năm nước tới mười một nước',p:'Mỗi cột là một thành viên. Kéo năm để xem ai gia nhập khi nào.',
 ctl:[{id:'y',label:'Năm',min:1967,max:2025,val:1967,fmt:x=>String(x)}],
 q:['Việt Nam gia nhập ASEAN năm nào?',['1986','1995','1999'],1,'Việt Nam gia nhập ngày 28/7/1995, là thành viên thứ bảy.']},s=>{
 const N=[['Indonesia',1967],['Malaysia',1967],['Philippines',1967],['Singapore',1967],['Thái Lan',1967],['Brunei',1984],['Việt Nam',1995],['Lào',1997],['Myanmar',1997],['Campuchia',1999],['Timor-Leste',2025]];solid(grp(cyl(2.6,2.7,.14,'#2d5f86',64)),0,-.7,.07);
 const P=N.map(([n,y],i)=>{const a=Math.PI/2+i*2*Math.PI/11,c=cyl(.2,.22,1.5,n==='Việt Nam'?C.coral:C.sun,20);solid(grp(c),Math.cos(a)*2,-.7-Math.sin(a)*1.75,.14);return{c,n,y,h:0}});
 s.upd=({y})=>{const I=P.filter(p=>p.y<=y),m=I.filter(p=>p.y===y);return `Năm ${y}: <b>${I.length} thành viên</b><br>${m.length?'Vào năm này: '+m.map(p=>p.n).join(', ')+'.':'Mới nhất: '+I.filter(p=>p.y===I.at(-1).y).map(p=>p.n).join(', ')+' ('+I.at(-1).y+').'}`};
 s.tick=(t,dt,v)=>P.forEach(p=>{p.h+=((p.y<=v.y?1:.04)-p.h)*K.em(dt,6);p.c.scale.y=Math.max(.02,p.h);p.c.position.y=p.h*.75})});
}});
