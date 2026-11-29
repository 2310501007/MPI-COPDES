/* MPI COPDES — Komunikasi Informasi Visual untuk Instagram Feed.
   Alur & isi mengikuti Storyboard serta GBIM & Jabaran Materi (revisi). */
(()=>{'use strict';
const D=window.DATA,A=window.AUDIO,I=D.icons,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const ic=(n,z=22)=>`<svg viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||''}</svg>`;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wc=s=>String(s||'').trim().split(/\s+/).filter(Boolean).length;
const ring=(n,t,z,w=8)=>{const r=z/2-w,l=2*Math.PI*r,h=z/2;return `<svg class="ring" width="${z}" height="${z}" viewBox="0 0 ${z} ${z}" aria-hidden="true"><defs><linearGradient id="rg${z}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6C14A"/><stop offset="1" stop-color="#6D28D9"/></linearGradient></defs><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="rgba(196,181,253,.25)" stroke-width="${w}"/><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="url(#rg${z})" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${l*n/t} ${l}" transform="rotate(-90 ${h} ${h})"/></svg>`};
const spk=()=>ic(A.muted()?'mute':'spk');

/* ================= state, progres & penyimpanan ================= */
const KEY='mpi-copdes-v2';
const fresh=()=>({cur:null,last:null,user:null,act:{},quiz:{},practice:{},pdraft:null,seen:{},design:null,upload:null,versions:[],final:null,submit:null,cert:null});
const st=fresh();
const save=()=>{try{const {cur,...rest}=st;localStorage.setItem(KEY,JSON.stringify(rest))}catch(e){}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')Object.assign(st,s,{cur:null})}catch(e){}
/* Aktivitas wajib: progres dihitung dari aktivitas yang benar-benar diselesaikan */
const ACTS=[{k:'m1q',t:'Latihan Materi 1 · 10 soal pilihan ganda',go:'S11'},{k:'m1p',t:'Latihan Materi 1 · Praktik copywriting',go:'S12'},{k:'m2q',t:'Latihan Materi 2 · 10 soal pilihan ganda',go:'S16'},{k:'final',t:'Evaluasi Akhir · Praktik Besar',go:'S23'}];
const nDone=()=>ACTS.filter(a=>st.act[a.k]).length;
const pct=()=>Math.round(nDone()/ACTS.length*100);
const allDone=()=>nDone()===ACTS.length;
const matDone=k=>k==='m1'?!!(st.act.m1q&&st.act.m1p):k==='m2'?!!st.act.m2q:!!st.seen.m3;
const nMat=()=>['m1','m2','m3'].filter(matDone).length;
function updProg(){const p=pct();$$('.prog i').forEach(i=>i.style.width=p+'%');$$('.prog-pill b').forEach(b=>b.textContent=p+'%')}
function complete(k){if(st.act[k])return;st.act[k]=new Date().toISOString();save();updProg();A.sfx('stamp');const a=ACTS.find(x=>x.k===k);
 if(allDone())toast(`${ic('trophy',18)} <b>Progres 100%!</b> Semua aktivitas wajib selesai.`,['Lihat Congratulations','S24']);
 else toast(`${ic('check',18)} <span><b>Aktivitas selesai:</b> ${a?a.t:k}. Progres Anda ${pct()}%.</span>`)}
function toast(html,btn){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}
 t.innerHTML=`<div class="tx-m">${html}</div>${btn?`<button class="btn" data-go="${btn[1]}">${btn[0]}</button>`:''}<button class="tx" aria-label="Tutup notifikasi">${ic('close',16)}</button>`;t.classList.remove('show');void t.offsetWidth;t.classList.add('show');
 $('.tx',t).onclick=()=>t.classList.remove('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),btn?12000:6000)}

/* ================= ilustrasi (SVG buatan tim) ================= */
const ILLB={
bp:`<rect width="200" height="130" fill="#F3EEFF"/><circle cx="168" cy="20" r="42" fill="#E6DBFA"/><path d="M8 26h16l5-10 7 20 5-10h12" stroke="#E5484D" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="58" cy="44" r="13" fill="#F2C7A5"/><path d="M45 42c0-10 6-16 13-16s13 6 13 16c-4-5-8-7-13-7s-9 2-13 7z" fill="#2B2140"/><path d="M34 130c0-38 10-66 24-66s24 28 24 66z" fill="#fff" stroke="#D5C8EC" stroke-width="2"/><rect x="52" y="76" width="12" height="12" rx="2" fill="#8B5CF6"/><path d="M58 78v8M54 82h8" stroke="#fff" stroke-width="2.5"/><path d="M48 66c-4 14 2 22 12 22" stroke="#6D28D9" stroke-width="2.5" fill="none"/><circle cx="60" cy="88" r="3" fill="#6D28D9"/>
<path d="M80 96l26-8" stroke="#F2C7A5" stroke-width="9" stroke-linecap="round"/><rect x="86" y="84" width="22" height="16" rx="5" fill="#8B5CF6" transform="rotate(-16 97 92)"/>
<path d="M108 88c10-4 14-10 18-16" stroke="#6D28D9" stroke-width="3" fill="none"/>
<rect x="118" y="52" width="62" height="48" rx="9" fill="#fff" stroke="#6D28D9" stroke-width="3"/><rect x="126" y="60" width="46" height="22" rx="4" fill="#2E1065"/><text x="149" y="76" font-size="13" font-weight="800" text-anchor="middle" fill="#C4B5FD" font-family="Arial,sans-serif">120/80</text><circle cx="136" cy="91" r="3.5" fill="#E5484D"/><circle cx="149" cy="91" r="3.5" fill="#C4B5FD"/><circle cx="162" cy="91" r="3.5" fill="#8B5CF6"/>`,
heart:`<rect width="200" height="130" fill="#FDEEF1"/><circle cx="34" cy="20" r="34" fill="#FBD9E0"/><circle cx="182" cy="118" r="30" fill="#FBD9E0"/><path d="M100 116C58 88 42 68 42 46a23 23 0 0 1 42-13l16 16 16-16a23 23 0 0 1 42 13c0 22-16 42-58 70z" fill="#E5484D"/><path d="M52 64h22l7-14 10 30 9-24 6 8h42" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="150" y="10" width="38" height="38" rx="11" fill="#fff"/><path d="M169 19v20M159 29h20" stroke="#E5484D" stroke-width="6" stroke-linecap="round"/>`,
beach:`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A8"/><stop offset="1" stop-color="#FFEFD9"/></linearGradient></defs><rect width="200" height="130" fill="url(#sky)"/><circle cx="140" cy="52" r="20" fill="#FFB65C"/><path d="M0 74c30-8 60 6 100 0s70-8 100 0v56H0z" fill="#3FA7D6"/><path d="M0 86c34-6 66 6 100 0s70-6 100 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><path d="M0 104c50-14 120-10 200 2v24H0z" fill="#F4D8A4"/><path d="M40 108c2-30 8-48 18-58" stroke="#8B5E3C" stroke-width="5" fill="none"/><path d="M58 50c-14-6-28-2-34 6M58 50c-4-14-16-20-26-18M58 50c10-12 24-12 32-6M58 50c14 0 22 8 24 16" stroke="#2E9E6B" stroke-width="6" fill="none" stroke-linecap="round"/>`,
food:`<rect width="200" height="130" fill="#FFF3E6"/><circle cx="100" cy="70" r="50" fill="#fff" stroke="#F1D9C0" stroke-width="3"/><circle cx="100" cy="70" r="38" fill="#FAF4EC"/><path d="M76 66c0-14 11-22 24-22s24 8 24 22z" fill="#E9A23B"/><circle cx="90" cy="54" r="1.6" fill="#fff"/><circle cx="102" cy="51" r="1.6" fill="#fff"/><circle cx="112" cy="56" r="1.6" fill="#fff"/><rect x="74" y="66" width="52" height="6" rx="3" fill="#4FAF5B"/><rect x="76" y="72" width="48" height="8" rx="3" fill="#7A3E22"/><path d="M76 80h48c0 6-6 10-24 10s-24-4-24-10z" fill="#E9A23B"/><g fill="#F6C14A"><rect x="140" y="36" width="5" height="34" rx="2" transform="rotate(10 142 52)"/><rect x="148" y="34" width="5" height="36" rx="2"/><rect x="156" y="38" width="5" height="32" rx="2" transform="rotate(-10 158 54)"/></g><path d="M136 62h30l-4 30h-22z" fill="#E5484D"/><circle cx="40" cy="40" r="10" fill="#E5484D"/><path d="M40 30c2-6 6-8 10-8" stroke="#4FAF5B" stroke-width="3" fill="none"/>`,
doctor:`<rect width="200" height="130" fill="#F3EEFF"/><rect x="120" y="20" width="60" height="44" rx="6" fill="#fff" stroke="#D5C8EC" stroke-width="2"/><path d="M128 32h28M128 42h40M128 52h22" stroke="#C4B5FD" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="40" r="15" fill="#F2C7A5"/><path d="M61 38c0-12 7-18 15-18s15 6 15 18c-5-6-10-8-15-8s-10 2-15 8z" fill="#2B2140"/><path d="M44 130c0-40 14-72 32-72s32 32 32 72z" fill="#fff" stroke="#D5C8EC" stroke-width="2"/><path d="M68 60l8 20 8-20" stroke="#8B5CF6" stroke-width="3" fill="none"/><path d="M64 66c-6 16 0 28 12 28s18-12 12-28" stroke="#6D28D9" stroke-width="3" fill="none"/><circle cx="76" cy="94" r="4" fill="#6D28D9"/><rect x="98" y="84" width="24" height="32" rx="3" fill="#8B5CF6"/><rect x="102" y="90" width="16" height="3" rx="1.5" fill="#fff"/><rect x="102" y="97" width="12" height="3" rx="1.5" fill="#fff"/>`,
room:`<rect width="200" height="130" fill="#F7F4FD"/><rect x="0" y="96" width="200" height="34" fill="#EDE6F7"/><rect x="18" y="18" width="52" height="54" rx="4" fill="#E2D6FA" stroke="#fff" stroke-width="4"/><path d="M44 18v54M18 45h52" stroke="#fff" stroke-width="3"/><rect x="130" y="16" width="56" height="70" rx="4" fill="#EAD9C6"/><rect x="134" y="20" width="22" height="62" fill="#F6EBDD"/><rect x="88" y="66" width="96" height="16" rx="5" fill="#fff" stroke="#D9CEEA" stroke-width="2"/><rect x="92" y="58" width="30" height="12" rx="5" fill="#fff" stroke="#D9CEEA" stroke-width="2"/><rect x="88" y="80" width="96" height="10" rx="3" fill="#A78BDA"/><path d="M92 90v14M180 90v14" stroke="#7D8EA8" stroke-width="4"/><rect x="10" y="78" width="54" height="22" rx="8" fill="#C9CED6"/><rect x="10" y="70" width="54" height="12" rx="6" fill="#D6DAE0"/>`,
volcano:`<rect width="200" height="130" fill="#DCE8F2"/><circle cx="96" cy="26" r="20" fill="#B9C3CC"/><circle cx="118" cy="20" r="16" fill="#C8D0D8"/><circle cx="78" cy="36" r="14" fill="#A9B4BF"/><circle cx="106" cy="40" r="12" fill="#BFC8D1"/><path d="M28 112l52-60h30l52 60z" fill="#8C8F96"/><path d="M80 52h30l-6 10h-18z" fill="#6E7178"/><path d="M0 112h200v18H0z" fill="#7FB8A0"/><circle cx="160" cy="88" r="22" fill="#F2C7A5"/><path d="M138 84c0-14 10-22 22-22s22 8 22 22c-6-6-14-8-22-8s-16 2-22 8z" fill="#3A2A55"/><path d="M144 92h32c0 10-7 16-16 16s-16-6-16-16z" fill="#fff" stroke="#D5C8EC" stroke-width="2"/><path d="M146 96h28M148 101h24" stroke="#D9CEEA" stroke-width="1.5"/>`};
ILLB.ward=`<rect width="200" height="130" fill="#F1ECFB"/><rect y="104" width="200" height="26" fill="#E6DEF5"/><rect x="142" y="12" width="46" height="54" rx="3" fill="#D6E6F5" stroke="#9FB3C8" stroke-width="3"/><path d="M165 12v54M142 39h46" stroke="#9FB3C8" stroke-width="3"/><path d="M30 16v88" stroke="#8A94A6" stroke-width="3"/><path d="M20 104h20" stroke="#8A94A6" stroke-width="3" stroke-linecap="round"/><rect x="22" y="18" width="12" height="16" rx="3" fill="#EAF4FB" stroke="#8A94A6" stroke-width="1.5"/><rect x="36" y="30" width="18" height="13" rx="2" fill="#fff" stroke="#8A94A6" stroke-width="1.5"/><rect x="39" y="33" width="12" height="5" fill="#3FB68B"/><path d="M28 34c0 16 8 24 26 32" stroke="#C9D3DF" stroke-width="1.2" fill="none"/><circle cx="122" cy="38" r="10" fill="#F2C7A5"/><path d="M111 36c0-9 5-14 11-14s11 5 11 14c-3-4-7-6-11-6s-8 2-11 6z" fill="#5FB7C9"/><rect x="115" y="40" width="14" height="7" rx="3" fill="#DCEFF5"/><path d="M103 92c0-24 8-38 19-38s19 14 19 38z" fill="#5FB7C9"/><path d="M116 54l6 10 6-10" stroke="#3E8FA0" stroke-width="2" fill="none"/><path d="M114 60c-3 9 1 15 6 17" stroke="#4B5563" stroke-width="1.5" fill="none"/><circle cx="120" cy="77" r="2" fill="#4B5563"/><rect x="48" y="78" width="114" height="12" rx="4" fill="#BFC7D2"/><rect x="58" y="65" width="100" height="15" rx="5" fill="#A9D3EA"/><rect x="52" y="63" width="28" height="11" rx="5" fill="#F4F6FA"/><path d="M50 56v48M160 68v36" stroke="#8A94A6" stroke-width="4" stroke-linecap="round"/><path d="M66 90v12M146 90v12" stroke="#8A94A6" stroke-width="3"/><circle cx="66" cy="105" r="3" fill="#6B7280"/><circle cx="146" cy="105" r="3" fill="#6B7280"/>`;
const ILL=Object.fromEntries(Object.entries(ILLB).map(([k,b])=>[k,`<svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`]));
const svgURL=k=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="650" viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice">${ILLB[k]}</svg>`);

/* ================= karakter agent (gambar assets/img/agent.png, dipotong per pose) ================= */
const POSE={stand:'wave',wave:'wave',point:'point',laptop:'laptop',confused:'confused',board:'board'};
function char(pose='stand'){return `<img class="char" src="assets/img/agent/${POSE[pose]||'point'}.png" alt="" aria-hidden="true" draggable="false">`}

/* ---- Comic Dialogue Learning Agent: karakter di kiri, speech bubble di kanan ---- */
const FN={pemantik:['Pemantik','bulb'],penjelasan:['Penjelasan','info'],penguatan:['Penguatan','check'],transisi:['Transisi','right'],arahan:['Arahan Praktik','edit']};
function comic(fn,lines,pose='point'){const [lab,icn]=FN[fn];return `<div class="comic rv c-${fn}"><div class="cm-char">${char(pose)}<span class="cm-name">Agen COPDES</span></div><div class="cm-talk"><span class="cm-fn">${ic(icn,13)} ${lab}</span>${lines.map((l,i)=>`<div class="cm-bubble" style="--i:${i}"><p>${l}</p></div>`).join('')}</div></div>`}

/* ================= poster / feed Instagram ================= */
const media=(src,fallback)=>src?`<img src="${src}" alt="">`:fallback;
function post(o){return `<div class="post ${o.cls||''}"><div class="p-top"><span class="p-logo">${ic('plus',11)}</span><span>${o.brand||D.brand}</span>${o.tag?`<em>${o.tag}</em>`:''}</div>${o.head?`<b class="p-head" data-part="h">${o.head}</b>`:''}<div class="p-ill" data-part="v">${media(o.src,ILL[o.ill||'bp'])}</div>${o.body?`<p class="p-body" data-part="b">${o.body}</p>`:''}${o.cta?`<span class="p-cta" data-part="c">${o.cta}</span>`:''}</div>`}
function feed(p,cap=''){return `<div class="ig"><div class="ig-top"><img src="assets/img/logo-unj.png" alt=""><b>${D.handle}</b><span>•••</span></div>${p}${cap?`<p class="ig-cap"><b>${D.handle}</b> ${cap}</p>`:''}</div>`}
const upHead=()=>`<div data-part="h" class="pu-head"><b>GRATIS</b><span>UPGRADE 1 KELAS RAWAT INAP</span></div>`;
const upBody=()=>`<div data-part="b" class="pu-body"><em>Naik 1 tingkat kelas kamar rawat inap, tanpa biaya tambahan</em><i>Lebih Luas dan Nyaman Untuk Masa Pemulihan Anda</i></div>`;
const UP_SNK=['Pasien Umum, BPJS Dan Asuransi','Memiliki Kartu Identitas atau kartu BPJS','Hanya untuk Kelas 1 dan Kelas 2','Memiliki Surat Pernyataan Persetujuan','Maksimal naik 1 tingkat kelas sesuai ketersediaan kamar'];
const upSnk=()=>`<div data-part="b" class="pu-snk"><b>Syarat dan Ketentuan :</b><div class="pu-snk-l">${UP_SNK.map(t=>`<span>${ic('check',9)} ${t}</span>`).join('')}</div></div>`;
const upCta=()=>`<div data-part="c" class="p-cta wa">${ic('user',13)} Informasi lebih lanjut, Hubungi Radjak Hospital terdekat.</div>`;
const posterUpgrade=()=>D.img.upgrade?`<div class="post poster-real"><img src="${D.img.upgrade}" alt="Poster Radjak Hospital: Gratis Upgrade 1 Kelas Rawat Inap"></div>`:`<div class="post poster up"><div class="p-top"><span class="pu-badge">${ic('plus',10)} Radjak Hospital</span></div>${upHead()}${upBody()}<div class="p-ill">${ILL.ward}</div>${upSnk()}${upCta()}</div>`;
const posterAbu=()=>D.img.abu?`<div class="post poster-real"><img src="${D.img.abu}" alt="Poster Radjak Hospital: Waspada Abu Vulkanik"></div>`:`<div class="post poster abu"><div class="p-top"><span class="p-logo">R</span><span>RADJAK HOSPITAL</span></div><div data-part="a1" data-tag="A" class="pa-head"><em>STAY SAFE !</em><b>WASPADA ABU VULKANIK</b></div><div data-part="d" data-tag="D" class="pa-sub">Lindungi Pernapasan, Mata, dan Lingkungan Anda</div><div class="p-ill">${ILL.volcano}</div><div data-part="i" data-tag="I" class="pa-tips"><b>TIPS UNTUK MENJAGA DIRI</b><span>Batasi aktivitas di luar rumah</span><span>Gunakan masker N95/KN95</span><span>Gunakan kacamata pelindung</span><span>Tutup pintu, jendela, dan celah</span></div><div data-part="a2" data-tag="A" class="p-cta wa">${ic('comment',13)} Informasi dan layanan kesehatan, hubungi Radjak Hospital terdekat.</div></div>`;

/* ================= komponen umum ================= */
function hero(o){const head=o.tile?`<div class="hero-head"><span class="hero-tile">${ic(o.icon||'sparkle',34)}</span><div>${o.kicker?`<span class="kicker">${o.kicker}</span>`:''}<h1 class="ht">${o.title}</h1></div></div>`:`${o.kicker?`<span class="kicker">${o.kicker}</span>`:''}<h1 class="ht">${o.title}</h1>`;
return `<header class="hero ${o.cls||''} ${o.tile?'mat-hero':''}">
<div class="hero-layers" aria-hidden="true">
 <span class="hl hl-blob" data-speed=".42" data-depth="24"></span>
 <span class="hl hl-ring" data-speed=".3" data-depth="-14"><i></i></span>
 <span class="hl hl-dots" data-speed=".16" data-depth="10"></span>
 <span class="hl hl-ico" data-speed=".55" data-depth="-28"><i>${ic(o.icon||'sparkle',150)}</i></span>
 <span class="hl hl-pill" data-speed=".24" data-depth="18"></span>
</div>
<div class="hero-in" data-fade data-speed=".2">${head}${o.lead?`<p class="lead">${o.lead}</p>`:''}${o.desc?`<p class="desc">${o.desc}</p>`:''}</div>
${o.aside?`<div class="hero-aside" data-speed=".1" data-depth="-8">${o.aside}</div>`:''}
<svg class="hero-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 C240 95 480 5 720 40 S1200 90 1440 30 V90 H0Z"/></svg></header>`}
/* Flip card: depan = inti, belakang = penjelasan tambahan. Klik / Enter / Spasi untuk membalik. */
const flip=(front,back,cls='')=>`<button type="button" class="flip ${cls}" aria-pressed="false"><span class="flip-in"><span class="flip-f">${front}<span class="flip-hint">${ic('refresh',13)} Balik kartu</span></span><span class="flip-b">${back}<span class="flip-hint">${ic('refresh',13)} Kembali</span></span></span></button>`;
const wrap=h=>`<div class="wrap">${h}</div>`;
const note=(h,c='')=>`<div class="note rv ${c}">${h}</div>`;
const secH=(n,t,d='')=>`<div class="sec rv"><span class="sec-n">${n}</span><div><h2>${t}</h2>${d?`<p class="muted">${d}</p>`:''}</div></div>`;
const onLeave=fn=>{const v=$('#view');(v._cl=v._cl||[]).push(fn)};

/* ---- Presentasi slide / PPT interaktif ---- */
const sl=(label,html,theme='')=>({label,html,theme});
function deck(id,title,slides,badge='Slide'){return `<div class="deck rv" id="${id}" tabindex="0" aria-label="Presentasi ${title}"><div class="deck-top"><span class="fmt-badge">${ic('present',15)} ${badge}</span><b class="deck-title">${title}</b><span class="sp"></span><span class="deck-count"><b>1</b> / ${slides.length}</span><button class="deck-ib" data-fs aria-label="Layar penuh">${ic('expand',18)}</button></div><div class="deck-stage">${slides.map((s,i)=>`<section class="slide ${s.theme}${i?'':' on'}" data-i="${i}"><span class="sl-deco a" aria-hidden="true"></span><span class="sl-deco b" aria-hidden="true"></span><div class="sl-in">${s.html}</div></section>`).join('')}</div><div class="deck-bar"><i></i></div><div class="deck-ctrl"><button class="dc-b prev" aria-label="Slide sebelumnya">${ic('left',18)}<span>Slide</span></button><div class="deck-dots" role="tablist" aria-label="Daftar slide">${slides.map((s,i)=>`<button data-s="${i}" class="${i?'':'on seen'}" role="tab" title="${i+1}. ${s.label}" aria-label="Slide ${i+1}: ${s.label}"><span>${i+1}</span></button>`).join('')}</div><b class="deck-lbl">${slides[0].label}</b><button class="dc-b next" aria-label="Slide berikutnya"><span>Slide</span>${ic('right',18)}</button></div><small class="deck-tip">${ic('tap',14)} Pindah slide lewat tombol “Slide”, nomor slide, geser layar, atau tombol ← → keyboard. Bilah bawah khusus untuk pindah halaman. <b class="deck-ok">${ic('check',14)} Semua slide sudah dibaca</b></small></div>`}
function initDeck(el,id,onSeen,onGo){const d=$('#'+id,el),sls=$$('.slide',d),th=$$('[data-s]',d),cnt=$('.deck-count b',d),lbl=$('.deck-lbl',d),labs=th.map(t=>t.title.replace(/^\d+\. /,'')),bar=$('.deck-bar i',d),stage=$('.deck-stage',d),n=sls.length,seen=new Set([0]);let i=0,fired=false;
 const nav=()=>{$('.dc-b.prev',d).disabled=i===0;$('.dc-b.next',d).disabled=i===n-1;sls.forEach((x,j)=>x.setAttribute('aria-hidden',j!==i))};
 const go=k=>{if(k<0||k>=n||k===i)return;stage.dataset.dir=k>i?'r':'l';sls[i].classList.remove('on');i=k;sls[i].classList.add('on');seen.add(i);th.forEach((t,j)=>{t.classList.toggle('on',j===i);t.classList.toggle('seen',seen.has(j))});cnt.textContent=i+1;lbl.textContent=labs[i];bar.style.width=((i+1)/n*100)+'%';nav();A.sfx('flip');onGo&&onGo(i);if(seen.size===n&&!fired){fired=true;d.classList.add('done');onSeen&&onSeen()}};
 bar.style.width=(100/n)+'%';nav();
 $('.dc-b.prev',d).onclick=()=>go(i-1);$('.dc-b.next',d).onclick=()=>go(i+1);th.forEach(t=>t.onclick=()=>go(+t.dataset.s));
 d.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();go(i+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}});
 let x0=null;stage.addEventListener('pointerdown',e=>{x0=e.target.closest('.flip')?null:e.clientX});stage.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>60)go(i+(dx<0?1:-1))});
 $('[data-fs]',d).onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if(d.requestFullscreen)d.requestFullscreen().catch(()=>{})}}

