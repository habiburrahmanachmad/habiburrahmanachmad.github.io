{
const rak=$('#rak'),muka=$('#muka'),isi=$('#isi'),tirai=$('#tirai');
let qk=-1,bersihHal=[],bersihMuka=[],posisi=0;

/* ---------- gerak pindah halaman ---------- */
const buka=(id,dari)=>{const p=PROYEK.find(x=>x.id==id);
 if(!dari||DIAM||!p){location.hash=id;return}
 const r=dari.getBoundingClientRect();tirai.style.cssText=`display:block;--c:${p.c};left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
 tirai.animate([{},{left:0,top:0,width:innerWidth+'px',height:innerHeight+'px'}],{duration:520,easing:'cubic-bezier(.6,0,.15,1)',fill:'forwards'}).finished.then(()=>{location.hash=id;tirai.animate([{opacity:1},{opacity:0}],{duration:320,delay:90,fill:'forwards'}).finished.then(()=>{tirai.getAnimations().forEach(a=>a.cancel());tirai.style.display='none'})})};
document.addEventListener('click',e=>{const a=e.target.closest('a[data-p]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();buka(a.dataset.p,a.dataset.dari?$(a.dataset.dari):a)});

/* ---------- pembuka: deretan panel ---------- */
const N=PROYEK.length,REHAT=0,PS=2000;
rak.innerHTML=PROYEK.map(p=>`<a href="#${p.id}" data-p="${p.id}" style="--c:${p.c};--t:${p.t};--pos:${p.pos||'50% 50%'}" aria-label="${aman(p.n)}"><span class="pg"><b>${aman(p.p||p.n)}</b><i></i></span><span class="sm"><span class="gb"><img alt="" data-src="c/${p.id}.jpg"></span><span class="kt"><b>${aman(p.n)}</b><span>${p.s}</span></span><i></i></span></a>`).join('');
const PN=$$('a',rak).map((a,i)=>({a,i,pg:$('.pg',a),sm:$('.sm',a),gb:$('.gb',a),nb:$('.pg b',a),i1:$('.pg i',a),i2:$('.sm i',a),im:$('img',a),o:0,x:0,w:0}));
let datar=false,L=1,T=1,Dn=1,atas=0,q=0,aktif=-1,ombak=0,mulaiOmbak=0,siap=0,tampak=1,kotor=3,vid=null,vidK=-1,sejak=0,mouse=false,nbf=20;
const nm=$('#nama');
/* nama dan peran bertukar ukuran: nama/peran = 1,618^e. e=1 saat diam, 0 setara, 2 nama terbesar, -2 peran terbesar */
const tk=$('#tukar'),tn=$('h1',tk),tp=$('span',tk),halus=t=>t*t*(3-2*t);
let e1=1,ln=0,lp=0,kx=0,masuk=0,awalN=0;
const pasangNama=()=>{if(datar||!ln){tn.style.fontSize=tp.style.fontSize=tp.style.color='';return}
 const r=Math.pow(1.618,e1),a=(tk.clientWidth-4-innerWidth*.034)/(ln+lp/r),k=Math.round(17+122*halus(Math.max(0,1-Math.abs(e1))));
 tn.style.fontSize=a+'px';tp.style.fontSize=a/r+'px';tp.style.color=`rgb(${k},${k},${k})`};
const ukurNama=()=>{if(!tk.clientWidth)return;tn.style.fontSize=tp.style.fontSize='100px';ln=tn.getBoundingClientRect().width/100;lp=tp.getBoundingClientRect().width/100;pasangNama()};
nm.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const r=nm.getBoundingClientRect();if(!masuk)masuk=performance.now();kx=(e.clientX-r.left)/r.width});
nm.addEventListener('pointerleave',()=>masuk=0);
const gerakNama=(dt,t)=>{if(datar||DIAM)return;let g=1;
 // kursor yang hanya lewat menuju menu tidak memicu gerak
 if(masuk&&t-masuk>140&&q<.02){awalN=0;g=2-4*halus(jepit((kx-.18)/.64))}
 else if(awalN){const s=(t-awalN)/2600;if(s>=1||q>.02)awalN=0;else if(s>0)g=1-1.12*Math.pow(Math.sin(Math.PI*s),2)}
 const d=(g-e1)*(1-Math.exp(-dt/130));if(Math.abs(d)>.0002){e1+=d;pasangNama()}};
const ukur=()=>{datar=innerWidth<=700;rak.classList.toggle('dt',datar);ukurNama();atas=nm.offsetTop+nm.offsetHeight+(datar?14:16);nbf=parseFloat(getComputedStyle(PN[0].nb).fontSize)*(datar?.95:1);kotor=3};
const susun=()=>{
 // q: guliran, membuka panel pertama sampai memenuhi layar
 const e=q*q*(3-2*q),bar=54,top=campur(atas,bar,e),H=innerHeight,g=rak.offsetLeft;
 rak.style.top=top+'px';nm.style.transform=`translate3d(0,${-e*(atas+20)}px,0)`;
 const RW=rak.clientWidth,RH=rak.clientHeight;L=datar?RH:RW;T=datar?RW:RH;Dn=datar?Math.min(L*.35,T*.72):Math.min(L*.58,T*1.4);
 const th=[],D=[],c=[];let C=0;
 PN.forEach((p,i)=>{let t=p.o,d=Dn;if(i==0&&e>0){t=campur(t,Math.PI/2,e);d=campur(Dn,L,e)}else t*=1-jepit(e*1.8);th[i]=t;D[i]=d;c[i]=d*Math.sin(t)*PS/(PS+d*Math.cos(t));C+=c[i]});
 const mk=L*(e>0?1:.93);if(C>mk){const f=mk/C;c.forEach((v,i)=>{c[i]=v*f;D[i]*=f});C=mk}
 let lo=0,hi=L/N*1.4;const sp=(w,t)=>w*Math.cos(t)*PS/(PS+w*Math.sin(t));
 for(let k=0;k<16;k++){const m=(lo+hi)/2;let s=0;for(let i=0;i<N;i++)s+=sp(m,th[i]);s<L-C?lo=m:hi=m}
 const w=Math.max(0,lo);let x=0;
 PN.forEach((p,i)=>{const s=sp(w,th[i]),h=x+s,deg=th[i]*57.2958,tp=c[i]>.6;p.x=x;p.w=s+c[i];
  if(datar){p.pg.style.cssText=`left:0;width:${T}px;height:${w+.6}px;top:${h-w}px;transform:perspective(${PS}px) rotateX(${deg}deg);visibility:${w>.5&&deg<89?'visible':'hidden'}`;p.sm.style.cssText=`left:0;width:${T}px;height:${D[i]}px;top:${h}px;transform:perspective(${PS}px) rotateX(${deg-90}deg);visibility:${tp?'visible':'hidden'}`}
  else{p.pg.style.cssText=`left:${h-w}px;height:${T}px;width:${w+.6}px;transform:perspective(${PS}px) rotateY(${-deg}deg);visibility:${w>.5&&deg<89?'visible':'hidden'}`;p.sm.style.cssText=`left:${h}px;height:${T}px;width:${D[i]}px;transform:perspective(${PS}px) rotateY(${90-deg}deg);visibility:${tp?'visible':'hidden'}`}
  p.i1.style.opacity=.34*Math.sin(th[i]);p.nb.style.opacity=jepit((s-nbf*1.02)/(nbf*.22));p.i2.style.opacity=.36*Math.pow(Math.cos(th[i]),1.3)*(tp?1:0);x+=p.w});
};
const mainkan=k=>{if(k==vidK)return;vidK=k;if(vid){vid.pause();vid.remove();vid=null}const p=PROYEK[k];if(!p||!p.lp||DIAM)return;const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.src=`v/loop-${p.lp}.mp4`;v.style.opacity=0;v.style.transition='opacity .3s';v.addEventListener('playing',()=>v.style.opacity=1,{once:true});PN[k].gb.append(v);vid=v;mulai(v)};
const pilih=k=>{if(k!=aktif){aktif=k;sejak=performance.now();kotor=3}};
const diPanel=c=>PN.findIndex(p=>c>=p.x&&c<p.x+p.w);
let kursor=0;const ikuti=()=>{const c=kursor,p=PN[aktif],m=L/N*.55;if(p&&c>=p.x-m*.4&&c<p.x+p.w+m)return;const k=diPanel(c);if(k>=0)pilih(k)};
const kena=e=>{const r=rak.getBoundingClientRect();return diPanel(datar?e.clientY-r.top:e.clientX-r.left)};
rak.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||q>.02)return;mouse=true;kursor=e.clientX-rak.getBoundingClientRect().left;if(ombak==2)ikuti()});
rak.addEventListener('pointerleave',()=>{mouse=false;if(ombak==2&&!datar)pilih(REHAT)});
rak.addEventListener('focusin',e=>{const k=PN.findIndex(p=>p.a==e.target);if(k>=0&&e.target.matches(':focus-visible')){ombak=2;pilih(k)}});
rak.addEventListener('click',e=>{const k=!e.detail?PN.findIndex(p=>p.a==e.target.closest('a')):mouse&&aktif>=0&&ombak==2&&q<.02?aktif:kena(e);if(k<0)return;e.preventDefault();e.stopPropagation();if(e.detail&&k!=aktif&&!mouse){ombak=2;pilih(k);return}buka(PROYEK[k].id,PN[k].sm)},true);
const detak=(dt,t)=>{if(muka.hidden)return;
 q=jepit(scrollY/Math.max(1,$('#buka').offsetHeight-innerHeight));const lihat=scrollY<$('#buka').offsetHeight;if(!lihat){if(tampak){tampak=0;mainkan(-1)}return}tampak=1;gerakNama(dt,t);
 let g=0;
 if(ombak==1){const s=(t-mulaiOmbak)/1000,m=campur(-2.6,N+1.6,jepit(s/3)),f=PN.map((p,i)=>1.02*Math.exp(-Math.pow((i-m)/1.25,2)));PN.forEach((p,i)=>p.o=f[i]);g=1;if(s>=3||q>.03){ombak=2;pilih(mouse?0:REHAT)}}
 else if(ombak==2){if(mouse&&!datar&&q<.02&&t-sejak>170)ikuti();let a=aktif,m=null;if(datar){if(q>.015&&q<.8)m=campur(N-1,0,jepit((q-.015)/.7));else if(q>=.8)a=0}
  const k=1-Math.exp(-dt/110);PN.forEach((p,i)=>{let h;if(m!==null)h=1.2*Math.exp(-Math.pow((i-m)/.62,2));else h=i==a?1.24:Math.abs(i-a)==1?.16:0;const d=h-p.o;if(Math.abs(d)>.0008){p.o+=DIAM?d:d*k;g=1}});
  if(m===null&&a>=0&&t-sejak>260&&q<.5)mainkan(a);else if(m!==null){const j=Math.round(m);if(j!=vidK&&t-sejak>400){sejak=t;mainkan(j)}}}
 const qe=datar?jepit((q-.8)/.2):jepit(q/.86);if(g||kotor>0||Math.abs(qe-qk)>.0004){const s=q;q=qe;qk=qe;susun();q=s;if(kotor>0)kotor--}};
const muatSampul=()=>Promise.all(PN.map(p=>{p.im.src=p.im.dataset.src;return p.im.decode?p.im.decode().catch(()=>{}):0}));
const mulaiBuka=()=>{let pernah=0;try{pernah=sessionStorage.getItem('ombak')}catch{}
 const batas=new Promise(r=>setTimeout(()=>r('lambat'),3500)),jeda=new Promise(r=>setTimeout(r,850));
 if(pernah||DIAM){ombak=2;pilih(REHAT);muatSampul();return}
 Promise.all([Promise.race([muatSampul(),batas]),jeda]).then(([h])=>{if(ombak)return;if(h=='lambat'||scrollY>40||document.hidden){ombak=2;pilih(REHAT);return}ombak=1;mulaiOmbak=awalN=performance.now();try{sessionStorage.setItem('ombak','1')}catch{}})};

/* ---------- alur halaman utama ---------- */
const lihat=(id,k='Lihat proyek')=>`<a class="tb" href="#${id}" data-p="${id}">${k}</a>`;
const URUT=['karada-stretch','natur-e','kampanye','booth','hobijam','invetra'];
const DIAMLAH={'natur-e':['ne1','Informasi kulit yang rumit diringkas menjadi konten yang bersih dan cepat dipahami.','50% 50%'],hobijam:['butik','Komposisi tenang, cahaya diarahkan ke detail. Jamnya yang berbicara.','50% 40%']};
const MAIN={'karada-stretch':'stretch',kampanye:'kampanye',booth:'booth',invetra:'invetra'};
const susunAlur=()=>{$('#alur').innerHTML=URUT.map((id,j)=>{const p=PROYEK.find(x=>x.id==id),w=`--c:${p.c};--t:${p.t}`;
 const pg=j?`<a class="punggung" href="#${id}" data-loncat="${id}" style="${w};z-index:${30-j}"><span>${aman(p.n)}</span><span>${aman(BAB[p.b-1])}</span></a>`:'';
 const d=DIAMLAH[id];return pg+(d?`<section class="ruang diam" id="r-${id}" style="${w}"><img src="i/${d[0]}.jpg" alt="" loading="lazy" style="object-position:${d[2]}"><div class="plat"><h2>${aman(p.n)}</h2><p>${d[1]}</p>${lihat(id)}</div></section>`:`<section class="ruang" id="r-${id}" style="${w}" data-main="${MAIN[id]}"></section>`)}).join('')
 +`<nav class="akhir" aria-label="Lanjutkan" style="position:relative;z-index:40;background:#fff"><a href="#karya" style="--c:#8fcfd6;--t:#0c3942"><img src="c/kalender.jpg" alt="" loading="lazy"><p><b>Karya</b><span>Delapan belas proyek, dari kampanye sampai kemasan.</span></p></a><a href="#motion" style="--c:#ff3b1a;--t:#fff"><span class="hp"><video muted loop playsinline preload="none" poster="p/loop-masterclass.jpg" data-src="v/loop-masterclass.mp4"></video></span><p><b>Motion</b><span>Video dan motion, sesuai layar tempatnya tayang.</span></p></a><a href="#profil" style="--c:#111;--t:#fff"><img src="i/foto.jpg" alt="Potret Habiburrahman Achmad" loading="lazy" style="object-position:50% 22%"><p><b>Profil</b><span>Sejak 2022 di agensi, proyek lepas, dan tim in-house.</span></p></a><a class="pj" href="#pdf"><span>57 halaman, bisa dibaca di sini</span><b>Versi PDF</b></a></nav><div style="position:relative;z-index:40;background:#fff;padding-bottom:1px">${kontak('h2')}</div>`;
 $$('#alur [data-main]').forEach(e=>RUANG[e.dataset.main](e,bersihMuka,lihat(URUT.find(i=>MAIN[i]==e.dataset.main))));
 const va=$('.akhir video');terlihat(bersihMuka,va,z=>{if(z&&!DIAM){if(!va.src)va.src=va.dataset.src;mulai(va)}else va.pause()},{threshold:.4});
 $$('[data-loncat]').forEach(a=>a.onclick=e=>{e.preventDefault();$('#r-'+a.dataset.loncat).scrollIntoView({behavior:DIAM?'auto':'smooth'})})};
const kontak=(h,penuh='')=>`<section class="kontak ${penuh}"><${h} style="font-size:clamp(50px,11.6vw,220px);letter-spacing:-.065em;line-height:.84">Mari mulai dari konsepnya</${h}><ul><li><span>Email</span><a href="mailto:habibachmad31@gmail.com">habibachmad31@gmail.com</a></li><li><span>WhatsApp</span><a href="https://wa.me/628998432716">0899 8432 716</a></li><li><span>LinkedIn</span><a href="https://www.linkedin.com/in/h4818/">linkedin.com/in/h4818</a></li></ul></section>`;

/* ---------- halaman lain ---------- */
const HAL={
karya(){isi.innerHTML=`<div class="kr"><header><h1 class="besar">Karya</h1><div class="saring" role="group" aria-label="Pilah karya"><button aria-pressed="true" data-b="0">Semua</button>${BAB.map((b,i)=>`<button aria-pressed="false" data-b="${i+1}">${aman(b)}</button>`).join('')}<button aria-pressed="false" data-b="main">Bisa dimainkan</button></div></header><div class="daftar">${PROYEK.map(p=>`<a href="#${p.id}" data-p="${p.id}" data-b="${p.b}" style="--c:${p.c};--t:${p.t}"><img src="c/${p.id}.jpg" alt="" loading="lazy"><b>${aman(p.n)}</b><span>${aman(BAB[p.b-1])}</span></a>`).join('')}</div><div class="sampul" aria-hidden="true"></div></div>`;
 const sp=$('.sampul',isi),ba=$$('.daftar a',isi);let k='',tm;const tunjuk=a=>{const id=a.dataset.p;if(id==k)return;k=id;const p=PROYEK.find(x=>x.id==id);ba.forEach(x=>x.classList.toggle('on',x==a));const d=document.createElement('div');d.className='buka';d.style.cssText=`--c:${p.c};--t:${p.t}`;d.innerHTML=`<img src="c/${id}.jpg" alt="" style="object-position:${p.pos||'50% 50%'}"><p>${p.s}</p>`;sp.append(d);clearTimeout(tm);tm=setTimeout(()=>{while(sp.children.length>1)sp.firstChild.remove();if(p.lp&&!DIAM&&innerWidth>860){const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.src=`v/loop-${p.lp}.mp4`;v.style.objectPosition=p.pos||'';v.addEventListener('playing',()=>{const i=$('img',d);i&&i.replaceWith(v)},{once:true});mulai(v)}},560)};
 ba.forEach(a=>{a.dataset.dari='.sampul';if(innerWidth<861)delete a.dataset.dari;a.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')tunjuk(a)});a.addEventListener('focus',()=>tunjuk(a))});if(innerWidth>860)tunjuk(ba[0]);
 $$('.saring button',isi).forEach(b=>b.onclick=()=>{const s=b.dataset.b;$$('.saring button',isi).forEach(x=>x.setAttribute('aria-pressed',x==b));ba.forEach(a=>a.hidden=s=='main'?!PROYEK.find(p=>p.id==a.dataset.p).isi.some(b=>b[0]=='main'):s!='0'&&a.dataset.b!=s);const a=ba.find(a=>!a.hidden);if(a&&innerWidth>860)tunjuk(a)})},
motion(){isi.innerHTML='<section></section>';layarMotion(isi.firstChild,bersihHal,ACARA,1)},
profil(){const G=(a,b,c)=>`<dt style="font-weight:400">${a}</dt><dd><b>${b}</b>${c}</dd>`;isi.innerHTML=`<div class="pr"><div class="at"><div><h1>Membawa karya kreatif sebuah merek dari konsep sampai produksi.</h1><div class="tx"><p>Creative Designer dengan pengalaman sejak 2022 di agensi kreatif digital, proyek lepas, dan tim in-house.</p><p>Keterlibatannya dimulai dari ide dan arahan visual, lalu berlanjut sampai karya tayang, dicetak, atau dibangun.</p></div></div><figure><div class="potong"><img src="i/foto.jpg" alt="Potret Habiburrahman Achmad" width="900" height="1125"></div><figcaption><b>Habiburrahman Achmad</b><br>Depok, Indonesia</figcaption></figure></div>
 <div class="dt"><section><h2>Pengalaman</h2><dl>${G('Des 2025 – kini','KARADA Indonesia','Creative Designer')}${G('Sep – Des 2025','KARADA Indonesia','Graphic Design Specialist')}${G('Apr – Jun 2025','Trijee Sportswear','Graphic Designer')}${G('Jul – Des 2024','BERT’s','Freelance Graphic Designer')}${G('Sep 2022 – Apr 2025','PT Kana Cipta Media','Graphic Designer')}${G('Feb – Jul 2022','PT Kana Cipta Media','Magang, Junior Graphic Designer')}</dl></section><div><section><h2>Keahlian</h2><p>Arahan visual dan kampanye</p><p>Motion graphic dan penyuntingan video</p><p>Konsep acara, booth, dan identitas</p><p>Kemasan, apparel, dan pola produksi</p><p>Strategi kreatif dan pengembangan program</p></section><section><h2>Alat kerja</h2><p>Photoshop, Illustrator</p><p>After Effects, Premiere Pro</p><p>CapCut, Magnific</p></section><section><h2>Pendidikan</h2><p><b style="font-weight:600">Politeknik Negeri Media Kreatif</b></p><p>D3 Desain Grafis, Konsentrasi Multimedia</p></section><section><h2>Portofolio PDF</h2><p style="margin-bottom:16px">57 halaman, dari konsep sampai pola produksi.</p><a class="tb" href="#pdf">Buka versi PDF</a></section></div></div></div>${kontak('h2')}`},
pdf(){const M=[];LEMBAR.forEach((l,i)=>{const p=PROYEK.find(x=>x.id==l[1]);for(let k=l[0];k<(LEMBAR[i+1]||[JML+1])[0];k++)M[k]=[p?p.n:l[1],p?p.c:l[2],p?p.t:'#111']});
 const nol=k=>String(k).padStart(2,'0'),sewa=!window.claude&&!/claude/i.test(location.hostname),lebar=innerWidth>860;
 isi.innerHTML=`<div class="pd"><header><h1>Versi PDF</h1><p>${lebar?'Geser pita warna, klik sisi halaman, atau pakai tombol panah.':'Ketuk halaman untuk memperbesar.'}</p>${sewa?`<a class="tb" href="${BERKAS}" download>Unduh PDF</a>`:''}</header>${lebar?`<div class="meja"><button class="pr2" aria-label="Halaman sebelumnya"></button><div class="lbr"></div><button class="nx" aria-label="Halaman berikutnya"></button></div><div class="pita2" tabindex="0" role="slider" aria-label="Halaman" aria-valuemin="1" aria-valuemax="${JML}"><div class="wr">${M.slice(1).map(m=>`<i style="background:${m[1]}"></i>`).join('')}</div><div class="intip" hidden><i></i><span></span></div></div><p class="hl"><b></b><span></span></p>`:`<div class="tumpuk">${M.slice(1).map((m,k)=>`<button aria-label="Perbesar halaman ${k+1}"><img src="h/${nol(k+1)}.webp" width="1920" height="1080" alt="Halaman ${k+1}, ${aman(m[0])}" loading="lazy"></button>`).join('')}</div>`}</div>`;
 if(!lebar){$$('.tumpuk button',isi).forEach((b,k)=>b.onclick=()=>{const d=$('#baca'),im=$('img',d);im.src=`h/${nol(k+1)}.webp`;im.alt=$('img',b).alt;d.showModal();$('div',d).scrollTo(0,0)});return}
 const mj=$('.lbr',isi),pt=$('.pita2',isi),wr=$$('.wr i',isi),it=$('.intip',isi),hb=$('.hl b',isi),hs=$('.hl span',isi);let k=0,seret=0,tm;
 const siapkan=n=>{if(n>0&&n<=JML){const i=new Image;i.src=`h/${nol(n)}.webp`}};
 const ke=n=>{n=jepit(n,1,JML);if(n==k)return;const maju=n>k,awal=!k;k=n;const i=new Image(1920,1080);i.alt=`Halaman ${n}, ${M[n][0]}`;i.src=`h/${nol(n)}.webp`;if(!awal)i.className=maju?'mj':'md';i.style.backgroundColor=M[n][1];mj.append(i);clearTimeout(tm);tm=setTimeout(()=>{while(mj.children.length>1)mj.firstChild.remove()},seret?160:620);while(mj.children.length>4)mj.firstChild.remove();
  wr.forEach((w,j)=>w.classList.toggle('on',j==n-1));hb.textContent=M[n][0];hs.textContent=`${n} dari ${JML}`;pt.setAttribute('aria-valuenow',n);pt.setAttribute('aria-valuetext',`Halaman ${n}, ${M[n][0]}`);siapkan(n+1);siapkan(n-1)};
 const di=e=>{const r=pt.getBoundingClientRect();return jepit(Math.floor((e.clientX-r.left)/r.width*JML)+1,1,JML)};
 const intip=e=>{const n=di(e),r=pt.getBoundingClientRect(),c=(n-1)%8,b=Math.floor((n-1)/8);it.hidden=false;it.style.left=jepit((n-.5)/JML*r.width,124,r.width-124)+'px';$('i',it).style.backgroundPosition=`${-c*240}px ${-b*135}px`;$('span',it).textContent=`${n}. ${M[n][0]}`};
 pt.addEventListener('pointerdown',e=>{seret=1;pt.setPointerCapture(e.pointerId);ke(di(e))});pt.addEventListener('pointermove',e=>{intip(e);if(seret)ke(di(e))});['pointerup','pointercancel'].forEach(x=>pt.addEventListener(x,()=>seret=0));pt.addEventListener('pointerleave',()=>it.hidden=true);
 $('.nx',isi).onclick=()=>ke(k+1);$('.pr2',isi).onclick=()=>ke(k-1);
 const tk=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const d={ArrowRight:1,ArrowDown:0,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(d){e.preventDefault();ke(k+d)}else if(e.key=='Home'){e.preventDefault();ke(1)}else if(e.key=='End'){e.preventDefault();ke(JML)}};addEventListener('keydown',tk);bersihHal.push(()=>removeEventListener('keydown',tk));ke(1)},
kontak(){isi.innerHTML=kontak('h1','penuh')}
};
const blok={
main:a=>`<section class="ruang sisip" data-main="${a}"></section>`,
tiga:a=>`<section class="tiga">${a.map(x=>`<div><h3>${aman(x[0])}</h3><p>${aman(x[1])}</p></div>`).join('')}</section>`,
kisi:a=>`<section class="kisi">${a.map(x=>`<figure class="${x[1]}"><img src="i/${x[0]}.jpg" alt="${aman(x[2])}" loading="lazy"></figure>`).join('')}</section>`,
pasang:a=>`<section class="pasang">${a.map(x=>`<figure style="flex:${x[1]/x[2]}"><img src="i/${x[0]}.jpg" width="${x[1]}" height="${x[2]}" alt="${aman(x[3])}" loading="lazy"></figure>`).join('')}</section>`,
padu:a=>`<section class="padu">${a.map(x=>`<figure><img src="i/${x[0]}.jpg" alt="${aman(x[1])}" loading="lazy" style="--pos:${x[2]||'50% 50%'}"></figure>`).join('')}</section>`,
angka:a=>`<section class="angka">${a.map(x=>`<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</section>`,
catat:a=>`<p class="catat">${a}</p>`,
motion:a=>`<section data-motion="${a.join()}"></section>`};
const proyek=p=>{const s=PROYEK[(PROYEK.indexOf(p)+1)%N],w=`--c:${p.c};--t:${p.t}`;
 isi.style.setProperty('--c',p.c);isi.innerHTML=`<header class="kepala" style="${w}"><h1>${aman(p.n)}</h1><div class="bw"><p>${p.s}</p><dl><div><dt>Peran</dt><dd>${p.peran}</dd></div>${p.th?`<div><dt>${/\d/.test(p.th)&&!/A5/.test(p.th)?'Tahun':/A5/.test(p.th)?'Format':'Merek'}</dt><dd>${p.th}</dd></div>`:''}</dl></div></header>${p.isi.map(b=>blok[b[0]](b[1])).join('')}<a class="lanjut" href="#${s.id}" data-p="${s.id}" style="--c:${s.c};--t:${s.t}"><b>${aman(s.n)}</b><span>Proyek berikutnya</span></a>`;
 $$('[data-main]',isi).forEach(e=>{e.style.cssText=w;RUANG[e.dataset.main](e,bersihHal)});
 $$('[data-motion]',isi).forEach(e=>layarMotion(e,bersihHal,[['',e.dataset.motion.split(',')]]))};

/* ---------- rute ---------- */
const rute=()=>{const h=location.hash.slice(1),p=PROYEK.find(x=>x.id==h),hal=HAL[h];
 bersihHal.forEach(f=>f());bersihHal=[];$$('#menu nav a').forEach(a=>a.getAttribute('href')=='#'+(p?'karya':h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(p||hal){if(!muka.hidden)posisi=scrollY;$$('video',muka).forEach(v=>v.pause());muka.hidden=true;isi.hidden=false;scrollTo(0,0);p?proyek(p):hal();scrollTo(0,0)}
 else{isi.hidden=true;isi.innerHTML='';const b=muka.hidden;muka.hidden=false;if(!$('#alur').firstChild)susunAlur();ukur();vidK=-1;qk=-1;if(b)scrollTo(0,posisi);if(!siap){siap=1;mulaiBuka()}}};
history.scrollRestoration='manual';
const dg=$('#putar');$('button',dg).onclick=()=>dg.close();dg.addEventListener('close',()=>{$('video',dg)?.remove()});
const bc=$('#baca');$('button',bc).onclick=()=>bc.close();
document.addEventListener('play',e=>{if(!e.target.muted)$$('video').forEach(v=>{if(v!=e.target)v.pause()})},true);
$('#menu .nm').addEventListener('click',e=>{if(!muka.hidden){e.preventDefault();scrollTo({top:0,behavior:DIAM?'auto':'smooth'})}else posisi=0});
addEventListener('resize',ukur);addEventListener('hashchange',rute);
document.fonts?.ready.then(ukur);rute();denyut([],detak);
}
