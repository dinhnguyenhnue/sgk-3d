/* Khuôn trang đôi. Trang trái là chữ: HTML nằm đúng mặt giấy, cuộn và chọn được. Trang phải là tiểu cảnh 3D.
   Dưới sách có thẻ hai dòng và hàng nút; mỗi nút là một kịch bản nhiều bước.
   Máy sách gọi TRANG_DOI(E) một lần. Trang đôi là một spread có:
     doi:1, noiDung() → HTML trang trái, gan(el) → gắn sự kiện, may → máy chạy kịch bản (xem taoMay) */
window.TRANG_DOI=E=>{
const {T,cam,tween,am,calm}=E,$=s=>document.querySelector(s),Y=.17;
const k2=$('#k2'),chu=$('#chu'),the=$('#the'),hang=$('#nut'),goiY=$('#goiy'),nho=()=>innerWidth<=820;
const IC={lui:'<path d="M15 5l-7 7 7 7"/>',toi:'<path d="M9 5l7 7-7 7"/>',dung:'<path d="M9 5v14M15 5v14"/>',chay:'<path d="M8 5l11 7-11 7z"/>',lai:'<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>',len:'<path d="M6 14l6-6 6 6"/>',xuong:'<path d="M6 10l6 6 6-6"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

/* ---------- chữ nằm trên mặt giấy ---------- */
const G={x0:-3.74,x1:-.24,z0:-2.24,z1:2.24},S2={x0:.2,x1:3.86,z0:1.06,z1:2.24},ZC=[2.24,.92],S3={x0:.27,x1:3.77,z0:-2.13,z1:1.93},soE=$('#so'),xem=$('#xem'),P=new T.Matrix4(),L=new T.Matrix4(),S=new T.Matrix4();let cw=1,ch=1,sw=1,sh=1,xw=1,xh=1,cu='';
/* đổi cỡ màn hình: tính lại bề rộng cột chữ để chữ luôn đúng cỡ thật, không phải phóng to thu nhỏ */
function co(){
  const p=k2.style;if(nho()){chu.removeAttribute('style');hang.removeAttribute('style');soE.removeAttribute('style');const u=Math.min(innerWidth,560)*.262;xw=(S3.x1-S3.x0)*u;xh=(S3.z1-S3.z0)*u*.9;xem.style.width=xw+'px';xem.style.height=xh+'px';cu='';rong();return}
  const [a,b,c,d,e,f,g]=E.chieuKhung('sach',[[-2.5,Y,0],[-1.5,Y,0],[-2,Y,G.z0],[-2,Y,ZC[0]],[-2.02,Y,2.6],[2.02,Y,2.6],[4,Y,2.6]]),u=b[0]-a[0];
  cw=(G.x1-G.x0)*u;ch=(d[1]-c[1])*1.08*(G.z1-G.z0)/(ZC[0]-G.z0);chu.style.width=cw+'px';chu.style.height=ch+'px';chu.style.fontSize=Math.max(15.5,Math.min(25,u*.112))+'px';
  sw=(S2.x1-S2.x0)*u;sh=(S2.z1-S2.z0)*u*.86;soE.style.width=sw+'px';soE.style.height=sh+'px';xw=(S3.x1-S3.x0)*u;xh=(S3.z1-S3.z0)*u*.86;xem.style.width=xw+'px';xem.style.height=xh+'px';
  /* thẻ và hàng nút đứng dưới giữa mô hình của góc nhìn đang chọn */
  const n=E.nhin(),[q,r]=n==='chu'?[[innerWidth-330]]:E.chieuKhung(n==='hinh'?n:'sach',[[2.02,Y,2.45]]);p.setProperty('--tp',q[0]+'px');p.setProperty('--rp',Math.max(420,(g[0]-f[0])*2)+'px');cu='';xepNut()}
/* góc đọc chữ chỉ thấy phần trên trang, nên cột chữ ngắn lại theo */
function gocChu(k){if(nho())return;G.z1=ZC[+k];co()}
/* hàng nút đứng giữa trang phải; chật thì lùi sang trái tới sát nút lật trang, chật nữa thì cuộn ngang */
function xepNut(){if(nho()||k2.hidden)return;const w=innerWidth,tp=parseFloat(k2.style.getPropertyValue('--tp')),r=$('#lat').getBoundingClientRect().right+14;hang.style.width='max-content';const b=hang.offsetWidth,x=Math.max(r,Math.min(w-14-b,tp-b/2));hang.style.left=x+'px';hang.style.width=Math.min(b,w-14-x)+'px'}
/* điện thoại: kéo phần chữ lên gần kín màn hình để đọc */
function rong(k=k2.classList.contains('rong')){k=k&&nho();k2.classList.toggle('rong',k);const e=$('#rong');e.innerHTML=icon(k?'xuong':'len');e.setAttribute('aria-label',k?'Thu nhỏ phần chữ':'Mở rộng phần chữ');if(nho())e.style.top=(k?6:hang.offsetTop+8)+'px'}
$('#rong').onclick=()=>rong(!k2.classList.contains('rong'));
/* điểm (x, y) của khối chữ → mặt giấy → màn hình, gộp thành một ma trận cho CSS */
function dinh(){
  const n=nho();if(k2.hidden||n&&xem.hidden)return;S.set(innerWidth/2,0,0,innerWidth/2,0,-innerHeight/2,0,innerHeight/2,0,0,0,0,0,0,0,1);cam.updateMatrixWorld();
  if(n){const t=ghim(S3,xw,xh);if(t!==cu){cu=t;xem.style.transform=t}return} // điện thoại: chỉ trang web của em là ghim lên mô hình
  const t=ghim(G,cw,ch),k=t+soE.hidden+xem.hidden;if(k!==cu){cu=k;chu.style.transform=t;if(!xem.hidden)xem.style.transform=ghim(S3,xw,xh);if(!soE.hidden)soE.style.transform=ghim(S2,sw,sh)}}
function ghim(G,cw,ch){const a=(G.x1-G.x0)/cw,b=(G.z1-G.z0)/ch;
  L.set(a,0,0,G.x0,0,0,0,Y+.012,0,b,0,G.z0,0,0,0,1);P.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(L).premultiply(S);
  const m=P.elements,q=1/(m[3]*cw/2+m[7]*ch/2+m[15]);m[10]=1/q; // ma trận suy biến thì trình duyệt không vẽ, nên giữ trục z khác 0
  return`matrix3d(${m.map(v=>(v*q).toFixed(7)).join()})`}

/* trang web học sinh đang soạn: khung cách li, không chạy lệnh, ghim lên trang phải */
function web(h){xem.hidden=h==null;if(h!=null)xem.srcdoc=h;else xem.removeAttribute('srcdoc')}

/* ---------- thẻ hai dòng ---------- */
const MOI=['Bấm một nút để chạy mô hình','Chạm vào từng món để xem tên và nhiệm vụ.'];
function datThe(a,b,s,i=-1){
  const m=s?.may,n=i>=0?m.n:0;the.classList.toggle('chay',i>=0);
  the.innerHTML=`${a?`<div class="loi"><b>${a}</b><span>${b||''}</span></div>`:`<div class="loi van">${b}</div>`}${i<0||n<2?'':`<div class="dk"><button data-d="lui" title="Bước trước" aria-label="Bước trước" ${i?'':'disabled'}>${icon('lui')}</button><button data-d="tam"${m.tay&&!m.het?' hidden':''} title="${m.het?'Chạy lại':m.cho?'Chạy tiếp':'Tạm dừng'}" aria-label="${m.het?'Chạy lại':m.cho?'Chạy tiếp':'Tạm dừng'}">${icon(m.het?'lai':m.cho?'chay':'dung')}</button><button data-d="toi" title="Bước sau" aria-label="Bước sau" ${m.het?'disabled':''}>${icon('toi')}</button><small>${i+1}/${n}</small></div>`}`;
  if(nho())rong();if(i>=0)the.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{const d=x.dataset.d;m[d]();the.querySelector(`[data-d=${d}]`)?.focus({preventScroll:true})})}
function veNut(s){
  if(E.dang()!==s)return;const m=s.may,D=m?.nut()||[],f=document.activeElement?.dataset?.i,ke=m?.dang<0||m?.het?D.findIndex((_,i)=>i!==m.dang&&!m.xem.has(i)):-1; // ke: nút nên bấm tiếp
  const chay=i=>i===m.dang&&!(m.het&&D[i].lat); // nút lật trạng thái chạy xong thì đổi tên và trở lại bình thường
  hang.innerHTML=D.map((x,i)=>`<button class="nv${x.so?' so':''}${chay(i)?' dang':m.xem.has(i)?' roi':''}${x.chinh||i===ke&&!D.some(x=>x.chinh)?' moi':''}" data-i="${i}" aria-pressed="${chay(i)}"${x.so?` title="${x.ten}" aria-label="Phần ${x.so}: ${x.ten}"`:''}>${x.so?`<i>${x.so}</i>${chay(i)?`<span>${x.ten}</span>`:''}`:x.ten}</button>`).join('');
  hang.querySelectorAll('button').forEach(x=>x.onclick=()=>{rong(false);m.chay(+x.dataset.i)});xepNut();if(nho())hang.querySelector('.dang')?.scrollIntoView({inline:'center',block:'nearest'});if(f!=null)hang.querySelector(`[data-i="${f}"]`)?.focus({preventScroll:true})}

/* ---------- máy chạy kịch bản ----------
   C = {st, ve(), nut:[{ten, buoc:()=>[[dòng đậm, dòng thường, async ()=>…], …]}]}. st là trạng thái (sao chép được), ve() vẽ lại cảnh theo st.
   Bấm nút khác giữa chừng: kịch bản cũ được chạy nốt trong tích tắc rồi dừng hẳn, cảnh không bao giờ dở dang.
   C.tuDo: bước nào gọi thẳng cũng được, không cần chạy lại từ đầu (bài học). nut.nghe(den, het): bắt đầu đọc thành tiếng, gọi den(bước) khi lời nói tới bước đó; trả true thì máy chờ lời đọc thay vì chờ thời gian. */
function taoMay(s){
  let C,me=0,B=[],b=-1,luu,nhanh=0,tay=0,bao=null;const treo=()=>new Promise(()=>{});
  const doc=(a,c)=>C?.nhip?C.nhip(M.n):Math.max(1900,`${a} ${c||''}`.replace(/<[^>]+>/g,'').split(/\s+/).length*235);
  const M={n:0,dang:-1,het:0,cho:0,xem:new Set(),
    /* cho cảnh dùng: chuyển động tự huỷ khi kịch bản đã đổi */
    tw(ms,f){const m=me;if(nhanh||calm){f(1);return Promise.resolve()}return tween(ms,k=>{if(m===me)f(k)}).then(()=>m===me?0:treo())},
    get nhanh(){return nhanh},
    dat(c){C=c;C.ve?.();return M},
    nut:()=>(C?.nut||[]).map(x=>typeof x.ten==='function'?{ten:x.ten(),lat:!C.tuDo}:{ten:x.ten,so:x.so}),
    /* khôi phục trạng thái đầu kịch bản, chạy nhanh j bước đầu */
    async tua(j){me++;const st=C.st||{};for(const k in st)delete st[k];Object.assign(st,structuredClone(luu));C.ve?.();B=C.nut[M.dang].buoc();M.n=B.length;nhanh=1;for(let i=0;i<j;i++)await B[i][2]?.();nhanh=0},
    async ngat(){if(M.dang<0)return;if(!M.het&&!C.tuDo)await M.tua(M.n);me++;im();bao?.();bao=null;M.dang=-1;b=-1},
    async chay(i,xong){await M.ngat();if(!C||E.dang()!==s)return;C.ve?.();luu=structuredClone(C.st||{});M.dang=i;M.het=0;M.cho=tay=M.tay=+!!C.nut[i].tay;B=C.nut[i].buoc();M.n=B.length;M.xongViec=xong;s.khiChay?.(i);veNut(s);am.hieu('chon');M.nghe=!!C.nut[i].nghe?.(j=>{if(!tay&&j>b&&j<B.length){me++;tu(j)}},()=>{M.nghe=0;if(!tay&&!M.het){const f=bao;bao=null;f?.()}});return tu(0)},
    lui(){if(M.n<2||b<1&&!M.het)return;const j=C.tuDo?b-1:M.het?M.n-2:b-1;if(C.tuDo)return M.nhay(j);M.het=0;M.cho=tay=1;M.tua(j).then(()=>tu(j))},
    /* tới thẳng bước j: chạm vào đồ vật, bấm vào mục trong bài */
    nhay(j){if(!C?.tuDo||j<0||j>=B.length)return;im();me++;bao=null;M.het=0;M.cho=tay=1;tu(j)},
    toi(){if(M.dang<0||M.het)return;im();tay=M.cho=1;const f=bao;bao=null;f?f():M.voi=1},
    tam(){if(M.het){const i=M.dang;M.dang=-1;b=-1;return M.chay(i)}M.cho^=1;tay=M.cho;if(M.nghe)am.nghi(M.cho);if(!M.cho){const f=bao;bao=null;f?.()}datThe(B[b][0],B[b][1],s,b)},
    bo(){me++;im();bao=null;M.dang=-1;b=-1;C=null;M.xem.clear()},get buoc(){return b},get canh(){return C}};
  const im=()=>{if(M.nghe){M.nghe=0;am.im()}};
  async function tu(j){const m=me;M.voi=0;
    for(;j<B.length;j++){b=j;const [a,c,f]=B[j],t0=performance.now();datThe(a,c,s,j);if(j)am.hieu('buoc');await f?.();if(m!==me)return;if(j===B.length-1)break;
      if(M.voi){M.voi=0;continue}
      await new Promise(r=>{bao=r;if(!tay&&!M.nghe)setTimeout(()=>{if(bao===r&&!M.cho){bao=null;r()}},Math.max(500,doc(a,c)-(performance.now()-t0)))});if(m!==me)return}
    M.het=1;M.xem.add(M.dang);datThe(B[b][0],B[b][1],s,b);veNut(s);const x=M.xongViec;M.xongViec=null;x?.()}
  return M}

/* ---------- trang soạn sẵn: {ma, ten, mo, than, doan, nho, hoi, canh} ---------- */
const chia=n=>n.replace(/\[\[(.+?)\|(.+?)\]\]/g,'<button class="chi" data-o="$1">$2</button>'); // [[id|chữ]]: chạm vào chữ thì món đó trong mô hình nhún lên
function trang(o,c){
  const s=E.newSpread({tab:o.tab||o.ten,ten:o.ten,ma:o.ma,soT:o.so,color:o.mau||c.mau,ch:c,doi:1,o}),st={};s.st=st;
  const moi=s.moi=()=>{const H=typeof o.hoi==='function'?o.hoi():o.hoi||[];Object.assign(st,{doan:null,xd:0,Q:H.map(E.xao),sai:H.map(()=>[]),D:o.doan&&E.xao([o.doan.h,o.doan.op,o.doan.dung,o.doan.vi])})};moi();
  giayDoi(s,o.nhan||c.ten,o.so,o.mau||c.mau);
  const phuong=(op,l)=>op.map((x,i)=>`<button data-p="${i}" class="${l(i)}"><i>${'ABCD'[i]}</i><span>${x}</span></button>`).join('');
  const doan=()=>{if(!o.doan)return'';const [h,op,da,vi]=st.D,d=st.doan,x=st.xd;return`<section class="doan" id="doan"><h2>Đoán trước khi xem</h2><p>${h}</p><div class="pa">${phuong(op,i=>d==null?'':x>1&&i===da?'ok':i===d?(x>1?'no':'em'):'')}</div><p class="kq" aria-live="polite">${d==null?'':x<2?'Xem mô hình bên phải trả lời.':`<b>${d===da?'Em đoán đúng.':'Chưa đúng.'}</b> ${vi}`}</p></section>`};
  const hoi=()=>!st.Q.length?'':`<section class="hoi"><h2>Tự kiểm tra</h2>${st.Q.map(([h,op,da,vi],q)=>{const L=st.sai[q],x=L.includes(da);return`<div data-q="${q}"><p><b>${st.Q.length>1?q+1+'. ':''}${h}</b></p><div class="pa">${phuong(op,i=>L.includes(i)?(i===da?'ok':'no'):'')}</div><p class="kq" aria-live="polite">${x?`<b>Đúng rồi.</b> ${vi}${L.length>1?' Câu này chỉ tính lần chọn đầu.':''}`:L.length?'Chưa đúng, em chọn lại nhé.':''}</p></div>`}).join('')}</section>`;
  s.noiDung=()=>{const than=chia(o.than||'');return`<h1>${o.ten}</h1><p class="mo">${o.mo}</p>${than.includes('{doan}')?than.replace('{doan}',doan()):than+doan()}${o.nho?`<section class="nho"><h2>Ghi nhớ</h2><p>${o.nho}</p></section>`:''}${hoi()}`};
  s.gan=e=>{
    e.querySelectorAll('#doan [data-p]').forEach(x=>x.onclick=async()=>{if(st.doan!=null)return;st.doan=+x.dataset.p;st.xd=1;lai();rong(false);const nut=s.lab?s.may.nut():s.may.canh?.nut||[],i=nut.findIndex(n=>n.id===o.doan.nut||n.ten===o.doan.nut);if(s.lab&&i<0){st.xd=2;return lai()}s.may.chay(Math.max(0,i),()=>{st.xd=2;am.hieu(st.doan===st.D[2]?'dung':'sai');lai()})});
    e.querySelectorAll('[data-q] [data-p]').forEach(x=>x.onclick=()=>{const q=+x.closest('[data-q]').dataset.q,i=+x.dataset.p,da=st.Q[q][2],L=st.sai[q];if(L.includes(da)||L.includes(i))return;L.push(i);am.hieu(i===da?'dung':'sai');
      if(st.sai.every((l,j)=>l.includes(st.Q[j][2]))){const d=st.sai.filter(l=>l.length===1).length,n=st.Q.length;E.diem(s.ma,d,n);if(d===n)E.xong(s.ma)}lai();s.khiTra?.(q,i)});
    e.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>s.chiVat?.(x.dataset.o));s.may.canh?.gan?.(e)};
  const lai=()=>{if(E.dang()!==s)return;const y=chu.scrollTop,f=[...chu.querySelectorAll('button')].indexOf(document.activeElement);chu.innerHTML=s.noiDung();s.gan(chu);chu.scrollTop=y;if(f>=0)chu.querySelectorAll('button')[f]?.focus({preventScroll:true})};
  s.lai=lai;
  /* cảnh chỉ dựng khi lật tới, rời trang thì dọn */
  s.may=taoMay(s);
  s.dung=()=>{if(s.xong_&&s.may.canh)return;if(s.xong_)E.don(s);s.xong_=1;E.voi(s,()=>s.may.dat(E.canh(s,o.canh)))};
  s.roi=()=>{s.may.bo();setTimeout(()=>{if(E.dang()!==s&&!s.may.canh){E.don(s);s.xong_=0;moi()}},900)};
  return s}