/* ---- Flashcard interaktif dengan penilaian mandiri ---- */
function flash(id,title,cards){return `<div class="fc rv" id="${id}" tabindex="0"><div class="fc-head"><span class="fmt-badge">${ic('cards',15)} Flashcard</span><b>${title}</b><span class="sp"></span><span class="fc-stat"><b class="fc-k">0</b> / ${cards.length} dikuasai</span></div><div class="qbar"><i class="fc-bar"></i></div><div class="fc-stage"><div class="fc-pile" aria-hidden="true"></div><button class="fc-card" aria-label="Kartu, klik untuk membalik"><span class="fc-in"><span class="fc-front"></span><span class="fc-back"></span></span></button><div class="fc-done" hidden></div></div><div class="fc-ctrl"><button class="btn o" data-prev>${ic('left',16)} Sebelumnya</button><button class="btn o" data-flip>${ic('cards',16)} Balik kartu</button><button class="btn" data-got>${ic('check',16)} Sudah paham</button></div><small class="muted fc-tip">Pikirkan jawabannya dulu, lalu balik kartu (klik kartu atau tekan Spasi). <b>Sebelumnya</b> kembali ke kartu sebelumnya tanpa mengubah urutan; <b>Sudah paham</b> menandai kartu dan lanjut ke kartu berikutnya.</small></div>`}
/* Urutan kartu tetap: Sebelumnya mundur satu kartu, Sudah paham menandai kartu lalu maju. */
function initFlash(el,id,cards,onDone){const r=$('#'+id,el),card=$('.fc-card',r),fr=$('.fc-front',r),bk=$('.fc-back',r),pile=$('.fc-pile',r),done=$('.fc-done',r),ctrl=$('.fc-ctrl',r),pv=$('[data-prev]',r),N=cards.length,known=new Set();let i=0,fired=false;
 const upd=()=>{$('.fc-k',r).textContent=known.size;$('.fc-bar',r).style.width=(known.size/N*100)+'%';pv.disabled=i===0};
 const fin=()=>{card.hidden=true;ctrl.hidden=true;pile.innerHTML='';done.hidden=false;const miss=cards.map((_,k)=>k).filter(k=>!known.has(k));
  done.innerHTML=`<span class="fc-trophy">${ic('trophy',34)}</span><b>${miss.length?'Semua kartu sudah dilihat':'Semua kartu dikuasai!'}</b><p>Anda menandai ${known.size} dari ${N} kartu sebagai sudah paham.</p><div class="row center"><button class="btn o" data-back>${ic('left',16)} Kembali ke kartu terakhir</button><button class="btn o" data-restart>${ic('refresh',16)} Ulangi dari awal</button></div>`;
  $('[data-back]',done).onclick=()=>{i=N-1;show()};$('[data-restart]',done).onclick=()=>{known.clear();i=0;show()};
  if(!miss.length&&!fired){fired=true;onDone&&onDone();A.sfx('chime')}};
 const show=()=>{card.hidden=false;ctrl.hidden=false;done.hidden=true;const c=cards[i];card.classList.remove('flip');
  fr.innerHTML=`<span class="fc-n">${i+1} / ${N}${known.has(i)?' · sudah paham':''}</span><span class="fc-ico">${ic(c.icon,40)}</span><b>${c.front}</b><small>${c.hint||'Apa maksudnya? Pikirkan dulu, lalu balik kartu.'}</small>`;bk.innerHTML=`<span class="fc-n">${c.front}</span><p>${c.back}</p>${c.ex?`<em>${c.ex}</em>`:''}`;pile.innerHTML='<i></i>'.repeat(Math.min(N-i-1,3));upd()};
 const flip=()=>{card.classList.toggle('flip');A.sfx('flip')};
 const prev=()=>{if(i>0){i--;show();A.sfx('whoosh')}};
 const got=()=>{known.add(i);A.sfx('stamp');if(i<N-1){i++;show()}else{upd();fin()}};
 card.onclick=flip;$('[data-flip]',r).onclick=flip;$('[data-got]',r).onclick=got;pv.onclick=prev;
 r.addEventListener('keydown',e=>{if(e.target.closest('button')&&e.key!=='1'&&e.key!=='2')return;if(e.key==='2'){e.preventDefault();got()}else if(e.key==='1'){e.preventDefault();prev()}});
 show()}

