// Isi website: proyek dan video. Ubah teks di sini tanpa menyentuh kode lain.
const BAB=['Brand & Campaign','Motion & Video','Creative Strategy','Identity & Experience','Commercial Design'];
// id, nama, warna, warna teks, bab, kalimat, peran, tahun, video sampul, blok isi
const PROYEK=[
{id:'karada-stretch',n:'Karada Stretch',c:'#2955a6',t:'#fff',b:1,s:'Memperkenalkan merek baru KARADA lewat satu pertanyaan: seberapa jauh tubuhmu bisa bergerak?',peran:'Creative Designer, KARADA Indonesia',th:'Diluncurkan awal 2027',lp:'stretch',isi:[
 ['main','stretch'],
 ['tiga',[['Tantangan','KARADA sudah dikenal lewat Seitai. Karada Stretch perlu tampil sebagai layanan baru yang lebih aktif, tanpa kehilangan hubungan dengan merek induknya.'],['Pendekatan','Biru dan kuning dibawa ke teaser, konten peluncuran, seragam, hingga storefront.'],['Seragam front desk','Lengkung kuning dari jersey pindah ke sisi pinggang, sehingga terapis dan front desk terbaca sebagai satu tim.']]],
 ['motion',['stretch']],
 ['kisi',[['siluet','','Siluet peregangan dari teaser']]],
 ['pasang',[['stkv',1500,1875,'Key visual Karada Stretch'],['fd',966,1688,'Seragam front desk']]],
 ['kisi',[['storefront','asli','Rancangan storefront']]]]},
{id:'natur-e',n:'Natur-E',c:'#2a8a45',t:'#fff',b:1,s:'Menghadirkan tampilan yang bersih dan minimalis, agar Natur-E terepresentasikan secara tepat di setiap kanal komunikasinya.',peran:'Graphic Designer, PT Kana Cipta Media',th:'2022–2023',isi:[
 ['tiga',[['Tantangan','Beragam jenis produk perlu tampil dengan identitas yang sama kuat, sambil terus hadir setiap hari di media sosial.'],['Pendekatan','Pesan utama dijaga agar cepat tertangkap dan karakter Natur-E yang bersih tetap terasa di setiap format.']]],
 ['kisi',[['z8','','Billboard Natur-E'],['ne9','s3',''],['ne2','s3','']]],
 ['angka',[['5','stories per hari'],['3','feed per minggu'],['2–3','reels per minggu']]],
 ['kisi',[['ne14','',''],['ne15','s4','Motion presentasi di ruang rapat'],['ne13','s2','']]]]},
{id:'house-kari',n:'House Kari',c:'#b3131b',t:'#fff',b:1,s:'Membuat kari Jepang terasa dekat dengan dapur sehari-hari.',peran:'Graphic Designer, PT Kana Cipta Media',th:'2022–2024',isi:[
 ['tiga',[['Tantangan','House Kari ala Jepang perlu tampil menarik sekaligus informatif, agar konsumen terdorong mencoba memasaknya.'],['Pendekatan','Key visual minimalis yang memadukan vektor dan foto manusia dijaga konsisten di feed, reels, YouTube, website, dan iklan banner.'],['Japanese Curry Boost Energy','Acara promosi dan demo masak bertema olahraga. Tenda, backdrop, kubus, dan undangan digital dirancang dalam satu tampilan.']]],
 ['kisi',[['z4','',''],['z6','s3',''],['z12','s3','']]],
 ['padu',[['z26','Tenda acara'],['z24','Kubus acara','50% 50%']]],
 ['kisi',[['z23','s3','Backdrop'],['z25','s3','']]]]},
{id:'kampanye',n:'Kampanye KARADA',c:'#ff5c35',t:'#2a0b02',b:2,pos:'14% 50%',s:'Satu pesan promo, dirancang ulang untuk setiap layar tempatnya tayang.',peran:'Konsep, motion graphic, dan penyuntingan',th:'2025–2026',lp:'kampanye',isi:[
 ['main','kampanye'],
 ['tiga',[['Iklan berbayar','Hampir semua video promo tayang sebagai iklan berbayar.'],['Dua orientasi','Versi horizontal untuk layar TV, versi vertikal untuk ponsel.'],['Peluncuran website','Tampilan produk digital diubah menjadi cerita berdurasi 43 detik.']]],
 ['motion',['purple','fx-sudirman','website','kemerdekaan','double-points','iklan-agustus','flash-treat','graha-mandiri','referral']]]},
{id:'masterclass',n:'Masterclass',c:'#ff3b1a',t:'#fff',b:2,pos:'50% 30%',s:'Keahlian yang diceritakan oleh ahlinya.',peran:'Ide, pengambilan video, penyuntingan, dan penempatan',th:'KARADA Indonesia',lp:'masterclass',isi:[
 ['tiga',[['Dari kunjungan menjadi series','Kunjungan Master Trainer dari Jepang dikembangkan menjadi sebuah series.'],['Satu tangan','Ide, pengambilan video, penempatan, dan tujuannya dikerjakan dari satu tangan.'],['Dua bahasa','Subtitle bahasa Jepang dan Indonesia menjaga pesannya tetap utuh.']]],
 ['motion',['masterclass-1','masterclass-2']]]},
{id:'aw-reels',n:'A&W Reels',c:'#5a2a12',t:'#fff',b:2,s:'Membuka video dengan situasi yang langsung dikenali penontonnya.',peran:'Produksi konten dan talent, PT Kana Cipta Media',isi:[
 ['tiga',[['Lingkup','Produksi Reels dan TikTok untuk A&W Indonesia, dari komposisi kamera sampai jalannya pengambilan gambar.'],['Karakter','Setiap video dijaga sesuai dengan konsep visual dan karakter mereknya.']]],
 ['kisi',[['aw','polos','Tiga Reels A&W di layar ponsel']]],
 ['angka',[['12,2 rb','Ketika doi pinjem HP'],['55,1 rb','Ketika ayang dikasih hati minta jantung'],['16,1 rb','Perbedaan makan sendiri dan bareng ayang']]],
 ['catat','Jumlah tayangan dicatat pada 2025, tiga bulan setelah setiap video terbit.']]},
{id:'invetra',n:'Invetra',c:'#dfe2e7',t:'#111',b:2,s:'Membuat platform trading berjangka terasa dekat dan mudah dipercaya, lewat dua video berdurasi satu menit.',peran:'Editor dan motion designer, seluruh pascaproduksi',th:'Juni 2026, freelance',lp:'invetra',isi:[
 ['main','invetra'],
 ['tiga',[['Ritme','Dari alur cerita yang sudah ditentukan, setiap potongan diatur temponya supaya penonton bertahan sampai akhir.'],['Gerak','Tampilan aplikasi dan langkah deposit dianimasikan dari nol, sehingga layanan yang rumit bisa dipahami sambil menonton.'],['Suara dan warna','Musik, efek suara, dan warna disatukan di tahap akhir, sampai kedua video siap tayang.']]],
 ['motion',['invetra-deposit']]]},
{id:'seasonal-screen',n:'Seasonal Screen',c:'#e8391f',t:'#fff',b:3,s:'Treatment yang sama, suasana baru setiap bulan.',peran:'Penggagas konsep, arahan kreatif, dan motion',th:'Mulai Januari 2027',lp:'seasonal',isi:[
 ['main','seasonal'],
 ['tiga',[['Tantangan','Layar yang diputar setiap hari mudah menjadi latar. Pelanggan butuh alasan baru untuk melihatnya.'],['Pendekatan','Setiap bulan mengangkat satu momen keseharian, lalu ditutup dengan treatment KARADA.'],['Dua belas tema','Disusun untuk satu tahun, sehingga layar outlet selalu punya cerita baru tanpa bergantung pada promo.']]],
 ['motion',['seasonal']],
 ['kisi',[['okt','','Oktober, Bulan produktif']]]]},
{id:'merchandise-corner',n:'Merch Corner',c:'#ffe3d8',t:'#2a0b02',b:3,s:'Cara membawa pulang pengalaman treatment ke keseharian.',peran:'Penggagas konsep dan arahan kreatif',th:'Mulai Januari 2027',isi:[
 ['main','merch'],
 ['tiga',[['Tantangan','Merchandise harus terlihat dan mudah dijangkau, sementara ruang di setiap outlet terbatas.'],['Pendekatan','Satu display portable dirancang untuk tiga fungsi: menarik perhatian, menata stok, dan menjadi daya tarik utama di acara.'],['Ukuran','150 × 40 × 30 cm, tiga susun, dapat dilipat.']]],
 ['kisi',[['mcout','','Display di dalam outlet'],['mc4','','Satu objek dari semua sisi']]]]},
{id:'booth',n:'Booth KARADA',c:'#ffb59a',t:'#2a0b02',b:4,s:'Membawa layanan KARADA ke tengah mal, dari visual 3D sampai file potong.',peran:'Graphic Design Specialist, KARADA Indonesia',th:'2026',lp:'booth',isi:[
 ['main','booth'],
 ['tiga',[['Tantangan','Pengunjung mal hanya lewat beberapa detik. Booth harus menjelaskan layanannya sebelum mereka berlalu.'],['Pendekatan','Struktur utamanya netral, sehingga ornamen musiman bisa ditambah atau dilepas.'],['Sekarang','Setelah Imlek 2026, booth yang sama terus dipakai di 3–4 aktivasi setiap bulan.']]],
 ['kisi',[['booth3d','','Rancangan 3D']]],
 ['motion',['booth']]]},
{id:'rooted-rising',n:'Rooted & Rising',c:'#ffbd2e',t:'#2a0b02',b:4,s:'Identitas Employee Gathering 2026 yang mempertemukan sekitar 200 karyawan KARADA Indonesia dan petinggi dari Jepang.',peran:'Konsep identitas dan arahan kreatif acara',th:'2026',lp:'rooted',isi:[
 ['main','rooted'],
 ['kisi',[['panggung','','Lambang di layar panggung'],['gantung','','Jaket, jersey, dan tas'],['polaj','','Pola jersey'],['polat','','Pola tas']]]]},
{id:'corporate-kit',n:'Corporate Kit',c:'#e4d0b8',t:'#2a0b02',b:4,s:'Merancang barang yang ingin dipakai, bukan sekadar barang yang diberi logo.',peran:'Creative Designer, KARADA Indonesia',th:'2025–2026',isi:[
 ['tiga',[['Tantangan','Aset kantor dipakai karyawan dan diterima tamu perusahaan. Setiap barang harus berguna, sekaligus langsung dikenali sebagai milik KARADA.'],['Pendekatan','Seluruh rangkaian dibangun dari konsep pertama sampai file cetaknya, sehingga desain mengikuti bentuk produknya sejak awal.'],['Topi lari','Sisi kiri dan kanan memakai bahan jaring agar sirkulasi udaranya terjaga, bagian lain memakai parasut yang ringan.']]],
 ['kisi',[['podium','','Topi, notebook, dan gift card'],['hatpola','polos','Pola topi lari'],['jaket','kit','Jaket staf'],['tote','','Tote bag']]]]},
{id:'kalender',n:'Kalender 2027',c:'#8fcfd6',t:'#0c3942',b:4,s:'Dua belas bulan bersama Honepi, dari malam tahun baru sampai pohon Natal.',peran:'Konsep cerita, arahan ilustrasi, dan layout',th:'Kalender meja A5',isi:[
 ['tiga',[['Tantangan','Kalender harus cukup menarik untuk disimpan di meja pelanggan selama satu tahun.'],['Pendekatan','Setiap bulan diberi cerita keseharian Indonesia, dengan maskot Honepi sebagai tokoh tunggalnya. Cahaya, gradasi, dan warnanya dijaga sebagai satu dunia.']]],
 ['kisi',[['cover','','Sampul'],['hero','','Sampul dan halaman Januari'],['kartu','','Dua belas ilustrasi']]]]},
{id:'fifgroup',n:'FIFGROUP',c:'#1f5fd0',t:'#fff',b:5,s:'Membuat pesan pembiayaan cepat dipahami, dari halte sampai reels.',peran:'Graphic Designer, PT Kana Cipta Media',isi:[
 ['tiga',[['Lingkup','Key visual dikembangkan ke media luar ruang, roll banner, poster kereta, feed, stories, dan reels FIFCLUB.']]],
 ['kisi',[['z31','','Poster kereta'],['z29','s4','Halte'],['z32','s2','']]]]},
{id:'johnsons',n:'Johnson’s Baby',c:'#9fe0d8',t:'#0c3b3a',b:5,s:'Kemasan hadiah yang menyampaikan kelembutan sebelum kotaknya dibuka.',peran:'Freelance Graphic Designer, BERT’s',th:'2024',isi:[
 ['tiga',[['Pendekatan','Desain kemasan menonjolkan kelengkapan produk dan momen memberi hadiah, lalu dikerjakan sampai pola potong yang siap diproduksi.']]],
 ['kisi',[['z68','t3 dekat','Hasil jadi'],['z69','t3','Pola potong kemasan']]]]},
{id:'listerine-kenvue',n:'Listerine, Kenvue',c:'#0b6370',t:'#fff',b:5,s:'Menerjemahkan brief merek global menjadi materi yang jelas untuk pasar Indonesia.',peran:'Freelance Graphic Designer, BERT’s',th:'2024',isi:[
 ['tiga',[['Lingkup','Konten Listerine serta visual kampanye Neutrogena dan Aveeno Baby dikembangkan untuk e-commerce dan media sosial.']]],
 ['kisi',[['z34','s3 pas','Neutrogena'],['z35','s3 pas','Aveeno Baby'],['z36','pas','Kampanye Kenvue 12.12']]]]},
{id:'trijee',n:'Trijee Sportswear',p:'Trijee',c:'#19b5bd',t:'#062f33',b:5,s:'Menjaga satu karakter merek, dari layar ponsel sampai rak konsinyasi.',peran:'Graphic Designer',th:'April–Juni 2025',isi:[
 ['tiga',[['Lingkup','Pekerjaannya mencakup desain media sosial dan website, retouch hasil photoshoot, materi cetak, dan kebutuhan konsinyasi di toko.']]],
 ['kisi',[['z44','pas','Rak konsinyasi'],['z43','s4 pas',''],['z45','s2 pas','']]]]},
{id:'hobijam',n:'Hobijam',c:'#121317',t:'#fff',b:5,s:'Memberi ruang pada detail, agar jam mewah berbicara lewat pengerjaannya.',peran:'Freelance Graphic Designer',isi:[
 ['tiga',[['Pendekatan','Komposisi dibuat tenang dan cahaya diarahkan ke detail produk, untuk memperkuat posisi Hobijam sebagai kurator jam tangan mewah.']]],
 ['kisi',[['laptop','','Banner di beranda Hobijam'],['z61','',''],['hj57','s3',''],['hj64','s3',''],['hj55','s3',''],['hj63','s3',''],['butik','','Visual di layar butik']]]]}
];
// id: nama, detik, bentuk layar, awal cuplikan, proyek
const VIDEO={
christmas:['Christmas Voucher',20,'tv',8,'kampanye'],'free-trial':['Free Trial 10 Menit',18,'led',9,'kampanye'],purple:['Purple Jakarta',34,'tv',14,'kampanye'],kemerdekaan:['Hari Kemerdekaan',22,'tv',8,'kampanye'],'iklan-agustus':['Iklan Agustus',34,'tv',14,'kampanye'],'graha-mandiri':['Exhibition Graha Mandiri',24,'tv',8,'kampanye'],
seasonal:['Seasonal Screen, Januari',15,'tv',2,'seasonal-screen'],
'merry-treatmas':['Merry Treatmas',20,'hp',0,'kampanye'],'fx-sudirman':['Promo fX Sudirman',18,'hp',1,'kampanye'],website:['Peluncuran website',43,'hp',14,'kampanye'],'double-points':['Double Points App',15,'hp',2,'kampanye'],'flash-treat':['Flash Treat',16,'hp',1,'kampanye'],referral:['App Referral',43,'hp',16,'kampanye'],
'masterclass-1':['The KARADA Standard',91,'hp',0,'masterclass'],'masterclass-2':['Beyond the Technique',52,'hp',2,'masterclass'],
'invetra-merek':['Invetra, video merek',71,'tv',20,'invetra'],'invetra-deposit':['Invetra, panduan deposit',61,'tv',22,'invetra'],
stretch:['Karada Stretch, teaser',18,'feed',1,'karada-stretch'],rooted:['Rooted & Rising, motion logo',13,'panggung',3,'rooted-rising'],booth:['Booth KARADA',20,'hp',0,'booth']};
const ACARA=[['Layar TV dan mal',['christmas','free-trial','purple','kemerdekaan']],['Video merek',['invetra-merek','invetra-deposit']],['Series',['masterclass-1','masterclass-2']],['Iklan ponsel',['merry-treatmas','fx-sudirman','website','double-points']],['Peluncuran dan acara',['stretch','rooted','booth']],['Layar outlet',['seasonal']]];
// detik pergantian adegan di video merek Invetra
const POTONGAN=[1.6,2.33,3,3.67,4.3,7.13,8.93,13.43,16.47,20.47,23.5,25.3,27.23,28.3,31.67,32.67,33.67,34.67,35.67,39.53,43.17,46.2,48.7,51.2,54.17,54.87,65.93];

// versi PDF: halaman awal setiap bagian, nama, dan warnanya (kosong berarti mengikuti warna proyek)
const BERKAS='pdf/Portofolio Habiburrahman Achmad.pdf';
const LEMBAR=[[1,'Sampul','#cfcfcf'],[2,'Profil','#cfcfcf'],[4,'Brand & Campaign','#8b8b8b'],[5,'karada-stretch'],[10,'natur-e'],[15,'house-kari'],[17,'Motion & Video','#8b8b8b'],[18,'kampanye'],[22,'masterclass'],[23,'aw-reels'],[24,'invetra'],[26,'Creative Strategy','#8b8b8b'],[27,'seasonal-screen'],[29,'merchandise-corner'],[32,'Identity & Experience','#8b8b8b'],[33,'booth'],[35,'rooted-rising'],[40,'corporate-kit'],[45,'kalender'],[49,'Commercial Design','#8b8b8b'],[50,'fifgroup'],[51,'johnsons'],[52,'listerine-kenvue'],[53,'trijee'],[54,'hobijam'],[57,'Kontak','#cfcfcf']],JML=57;