/* giấy: trang trái trắng để đọc, có tên chương ở đầu và số trang ở cuối; trang phải giữ màu chương */
function giayDoi(s,chuong,so,mau){
  E.giay(s,'L',()=>E.pageTex('#fdfdfa',(g,w,h)=>{g.fillStyle=mau;g.fillRect(0,0,w,22);g.fillStyle='#5b7068';g.font='600 27px Inter';g.textBaseline='middle';g.fillText(chuong,66,56);if(so){g.font='700 30px Inter';g.fillStyle='#17302a';g.fillText(so,66,h-44)}}));
  E.giay(s,'R',()=>E.pageTex(mau))}

/* đưa mục đang nói tới vào tầm nhìn, trừ khi người đọc vừa tự cuộn */
let tuCuon=0;chu.addEventListener('wheel',()=>{tuCuon=performance.now()},{passive:true});chu.addEventListener('touchmove',()=>{tuCuon=performance.now()},{passive:true});
const thay=e=>{const y=e.offsetTop-chu.offsetTop-chu.scrollTop;return y>=0&&y+e.offsetHeight<chu.clientHeight*.93};
function cuon(e,ngay,ti=.12){if(!e||!ngay&&performance.now()-tuCuon<4000)return;const y0=chu.scrollTop,y=Math.max(0,Math.min(chu.scrollHeight-chu.clientHeight,e.offsetTop-chu.offsetTop-chu.clientHeight*ti));if(Math.abs(y-y0)<4)return;tween(420,k=>{chu.scrollTop=y0+(y-y0)*E.ease(k)})}