/* ---- Video YouTube (dimuat saat diklik) ---- */
function ytBox(v){return `<div class="vcp ytb rv"><div class="vcp-head"><span class="fmt-badge yt">${ic('play',14)} Video YouTube</span><div><b>${v.title}</b><small>${v.channel} · YouTube</small></div></div><div class="vcp-player"><div class="vcp-frame" data-yt="${v.id}"><button class="vcp-poster" data-play><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"><span class="vcp-big">${ic('play',34)}</span><b>Putar video</b><small>Tonton dulu sebelum mempelajari slide formula di bawah.</small></button></div></div><div class="ytb-foot"><small class="muted">Video tidak tampil (misalnya dibuka dari file lokal atau tanpa internet)?</small><a class="btn o" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${ic('link',16)} Buka di YouTube</a></div></div>`}
function initYT(el){$$('[data-yt]',el).forEach(f=>{const b=$('[data-play]',f);if(b)b.onclick=()=>{f.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${f.dataset.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="Video YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;A.sfx('click')}})}

/* ---- Latihan pilihan ganda (10 soal): kerjakan semua dulu, cek jawaban di akhir ---- */
function initQuiz(el,id,QS,key,next){const box=$('#'+id,el),N=QS.length,ans=Array(N).fill(null),res=Array(N).fill(null);let i=0,checked=false;
 const left=()=>ans.filter(a=>a===null).length;
 const dots=(nav)=>`<div class="qdots big ${nav?'nav':''}">${QS.map((_,k)=>`<i class="${checked?(res[k]?'ok':'bad'):(ans[k]!==null?'ans':'')} ${!checked&&k===i?'cur':''}" ${nav?`data-k="${k}" role="button" tabindex="0" aria-label="Soal ${k+1}${ans[k]!==null?' (sudah dijawab)':' (belum dijawab)'}"`:''}></i>`).join('')}</div>`;
 const popb=()=>{box.classList.remove('pop');void box.offsetWidth;box.classList.add('pop')};
 let ord=[];/* urutan tampil opsi per soal; jawaban tetap disimpan sebagai indeks asli */
 const reset=()=>{ans.fill(null);res.fill(null);i=0;checked=false;ord=QS.map(q=>shuffle(q[1].map((_,k)=>k)))};
 const leftTxt=m=>m?`${m} soal belum dijawab`:`${ic('check',16)} Semua soal sudah dijawab`;
 const intro=()=>{const q=st.quiz[key];box.innerHTML=`<div class="qz-intro"><span class="qz-ico">${ic('quiz',30)}</span><div><h3>${N} soal pilihan ganda</h3><p class="muted">Kerjakan semua soal terlebih dahulu, lalu tekan <b>Cek Jawaban</b> di akhir. Skor = jumlah benar × 10. Tuntas jika skor ≥ 70. Urutan pilihan jawaban diacak setiap kali latihan dimulai. Pembahasan muncul setelah jawaban dicek.</p>${q?`<p class="qz-last ${q.best>=70?'ok':''}">${ic(q.best>=70?'check':'info',16)} Skor terbaik Anda: <b>${q.best}</b>${q.best>=70?' · TUNTAS':' · belum tuntas'}</p>`:''}</div><button class="btn big" data-start>${q?'Kerjakan ulang':'Mulai latihan'} ${ic('right',18)}</button></div>`;$('[data-start]',box).onclick=()=>{reset();draw();A.sfx('start')}};
 const go=k=>{i=k;draw();box.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'});A.sfx('step')};
 const bindDots=()=>$$('.qdots.nav i',box).forEach(d=>{const k=+d.dataset.k;d.onclick=()=>go(k);d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(k)}}});
 const draw=()=>{const q=QS[i],last=i===N-1,n=left();box.innerHTML=`<div class="l3-top"><span class="tag">Soal ${i+1} dari ${N}</span>${dots(true)}</div><h3 class="qz-q">${q[0]}</h3><div class="cp-opts">${ord[i].map((k,p)=>`<label class="ropt ${ans[i]===k?'selected':''}"><input type="radio" name="${id}-o" value="${k}" ${ans[i]===k?'checked':''}><span><b>${'ABCD'[p]}</b><span class="ro-t">${q[1][k]}</span></span></label>`).join('')}</div><div class="qz-foot"><span class="qz-left muted">${leftTxt(n)}</span><div class="row"><button class="btn o" data-prev ${i?'':'disabled'}>Sebelumnya</button>${last?`<button class="btn" data-cek ${n?'disabled':''}>${ic('check',16)} Cek Jawaban</button>`:`<button class="btn" data-next>Soal berikutnya ${ic('right',16)}</button>`}</div></div>${last&&n?`<p class="qz-hint muted">Tombol <b>Cek Jawaban</b> aktif setelah semua soal dijawab. Klik titik nomor soal di atas untuk kembali ke soal yang belum dijawab.</p>`:''}`;popb();
  const opts=$$('.ropt',box);
  opts.forEach((l,_j,_a,k=+$('input',l).value)=>$('input',l).onchange=()=>{ans[i]=k;opts.forEach(x=>x.classList.toggle('selected',x===l));A.sfx('click');
   $('.qdots',box).outerHTML=dots(true);bindDots();const m=left();$('.qz-left',box).innerHTML=leftTxt(m);const c=$('[data-cek]',box);if(c){c.disabled=!!m;if(!m){const h=$('.qz-hint',box);if(h)h.remove()}}});
  const pv=$('[data-prev]',box),nx=$('[data-next]',box),ck=$('[data-cek]',box);
  if(pv)pv.onclick=()=>{if(i)go(i-1)};if(nx)nx.onclick=()=>go(i+1);if(ck)ck.onclick=check;bindDots()};
 const check=()=>{if(left())return;QS.forEach((q,k)=>res[k]=ans[k]===q[2]);checked=true;result()};
 const review=()=>`<div class="qz-rev"><h3>Pembahasan</h3>${QS.map((q,k)=>{const ok=res[k];return `<div class="qr ${ok?'ok':'bad'}"><div class="qr-h"><span class="qr-n">${k+1}</span><b>${q[0]}</b><span class="qr-st">${ok?'Benar':'Salah'}</span></div><div class="qr-a"><span>Jawaban Anda: <b>${'ABCD'[ord[k].indexOf(ans[k])]}. ${q[1][ans[k]]}</b></span>${ok?'':`<span>Jawaban benar: <b>${'ABCD'[ord[k].indexOf(q[2])]}. ${q[1][q[2]]}</b></span>`}</div><p class="qr-x">${q[3]}</p></div>`}).join('')}</div>`;
 const result=()=>{const n=res.filter(Boolean).length,sc=Math.round(n/N*100),pass=sc>=70,prev=st.quiz[key];st.quiz[key]={best:Math.max(sc,prev?prev.best:0),last:sc,at:new Date().toISOString()};save();
  box.innerHTML=`<div class="qz-res ${pass?'pass':'fail'}"><div class="score-orb"><span class="so-ring">${ring(sc,100,180,12)}</span><div><small>SKOR</small><b>${sc}</b><span>${n} benar dari ${N}</span></div></div><div><span class="stampx ${pass?'high':'low'}">${ic(pass?'trophy':'refresh',22)} ${pass?'TUNTAS':'Belum tuntas'}</span><h2>${pass?'Selamat! Latihan ini tuntas dan tercatat sebagai aktivitas selesai.':'Skor Anda belum mencapai 70. Pelajari kembali materi, lalu coba lagi.'}</h2>${dots(false)}<div class="row">${pass?`<button class="btn o" data-again>${ic('refresh',16)} Ulangi</button><small class="muted nav-hint">${ic('right',14)} Lanjutkan dengan tombol <b>Selanjutnya</b> di bilah bawah.</small>`:`<button class="btn" data-again>${ic('refresh',16)} Ulangi latihan</button><button class="btn o" data-go="${next[2]}">Pelajari lagi</button>`}</div></div></div>${review()}`;popb();
  if(pass){complete(key);A.sfx('fanfare')}else A.sfx('down');
  box.scrollIntoView({block:'start',behavior:RM?'auto':'smooth'});
  $('[data-again]',box).onclick=()=>{reset();draw()}};
 intro()}

/* ---------- bilah atas, bawah & Floating Menu ---------- */
function topbar(d){const p=pct();return `<header class="top"><span class="brandmark"><img src="assets/img/logo-unj.png" alt=""><span>${D.short}</span></span><div class="ttl"><span>${d.title||''}</span>${d.badge?`<em class="badge">${d.badge}</em>`:''}</div><span class="sp"></span><span class="prog-pill" title="Progres aktivitas wajib">${ic('trophy',15)}<b>${p}%</b></span><button class="ib" data-act="sound" aria-label="Suara aktif atau senyap">${spk()}</button></header><div class="prog" aria-hidden="true"><i style="width:${p}%"></i></div>`}

const NAV=[
 ['Utama',[['S02','Dashboard','grid'],['S03','Petunjuk Navigasi','info'],['S05','Tujuan Pembelajaran','target'],['S06','Pemantik','comment'],['S04','Daftar Materi','layers']]],
 ['Materi 1 · Copywriting',[['S07','Pengertian & Tujuan','text'],['S08','Komponen Copywriting','list'],['S09','Formula Copywriting','layers'],['S10','Penerapan AIDA','chart'],['S11','Latihan: 10 Soal','quiz','m1q'],['S12','Latihan: Praktik Copywriting','edit','m1p']]],
 ['Materi 2 · Desain Visual',[['S13','Elemen Dasar Visual','palette'],['S14','Prinsip Desain','eye'],['S15','Langkah Penerapan','edit'],['S16','Latihan: 10 Soal','quiz','m2q']]],
 ['Materi 3 · Penerapan COPDES',[['S17','Langkah 1 · Menulis Copy','layout'],['S18','Langkah 2 · Memilih Visual','photo'],['S19','Langkah 3 · Integrasi','sparkle'],['S22','Rangkuman Materi 1–3','list']]],
 ['Sesi Praktik · Evaluasi Akhir',[['S23','Petunjuk & Brief','doc'],['S27','Editor Desain','shapes'],['S28','Hasil & Pengumpulan','send','final']]],
 ['Penutup',[['S24','Congratulations','trophy'],['S29','Sertifikat','award'],['S30','Hasil Belajar','chart'],['S25','Rujukan','book'],['S26','Pengembang','users']]]];
/* Satu alur linear untuk SELURUH halaman. Tombol Sebelumnya/Selanjutnya di bilah bawah
   selalu dihitung dari FLOW, sehingga tidak ada lagi tombol lanjut khusus per halaman. */
const FLOW=NAV.flatMap(([,items])=>items.map(x=>x[0]));
const NAVI={};NAV.forEach(([g,items])=>items.forEach(([id,t],k)=>{NAVI[id]={g,t,k,items}}));
const pTitle=id=>NAVI[id]?NAVI[id].t:'';
function botbar(id){const k=FLOW.indexOf(id),pv=k>0?FLOW[k-1]:null,nx=k>-1&&k<FLOW.length-1?FLOW[k+1]:null,me=NAVI[id];
 const nb=(to,r)=>to?`<button class="nb ${r?'nx':''}" data-go="${to}" ${r?'id="botNext"':''} aria-label="${r?'Halaman selanjutnya':'Halaman sebelumnya'}: ${pTitle(to)}">${r?'':ic('left',20)}<span class="nb-t"><small>${r?'Selanjutnya':'Sebelumnya'}</small><b>${pTitle(to)}</b></span>${r?ic('right',20):''}</button>`:'<span class="nb-sp"></span>';
 const mid=me?`<div class="bot-mid"><small>${me.g.split(' · ')[0]} · ${me.k+1}/${me.items.length}</small><div class="dots" aria-label="Posisi halaman: ${me.k+1} dari ${me.items.length}">${me.items.map((_,j)=>`<i class="${j===me.k?'on':j<me.k?'past':''}"></i>`).join('')}</div></div>`:'<div class="bot-mid"></div>';
 return `<div class="bot-in">${nb(pv,0)}${mid}${nb(nx,1)}</div>`}
const initials=n=>String(n||'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';
/* Indikator progres materi berbentuk floating: tidak menempati area penyajian materi */
const FP=document.createElement('div');FP.id='fprog';FP.hidden=true;FP.setAttribute('role','status');FP.setAttribute('aria-live','polite');document.body.append(FP);
function fprog(label,total){const seen=new Set();
 const draw=()=>{const n=seen.size,done=n===total;FP.classList.toggle('done',done);FP.innerHTML=`<span class="fp-ico">${ic(done?'check':'target',16)}</span><span class="fp-t"><small>${label}</small><b>${n} / ${total}${done?' · selesai':''}</b><i class="fp-bar"><i style="width:${n/total*100}%"></i></i></span>`};
 FP.hidden=false;draw();
 return k=>{if(seen.has(k))return;seen.add(k);draw();FP.classList.remove('pulse');void FP.offsetWidth;FP.classList.add('pulse');if(seen.size===total)A.sfx('chime')}}
const fab=document.createElement('div');fab.id='fab';fab.hidden=true;
fab.innerHTML=`<div class="fab-scrim" hidden></div><nav class="fab-panel" id="fab-panel" aria-label="Panel navigasi" hidden></nav><button class="fab-btn" aria-expanded="false" aria-controls="fab-panel" aria-label="Buka menu navigasi">${ic('menu',24)}<span>Menu</span></button>`;
document.body.append(fab);
const fabBtn=$('.fab-btn',fab),fabPanel=$('.fab-panel',fab),fabScrim=$('.fab-scrim',fab);
function menuHTML(){const u=st.user||{},p=pct();
 return `<div class="fm-head"><span class="fm-av">${esc(initials(u.name))}</span><div class="fm-id"><b>${esc(u.name||'')}</b><small>${esc(u.email||'')}</small></div><button class="fm-close" aria-label="Tutup menu">${ic('close',20)}</button></div>
 <div class="fm-prog"><div><span>Progres aktivitas wajib</span><b>${p}%</b></div><div class="qbar"><i style="width:${p}%"></i></div><small>${nDone()} dari ${ACTS.length} aktivitas wajib selesai</small></div>
 <div class="fm-body">${NAV.map(([h,items])=>`<div class="fm-sec"><span class="fm-h">${h}</span>${items.map(([id,t,i,k])=>{const cur=st.cur===id,dn=k&&st.act[k],lock=id==='S29'&&!allDone();return `<button class="fm-item ${cur?'cur':''} ${dn?'done':''}" data-go="${id}" ${cur?'aria-current="page"':''}><span class="fm-i">${ic(i,17)}</span><span class="fm-t">${t}</span>${dn?`<span class="fm-s ok">${ic('check',14)}</span>`:lock?`<span class="fm-s">${ic('lock',14)}</span>`:''}</button>`}).join('')}</div>`).join('')}</div>
 <div class="fm-foot"><button class="fm-out" data-act="logout">${ic('user',15)} Ganti peserta</button><small>Progres tersimpan otomatis.</small></div>`}
/* Tombol Menu di kiri atas: disejajarkan di dalam top bar (atau pojok kiri atas bila tanpa top bar) */
function placeFab(){const t=$('#top .top'),b=$('.fab-btn',fab);document.body.classList.toggle('fab-in-top',!!t);
 if(t){t.style.paddingLeft='';const r=t.getBoundingClientRect(),bw=b.offsetWidth||110,bh=b.offsetHeight||46;fab.style.left=(r.left+8)+'px';fab.style.top=(r.top+(r.height-bh)/2)+'px';t.style.paddingLeft=(bw+18)+'px'}
 else{fab.style.left='14px';fab.style.top='14px'}}
addEventListener('resize',placeFab);if(document.fonts)document.fonts.ready.then(placeFab);
function openMenu(){fabPanel.innerHTML=menuHTML();fabPanel.hidden=false;fabScrim.hidden=false;fab.classList.add('open');fabBtn.setAttribute('aria-expanded','true');fabBtn.setAttribute('aria-label','Tutup menu navigasi');A.sfx('pop');
 $('.fm-close',fabPanel).onclick=closeMenu;const c=$('.fm-item.cur',fabPanel);if(c)c.scrollIntoView({block:'center'});setTimeout(()=>($('.fm-item.cur',fabPanel)||$('.fm-close',fabPanel)).focus({preventScroll:true}),30)}
function closeMenu(focusBtn){if(!fab.classList.contains('open'))return;fab.classList.remove('open');fabPanel.hidden=true;fabScrim.hidden=true;fabBtn.setAttribute('aria-expanded','false');fabBtn.setAttribute('aria-label','Buka menu navigasi');if(focusBtn)fabBtn.focus()}
fabBtn.onclick=()=>fab.classList.contains('open')?closeMenu(true):openMenu();
fabScrim.onclick=()=>closeMenu(true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fab.classList.contains('open'))closeMenu(true)});

let token=0;
function goTo(id){if(!S[id])id='S02';if(!st.user&&id!=='S01')id='S01';closeMenu();const v=$('#view'),old=st.cur;(v._cl||[]).forEach(f=>{try{f()}catch(e){}});v._cl=[];const my=++token;
 const swap=()=>{if(my!==token)return;const d=S[id]();st.cur=id;if(id!=='S01'){st.last=id;save()}document.body.dataset.scene=id;document.body.classList.toggle('bare',d.top===false);
  $('#top').innerHTML=d.top===false?'':topbar(d);const bot=$('#bot'),hb=d.bot!==false&&FLOW.includes(id);bot.innerHTML=hb?botbar(id):'';bot.hidden=!hb;document.body.classList.toggle('has-bot',hb);fab.hidden=id==='S01';FP.hidden=true;placeFab();
  v.innerHTML=`<div class="scene" data-id="${id}">${d.body}</div>`;scrollTo(0,0);
  v.classList.remove('out');void v.offsetWidth;v.classList.add('enter');d.init&&d.init($('.scene',v));window.PX.refresh(v);
  const f=$('[autofocus]',v);if(f)f.focus({preventScroll:true});else if(old)v.focus({preventScroll:true})};
 if(!old||RM){swap();return}v.classList.remove('enter');v.classList.add('out');setTimeout(swap,260)}
const S={};

/* ================= S01 · Landing Page + identitas peserta ================= */
const flt=(x,y,w,dep,html,dl=0,cls='')=>`<div class="lyr ${cls}" style="left:${x}%;top:${y}%;${w?`width:${w}%`:''}" data-depth="${dep}"><span class="fa" style="animation-delay:${dl}s">${html}</span></div>`;
S.S01=()=>{const u=st.user;return{top:false,body:`<section class="in-hero fit">
<div class="in-layers" aria-hidden="true">
 <span class="in-sun" data-depth="-12"></span><span class="in-orb a" data-depth="30"></span><span class="in-orb b" data-depth="-40"></span>
 <svg class="in-wave w1" data-depth="10" viewBox="0 0 1440 320" preserveAspectRatio="none"><path d="M0 200 C240 140 420 260 720 210 S1200 120 1440 180 V320 H0Z"/></svg>
 <svg class="in-wave w2" data-depth="22" viewBox="0 0 1440 320" preserveAspectRatio="none"><path d="M0 240 C300 190 520 300 820 250 S1260 190 1440 230 V320 H0Z"/></svg>
 <svg class="in-wave w3" data-depth="38" viewBox="0 0 1440 320" preserveAspectRatio="none"><path d="M0 280 C260 250 560 320 860 285 S1280 250 1440 275 V320 H0Z"/></svg>
</div>
<div class="in-tools"><div class="in-logos">${D.logos.length?D.logos.map(l=>`<img src="${l}" alt="Logo">`).join(''):`<span class="in-unj"><img src="assets/img/logo-unj.png" alt="Logo Universitas Negeri Jakarta"> Universitas Negeri Jakarta</span><span>S1 Teknologi Pendidikan</span>`}</div><button class="ib" id="inS" aria-label="Suara aktif, tekan untuk senyap" aria-pressed="false">${spk()}</button></div>
<div class="in-wrap">
 <div class="in-txt">
  <div class="in-logo"><img src="assets/img/logo-unj.png" alt="Logo MPI COPDES"></div>
  <span class="kicker dark">${D.short} · Multimedia Pembelajaran Interaktif</span>
  <h1>${D.title}</h1>
  <p class="in-sub">${ic('users',18)} ${D.sasaran}</p>
  <small class="in-foot">${D.teamLabel}</small>
 </div>
 <div class="in-side">
  <form class="idform" id="idf" novalidate>
   <span class="kick">${ic('user',14)} IDENTITAS PESERTA</span>
   <div class="fld"><label for="f-nama">Nama lengkap</label><input id="f-nama" name="nama" type="text" autocomplete="name" maxlength="60" placeholder="Contoh: Siti Rahmawati" value="${esc(u?u.name:'')}" aria-describedby="e-nama"><small class="ferr" id="e-nama" aria-live="polite"></small></div>
   <div class="fld"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="80" placeholder="nama@rumahsakit.co.id" value="${esc(u?u.email:'')}" aria-describedby="e-email"><small class="ferr" id="e-email" aria-live="polite"></small></div>
   <button class="btn big" type="submit">${u?'LANJUTKAN BELAJAR':'MASUK KE LMS'} ${ic('right',20)}</button>
   ${u?`<small class="muted">Progres Anda (${pct()}%) tersimpan di perangkat ini.</small>`:'<small class="muted">Nama digunakan pada dashboard dan sertifikat. Pastikan ejaannya benar.</small>'}
  </form>
 </div>
</div></section>`,
init(el){const f=$('#idf',el),n=$('#f-nama',el),m=$('#f-email',el);
 const vN=v=>{v=v.trim().replace(/\s+/g,' ');if(!v)return 'Nama lengkap wajib diisi.';if(v.length<3)return 'Nama lengkap minimal 3 karakter.';if(!/^[\p{L}][\p{L}.'\- ]*$/u.test(v))return 'Nama hanya boleh berisi huruf, spasi, titik, apostrof, atau tanda hubung.';return ''};
 const vE=v=>{v=v.trim();if(!v)return 'Email wajib diisi.';if(!/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/.test(v))return 'Format email belum benar. Contoh: nama@rumahsakit.co.id';return ''};
 const show=(inp,msg)=>{$('#e-'+inp.name,el).textContent=msg;inp.classList.toggle('invalid',!!msg);inp.setAttribute('aria-invalid',msg?'true':'false')};
 [[n,vN],[m,vE]].forEach(([inp,fn])=>{inp.addEventListener('blur',()=>{if(inp.value.trim())show(inp,fn(inp.value))});inp.addEventListener('input',()=>{if(inp.classList.contains('invalid'))show(inp,fn(inp.value))})});
 f.onsubmit=e=>{e.preventDefault();const a=vN(n.value),b=vE(m.value);show(n,a);show(m,b);if(a||b){(a?n:m).focus();A.sfx('buzz');return}
  const name=n.value.trim().replace(/\s+/g,' '),email=m.value.trim().toLowerCase();
  if(st.user&&st.user.email!==email){if(!confirm(`Email berbeda dengan peserta sebelumnya (${st.user.email}). Mulai sebagai peserta baru? Progres peserta sebelumnya di perangkat ini akan dihapus.`))return;Object.assign(st,fresh())}
  st.user={name,email,at:st.user?st.user.at:new Date().toISOString()};save();A.sfx('chime');A.music();goTo(st.last&&st.last!=='S01'?st.last:'S02')};
 $('#inS',el).onclick=e=>{const mu=A.toggle(),bt=e.currentTarget;bt.innerHTML=ic(mu?'mute':'spk');bt.setAttribute('aria-pressed',mu);bt.setAttribute('aria-label',mu?'Suara senyap, tekan untuk mengaktifkan':'Suara aktif, tekan untuk senyap');if(!mu)A.sfx('pop')}}}};

/* ================= S02 · Dashboard ================= */
S.S02=()=>{const u=st.user||{name:'',email:''},p=pct(),fin=!!st.act.final;
const side=(cls,go,icn,t,d,done,i)=>`<button class="hc ${cls} rv tilt" data-go="${go}" data-hover style="--i:${i}" aria-label="${t}: ${d}${done?' (selesai)':''}"><span class="m-shine" aria-hidden="true"></span>${done?`<span class="chk" aria-hidden="true">${ic('check',16)}</span>`:''}<span class="hc-ico">${ic(icn,26)}</span><b>${t}</b><small>${d}</small></button>`;
return{title:'Dashboard',body:hero({kicker:D.short,title:'Dashboard',desc:'Pilih kartu untuk melanjutkan belajar. Progres dihitung dari aktivitas wajib yang sudah Anda selesaikan.',icon:'grid',cls:'tall',
 aside:`<div class="hello"><div class="hello-top"><span class="hl-av">${esc(initials(u.name))}</span><div><small>Selamat belajar,</small><b>${esc(u.name)}</b><span>${esc(u.email)}</span></div></div><div class="hello-prog"><span class="hello-ring">${ring(p,100,84,8)}<b>${p}%</b></span><p><b>${nDone()} dari ${ACTS.length}</b> aktivitas wajib selesai</p></div><div class="aside-links"><button class="glass-btn" data-go="S25">${ic('book',16)} Rujukan</button><button class="glass-btn" data-go="S26">${ic('users',16)} Pengembang</button></div></div>`})
+wrap(`<div class="hub3">
 ${side('hc-a','S03','info','Petunjuk Navigasi','Cara Memakai Media &amp; Floating Menu',0,0)}
 <button class="hc hc-mat rv tilt" data-go="S04" data-hover style="--i:1" aria-label="Materi: mulai belajar, ${nMat()} dari 3 materi selesai"><span class="m-shine" aria-hidden="true"></span><span class="hc-ring">${ring(nMat(),3,96,9)}<b>${nMat()}/3</b></span><b class="hc-big">Materi</b><small>Copywriting · Desain Visual · Penerapan COPDES</small><span class="hc-start">${nMat()?'LANJUT':'START'}</span></button>
 ${side('hc-c','S30','chart','Hasil Belajar',`Progres ${p}% · Nilai Latihan · Sertifikat`,allDone(),2)}
 ${side('hc-b','S05','target','Tujuan Pembelajaran','Kompetensi Yang Akan Dicapai',0,3)}
 ${side('hc-d','S23','shapes','Sesi Praktik','Evaluasi Akhir · Desain Instagram Feed',fin,4)}
</div>`
+note(`${ic('menu',18)}<span>Gunakan <b>Floating Menu</b> di pojok kanan bawah untuk berpindah halaman kapan saja tanpa kehilangan progres.</span>`,'center'))}};

/* ================= S03 · Petunjuk Navigasi ================= */
const kFab=`<span class="kbd fabk">${ic('menu',13)} Menu</span>`,kL=`<span class="kbd">${ic('left',14)}</span>`,kR=`<span class="kbd nx">${ic('right',14)}</span>`;
S.S03=()=>({title:'Petunjuk Navigasi',body:hero({kicker:'PETUNJUK NAVIGASI',title:'Petunjuk Navigasi',desc:'Baca petunjuk berikut sebelum memulai pembelajaran mandiri.',icon:'info'})+wrap(`<div class="guide">${[
 ['menu',`Klik tombol ${kFab} (Floating Menu) di pojok kanan bawah untuk membuka panel navigasi. Anda dapat langsung berpindah ke halaman mana pun tanpa kembali ke Dashboard, dan progres tidak akan direset.`],
 ['grid','Dashboard menampilkan nama Anda, progres aktivitas wajib, dan pintasan ke setiap bagian.'],
 ['right',`<b>Pindah halaman</b> hanya lewat bilah bawah: ${kL} <b>Sebelumnya</b> dan ${kR} <b>Selanjutnya</b>. Nama halaman tujuan selalu tertulis di tombol, dan titik di tengah menunjukkan posisi Anda pada bagian tersebut.`],
 ['present','<b>Pindah slide</b> di dalam PPT memakai tombol <b>Slide</b> dan nomor slide di bawah layar presentasi. Tombol ini tidak mengubah halaman.'],
 ['refresh','<b>Flip card</b> bertanda “Balik kartu” dapat diklik untuk menampilkan penjelasan tambahan atau contoh.'],
 ['comment','Agen COPDES menemani Anda melalui dialog komik: memantik, menjelaskan, menguatkan, menjadi transisi, dan mengarahkan praktik.'],
 ['cards','Materi disajikan beragam: slide presentasi, video YouTube, flip card interaktif, dan contoh penerapan langsung.'],
 ['check','Aktivitas wajib: Latihan Materi 1 (10 soal dan praktik copywriting), Latihan Materi 2 (10 soal), serta Praktik Besar pada Evaluasi Akhir. Latihan soal tuntas jika skor ≥ 70.'],
 ['award','Progres dihitung dari aktivitas wajib yang selesai, bukan dari halaman yang dibuka. Sertifikat terbuka setelah progres mencapai 100%.'],
 ['phone','Progres tersimpan otomatis di browser perangkat ini. Gunakan browser dan perangkat yang sama untuk melanjutkan belajar.']
].map((g,i)=>`<div class="g-item rv" style="--i:${i}"><span class="g-ico">${ic(g[0],22)}</span><p>${g[1]}</p></div>`).join('')}</div>`),
});

/* ================= S04 · Daftar Materi ================= */
const MAT=[{n:1,t:'Copywriting',go:'S07',k:'m1',ic:'text',tag:'Latihan: 10 soal + praktik copywriting',fmt:'Slide · Video · Flip card',fic:'present'},{n:2,t:'Desain Visual',go:'S13',k:'m2',ic:'palette',tag:'Latihan: 10 soal pilihan ganda',fmt:'PPT Interaktif · Flip card',fic:'cards'},{n:3,t:'Penerapan COPDES',go:'S17',k:'m3',ic:'layers',tag:'Contoh penerapan langsung',fmt:'Studi Contoh',fic:'sparkle'}];
S.S04=()=>({title:'Materi',body:hero({kicker:'MATERI',title:'Materi',desc:'Pilih topik sesuai kebutuhan Anda. Tanda ✓ muncul setelah latihan wajib pada materi tersebut selesai.',icon:'layers',aside:`<div class="hub-mini"><span>${ring(nMat(),3,150,10)}</span><div><b>${nMat()}/3</b><small>selesai</small></div></div>`})+wrap(`<div class="mats">${MAT.map((m,i)=>`<button class="mat rv tilt ${matDone(m.k)?'done':''}" data-go="${m.go}" data-hover style="--i:${i}"><span class="mat-n">${m.n}</span>${matDone(m.k)?`<span class="stamp">${ic('check',20)}</span>`:''}<span class="mat-ico">${ic(m.ic,40)}</span><b>${m.t}</b><span class="mat-fmt">${ic(m.fic,15)} ${m.fmt}</span><small>${m.tag}</small><span class="mat-go">Mulai ${ic('right',16)}</span></button>`).join('')}</div>`),});

/* ================= S05 · Tujuan ================= */
S.S05=()=>({title:'Tujuan Pembelajaran',body:hero({kicker:'TUJUAN PEMBELAJARAN',title:'Tujuan Pembelajaran',icon:'target'})+wrap(`<div class="card goal rv"><span class="kick">TUJUAN UMUM</span><p class="goal-t">Setelah mengikuti pelatihan ini, peserta mampu mengolah informasi menjadi copywriting dan Instagram Feed yang informatif, menarik, dan mudah dipahami, sehingga mendukung peningkatan engagement unggahan rumah sakit.</p></div>
<div class="card rv" style="--i:1"><span class="kick">TUJUAN KHUSUS</span><ol class="goals">${['Menyusun copywriting dengan komponen dan formula yang tepat.','Menerapkan elemen dan prinsip dasar desain visual.','Mengintegrasikan copywriting dan desain visual pada Instagram Feed.'].map((t,i)=>`<li class="rv" style="--i:${i+2}"><span>${i+1}</span><p>${t}</p></li>`).join('')}</ol></div>`),
});

/* ================= S06 · Pemantik ================= */
S.S06=()=>({title:'Pemantik',body:hero({kicker:'PEMANTIK',title:'Sebelum mulai, coba ingat-ingat…',icon:'comment'})+wrap(comic('pemantik',['Pernahkah Anda melihat info kesehatan penting di Instagram, tapi di-<i>skip</i> begitu saja?','Apa sebenarnya yang membuat satu postingan dibaca sampai habis, sementara yang lain terlewat? Jawabannya ada pada <b>kata-kata</b> dan <b>desain</b> yang bekerja bersama.'],'laptop')+
`<div class="card pm-card rv"><div class="pm-scroll" aria-hidden="true"><div class="pm-track">${['bp','doctor','food','room','beach','bp','bp','doctor','food','room','beach','bp'].map((k,i)=>`<div class="pm-item">${post({head:i%2?'Info Layanan':'Tips Sehat',ill:k,cls:'mini'})}</div>`).join('')}</div></div></div>`+
comic('transisi',['Di pelatihan ini kita mulai dari <b>Copywriting</b>, lanjut ke <b>Desain Visual</b>, lalu menerapkan keduanya di <b>Instagram Feed</b>. Siap?'],'wave')),
});

/* ================= MATERI 1 · COPYWRITING ================= */
/* Komponen copywriting — satu sumber data untuk slide (definisi, fungsi, ciri, contoh pada poster).
   hc = warna bingkai sorotan pada poster (merah · kuning · oranye, sesuai PPT). */
const COMP=[
 {k:'h',t:'Headline',s:'Headline',hc:'#E5484D',def:'<b>Headline</b> adalah kalimat utama yang menarik perhatian dan menyampaikan inti pesan.',fn:'Menghentikan audiens yang sedang menggulir layar dan memberi tahu inti promo dalam sekali lihat.',ciri:['Singkat (± 3–10 kata)','Langsung ke pokok informasi','Mudah ditangkap sekilas'],ex:()=>upHead()},
 {k:'b',t:'Body Copy',s:'Body Copy',hc:'#F6C14A',def:'<b>Body Copy</b> adalah teks pendukung yang menjelaskan informasi, manfaat, atau pesan utama secara jelas.',fn:'Meyakinkan audiens dengan rincian manfaat dan syarat, sehingga mereka tidak perlu bertanya lagi.',ciri:['Memuat detail penting: apa, kapan, di mana, syarat, dan manfaat'],ex:()=>upBody()+upSnk()},
 {k:'c',t:'Call To Action <i>(CTA)</i>',s:'CTA',hc:'#F97316',def:'<b>Call To Action</b> adalah kalimat ajakan yang mengarahkan audiens melakukan tindakan tertentu.',fn:'Menutup pesan dengan langkah berikutnya yang jelas: apa yang perlu dilakukan audiens setelah membaca.',ciri:['Diawali kata kerja yang jelas','Singkat','Sesuai tindakan yang diharapkan'],ex:()=>upCta()}];
S.S07=()=>({title:'Copywriting',badge:'MATERI 1',body:hero({tile:1,kicker:'MATERI 1',title:'Copywriting',desc:'Pelajari cara mengolah informasi layanan rumah sakit menjadi pesan yang menarik perhatian, mudah dipahami, dan mendorong audiens bertindak.',icon:'text'})+wrap(
comic('pemantik',['Pernah membuat unggahan info layanan yang sudah lengkap, tapi sepi respons?','Sering kali bukan informasinya yang kurang, melainkan <b>cara menuliskannya</b>. Yuk, kenali dulu apa itu copywriting!'],'confused')+
secH(1,'Pengertian Copywriting')+`<div class="card def rv"><blockquote class="def-q"><b>Copywriting</b> adalah kegiatan menulis teks atau pesan persuasif yang bertujuan menarik perhatian audiens, menyampaikan informasi, membangun ketertarikan, dan mendorong audiens melakukan tindakan tertentu.</blockquote><div class="def-key"><span class="kick">KATA KUNCI</span><div class="pills"><span>Persuasif</span><span>Informatif</span><span>Membangun ketertarikan</span><span>Mendorong tindakan</span></div><p class="muted">Copywriting berfokus pada <b>pesan (kata-kata)</b>, bukan pada mempercantik desain, memilih warna, atau mengatur jadwal unggahan.</p></div></div>`+
secH(2,'Tujuan Copywriting','Pesan persuasif bekerja dalam empat arah. Klik setiap kartu untuk membalik dan melihat contohnya pada feed rumah sakit.')+`<div class="tiles4">${[['eye','Menarik perhatian','Membuat audiens berhenti menggulir layar.','Judul “Pemeriksaan Kesehatan Gratis” yang ditulis besar.'],['info','Menyampaikan informasi','Memberi tahu apa, kapan, di mana, dan bagaimana.','“20 Oktober 2026 · Aula Rumah Sakit.”'],['heart','Membangun ketertarikan','Menunjukkan manfaat yang relevan bagi audiens.','“Kenali kondisi tubuh lebih awal.”'],['tap','Mendorong tindakan','Mengarahkan audiens melakukan langkah berikutnya.','“Daftar Sekarang.”']].map((t,i)=>flip(`<span class="t4-ico">${ic(t[0],24)}</span><b>${t[1]}</b><p>${t[2]}</p>`,`<span class="kick">CONTOH PADA FEED</span><b>${t[1]}</b><p class="fb-q">${t[3]}</p><small>${['Ukuran besar dan posisi teratas membuat judul tertangkap dalam 1–2 detik.','Detail apa, kapan, dan di mana membuat audiens tidak perlu bertanya lagi.','Manfaat yang dirasakan audiens membuat pesan terasa relevan.','Kata kerja yang jelas memberi tahu audiens langkah berikutnya.'][i]}</small>`,`t4 rv" style="--i:${i}`)).join('')}</div>`+
comic('transisi',['Keempat tujuan itu diwujudkan oleh <b>tiga komponen copywriting</b>: headline, body copy, dan CTA.','Di halaman berikutnya kita bedah satu per satu, lengkap dengan contohnya pada poster nyata.'],'point')),
});

S.S08=()=>({title:'Komponen Copywriting',badge:'MATERI 1 · SLIDE',body:hero({tile:1,kicker:'MATERI 1 · COPYWRITING',title:'Komponen Copywriting',desc:'Setiap slide membahas satu komponen: pengertian, fungsi, ciri utama, dan contohnya langsung pada poster Radjak Hospital.',icon:'list'})+wrap(
comic('penjelasan',['Perhatikan bingkai berwarna pada poster di setiap slide. Bagian itulah yang menjalankan fungsi komponen tersebut.'],'board')+
deck('d8','Komponen Copywriting',[
 sl('Tiga komponen',`<div class="sl-split kc"><div class="kc-l"><h2 class="kc-title">KOMPONEN COPYWRITING</h2><p class="kc-sub">Terdapat 3 komponen copywriting dalam 1 poster yang tersedia di samping.</p><div class="kc-pills">${COMP.map((c,i)=>`<div style="--hc:${c.hc}"><span>${i+1}.</span><b>${c.t}</b></div>`).join('')}</div></div><div class="sl-poster poster-wrap">${posterUpgrade()}</div></div>`,'dark'),
 ...COMP.map((c,i)=>sl(c.s,`<div class="sl-split kc"><div class="kc-l"><div class="kc-tag"><small>Komponen ${i+1}</small><b>${c.t}</b></div><p class="kc-def">${c.def}</p><div class="kc-2"><div class="kc-box"><span class="kc-lab">Fungsi ${c.s}</span><p>${c.fn}</p></div><div class="kc-box"><span class="kc-lab">Ciri Utama ${c.s}</span><ul>${c.ciri.map(x=>`<li>${x}</li>`).join('')}</ul></div></div><div class="kc-ex" style="--hc:${c.hc}"><span class="kc-ex-l">Contoh <b>${c.s}</b><br>Pada Poster :</span><div class="kc-ex-v up">${c.ex()}</div></div></div><div class="sl-poster poster-wrap hl-${c.k}">${posterUpgrade()}</div></div>`,'dark'))
])+`<small class="muted center">Sumber gambar dicantumkan pada halaman Rujukan.</small>`+
comic('penguatan',['Ingat urutannya: <b>headline</b> menarik perhatian, <b>body copy</b> menjelaskan, <b>CTA</b> mengajak bertindak.'],'stand')),
init(el){initDeck(el,'d8')}});

/* Formula copywriting: [nama, kepanjangan, tahap [huruf, nama, penjelasan, tujuan], cocok untuk, warna tahap (opsional)] */
const AIDA_C=[['#E5484D','#FDEDED'],['#6D28D9','#F3EEFF'],['#D98A17','#FFF6E6'],['#1A9C78','#E7F7F1']];
const FORM=[['AIDA','Attention · Interest · Desire · Action',[
  ['A','Attention','Buka pesan dengan judul atau pertanyaan yang langsung terasa relevan bagi audiens.','Audiens berhenti menggulir dan mulai membaca.'],
  ['I','Interest','Sajikan informasi yang dibutuhkan audiens: apa, kapan, di mana, dan untuk siapa.','Audiens ingin tahu lebih lanjut.'],
  ['D','Desire','Tonjolkan manfaat yang dirasakan langsung oleh audiens.','Audiens merasa layanan ini penting bagi dirinya.'],
  ['A','Action','Tutup dengan ajakan yang spesifik beserta caranya.','Audiens tahu langkah yang harus dilakukan sekarang.']],'Promosi layanan atau program baru.',AIDA_C],
 ['PAS','Problem · Agitation · Solution',[
  ['P','Problem','Angkat keluhan atau masalah yang sering dialami audiens.','Audiens merasa “ini tentang saya”.'],
  ['A','Agitation','Jelaskan dampak atau risiko bila masalah dibiarkan.','Audiens sadar masalah perlu segera ditangani.'],
  ['S','Solution','Tawarkan layanan rumah sakit sebagai jalan keluar yang jelas.','Audiens tahu ke mana harus mencari bantuan.']],'Edukasi kesehatan yang berangkat dari keluhan audiens.'],
 ['BAB','Before · After · Bridge',[
  ['B','Before','Gambarkan kondisi atau kesulitan sebelum ada solusi.','Audiens mengenali situasi yang sedang dialami.'],
  ['A','After','Gambarkan kondisi yang lebih baik setelah masalah teratasi.','Audiens membayangkan hasil yang diinginkan.'],
  ['B','Bridge','Tunjukkan layanan sebagai jembatan menuju kondisi “after”.','Audiens tahu cara mencapai kondisi tersebut.']],'Menunjukkan perubahan atau manfaat sebuah layanan.']];
/* Contoh kalimat per tahap: [huruf, kalimat, mengapa tepat] */
const FX={AIDA:[['A','Cek Kesehatan Gratis Akhir Pekan Ini!','Kata “Gratis” dan tanda seru langsung menarik perhatian.'],['I','Pemeriksaan tekanan darah, gula darah, dan kolesterol oleh tim dokter Rumah Sakit Kita, Sabtu 7 November 2026 di Aula Rumah Sakit.','Memuat jenis pemeriksaan, pelaksana, waktu, dan tempat.'],['D','Kenali kondisi tubuh lebih awal agar risiko penyakit dapat dicegah sejak dini.','Menonjolkan manfaat: risiko penyakit bisa dicegah lebih awal.'],['A','Daftar melalui WhatsApp resmi rumah sakit.','Diawali kata kerja “Daftar” dan menyebut caranya.']],
 PAS:[['P','Sering sakit kepala dan tengkuk terasa berat?','Pertanyaan menyebut keluhan yang sering dialami audiens.'],['A','Hati-hati, keluhan ini bisa menjadi tanda tekanan darah tinggi yang sering tidak disadari dan berisiko memicu stroke.','Menegaskan risiko serius agar audiens tidak menunda.'],['S','Periksa tekanan darah Anda secara rutin di Poliklinik Penyakit Dalam Rumah Sakit Kita, Senin–Sabtu pukul 08.00–14.00.','Menyebut layanan, lokasi, hari, dan jam sebagai jalan keluar.']],
 BAB:[['B','Dulu, pasien harus antre sejak subuh untuk mendapatkan nomor antrean.','Menggambarkan kesulitan yang pernah dirasakan pasien.'],['A','Kini, nomor antrean bisa didapat dari rumah dan Anda cukup datang sesuai jadwal.','Menunjukkan kondisi yang lebih mudah setelah ada layanan.'],['B','Gunakan layanan pendaftaran online Rumah Sakit Kita melalui aplikasi resmi.','Menyebut layanan pendaftaran online sebagai caranya.']]};
const stageVars=(f,i)=>f[4]?`;--tc:${f[4][i][0]};--tb:${f[4][i][1]}`:'';
S.S09=()=>({title:'Formula Copywriting',badge:'MATERI 1 · VIDEO & SLIDE',body:hero({tile:1,kicker:'MATERI 1 · COPYWRITING',title:'Formula Copywriting',desc:'Tonton video, lalu pelajari formula AIDA, PAS, dan BAB: tujuan setiap tahap dan contoh kalimatnya.',icon:'layers'})+wrap(
comic('transisi',['Komponen sudah dikenal. Sekarang kita butuh <b>kerangka</b> agar pesan tersusun runtut.','Tonton video singkat ini dulu, lalu pelajari slide formulanya di bawah.'],'laptop')+
ytBox(D.videos.m1)+
deck('d9','Formula Copywriting',[
 sl('Pengertian',`<div class="sl-col"><span class="sl-k">FORMULA COPYWRITING</span><blockquote class="sl-quote">Formula copywriting merupakan <b>kerangka penulisan</b> yang digunakan untuk menyusun pesan secara terstruktur agar mampu menarik perhatian audiens, membangun ketertarikan, dan mendorong tindakan.</blockquote><div class="sl-mini3">${[['list','Pesan runtut','Urutan informasi jelas dari awal sampai ajakan.'],['eye','Mudah dipahami','Audiens menangkap inti pesan dalam sekali baca.'],['tap','Mendorong tindakan','Setiap formula selalu berakhir pada ajakan.']].map(m=>`<div><span>${ic(m[0],18)}</span><b>${m[1]}</b><small>${m[2]}</small></div>`).join('')}</div><div class="sl-chips">${FORM.map(f=>`<span>${f[0]}</span>`).join('')}</div></div><div class="sl-art">${char('board')}</div>`,'dark'),
 sl('Memilih formula',`<div class="sl-col"><span class="sl-k">MEMILIH FORMULA</span><h3>Pilih formula sesuai tujuan pesan</h3><p class="sl-p">Klik kartu untuk melihat pertanyaan pemandu dan tahapannya. Detail setiap formula ada di slide berikutnya.</p><div class="sl-flips">${FORM.map((f,i)=>flip(`<span class="fl-big">${f[0]}</span><b>${f[3]}</b>`,`<span class="kick">${f[1]}</span><p>${['Apakah Anda mempromosikan layanan atau program baru?','Apakah pesan berangkat dari keluhan audiens?','Apakah Anda ingin menunjukkan perubahan sebelum dan sesudah?'][i]}</p><small>Tahapan: ${f[2].map(l=>l[1]).join(' → ')}</small>`,`sfl" style="--i:${i}`)).join('')}</div></div>`),
 ...FORM.map(f=>sl(f[0],`<div class="sl-col"><span class="sl-k">FORMULA ${f[0]} · ${f[1]}</span><p class="sl-p"><b>Cocok untuk:</b> ${f[3]} Klik setiap kartu untuk melihat contoh kalimatnya.</p><div class="sl-stages">${f[2].map((l,i)=>flip(`<span class="stg-l">${l[0]}</span><b>${l[1]}</b><p>${l[2]}</p><span class="stg-t"><small>TUJUAN</small>${l[3]}</span>`,`<span class="kick">CONTOH · ${l[1].toUpperCase()}</span><p class="fb-q">“${FX[f[0]][i][1]}”</p><small>${ic('check',12)} ${FX[f[0]][i][2]}</small>`,`stg" style="--i:${i}${stageVars(f,i)}`)).join('')}</div><div class="sl-ex lite"><small>CAPTION UTUH ${f[0]}</small><span>“${FX[f[0]].map(x=>x[1]).join(' ')}”</span></div></div>`))
],'PPT Formula')+
comic('penguatan',['Ketiga formula sama-sama berakhir pada <b>ajakan bertindak</b>. Yang berbeda adalah cara membuka pesannya.'],'stand')),
init(el){initYT(el);initDeck(el,'d9')}});

/* Penerapan AIDA pada poster Waspada Abu Vulkanik.
   Warna tiap tahap = warna bingkai & badge huruf pada poster (AIDA_C). */
const AIDA_P=[
 {p:'a1',L:'A',n:'Attention',bag:'Judul utama di bagian atas',q:'STAY SAFE! WASPADA ABU VULKANIK',why:'Label “STAY SAFE!” berwarna merah, judul berukuran paling besar, dan tanda seru membuat audiens langsung sadar ada bahaya yang perlu diperhatikan.',goal:'Menghentikan audiens yang sedang menggulir layar.'},
 {p:'i',L:'I',n:'Interest',bag:'Kotak tips di bawah ilustrasi',q:'TIPS UNTUK MENJAGA DIRI: batasi aktivitas di luar rumah, gunakan masker N95/KN95, gunakan kacamata pelindung, tutup pintu, jendela, dan celah.',why:'Poster menyajikan langkah praktis yang memang dibutuhkan warga saat hujan abu, sehingga audiens terdorong membaca sampai selesai.',goal:'Membuat audiens ingin tahu dan terus membaca.'},
 {p:'d',L:'D',n:'Desire',bag:'Subjudul tepat di bawah judul',q:'Lindungi Pernapasan, Mata, dan Lingkungan Anda',why:'Kalimat ini menonjolkan manfaat yang dirasakan langsung, yaitu tubuh dan lingkungan terlindungi, sehingga audiens ingin menerapkan tipsnya.',goal:'Menumbuhkan keinginan untuk melindungi diri.'},
 {p:'a2',L:'A',n:'Action',bag:'Tombol hijau di bagian bawah',q:'Informasi dan layanan kesehatan, hubungi Radjak Hospital terdekat.',why:'Kata kerja “hubungi” memberi langkah yang jelas, terutama bagi audiens yang mengalami sesak napas, nyeri dada, batuk terus-menerus, atau iritasi mata.',goal:'Mengarahkan audiens pada tindakan nyata.'}];
S.S10=()=>({title:'Penerapan AIDA',badge:'MATERI 1 · PENERAPAN',body:hero({tile:1,kicker:'MATERI 1 · COPYWRITING',title:'Penerapan Formula AIDA pada Poster',desc:'Lihat bagaimana setiap tahap AIDA muncul sebagai kalimat nyata pada poster feed Instagram Radjak Hospital.',icon:'chart'})+wrap(
comic('penjelasan',['Di slide sebelumnya Anda sudah mengenal empat tahap AIDA.','Sekarang cocokkan setiap tahap dengan kalimatnya pada poster. <b>Warna kartu sama dengan warna bingkai pada poster</b>. Klik kartu untuk membaliknya.'],'board')+
secH('✓','Penerapan AIDA pada poster','Feed Instagram Radjak Hospital: Waspada Abu Vulkanik.')+
`<div class="two rev aida-ap"><div class="feed-col rv"><div class="poster-wrap aida-map f-a1" id="pw10">${posterAbu()}</div><div class="aida-leg">${AIDA_P.map((a,i)=>`<span style="--tc:${AIDA_C[i][0]}"><i>${a.L}</i>${a.n}</span>`).join('')}</div><small class="muted center">Sumber gambar dicantumkan pada halaman Rujukan.</small></div>
<div class="apf-list">${AIDA_P.map((a,i)=>flip(`<span class="stg-l">${a.L}</span><span class="apf-c"><span class="kick">TAHAP ${i+1} · ${a.n.toUpperCase()}</span><span class="fb-q">“${a.q}”</span><small>${ic('eye',12)} Letak pada poster: ${a.bag}</small></span>`,`<span class="kick">MENGAPA TERMASUK ${a.n.toUpperCase()}?</span><p>${a.why}</p><small><b>Tujuan tahap:</b> ${a.goal}</small>`,`apf rv" data-p="${a.p}" style="--i:${i};--tc:${AIDA_C[i][0]};--tb:${AIDA_C[i][1]}`)).join('')}</div></div>`+
note(`${ic('info',18)}<span>Urutan letak pada poster tidak harus sama dengan urutan AIDA. Di poster ini, <b>Desire</b> justru berada tepat di bawah judul. Yang penting, keempat tahap hadir dan saling mendukung.</span>`)+
comic('arahan',['Sudah paham AIDA? Saatnya menguji pemahaman Materi 1 lewat 10 soal pilihan ganda.'],'point')),
init(el){const pw=$('#pw10',el);$$('.apf',el).forEach(b=>b.addEventListener('click',()=>{pw.className='poster-wrap aida-map f-'+b.dataset.p}))}});

const Q1=[
 ['Pilih definisi yang paling tepat tentang copywriting.',['Menulis teks untuk mempercantik desain unggahan.','Kegiatan menulis pesan persuasif untuk menarik perhatian, menyampaikan informasi, membangun ketertarikan, dan mendorong tindakan.','Memilih warna dan jenis huruf untuk unggahan.','Menyusun jadwal unggahan Instagram.'],1,'Copywriting berfokus pada pesan persuasif, bukan pada desain atau jadwal unggahan.'],
 ['Berikut yang BUKAN termasuk tujuan copywriting adalah ….',['Menarik perhatian audiens','Menyampaikan informasi','Mendorong audiens bertindak','Mengatur tata letak gambar'],3,'Mengatur tata letak termasuk ranah desain visual, bukan tujuan copywriting.'],
 ['Kalimat “Daftar Sekarang” pada sebuah feed termasuk komponen ….',['Headline','Body copy','Call to Action (CTA)','Caption pendukung'],2,'“Daftar Sekarang” adalah ajakan bertindak, sehingga termasuk CTA.'],
 ['Fungsi utama headline adalah ….',['Menjelaskan syarat dan ketentuan secara rinci','Menarik perhatian dan menyampaikan inti pesan','Menampilkan nomor kontak rumah sakit','Mengajak audiens membagikan unggahan'],1,'Headline adalah kalimat utama yang menarik perhatian dan menyampaikan inti pesan.'],
 ['Informasi “20 Oktober 2026 · Aula Rumah Sakit. Daftar paling lambat 18 Oktober” paling tepat ditempatkan sebagai ….',['Headline','Body copy','CTA','Logo'],1,'Tanggal, lokasi, dan batas pendaftaran adalah informasi pendukung, yaitu body copy.'],
 ['Kepanjangan formula AIDA yang benar adalah ….',['Attention, Interest, Desire, Action','Action, Interest, Desire, Attention','Aim, Idea, Design, Action','Attention, Idea, Decision, Action'],0,'AIDA = Attention, Interest, Desire, Action, dari menarik perhatian hingga tindakan.'],
 ['Kepanjangan formula PAS adalah ….',['Problem, Agitation, Solution','Promise, Action, Solution','Problem, Attention, Selling','Purpose, Agitation, Story'],0,'PAS = Problem, Agitation, Solution.'],
 ['Kalimat “Dulu, pasien harus antre sejak subuh untuk mendapatkan nomor antrean” dalam formula BAB termasuk tahap ….',['Before','After','Bridge','Action'],0,'Kalimat tersebut menggambarkan kondisi sebelum ada solusi, yaitu tahap Before.'],
 ['Kalimat “Periksa jadwal lengkap melalui kanal resmi rumah sakit.” dalam formula AIDA termasuk tahap ….',['Attention','Interest','Desire','Action'],3,'Kalimat itu mengarahkan audiens melakukan tindakan, yaitu tahap Action.'],
 ['Pada poster Waspada Abu Vulkanik, kalimat “Lindungi Pernapasan, Mata, dan Lingkungan Anda” menjalankan tahap ….',['Attention','Interest','Desire','Action'],2,'Kalimat itu menunjukkan manfaat yang diperoleh, sehingga menumbuhkan keinginan (Desire).']];
S.S11=()=>({title:'Latihan Materi 1',badge:'MATERI 1 · WAJIB',body:hero({tile:1,kicker:'LATIHAN MATERI 1 · WAJIB',title:'10 Soal Pilihan Ganda',desc:'Uji pemahaman Anda tentang pengertian, tujuan, komponen, dan formula copywriting.',icon:'quiz'})+wrap(
comic('arahan',['Kerjakan dengan tenang. Setiap jawaban langsung diberi pembahasan, dan Anda boleh mengulang sampai tuntas.'],'board')+`<div class="card quizc rv" id="qz1"></div>`),
init(el){initQuiz(el,'qz1',Q1,'m1q',['Lanjut ke Praktik Copywriting','S12','S07'])}});

const CASE={title:'Layanan Vaksinasi Influenza Dewasa',req:'Unit Humas meminta Anda menulis copy untuk feed Instagram yang mengajak audiens mendaftar vaksinasi influenza.',info:[['Layanan','Vaksinasi influenza untuk dewasa (usia 18 tahun ke atas)'],['Waktu','1–30 November 2026, Senin–Sabtu, 08.00–14.00 WIB'],['Tempat','Poliklinik Vaksinasi, Gedung A Lantai 1, Rumah Sakit Kita'],['Biaya','Rp185.000, sudah termasuk konsultasi dokter'],['Pendaftaran','WhatsApp resmi rumah sakit atau aplikasi pendaftaran online'],['Sasaran','Karyawan kantor, lansia, dan pendamping pasien'],['Masalah audiens','Musim hujan, kasus flu meningkat, banyak yang absen kerja karena sakit']]};
const GUIDE={AIDA:'<b>AIDA:</b> Headline = Attention · Body copy = Interest + Desire (informasi & manfaat) · CTA = Action.',PAS:'<b>PAS:</b> Headline = Problem · Body copy = Agitation + Solution (layanan vaksinasi) · CTA = ajakan bertindak.',BAB:'<b>BAB:</b> Headline = Before/After · Body copy = Bridge (layanan vaksinasi beserta detailnya) · CTA = ajakan bertindak.'};
const MODEL={AIDA:['Musim Hujan, Jangan Biarkan Flu Menghentikan Aktivitas!','Lindungi diri dengan vaksin influenza di Poliklinik Vaksinasi, Gedung A Lantai 1, Rumah Sakit Kita. Tersedia 1–30 November 2026, Senin–Sabtu pukul 08.00–14.00 WIB. Cukup Rp185.000, sudah termasuk konsultasi dokter, agar Anda tetap sehat dan produktif.','Daftar via WhatsApp Sekarang'],
 PAS:['Sering Absen Kerja karena Flu?','Saat musim hujan, flu mudah menular dan bisa membuat Anda absen berhari-hari. Cegah sejak dini dengan vaksinasi influenza di Poliklinik Vaksinasi, Gedung A Lantai 1, Rumah Sakit Kita, 1–30 November 2026 pukul 08.00–14.00 WIB.','Daftar Vaksinasi Sekarang'],
 BAB:['Dari Mudah Tertular Flu, Kini Lebih Terlindungi','Musim hujan tidak perlu lagi membuat Anda khawatir. Vaksinasi influenza di Rumah Sakit Kita membantu tubuh lebih siap menghadapi flu. Datang ke Poliklinik Vaksinasi, Gedung A Lantai 1, 1–30 November 2026, pukul 08.00–14.00 WIB.','Jadwalkan Vaksinasi Anda']};
const VERB=/^(ayo|yuk|mari|segera|daftar|daftarkan|hubungi|kunjungi|cek|jadwalkan|pesan|lindungi|datang|datangi|klik|buka|periksa|periksakan|dapatkan|ikuti|vaksin|konsultasikan|amankan|kirim|chat|reservasi|booking)/i;

/* ---------- Validasi tanggal & jam terhadap ketentuan studi kasus ---------- */
const RULE={d0:new Date(2026,10,1),d1:new Date(2026,10,30),range:'1–30 November 2026',t0:8*60,t1:14*60,jam:'08.00–14.00 WIB',biaya:185000};
const BLN={januari:0,jan:0,februari:1,feb:1,maret:2,mar:2,april:3,apr:3,mei:4,juni:5,jun:5,juli:6,jul:6,agustus:7,agu:7,agt:7,ags:7,september:8,sep:8,sept:8,oktober:9,okt:9,november:10,nov:10,nopember:10,desember:11,des:11};
const BLN_RE='(januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|nopember|desember|jan|feb|mar|apr|jun|jul|agu|agt|ags|sept?|okt|nov|des)';
const fmtD=d=>d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
/* Mengembalikan setiap tanggal yang ditulis peserta beserta status validasinya */
function scanDates(text){let s=' '+String(text||'')+' ';const out=[];
 const mk=(dd,mm,yy,raw)=>{const y=yy?(+yy<100?2000+ +yy:+yy):2026,d=new Date(y,mm,+dd);
  if(mm<0||mm>11||d.getMonth()!==mm||d.getDate()!==+dd)return {raw,ok:false,why:`“${raw.trim()}” bukan tanggal yang valid di kalender.`};
  if(yy&&y!==2026)return {raw,ok:false,d,why:`Tahun ${y} tidak sesuai; layanan berlangsung pada tahun 2026.`};
  if(d<RULE.d0||d>RULE.d1)return {raw,ok:false,d,why:`${fmtD(d)} berada di luar jadwal layanan (${RULE.range}).`};
  return {raw,ok:true,d}};
 /* rentang dalam satu bulan: "1–30 November 2026", "3 s.d. 7 Nov" */
 s=s.replace(new RegExp(`\\b(\\d{1,2})\\s*(?:[–—-]|s\\.?\\s?d\\.?|sampai(?: dengan)?|hingga)\\s*(\\d{1,2})\\s+${BLN_RE}\\b(?:\\s+(\\d{4}))?`,'gi'),(m,a,b,mo,yy)=>{const M=BLN[mo.toLowerCase()],x=mk(a,M,yy,m),z=mk(b,M,yy,m);
  if(!x.ok)out.push(x);else if(!z.ok)out.push(z);else if(x.d>z.d)out.push({raw:m,ok:false,why:`Rentang “${m.trim()}” terbalik: tanggal awal lebih besar dari tanggal akhir.`});else out.push({raw:m,ok:true,d:x.d});return ' '});
 /* tanggal tunggal: "7 November 2026", "Sabtu, 7 Nov" */
 s=s.replace(new RegExp(`\\b(\\d{1,2})\\s+${BLN_RE}\\b(?:\\s+(\\d{4}))?`,'gi'),(m,a,mo,yy)=>{out.push(mk(a,BLN[mo.toLowerCase()],yy,m));return ' '});
 /* format angka: "07/11/2026", "7-11-26" */
 s=s.replace(/\b(\d{1,2})[\/-](\d{1,2})[\/-](\d{2,4})\b/g,(m,a,b,yy)=>{out.push(mk(a,+b-1,yy,m));return ' '});
 return {dates:out,rest:s}}
/* Jam ditulis "08.00", "8:30", "pukul 9" */
function scanTimes(text){const out=[];String(text||'').replace(/(?:\b(?:pukul|jam)\s+(\d{1,2})(?:[.:](\d{2}))?\b)|(?:\b(\d{1,2})[.:](\d{2})\b(?![.:]\d))/gi,(m,h1,m1,h2,m2)=>{const h=+(h1??h2),mi=+(m1??m2??0),raw=m.trim();
  if(h>23||mi>59)out.push({raw,ok:false,why:`“${raw}” bukan penulisan jam yang valid.`});
  else{const t=h*60+mi;out.push(t<RULE.t0||t>RULE.t1?{raw,ok:false,why:`“${raw}” di luar jam layanan (${RULE.jam}).`}:{raw,ok:true})}return m});return out}

/* ---------- Analisis body copy: kelengkapan, ketepatan, kejelasan, relevansi ---------- */
const TOPIC=/vaksin|influenza|flu|sehat|sakit|daftar|poli|gedung|lantai|november|wib|pukul|rp|biaya|lindung|cegah|imun|kebal|tubuh|dokter|konsultasi|musim|hujan|kerja|aktivitas|whats|wa\b|aplikasi|online|rumah sakit|tertular|menular|keluarga|lansia|karyawan/i;
function analyzeBody(raw,f){const b=String(raw||'').trim(),L=b.toLowerCase(),R=[];const add=(g,t,s,m,req=1)=>R.push({g,t,s,m,req});
 const n=wc(b),sents=b.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(x=>wc(x)>0);
 /* 1. Kelengkapan & ketepatan informasi terhadap brief */
 const G1='Kelengkapan & ketepatan informasi';
 add(G1,'Menyebut layanan',/vaksin\w*\s+(influenza|flu)|vaksin flu|influenza/i.test(b)?'ok':'bad',/vaksin\w*\s+(influenza|flu)|vaksin flu|influenza/i.test(b)?'Layanan vaksinasi influenza disebut dengan jelas.':'Sebutkan layanannya secara spesifik: “vaksinasi influenza”.');
 const sd=scanDates(b),badD=sd.dates.filter(x=>!x.ok),okD=sd.dates.filter(x=>x.ok);
 add(G1,'Tanggal sesuai jadwal',badD.length?'bad':okD.length?'ok':'bad',badD.length?badD[0].why:okD.length?`Tanggal sesuai jadwal layanan (${RULE.range}).`:`Cantumkan tanggal layanan, misalnya “${RULE.range}”.`);
 const tm=scanTimes(sd.rest),badT=tm.filter(x=>!x.ok);
 add(G1,'Jam layanan',badT.length?'bad':tm.length?'ok':'warn',badT.length?badT[0].why:tm.length?`Jam sesuai ketentuan (${RULE.jam}).`:`Saran: tambahkan jam layanan (${RULE.jam}) agar audiens tahu kapan bisa datang.`,badT.length?1:0);
 const placeOK=/poliklinik vaksinasi|gedung\s*a\b|lantai\s*1\b|lt\.?\s*1\b/i.test(b),placeBad=/gedung\s*[b-z]\b|lantai\s*[2-9]\b|lt\.?\s*[2-9]\b/i.test(b);
 add(G1,'Tempat spesifik & tepat',placeBad?'bad':placeOK?'ok':'bad',placeBad?'Lokasi tidak sesuai brief. Layanan ada di Poliklinik Vaksinasi, Gedung A Lantai 1.':placeOK?'Lokasi spesifik sesuai brief.':/rumah sakit/i.test(b)?'“Rumah sakit” saja terlalu umum. Sebutkan Poliklinik Vaksinasi, Gedung A Lantai 1.':'Cantumkan tempat layanan: Poliklinik Vaksinasi, Gedung A Lantai 1.');
 const rp=[...b.matchAll(/rp\.?\s?([\d.,]+)/gi)].map(m=>+m[1].replace(/[.,](?=\d{3}\b)/g,'').replace(/[.,].*$/,'')),free=/gratis|tanpa biaya|cuma-cuma|free/i.test(b);
 if(free||rp.some(v=>v!==RULE.biaya))add(G1,'Biaya sesuai brief','bad',free?'Brief menyebut biaya Rp185.000, bukan gratis.':`Biaya Rp${rp.find(v=>v!==RULE.biaya).toLocaleString('id-ID')} tidak sesuai brief (Rp185.000).`);
 else add(G1,'Biaya sesuai brief',rp.length?'ok':'warn',rp.length?'Biaya Rp185.000 sesuai brief.':'Saran: cantumkan biaya Rp185.000 (sudah termasuk konsultasi dokter).',0);
 if(/\banak|balita|bayi|remaja\b/i.test(b)&&!/dewasa/i.test(b))add(G1,'Sasaran sesuai brief','bad','Layanan ini untuk dewasa (18 tahun ke atas), bukan anak-anak.');
 add(G1,'Cara mendaftar',/whats ?app|\bwa\b|aplikasi|online|daring|pendaftaran/i.test(b)?'ok':'warn',/whats ?app|\bwa\b|aplikasi|online|daring|pendaftaran/i.test(b)?'Cara mendaftar disebutkan.':'Saran: sebutkan cara mendaftar (WhatsApp resmi atau aplikasi online).',0);
 /* 2. Kejelasan */
 const G2='Kejelasan';
 add(G2,'Panjang body copy',n<15?'bad':n>60?'warn':'ok',n<15?`Baru ${n} kata. Body copy minimal 15 kata agar informasinya lengkap.`:n>60?`${n} kata terlalu panjang untuk feed. Ringkas menjadi 15–60 kata.`:`${n} kata, pas untuk feed (15–60 kata).`,n<15?1:0);
 const longS=sents.reduce((a,x)=>wc(x)>wc(a)?x:a,'');
 add(G2,'Panjang kalimat',wc(longS)>30?'warn':'ok',wc(longS)>30?`Ada kalimat ${wc(longS)} kata. Pecah menjadi kalimat yang lebih pendek (maksimal ±25 kata).`:'Setiap kalimat cukup ringkas dan mudah dibaca.',0);
 const vague=L.match(/\b(dll|dsb|dan lain-lain|dan sebagainya|segera hadir|info lebih lanjut|selengkapnya)\b/);
 add(G2,'Informasi tidak samar',vague?'warn':'ok',vague?`Hindari kata samar “${vague[0]}”. Tulis informasinya secara langsung.`:'Tidak ada kata samar seperti “dll” atau “info lebih lanjut”.',0);
 const caps=b.split(/\s+/).filter(w=>w.length>3&&w===w.toUpperCase()&&/[A-Z]/.test(w)).length;
 if(caps>3)add(G2,'Penulisan huruf','warn',`${caps} kata ditulis kapital semua. Huruf kapital penuh di body copy terkesan berteriak dan sulit dibaca.`,0);
 /* 3. Relevansi dengan tujuan pesan & formula */
 const G3='Relevansi dengan tujuan pesan';
 const benefit=/lindung|cegah|kebal|imun|sehat|produktif|terhindar|tidak (mudah )?(sakit|tertular)|aman|tetap (bugar|beraktivitas|bekerja)|siap/i.test(b);
 add(G3,'Menunjukkan manfaat',benefit?'ok':'bad',benefit?'Manfaat vaksinasi bagi audiens terlihat jelas.':'Tunjukkan manfaatnya bagi audiens, misalnya “tetap sehat dan produktif di musim hujan”.');
 add(G3,'Relevan dengan audiens',/musim hujan|flu (meningkat|menular|mudah)|absen|kerja|karyawan|lansia|pendamping|aktivitas|keluarga/i.test(b)?'ok':'warn',/musim hujan|flu (meningkat|menular|mudah)|absen|kerja|karyawan|lansia|pendamping|aktivitas|keluarga/i.test(b)?'Pesan dikaitkan dengan kondisi atau kebutuhan audiens.':'Saran: kaitkan dengan masalah audiens di brief (musim hujan, flu meningkat, absen kerja).',0);
 if(f){const fit={AIDA:[benefit,'AIDA: body copy memuat informasi (Interest) dan manfaat (Desire).','AIDA: body copy perlu memuat manfaat (Desire), bukan hanya informasi.'],
  PAS:[/sering|risiko|bahaya|menular|tertular|absen|hati-hati|dampak|bisa membuat|mengganggu/i.test(b)&&/vaksin/i.test(b),'PAS: body copy menegaskan dampak masalah (Agitation) lalu menawarkan vaksinasi (Solution).','PAS: tegaskan dampak masalah (Agitation) lalu tawarkan vaksinasi sebagai solusinya.'],
  BAB:[/dulu|sebelum|kini|sekarang|tidak perlu lagi|tak perlu lagi|menjadi|lebih (siap|terlindungi|tenang)/i.test(b),'BAB: body copy menunjukkan perubahan kondisi dan layanan sebagai jembatannya (Bridge).','BAB: tunjukkan perubahan kondisi (sebelum → sesudah) dan vaksinasi sebagai jembatannya.']}[f];
  add(G3,`Sesuai formula ${f}`,fit[0]?'ok':'bad',fit[0]?fit[1]:fit[2])}
 const off=sents.filter(x=>wc(x)>=4&&!TOPIC.test(x));
 add(G3,'Setiap kalimat relevan',off.length?'warn':'ok',off.length?`Kalimat “${off[0].slice(0,70)}${off[0].length>70?'…':''}” tidak berkaitan dengan vaksinasi. Hapus atau ganti.`:'Semua kalimat mendukung tujuan: mengajak audiens mendaftar vaksinasi.',0);
 return R}
const anaHTML=R=>{const groups=[...new Set(R.map(r=>r.g))],req=R.filter(r=>r.req),okReq=req.filter(r=>r.s==='ok').length,warn=R.filter(r=>r.s==='warn').length;
 return `<div class="ana-sum"><span class="${okReq===req.length?'ok':''}">${ic(okReq===req.length?'check':'info',15)} Indikator wajib ${okReq}/${req.length}</span>${warn?`<span class="warn">${ic('bulb',15)} ${warn} saran perbaikan</span>`:''}</div>${groups.map(g=>`<div class="ana-g"><b>${g}</b><ul>${R.filter(r=>r.g===g).map(r=>`<li class="${r.s}">${ic(r.s==='ok'?'check':r.s==='warn'?'bulb':'close',14)}<span><b>${r.t}${r.req?'':' <em>(saran)</em>'}</b>${r.m}</span></li>`).join('')}</ul></div>`).join('')}`};

S.S12=()=>({title:'Praktik Copywriting',badge:'MATERI 1 · WAJIB',body:hero({tile:1,kicker:'LATIHAN MATERI 1 · PRAKTIK',title:'Praktik Copywriting',desc:'Tulis headline, body copy, dan CTA untuk studi kasus rumah sakit. Pratinjau feed dan analisis berubah langsung saat Anda mengetik.',icon:'edit'})+wrap(
comic('arahan',['Baca studi kasusnya, pilih satu formula, lalu tulis copy Anda sendiri.','<b>Analisis body copy</b> memeriksa kelengkapan, ketepatan isi terhadap brief, kejelasan, dan relevansi. Semua indikator wajib harus hijau sebelum disimpan.'],'board')+
`<div class="card case rv"><span class="kick">${ic('doc',14)} STUDI KASUS · ${CASE.title.toUpperCase()}</span><p>${CASE.req}</p><dl class="case-dl">${CASE.info.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div>
<div class="two pr-grid"><div class="card pr rv" id="pr"><div class="fld"><span class="fld-l">1. Pilih formula</span><div class="seg" role="radiogroup" aria-label="Formula">${['AIDA','PAS','BAB'].map(f=>`<button type="button" class="seg-b" data-f="${f}" role="radio" aria-checked="false">${f}</button>`).join('')}</div><small class="muted" id="pr-guide">Pilih formula untuk melihat panduan penulisan.</small></div>
<div class="fld"><label for="pr-h">2. Headline <em class="cnt" id="cn-h"></em></label><input id="pr-h" maxlength="70" autocomplete="off" placeholder="Kalimat utama yang menarik perhatian"></div>
<div class="fld"><label for="pr-b">3. Body copy <em class="cnt" id="cn-b"></em></label><textarea id="pr-b" rows="5" maxlength="500" placeholder="Informasi pendukung: layanan, tanggal (${RULE.range}), jam, tempat, biaya, manfaat, cara daftar"></textarea></div>
<div class="fld"><label for="pr-c">4. Call to Action (CTA) <em class="cnt" id="cn-c"></em></label><input id="pr-c" maxlength="40" autocomplete="off" placeholder="Ajakan singkat diawali kata kerja"></div>
<div class="pr-checks"><span class="kick">CEK HEADLINE, FORMULA &amp; CTA</span><ul class="ck-list" id="pr-auto"></ul>
<span class="kick">ANALISIS BODY COPY</span><div class="ana" id="pr-ana" aria-live="polite"></div>
${D.aiFeedback&&D.submitUrl?`<div class="ai-box"><button type="button" class="btn o sm" id="pr-ai">${ic('sparkle',15)} Minta umpan balik AI</button><small class="muted">Opsional. Body copy dikirim ke layanan AI untuk dianalisis; hasilnya hanya saran.</small><div id="pr-ai-out" aria-live="polite"></div></div>`:''}
<span class="kick">CEK MANDIRI</span><small class="muted" id="pr-mh"></small><label class="chk-l"><input type="checkbox" id="pr-m1"> Urutan pesan saya mengikuti formula yang dipilih.</label><label class="chk-l"><input type="checkbox" id="pr-m2"> Bahasa sudah baku, sesuai EYD, dan mudah dipahami.</label></div>
<div class="actions"><span class="muted" id="pr-msg"></span><button class="btn" id="pr-save" disabled>${ic('check',16)} Simpan &amp; Selesaikan</button></div></div>
<div class="feed-col rv"><span class="kick center">PRATINJAU FEED</span><div class="phone-in sm" id="pr-prev"></div></div></div><div id="pr-model"></div>`),

init(el){const src=st.practice.m1||st.pdraft||{};let f=src.f||'';const h=$('#pr-h',el),b=$('#pr-b',el),c=$('#pr-c',el),m1=$('#pr-m1',el),m2=$('#pr-m2',el),sv=$('#pr-save',el);h.value=src.h||'';b.value=src.b||'';c.value=src.c||'';
 const same=()=>{const p=st.practice.m1;return !!p&&p.f===f&&p.h===h.value.trim()&&p.b===b.value.trim()&&p.c===c.value.trim()};
 if(same()){m1.checked=m2.checked=true}
 const checks=()=>[['Formula sudah dipilih',!!f],['Headline terisi, maksimal 10 kata',wc(h.value)>0&&wc(h.value)<=10],['CTA diawali kata kerja ajakan, maksimal 5 kata',wc(c.value)>0&&wc(c.value)<=5&&VERB.test(c.value.trim())]];
 const showModel=()=>{const k=st.practice.m1&&st.practice.m1.f;if(!k){$('#pr-model',el).innerHTML='';return}const M=MODEL[k];$('#pr-model',el).innerHTML=`<div class="card model rv in"><span class="kick">${ic('bulb',14)} CONTOH JAWABAN · FORMULA ${k}</span><p class="muted">Bandingkan dengan tulisan Anda. Jawaban Anda tidak harus sama persis; yang penting komponen dan urutan formulanya tepat.</p><div class="model-g"><div><span class="ct-l">Headline</span><p><b>${M[0]}</b></p></div><div><span class="ct-l">Body copy</span><p>${M[1]}</p></div><div><span class="ct-l">CTA</span><p><b>${M[2]}</b></p></div></div></div>`};
 const upd=()=>{$$('[data-f]',el).forEach(x=>{const on=x.dataset.f===f;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});$('#pr-guide',el).innerHTML=f?GUIDE[f]:'Pilih formula untuk melihat panduan penulisan.';
  $('#cn-h',el).textContent=`${wc(h.value)} kata`;$('#cn-b',el).textContent=`${wc(b.value)} kata`;$('#cn-c',el).textContent=`${wc(c.value)} kata`;
  const ck=checks();$('#pr-auto',el).innerHTML=ck.map(x=>`<li class="${x[1]?'ok':''}">${ic(x[1]?'check':'close',15)}<span>${x[0]}</span></li>`).join('');
  const R=analyzeBody(b.value,f);$('#pr-ana',el).innerHTML=b.value.trim()?anaHTML(R):`<p class="muted ana-empty">${ic('edit',15)} Mulai menulis body copy untuk melihat analisisnya.</p>`;
  const reqFail=R.filter(r=>r.req&&r.s!=='ok').length+ck.filter(x=>!x[1]).length,autoOK=reqFail===0;
  /* cek mandiri hanya bisa dicentang setelah semua indikator wajib terpenuhi */
  [m1,m2].forEach(x=>{x.disabled=!autoOK;if(!autoOK)x.checked=false});
  $('#pr-mh',el).innerHTML=autoOK?'Baca ulang tulisan Anda, lalu centang jika benar-benar sesuai.':`${ic('lock',13)} Terbuka setelah semua indikator wajib terpenuhi.`;
  const ok=autoOK&&m1.checked&&m2.checked;sv.disabled=!ok||same();
  $('#pr-msg',el).innerHTML=same()?`<b class="okc">${ic('check',14)} Tersimpan</b>`:ok?'Siap disimpan.':`${reqFail+(autoOK?(!m1.checked)+(!m2.checked):2)} butir belum terpenuhi.`;
  $('#pr-prev',el).innerHTML=feed(post({tag:'Info Layanan',head:esc(h.value)||'Headline Anda',ill:'doctor',body:esc(b.value)||'Body copy Anda akan tampil di sini.',cta:esc(c.value)||'CTA'}))};
 const draft=()=>{st.pdraft={f,h:h.value,b:b.value,c:c.value};save()};
 /* setiap perubahan isi membatalkan centang cek mandiri: peserta harus memeriksa ulang */
 const edited=()=>{m1.checked=m2.checked=false;draft();upd()};
 $$('[data-f]',el).forEach(x=>x.onclick=()=>{f=x.dataset.f;edited();A.sfx('click')});
 [h,b,c].forEach(x=>x.addEventListener('input',edited));[m1,m2].forEach(x=>x.onchange=upd);
 sv.onclick=()=>{st.practice.m1={f,h:h.value.trim(),b:b.value.trim(),c:c.value.trim(),at:new Date().toISOString()};save();complete('m1p');upd();showModel();A.sfx('chime');$('#pr-model',el).scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
 const ai=$('#pr-ai',el);if(ai)ai.onclick=async()=>{const out=$('#pr-ai-out',el);if(wc(b.value)<5){out.innerHTML=`<p class="warnp">${ic('info',14)} Tulis body copy terlebih dahulu.</p>`;return}
  ai.disabled=true;out.innerHTML=`<p class="muted">${ic('refresh',14)} Meminta umpan balik…</p>`;
  try{const r=await fetch(D.submitUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'feedback',formula:f,headline:h.value,body:b.value,cta:c.value})});const j=await r.json();
   out.innerHTML=j.ok?`<div class="ai-fb"><span class="kick">${ic('sparkle',13)} UMPAN BALIK AI · SARAN</span><p>${esc(j.feedback).replace(/\n/g,'<br>')}</p></div>`:`<p class="warnp">${ic('info',14)} ${esc(j.error||'Umpan balik AI belum tersedia.')}</p>`}
  catch(e){out.innerHTML=`<p class="warnp">${ic('info',14)} Umpan balik AI tidak dapat dihubungi. Gunakan analisis otomatis di atas.</p>`}
  ai.disabled=false};
 upd();showModel()}});

/* ================= MATERI 2 · DESAIN VISUAL ================= */
const jadwalPost=(cls='')=>`<div class="post jadwal ${cls}"><div class="j-band"><span class="p-logo">${ic('plus',11)}</span>${D.brand}</div><b class="j-head">Perubahan Jadwal Poliklinik</b><span class="j-date">Mulai Senin, 4 November 2026</span><div class="j-ill">${ILL.doctor}</div><div class="j-box"><b>Poliklinik Anak</b><span>${ic('clock',13)} Senin–Jumat · 08.00–14.00</span><span>${ic('comment',13)} Info: kanal resmi rumah sakit</span></div><span class="j-cta">Cek Jadwal Lengkap</span></div>`;
/* Elemen dasar visual: [nama, ikon, pengertian, penerapan pada feed contoh, posisi titik pada feed (x%,y%)] */
const EL=[['Warna','palette','Membangun suasana dan membedakan informasi.','Pita atas dan tombol memakai ungu identitas rumah sakit, sedangkan teks gelap di atas latar terang tetap kontras dan mudah dibaca.',[93,5]],
 ['Tipografi','type','Pemilihan jenis, ukuran, dan ketebalan huruf.','Judul “Perubahan Jadwal Poliklinik” dibuat paling besar dan tebal, sedangkan tanggal dan jam memakai huruf lebih kecil.',[90,19]],
 ['Gambar atau ilustrasi','photo','Memperjelas pesan dan membantu audiens mengenali topik.','Ilustrasi dokter membuat audiens langsung paham bahwa informasi ini tentang layanan poliklinik.',[12,45]],
 ['Bentuk dan garis','shapes','Memisahkan, mengelompokkan, atau menandai informasi.','Kotak berwarna dengan garis tepi tebal memisahkan informasi jadwal dari bagian lain.',[90,74]],
 ['Tata letak (layout)','layout','Mengatur posisi dan hubungan antarunsur visual.','Judul di atas, informasi utama di tengah, dan ajakan “Cek Jadwal Lengkap” di bawah membentuk alur baca yang jelas.',[95,93]]];
S.S13=()=>({title:'Desain Visual',badge:'MATERI 2',body:hero({tile:1,kicker:'MATERI 2',title:'Desain Visual',desc:'Kenali lima elemen dasar visual yang membuat informasi layanan rumah sakit mudah ditemukan dan dibaca di layar ponsel.',icon:'palette'})+wrap(
comic('pemantik',['Bayangkan: info jadwal poliklinik sudah ditulis rapi, tapi tenggelam di desain yang ramai.','Bagaimana caranya agar mata audiens langsung menemukan informasi terpenting? Kuncinya ada pada <b>elemen dasar visual</b>.'],'confused')+
secH(1,'Elemen Dasar Visual dan Contohnya','Klik kartu atau titik bernomor. Kartu berbalik menampilkan penerapannya, dan titik yang sesuai menyala pada feed.')+
`<div class="two rev el-merge"><div class="feed-col rv"><div class="hs-wrap" id="hsw">${jadwalPost()}${EL.map((e,i)=>`<button class="hs-dot" data-h="${i}" style="left:${e[4][0]}%;top:${e[4][1]}%;--tc:var(--t${i+1})" aria-label="Titik ${i+1}: ${e[0]}">${i+1}</button>`).join('')}</div><small class="muted center">Contoh feed buatan tim: pengumuman perubahan jadwal poliklinik.</small></div>
<div class="elf-list">${EL.map((e,i)=>flip(`<span class="stg-l">${i+1}</span><span class="apf-c"><span class="kick">${ic(e[1],13)} ELEMEN ${i+1}</span><b>${e[0]}</b><span class="elf-d">${e[2]}</span></span>`,`<span class="kick">PADA FEED CONTOH · TITIK ${i+1}</span><b>${e[0]}</b><p>${e[3]}</p>`,`apf elf rv" data-h="${i}" style="--i:${i};--tc:var(--t${i+1});--tb:var(--t${i+1}b)`)).join('')}</div></div>`+
comic('transisi',['Elemen sudah dikenal. Berikutnya: bagaimana elemen itu <b>disusun</b> agar pesan mudah dipahami? Itulah prinsip desain.'],'point')),
init(el){const fp=fprog('Elemen dipelajari',EL.length),dots=$$('.hs-dot',el),cards=$$('.elf',el);
 const sel=i=>{dots.forEach((d,j)=>d.classList.toggle('sel',j===i));dots[i].classList.add('seen');fp(i)};
 cards.forEach((c,i)=>c.addEventListener('click',()=>sel(i)));
 dots.forEach((d,i)=>d.onclick=()=>{const c=cards[i];if(!c.classList.contains('on'))c.click();else sel(i);c.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})})}});

/* Prinsip desain: [nama, ikon, pengertian, contoh tepat, contoh kurang tepat] */
const PR=[['Hierarki visual','layers','Mengatur urutan perhatian audiens berdasarkan tingkat kepentingan informasi.','Judul paling besar, lalu tanggal, lalu rincian. Mata langsung tahu harus mulai membaca dari mana.','Judul, tanggal, dan rincian berukuran sama sehingga audiens bingung harus membaca dari mana.'],
 ['Kontras','eye','Membedakan unsur agar mudah dikenali dan dibaca.','Teks gelap di atas latar terang membuat setiap informasi terbaca jelas.','Teks krem muda di atas latar putih hampir tidak terlihat.'],
 ['Keseimbangan','layout','Mengatur distribusi unsur agar desain terasa proporsional.','Teks dan gambar tersebar di tengah bidang sehingga kedua sisi terasa seimbang.','Seluruh isi menumpuk di sisi kiri, sementara sisi kanan kosong tanpa tujuan.'],
 ['Kedekatan (proximity)','grid','Menempatkan informasi yang saling berkaitan dalam kelompok yang sama.','Nama poliklinik dan jam layanannya berada dalam satu kotak.','Nama poliklinik di atas, jam layanannya terpisah jauh di bagian bawah.'],
 ['Pengulangan dan konsistensi','refresh','Menggunakan gaya visual secara konsisten agar konten mudah dikenali.','Tiga unggahan memakai warna, jenis huruf, dan posisi logo yang sama, sehingga langsung dikenali sebagai milik rumah sakit.','Setiap unggahan memakai warna dan jenis huruf yang berbeda-beda, sehingga terlihat seperti dari akun yang berbeda.'],
 ['Keterbacaan','phone','Memastikan teks dapat dibaca dengan mudah pada layar ponsel.','Kalimat singkat dengan huruf cukup besar, nyaman dibaca di ponsel.','Paragraf panjang berhuruf sangat kecil sulit dibaca di layar ponsel.']];
/* Mini feed untuk contoh visual. Modifier: flat · lowc · unbal · far · mixed · lng · thg · tho */
const MP_LONG='Diberitahukan kepada seluruh pasien bahwa mulai hari Senin tanggal 4 November 2026 terdapat perubahan jadwal pelayanan pada Poliklinik Anak sehubungan dengan penyesuaian jadwal dokter sehingga pasien diharapkan memperhatikan jadwal baru berikut ini.';
const mp=(m='',h='Perubahan Jadwal Poliklinik')=>`<div class="mp ${m}" data-pr="3"><div class="mp-band">${ic('plus',8)} ${D.brand}</div><b class="mp-h" data-pr="1 2 5">${h}</b><span class="mp-d" data-pr="1 5">Mulai Senin, 4 November 2026</span><div class="mp-ill">${ILL.doctor}</div><div class="mp-box" data-pr="2"><b class="mp-poli" data-pr="4">Poliklinik Anak</b><span class="mp-p" data-pr="6">${/\blng\b/.test(m)?MP_LONG:'Info: kanal resmi rumah sakit'}</span><span class="mp-jam" data-pr="4">Senin–Jumat · 08.00–14.00</span></div><span class="mp-cta" data-pr="5">Cek Jadwal Lengkap</span></div>`;
const MP_T=['Perubahan Jadwal Poliklinik','Vaksin Influenza Dewasa','Cek Kesehatan Gratis'];
const prVis=i=>i===4?[`<div class="mp-row">${MP_T.map(t=>mp('xs',t)).join('')}</div>`,`<div class="mp-row">${MP_T.map((t,j)=>mp('xs '+['','thg','tho'][j],t)).join('')}</div>`]:[mp('sm'),mp('sm '+['flat','lowc','unbal','far','','lng'][i])];
/* Perbandingan Feed A vs Feed B untuk keenam prinsip: [Feed A, Feed B, inti perbedaan] */
const C6=[['Judul, tanggal, dan rincian berukuran hampir sama, sehingga mata tidak tahu harus mulai dari mana.','Judul paling besar dan tebal, diikuti tanggal, lalu rincian. Urutan baca langsung terlihat.','Ukuran dan ketebalan huruf menentukan informasi mana yang dibaca lebih dulu.'],
 ['Teks krem pucat di atas latar putih hampir tidak terlihat.','Teks ungu tua di atas latar terang terbaca jelas.','Semakin besar perbedaan warna teks dan latar, semakin mudah informasi dibaca.'],
 ['Semua isi menumpuk di sisi kiri, sisi kanan kosong tanpa tujuan.','Isi tersebar di tengah bidang sehingga kedua sisi terasa seimbang.','Bobot visual yang tersebar merata membuat desain terasa rapi dan stabil.'],
 ['Nama poliklinik ada di atas, jam layanannya terpisah jauh di bawah.','Nama poliklinik dan jam layanan dikelompokkan dalam satu kotak.','Informasi yang saling berkaitan harus diletakkan berdekatan agar dibaca sebagai satu kesatuan.'],
 ['Judul, tanggal, dan tombol memakai jenis huruf dan warna yang berbeda-beda.','Satu keluarga huruf dan satu palet warna dipakai di seluruh bagian.','Gaya yang konsisten membuat desain terlihat utuh dan mudah dikenali sebagai milik rumah sakit.'],
 ['Paragraf panjang berhuruf sangat kecil sulit dibaca di layar ponsel.','Kalimat singkat dengan huruf cukup besar, nyaman dibaca di ponsel.','Di layar ponsel, kalimat singkat dan huruf yang cukup besar jauh lebih mudah dibaca.']];
const bpHead='Pantau Tekanan Darahmu Secara Berkala';
S.S14=()=>({title:'Prinsip Desain',badge:'MATERI 2 · PPT',body:hero({tile:1,kicker:'MATERI 2 · DESAIN VISUAL',title:'Prinsip Desain dan Perbandingan Visual',desc:'Pelajari enam prinsip desain lewat PPT interaktif, lalu bandingkan penerapannya pada Feed A dan Feed B.',icon:'eye'})+wrap(
comic('penjelasan',['Prinsip desain adalah <b>aturan menyusun</b> elemen visual. Setiap slide berisi satu prinsip dengan contoh visual yang <b>tepat</b> dan yang <b>kurang tepat</b>.'],'board')+
deck('d14','Enam Prinsip Desain',[
 sl('Enam prinsip',`<div class="sl-col"><span class="sl-k">PRINSIP DESAIN</span><h2 class="sl-h2">Enam prinsip agar pesan mudah dipahami</h2><p class="sl-p">Klik setiap kartu untuk membaca pengertian singkatnya, lalu pelajari contoh visualnya di slide berikutnya.</p><div class="sl-pr6">${PR.map((p,i)=>flip(`<span class="pr-ico">${ic(p[1],20)}</span><b>${p[0]}</b>`,`<b>${p[0]}</b><p>${p[2]}</p>`,`pr6" style="--i:${i}`)).join('')}</div></div>`,'dark'),
 ...PR.map((p,i)=>{const v=prVis(i);return sl(p[0].split(' (')[0],`<div class="sl-split pr-sl"><div><span class="sl-k">${ic(p[1],15)} PRINSIP ${i+1} DARI 6</span><h3>${p[0]}</h3><p class="sl-p">${p[2]}</p><div class="sl-q"><small>${ic('quiz',13)} PERTANYAAN CEK</small><span>${['Apakah informasi terpenting terbaca paling dulu?','Apakah teks tetap terbaca jelas di atas latar belakangnya?','Apakah kedua sisi bidang desain terasa proporsional?','Apakah informasi yang saling berkaitan sudah berdekatan?','Apakah gaya visual sama dengan unggahan rumah sakit sebelumnya?','Apakah teks terbaca tanpa perlu memperbesar layar ponsel?'][i]}</span></div></div><div class="vs2"><div class="vs-c good"><span class="cf-l good">${ic('check',13)} Tepat</span>${v[0]}<p>${p[3]}</p></div><div class="vs-c bad"><span class="cf-l bad">${ic('close',13)} Kurang tepat</span>${v[1]}<p>${p[4]}</p></div></div></div>`)})
],'PPT Interaktif')+
secH(2,'Perbandingan Visual: Enam Prinsip dalam Satu Feed','Feed A belum menerapkan prinsip desain, Feed B sudah. Pilih prinsip untuk menyalakan bagian yang berbeda pada kedua feed.')+
`<div class="card cmp6 rv"><div class="seg cmp6-tabs" role="tablist">${PR.map((p,i)=>`<button class="seg-b ${i?'':'on'}" data-k="${i+1}" role="tab" aria-selected="${!i}" style="--tc:var(--t${i+1})">${i+1} · ${p[0].split(' (')[0]}</button>`).join('')}</div>
<div class="cmp6-g on-1" id="c6g"><div class="cf"><span class="cf-l bad">${ic('close',14)} Feed A · kurang tepat</span>${mp('big flat lowc unbal far mixed lng')}<p class="cf-p bad" id="c6a"></p></div><div class="cf"><span class="cf-l good">${ic('check',14)} Feed B · tepat</span>${mp('big')}<p class="cf-p good" id="c6b"></p></div></div>
<div class="cmp6-diff" id="c6d"></div></div>`+
secH(3,'Keselarasan Pesan dan Visual','Selain enam prinsip, pastikan gambar benar-benar berkaitan dengan isi pesan.')+
`<div class="pairs"><div class="pair rv good"><span class="cf-l good">${ic('check',14)} Visual selaras</span>${post({head:bpHead,src:D.img.s17,ill:'bp',cls:'small'})}<p><b>Visual:</b> ilustrasi alat pengukur tekanan darah dan tenaga kesehatan memperjelas topik pada teks.</p></div><div class="pair rv bad" style="--i:1"><span class="cf-l bad">${ic('close',14)} Visual kurang selaras</span>${post({head:bpHead,ill:'food',cls:'small'})}<p>Teks membahas tekanan darah, tetapi visualnya makanan yang tidak berkaitan, sehingga hubungan pesan dan visual kurang jelas.</p></div>
<div class="card tipsbox rv" style="--i:2"><span class="kick">${ic('bulb',14)} TIPS KESELARASAN</span><ul><li>Pilih gambar atau ilustrasi yang langsung berkaitan dengan informasi.</li><li>Pastikan visual memperjelas pesan, bukan sekadar mempercantik desain.</li><li>Periksa apakah audiens dapat memahami topik melalui teks dan visual secara bersamaan.</li></ul></div></div>`+
comic('penguatan',['Desain yang baik bukan yang paling ramai, melainkan yang membuat <b>informasi terpenting paling cepat ditemukan</b>.'],'stand')),
init(el){const fp=fprog('Prinsip dipelajari',PR.length),g=$('#c6g',el);
 initDeck(el,'d14',null,i=>{if(i>0)fp(i-1)});
 const show=k=>{$$('[data-k]',el).forEach(b=>{const on=+b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});g.className='cmp6-g on-'+k;const c=C6[k-1];
  $('#c6a',el).innerHTML=`<b>${PR[k-1][0]}:</b> ${c[0]}`;$('#c6b',el).innerHTML=`<b>${PR[k-1][0]}:</b> ${c[1]}`;
  const d=$('#c6d',el);d.innerHTML=`<span class="kick">${ic(PR[k-1][1],14)} INTI PERBEDAAN · ${PR[k-1][0].toUpperCase()}</span><p>${c[2]}</p>`;d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')};
 $$('[data-k]',el).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;show(k);fp(k-1);A.sfx('pop')});show(1)}});

/* Langkah penerapan: [judul, ringkas, cara melakukan, contoh, ikon] */
const L2=[['Pilih elemen visual','Memilih elemen visual yang mendukung pesan.','Tentukan warna, tipografi, gambar, dan bentuk yang sesuai dengan isi pesan dan identitas rumah sakit.','Gunakan tipografi yang mudah dibaca dan ilustrasi dokter untuk info poliklinik.','palette'],
 ['Susun hierarki dan tata letak','Urutkan dari informasi paling penting hingga pendukung.','Letakkan judul paling atas dan paling besar, diikuti tanggal dan rincian layanan, lalu kontak atau ajakan bertindak.','Judul “Perubahan Jadwal Poliklinik” → tanggal mulai → jam layanan → “Cek Jadwal Lengkap”.','layers'],
 ['Periksa desain','Cek visual, kontras, keterbacaan, konsistensi, dan ketepatan informasi.','Lihat desain di layar ponsel dan cocokkan setiap informasi dengan brief.','Pastikan tanggal dan jam layanan tidak tertutup gambar dan tetap terbaca di ponsel.','eye'],
 ['Perbaiki desain','Revisi bagian yang belum mendukung pesan.','Perbaiki temuan dari pemeriksaan: perbesar informasi penting, sederhanakan teks, atau pindahkan posisi elemen.','Memperbesar jam layanan dan memangkas paragraf panjang menjadi poin singkat.','edit']];
S.S15=()=>({title:'Langkah Penerapan Desain Visual',badge:'MATERI 2 · FLIP CARD',body:hero({tile:1,kicker:'MATERI 2 · DESAIN VISUAL',title:'Langkah Penerapan Desain Visual',desc:'Empat langkah berurutan untuk menerapkan elemen dan prinsip desain pada Instagram Feed.',icon:'edit'})+wrap(
comic('transisi',['Elemen dan prinsip desain sudah Anda pelajari. Sekarang kita susun keduanya menjadi <b>empat langkah kerja</b>.','Klik setiap kartu untuk membaliknya: bagian belakang berisi cara melakukan dan contohnya.'],'laptop')+
secH('→','Langkah Penerapan Desain Visual','Kerjakan berurutan dari langkah 1 sampai 4. Klik kartu untuk membalik, klik lagi untuk kembali.')+
`<div class="steps4f">${L2.map((a,i)=>flip(`<span class="lsf-n">LANGKAH ${i+1}</span><span class="stg-l">${ic(a[4],24)}</span><b>${a[0]}</b><p>${a[1]}</p>`,`<span class="lsf-n">LANGKAH ${i+1} · ${a[0].toUpperCase()}</span><span class="kick">CARA MELAKUKAN</span><p>${a[2]}</p><span class="kick">CONTOH</span><p class="fb-q">${a[3]}</p>`,`lsf rv" style="--i:${i}`)).join('')}</div>`+
comic('arahan',['Empat langkah ini akan Anda pakai lagi saat Praktik Besar di Evaluasi Akhir. Sekarang, kerjakan Latihan Materi 2.'],'point')),
init(el){const fp=fprog('Langkah dibuka',L2.length);$$('.lsf',el).forEach((c,i)=>c.addEventListener('click',()=>fp(i)))}});

const Q2=[
 ['Judul “Perubahan Jadwal Poliklinik” dibuat lebih besar daripada keterangan tanggal dan waktu. Elemen visual yang diatur adalah ….',['Warna','Tipografi','Bentuk dan garis','Gambar'],1,'Ukuran dan ketebalan huruf termasuk elemen tipografi.'],
 ['Bidang berwarna untuk menonjolkan nomor kontak atau jadwal layanan termasuk elemen ….',['Tipografi','Warna','Bentuk dan garis','Tata letak'],2,'Bentuk dan garis membantu memisahkan, mengelompokkan, atau menandai informasi.'],
 ['Judul di bagian atas, informasi utama di tengah, dan kontak di bagian bawah merupakan pengaturan ….',['Tata letak','Kontras','Warna','Pengulangan'],0,'Tata letak mengatur posisi dan hubungan antarunsur visual.'],
 ['Teks krem muda di atas latar putih sulit dibaca. Prinsip yang dilanggar adalah ….',['Hierarki visual','Kontras','Keseimbangan','Kedekatan'],1,'Perbedaan warna teks dan latar yang terlalu tipis membuat kontras rendah.'],
 ['Semua teks menumpuk di sisi kiri, sedangkan sisi kanan kosong tanpa tujuan. Prinsip yang dilanggar adalah ….',['Kontras','Keterbacaan','Keseimbangan','Pengulangan'],2,'Distribusi unsur yang tidak proporsional melanggar prinsip keseimbangan.'],
 ['Nama poliklinik, tanggal, dan jam pelayanan diletakkan berdekatan. Prinsip yang diterapkan adalah ….',['Kedekatan (proximity)','Kontras','Keseimbangan','Hierarki visual'],0,'Informasi yang saling berkaitan dikelompokkan berdekatan sesuai prinsip kedekatan.'],
 ['Gaya judul, palet warna, dan posisi logo dipertahankan sama pada setiap unggahan rumah sakit. Prinsip yang diterapkan adalah ….',['Keterbacaan','Pengulangan dan konsistensi','Kedekatan','Kontras'],1,'Gaya visual yang konsisten membuat konten mudah dikenali sebagai milik rumah sakit.'],
 ['Paragraf panjang dengan huruf sangat kecil di layar ponsel melanggar prinsip ….',['Keterbacaan','Keseimbangan','Kedekatan','Pengulangan'],0,'Keterbacaan memastikan teks mudah dibaca pada layar ponsel.'],
 ['Feed tentang tekanan darah memakai gambar makanan yang tidak berkaitan. Hal ini menunjukkan ….',['Visual sudah memperkuat pesan','Hubungan pesan dan visual kurang jelas','Hierarki visual sudah tepat','Tipografi kurang konsisten'],1,'Visual yang tidak berkaitan dengan topik membuat hubungan pesan dan visual kurang jelas.'],
 ['Setelah memilih elemen visual serta menyusun hierarki dan tata letak, langkah berikutnya adalah ….',['Langsung mengunggah feed','Memeriksa desain','Menambah ornamen sebanyak mungkin','Mengganti seluruh teks'],1,'Urutan langkah: pilih elemen → susun hierarki & tata letak → periksa desain → perbaiki desain.']];
S.S16=()=>({title:'Latihan Materi 2',badge:'MATERI 2 · WAJIB',body:hero({tile:1,kicker:'LATIHAN MATERI 2 · WAJIB',title:'10 Soal Pilihan Ganda',desc:'Uji pemahaman Anda tentang elemen dasar visual, prinsip desain, perbandingan visual, dan langkah penerapan desain.',icon:'quiz'})+wrap(
comic('arahan',['Ingat lagi contoh Feed A dan Feed B. Banyak soal berangkat dari situ. Semangat!'],'board')+`<div class="card quizc rv" id="qz2"></div>`),
init(el){initQuiz(el,'qz2',Q2,'m2q',['Lanjut ke Materi 3','S17','S13'])}});

/* ================= MATERI 3 · PENERAPAN COPDES ================= */
/* ---- Materi 3: alur penerapan yang sama di setiap halaman ---- */
const mtag=(m,t)=>`<span class="mtag m${m}">${m==='12'?'Materi 1 + 2':'Materi '+m} · ${t}</span>`;
const M3F=[['doc','Brief','Informasi dari unit layanan'],['text','1 · Tulis copy','Headline, body copy, CTA','1'],['palette','2 · Pilih visual','Gambar, warna, tipografi','2'],['sparkle','3 · Integrasi & periksa','Susun, cek, perbaiki','12']];
const m3flow=k=>`<div class="m3flow rv" aria-label="Alur penerapan COPDES, langkah ${k} dari 3">${M3F.map((f,i)=>`<div class="m3s ${i===k?'on':i<k?'past':''}"><span class="m3s-i">${ic(i<k?'check':f[0],18)}</span><span><b>${f[1]}</b><small>${f[2]}</small>${f[3]?mtag(f[3],i===3?'Elemen & prinsip':i===1?'Copywriting':'Desain visual'):''}</span></div>`).join(`<span class="m3s-ar">${ic('right',16)}</span>`)}</div>`;
/* warna komponen sama dengan Materi 1: headline merah · body copy kuning · CTA oranye · visual teal */
const M3C={h:['#E5484D','#FDEDED'],b:['#D99A0B','#FFF6DA'],c:['#F97316','#FFF1E6'],v:['#0D9488','#E2F6F3']};

/* Langkah 1: [part, komponen, hasil penulisan, informasi dari brief, mengapa tepat, hindari, dukungan desain] */
const EX3=[['h','Headline','Pemeriksaan Kesehatan Gratis','Pemeriksaan kesehatan · tanpa biaya','Menyebut layanan dan keuntungan utama (gratis) dalam empat kata, sehingga langsung menarik perhatian.','“Info Kegiatan Rumah Sakit” terlalu umum; audiens tidak tahu topiknya.',[['2','Tipografi: huruf terbesar & tebal'],['2','Hierarki visual']]],
 ['b','Body copy','20 Oktober 2026 · Aula Rumah Sakit. Daftar paling lambat 18 Oktober melalui WhatsApp rumah sakit.','Tanggal · lokasi · batas & cara daftar','Memuat kapan, di mana, dan bagaimana, sehingga audiens tidak perlu bertanya lagi.','Menyalin seluruh isi surat edaran sehingga teks terlalu panjang untuk feed.',[['2','Bentuk: dikelompokkan di bawah gambar'],['2','Kedekatan & keterbacaan']]],
 ['c','CTA','Daftar Sekarang','Tindakan yang diharapkan: mendaftar','Diawali kata kerja yang jelas dan sesuai tindakan yang diharapkan dari audiens.','“Terima kasih” atau “Baca selengkapnya ya teman-teman” tidak jelas tindakannya.',[['2','Warna: tombol aksen'],['2','Kontras']]]];
S.S17=()=>({title:'Penerapan COPDES',badge:'MATERI 3 · LANGKAH 1',body:hero({tile:1,kicker:'MATERI 3 · LANGKAH 1 DARI 3',title:'Menulis Copy dari Brief',desc:'Satu brief rumah sakit diolah langkah demi langkah menjadi feed utuh. Langkah pertama: menulis headline, body copy, dan CTA.',icon:'layers'})+wrap(
comic('pemantik',['Pernah melihat desain yang menarik, tetapi pesannya justru sulit dipahami?','Di materi ini kita tidak mengulang teori. Kita <b>menerapkan Materi 1 dan Materi 2 bersama-sama</b> pada satu brief, dalam tiga langkah berurutan.'],'confused')+
m3flow(1)+
`<div class="card case rv"><span class="kick">${ic('doc',14)} BRIEF DARI UNIT LAYANAN</span><p>Rumah Sakit Kita mengadakan <mark>pemeriksaan kesehatan</mark> <mark>tanpa biaya</mark> pada <mark>20 Oktober 2026</mark> di <mark>Aula Rumah Sakit</mark>. Peserta <mark>mendaftar paling lambat 18 Oktober melalui WhatsApp rumah sakit</mark>. Tujuan: sebanyak mungkin warga sekitar <mark>mendaftar</mark>.</p></div>`+
secH(1,'Dari brief ke headline, body copy, dan CTA','Klik kartu untuk membalik. Bagian yang sama menyala pada feed dengan warna yang sama seperti di Materi 1.')+
`<div class="two rev m3-two"><div class="feed-col rv"><div class="poster-wrap m3-map f-h" id="pw17">${post({head:'Pemeriksaan Kesehatan Gratis',src:D.img.s18,ill:'doctor',body:'20 Oktober 2026 · Aula Rumah Sakit. Daftar paling lambat 18 Oktober melalui WhatsApp rumah sakit.',cta:'Daftar Sekarang'})}</div></div>
<div class="apf-list">${EX3.map((e,i)=>flip(`<span class="stg-l">${i+1}</span><span class="apf-c"><span class="kick">KOMPONEN ${i+1} · ${e[1].toUpperCase()}</span><small>${ic('doc',12)} Dari brief: ${e[3]}</small><span class="fb-q">“${e[2]}”</span>${mtag('1',e[1])}</span>`,`<span class="kick">MENGAPA TEPAT?</span><p>${e[4]}</p><p class="m3-bad">${ic('close',13)} <span><b>Hindari:</b> ${e[5]}</span></p><span class="kick">DIDUKUNG DESAIN</span><span class="mtags">${e[6].map(t=>mtag(t[0],t[1])).join('')}</span>`,`apf m3c rv" data-p="${e[0]}" style="--i:${i};--tc:${M3C[e[0]][0]};--tb:${M3C[e[0]][1]}`)).join('')}</div></div>`+
comic('penguatan',['Perhatikan: setiap bagian feed punya <b>tugas</b> berbeda, semuanya berasal dari brief, dan masing-masing sudah punya pasangan desainnya. Pasangan itu kita pilih di langkah 2.'],'stand')),
init(el){const fp=fprog('Komponen diterapkan',EX3.length),pw=$('#pw17',el);$$('.m3c',el).forEach((c,i)=>c.addEventListener('click',()=>{pw.className='poster-wrap m3-map f-'+c.dataset.p;fp(i)}))}});

/* Langkah 2: kandidat gambar [ilustrasi, dipilih?, alasan] */
const VC3=[['doctor',1,'Ilustrasi dokter dan dokumen pemeriksaan langsung menggambarkan kegiatan pemeriksaan kesehatan pada headline.'],['beach',0,'Pemandangan pantai memang menarik, tetapi tidak berkaitan dengan pemeriksaan kesehatan.'],['food',0,'Gambar makanan mengalihkan perhatian dari informasi utama dan membuat pesan membingungkan.']];
/* Peta keselarasan: [copy (Materi 1), elemen visual (Materi 2), prinsip (Materi 2), hasil] */
const MAP3=[['Headline “Pemeriksaan Kesehatan Gratis”','Tipografi: Poppins Bold, ukuran terbesar, warna ungu identitas','Hierarki visual','Pesan utama paling cepat terbaca'],
 ['Topik: pemeriksaan kesehatan','Gambar: ilustrasi dokter dan dokumen pemeriksaan','Keselarasan pesan & visual','Visual memperjelas topik'],
 ['Body copy: tanggal, lokasi, cara daftar','Bentuk: dikelompokkan di bawah gambar; tipografi Nunito Sans','Kedekatan & keterbacaan','Informasi mudah ditemukan dan dibaca'],
 ['CTA “Daftar Sekarang”','Warna: tombol kuning aksen di bagian bawah','Kontras','Tindakan paling menonjol di akhir alur baca'],
 ['Seluruh feed','Tata letak atas–tengah–bawah; palet sama dengan unggahan lain','Keseimbangan & konsistensi','Desain rapi dan dikenali sebagai milik rumah sakit']];
S.S18=()=>({title:'Elemen Visual & Keselarasan',badge:'MATERI 3 · LANGKAH 2',body:hero({tile:1,kicker:'MATERI 3 · LANGKAH 2 DARI 3',title:'Memilih Visual yang Selaras dengan Copy',desc:'Copy dari langkah 1 sudah jadi. Sekarang pilih gambar, warna, dan tipografi yang mendukungnya, lalu periksa keselarasannya.',icon:'photo'})+wrap(
comic('penjelasan',['Copy sudah jadi. Sekarang kita memilih <b>visual</b> yang mendukungnya, bukan sekadar yang paling cantik.','Setiap pilihan di halaman ini memakai <b>elemen dan prinsip desain dari Materi 2</b>.'],'point')+
m3flow(2)+
secH(1,'Memilih gambar','Tebak dulu: kandidat mana yang paling mendukung headline “Pemeriksaan Kesehatan Gratis”? Balik kartu untuk melihat jawabannya.')+
`<div class="vchoice">${VC3.map((v,i)=>flip(`<span class="vc-img">${ILL[v[0]]}</span><b>Kandidat ${i+1}</b><small>Apakah gambar ini mendukung pesan?</small>`,`<span class="cf-l ${v[1]?'good':'bad'}">${ic(v[1]?'check':'close',14)} ${v[1]?'Dipilih':'Tidak dipilih'}</span><b>Kandidat ${i+1}</b><p>${v[2]}</p><span class="mtags">${mtag('2','Gambar/ilustrasi')}${mtag('2','Keselarasan')}</span>`,`vcf ${v[1]?'good':'bad'} rv" style="--i:${i};--tc:${v[1]?'var(--ok)':'var(--bad)'};--tb:${v[1]?'var(--okbg)':'var(--badbg)'}`)).join('')}</div>`+
secH(2,'Memilih warna dan tipografi','Warna dan tipografi mengikuti peran setiap bagian copy.')+
`<div class="duo"><div class="card rv"><span class="kick">${ic('palette',14)} WARNA</span><div class="swatches">${[['#6D28D9','Ungu','Warna identitas rumah sakit untuk judul dan aksen.'],['#FFFFFF','Putih','Latar terang agar teks gelap kontras dan terbaca.'],['#F6C14A','Kuning','Aksen untuk tombol CTA agar paling menonjol.']].map(s=>`<div class="sw"><i style="background:${s[0]}"></i><div><b>${s[1]}</b><small>${s[2]}</small></div></div>`).join('')}</div><span class="mtags">${mtag('2','Warna')}${mtag('2','Kontras')}${mtag('1','CTA')}</span></div>
<div class="card rv" style="--i:1"><span class="kick">${ic('type',14)} TIPOGRAFI</span><div class="typo"><div><span class="typo-h">Pemeriksaan Kesehatan Gratis</span><small>Headline · Poppins Bold, ukuran terbesar</small></div><div><span class="typo-b">20 Oktober 2026 · Aula Rumah Sakit</span><small>Body copy · Nunito Sans Regular, cukup besar untuk ponsel</small></div><div><span class="typo-c">Daftar Sekarang</span><small>CTA · tebal, di dalam tombol berwarna aksen</small></div></div><span class="mtags">${mtag('2','Tipografi')}${mtag('2','Hierarki')}${mtag('1','Headline, body, CTA')}</span></div></div>`+
secH(3,'Peta keselarasan copy dan desain','Setiap bagian copy (Materi 1) didukung elemen dan prinsip desain (Materi 2).')+
`<div class="card map3 rv"><div class="mp3-row mp3-h"><span>${mtag('1','Copy')}</span><span>${mtag('2','Elemen visual')}</span><span>${mtag('2','Prinsip desain')}</span><span>Hasil</span></div>${MAP3.map(r=>`<div class="mp3-row"><span><b>${r[0]}</b></span><span>${r[1]}</span><span class="mp3-p">${r[2]}</span><span class="okc">${ic('check',14)} ${r[3]}</span></div>`).join('')}</div>`+
comic('transisi',['Copy dan visual sudah dipilih. Di langkah 3, kita <b>mengintegrasikan</b> keduanya: dari draf sampai versi final.'],'wave')),
init(el){const fp=fprog('Kandidat dibalik',VC3.length);$$('.vcf',el).forEach((c,i)=>c.addEventListener('click',()=>fp(i)))}});

/* Langkah 3: perubahan draf → final [part, aspek, draf, setelah, tag materi] */
const BA=[['h','Headline','“Info” terlalu umum dan berukuran kecil.','“Jangan Abaikan Tekanan Darahmu” singkat, spesifik, dan paling besar.',[['1','Headline'],['2','Tipografi']]],
 ['v','Visual','Pemandangan pantai hanya menjadi hiasan.','Ilustrasi tensimeter dan tenaga kesehatan memperjelas topik.',[['2','Gambar'],['2','Keselarasan']]],
 ['b','Body copy','“Ada pemeriksaan. Silakan datang.” belum informatif.','Menjelaskan manfaat pemeriksaan berkala dan arahan konsultasi.',[['1','Body copy'],['2','Keterbacaan']]],
 ['c','CTA','“Terima kasih” bukan ajakan bertindak.','“Jadwalkan Pemeriksaan” jelas dan sesuai tujuan.',[['1','CTA'],['2','Kontras']]],
 ['all','Hierarki & tata letak','Semua teks berukuran hampir sama.','Alur baca jelas: headline → visual & body copy → CTA.',[['2','Hierarki visual'],['2','Tata letak']]]];
const T3=[['Ukuran teks sesuai kepentingan','Atur ukuran teks berdasarkan kepentingannya; headline lebih menonjol daripada body copy.','type','Hierarki visual'],['Urutkan informasi','Tempatkan informasi secara berurutan agar audiens tahu bagian yang dibaca terlebih dahulu.','list','Tata letak'],['Konsistenkan warna dan tipografi','Gunakan warna dan tipografi yang konsisten dengan identitas visual rumah sakit.','palette','Pengulangan & konsistensi'],['Hindari elemen yang saling bersaing','Hindari terlalu banyak teks, gambar, dan ornamen yang bersaing mendapatkan perhatian.','shapes','Keseimbangan'],['Periksa keterbacaan di smartphone','Periksa hasil akhir pada layar smartphone untuk memastikan teks tetap terbaca.','phone','Keterbacaan']];
S.S19=()=>{const draftP=post({head:'Info',ill:'beach',body:'Ada pemeriksaan. Silakan datang.',cta:'Terima kasih',cls:'hsmall'}),finalP=post({tag:'Informasi Kesehatan',head:'Jangan Abaikan Tekanan Darahmu',src:D.img.s19,ill:'bp',body:'Pemeriksaan berkala membantu memantau kondisi tekanan darah. Konsultasikan hasil pemeriksaan dengan tenaga kesehatan.',cta:'Jadwalkan Pemeriksaan'});
return{title:'Integrasi COPDES',badge:'MATERI 3 · LANGKAH 3',body:hero({tile:1,kicker:'MATERI 3 · LANGKAH 3 DARI 3',title:'Integrasi dan Pemeriksaan Akhir',desc:'Satukan copy dan visual, lalu periksa dan perbaiki. Bandingkan draf awal dengan versi setelah integrasi.',icon:'sparkle'})+wrap(
comic('penguatan',['Integrasi berarti teks dan visual <b>saling menguatkan</b>. Balik poster untuk membandingkan draf dan versi final, lalu balik setiap kartu perubahan.'],'board')+
m3flow(3)+
secH(1,'Dari draf ke versi final','Klik poster untuk membaliknya. Klik kartu perubahan untuk melihat perbaikan dan bagiannya pada versi final.')+
`<div class="two m3-two"><div class="feed-col rv">${flip(`<span class="pf-l bad">${ic('close',13)} Draf awal</span>${draftP}`,`<span class="pf-l good">${ic('check',13)} Setelah integrasi</span><div class="poster-wrap m3-map" id="pw19">${finalP}</div>`,'pflip')}<div class="flow-lbl"><span>1 · Headline</span>${ic('right',14)}<span>2 · Visual &amp; body copy</span>${ic('right',14)}<span>3 · CTA</span></div></div>
<div class="apf-list">${BA.map((b,i)=>flip(`<span class="stg-l">${i+1}</span><span class="apf-c"><span class="kick">${b[1].toUpperCase()} · DRAF AWAL</span><span class="m3-bad">${ic('close',13)} <span>${b[2]}</span></span></span>`,`<span class="kick">${b[1].toUpperCase()} · SETELAH INTEGRASI</span><p class="m3-good">${ic('check',13)} <span>${b[3]}</span></p><span class="mtags">${b[4].map(t=>mtag(t[0],t[1])).join('')}</span>`,`apf m3b rv" data-p="${b[0]}" style="--i:${i};--tc:${(M3C[b[0]]||['#6D28D9','#F3EEFF'])[0]};--tb:${(M3C[b[0]]||['#6D28D9','#F3EEFF'])[1]}`)).join('')}</div></div>`+
secH(2,'Tips integrasi','Lima kebiasaan saat memeriksa desain. Klik kartu untuk membaca penjelasannya.')+
`<div class="tips3">${T3.map((t,i)=>flip(`<span class="stg-l">${ic(t[2],20)}</span><b>${t[0]}</b>`,`<b>${t[0]}</b><p>${t[1]}</p><span class="mtags">${mtag('2',t[3])}</span>`,`t3f rv" style="--i:${i}`)).join('')}</div>`+
comic('arahan',['Sekarang giliran Anda! Di <b>Evaluasi Akhir</b>, Anda akan mendesain Instagram Feed sendiri dari brief studi kasus menggunakan editor desain, mengikuti tiga langkah yang sama.'],'wave')),
init(el){const fp=fprog('Perubahan dipelajari',BA.length),pf=$('.pflip',el),pw=$('#pw19',el);
 $$('.m3b',el).forEach((c,i)=>c.addEventListener('click',()=>{if(!pf.classList.contains('on')){pf.classList.add('on');pf.setAttribute('aria-pressed','true')}pw.className='poster-wrap m3-map f-'+c.dataset.p;fp(i)}));
 const bn=$('#botNext');if(bn)bn.addEventListener('click',()=>{if(!st.seen.m3){st.seen.m3=true;save();A.sfx('stamp')}})}}};

/* ================= S22 · Rangkuman ================= */
S.S22=()=>({title:'Rangkuman',body:hero({kicker:'RANGKUMAN MATERI 1–3',title:'Rangkuman',icon:'list'})+wrap(`<div class="sumw"><div class="sum-char rv" data-depth="-10">${char('board','#4C1D95','#4A2C1A')}<small>Agen COPDES</small></div><div class="sum-list">${[
 ['text','Copywriting','Pesan persuasif dengan komponen headline, body copy, dan CTA. Formula: AIDA, PAS, BAB.',['Headline','Body Copy','CTA','AIDA','PAS','BAB']],
 ['palette','Elemen visual','Warna, tipografi, gambar, bentuk/garis, tata letak.',['Warna','Tipografi','Gambar','Bentuk/garis','Tata letak']],
 ['eye','Prinsip desain','Hierarki, kontras, keseimbangan, kedekatan, pengulangan, keterbacaan.',['Hierarki','Kontras','Keseimbangan','Kedekatan','Pengulangan','Keterbacaan']],
 ['layers','Penerapan COPDES','Keselarasan headline, body copy, visual, dan CTA dalam satu alur baca.',['Headline','Body copy','Visual','CTA']]
].map((s,i)=>`<article class="card sum rv tilt" style="--i:${i}"><span class="sum-n">${i+1}</span><div class="sum-ico">${ic(s[0],24)}</div><div><h3>${s[1]}</h3><p>${s[2]}</p><div class="pills">${s[3].map(t=>`<span>${t}</span>`).join('')}</div></div></article>`).join('')}</div></div>`),
});

/* ================= EVALUASI AKHIR · PRAKTIK BESAR ================= */
const BRIEF={title:'Skrining Jantung Gratis untuk Lansia',client:'Unit Humas & Pemasaran Rumah Sakit Kita',goal:'Mengajak lansia (60 tahun ke atas) dan keluarganya mendaftar skrining kesehatan jantung gratis.',facts:[['Kegiatan','Skrining kesehatan jantung gratis: cek tekanan darah, EKG, dan konsultasi dokter spesialis jantung'],['Waktu','Sabtu, 12 Desember 2026 · 07.00–11.00 WIB'],['Tempat','Lobi Utama Rumah Sakit Kita'],['Kuota','100 peserta pertama'],['Syarat','Usia 60 tahun ke atas, membawa KTP'],['Pendaftaran','WhatsApp resmi rumah sakit, paling lambat 10 Desember 2026']],must:['Format Instagram Feed rasio 1:1 atau 4:5','Memuat headline, body copy, dan CTA','Gambar relevan dengan topik pemeriksaan jantung','Warna teks kontras dengan latar dan konsisten dengan identitas rumah sakit','Informasi waktu, tempat, dan cara daftar tertulis jelas']};
const briefHTML=()=>`<p><b>${BRIEF.title}</b><br><small class="muted">Dari: ${BRIEF.client}</small></p><p><b>Tujuan:</b> ${BRIEF.goal}</p><dl class="case-dl">${BRIEF.facts.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><span class="kick">KETENTUAN DESAIN</span><ul class="must">${BRIEF.must.map(m=>`<li>${ic('check',14)}<span>${m}</span></li>`).join('')}</ul>`;
S.S23=()=>{const has=!!st.design;return{title:'Sesi Praktik · Evaluasi Akhir',badge:'WAJIB',body:hero({tile:1,kicker:'SESI PRAKTIK · EVALUASI AKHIR',title:'Simulasi Desain Instagram Feed',desc:'Evaluasi akhir berupa praktik: Anda mendesain satu Instagram Feed dari brief studi kasus menggunakan editor desain interaktif.',icon:'shapes'})+wrap(
comic('arahan',['Inilah puncak pelatihan! Terapkan copywriting dan desain visual sekaligus.','Baca brief dengan teliti, buat desain di editor, cek dengan Preview, revisi bila perlu, lalu kumpulkan hasilnya.'],'wave')+
secH(1,'Petunjuk Pengerjaan')+`<div class="flow5">${[['doc','Baca brief studi kasus'],['shapes','Desain di editor: teks, gambar, warna, tipografi, layout'],['eye','Preview & revisi'],['check','Selesaikan desain'],['send','Unduh & kumpulkan']].map((s,i)=>`<div class="f5 rv" style="--i:${i}"><span class="f5-n">${i+1}</span><span class="f3-ico">${ic(s[0],24)}</span><p>${s[1]}</p></div>`).join('')}</div>`+
secH(2,'Brief Studi Kasus')+`<div class="card case brief rv">${briefHTML()}</div>`+
`<div class="card crit rv"><span class="kick">KRITERIA PENILAIAN</span><div class="crit-bars">${[['Copywriting',25],['Desain Visual',25],['Integrasi',25],['Ketepatan Informasi',15],['Keterbacaan',10]].map((c,i)=>`<div class="cb" style="--w:${c[1]*4}%;--i:${i}"><span>${c[0]}</span><div><i></i></div><b>${c[1]}%</b></div>`).join('')}</div></div>
<div class="cta-gf rv"><button class="btn big" data-go="S27">${ic('shapes',20)} ${has?'Lanjutkan Desain di Editor':'Buka Editor Desain'}</button>${st.final?`<button class="btn o" data-go="S28">${ic('check',18)} Lihat Hasil Praktik</button>`:''}<small>Desain tersimpan otomatis, jadi Anda dapat melanjutkan kapan saja.</small></div>`),
}};

/* ---- mesin render kanvas (dipakai editor, preview, hasil, unduhan) ---- */
const DIM={'1:1':[1080,1080],'4:5':[1080,1350]};
const FONTS=['Poppins','Nunito Sans','Georgia','Arial','Trebuchet MS','Courier New'];
const PAL=[['Ungu RS',{bg:'#FFFFFF',ink:'#2E1065',acc:'#6D28D9',ctaBg:'#F6C14A',ctaInk:'#2E1065'}],['Ungu Gelap',{bg:'#2E1065',ink:'#FFFFFF',acc:'#C4B5FD',ctaBg:'#F6C14A',ctaInk:'#2E1065'}],['Merah Jantung',{bg:'#FFF1F2',ink:'#881337',acc:'#E11D48',ctaBg:'#881337',ctaInk:'#FFFFFF'}],['Hijau Medis',{bg:'#ECFDF5',ink:'#064E3B',acc:'#059669',ctaBg:'#064E3B',ctaInk:'#FFFFFF'}],['Biru Klinik',{bg:'#EFF6FF',ink:'#1E3A8A',acc:'#2563EB',ctaBg:'#1E3A8A',ctaInk:'#FFFFFF'}]];
const LAY=[['stack','Bertumpuk','<rect x="6" y="5" width="28" height="5" rx="1"/><rect x="6" y="13" width="28" height="12" rx="2" opacity=".45"/><rect x="6" y="28" width="22" height="3" rx="1"/><rect x="6" y="33" width="12" height="4" rx="2"/>'],['split','Terbagi','<rect x="2" y="2" width="16" height="36" rx="1" opacity=".45"/><rect x="22" y="10" width="15" height="5" rx="1"/><rect x="22" y="19" width="15" height="3" rx="1"/><rect x="22" y="25" width="10" height="4" rx="2"/>'],['full','Gambar penuh','<rect x="2" y="2" width="36" height="36" rx="2" opacity=".35"/><rect x="6" y="22" width="26" height="5" rx="1"/><rect x="6" y="29" width="20" height="3" rx="1"/><rect x="6" y="34" width="10" height="3" rx="1.5"/>'],['center','Terpusat','<rect x="6" y="4" width="28" height="14" rx="2" opacity=".45"/><rect x="8" y="21" width="24" height="5" rx="1"/><rect x="11" y="29" width="18" height="3" rx="1"/><rect x="14" y="34" width="12" height="4" rx="2"/>']];
const GAL=[['heart','Jantung'],['bp','Tensimeter'],['doctor','Dokter'],['room','Kamar rawat'],['food','Makanan'],['beach','Pantai']];
const DD=()=>({ratio:'1:1',layout:'stack',align:'left',brand:D.brand,head:'Tulis headline di sini',body:'Tulis body copy: waktu, tempat, syarat, dan cara mendaftar.',cta:'Tulis CTA',img:'heart',bg:'#FFFFFF',ink:'#2E1065',acc:'#6D28D9',ctaBg:'#F6C14A',ctaInk:'#2E1065',hf:'Poppins',bf:'Nunito Sans',hs:76,bs:34,hw:'800',upper:false});
const hex2rgb=h=>{h=String(h).replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16)||0;return[(n>>16)&255,(n>>8)&255,n&255]};
const lum=h=>{const c=hex2rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const rgba=(h,a)=>{const[r,g,b]=hex2rgb(h);return `rgba(${r},${g},${b},${a})`};
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrapLines(c,t,maxW){const out=[];String(t||'').split('\n').forEach(par=>{const ws=par.split(/\s+/).filter(Boolean);if(!ws.length){out.push('');return}let l='';ws.forEach(w=>{const tt=l?l+' '+w:w;if(c.measureText(tt).width>maxW&&l){out.push(l);l=w}else l=tt});out.push(l)});return out}
function tBlock(c,t,x,y,w,o){c.font=`${o.weight} ${o.size}px "${o.font}", sans-serif`;const ls=wrapLines(c,t,w),lh=o.size*o.lh;if(o.draw!==false){c.fillStyle=o.color;c.textBaseline='top';c.textAlign=o.align;const ax=o.align==='center'?x+w/2:x;ls.forEach((l,i)=>c.fillText(l,ax,y+i*lh,w))}return ls.length*lh}
function cover(c,img,x,y,w,h,r){c.save();rr(c,x,y,w,h,r);c.clip();if(img&&img.complete&&img.naturalWidth){const s=Math.max(w/img.naturalWidth,h/img.naturalHeight),iw=img.naturalWidth*s,ih=img.naturalHeight*s;c.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih)}else{c.fillStyle='#E9E3F5';c.fillRect(x,y,w,h)}c.restore()}
const IMGC={};let onImgLoad=null;
const imgSrc=k=>k==='upload'?st.upload:ILLB[k]?svgURL(k):null;
function getImg(k){const s=imgSrc(k);if(!s)return null;if(IMGC[s])return IMGC[s];const im=new Image();im.onload=()=>onImgLoad&&onImgLoad();im.src=s;IMGC[s]=im;return im}
const loadImg=k=>new Promise(res=>{const im=getImg(k);if(!im)return res(null);if(im.complete&&im.naturalWidth)return res(im);im.addEventListener('load',()=>res(im),{once:true});im.addEventListener('error',()=>res(null),{once:true})});
const fontsReady=d=>{if(!document.fonts)return Promise.resolve();return Promise.all([`${d.hw} 60px "${d.hf}"`,`500 30px "${d.bf}"`,`800 30px "${d.hf}"`,`800 24px "${d.bf}"`].map(f=>document.fonts.load(f).catch(()=>{}))).then(()=>document.fonts.ready).catch(()=>{})};
function render(cv,d,img,sel){const [W,H]=DIM[d.ratio]||DIM['1:1'];if(cv.width!==W)cv.width=W;if(cv.height!==H)cv.height=H;const c=cv.getContext('2d'),B={},P=72;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.fillStyle=d.bg;c.fillRect(0,0,W,H);B.bg=[0,0,W,H];
 const head=d.upper?String(d.head).toUpperCase():d.head,al=d.layout==='center'?'center':d.align;
 const hO={size:+d.hs,lh:1.14,font:d.hf,weight:d.hw,color:d.ink,align:al},bO={size:+d.bs,lh:1.42,font:d.bf,weight:500,color:d.ink,align:al};
 const cs=Math.round(+d.bs*1.02),ctaH=cs+46;
 const brand=(x,y,col,plate)=>{c.font=`800 24px "${d.bf}", sans-serif`;const tw=c.measureText(String(d.brand).toUpperCase()).width;if(plate){c.fillStyle=rgba(d.bg,.9);rr(c,x-14,y-12,tw+92,70,35);c.fill()}c.fillStyle=d.acc;rr(c,x,y,46,46,14);c.fill();c.fillStyle='#fff';c.lineWidth=6;c.strokeStyle='#fff';c.lineCap='round';c.beginPath();c.moveTo(x+23,y+12);c.lineTo(x+23,y+34);c.moveTo(x+12,y+23);c.lineTo(x+34,y+23);c.stroke();c.fillStyle=col;c.textAlign='left';c.textBaseline='middle';c.font=`800 24px "${d.bf}", sans-serif`;c.fillText(String(d.brand).toUpperCase(),x+60,y+24);B.brand=[x,y,tw+60,46]};
 const cta=(x,y,w,align)=>{c.font=`800 ${cs}px "${d.hf}", sans-serif`;const tw=Math.min(c.measureText(d.cta).width,w-64),bw=tw+64,bx=align==='center'?x+(w-bw)/2:x;c.fillStyle=d.ctaBg;rr(c,bx,y,bw,ctaH,ctaH/2);c.fill();c.fillStyle=d.ctaInk;c.textAlign='center';c.textBaseline='middle';c.fillText(d.cta,bx+bw/2,y+ctaH/2+2,w-64);B.cta=[bx,y,bw,ctaH]};
 const img2=(x,y,w,h,r)=>{cover(c,img,x,y,w,h,r);B.img=[x,y,w,h]};
 if(d.layout==='split'){const iw=Math.round(W*.44);img2(0,0,iw,H,0);const x=iw+56,w=W-x-P;const hh=tBlock(c,head,x,0,w,{...hO,draw:false}),bh=tBlock(c,d.body,x,0,w,{...bO,draw:false});const tot=46+44+hh+30+bh+40+ctaH;let y=Math.max(P,(H-tot)/2);brand(x,y,d.acc);y+=46+44;tBlock(c,head,x,y,w,hO);B.head=[x,y,w,hh];y+=hh+30;tBlock(c,d.body,x,y,w,bO);B.body=[x,y,w,bh];y+=bh+40;cta(x,y,w,al)}
 else if(d.layout==='full'){img2(0,0,W,H,0);const w=W-2*P,hh=tBlock(c,head,P,0,w,{...hO,draw:false}),bh=tBlock(c,d.body,P,0,w,{...bO,draw:false});const tot=hh+28+bh+36+ctaH;let y=H-P-tot;const g=c.createLinearGradient(0,y-220,0,H);g.addColorStop(0,rgba(d.bg,0));g.addColorStop(.35,rgba(d.bg,.86));g.addColorStop(1,rgba(d.bg,.97));c.fillStyle=g;c.fillRect(0,y-220,W,H-y+220);B.img=[0,0,W,y-40];brand(P+14,P+12,d.ink,true);tBlock(c,head,P,y,w,hO);B.head=[P,y,w,hh];y+=hh+28;tBlock(c,d.body,P,y,w,bO);B.body=[P,y,w,bh];y+=bh+36;cta(P,y,w,al)}
 else{const w=W-2*P;let y=P;brand(P,y,d.acc);y+=46+40;const hh=tBlock(c,head,P,0,w,{...hO,draw:false}),bh=tBlock(c,d.body,P,0,w,{...bO,draw:false});
  if(d.layout==='center'){const ih=Math.max(200,Math.min(H*.4,H-y-hh-bh-ctaH-P-36*3));img2(P,y,w,ih,30);y+=ih+40;tBlock(c,head,P,y,w,hO);B.head=[P,y,w,hh];y+=hh+26;tBlock(c,d.body,P,y,w,bO);B.body=[P,y,w,bh];y+=bh+36;cta(P,y,w,'center')}
  else{tBlock(c,head,P,y,w,hO);B.head=[P,y,w,hh];y+=hh+34;const ih=Math.max(180,H-y-34-bh-34-ctaH-P);img2(P,y,w,ih,30);y+=ih+34;tBlock(c,d.body,P,y,w,bO);B.body=[P,y,w,bh];y+=bh+34;cta(P,y,w,al)}}
 if(sel&&B[sel]){const[x,y,w,h]=B[sel],m=8;c.save();c.strokeStyle='#0D99FF';c.lineWidth=4;c.setLineDash(sel==='bg'?[14,10]:[]);c.strokeRect(x+(sel==='bg'?6:-m),y+(sel==='bg'?6:-m),w+(sel==='bg'?-12:2*m),h+(sel==='bg'?-12:2*m));c.setLineDash([]);if(sel!=='bg'){c.fillStyle='#fff';[[x-m,y-m],[x+w+m,y-m],[x-m,y+h+m],[x+w+m,y+h+m]].forEach(([a,b])=>{c.fillRect(a-8,b-8,16,16);c.strokeRect(a-8,b-8,16,16)})}
  const lab={head:'Headline',body:'Body copy',cta:'CTA',img:'Gambar',bg:'Latar',brand:'Brand'}[sel];c.font='700 22px "Nunito Sans", sans-serif';const lw=c.measureText(lab).width+20,ly=Math.max(0,y-m-36);c.fillStyle='#0D99FF';rr(c,x-m,ly,lw,30,6);c.fill();c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(lab,x-m+10,ly+15);c.restore()}
 return B}
