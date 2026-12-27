/* Hai kiểu trang của quyển Tin học tổng hợp, dựng từ những gì các bài học đã có.
   TRANG_CANH(K, DV) → {canh(o, ch), on(o, ch), lien(s, mã các bài)}
   canh: o.phan = [['mã bài/số cảnh', tên mục, lời], …]. Mỗi mục một nút dưới sách, mở đúng cảnh đó; có giọng đọc thì mô hình đi theo lời. {ma} trong lời là khung mã sửa và chạy được.
   on:   o.on = ['mã bài', …]. Mỗi lần mở rút sáu câu hỏi của các bài đó, trả lời trên mô hình hoặc trong phần chữ. */
window.TRANG_CANH=(K,DV)=>{
const TD=K.TD,CB=CANH_BAI(K,DV),D=n=>[...Array(n).keys()],esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),sao=(s,b)=>String(s??'').replace(/\\\*/g,'\u0001').replace(/\*([^*]+)\*/g,b).replace(/\u0001/g,'*'),tho=s=>sao(s,'$1'),dam=s=>sao(esc(s),'<b>$1</b>'),BC=BAN_CHAY(K,{esc}),$=x=>document.querySelector(x);
const tenBai=ma=>{const[,g,n,x]=ma.match(/^(\d+)\.0?(\d+)(\w?)$/);return[`Lớp ${g}`,`bài ${n}${/[ab]/.test(x)?x.toUpperCase():''}`]};
/* dải liên kết sang bài học ở cuối phần chữ */
const lien=(s,L)=>{L=[...new Set(L)].filter(m=>TIN[m]);if(!L.length)return s;const nd=s.noiDung,g=s.gan;
  s.noiDung=()=>nd()+`<section class="lien"><h2>Gặp lại trong bài học</h2><div>${L.slice(0,12).map(m=>`<button data-bai="${m}"><b>${tenBai(m).join(', ')}</b> ${esc(TIN[m].t)}</button>`).join('')}</div></section>`;
  s.gan=e=>{g(e);e.querySelectorAll('[data-bai]').forEach(b=>b.onclick=()=>K.moTrang('tin-hoc',b.dataset.bai))};return s};
/* sân khấu chung: thay cảnh, nhịp chuyển động, dọn khi rời trang */
const san=(s,nut)=>{const o={X:null,dang:null,dung(ten,f){if(o.dang===ten&&o.X)return o.X;o.X?.huy?.();K.don(s);o.dang=ten;
    K.voi(s,()=>{const kit=K.BC.bo(s);K.BC.gan(s,kit);s.chiVat=i=>s.may.chay(+i);const[B,X]=f(kit);o.X=X;s.tick=(t,dt)=>{kit.nguois.forEach(p=>p.cham(t+p.le,p.kd));kit.songs.forEach(g=>g(t));B.tick0(t,dt);o.X?.tick?.(t,dt)}});
    if(K.spreads[K.active]===s)K.hien(s);return o.X}};
  s.dung=()=>{if(!s.may.canh)s.may.dat({tuDo:1,st:{},nut,ve(){if(!o.X)nut[0].dung()}})};
  s.roi=()=>{o.X?.huy?.();s.may.bo();TD.web(null);BC.roi();setTimeout(()=>{if(K.spreads[K.active]!==s&&!s.may.canh){K.don(s);o.X=o.dang=null;s.xoa?.();s.moi()}},900)};
  s.thu={get canh(){return o.X}};return o};

