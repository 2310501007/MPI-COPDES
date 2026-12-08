/* =========================================================
   MPI COPDES — konfigurasi & teks umum.
   Isi materi per scene ada di js/app.js (mengikuti JM & storyboard S01–S26).
   ========================================================= */
window.DATA={
title:'Pelatihan Komunikasi Informasi Visual untuk Meningkatkan Keterampilan Copywriting dan Desain Grafis',
short:'MPI COPDES',
sasaran:'Karyawan Divisi Media dan Informasi Rumah Sakit Swasta',
institusi:'Program Studi S1 Teknologi Pendidikan · Fakultas Ilmu Pendidikan · Universitas Negeri Jakarta',
teamLabel:'Tim 2 · Kelas B 2024',

/* Nama akun & brand fiktif untuk contoh feed buatan tim */
brand:'Rumah Sakit Kita',
handle:'rumahsakitkita',

/* Pengumpulan hasil Praktik Besar (S28) — berkas yang dikumpulkan berupa PDF
   (identitas, kode bukti, gambar desain, isi copy, dan skor swa-cek).
   1) driveFolder: tautan folder Google Drive tujuan. Saat peserta menekan "Kumpulkan",
                   PDF diunduh lalu folder Drive terbuka di tab baru untuk diunggah peserta.
                   Atur akses folder: Bagikan > "Siapa saja yang memiliki link" > Editor.
   2) submitUrl  : (opsional, otomatis penuh) URL Web App Google Apps Script. Jika diisi, PDF
                   langsung tersimpan ke folder Drive tanpa unggah manual, dan tercatat di
                   spreadsheet rekap. Kode & cara pasang: lihat apps-script/Code.gs.
                   Jika submitUrl diisi, driveFolder tidak dipakai untuk pengumpulan.
   3) submitEmail: alamat email fasilitator (dipakai jika driveFolder & submitUrl kosong).
   Jika semuanya kosong, peserta hanya mengunduh PDF untuk diserahkan manual. */
driveFolder:'https://drive.google.com/drive/folders/1t0PSSPDKxn5Xc1PBvEZKglXchyoOYNTL?usp=drive_link',
submitUrl:'https://script.google.com/macros/s/AKfycbzClBswSv61pKCA3lVmMQ8YlS3NtIQsT3m1fomj1-MmtdMaomsXYw5RMnz7LOrC6g2sRg/exec',
submitEmail:'',
waUrl:'',

/* Umpan balik AI untuk body copy (Praktik Copywriting, S12) — OPSIONAL, nonaktif bawaan.
   Ubah ke true SETELAH apps-script/Code.gs versi terbaru dideploy dan Script Property
   ANTHROPIC_API_KEY diisi (lihat petunjuk di Code.gs). Body copy peserta akan dikirim ke
   Claude API (Anthropic). Analisis otomatis di browser tetap berjalan tanpa fitur ini. */
aiFeedback:false,          /* Tautan WhatsApp Group (halaman Congratulations), opsional */

/* Logo kampus/prodi di sampul (S01). Isi path gambar, mis. 'assets/img/logo-unj.png'. */
logos:[],

/* Gambar asli (opsional). Jika diisi, gambar menggantikan ilustrasi tiruan.
   Contoh: upgrade:'assets/img/poster-upgrade.jpg' */
img:{
  upgrade:'',   /* S08 Poster Radjak Hospital "Gratis Upgrade 1 Kelas" */
  abu:'',       /* S11 Poster Radjak Hospital "Waspada Abu Vulkanik" */
  s17:'',       /* S17 Contoh "Measure Your Blood Pressure" */
  s18:'',       /* S18 Foto contoh Pemeriksaan Kesehatan Gratis */
  s19:''        /* S19 Foto contoh Jangan Abaikan Tekanan Darahmu */
},
/* Video YouTube. m1 tampil di atas materi formula (Materi 1).
   Ganti id jika tim ingin memakai video lain. */
videos:{
  m1:{id:'icU6y1DsejQ',title:'Menggunakan Formula AIDA dalam Copywriting',channel:'Yuliani the Dumb Me'},
  m2:{id:'UB5q7-RE2oc',title:'Layout dan Komposisi Dalam Desain | Belajar Desain Grafis (5/6)',channel:'Creative Academy Indonesia'},
  m3:{id:'J4b-BPaeMYs',title:'Cara Bikin Feed IG di Canva untuk Pemula',channel:'Desainer Pemula'}
},
imgSources:'[Sitasi poster Radjak Hospital dan gambar contoh S17–S19 menyusul]',

team:[
  {n:'Nadya Raisa Alifah Aditya',nim:'1101624034',foto:'assets/img/team/nadya.jpg'},
  {n:'Saidah Syafira Dwiyanti',nim:'1101624090',foto:'assets/img/team/saidah.jpg'},
  {n:'Nadira Zahra Deasyanti',nim:'1101624006',foto:'assets/img/team/nadira.jpg'},
  {n:'Nazwa Nayla Azzahra',nim:'1101624097',foto:'assets/img/team/nazwa.jpg'}
],
dosen:['Kunto Imbar Nursetyo, S.Pd., M.Pd.','Resti Utami, M.Pd.'],

refs:[
  ['Handley, A.','<i>Everybody Writes: Your Go-To Guide to Creating Ridiculously Good Content</i>. Wiley.'],
  ['Bly, R. W.','<i>The Copywriter’s Handbook</i>. Henry Holt and Company.'],
  ['HubSpot Blog','Artikel tentang copywriting, formula AIDA/PAS, dan CTA (blog.hubspot.com).'],
  ['Hootsuite Blog','Panduan Instagram marketing dan Instagram Insights (blog.hootsuite.com).'],
  ['Canva Design School','Materi dasar desain dan tutorial Canva (canva.com/learn).'],
  ['Instagram for Business / Meta Business Help Center','(business.instagram.com).'],
  ['Copyblogger','Artikel formula copywriting (copyblogger.com).'],
  ['Badan Bahasa Kemendikbud','<i>Pedoman Umum Ejaan Bahasa Indonesia (PUEBI/EYD V)</i> dan KBBI Daring (kbbi.kemdikbud.go.id).'],
  ['Williams, R.','<i>The Non-Designer’s Design Book</i>. Peachpit Press.'],
  ['Instagram Creators','Panduan konten dan insight (creators.instagram.com).']
],

icons:{user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',spk:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 10 18.7l1-1"/>',chev:'<path d="M6 9l6 6 6-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.2"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',text:'<path d="M5 6h14M12 6v13M9 19h6"/>',chart:'<path d="M4 20V4M4 20h16M8 15l4-4 3 3 5-6"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
comment:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
share:'<path d="M22 3L11 13M22 3l-7 18-4-8-8-4z"/>',
bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
type:'<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
shapes:'<circle cx="7" cy="7" r="4"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M17 3l4 7h-8z"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
sparkle:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
form:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3.5 2.6 3.5 6"/>',
book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-7"/>',
refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8M20 3v5h-5"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
tap:'<path d="M9 11V5a2 2 0 0 1 4 0v5l5 1.5c1 .3 1.5 1.3 1.2 2.3L18 19H10l-4-5a1.6 1.6 0 0 1 2.5-2z"/>',
drag:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
present:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21l4-5 4 5"/><path d="M10 8l4 2-4 2z"/>',
expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
play:'<path d="M8 5l11 7-11 7z"/>',
cards:'<rect x="8" y="3" width="12" height="16" rx="2"/><path d="M5 6v13a2 2 0 0 0 2 2h9"/>',
download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h10"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
upload:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
alignl:'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
alignc:'<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>'}
};