async function renderFinal(d){await fontsReady(d);const img=await loadImg(d.img),cv=document.createElement('canvas');render(cv,d,img,null);return cv}
function checks(d){const D0=DD(),cr=contrast(d.ink,d.bg),cc=contrast(d.ctaInk,d.ctaBg);return[
 ['Headline sudah ditulis, singkat (maks. 10 kata)',!!String(d.head).trim()&&d.head!==D0.head&&wc(d.head)<=10],
 ['Body copy memuat waktu (tanggal/jam)',d.body!==D0.body&&/\d/.test(d.body)],
 ['Body copy memuat tempat kegiatan',d.body!==D0.body&&/lobi|rumah sakit|gedung|lantai|aula|poli/i.test(d.body)],
 ['Cara mendaftar disebutkan',d.body!==D0.body&&/daftar|whatsapp|\bwa\b|hubungi|telepon|online/i.test(d.body+' '+d.cta)],
 ['CTA berupa ajakan singkat (maks. 5 kata)',!!String(d.cta).trim()&&d.cta!==D0.cta&&wc(d.cta)<=5],
 ['Gambar relevan dengan topik pemeriksaan kesehatan',['heart','bp','doctor','upload'].includes(d.img)],
 [`Kontras teks dan latar ${cr.toFixed(1)}:1 (minimal 4,5:1)`,cr>=4.5],
 [`Kontras tombol CTA ${cc.toFixed(1)}:1 (minimal 3:1)`,cc>=3],
 ['Headline jauh lebih besar daripada body copy (hierarki)',+d.hs>=+d.bs*1.6]]}