const canh=(o,ch)=>{const P=o.phan,sua={};let le=0,A;
  const s=TD.trang({...o,than:(o.doan?'{doan}':'')+P.map(([,t,l],i)=>`<section class="cb mo" id="cb${i}"><h2><button class="sc" data-nut="${i}" aria-label="Chạy mô hình phần ${i+1}">${i+1}</button><span>${t}</span></h2>${l.replace('{ma}',`<div class="banchay" data-bc="${i}"></div>`)}</section>`).join('')+(o.sau||'')},ch);
  const V=P.map(([kh,t],i)=>{const[ma,q1]=kh.split('/'),q=q1-1,c=TIN[ma].b[q],Th=window.TIN_THE?.[ma]?.c?.[q]||{},g=parseInt(ma);
    const dung=()=>A.dung(i+(sua[i]?'*'+sua[i].lan:''),kit=>{const B=CB(s,kit,{ma,g:g+q,q,cau:Th.s,L:Th.l||[],nhay:j=>s.may.nhay(j+le),tl(){}}),x=sua[i]||{...c,vt:Th.v};return[B,(B[x.k]||B.c)(x)]});
    return{id:String(i),ten:t.replace(/<[^>]+>/g,''),so:i+1,dung,buoc(){const x=dung();le=sua[i]?0:+!!(Th.d&&(!(c.tb||Th.m)||(c.tb||Th.m)[0]>1.4));const L=D(x.n).map(j=>[...x.the(j).map(esc),async()=>{to(i,j);await x.buoc(j)}]);if(le)L.unshift([esc(tho(c.h)),esc(Th.d),async()=>to(i,-1)]);return L},
      nghe:(den,het)=>{const m=c.tb||Th.m||c.tm;if(sua[i]||!TIN[ma].am||!c.a||!K.coTieng())return 0;K.doc(ma,c.a,m||null,j=>den(j+le));K.hetDoc(het);return 1}}});
  A=san(s,V);
  /* tô dòng mã đang chạy, tô mục đang xem */
  const to=(i,j)=>$('#cb'+i)?.querySelectorAll('.code:not(.ra) span').forEach((x,k)=>x.classList.toggle('hl',j>=0&&k===A.X.dong?.(j)));
  s.khiChay=i=>{document.querySelectorAll('#chu .cb.dang').forEach(x=>x.classList.remove('dang'));const e=$('#cb'+i);e?.classList.add('dang');TD.cuon(e,1)};
  const g0=s.gan;s.gan=e=>{g0(e);e.querySelectorAll('[data-nut]').forEach(x=>x.onclick=()=>s.may.chay(+x.dataset.nut));
    e.querySelectorAll('[data-bc]').forEach(h=>{const i=+h.dataset.bc,[ma,q]=P[i][0].split('/'),c=TIN[ma].b[q-1];h.cham=d=>{const di=()=>{const j=A.X.dongToi?.(d);if(j>=0)s.may.nhay(j+le)};if(s.may.dang===i)di();else{s.may.chay(i);setTimeout(di,60)}};
      BC.tao(h,{kh:P[i][0],c,ten:c.h,khi:c2=>{if(c2)c2.lan=(sua[i]?.lan||0)+1;else if(!sua[i])return;sua[i]=c2;s.may.chay(i)}})})};
  s.xoa=()=>{for(const k in sua)delete sua[k]};return lien(s,[...P.map(p=>p[0].split('/')[0]),...(o.bai||[])])};

const on=(o,ch)=>{const SO=6,kho=o.on.flatMap(m=>(TIN[m]?.q||[]).map(([h,op,da,vi])=>[dam(h),op.map(dam),da,`${dam(vi)} <button class="chi" data-bai="${m}">Xem lại ${tenBai(m).join(', ').toLowerCase()}</button>`]));
  const rut=()=>{const K_=[...kho],R=[];while(R.length<SO&&K_.length)R.push(K_.splice(Math.random()*K_.length|0,1)[0]);return R},tran=t=>t.replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&amp;/g,'&');
  const s=TD.trang({...o,hoi:rut,mo:`Sáu câu rút ngẫu nhiên từ ${kho.length} câu của ${o.on.length} bài học. Chọn đáp án ngay trên mô hình hoặc ở đây. Điểm chỉ tính lần chọn đầu.`,than:`<p class="hangnut"><button class="btn" id="doiCau">Đổi sáu câu khác</button></p>${o.than||''}`},ch);
  const A=san(s,D(SO).map(i=>{const dung=()=>A.dung(i,kit=>{const B=CB(s,kit,{ma:'on',g:7+i,q:i,L:[],nhay(){},tl:j=>$(`[data-q="${i}"] [data-p="${j}"]`)?.click()}),[h,op,da]=s.st.Q[i];return[B,B.hoi([tran(h),op.map(tran),da],s.st.sai[i])]});
    return{ten:`Câu ${i+1}`,so:i+1,tay:1,dung,buoc(){dung();const x=s.st.sai[i].includes(s.st.Q[i][2]);return[[`Câu ${i+1} trên ${SO}`,x?tran(s.st.Q[i][3]).replace(/ Xem lại lớp.*$/,''):'Chọn đáp án trên mô hình hoặc trong phần chữ.',async()=>{}]]}}}));
  s.den=()=>s.may.chay(0);
  s.khiChay=i=>TD.cuon($(`#chu [data-q="${i}"]`),1);
  s.khiTra=(q,i)=>{const da=s.st.Q[q][2],ok=i===da;if(s.may.dang!==q){s.may.chay(q);return}A.X.cham(i);TD.datThe(ok?'Đúng rồi':'Chưa đúng',ok?esc(tran(s.st.Q[q][3]).replace(/ Xem lại lớp.*$/,'')):'Đọc lại câu hỏi rồi chọn lần nữa nhé.',s,0)};
  s.phim=e=>{const i=e.key.length===1?'abcd'.indexOf(e.key.toLowerCase()):-1;if(i<0||s.may.dang<0)return false;$(`[data-q="${s.may.dang}"] [data-p="${i}"]`)?.click();return true};
  const g0=s.gan;s.gan=e=>{g0(e);e.querySelectorAll('[data-bai]').forEach(b=>b.onclick=()=>K.moTrang('tin-hoc',b.dataset.bai));e.querySelector('#doiCau').onclick=()=>{K.hieu('lat');s.moi();A.dang=null;s.lai();s.may.chay(0)}};return s};
return{canh,on,lien,BC}};