/* ---------- vẽ cả trang ---------- */
const nut2=(e,c)=>e.classList.toggle('an',c);
function ve(s){
  $('#tenTrang').innerHTML=`${E.tenSach()}<span>${s.nhom||s.ch.ten}</span>`;soE.hidden=true;soE.removeAttribute('data-k');web(null);chu.innerHTML=s.noiDung();chu.scrollTop=0;if(s.lab)datThe('','Kéo, chạm vào mô hình hoặc đổi các nút bên trái để xem điều gì xảy ra.');s.gan(chu);
  if(s.lab);else if(s.the)datThe(...s.the);else datThe(...MOI);veNut(s);
  const [p,q,vt]=E.lat();$('#truoc2').innerHTML=icon('lui')+`<span>${p}</span>`;$('#sau2').innerHTML=`<span>${q}</span>`+icon('toi');$('#sau2').disabled=!q;$('#vitri').textContent=vt;xepNut();rong(false)}
/* chuỗi phím và bút trình chiếu: đang chạy thì sang bước, xong thì sang nút kế, hết nút thì lật trang */
function phim(s,e){if(s.phim?.(e))return true;if(s.lab){const k=e.key,D=s.may.nut(),i=k===' '&&!/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName)?Math.max(0,D.findIndex(x=>x.chinh)):k-1;if(k==='ArrowRight'||k==='PageDown')E.sau();else if(k==='ArrowLeft'||k==='PageUp')E.truoc();else if(D[i]&&(k===' '||k>='1'&&k<='9'))s.may.chay(i);else return false;return true}
  const k=e.key,m=s.may,D=m?.nut()||[],trong=e.target.closest?.('#chu');if(k==='ArrowRight'||k==='PageDown'){if(m&&m.dang>=0&&!m.het)m.toi();else{const i=D.findIndex((_,i)=>!m.xem.has(i));i<0?E.sau():m.chay(i)}return true}
  if(k==='ArrowLeft'||k==='PageUp'){if(m&&m.dang>=0&&(m.buoc>0||m.het)&&m.n>1)m.lui();else E.truoc();return true}
  if(k===' '&&!trong&&!/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName)&&m?.dang>=0){m.tam();return true}
  if(k>='1'&&k<='9'){const i=D.some(x=>x.so)?D.findIndex(x=>x.so==k):k-1;if(D[i]){m.chay(i);return true}}return false}
/* tên món đồ hiện cạnh con trỏ */
function treTen(t,x,y){if(!t){goiY.hidden=true;return}goiY.hidden=false;goiY.textContent=t;goiY.style.transform=`translate(${Math.min(innerWidth-goiY.offsetWidth-8,x+14)}px,${y+18}px)`}
return{co,dinh,gocChu,cuon,thay,icon,web,ve,veNut,datThe,taoMay,trang,giayDoi,phim,treTen,an:a=>nut2(k2,a),moi:MOI}};
