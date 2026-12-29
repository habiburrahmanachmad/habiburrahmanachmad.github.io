// Ruang yang bisa dimainkan. Setiap fungsi menerima satu elemen dan daftar `bersih` untuk dibereskan saat pindah halaman.
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const DIAM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const jepit=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),campur=(a,b,t)=>a+(b-a)*t;
const aman=s=>s.replace(/&/g,'&amp;');
const mulai=v=>{if(v)v.play().catch(()=>{})};
const denyut=(bersih,f)=>{let hidup=1,t0=performance.now();const k=t=>{if(!hidup)return;f(Math.min(50,t-t0),t);t0=t;requestAnimationFrame(k)};requestAnimationFrame(k);bersih.push(()=>hidup=0)};
const terlihat=(bersih,el,f,opt)=>{const o=new IntersectionObserver(e=>f(e[e.length-1].isIntersecting),opt||{threshold:0});o.observe(el);bersih.push(()=>o.disconnect())};

const RUANG={};

/* Karada Stretch: garis kuning mengubah pola menjadi jersey yang dipakai */
let nomor=0;
RUANG.stretch=(el,bersih,tautan)=>{const id=++nomor;
 el.classList.add('st');
 const sl='M0 176C52 150 66 60 100 26C122 6 150 0 170 0C190 0 218 6 240 26C274 60 288 150 340 176L316 330L24 330Z';
 const bd='M206 32C196 66 160 82 112 96C60 116 34 168 40 240C44 290 58 318 60 344C60 430 70 520 64 600C52 660 56 700 50 742C160 758 305 758 415 742C409 700 413 660 401 600C395 520 405 430 405 344C407 318 421 290 425 240C431 168 405 116 353 96C305 82 269 66 259 32C258 74 250 100 232.5 118C215 100 207 74 206 32Z';
 const jahit=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="9 7"/>`;
 const lengan=`<path d="${sl}" fill="#2f3594"/><path d="M29.6 296H310.4L316 330H24Z" fill="#f6f011"/><g transform="translate(17 17.5) scale(.9)">${jahit(sl)}</g>`;
 el.innerHTML=`<div><h2 class="besar">Karada Stretch</h2><p class="teks">Seberapa jauh tubuh bisa bergerak? Garis di jersey ini menjawabnya: berangkat dari satu titik, berbelok di pinggang, lalu terbuka lebar.</p>${tautan||''}</div>
 <svg viewBox="282 -14 900 828" role="img" aria-label="Pola jersey Karada Stretch yang berubah menjadi jersey yang dipakai saat garisnya ditarik">
 <defs><clipPath id="kj${id}"><path/></clipPath><clipPath id="bk${id}"><rect x="560" y="20" width="598" height="760"/></clipPath></defs>
 <g class="lb"><rect x="560" y="20" width="598" height="760" fill="#f4f4f2"/><path d="M560 402H1158M869 20V780" stroke="#d9d9d4" stroke-width="1.5"/></g>
 <g class="bg" data-x="300" data-y="172"><image href="i/pb.jpg" width="277" height="453"/><g transform="scale(.5957)">${jahit(bd)}</g></g>
 <g class="ka" data-x="598" data-y="262" data-r="-14"><g transform="scale(.36)">${lengan}</g></g>
 <g class="ki" data-x="1014" data-y="262" data-r="14"><g transform="scale(.36)">${lengan}</g></g>
 <g class="dp" data-x="731" data-y="212" data-r="0"><image href="i/pd.jpg" width="277" height="453"/><g transform="scale(.5957)">${jahit(bd)}</g></g>
 <g clip-path="url(#bk${id})"><image href="i/jersey.jpg" x="560" y="20" width="598" height="760" preserveAspectRatio="xMidYMid slice" clip-path="url(#kj${id})"/></g>
 <g class="pegang" tabindex="0" role="slider" aria-label="Tarik garis jersey" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><path class="luas" fill="none" stroke="transparent" stroke-width="110"/><path class="gr" fill="none" stroke="#fff200" stroke-width="22" stroke-linecap="round"/><circle r="31" fill="#fff200"/><path class="pn" d="M-13 0H13M-13 0l6-6M-13 0l6 6M13 0l-6-6M13 0l-6 6" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/></g>
 </svg>`;
 const s=$('svg',el),g=$('.pegang',el),kj=$('#kj'+id+' path',el),gr=$('.gr',el),lu=$('.luas',el),ci=$('circle',g),pn=$('.pn',g);
 const kp=matchMedia('(max-width:860px)').matches;if(kp)s.setAttribute('viewBox','536 0 640 800');
 const A=590,B=1132;let x=A,v=0,tx=A,mx=A,mv=0,my=400,ty=400,seret=0,contoh=0;
 const B4=$$('.bg,.ka,.ki,.dp',el);
 const gambar=()=>{const p=jepit((x-A)/(B-A)),l=mx-x,at=x-l*.55,bw=x-l*.55,m=x+l*.0;
  const d=`M${at+26} -10C${at+18} ${my*.34} ${mx+(mx-x)*.9} ${my-120} ${mx} ${my}S${bw-34} ${campur(my,810,.6)} ${bw-26} 810`;
  gr.setAttribute('d',d);lu.setAttribute('d',d);kj.setAttribute('d',d+`L300 810L300 -10Z`);
  ci.setAttribute('cx',mx);ci.setAttribute('cy',my);pn.setAttribute('transform',`translate(${mx} ${my})`);
  B4.forEach(e=>{const bx=+e.dataset.x,by=+e.dataset.y,r=+(e.dataset.r||0);let ax=bx,ay=by,ro=r,o=1;
   if(e.matches('.bg')){const q=jepit(p*1.6);ax=campur(bx,731,q*q);ay=campur(by,212,q);o=1-jepit((q-.55)/.45)}
   if(e.matches('.ka')){const q=jepit(p*2.2);ax=campur(bx,640,q);ay=campur(by,232,q);ro=campur(r,-34,q)}
   if(e.matches('.ki')){const q=jepit(p*1.3);ax=campur(bx,974,q);ay=campur(by,232,q);ro=campur(r,34,q)}
   e.setAttribute('transform',`translate(${ax} ${ay}) rotate(${ro} 60 60)`);e.setAttribute('opacity',o)});
  g.setAttribute('aria-valuenow',Math.round(p*100))};
 const titik=e=>{const m=s.getScreenCTM().inverse();return[e.clientX*m.a+m.e,e.clientY*m.d+m.f]};
 g.addEventListener('pointerdown',e=>{seret=1;contoh=2;g.setPointerCapture(e.pointerId);e.preventDefault()});
 g.addEventListener('pointermove',e=>{if(!seret)return;const[a,b]=titik(e);tx=jepit(a,A-20,B+20);ty=jepit(b,150,650)});
 const lepas=()=>{if(!seret)return;seret=0;ty=400;const p=(tx-A)/(B-A);if(p>.86)tx=B;if(p<.14)tx=A};
 g.addEventListener('pointerup',lepas);g.addEventListener('pointercancel',lepas);
 g.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();contoh=2;tx=jepit(tx+k*70,A,B)}});
 let tampak=0;terlihat(bersih,s,t=>tampak=t,{threshold:.5});
 gambar();let tidur=0;
 denyut(bersih,(dt,t)=>{if(!tampak)return;
  if(!contoh){contoh=1;tx=A+(B-A)*.61}
  const n=Math.max(1,Math.round(dt/8));for(let i=0;i<n;i++){v+=(tx-x)*.02-v*.17;x+=v;mv+=((seret?tx:x)-mx)*.035-mv*.13;mx+=mv;my+=(ty-my)*.06}
  if(DIAM){x=mx=tx;my=400}
  const e=Math.abs(v)+Math.abs(mv)+Math.abs(tx-x)+Math.abs(ty-my);if(e>.05||tidur<3){tidur=e>.05?0:tidur+1;gambar()}});
};

/* Kampanye: satu bingkai, tiga layar */
RUANG.kampanye=(el,bersih,tautan)=>{
 el.classList.add('kp');
 const L=[['led','LED mal','free-trial','Free Trial 10 Menit: ajakan besar dan kode QR untuk orang yang lewat.'],['tv','TV outlet','christmas','Christmas Voucher: cerita singkat, lalu penawarannya.'],['hp','Ponsel','merry-treatmas','Merry Treatmas: disusun tegak untuk iklan di ponsel.']];
 el.innerHTML=`<header><h2 class="besar">Kampanye KARADA</h2><p>Satu pesan promo, dirancang ulang untuk setiap layar tempatnya tayang. Tarik sudut layarnya.</p>${tautan||'<span></span>'}</header>
 <div class="pentas"><div class="bk"><div class="isi">${L.map(l=>`<video muted loop playsinline preload="none" poster="p/${l[2]}.jpg" data-src="v/${l[2]}.mp4"></video>`).join('')}</div><button class="sudut" aria-label="Ubah ukuran layar"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 12h18M3 12l5-5M3 12l5 5M21 12l-5-5M21 12l-5 5"/></svg></button></div></div>
 <footer>${L.map(l=>`<button><b>${l[1]}</b><span>${l[3]}</span></button>`).join('')}</footer><p class="kp2"></p>`;
 const ps=$('.pentas',el),bk=$('.bk',el),isi=$('.isi',el),vs=$$('video',el),bt=$$('footer button',el),sd=$('.sudut',el),kp2=$('.kp2',el);
 let t=0,tt=0,ak=-1,seret=0,tampak=0,contoh=0,W=[];
 const ukur=()=>{const w=ps.clientWidth,h=ps.clientHeight-26,a=Math.min(w-16,h*16/9),b=a*.7,p=Math.min(h,w*1.7);W=[[a,a*9/16],[b,b*9/16],[Math.min(p*9/16,b*.85),0]];W[2][1]=W[2][0]*16/9;pas()};
 const ukuran=t=>{const i=t<.5?0:1,q=(t-i*.5)*2;return[campur(W[i][0],W[i+1][0],q),campur(W[i][1],W[i+1][1],q)]};
 const pas=()=>{const[w,h]=ukuran(t),hp=jepit((t-.6)/.4);bk.style.width=w+'px';bk.style.height=h+'px';bk.style.borderRadius=campur(2,w*.13,hp)+'px';isi.style.setProperty('--b',campur(6,9,hp)+'px');isi.style.setProperty('--r',campur(0,w*.105,hp)+'px');
  const k=t<.27?0:t<.7?1:2;if(k!=ak){ak=k;vs.forEach((v,j)=>{v.classList.toggle('on',j==k);if(j!=k)v.pause()});bt.forEach((b,j)=>b.classList.toggle('on',j==k));kp2.textContent=L[k][3];main()}};
 const main=()=>{const v=vs[ak];if(!v||!tampak)return;if(!v.src)v.src=v.dataset.src;if(!DIAM)mulai(v)};
 let x0=0,w0=0;
 sd.addEventListener('pointerdown',e=>{seret=1;contoh=1;sd.setPointerCapture(e.pointerId);x0=e.clientX;w0=ukuran(t)[0];e.preventDefault()});
 sd.addEventListener('pointermove',e=>{if(!seret)return;const w=jepit(w0+2*(e.clientX-x0),W[2][0],W[0][0]);tt=w>W[1][0]?.5*(W[0][0]-w)/(W[0][0]-W[1][0]):.5+.5*(W[1][0]-w)/(W[1][0]-W[2][0])});
 const lepas=()=>{if(seret){seret=0;tt=Math.round(tt*2)/2}};sd.addEventListener('pointerup',lepas);sd.addEventListener('pointercancel',lepas);
 sd.addEventListener('keydown',e=>{const k={ArrowLeft:.5,ArrowDown:.5,ArrowRight:-.5,ArrowUp:-.5}[e.key];if(k){e.preventDefault();contoh=1;tt=jepit(Math.round(tt*2)/2+k)}});
 bt.forEach((b,j)=>b.onclick=()=>{contoh=1;tt=j/2});
 const ro=new ResizeObserver(ukur);ro.observe(ps);bersih.push(()=>ro.disconnect());
 terlihat(bersih,ps,z=>{tampak=z;if(z){main();if(!contoh&&!DIAM){contoh=1;setTimeout(()=>{if(!seret&&tt==0){tt=.13;setTimeout(()=>{if(!seret&&tt==.13)tt=0},520)}},900)}}else vs.forEach(v=>v.pause())},{threshold:.45});
 denyut(bersih,dt=>{if(Math.abs(tt-t)<.0004){if(t!=tt){t=tt;pas()}return}t=DIAM?tt:t+(tt-t)*(1-Math.exp(-dt/(seret?45:120)));pas()});
};

/* Rooted & Rising: lambang tumbuh mengikuti guliran */
RUANG.rooted=(el,bersih,tautan)=>{
 el.classList.add('rt');const N=55,S=[['Perisai','Perlindungan dan rasa aman. Perusahaan menjadi rumah yang menaungi pertumbuhan setiap orang.'],['Sembilan sinar','Setiap sinar mewakili satu outlet. Sembilan sumber cahaya, bergerak ke arah yang sama.'],['Akar','Nilai dan budaya yang tidak selalu terlihat, tetapi menopang semuanya agar terus tumbuh.'],['Satu lambang','Identitas Employee Gathering 2026, untuk sekitar 200 karyawan KARADA Indonesia dan petinggi dari Jepang.']];
 el.innerHTML=`<div class="lk"><div><h2>Rooted &amp; Rising</h2><ol>${S.map(s=>`<li><b>${s[0]}</b>${s[1]}</li>`).join('')}</ol>${tautan||''}</div><div class="kn"><div class="potong"><canvas width="1100" height="826" role="img" aria-label="Lambang Rooted and Rising tersusun dari perisai, matahari, dan akar"></canvas></div></div></div>`;
 const c=$('canvas',el),x=c.getContext('2d'),li=$$('li',el),im=[];let kini=-1,muat=0;
 const lukis=k=>{let j=k;while(j>=0&&!(im[j]&&im[j].naturalWidth))j--;if(j<0||j===kini)return;kini=j;x.drawImage(im[j],0,0,c.width,c.height)};
 const maju=()=>{const r=el.getBoundingClientRect(),q=DIAM?1:jepit((-r.top+innerHeight*.12)/(r.height-innerHeight*1.06));const F=[[0,3],[.3,12],[.5,20],[.74,32],[1,N-1]];let z=1;while(z<4&&q>F[z][0])z++;lukis(Math.round(campur(F[z-1][1],F[z][1],(q-F[z-1][0])/(F[z][0]-F[z-1][0]))));const f=q<.3?0:q<.5?1:q<.74?2:3;li.forEach((e,j)=>e.classList.toggle('on',j==f))};
 terlihat(bersih,el,z=>{if(z&&!muat){muat=1;for(let k=0;k<N;k++){const i=new Image;i.onload=()=>{if(k==0||k%6==0){kini=-1;maju()}};i.src=`q/r${String(k+1).padStart(2,'0')}.jpg`;im[k]=i}}},{rootMargin:'60% 0px'});
 addEventListener('scroll',maju,{passive:true});bersih.push(()=>removeEventListener('scroll',maju));maju();
};

/* Invetra: garis waktu yang digeser dengan tangan */
RUANG.invetra=(el,bersih,tautan)=>{
 el.classList.add('iv');const DT=50,LM=70.9;
 el.innerHTML=`<header><h2 class="besar">Invetra</h2><p class="teks">Dalam video merek 71 detik ini, ritme menentukan apakah orang bertahan sampai akhir. Geser garis waktunya dan rasakan sendiri.</p>${tautan||''}</header>
 <div class="ly"><video muted loop playsinline preload="none" poster="p/loop-invetra.jpg" data-src="v/invetra-geser.mp4"></video><button class="suara">Nyalakan suara</button></div>
 <div class="rel" tabindex="0" role="slider" aria-label="Garis waktu video" aria-valuemin="0" aria-valuemax="71" aria-valuenow="0"><div class="pita" style="width:${LM*DT}px;background-size:${36*2*DT}px 64px">${POTONGAN.map(p=>`<i style="left:${p*DT}px"></i>`).join('')}</div><span class="kode">00:00</span></div>
 <p class="kt2">Setiap garis pendek menandai pergantian adegan.</p>`;
 const v=$('video',el),rl=$('.rel',el),pt=$('.pita',el),kd=$('.kode',el),su=$('.suara',el);
 let seret=0,x0=0,t0=0,tg=0,tampak=0,w=20;
 const tulis=t=>{pt.style.transform=`translate3d(${-t*DT}px,0,0)`;const s=Math.floor(t);kd.textContent=`00:${String(s).padStart(2,'0')}`.replace(/00:(6\d|7\d)/,(m,a)=>'01:'+String(a-60).padStart(2,'0'));rl.setAttribute('aria-valuenow',s)};
 const siap=()=>{if(!v.src){v.src=v.dataset.src;v.addEventListener('loadedmetadata',()=>{v.currentTime=w;if(tampak&&!DIAM)mulai(v)},{once:true})}};
 const cari=t=>{tg=w=jepit(t,0,LM-.1);tulis(tg);siap();if(v.readyState&&!v.seeking)v.currentTime=tg};
 v.addEventListener('seeked',()=>{if(seret&&Math.abs(v.currentTime-tg)>.05)v.currentTime=tg});
 rl.addEventListener('pointerdown',e=>{seret=1;x0=e.clientX;t0=v.readyState?v.currentTime:w;v.pause();rl.setPointerCapture(e.pointerId)});
 rl.addEventListener('pointermove',e=>{if(seret)cari(t0-(e.clientX-x0)/DT)});
 const lepas=e=>{if(!seret)return;seret=0;if(Math.abs(e.clientX-x0)<4)cari(t0+(e.clientX-(rl.getBoundingClientRect().left+rl.clientWidth/2))/DT);else if(v.readyState)v.currentTime=tg;if(!DIAM)mulai(v)};
 rl.addEventListener('pointerup',lepas);rl.addEventListener('pointercancel',()=>{seret=0;mulai(v)});
 rl.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();cari((v.readyState?v.currentTime:w)+k)}});
 su.onclick=()=>{v.muted=!v.muted;su.textContent=v.muted?'Nyalakan suara':'Matikan suara';siap();mulai(v)};
 terlihat(bersih,$('.ly',el),z=>{tampak=z;if(z){siap();if(!DIAM)mulai(v)}else{v.pause();v.muted=true;su.textContent='Nyalakan suara'}},{threshold:.5});
 tulis(w);denyut(bersih,()=>{if(tampak&&!seret&&v.readyState)tulis(v.currentTime)});
};

/* Booth: enam lembar cetak berdiri menjadi satu booth */
RUANG.booth=(el,bersih,tautan)=>{
 el.classList.add('bo');const f=v=>String(v).replace('.',',');
 // berkas, nama, lebar, tinggi (meter), posisi terpasang x, z, atap, ornamen
 const P=[['bt1','Our treatments',1.2,2,.95,.2],['bt2','Have you experienced this',1.2,2.5,2.2,.2],['bt3','Panel logo',1,2.5,.95,2.7,1],['bt4','Panel tagline',1,2,.95,2.72],['bt5','Ornamen Imlek, meja',1,.86,3.36,1.05,0,1],['bt6','Ornamen Imlek, latar',.96,1.8,3.36,.85,0,1]];
 el.innerHTML=`<header><h2 class="besar">Booth KARADA</h2><p>Enam lembar cetak berdiri menjadi satu booth. Empat panel terus dipakai, dua ornamen dilepas setelah Imlek.</p>${tautan||''}</header>
 <div class="pentas" tabindex="0" role="group" aria-label="Rakitan booth. Panah kiri dan kanan untuk memutar"><div class="dunia"><i class="karpet"></i>${P.map(p=>`<div class="lb${p[7]?' orn':''}">${[4,3,2,1].map(k=>`<img class="tb2" style="transform:translateZ(${-k*1.3}px)" src="i/${p[0]}.webp" alt="" draggable="false">`).join('')}<img src="i/${p[0]}.webp" alt="${p[1]}" draggable="false"><span><em>${p[1]}</em>${f(p[2])} × ${p[3]<1?'0,86':f(p[3])} m</span></div>`).join('')}</div></div>
 <footer><div class="pilih" role="group" aria-label="Tampilan"><button data-r="0">Lembar cetak</button><button data-r="1">Terpasang</button></div><button class="cen" role="switch" aria-checked="true"><i></i>Ornamen Imlek</button><p aria-live="polite"></p></footer>`;
 const ps=$('.pentas',el),dn=$('.dunia',el),lb=$$('.lb',el),kp=$('.karpet',el),rb=$$('.pilih button',el),cn=$('.cen',el),ket=$('footer p',el);
 let U=100,F=[],W=0,H=0,kecil=0,s=0,ts=0,y=40,ty=40,o=1,to=1,seret=0,x0=0,a0=0,mulaiT=0,contoh=0,tampak=0,kotor=3,Z=1;
 const ukur=()=>{W=ps.clientWidth;H=ps.clientHeight;kecil=W<700;const cl=kecil?3:6,jr=kecil?.22:.26;let lebar=0;F=[];
  for(let r=0;r<6/cl;r++){const b=P.slice(r*cl,r*cl+cl);let x=0;const w=b.reduce((t,p)=>t+p[2],0)+jr*(cl-1);b.forEach((p,k)=>{F.push([x+p[2]/2-w/2,r]);x+=p[2]+jr});lebar=Math.max(lebar,w)}
  U=kecil?Math.min((W-20)/lebar,(H-112)/4.5):Math.min((W-20)/lebar,(H-170)/2.5);
  F.forEach(q=>q[1]=kecil?(q[1]?2.3+44/U:0):1.25);
  Z=Math.min(W*(kecil?.96:.8)/(4.95*U),(H-24)/((kecil?3.5:4.2)*U));
  lb.forEach((e,i)=>{const p=P[i];e.style.cssText=`width:${p[2]*U}px;height:${p[3]*U}px;left:${-p[2]*U/2}px;top:${-p[3]*U}px`});kp.style.cssText=`width:${4*U}px;height:${3*U}px;left:${-2*U}px;top:${-1.5*U}px`;kotor=3};
 const halus=t=>t*t*(3-2*t);
 const gambar=()=>{const e=halus(s);dn.style.transform=`translate3d(${W/2+(kecil?0:(el.classList.contains('sisip')?W*.09*e:0))}px,${H/2+campur(kecil?-14:26,kecil?.86*U*Z:.8*U*Z,e)}px,0) scale3d(${campur(1,Z,e)},${campur(1,Z,e)},${campur(1,Z,e)}) rotateX(${-campur(0,26,e)}deg) rotateY(${campur(0,y,e)}deg)`;
  kp.style.transform='rotateX(90deg)';kp.style.opacity=jepit(e*2.2-1);
  lb.forEach((q,i)=>{const p=P[i],m=halus(jepit(s*1.55-[0,.08,.42,.2,.3,.36][i])),lompat=Math.sin(m*Math.PI)*.3,at=p[6]?1:0,lp=p[7]?(1-o):0;
   q.style.transform=`translate3d(${campur(F[i][0],p[4]-2,m)*U}px,${(campur(F[i][1],at?-2.02:0,m)-lompat-lp*1.1*e)*U}px,${campur(0,p[5]-1.5,m)*U}px) rotateX(${at*90*m}deg)`;
   q.style.opacity=p[7]?campur(1,o,jepit(e*3)):1;q.lastChild.style.opacity=jepit(1-s*6)})};
 const tulis=()=>{rb.forEach(b=>b.setAttribute('aria-pressed',(+b.dataset.r==1)==(ts>.5)));cn.disabled=ts<.5;cn.setAttribute('aria-checked',to>.5);ket.textContent=ts<.5?'Setiap lembar punya ukuran akhirnya sendiri.':to>.5?'Dengan ornamen Imlek 2026. Tarik untuk memutar.':'Struktur yang sama, siap untuk aktivasi berikutnya.'};
 rb.forEach(b=>b.onclick=()=>{contoh=1;ts=+b.dataset.r;tulis()});cn.onclick=()=>{to=to>.5?0:1;tulis()};
 ps.addEventListener('pointerdown',e=>{contoh=1;seret=1;x0=e.clientX;a0=ts>.5?ty:s;mulaiT=ts>.5;ps.setPointerCapture(e.pointerId)});
 ps.addEventListener('pointermove',e=>{if(!seret)return;const d=e.clientX-x0;if(mulaiT)ty=jepit(a0+d*.16,10,74);else ts=jepit(a0+Math.abs(d)/(W*.55))});
 const lepas=()=>{if(!seret)return;seret=0;if(!mulaiT)ts=ts>.18?1:0;tulis()};ps.addEventListener('pointerup',lepas);ps.addEventListener('pointercancel',lepas);
 ps.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();contoh=1;if(ts<.5){ts=1;tulis()}else ty=jepit(ty+k*8,10,74)}});
 const ro=new ResizeObserver(ukur);ro.observe(ps);bersih.push(()=>ro.disconnect());ukur();tulis();gambar();
 terlihat(bersih,ps,z=>{tampak=z;if(z&&!contoh){contoh=1;const t=setTimeout(()=>{if(!seret&&ts==0){ts=1;tulis()}},DIAM?0:1300);bersih.push(()=>clearTimeout(t))}},{threshold:.55});
 denyut(bersih,dt=>{if(!tampak&&kotor<1)return;const g=Math.abs(ts-s)+Math.abs(ty-y)*.01+Math.abs(to-o);if(g<.0006&&kotor<1)return;
  if(DIAM){s=ts;y=ty;o=to}else{const v=seret?.02*dt:dt/1500;s+=jepit(ts-s,-v,v);y+=(ty-y)*(1-Math.exp(-dt/90));o+=(to-o)*(1-Math.exp(-dt/150));if(Math.abs(to-o)<.002)o=to;if(Math.abs(ty-y)<.02)y=ty}kotor=g<.0006?kotor-1:3;gambar()});
};

/* Seasonal Screen: memutar tahun, layar outlet ikut berganti */
RUANG.seasonal=(el,bersih,tautan)=>{
 el.classList.add('se');
 const B=[['Januari','Tahun Baru'],['Februari','Imlek'],['Maret','Ramadan'],['April','Pasca-mudik'],['Mei','Libur panjang'],['Juni','Setengah tahun'],['Juli','Libur sekolah'],['Agustus','Kemerdekaan'],['September','Pancaroba'],['Oktober','Bulan produktif'],['November','Persiapan liburan'],['Desember','Natal']],K=['#e8391f','#c4271b','#f0592a'];
 el.innerHTML=`<div class="kiri"><h2 class="besar">Seasonal Screen</h2><p>Putar tahunnya. Layar outlet yang sama berganti suasana setiap bulan.</p>${tautan||''}</div>
 <div class="roda" tabindex="0" role="slider" aria-label="Bulan" aria-valuemin="1" aria-valuemax="12" aria-valuenow="1" aria-valuetext="Januari, Tahun Baru"><div class="cakram">${B.map((b,i)=>`<span style="transform:rotate(${i*30}deg)"><b>${b[0]}</b></span>`).join('')}</div></div>
 <figure><div class="outlet"><img src="i/tvout.jpg" alt="Layar TV di dalam outlet KARADA" draggable="false"><div class="tv">${B.map((b,i)=>`<div style="background:${K[i%3]}">${i==0?'<video muted loop playsinline preload="none" poster="p/seasonal.jpg" data-src="v/seasonal.mp4"></video>':i==9?'<img src="i/okt.jpg" alt="Seorang pekerja berlari dari kantor menuju terapis KARADA" draggable="false">':`<b>${b[1]}</b>`}</div>`).join('')}</div></div><figcaption aria-live="polite"><b></b><span></span></figcaption></figure>`;
 const rd=$('.roda',el),ck=$('.cakram',el),lb=$$('.cakram span',el),tv=$$('.tv>div',el),v=$('video',el),cp=$('figcaption b',el),cs=$('figcaption span',el);
 let p=0,tp=0,seret=0,s0=0,p0=0,geser=0,tampak=0,ak=-1,contoh=0,kotor=2;
 const md=(a,n)=>((a%n)+n)%n;
 const main=()=>{if(!tampak||ak!=0){v.pause();return}if(!v.src)v.src=v.dataset.src;if(!DIAM)mulai(v)};
 const gambar=()=>{ck.style.transform=`rotate(${-p*30}deg)`;
  tv.forEach((d,i)=>{const j=md(i-p+6,12)-6;d.style.transform=`translate3d(0,${j*100}%,0)`;d.style.visibility=Math.abs(j)<1?'visible':'hidden'});
  lb.forEach((d,i)=>{const a=md(i-p+6,12)-6,j=Math.abs(a);d.style.opacity=campur(1,.5,jepit(j*1.4))*(a<0?1-jepit((j-1.1)/.5):1);d.firstChild.style.transform=`scale(${campur(1,.62,jepit(j*1.2))})`});
  const k=md(Math.round(p),12);if(k!=ak){ak=k;cp.textContent=`${B[k][0]}, ${B[k][1]}`;cs.textContent=k==0?'Video yang diputar di outlet':k==9?'Key visual bulan Oktober':'Tema bulan ini';rd.setAttribute('aria-valuenow',k+1);rd.setAttribute('aria-valuetext',`${B[k][0]}, ${B[k][1]}`);main()}};
 const sudut=e=>{const r=ck.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI};
 rd.addEventListener('pointerdown',e=>{seret=1;contoh=1;geser=0;s0=sudut(e);p0=p;tp=p;rd.setPointerCapture(e.pointerId);e.preventDefault();rd.focus({preventScroll:true})});
 rd.addEventListener('pointermove',e=>{if(!seret)return;let a=sudut(e),d=a-s0;d-=360*Math.round(d/360);s0=a;geser+=Math.abs(d);tp-=d/30});
 const lepas=e=>{if(!seret)return;seret=0;if(geser<2&&e.type=='pointerup')tp=Math.round(p0+sudut(e)/30);else tp=Math.round(tp)};rd.addEventListener('pointerup',lepas);rd.addEventListener('pointercancel',lepas);
 rd.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();contoh=1;tp=Math.round(tp)+k}});
 terlihat(bersih,$('.outlet',el),z=>{tampak=z;main();if(z&&!contoh&&!DIAM){contoh=1;const t=setTimeout(()=>{if(!seret&&tp==0){tp=.42;setTimeout(()=>{if(!seret&&tp==.42)tp=0},620)}},1100);bersih.push(()=>clearTimeout(t))}},{threshold:.4});
 gambar();denyut(bersih,dt=>{const d=tp-p;if(Math.abs(d)<.0006){if(kotor>0){kotor--;p=tp;gambar()}return}kotor=2;p=DIAM?tp:p+d*(1-Math.exp(-dt/(seret?35:150)));gambar()});
};

/* Merchandise Corner: menata rak, setiap tingkat punya alasan */
RUANG.merch=(el,bersih,tautan)=>{
 el.classList.add('me');
 // nama, alasan, kotak sasaran di rak (persen), batas tingkat (persen)
 const T=[['Honepi','Tingkat atas, sejajar mata. Menarik perhatian lebih dulu.',[12.96,19.78,64.32,16.92],[18.3,61.3]],['Tumbler dan mug','Tingkat tengah, tepat di jangkauan tangan.',[15.43,47.51,62.35,10.7],[38.8,40.7]],['Apparel','Tingkat bawah. Stok terlipat rapi dan langsung tertata.',[18.15,67.84,67.78,12],[59.4,18.9]]];
 el.innerHTML=`<div class="rk"><img src="i/rak0.webp" width="688" height="1572" alt="Display merchandise tiga susun yang masih kosong" draggable="false">${T.map(t=>`<div class="tk" style="clip-path:inset(${t[3][0]}% 0 ${t[3][1]}% 0)"><img src="i/rak1.webp" alt="" draggable="false"></div>`).join('')}</div>
 <div class="kn"><h2 class="besar">Merchandise Corner</h2><p class="aj">Satu display, tiga tingkat, tiga tugas. Pindahkan barangnya ke rak.</p>${tautan||''}
 <div class="brg">${T.map((t,i)=>`<div class="slot"><button data-i="${i}" aria-label="Pindahkan ${t[0]} ke rak"><img src="i/isi${i+1}.webp" alt="" draggable="false"></button><p><b>${t[0]}</b><span>${t[1]}</span></p></div>`).join('')}</div><button class="tb ulang">Kosongkan rak</button></div>`;
 const rk=$('.rk',el),sl=$$('.slot',el),bt=$$('.slot button',el),tk=$$('.tk',el),ul=$('.ulang',el);let contoh=0;const jam=[];bersih.push(()=>jam.forEach(clearTimeout));
 const tujuan=i=>{const r=rk.getBoundingClientRect(),b=bt[i].getBoundingClientRect(),k=T[i][2],im=bt[i].firstChild.getBoundingClientRect();return{x:r.left+r.width*k[0]/100-b.left,y:r.top+r.height*k[1]/100-b.top,z:r.width*k[2]/100/b.width}};
 const atur=(i,x,y,z)=>bt[i].firstChild.style.transform=`translate3d(${x}px,${y}px,0) scale(${z})`;
 const cek=()=>ul.classList.toggle('on',sl.every(s=>s.classList.contains('isi')));
 const taruh=(i,x=0,y=0,z=1)=>{if(sl[i].dataset.sibuk)return;sl[i].dataset.sibuk=1;contoh=1;const t=tujuan(i),im=bt[i].firstChild;sl[i].classList.add('atas');
  const jauh=Math.hypot(t.x-x,t.y-y),lama=DIAM?1:jepit(320+jauh*.45,360,820),g=(q=>`translate3d(${campur(x,t.x,q)}px,${campur(y,t.y,q)-Math.sin(q*Math.PI)*Math.min(90,jauh*.16)}px,0) scale(${campur(z,t.z,q)})`);
  im.style.transform='';const a=im.animate([0,.2,.4,.6,.8,1].map(q=>({transform:g(q)})),{duration:lama,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'});
  a.finished.then(()=>{tk[i].classList.add('on');sl[i].classList.add('isi');bt[i].disabled=true;jam.push(setTimeout(()=>{a.cancel();sl[i].classList.remove('atas');delete sl[i].dataset.sibuk;cek()},DIAM?0:240))}).catch(()=>{})};
 bt.forEach((b,i)=>{let seret=0,x0=0,y0=0,x=0,y=0,z=1,gerak=0;
  b.addEventListener('pointerdown',e=>{if(sl[i].dataset.sibuk)return;contoh=1;seret=1;gerak=0;x0=e.clientX;y0=e.clientY;x=y=0;z=1;b.setPointerCapture(e.pointerId);sl[i].classList.add('atas')});
  b.addEventListener('pointermove',e=>{if(!seret)return;x=e.clientX-x0;y=e.clientY-y0;gerak=Math.max(gerak,Math.hypot(x,y));const t=tujuan(i),q=jepit((x*t.x+y*t.y)/(t.x*t.x+t.y*t.y));z=campur(1,t.z,q);atur(i,x-(z-1)*b.clientWidth*.5,y-(z-1)*b.clientHeight*.5,z)});
  const lepas=e=>{if(!seret)return;seret=0;const r=rk.getBoundingClientRect(),t=tujuan(i),m=40,kena=e.clientX>r.left-m&&e.clientX<r.right+m&&e.clientY>r.top&&e.clientY<r.bottom,q=(x*t.x+y*t.y)/(t.x*t.x+t.y*t.y);
   if(gerak<6)return taruh(i);if(e.type=='pointerup'&&(kena||q>.45))return taruh(i,x-(z-1)*b.clientWidth*.5,y-(z-1)*b.clientHeight*.5,z);
   const im=b.firstChild,d=im.style.transform;im.style.transform='';im.animate([{transform:d},{transform:'none'}],{duration:DIAM?1:380,easing:'cubic-bezier(.22,.8,.2,1)'}).finished.then(()=>sl[i].classList.remove('atas'))};
  b.addEventListener('pointerup',lepas);b.addEventListener('pointercancel',lepas);b.addEventListener('click',e=>{if(!e.detail)taruh(i)})});
 ul.onclick=()=>{sl.forEach((s,i)=>{s.classList.remove('isi');tk[i].classList.remove('on');bt[i].disabled=false});cek()};
 terlihat(bersih,rk,z=>{if(z&&!contoh){contoh=1;jam.push(setTimeout(()=>{if(!sl.some(s=>s.dataset.sibuk||s.classList.contains('isi')||s.classList.contains('atas')))taruh(0)},1100))}},{threshold:.6});
};

/* Layar motion: satu layar yang bentuknya mengikuti tempat tayangnya */
const layarMotion=(el,bersih,daftar,utuh)=>{
 const nama=id=>aman(VIDEO[id][0]),pj=id=>PROYEK.find(p=>p.id==VIDEO[id][4]);
 el.classList.add('mo');if(!utuh)el.classList.add('sempit');
 el.innerHTML=`<div class="pentas"><div class="bk"><div class="isi"></div></div><div class="ktr"><b></b><button class="tb">Tonton penuh</button></div></div><div class="acara">${utuh?'<h1>Motion</h1><p>Satu layar, berubah mengikuti tempat karyanya tayang.</p>':''}${daftar.map(([g,a])=>`${g?`<h2>${g}</h2>`:''}${a.map(id=>`<button data-id="${id}">${nama(id)}</button>`).join('')}`).join('')}</div>`;
 const ps=$('.pentas',el),bk=$('.bk',el),isi=$('.isi',el),jd=$('.ktr b',el),bt=$$('.acara button',el),ids=bt.map(b=>b.dataset.id);
 const R={tv:16/9,led:16/9,hp:9/16,panggung:4/3,feed:.8};let k=-1,v=null,tampak=0,kunci=0;
 const ukur=()=>{if(k<0)return;const b=VIDEO[ids[k]][2],w=ps.clientWidth*.86,h=ps.clientHeight*(innerWidth<861?.6:.72),r=R[b],W=Math.min(w,h*r)*(b=='tv'?.88:1);bk.style.width=W+'px';bk.style.height=W/r+'px';const hp=b=='hp';bk.style.borderRadius=hp?W*.13+'px':'2px';isi.style.setProperty('--b',hp?'9px':b=='panggung'||b=='feed'?'0px':'7px');isi.style.setProperty('--r',hp?W*.105+'px':'0')};
 const pilih=(j,oleh)=>{k=(j+ids.length)%ids.length;kunci=!!oleh;const id=ids[k],d=VIDEO[id],p=pj(id);{el.style.setProperty('--c',p.c);el.style.setProperty('--t',p.t)}
  bk.className='bk '+d[2];jd.innerHTML=nama(id);bt.forEach((b,i)=>{b.classList.toggle('on',i==k);b.style.setProperty('--m',0)});ukur();
  const n=document.createElement('video');n.muted=n.playsInline=true;n.poster=`p/${id}.jpg`;n.dataset.src=`v/${id}.mp4#t=${d[3]}`;if(tampak)n.src=n.dataset.src;isi.append(n);requestAnimationFrame(()=>n.classList.add('on'));const l=v;v=n;setTimeout(()=>l&&l.remove(),420);if(l)l.pause();
  const P=Math.min(9,d[1]-d[3]);n.addEventListener('timeupdate',()=>{if(n!=v)return;const m=(n.currentTime-d[3])/P;bt[k].style.setProperty('--m',jepit(m));if(m>=1){if(kunci||ids.length==1){n.currentTime=d[3];mulai(n)}else pilih(k+1)}});
  if(tampak&&!DIAM)mulai(n)};
 bt.forEach((b,j)=>b.onclick=()=>{pilih(j,1);if(innerWidth<861)ps.scrollIntoView({block:'nearest',behavior:'smooth'})});
 $('.ktr .tb',el).onclick=()=>putarPenuh(ids[k]);
 const ro=new ResizeObserver(ukur);ro.observe(ps);bersih.push(()=>ro.disconnect());
 terlihat(bersih,ps,z=>{tampak=z;if(z&&v&&!v.src)v.src=v.dataset.src;if(z&&!DIAM)mulai(v);else v&&v.pause()},{threshold:.35});pilih(0);
};
const putarPenuh=id=>{const dg=$('#putar');$('video',dg)?.remove();$$('video').forEach(v=>v.pause());$('span',dg).innerHTML=aman(VIDEO[id][0]);const m=document.createElement('video');m.controls=m.playsInline=true;m.poster=`p/${id}.jpg`;m.src=`v/${id}.mp4`;dg.prepend(m);dg.showModal();mulai(m)};