const essentials=d=>{const D0=DD();return !!(String(d.head).trim()&&String(d.body).trim()&&String(d.cta).trim()&&d.head!==D0.head&&d.body!==D0.body&&d.cta!==D0.cta)};
const ckHTML=d=>checks(d).map(x=>`<li class="${x[1]?'ok':''}">${ic(x[1]?'check':'close',15)}<span>${x[0]}</span></li>`).join('');

/* ---- unduhan PNG & PDF (PDF dibuat langsung tanpa pustaka) ---- */
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
const slug=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'peserta';
function makePDF(jpg,w,h){const img=atob(jpg.split(',')[1]),pw=(w*.75).toFixed(2),ph=(h*.75).toFixed(2),cs=`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`,null,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`];
 let out='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';const off=[];objs.forEach((o,i)=>{off.push(out.length);out+=i===3?`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n${img}\nendstream\nendobj\n`:`${i+1} 0 obj\n${o}\nendobj\n`});
 const x=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n${off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
 const b=new Uint8Array(out.length);for(let i=0;i<out.length;i++)b[i]=out.charCodeAt(i)&255;return new Blob([b],{type:'application/pdf'})}
const dlPNG=(cv,name)=>cv.toBlob(b=>b&&dl(b,name+'.png'),'image/png');
const blobURL=blob=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(blob)});
/* Laporan pengumpulan (A4, 150 dpi) berisi identitas, kode, gambar desain, dan isi copy */
function reportCanvas(img,info){const W=1240,H=1754,M=90,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const F='Arial, Helvetica, sans-serif',wrapT=(t,X,Y,mw,lh,max=99)=>{const ws=String(t||'-').split(/\s+/);let line='',n=0;for(const w of ws){const tt=line?line+' '+w:w;if(x.measureText(tt).width>mw&&line){if(++n>=max){x.fillText(line+' …',X,Y);return Y+lh}x.fillText(line,X,Y);line=w;Y+=lh}else line=tt}x.fillText(line,X,Y);return Y+lh};
 x.fillStyle='#fff';x.fillRect(0,0,W,H);
 const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#4C1D95');g.addColorStop(1,'#8B5CF6');x.fillStyle=g;x.fillRect(0,0,W,190);
 x.fillStyle='#fff';x.font=`800 46px ${F}`;x.fillText('BUKTI PENGUMPULAN HASIL PRAKTIK',M,100);x.font=`500 28px ${F}`;x.fillText(`${D.short} · Praktik Besar (Evaluasi Akhir)`,M,148);
 let y=250;x.font=`700 26px ${F}`;
 info.rows.forEach(([k,v])=>{x.fillStyle='#665C85';x.font=`700 25px ${F}`;x.fillText(k,M,y);x.fillStyle='#2E1065';x.font=`600 25px ${F}`;y=wrapT(v,M+230,y,W-2*M-230,34,2)+8});
 y+=10;x.strokeStyle='#E7DEF8';x.lineWidth=2;x.beginPath();x.moveTo(M,y);x.lineTo(W-M,y);x.stroke();y+=30;
 const maxW=W-2*M,maxH=640,sc=Math.min(maxW/img.width,maxH/img.height),iw=img.width*sc,ih=img.height*sc,ix=(W-iw)/2;
 x.save();x.shadowColor='rgba(46,16,101,.18)';x.shadowBlur=24;x.shadowOffsetY=8;x.fillStyle='#fff';x.fillRect(ix,y,iw,ih);x.restore();x.drawImage(img,ix,y,iw,ih);y+=ih+50;
 info.copy.forEach(([k,v])=>{if(y>H-120)return;x.fillStyle='#6D28D9';x.font=`800 24px ${F}`;x.fillText(k.toUpperCase(),M,y);y+=36;x.fillStyle='#2E1065';x.font=`500 26px ${F}`;y=wrapT(v,M,y,W-2*M,36,Math.max(1,Math.floor((H-100-y)/36)))+16});
 x.fillStyle='#665C85';x.font=`500 20px ${F}`;x.fillText(`Dibuat otomatis oleh ${D.short} · ${info.code}`,M,H-50);
 return c}
const reportPDF=(img,info)=>{const c=reportCanvas(img,info);return makePDF(c.toDataURL('image/jpeg',.9),c.width,c.height)};
const dlPDF=(cv,name)=>dl(makePDF(cv.toDataURL('image/jpeg',.92),cv.width,cv.height),name+'.pdf');

/* ================= S27 · Editor desain (referensi tampilan Figma) ================= */
const fld=(k,lab,type='text',max=80)=>`<div class="pf"><label for="ed-${k}">${lab}</label>${type==='area'?`<textarea id="ed-${k}" data-k="${k}" rows="4" maxlength="${max}"></textarea>`:`<input id="ed-${k}" data-k="${k}" type="${type}" maxlength="${max}" autocomplete="off">`}</div>`;
const rng=(k,lab,min,max)=>`<div class="pf pf-r"><label for="ed-${k}">${lab} <output data-o="${k}"></output></label><input id="ed-${k}" data-k="${k}" type="range" min="${min}" max="${max}" step="1"></div>`;
const colr=(k,lab)=>`<div class="pf pf-c"><label for="ed-${k}">${lab}</label><span class="cpick"><input id="ed-${k}" data-k="${k}" type="color"><code data-o="${k}"></code></span></div>`;
const sel=(k,lab,opts)=>`<div class="pf"><label for="ed-${k}">${lab}</label><select id="ed-${k}" data-k="${k}">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`;
S.S27=()=>({title:'Editor Desain',badge:'PRAKTIK BESAR',bot:false,body:`<div class="fig-wrap"><div class="fig" id="fig">
 <div class="fig-bar"><div class="fb-l"><span class="fig-logo">${ic('shapes',18)}</span><div class="fig-file"><b>Praktik Besar · Instagram Feed</b><small id="fig-saved">${ic('check',12)} Tersimpan otomatis</small></div></div>
  <div class="fb-c"><button class="fig-ib" data-ed="undo" title="Urungkan (Ctrl+Z)" aria-label="Urungkan">${ic('undo',18)}</button><button class="fig-ib" data-ed="redo" title="Ulangi (Ctrl+Y)" aria-label="Ulangi">${ic('redo',18)}</button><span class="fig-sep"></span><span class="fig-zoom" id="fig-zoom" title="Skala tampilan kanvas">100%</span></div>
  <div class="fb-r"><button class="fig-btn o" data-ed="snap" title="Simpan versi revisi">${ic('save',16)}<span>Simpan versi</span></button><button class="fig-btn o" data-ed="preview">${ic('play',16)}<span>Preview</span></button><button class="fig-btn" data-ed="finish">${ic('check',16)}<span>Selesai</span></button></div></div>
 <div class="fig-main">
  <aside class="fig-left"><div class="fig-tabs" role="tablist"><button class="on" data-tab="layers" role="tab">Layers</button><button data-tab="brief" role="tab">Brief</button><button data-tab="hist" role="tab">Revisi</button></div>
   <div class="fig-pane" data-pane="layers"><div class="fl-frame">${ic('layout',14)} <span id="fl-frame">Instagram Feed</span></div><ul class="fl-list">${[['cta','CTA','tap'],['head','Headline','type'],['body','Body copy','text'],['brand','Brand','plus'],['img','Gambar','photo'],['bg','Latar','layers']].map(l=>`<li><button data-sel="${l[0]}">${ic(l[2],14)}<span>${l[1]}</span></button></li>`).join('')}</ul><p class="fig-tip">${ic('tap',14)} Klik elemen pada kanvas atau daftar layer untuk memilih dan mengeditnya di panel kanan.</p></div>
   <div class="fig-pane fig-brief" data-pane="brief" hidden>${briefHTML()}</div>
   <div class="fig-pane" data-pane="hist" hidden><p class="fig-tip">Simpan versi sebelum mengubah banyak hal. Anda dapat memulihkan versi mana pun sebelum menyelesaikan desain.</p><button class="fig-btn o w" data-ed="snap">${ic('save',15)} Simpan versi revisi</button><ol class="fh-list" id="fh-list"></ol></div></aside>
  <div class="fig-canvas" id="fig-cv-wrap"><div class="fig-frame"><span class="fig-flabel" id="fig-flabel">Instagram Feed</span><canvas id="fig-cv" width="1080" height="1080" role="img" aria-label="Kanvas desain Instagram Feed"></canvas></div></div>
  <aside class="fig-right">
   <details open id="ps-layout"><summary>Layout</summary><div class="lay-g">${LAY.map(l=>`<button class="lay-b" data-set="layout" data-v="${l[0]}" title="${l[1]}"><svg viewBox="0 0 40 40" width="40" height="40" fill="currentColor" aria-hidden="true">${l[2]}</svg><span>${l[1]}</span></button>`).join('')}</div><div class="pf"><span class="pf-l">Rasio</span><div class="seg sm">${[['1:1','1:1 · 1080²'],['4:5','4:5 · 1080×1350']].map(r=>`<button class="seg-b" data-set="ratio" data-v="${r[0]}">${r[1]}</button>`).join('')}</div></div><div class="pf"><span class="pf-l">Perataan teks</span><div class="seg sm"><button class="seg-b" data-set="align" data-v="left">${ic('alignl',15)} Kiri</button><button class="seg-b" data-set="align" data-v="center">${ic('alignc',15)} Tengah</button></div></div></details>
   <details open id="ps-text"><summary>Teks</summary>${fld('head','Headline','text',80)}${fld('body','Body copy','area',360)}${fld('cta','CTA','text',40)}${fld('brand','Nama brand','text',30)}</details>
   <details open id="ps-type"><summary>Tipografi</summary>${sel('hf','Font headline',FONTS.map(f=>[f,f]))}${sel('hw','Ketebalan headline',[['600','Semibold'],['700','Bold'],['800','Extra bold']])}${rng('hs','Ukuran headline',48,120)}<label class="chk-l sm"><input type="checkbox" data-k="upper"> Headline huruf kapital</label>${sel('bf','Font body copy',FONTS.map(f=>[f,f]))}${rng('bs','Ukuran body copy',24,52)}</details>
   <details open id="ps-color"><summary>Warna</summary><div class="pal-g">${PAL.map((p,i)=>`<button class="pal-b" data-pal="${i}" title="${p[0]}"><span>${['bg','acc','ctaBg','ink'].map(k=>`<i style="background:${p[1][k]}"></i>`).join('')}</span>${p[0]}</button>`).join('')}</div>${colr('bg','Latar')}${colr('ink','Teks')}${colr('acc','Aksen / logo')}${colr('ctaBg','Tombol CTA')}${colr('ctaInk','Teks CTA')}<div class="ctr" id="ed-ctr"></div></details>
   <details open id="ps-img"><summary>Gambar</summary><div class="gal">${GAL.map(g=>`<button class="gal-b" data-set="img" data-v="${g[0]}" title="${g[1]}">${ILL[g[0]]}<span>${g[1]}</span></button>`).join('')}<button class="gal-b up" data-set="img" data-v="upload" id="gal-up" title="Gambar unggahan"><span class="up-i">${ic('photo',22)}</span><span>Unggahan</span></button></div><label class="fig-btn o w upl">${ic('upload',15)} Unggah gambar sendiri<input type="file" accept="image/png,image/jpeg,image/webp" id="ed-file" hidden></label><small class="muted">PNG/JPG/WebP, maks. 8 MB. Gambar diperkecil otomatis.</small></details>
  </aside></div></div>
 <div class="pv" id="pv" hidden role="dialog" aria-modal="true" aria-labelledby="pv-t"><div class="pv-in"><div class="pv-head"><b id="pv-t">Preview desain</b><div class="seg sm"><button class="seg-b on" data-pvm="phone">${ic('phone',14)} Ponsel</button><button class="seg-b" data-pvm="full">${ic('expand',14)} Ukuran penuh</button></div><button class="fig-ib" data-ed="close" aria-label="Tutup preview">${ic('close',18)}</button></div>
  <div class="pv-body"><div class="pv-stage" id="pv-stage"></div><div class="pv-side"><span class="kick">${ic('check',14)} SWA-CEK DESAIN</span><ul class="ck-list" id="pv-ck"></ul><p class="muted" id="pv-msg"></p><div class="pv-act"><button class="btn o" data-ed="close">${ic('edit',16)} Revisi lagi</button><button class="btn" data-ed="done" id="pv-done">${ic('check',16)} Selesaikan Desain</button></div></div></div></div></div></div>`,
init(el){let d={...DD(),...(st.design||{})},sel='head',lastK='',lastT=0;const undo=[],redo=[],cv=$('#fig-cv',el),wrapEl=$('#fig-cv-wrap',el),frame=$('.fig-frame',el);let B={};
 if(d.img==='upload'&&!st.upload)d.img='heart';
 const paint=()=>{B=render(cv,d,getImg(d.img),sel);fit()};
 onImgLoad=paint;
 const fit=()=>{const[W,H]=DIM[d.ratio];const r=wrapEl.getBoundingClientRect(),mob=innerWidth<900;const aw=r.width-(mob?24:64),ah=mob?Infinity:r.height-80;const s=Math.max(.15,Math.min(aw/W,ah/H,1));cv.style.width=Math.round(W*s)+'px';cv.style.height=Math.round(H*s)+'px';$('#fig-zoom',el).textContent=Math.round(s*100)+'%';const lab=`Instagram Feed · ${W} × ${H}`;$('#fig-flabel',el).textContent=lab;$('#fl-frame',el).textContent=lab};
 const persist=()=>{st.design=d;save();const s=$('#fig-saved',el);s.innerHTML=`${ic('check',12)} Tersimpan ${new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}`};
 const syncUI=()=>{$$('[data-k]',el).forEach(i=>{const k=i.dataset.k;if(i.type==='checkbox')i.checked=!!d[k];else if(document.activeElement!==i)i.value=d[k]});$$('[data-o]',el).forEach(o=>{const k=o.dataset.o;o.textContent=/^(hs|bs)$/.test(k)?d[k]+' px':String(d[k]).toUpperCase()});
  $$('[data-set]',el).forEach(b=>b.classList.toggle('on',String(d[b.dataset.set])===b.dataset.v));$('#gal-up',el).hidden=!st.upload;$$('[data-sel]',el).forEach(b=>b.classList.toggle('on',b.dataset.sel===sel));
  const cr=contrast(d.ink,d.bg),cc=contrast(d.ctaInk,d.ctaBg);$('#ed-ctr',el).innerHTML=`<span class="${cr>=4.5?'ok':'bad'}">${ic(cr>=4.5?'check':'info',13)} Teks/latar ${cr.toFixed(1)}:1</span><span class="${cc>=3?'ok':'bad'}">${ic(cc>=3?'check':'info',13)} CTA ${cc.toFixed(1)}:1</span>`;
  $('[data-ed=undo]',el).disabled=!undo.length;$('[data-ed=redo]',el).disabled=!redo.length};
 const change=(fn,key)=>{const now=Date.now();if(!(key&&key===lastK&&now-lastT<1200)){undo.push(JSON.stringify(d));if(undo.length>80)undo.shift();redo.length=0}lastK=key||'';lastT=now;fn(d);persist();paint();syncUI()};
 const doUndo=()=>{if(!undo.length)return;redo.push(JSON.stringify(d));d=JSON.parse(undo.pop());lastK='';persist();paint();syncUI();A.sfx('click')};
 const doRedo=()=>{if(!redo.length)return;undo.push(JSON.stringify(d));d=JSON.parse(redo.pop());lastK='';persist();paint();syncUI();A.sfx('click')};
 const select=(k,focus)=>{sel=k;paint();syncUI();const map={head:['#ps-text','#ed-head'],body:['#ps-text','#ed-body'],cta:['#ps-text','#ed-cta'],brand:['#ps-text','#ed-brand'],img:['#ps-img'],bg:['#ps-color','#ed-bg']}[k];if(!map)return;const sec=$(map[0],el);sec.open=true;sec.classList.remove('flash');void sec.offsetWidth;sec.classList.add('flash');if(innerWidth>=900)sec.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'});if(focus&&map[1])$(map[1],el).focus()};
 $$('[data-k]',el).forEach(i=>{const k=i.dataset.k,ev=(i.tagName==='SELECT'||i.type==='checkbox')?'change':'input';i.addEventListener(ev,()=>{const v=i.type==='checkbox'?i.checked:i.type==='range'?+i.value:i.value;change(x=>{x[k]=v},k)});i.addEventListener('focus',()=>{const s={head:'head',body:'body',cta:'cta',brand:'brand',bg:'bg'}[k];if(s&&s!==sel){sel=s;paint();syncUI()}})});
 $$('[data-set]',el).forEach(b=>b.onclick=()=>{change(x=>{x[b.dataset.set]=b.dataset.v});if(b.dataset.set==='img')sel='img';paint();syncUI();A.sfx('click')});
 $$('[data-pal]',el).forEach(b=>b.onclick=()=>{change(x=>Object.assign(x,PAL[+b.dataset.pal][1]));A.sfx('pop')});
 $$('[data-sel]',el).forEach(b=>b.onclick=()=>{select(b.dataset.sel);A.sfx('click')});
 $$('[data-tab]',el).forEach(b=>b.onclick=()=>{$$('[data-tab]',el).forEach(x=>x.classList.toggle('on',x===b));$$('[data-pane]',el).forEach(p=>p.hidden=p.dataset.pane!==b.dataset.tab);if(b.dataset.tab==='hist')hist()});
 const hit=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;return['cta','head','body','brand','img'].find(k=>{const b=B[k];return b&&x>=b[0]-10&&x<=b[0]+b[2]+10&&y>=b[1]-10&&y<=b[1]+b[3]+10})||'bg'};
 cv.addEventListener('click',e=>{select(hit(e));A.sfx('click')});cv.addEventListener('dblclick',e=>select(hit(e),true));cv.addEventListener('pointermove',e=>{cv.style.cursor=hit(e)==='bg'?'default':'pointer'});
 $('#ed-file',el).onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)){toast(`${ic('info',18)} Format gambar harus PNG, JPG, atau WebP.`);return}if(f.size>8e6){toast(`${ic('info',18)} Ukuran gambar maksimal 8 MB.`);return}
  const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1200/Math.max(im.width,im.height)),c2=document.createElement('canvas');c2.width=Math.round(im.width*s);c2.height=Math.round(im.height*s);c2.getContext('2d').drawImage(im,0,0,c2.width,c2.height);st.upload=c2.toDataURL('image/jpeg',.85);change(x=>{x.img='upload'});sel='img';paint();syncUI();toast(`${ic('check',18)} Gambar berhasil diunggah.`)};im.onerror=()=>toast(`${ic('info',18)} Gambar tidak dapat dibaca.`);im.src=rd.result};rd.readAsDataURL(f)};
 const hist=()=>{const L=$('#fh-list',el);L.innerHTML=st.versions.length?st.versions.map((v,i)=>{const vd=JSON.parse(v.d);return `<li><div><b>${esc(v.label)}</b><small>${new Date(v.at).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${esc(String(vd.head).slice(0,40))}</small></div><button class="fig-ib sm" data-rv="${i}" title="Pulihkan versi ini" aria-label="Pulihkan ${esc(v.label)}">${ic('refresh',15)}</button><button class="fig-ib sm" data-dv="${i}" title="Hapus versi" aria-label="Hapus ${esc(v.label)}">${ic('close',15)}</button></li>`}).join(''):`<li class="empty">Belum ada versi tersimpan.</li>`;
  $$('[data-rv]',L).forEach(b=>b.onclick=()=>{const v=st.versions[+b.dataset.rv];change(x=>Object.assign(x,JSON.parse(v.d)));toast(`${ic('refresh',18)} ${esc(v.label)} dipulihkan. Gunakan Urungkan untuk membatalkan.`)});
  $$('[data-dv]',L).forEach(b=>b.onclick=()=>{st.versions.splice(+b.dataset.dv,1);save();hist()})};
 const snap=(label)=>{const n=st.versions.length?Math.max(...st.versions.map(v=>v.n||0))+1:1;st.versions.unshift({n,label:label||`Revisi ${n}`,at:new Date().toISOString(),d:JSON.stringify(d)});if(st.versions.length>10)st.versions.length=10;save();hist()};
 const pv=$('#pv',el);let pvMode='phone';
 const openPv=async()=>{const fcv=await renderFinal(d),url=fcv.toDataURL('image/png');$('#pv-stage',el).className='pv-stage pv-'+pvMode;$('#pv-stage',el).innerHTML=pvMode==='phone'?`<div class="phone-in sm">${feed(`<img class="pv-img" src="${url}" alt="Preview desain Instagram Feed">`)}</div>`:`<img class="pv-img full" src="${url}" alt="Preview desain ukuran penuh">`;$('#pv-ck',el).innerHTML=ckHTML(d);const ess=essentials(d),n=checks(d).filter(x=>x[1]).length;$('#pv-done',el).disabled=!ess;$('#pv-msg',el).innerHTML=ess?`${n} dari 9 butir swa-cek terpenuhi. Anda masih dapat merevisi sebelum menyelesaikan.`:'Headline, body copy, dan CTA wajib diubah dari teks contoh sebelum desain diselesaikan.';pv.hidden=false;document.body.classList.add('pv-open');setTimeout(()=>$('[data-ed=close]',pv).focus(),20)};
 const closePv=()=>{pv.hidden=true;document.body.classList.remove('pv-open')};
 $$('[data-pvm]',el).forEach(b=>b.onclick=()=>{pvMode=b.dataset.pvm;$$('[data-pvm]',el).forEach(x=>x.classList.toggle('on',x===b));openPv()});
 $$('[data-ed]',el).forEach(b=>b.onclick=()=>{const a=b.dataset.ed;
  if(a==='undo')doUndo();else if(a==='redo')doRedo();
  else if(a==='snap'){snap();toast(`${ic('save',18)} Versi revisi tersimpan. Lihat tab <b>Revisi</b> untuk memulihkannya.`);A.sfx('stamp')}
  else if(a==='preview'||a==='finish'){openPv();A.sfx('pop')}
  else if(a==='close')closePv();
  else if(a==='done'){if(!essentials(d))return;snap('Versi final');st.final={d:JSON.parse(JSON.stringify(d)),at:new Date().toISOString()};save();closePv();A.sfx('chime');goTo('S28')}});
 const key=e=>{if(!pv.hidden&&e.key==='Escape'){closePv();return}if(e.target.closest('input,textarea,select'))return;const m=e.ctrlKey||e.metaKey;if(m&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?doRedo():doUndo()}else if(m&&e.key.toLowerCase()==='y'){e.preventDefault();doRedo()}};
 document.addEventListener('keydown',key);
 const ro=window.ResizeObserver?new ResizeObserver(fit):null;ro&&ro.observe(wrapEl);addEventListener('resize',fit);
 onLeave(()=>{document.removeEventListener('keydown',key);removeEventListener('resize',fit);ro&&ro.disconnect();onImgLoad=null;document.body.classList.remove('pv-open')});
 syncUI();paint();fontsReady(d).then(paint);hist();
 if(!st.design){persist();toast(`${ic('tap',18)} Klik elemen pada kanvas untuk mengeditnya. Baca tab <b>Brief</b> di panel kiri.`)}}});

/* ================= S28 · Hasil praktik & pengumpulan ================= */
S.S28=()=>{const f=st.final;if(!f)return{title:'Hasil Praktik',body:hero({tile:1,kicker:'EVALUASI AKHIR',title:'Hasil Praktik',icon:'check'})+wrap(`<div class="card empty-c rv">${ic('shapes',36)}<h3>Belum ada desain yang diselesaikan</h3><p class="muted">Buat desain di editor, cek dengan Preview, lalu tekan <b>Selesaikan Desain</b>.</p><button class="btn" data-go="S27">${ic('shapes',18)} Buka Editor Desain</button></div>`),};
 const sub=st.submit,stale=sub&&new Date(f.at)>new Date(sub.at),revised=st.design&&JSON.stringify(st.design)!==JSON.stringify(f.d);
 return{title:'Hasil Praktik',badge:'PRAKTIK BESAR',body:hero({tile:1,kicker:'EVALUASI AKHIR · HASIL PRAKTIK',title:'Hasil Praktik Anda',desc:`Diselesaikan ${new Date(f.at).toLocaleString('id-ID',{dateStyle:'long',timeStyle:'short'})}. Unduh hasilnya, lalu kumpulkan.`,icon:'check'})+wrap(
 `<div class="two res-g"><div class="feed-col rv"><div class="res-img" id="res-img"><div class="vcp-load">${ic('refresh',22)} Menyiapkan gambar…</div></div><div class="row center"><button class="btn o" id="dl-png">${ic('download',16)} Unduh PNG</button><button class="btn o" id="dl-pdf">${ic('doc',16)} Unduh PDF</button></div></div>
 <div class="stack"><div class="card rv"><span class="kick">${ic('check',14)} SWA-CEK DESAIN</span><ul class="ck-list">${ckHTML(f.d)}</ul><p class="muted">Swa-cek membantu Anda menilai desain sebelum dinilai fasilitator dengan kriteria copywriting, desain visual, integrasi, ketepatan informasi, dan keterbacaan.</p>${revised?`<p class="warnp">${ic('info',15)} Ada perubahan di editor yang belum diselesaikan. Buka editor lalu tekan <b>Selesaikan Desain</b> agar hasil ini diperbarui.</p>`:''}<div class="row"><button class="btn o" data-go="S27">${ic('edit',16)} Revisi Desain</button></div></div>
 <div class="card submit rv" id="sub-c"></div></div></div>`),
 
 init(el){let cv=null;const name='praktik-besar-'+slug(st.user.name);
  renderFinal(f.d).then(c=>{cv=c;$('#res-img',el).innerHTML=`<img src="${c.toDataURL('image/png')}" alt="Hasil desain Instagram Feed: ${esc(f.d.head)}">`});
  $('#dl-png',el).onclick=()=>{if(cv){dlPNG(cv,name);A.sfx('pop')}};$('#dl-pdf',el).onclick=()=>{if(cv){dlPDF(cv,name);A.sfx('pop')}};
  const box=$('#sub-c',el);
  const draw=(msg='')=>{const s=st.submit,st2=s&&new Date(st.final.at)>new Date(s.at);const via=D.submitUrl?'server':D.driveFolder?'drive':D.submitEmail?'email':'unduh';
   box.innerHTML=`<span class="kick">${ic('send',14)} PENGUMPULAN HASIL PRAKTIK</span>${s?`<div class="sub-ok ${st2?'stale':''}"><span>${ic(st2?'info':'check',20)}</span><div><b>${st2?'Versi terbaru belum dikumpulkan':'Hasil praktik sudah dikumpulkan'}</b><small>Kode bukti: <code>${s.code}</code> · ${new Date(s.at).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})} · ${{server:'PDF tersimpan di Google Drive',drive:'PDF diunggah ke folder Google Drive',email:'dikirim melalui email',unduh:'PDF diunduh untuk dikumpulkan'}[s.via]}</small></div></div>`:''}
   <p class="muted">${via==='server'?'Hasil praktik dibuat menjadi <b>PDF</b> (identitas, gambar desain, isi copy, dan swa-cek) lalu langsung tersimpan ke folder Google Drive fasilitator.':via==='drive'?`Hasil praktik dibuat menjadi <b>PDF</b> lalu diunduh, dan folder <b>Google Drive</b> pengumpulan terbuka di tab baru. Unggah PDF tersebut ke folder itu (tombol <b>+ Baru › Upload file</b> atau seret berkasnya).`:via==='email'?`Berkas PDF akan diunduh dan aplikasi email terbuka ke <b>${esc(D.submitEmail)}</b>. Lampirkan berkas PDF tersebut, lalu kirim.`:'Berkas PDF hasil praktik akan diunduh untuk diserahkan kepada fasilitator.'}</p>
   ${s&&s.via==='drive'&&D.driveFolder?`<p><a class="btn o" href="${D.driveFolder}" target="_blank" rel="noopener">${ic('link',16)} Buka folder Google Drive</a></p>`:''}
   ${msg}<button class="btn big" id="sub-go">${ic('send',18)} ${s?(st2?'Kumpulkan Versi Terbaru':'Kumpulkan Ulang'):'Kumpulkan Hasil Praktik'}</button>`;
   $('#sub-go',box).onclick=submit};
  const submit=async()=>{if(!cv)return;const b=$('#sub-go',box);b.disabled=true;b.innerHTML=`${ic('refresh',18)} Mengirim…`;
   const code='CPD-'+Date.now().toString(36).toUpperCase().slice(-6),at=new Date().toISOString(),dd=st.final.d,ck=checks(dd);
   const fname=`praktik-besar-${slug(st.user.name)}-${code}.pdf`,swacek=`${ck.filter(x=>x[1]).length}/9`;
   const pdf=reportPDF(cv,{code,rows:[['Nama',st.user.name],['Email',st.user.email],['Kode bukti',code],['Waktu',new Date(at).toLocaleString('id-ID',{dateStyle:'long',timeStyle:'short'})],['Brief',BRIEF.title],['Format',`Rasio ${dd.ratio} · Layout ${dd.layout}`],['Swa-cek',swacek]],copy:[['Headline',dd.head],['Body copy',dd.body],['CTA',dd.cta]]});
   const receipt=`BUKTI PENGUMPULAN PRAKTIK BESAR — ${D.short}\nKode: ${code}\nNama: ${st.user.name}\nEmail: ${st.user.email}\nWaktu: ${new Date(at).toLocaleString('id-ID')}\nBrief: ${BRIEF.title}\nSwa-cek: ${swacek}\n`;
   let via='unduh';
   try{if(D.submitUrl){via='server';const payload={kode:code,nama:st.user.name,email:st.user.email,waktu:at,brief:BRIEF.title,headline:dd.head,body:dd.body,cta:dd.cta,swacek,namaFile:fname,pdf:await blobURL(pdf)};const opt={method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)};let j=null;
     try{const r=await fetch(D.submitUrl,opt);j=await r.json()}catch(e){await fetch(D.submitUrl,{...opt,mode:'no-cors'})}/* balasan tak terbaca (CORS) → anggap terkirim */
     if(j&&!j.ok)throw new Error(j.error||'Server menolak berkas')}
    else if(D.driveFolder){via='drive';const w=window.open(D.driveFolder,'_blank');if(w)w.opener=null;dl(pdf,fname);if(!w)toast(`${ic('info',18)} Tab Google Drive diblokir browser. Tekan <b>Buka folder Google Drive</b> di bawah.`)}
    else{dl(pdf,fname);if(D.submitEmail){via='email';const sj=encodeURIComponent(`[${D.short}] Praktik Besar - ${st.user.name} - ${code}`),bd=encodeURIComponent(receipt+'\n(Lampirkan berkas PDF hasil praktik yang baru saja diunduh.)');setTimeout(()=>{location.href=`mailto:${D.submitEmail}?subject=${sj}&body=${bd}`},400)}}
   }catch(err){draw(`<p class="warnp">${ic('info',15)} Pengiriman gagal (periksa koneksi internet), lalu coba lagi.</p>`);A.sfx('buzz');return}
   st.submit={code,at,via};save();complete('final');A.sfx('fanfare');draw();
   };
  draw(stale?`<p class="warnp">${ic('info',15)} Desain sudah direvisi setelah dikumpulkan. Kumpulkan kembali versi terbaru.</p>`:'')}}};

/* ================= S24 · Congratulations ================= */
S.S24=()=>{const ok=allDone(),u=st.user||{name:''};
 const remain=`<ol class="act-list">${ACTS.map(a=>`<li class="${st.act[a.k]?'ok':''}"><span class="al-s">${ic(st.act[a.k]?'check':'clock',15)}</span><span>${a.t}</span>${st.act[a.k]?'':`<button class="btn o sm" data-go="${a.go}">Kerjakan</button>`}</li>`).join('')}</ol>`;
 return{top:false,body:`<section class="in-hero end"><div class="in-layers" aria-hidden="true"><span class="in-orb a" data-depth="30"></span><span class="in-orb b" data-depth="-40"></span>${ok?Array.from({length:26},(_,i)=>`<span class="conf" data-depth="${(i%5-2)*14}" style="left:${(i*37)%100}%;top:${(i*53)%90}%;--c:${['#6D28D9','#8B5CF6','#C4B5FD','#E5484D','#F6C14A'][i%5]};--d:${(i%7)*.4}s"><i></i></span>`).join(''):''}<svg class="in-wave w2" data-depth="22" viewBox="0 0 1440 320" preserveAspectRatio="none"><path d="M0 240 C300 190 520 300 820 250 S1260 190 1440 230 V320 H0Z"/></svg></div>
<div class="end-in"><div class="end-char" data-depth="-14">${char(ok?'wave':'point')}</div><div class="end-card">${ok?`<span class="kicker dark">${ic('trophy',14)} PROGRES 100%</span><h1>Congratulations!</h1><p>Selamat, <b>${esc(u.name)}</b>! Anda telah menyelesaikan seluruh aktivitas wajib: Latihan Materi 1, Latihan Materi 2, dan Praktik Besar. Sertifikat Anda sudah dapat diunduh.</p><div class="end-stats"><span><b>${st.quiz.m1q?st.quiz.m1q.best:'-'}</b><small>Latihan Materi 1</small></span><span><b>${st.quiz.m2q?st.quiz.m2q.best:'-'}</b><small>Latihan Materi 2</small></span><span><b>${ic('check',22)}</b><small>Praktik Besar</small></span></div><div class="row">${D.waUrl?`<a class="btn o" href="${D.waUrl}" target="_blank" rel="noopener">${ic('comment',18)} WhatsApp Group</a>`:''}</div>`
 :`<span class="kicker dark">${ic('clock',14)} PROGRES ${pct()}%</span><h1>Hampir sampai!</h1><p>Halaman Congratulations dan sertifikat terbuka setelah seluruh aktivitas wajib selesai. Selesaikan aktivitas berikut:</p>${remain}`}</div></div></section>`,
 init(){if(ok){A.sfx('applause')}}}};

/* ================= S29 · Sertifikat ================= */
/* Template: assets/img/sertif.png (nama contoh dihapus) → js/cert-bg.js (data URL, aman dibuka dari file lokal) */
const certBG=()=>new Promise(res=>{const go=()=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=window.CERT_BG};if(window.CERT_BG)return go();const sc=document.createElement('script');sc.src='js/cert-bg.js';sc.onload=go;sc.onerror=()=>res(null);document.head.append(sc)});
async function drawCert(){const W=1600,H=1131,cv=document.createElement('canvas');cv.width=W;cv.height=H;
 await Promise.all(['400 110px "Great Vibes"','600 20px "Nunito Sans"'].map(f=>document.fonts?document.fonts.load(f).catch(()=>{}):0));
 const c=cv.getContext('2d'),bg=await certBG();c.fillStyle='#FFFAEE';c.fillRect(0,0,W,H);if(bg)c.drawImage(bg,0,0,W,H);
 c.textAlign='center';c.textBaseline='alphabetic';
 /* nama peserta: huruf sambung, ukuran menyesuaikan panjang nama */
 const nm=st.user.name.trim(),NF=s=>`400 ${s}px "Great Vibes", "Segoe Script", cursive`;let fs=112;c.font=NF(fs);while(c.measureText(nm).width>820&&fs>48){fs-=2;c.font=NF(fs)}
 c.fillStyle='#4C1D95';c.save();c.shadowColor='rgba(76,29,149,.18)';c.shadowBlur=6;c.shadowOffsetY=2;c.fillText(nm,W/2,578);c.restore();
 /* garis ornamen di bawah nama */
 const L=490,R=1110,Y=614;c.strokeStyle='#5B4A6E';c.lineWidth=2;c.beginPath();c.moveTo(L,Y);c.lineTo(W/2-34,Y);c.moveTo(W/2+34,Y);c.lineTo(R,Y);c.stroke();
 c.fillStyle='#5B4A6E';c.beginPath();c.moveTo(W/2,Y-8);c.lineTo(W/2+10,Y);c.lineTo(W/2,Y+8);c.lineTo(W/2-10,Y);c.closePath();c.fill();
 [-22,22].forEach(dx=>{c.beginPath();c.arc(W/2+dx,Y,4,0,7);c.stroke()});
 /* nomor & tanggal terbit */
 const dt=new Date(st.cert.at).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
 c.fillStyle='#665C85';c.font='600 17px "Nunito Sans", sans-serif';c.fillText(`No. ${st.cert.no}  ·  Diterbitkan ${dt}`,W/2,1034);
 return cv}
S.S29=()=>{if(!allDone())return{title:'Sertifikat',body:hero({tile:1,kicker:'SERTIFIKAT',title:'Sertifikat Terkunci',desc:`Sertifikat hanya dapat diakses setelah seluruh aktivitas wajib selesai dan progres mencapai 100%. Progres Anda saat ini ${pct()}%.`,icon:'lock'})+wrap(`<div class="card rv"><span class="kick">${ic('check',14)} AKTIVITAS WAJIB</span><ol class="act-list">${ACTS.map(a=>`<li class="${st.act[a.k]?'ok':''}"><span class="al-s">${ic(st.act[a.k]?'check':'clock',15)}</span><span>${a.t}</span>${st.act[a.k]?'':`<button class="btn o sm" data-go="${a.go}">Kerjakan</button>`}</li>`).join('')}</ol><div class="qbar big"><i style="width:${pct()}%"></i></div></div>`),};
 if(!st.cert){st.cert={no:`COPDES/${new Date().getFullYear()}/${Date.now().toString(36).toUpperCase().slice(-6)}`,at:new Date().toISOString()};save()}
 return{title:'Sertifikat',badge:'100%',body:hero({tile:1,kicker:'SERTIFIKAT',title:'Sertifikat Anda',desc:'Selamat! Unduh sertifikat dalam format PNG atau PDF.',icon:'award'})+wrap(`<div class="card cert rv"><div class="cert-img" id="cert-img"><div class="vcp-load">${ic('refresh',22)} Menyiapkan sertifikat…</div></div><div class="row center"><button class="btn" id="c-png">${ic('download',16)} Unduh PNG</button><button class="btn o" id="c-pdf">${ic('doc',16)} Unduh PDF</button></div></div>`),
 init(el){let cv=null;const nm='sertifikat-copdes-'+slug(st.user.name);drawCert().then(c=>{cv=c;$('#cert-img',el).innerHTML=`<img src="${c.toDataURL('image/png')}" alt="Sertifikat penyelesaian pelatihan atas nama ${esc(st.user.name)}">`;A.sfx('chime')});
  $('#c-png',el).onclick=()=>{if(cv)dlPNG(cv,nm)};$('#c-pdf',el).onclick=()=>{if(cv)dlPDF(cv,nm)}}}};

/* ================= S30 · Hasil Belajar ================= */
S.S30=()=>{const p=pct(),q1=st.quiz.m1q,q2=st.quiz.m2q,sc=q=>q?`${q.best}`:'–';
 const rows=[['m1q','Latihan Materi 1 · 10 soal',q1?`Skor terbaik ${sc(q1)}`:'Belum dikerjakan','S11'],['m1p','Latihan Materi 1 · Praktik copywriting',st.practice.m1?`Formula ${st.practice.m1.f}`:'Belum dikerjakan','S12'],['m2q','Latihan Materi 2 · 10 soal',q2?`Skor terbaik ${sc(q2)}`:'Belum dikerjakan','S16'],['final','Sesi Praktik · Evaluasi Akhir',st.submit?`Dikumpulkan · ${st.submit.code}`:st.final?'Desain selesai, belum dikumpulkan':st.design?'Desain sedang dikerjakan':'Belum dikerjakan',st.final?'S28':'S23']];
 return{title:'Hasil Belajar',body:hero({tile:1,kicker:'HASIL BELAJAR',title:'Hasil Belajar',desc:'Pantau progres aktivitas wajib, nilai latihan, status praktik, dan akses sertifikat Anda.',icon:'chart',aside:`<div class="hub-mini"><span>${ring(p,100,150,10)}</span><div><b>${p}%</b><small>progres</small></div></div>`})+wrap(
 `<div class="res-stats">${[['quiz','Latihan Materi 1',sc(q1),q1&&q1.best>=70],['quiz','Latihan Materi 2',sc(q2),q2&&q2.best>=70],['shapes','Sesi Praktik',st.submit?'Selesai':'Belum',!!st.submit],['check','Aktivitas wajib',`${nDone()}/${ACTS.length}`,allDone()]].map((s,i)=>`<div class="rs rv ${s[3]?'ok':''}" style="--i:${i}"><span class="rs-ico">${ic(s[0],22)}</span><b>${s[2]}</b><small>${s[1]}</small></div>`).join('')}</div>
 <div class="card rv"><span class="kick">${ic('check',14)} AKTIVITAS WAJIB</span><ol class="act-list">${rows.map(r=>`<li class="${st.act[r[0]]?'ok':''}"><span class="al-s">${ic(st.act[r[0]]?'check':'clock',15)}</span><span>${r[1]}<small class="al-d">${r[2]}</small></span><button class="btn o sm" data-go="${r[3]}">${st.act[r[0]]?'Lihat':'Kerjakan'}</button></li>`).join('')}</ol><div class="qbar big"><i style="width:${p}%"></i></div></div>
 <div class="duo"><div class="card cert-cta rv ${allDone()?'open':''}"><span class="kick">${ic(allDone()?'award':'lock',14)} SERTIFIKAT</span><p>${allDone()?'Selamat! Seluruh aktivitas wajib selesai. Sertifikat Anda siap diunduh.':`Sertifikat terbuka setelah progres mencapai 100%. Progres Anda saat ini ${p}%.`}</p><button class="btn" data-go="${allDone()?'S29':'S30'}" ${allDone()?'':'disabled'}>${ic('award',16)} Lihat Sertifikat</button></div>
 <div class="card rv" style="--i:1"><span class="kick">${ic('list',14)} RANGKUMAN MATERI</span><p class="muted">Ulangi poin penting Materi 1–3 sebelum mengerjakan Sesi Praktik.</p><button class="btn o" data-go="S22">${ic('list',16)} Buka Rangkuman</button></div></div>`),
 }};

/* ================= S25 · Rujukan ================= */
S.S25=()=>({title:'Rujukan',body:hero({kicker:'DAFTAR PUSTAKA',title:'Referensi',icon:'book'})+wrap(`<div class="card rv"><ol class="refs">${D.refs.map((r,i)=>`<li><span>${i+1}</span><p><b>${r[0]}</b> ${r[1]}</p></li>`).join('')}</ol><div class="src"><b>Sumber gambar:</b> ${D.imgSources}</div></div>`),
});

/* ================= S26 · Pengembang ================= */
S.S26=()=>({title:'Pengembang',body:hero({kicker:'TIM PENGEMBANG MPI COPDES',title:D.teamLabel.replace('·','-'),desc:D.institusi,icon:'users'})+wrap(`<div class="team">${D.team.map((m,i)=>`<div class="card tm rv tilt" style="--i:${i}"><span class="av">${m.n.replace(/[\[\]]/g,'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('')}</span><b>${m.n}</b><small>NIM ${m.nim}</small></div>`).join('')}</div>
<div class="card dosen rv"><span class="kick">DOSEN PENGAMPU</span>${D.dosen.map(d=>`<p>${ic('user',18)} ${d}</p>`).join('')}<small class="muted">Mata kuliah Pengembangan Multimedia Pembelajaran · Kelas B 2024</small></div>`),
});

/* ---------- aksi global ---------- */
document.addEventListener('click',e=>{const fl=e.target.closest('.flip');if(fl){const on=fl.classList.toggle('on');fl.setAttribute('aria-pressed',on);A.sfx('flip');return}
 const g=e.target.closest('[data-go]');if(g&&!g.disabled){A.sfx('click');const t=$('#toast');if(t&&t.contains(g))t.classList.remove('show');goTo(g.dataset.go);return}
 const a=e.target.closest('[data-act]');if(!a)return;
 if(a.dataset.act==='sound'){A.toggle();$$('[data-act=sound]').forEach(b=>b.innerHTML=spk())}
 else if(a.dataset.act==='logout'){if(confirm('Ganti peserta? Seluruh progres, desain, dan identitas peserta di perangkat ini akan dihapus.')){try{localStorage.removeItem(KEY)}catch(err){}Object.assign(st,fresh());closeMenu();goTo('S01')}}});
let hv=0;document.addEventListener('pointerover',e=>{const h=e.target.closest&&e.target.closest('[data-hover]');if(h&&h!==hv){hv=h;A.sfx('hover')}else if(!h)hv=0},{passive:true});
if(!RM&&matchMedia('(hover:hover)').matches){
 document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('.tilt');$$('.tilt.tilting').forEach(x=>{if(x!==t){x.classList.remove('tilting');x.style.removeProperty('--rx');x.style.removeProperty('--ry')}});if(!t)return;const r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;t.classList.add('tilting');t.style.setProperty('--rx',(-py*6).toFixed(2)+'deg');t.style.setProperty('--ry',(px*8).toFixed(2)+'deg');t.style.setProperty('--mx',((px+.5)*100).toFixed(1)+'%');t.style.setProperty('--my',((py+.5)*100).toFixed(1)+'%')},{passive:true});
}
window.MPI={goTo,state:st,S};
goTo('S01');
})();
