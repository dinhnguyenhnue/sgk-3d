/* Bài học Tin học theo khuôn hai trang. Trang trái: đoán, từng phần của bài, hay nhầm, bảng, ghi nhớ, em thử, tự kiểm tra.
   Trang phải: mỗi phần một cảnh (canh-bai.js, canh-may.js). Hàng nút: Mở đầu, 1…n, Ghi nhớ, Tự kiểm tra.
   Có giọng đọc thì cảnh đi theo lời; không thì đi theo tốc độ đọc. Dữ liệu: tin-du-lieu.js, tin-tu-soan.js, tin-the.js. */
window.BAI_HOC=(K,DV,{soBai,nhom,dam,tho,esc,lop,TN})=>{
const TD=K.TD,CB=CANH_BAI(K,DV),BC=BAN_CHAY(K,{esc}),D=n=>[...Array(n).keys()],$=x=>document.querySelector(x);
/* tên các mục có mặt trong lời thì thành chữ chạm được */
const loiCham=(x,ten)=>{const l=x.toLowerCase(),O=[];ten.forEach((t,i)=>{t=tho(t).toLowerCase().replace(/[.:…]+$/,'');if(t.length<2)return;for(let p=l.indexOf(t);p>=0;p=l.indexOf(t,p+1)){const e=p+t.length;if(!/[\p{L}\d]/u.test(l[p-1]||' ')&&!/[\p{L}\d]/u.test(l[e]||' ')&&!O.some(o=>p<o[1]&&e>o[0])){O.push([p,e,i]);break}}});
  let r='',a=0;O.sort((p,q)=>p[0]-q[0]).forEach(([p,e,i])=>{r+=esc(x.slice(a,p))+`<button class="chi" data-b="${i}">${esc(x.slice(p,e))}</button>`;a=e});return r+esc(x.slice(a))};
return(ma,ch)=>{
  const b=TIN[ma],Th=window.TIN_THE?.[ma]||{c:{}},g=lop(ma),nC=b.b.length;
  const s=K.newSpread({doi:1,tab:`Bài ${soBai(ma)}. ${b.t}`,ten:b.t,soT:soBai(ma),ma,nhom:nhom(ma),color:ch.mau,ch}),st={},ds={},sua={}; // sua: đoạn mã học sinh đã sửa, thay cho đoạn gốc
  const moi=()=>Object.assign(st,{doan:null,Q:b.q.map(K.xao),sai:b.q.map(()=>[])});moi();
  TD.giayDoi(s,`Tin học ${g}: ${s.nhom}`,`Bài ${soBai(ma)}`,ch.mau);
  let X=null,dang=null,dau=0;const la=()=>K.spreads[K.active]===s;

  /* ----- cảnh ----- */
  const dung=(k,q)=>{const c=k==='mo'?{...b.d,vt:Th.o,loi:'Đoán thử câu hỏi, rồi bấm số 1 để xem mô hình trả lời.'}:sua[q]||{...b.b[q],vt:Th.c[q]?.v},ten=k+q+(sua[q]?'*'+sua[q].lan:'');if(dang===ten&&X)return X;X?.huy?.();dang=ten;K.don(s);
    K.voi(s,()=>{const kit=K.BC.bo(s);K.BC.gan(s,kit);const B=CB(s,kit,{ma,g:g+(q||0),q,cau:Th.c[q]?.s,L:Th.c[q]?.l||[],nhay:j=>s.may.nhay(j+dau),tl:i=>traLoi(q,i)});
      X=k==='mo'?B.mo(c):k==='nho'?B.nho(b.r):k==='hoi'?B.hoi(st.Q[q],st.sai[q]):(B[c.k]||B.c)(c);
      s.tick=(t,dt)=>{kit.nguois.forEach(o=>o.cham(t+o.le,o.kd));kit.songs.forEach(f=>f(t));B.tick0(t,dt);X?.tick?.(t,dt)}});
    if(la())K.hien(s);return X};
  const nghe=(a,m,le=0)=>(den,het)=>{if(!b.am||!a||!K.coTieng())return 0;K.doc(ma,a,m||null,i=>den(i+le));K.hetDoc(het);return 1};
  const buocCanh=q=>{const c=sua[q]||b.b[q],t=Th.c[q]||{},m=c.tb||t.m;dau=+!!(t.d&&(!m||m[0]>1.4));const x=dung('canh',q),cu=$('#cb'+q);
    if(!'mkl'.includes(c.k)&&x.n>1&&x.n<13&&!ds[q]){ds[q]=D(x.n).map(x.the);const o=cu?.querySelector('.bc');if(o){o.innerHTML=veDs(q);ganBuoc(cu,q)}}
    const B=D(x.n).map(i=>[...x.the(i).map(esc),async()=>{danh(q,i,x);await x.buoc(i)}]);if(dau)B.unshift([esc(tho(c.h)),esc(t.d),async()=>danh(q,-1,x)]);return B};
  const C={tuDo:1,st:{},nut:[
    {ten:'Mở đầu',buoc:()=>{const x=dung('mo');return[[...x.the(0).map(esc),async()=>{}]]},nghe:nghe(b.d.a)},
    ...b.b.map((c,q)=>({ten:esc(tho(c.h)),so:q+1,buoc:()=>buocCanh(q),nghe:(den,het)=>sua[q]?0:nghe(c.a,c.tb||Th.c[q]?.m||c.tm,dau)(den,het)})),
    {ten:'Ghi nhớ',buoc:()=>{const x=dung('nho');dau=0;return D(x.n).map(i=>[...x.the(i).map(esc),()=>x.buoc(i)])},nghe:nghe(b.ra,Th.r)},
    {ten:'Tự kiểm tra',tay:1,buoc:()=>{dau=0;return st.Q.map((q,i)=>[`Câu ${i+1} trên ${st.Q.length}`,st.sai[i].includes(q[2])?esc(tho(q[3])):'Chọn đáp án trên mô hình hoặc trong phần chữ.',async()=>{dung('hoi',i)}])}}],
    ve(){if(!X)dung('mo')}};
  s.may=TD.taoMay(s);
  s.khiChay=i=>{const e=i&&i<=nC?$('#cb'+(i-1)):i===nC+1?$('#nho'):i===nC+2?$('#hoi'):null;$('#chu').querySelectorAll('.cb.dang').forEach(x=>x.classList.remove('dang'));if(!e){if(!i)TD.cuon($('#chu h1'),1);return}if(i<=nC){e.classList.add('mo','dang')}TD.cuon(e,1)};
  /* tô bước đang nói trong trang chữ */
  const danh=(q,i,x)=>{const e=$('#cb'+q);if(!e)return;e.querySelectorAll('.bc li').forEach((l,j)=>l.classList.toggle('dang',j===i));const d=x.dong?x.dong(i):i,L=e.querySelectorAll('.code:not(.ra) span');L.forEach((l,j)=>l.classList.toggle('hl',i>=0&&j===d));
    const o=L.length?L[d]:e.querySelectorAll('.bc li')[i],h=$('#chu');if(o&&i>0){const y=o.offsetTop-h.offsetTop-h.scrollTop;if(y<0||y+o.offsetHeight>h.clientHeight*.84)TD.cuon(o,0,.45)}};

  /* ----- trang chữ ----- */
  const veDs=q=>(ds[q]||[]).map(([a,c],i)=>`<li data-b="${i}"><button><i>${i+1}</i><span><b>${esc(a)}</b>${c?' '+esc(c):''}</span></button></li>`).join('');
  const khoiChu=t=>{let a=esc(t).replace(/\[(.*?)\]/g,'<u>$1</u>').replace(/\{(.*?)\}/g,'<u class="o">$1</u>'),b;
    do{b=a;a=a.replace(/\(([^()]*)\)/g,'<u class="p">$1</u>')}while(a!==b);return a};
  const phan=(c,q)=>{const ten=Array.isArray(c.i)&&!'mbl'.includes(c.k)?c.i.map(x=>x[1]):[];return`<section class="cb${ds[q]?' mo':''}" id="cb${q}"><h2><button class="sc" data-nut="${q+1}" aria-label="Chạy mô hình phần ${q+1}">${q+1}</button><span>${dam(c.h)}</span></h2><p>${loiCham(c.x,ten)}</p>${c.k==='m'?`<div class="banchay" id="bc${q}"></div>`:c.k==='l'?`<div class="khoi">${c.i.map(([k,t,lv],i)=>`<div class="kh-${k}" data-d="${i}" style="margin-left:${lv*1.4}em">${khoiChu(t)}</div>`).join('')}</div>`:''}${c.g?`<p class="luu">${dam(c.g)}</p>`:''}<ol class="bc">${veDs(q)}</ol></section>`};
  const phuong=(op,l)=>op.map((o,i)=>`<button data-p="${i}" class="${l(i)}"><i>${'ABCD'[i]}</i><span>${dam(o)}</span></button>`).join('');
  const veDoan=()=>{const [h,op]=st.Q[0],d=st.doan;return`<h2>Đoán trước khi xem</h2><p>${dam(h)}</p><div class="pa">${phuong(op,i=>d===i?'em':'')}</div><p class="kq" aria-live="polite">${d==null?'':`Em đoán ${'ABCD'[d]}. Xem hết các phần rồi trả lời lại ở cuối bài nhé.`}</p>`};
  const veHoi=()=>`<h2>Tự kiểm tra</h2>${st.Q.map(([h,op,da,vi],q)=>{const L=st.sai[q],x=L.includes(da);return`<div data-q="${q}"><p><b>${q+1}. ${dam(h)}</b>${!q&&st.doan!=null&&!L.length?` Lúc đầu em đoán ${'ABCD'[st.doan]}.`:''}</p><div class="pa">${phuong(op,i=>L.includes(i)?(i===da?'ok':'no'):'')}</div><p class="kq" aria-live="polite">${x?`<b>Đúng rồi.</b> ${dam(vi)}${L.length>1?' Câu này chỉ tính lần chọn đầu.':''}`:L.length?'Chưa đúng, em xem lại mô hình rồi chọn lại nhé.':''}</p></div>`}).join('')}${ketQua()}`;
  const du=()=>st.sai.every((l,j)=>l.includes(st.Q[j][2])),ketQua=()=>{if(!du())return'';const d=st.sai.filter(l=>l.length===1).length,n=st.Q.length;return`<p class="luu"><b>${d===n?`Em đúng cả ${n} câu ngay lần đầu.`:`Em đúng ngay ${d} trên ${n} câu.`}</b> ${d===n?'Bài này đã xong.':'Làm lại, đúng cả ngay lần đầu thì bài được tính là xong.'} <button class="chi" id="lamlai">Làm lại</button></p>`};
  s.noiDung=()=>{const t=Th,tn=TN[ma]||[],th=(window.LIEN_TONG_HOP?.(ma)||[]).filter(x=>!tn.includes(x[1]));return`<h1>${esc(b.t)}</h1><p class="mo">${b.d.x?`<b>${dam(b.d.h)}</b> ${esc(b.d.x)}`:dam(b.d.h)}</p><section class="doan" id="doan">${veDoan()}</section>${b.b.map(phan).join('')}${t.n?`<section class="nham"><h2>Hay nhầm</h2><p class="sai">${esc(t.n[0])}</p><p class="dg">${esc(t.n[1])}</p></section>`:''}${t.b?`<h2>${esc(t.b[0])}</h2><div class="cuon"><table><tr>${t.b[1].map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${t.b[2].map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table></div>`:''}<section class="nho" id="nho"><h2>Ghi nhớ</h2><ul>${b.r.map(r=>`<li>${dam(r)}</li>`).join('')}</ul></section>${t.t?`<h2>Em thử</h2><p>${esc(t.t)}</p>`:''}${tn.length?`<p>Muốn nghịch sâu hơn, mở trang thí nghiệm ${tn.map((x,j)=>`<button class="chi" data-tn="${j+1}">${x}</button>`).join(', ')}.</p>`:''}${th.length?`<p>Cùng chủ đề trong quyển Tin học tổng hợp: ${th.map(([m,x])=>`<button class="chi" data-th="${m}">${x}</button>`).join(', ')}.</p>`:''}<section class="hoi" id="hoi">${veHoi()}</section><details><summary>Yêu cầu cần đạt</summary><ul>${b.o.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`};
  const ganBuoc=(e,q)=>e.querySelectorAll('.bc li').forEach(l=>l.onclick=()=>toi(q,+l.dataset.b));
  /* tới bước j của phần q, đang ở phần khác thì mở phần đó trước */
  const toi=(q,j)=>{const m=s.may;if(m.dang===q+1)return m.nhay(j+dau);m.chay(q+1).then?.(()=>0);setTimeout(()=>m.dang===q+1&&m.nhay(j+dau),60)};
  const ganHoi=()=>{const e=$('#hoi');e.querySelectorAll('[data-q] [data-p]').forEach(x=>x.onclick=()=>traLoi(+x.closest('[data-q]').dataset.q,+x.dataset.p));const l=$('#lamlai');if(l)l.onclick=()=>{moi();veLai();s.may.chay(nC+2)}};
  const ganDoan=()=>$('#doan').querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{if(st.sai.some(l=>l.length))return;st.doan=+x.dataset.p;K.hieu('chon');X?.vui?.();veLai()});
  const veLai=()=>{if(!la())return;const f=document.activeElement?.dataset?.p,o=document.activeElement?.closest?.('#doan,[data-q]');const n=o&&(o.id?'#doan':`[data-q="${o.dataset.q}"]`);$('#doan').innerHTML=veDoan();$('#hoi').innerHTML=veHoi();ganDoan();ganHoi();if(f!=null&&n)$(`${n} [data-p="${f}"]`)?.focus({preventScroll:true})};
  const traLoi=(q,i)=>{const da=st.Q[q][2],L=st.sai[q];if(L.includes(da)||L.includes(i))return;L.push(i);const ok=i===da;K.hieu(ok?'dung':'sai');if(dang==='hoi'+q){X.cham(i);if(s.may.dang===nC+2)TD.datThe(ok?'Đúng rồi':'Chưa đúng',ok?esc(tho(st.Q[q][3])):'Nhớ lại phần mô hình rồi chọn lại nhé. Điểm chỉ tính lần chọn đầu.',s,s.may.buoc)}
    if(du()){const d=st.sai.filter(l=>l.length===1).length;K.diem(ma,d,st.Q.length);if(d===st.Q.length){K.xong(ma);K.hieu('thang')}}veLai()};
  s.gan=e=>{e.querySelectorAll('[data-nut]').forEach(x=>x.onclick=()=>s.may.chay(+x.dataset.nut));b.b.forEach((c,q)=>{const o=$('#cb'+q);ganBuoc(o,q);o.querySelectorAll('p .chi[data-b]').forEach(x=>x.onclick=()=>toi(q,+x.dataset.b));const chamDong=i=>{const m=s.may,di=()=>{const j=X?.dongToi?X.dongToi(i):i;if(j>=0)m.nhay(j+dau)};if(m.dang===q+1)di();else{m.chay(q+1);setTimeout(di,60)}};
      if(c.k==='m'){const h=o.querySelector('.banchay');h.cham=chamDong;BC.tao(h,{kh:ma+'/'+(q+1),c,ten:c.h,khi:c2=>{if(c2)c2.lan=(sua[q]?.lan||0)+1;if(!c2&&!sua[q])return;sua[q]=c2;s.may.chay(q+1)}})}else o.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>chamDong(+x.dataset.d))});
    e.querySelectorAll('[data-th]').forEach(x=>x.onclick=()=>K.moTrang('tong-hop',x.dataset.th));e.querySelectorAll('[data-tn]').forEach(x=>x.onclick=()=>K.go(K.active+ +x.dataset.tn));ganDoan();ganHoi()};

  /* ----- vòng đời của trang ----- */
  s.dung=()=>{if(s.may.canh)return;s.may.dat(C)};
  s.den=()=>s.may.chay(0);
  s.phim=e=>{const i=e.key.length===1?'abcd'.indexOf(e.key.toLowerCase()):-1;if(i<0||s.may.dang!==nC+2)return false;const q=s.may.buoc;if(st.Q[q]?.[1][i]!=null)traLoi(q,i);return true};
  s.roi=()=>{X?.huy?.();s.may.bo();BC.roi();setTimeout(()=>{if(!la()&&!s.may.canh){K.don(s);X=dang=null;for(const k in ds)delete ds[k];for(const k in sua)delete sua[k];if(du())moi()}},900)};
  s.thu={st,b,get canh(){return X},traLoi};
  return s}};
