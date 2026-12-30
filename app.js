const API_KEY = window.ENV?.NEWS_API_KEY || '[REDACTED_NEWSAPI_KEY]';

// SUPABASE CONFIGURATION
const SUPABASE_URL = window.ENV?.SUPABASE_URL || 'https://cdlirubbmeayfwklnnyu.supabase.co';
const SUPABASE_ANON_KEY = window.ENV?.SUPABASE_ANON_KEY || '[REDACTED_SUPABASE_ANON_KEY]';
let supabaseClient = null;
function initSupabase() {
    if (!supabaseClient && typeof supabase !== 'undefined') {
        supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    return supabaseClient;
}
initSupabase();

/* ===== BAHASA / i18n (Nav + Footer + Mobile Drawer) =====
   Default: Bahasa Indonesia. Pilihan disimpan ke localStorage. */
const LANG_STORAGE_KEY = 'smartdrip_lang';
const LANG_DEFAULT = 'id';

const I18N = {
    id: {
        'nav.home': 'Beranda',
        'nav.about': 'Tentang Kami',
        'nav.history': 'Sejarah Kami',
        'nav.products': 'Produk',
        'nav.brew': 'Panduan Brew',
        'nav.contact': 'Kontak',
        'nav.track': 'Lacak',
        'nav.cart': 'Keranjang',
        'auth.login': 'Masuk',
        'auth.account': 'Akun Saya',
        'auth.logout': 'Keluar',
        'footer.explore': 'Jelajahi',
        'footer.eyebrow': 'Punya ide atau masukan? Kami siap mendengar.',
        'footer.title': 'Setiap tetes,<br><em>ada cerita</em>',
        'footer.sub': 'Ceritakan selera kopimu, kita bantu seduhkan jadi kenyataan.',
        'footer.cta': 'Diskusi via WhatsApp <span aria-hidden="true">&#8599;</span>',
        'footer.brand': 'Smart Drip Coffee &mdash; seduh kopi enak tanpa ribet.',
        'footer.note': 'Komplain, masukan, dan saran boleh dikirim lewat email.',
        'footer.copyright': '&copy; 2026 Smart Drip Coffee &mdash; Kreasi Guna. Hak cipta dilindungi.',
        'footer.tag': 'Seduh lebih mudah, cerita lebih hangat.',
        'footer.admin': 'Admin Login',
        'footer.backtop': 'Ke atas <span aria-hidden="true">&uarr;</span>',
        'footer.contactus': 'Hubungi kami',
        'lang.id': 'IDN',
        'lang.en': 'EN',
        'home.hero.sub': 'Seduh dengan pintar, nikmati lebih baik. Rasakan kopi premium Indonesia dengan cara paling praktis.',
        'home.hero.quote': '"Rasa terbaik dari pegunungan Nusantara, langsung di cangkirmu."',
        'home.hero.cta1': 'Jelajahi Produk',
        'home.hero.cta2': 'Cerita Kami',
        'home.adv.title': 'Kenapa Harus Drip Bag?',
        'home.adv.sub': 'Menjembatani kecepatan kopi instan dengan kualitas seduh kafe profesional yang tanpa kompromi.',
        'home.adv.1t': 'Seduh 3 Menit',
        'home.adv.1p': 'Kopi specialty sungguhan, siap dalam waktu merebus air. Tanpa mesin.',
        'home.adv.2t': 'Grade Specialty',
        'home.adv.2p': 'Biji Single Origin baru di-roast dari daerah kopi paling ikonik di Indonesia.',
        'home.adv.3t': 'Tanpa Ribet',
        'home.adv.3p': 'Filter mandiri. Tinggal tetes, buang, nikmati. Tanpa cuci, tanpa repot.',
        'home.journey.title': 'Dari Puncak ke Kantong',
        'home.step1.k': '01. SUMBER ETIS',
        'home.step1.t': 'Ketinggian Terbaik',
        'home.step1.p': 'Kami membeli langsung dari petani kecil di Gayo dan Priangan, menjamin harga adil dan seleksi panen terbaik.',
        'home.step2.k': '02. ROAST PRESISI',
        'home.step2.t': 'Kesegaran Terkunci',
        'home.step2.p': 'Biji kami di-roast dalam batch kecil dengan profil presisi yang menonjolkan karakter alami tanah Indonesia.',
        'home.step3.k': '03. KEMASAN PINTAR',
        'home.step3.t': 'Aroma Terjaga',
        'home.step3.p': 'Setiap drip bag di-flush nitrogen dan disegel dengan bahan food grade agar aroma &ldquo;baru di-roast&rdquo; bertahan sampai kamu membukanya.',
        'home.featured.title': 'Pilihan Unggulan',
        'home.featured.all': 'Lihat Semua Produk',
        'home.mission.title': 'Misi Kami',
        'home.mission.p': 'Diproduksi oleh <strong>Kreasi Guna</strong>, kami bertujuan memperkenalkan cita rasa kopi premium Indonesia kepada lebih banyak orang dengan cara mudah dan praktis, sambil tetap menjaga kualitas tertinggi.',
        'home.testi.title': 'Kata Pelanggan Kami',
        'home.testi.sub': 'Ulasan & pengalaman nyata dari para penikmat Smart Drip Coffee.',
        'home.testi.more': 'Lihat Semua Ulasan',
        'home.testi.less': 'Lihat Lebih Sedikit',
        'testi.none': 'Belum ada ulasan yang disetujui saat ini.',
        'news.read': 'Baca Selengkapnya',
        'about.story.title': 'Cerita Kami',
        'about.story.p1': '<strong>Smart Drip Coffee</strong> lahir dari kecintaan mendalam terhadap kekayaan kopi Indonesia. Kami percaya bahwa setiap biji kopi menyimpan cerita dari tanah tempat ia tumbuh &mdash; dari pegunungan Gayo di Sumatera hingga lereng Priangan di Garut, Jawa Barat.',
        'about.story.p2': 'Diproduksi oleh <strong>Kreasi Guna</strong>, kami hadir untuk memperkenalkan cita rasa kopi premium Indonesia kepada lebih banyak orang &mdash; dengan cara yang mudah, praktis, namun tetap mempertahankan kualitas tertinggi. Setiap drip bag kami dikemas dengan biji kopi yang dipilih secara selektif, di-roast fresh, dan dikemas dalam kemasan food grade yang menjaga kesegaran aroma hingga ke tangan Anda.',
        'about.f1': 'Single Origin',
        'about.f2': 'Seduh Pintar',
        'about.mission.title': 'Misi Kami',
        'about.mission.p': 'Kami hadir untuk memperkenalkan cita rasa kopi premium Indonesia kepada lebih banyak orang &mdash; dengan cara yang mudah, praktis, namun tetap mempertahankan kualitas tertinggi.',
        'about.origins.title': 'Asal Biji Kopi Kami',
        'about.gayo.t': 'Pegunungan Gayo',
        'about.gayo.p': 'Sumatera, 1.200 &ndash; 1.700 mdpl. Terkenal dengan cita rasa earthy yang kompleks dan body yang penuh.',
        'about.priangan.t': 'Lereng Priangan',
        'about.priangan.p': 'Garut, Jawa Barat. Terkenal dengan keasaman yang cerah dan finish manis berbuah.',
        'hist.hero.t': 'Sejarah Kopi',
        'hist.hero.sub': 'Legenda Ethiopia Hingga Era Modern Nusantara &bull; &plusmn;5 menit baca',
        'hist.summary': '<strong>Ringkasan Eksekutif:</strong> Sejarah kopi bermula di hutan Ethiopia pada abad ke-9 M dan menyebar ke seluruh dunia. Dari budidaya awal di Yaman oleh kaum Sufi, hingga revolusi kedai kopi di Eropa. Di Indonesia, jejak kopi dimulai sejak era VOC tahun 1696, melewati masa Tanam Paksa (Cultuurstelsel), hingga kini menjadi produsen kopi spesialti terbaik dunia.',
        'hist.stat1': 'Legenda Kaldi di Ethiopia',
        'hist.stat2': 'Kedai kopi pertama Istanbul',
        'hist.stat3': 'VOC bawa kopi ke Jawa',
        'hist.stat4': 'Produsen kopi Indonesia',
        'hist.e1.t': 'Awal Mula di Ethiopia',
        'hist.e1.p': 'Kisah kopi bermula di wilayah <strong>Kaffa, Ethiopia</strong>. Menurut legenda, seorang gembala bernama <strong>Kaldi</strong> memperhatikan kambingnya yang menjadi sangat lincah setelah memakan buah kopi merah dari pohon liar. Ethiopia hingga kini dianggap sebagai &ldquo;tempat kelahiran&rdquo; genetik kopi Arabika dunia.',
        'hist.e2.t': 'Penyebaran ke Dunia Islam',
        'hist.e2.p': 'Pada abad ke-15, kopi mulai dibudidayakan di <strong>Yaman</strong> dan diekspor dari pelabuhan legendaris <strong>Mocha</strong>. Para pemuka Sufi memanfaatkan kopi sebagai stimulan untuk menjaga kewaspadaan saat beribadah malam. Menjelang 1554, kedai kopi pertama di dunia dibuka di Istanbul, Turki (Ottoman Empire).',
        'hist.e3.t': 'Masuknya Kopi ke Eropa',
        'hist.e3.p': 'Abad ke-17 menandai kedatangan kopi di Eropa lewat jalur perdagangan Mediterania. Kedai kopi pertama dibuka di <strong>Venesia (1645)</strong>, disusul London (1652).',
        'hist.e3.q': '&ldquo;Penny Universities&rdquo; &mdash; seharga satu penny, orang bisa bertukar ide cerdas selama berjam-jam di kedai kopi London.<small>Kedai kopi Eropa, abad 17</small>',
        'hist.e4.t': 'Era Kolonial & Kopi di Indonesia',
        'hist.e4.p': 'Belanda (VOC) membawa bibit Arabika ke <strong>Batavia (Jakarta)</strong> pada tahun 1696. Meskipun percobaan pertama gagal, bibit kedua pada 1699 tumbuh subur dan menjadikan Jawa sebagai pengekspor kopi utama.',
        'hist.e4.q': '&ldquo;Max Havelaar&rdquo; &mdash; novel Eduard Douwes Dekker (1859) yang membongkar penderitaan petani akibat Cultuurstelsel.<small>Sistem Tanam Paksa, 1830-an</small>',
        'hist.timeline.t': 'Garis Waktu (Timeline) Kopi',
        'hist.tl1': '<strong>Legenda Kaldi</strong> & kambing lincah di Ethiopia.',
        'hist.tl2': 'Budidaya pertama di <strong>Yaman (Mocha)</strong>.',
        'hist.tl3': 'Kedai kopi pertama di <strong>Istanbul</strong>.',
        'hist.tl4': '<strong>VOC</strong> membawa bibit kopi ke Jawa.',
        'hist.tl5': '<strong>Ekspor pertama</strong> kopi Jawa ke Eropa.',
        'hist.tl6': 'Dimulainya <strong>Sistem Tanam Paksa</strong>.',
        'hist.tl7': 'Introduksi <strong>Robusta</strong> ke Indonesia.',
        'hist.reg.t': 'Sejarah Regional Indonesia',
        'hist.reg.sub': 'Rincian wilayah dan sejarah lokal perkembangan kopi di Nusantara:',
        'hist.r1.t': 'Jawa (Java)',
        'hist.r1.p': 'Kopi diperkenalkan VOC tahun 1696. Berkembang pesat di abad 18&ndash;19. Tokoh penting seperti <strong>Jacob Mossel</strong> mengawal pertanian ini.',
        'hist.r2.t': 'Sumatra (Gayo)',
        'hist.r2.p': 'VOC mulai menanam di Aceh pertengahan 1700-an. Sosok <strong>Datuk Malikul Saleh</strong> dikenal sebagai perintis awal ekspor kopi Aceh.',
        'hist.r3.t': 'Sulawesi (Toraja)',
        'hist.r3.p': 'Introduksi Arabika sekitar tahun 1750 di Luwu. Toraja tumbuh legendaris berkat dukungan raja-raja lokal.',
        'hist.r4.t': 'Bali (Kintamani)',
        'hist.r4.p': 'Kopi dibawa dari Lombok abad 18. Perkebunan besar awalnya dikelola <strong>Kesultanan Buleleng</strong>.',
        'hist.r5.t': 'Maluku & Papua',
        'hist.r5.p': 'Bibit mencapai Maluku 1700-an. Di Papua (Wamena), kopi berkembang organik di Lembah Baliem dan menjadi salah satu yang terbaik.',
        'hist.mod.t': 'Gerakan Kopi Modern',
        'hist.mod.h': '<th>Fitur</th><th>Arabika</th><th>Robusta</th>',
        'hist.mod.r1': '<td>Rasa</td><td>Halus, Kompleks, Fruity</td><td>Kuat, Pahit, Earthy</td>',
        'hist.mod.r2': '<td>Kafein</td><td>1 &ndash; 1.5%</td><td>2 &ndash; 2.5%</td>',
        'hist.mod.r3': '<td>Ketinggian</td><td>1.200 &ndash; 2.000 mdpl</td><td>0 &ndash; 800 mdpl</td>',
        'hist.cta.t': 'Rasakan Sejarahnya dalam Secangkir Kopi',
        'hist.cta.p': 'Warisan Sumatra yang bisa kamu seduh di rumah &mdash; Arabika Sidikalang & Robusta Gayo.',
        'hist.cta.b1': 'Lihat Produk Kopi',
        'hist.cta.b2': 'Cara Seduh yang Benar',
        'hist.ref.t': 'Referensi & Sumber:',
        'prod.title': 'Pilihan Premium Kami',
        'prod.loading': 'Memuat biji terbaik kami...',
        'prod.details': 'Lihat Deskripsi',
        'prod.none': 'Belum ada produk. Silakan tambahkan produk di Dashboard Admin.',
        'prod.add': 'Tambah ke Keranjang',
        'prod.soldout': 'Habis',
        'prod.low': 'Tersisa {n}!',
        'prod.nodesc': 'Tidak ada deskripsi untuk produk ini.',
        'prod.stock': 'Stok: {n} unit',
        'prod.loading': 'Memuat produk...',
        'prod.desc': 'Deskripsi',
        'prod.reviews': 'Ulasan Pembeli',
        'prod.seeall': 'Lihat semua ulasan ({n})',
        'prod.empty': 'Belum ada ulasan untuk produk ini. Beli dan lacak order-mu untuk kasih bintang pertama!',
        'prod.empty2': 'Belum ada ulasan untuk produk ini.',
        'prod.shopnow': 'Belanja Sekarang',
        'prod.featnone': 'Belum ada produk unggulan saat ini.',
        'prod.norating': 'Belum ada rating',
        'pd.stocklabel': 'Stok:',
        'pd.unit': 'unit',
        'pd.taste': 'Taste Profile',
        'pd.netweight': 'Berat Bersih',
        'pd.note': '*Cupping SCAA standard. Cara brewing menentukan taste profile.',
        'pd.stat': 'Stat Kopi',
        'pd.statbadge': 'Berdasarkan Taste Profile (SCAA Standard)',
        'pd.aroma': 'Aroma',
        'pd.acidity': 'Acidity',
        'pd.body': 'Body',
        'pd.aftertaste': 'Aftertaste',
        'pd.complexity': 'Flavor Complexity',
        'pd.balance': 'Balance',
        'pd.notfound': 'Produk tidak ditemukan.',
        'pd.back': 'Kembali ke Produk',
        'pd.flavor': 'Flavor Notes',
        'pd.acid': 'Acidity',
        'pd.bdy': 'Body',
        'pd.aft': 'Aftertaste',
        'pd.aroma': 'Aroma',
        'pd.acidity': 'Keasaman',
        'pd.body': 'Body',
        'pd.aftertaste': 'Aftertaste',
        'pd.complexity': 'Kompleksitas Rasa',
        'pd.balance': 'Keseimbangan',
        'pd.statdesc.aroma': 'Aroma khas dengan paduan rempah dan kayu manis.',
        'pd.statdesc.acidity': 'Tingkat keasaman sedang, segar dan seimbang.',
        'pd.statdesc.body': 'Body sedang, tidak terlalu ringan maupun berat.',
        'pd.statdesc.aftertaste': 'Aftertaste bersih (clean) dan nyaman.',
        'pd.statdesc.complexity': 'Kompleksitas rasa sedang: spices, cinnamon, lemon zest.',
        'pd.statdesc.balance': 'Keseimbangan rasa cukup baik antar elemen.',
        'pd.sa.aromaA': 'Aroma kompleks dengan berbagai lapisan rempah dan kayu manis.',
        'pd.sa.aromaB': 'Aroma khas dengan paduan rempah dan kayu manis.',
        'pd.sa.aromaC': 'Aroma sederhana dan bersih.',
        'pd.sa.acidA': 'Keasaman tinggi, segar dan vibrant.',
        'pd.sa.acidB': 'Tingkat keasaman sedang, segar dan seimbang.',
        'pd.sa.acidC': 'Keasaman rendah, lembut dan tidak menyengat.',
        'pd.sa.bodyA': 'Body penuh, tebal dan memuaskan di lidah.',
        'pd.sa.bodyB': 'Body sedang, tidak terlalu ringan maupun berat.',
        'pd.sa.bodyC': 'Body ringan, lembut dan mudah diminum.',
        'pd.sa.aftA': 'Aftertaste bersih (clean) dan nyaman.',
        'pd.sa.aftB': 'Aftertaste panjang, bertahan lama di lidah.',
        'pd.sa.aftC': 'Aftertaste singkat dan ringan.',
        'pd.sa.cxA': 'Kompleksitas rasa tinggi: {n}.',
        'pd.sa.cxB': 'Kompleksitas rasa sedang: {n}.',
        'pd.sa.cxC': 'Rasa sederhana dan mudah dinikmati.',
        'pd.sa.balA': 'Perpaduan rasa yang seimbang dan harmonis.',
        'pd.sa.balB': 'Keseimbangan rasa cukup baik antar elemen.',
        'pd.sa.balC': 'Keseimbangan rasa masih perlu penyesuaian.',
        'brew.title': 'Langkah Penyeduhan',
        'brew.s1.t': '1. Siapkan',
        'brew.s1.p': 'Gunakan cangkir 150-180ml. Panaskan air hingga <strong>91&ndash;96&deg;C</strong>.',
        'brew.s2.t': '2. Sobek',
        'brew.s2.p': 'Buka kemasan luar dan sobek bagian atas filter sesuai garis perforasi.',
        'brew.s3.t': '3. Gantung',
        'brew.s3.p': 'Rentangkan sayap filter dan gantungkan pada bibir cangkir.',
        'brew.s4.t': '4. Bloom',
        'brew.s4.p': 'Tuangkan 20&ndash;30ml air panas, tunggu <strong>30&ndash;45 detik</strong> untuk degassing.',
        'brew.s5.t': '5. Tuang',
        'brew.s5.p': 'Tuang sisa air perlahan secara melingkar. Total waktu: <strong>3&ndash;4 menit</strong>.',
        'brew.s6.t': '6. Nikmati',
        'brew.s6.p': 'Angkat filter, aduk sebentar, dan nikmati kopi Anda!',
        'brew.tips.t': 'Tips Pro',
        'brew.tips.1': 'Gunakan air mineral/filter (hindari air keran).',
        'brew.tips.2': 'Seduh terlalu lama akan membuat kopi pahit.',
        'brew.tips.3': 'Seduh langsung di atas es untuk <strong>Iced Coffee</strong>.',
        'brew.avoid.t': 'Hindari Ini',
        'brew.avoid.1': 'Jangan gunakan air mendidih (100&deg;C) karena akan merusak aroma.',
        'brew.avoid.2': 'Jangan melewatkan tahap <strong>Bloom</strong>.',
        'brew.avoid.3': 'Jangan simpan di tempat lembap atau terkena cahaya langsung.',
        'brew.news.t': 'Berita & Tips Kopi Terbaru',
        'brew.news.load': 'Mengambil berita kopi terbaru...',
        'brew.fb.t': 'Bagikan Pengalamanmu',
        'brew.fb.name': 'Nama Anda',
        'brew.fb.name.ph': 'Nama Anda atau ‘Anonim’',
        'brew.fb.rating': 'Penilaian',
        'brew.fb.text': 'Masukan Anda',
        'brew.fb.text.ph': 'Bagaimana pendapatmu?',
        'brew.fb.btn': 'Kirim Ulasan',
        'contact.title': 'Kunjungi Brew House Kami',
        'contact.loc.t': 'Lokasi Kami',
        'contact.loc.p': 'Jl. Insinyur H. Juanda, Bekasi,<br>Jawa Barat, Indonesia',
        'contact.hours.t': 'Jam Buka',
        'contact.hours.mon': 'Senin - Sabtu: 09:00 - 17:00 WIB',
        'contact.hours.sun': 'Minggu: Tutup',
        'contact.quick.t': 'Kontak Cepat',
        'contact.quick.wa': 'WhatsApp: +62 812-1909-2900',
        'contact.quick.mail': 'Email: kreasiguna2026@gmail.com',
        'contact.social.mail': 'Email',
        'contact.form.t': 'Kirim Pesan',
        'contact.form.name': 'Nama Lengkap',
        'contact.form.name.ph': 'Nama Anda',
        'contact.err.name': 'Nama wajib diisi (min. 3 karakter, harus huruf).',
        'contact.form.email': 'Email',
        'contact.form.email.ph': 'email@contoh.com',
        'contact.err.email': 'Masukkan alamat email yang valid.',
        'contact.form.wa': 'No. WhatsApp',
        'contact.form.wa.ph': '0812...',
        'contact.err.wa': 'Nomor WhatsApp harus diawali 08 atau 8 (maks 12 digit).',
        'contact.form.purpose': 'Keperluan',
        'contact.opt.buy': 'Pembelian / Order',
        'contact.opt.ask': 'Pertanyaan Produk',
        'contact.opt.other': 'Lainnya',
        'contact.form.purpose2': 'Keperluan lain (tuliskan sendiri)',
        'contact.form.purpose2.ph': 'Contoh: Kerjasama, mitra, dll',
        'contact.err.purpose': 'Silakan tuliskan keperluan Anda.',
        'contact.form.msg': 'Pesan',
        'contact.form.msg.ph': 'Tulis pesan Anda di sini...',
        'contact.err.msg': 'Pesan wajib diisi (min. 10 karakter).',
        'contact.btn.email': 'Kirim ke Email',
        'contact.btn.wa': 'Hubungi via WhatsApp',
        'contact.admin.q': 'Mengelola brew house?',
        'cart.title': 'Keranjang Belanja',
        'cart.empty': 'Keranjang belanjamu kosong.',
        'cart.missing': 'Produk tidak tersedia lagi',
        'stock.out': 'Stok produk ini habis.',
        'stock.max': 'Jumlah sudah mencapai batas stok.',
        'cart.browse': 'Lihat Produk',
        'cart.continue': '&larr; Lanjut Belanja',
        'cart.continueBrowse': '&larr; Lanjut Jelajahi',
        'cart.back': '&larr; Kembali',
        'cart.quickadd': 'Tambah Produk Lain',
        'cart.hide': 'Sembunyikan',
        'cart.show': 'Tampilkan',
        'cart.seeall': 'Lihat Semua &rarr;',
        'cart.summary': 'Ringkasan Pesanan',
        'cart.subtotal': 'Subtotal',
        'cart.total': 'Total',
        'cart.checkout': 'Lanjut ke Checkout &rarr;',
        'step.cart': 'Keranjang',
        'step.details': 'Detail',
        'step.pay': 'Bayar',
        'gate.title': 'Checkout',
        'gate.sub': 'Pilih cara untuk melanjutkan pesanan.',
        'gate.google.t': 'Login dengan Google',
        'gate.google.p': 'Lebih cepat dan mudah untuk memantau pesanan.',
        'gate.google.btn': 'Login dengan Google',
        'gate.guest.t': 'Lanjut sebagai Tamu',
        'gate.guest.p': 'Tidak perlu login. Pesanan tetap dapat dilacak dengan nomor pesanan dan email.',
        'gate.guest.btn': 'Lanjut sebagai Tamu',
        'gate.info.t': 'Dengan melanjutkan sebagai tamu, kamu tetap bisa:',
        'gate.info.1': 'Melakukan pembayaran',
        'gate.info.2': 'Mendapatkan bukti pesanan melalui email',
        'gate.info.3': 'Melacak pesanan menggunakan nomor pesanan + email',
        'gate.back': '&larr; Kembali ke Keranjang',
        'checkout.back': '&larr; Kembali ke Keranjang',
        'checkout.title': 'Selesaikan Pesananmu',
        'checkout.empty': 'Keranjang belanjamu kosong. <a href="products.html">Kembali ke toko</a>.',
        'checkout.form.t': 'Data Penerima',
        'checkout.autofill.q': 'Gunakan alamat pengiriman terakhir Anda?',
        'checkout.autofill.btn': 'Isi Otomatis',
        'checkout.name': 'Nama Lengkap *',
        'checkout.name.err': 'Masukkan nama lengkap (min. 3 karakter).',
        'checkout.wa': 'Nomor WhatsApp *',
        'checkout.wa.err': 'Nomor WhatsApp harus diawali 08 atau 8 (maks 12 digit), contoh: 081234567890.',
        'checkout.email': 'Email *',
        'checkout.email.err': 'Masukkan email yang valid (harus berakhiran @gmail.com).',
        'checkout.addr.t': 'Alamat Pengiriman',
        'checkout.addr.l': 'Alamat Lengkap *',
        'checkout.loc.now': 'Lokasi Terkini',
        'checkout.loc.map': 'Pilih di Peta',
        'checkout.addr.note': 'Catatan: Silakan tambahkan nomor rumah/blok/RT/RW secara lengkap.',
        'checkout.addr.err': 'Masukkan alamat lengkap (min. 10 karakter).',
        'checkout.prov': 'Provinsi *',
        'checkout.prov.ph': 'Pilih provinsi',
        'checkout.prov.err': 'Pilih provinsi.',
        'checkout.city': 'Kota / Kabupaten *',
        'checkout.city.ph': 'Pilih provinsi dulu',
        'checkout.city.err': 'Pilih kota/kabupaten.',
        'checkout.zip': 'Kode Pos *',
        'checkout.zip.err': 'Kode pos 5 digit.',
        'checkout.ship': 'Layanan Pengiriman *',
        'checkout.ship.reg': 'Reguler (J&amp;T / JNE) &mdash; Rp 15.000',
        'checkout.ship.sameday': 'GoSend Same Day &mdash; Rp 25.000',
        'checkout.ship.instant': 'GoSend Instant &mdash; Rp 45.000',
        'checkout.note': 'Catatan untuk Penjual (Opsional)',
        'checkout.note.ph': 'Contoh: Extra bubble wrap...',
        'checkout.saveaddr': 'Simpan alamat ini untuk pesanan berikutnya',
        'checkout.final': 'Ringkasan Akhir',
        'checkout.shipfee': 'Ongkos Kirim',
        'checkout.pay.scan': 'Pindai dengan aplikasi Gojek / GoPay kamu.',
        'checkout.pay.method': 'Metode Pembayaran',
        'checkout.pay.transfer': 'Transfer Bank',
        'checkout.pay.proof': 'Unggah Bukti Pembayaran',
        'checkout.pay.pick': 'Pilih File',
        'checkout.pay.nofile': 'Belum ada file dipilih',
        'checkout.pay.submit': 'Kirim Pembayaran & Pesanan',
        'checkout.proceed': 'Lanjut ke Pembayaran &rarr;',
        'checkout.map.t': 'Geser Pin ke Rumah Anda',
        'checkout.map.sub': 'Geser peta atau seret pin merah tepat ke lokasi rumah Anda agar alamat kurir akurat.',
        'checkout.map.search.ph': 'Cari nama jalan, perumahan, atau gedung...',
        'checkout.map.search': 'Cari',
        'checkout.map.detail': 'Detail Nomor Rumah / Blok / RT-RW (Opsional):',
        'checkout.map.detail.ph': 'Contoh: Blok H3 No. 22, RT 02/RW 05',
        'checkout.map.use': 'Gunakan Lokasi Ini',
        'common.cancel': 'Batal',
        'common.close': 'Tutup',
        'track.hero.t': 'Lacak Pesanan Anda',
        'track.hero.p': 'Buka tautan lacak dari email pesananmu, atau masukkan ID pemesanan setelah login.',
        'track.id.label': 'ID Pemesanan',
        'track.id.ph': 'Contoh: ORD-1792475795722',
        'track.hint': 'ID pemesanan dapat ditemukan pada struk pembelian.',
        'track.btn': 'Lacak Pesanan',
        'track.btn.search': 'Mencari...',
        'track.recent': 'Pesanan Terakhir Anda di Perangkat Ini:',
        'track.err.t': 'ID Pemesanan tidak ditemukan.',
        'track.err.p': 'Silakan periksa kembali ID Anda atau hubungi kami via WhatsApp.',
        'track.back': 'Kembali',
        'track.result.t': 'Hasil Pelacakan Pesanan',
        'track.print': 'Cetak Struk',
        'track.k.id': 'ID Pesanan',
        'track.k.date': 'Tanggal Pesanan',
        'track.k.status': 'Status Pesanan',
        'track.k.method': 'Metode Pembayaran',
        'track.k.delivery': 'Pengiriman',
        'track.k.total': 'Total Pembayaran',
        'track.tl.1': 'Pesanan Dibuat',
        'track.tl.2': 'Diproses',
        'track.tl.3': 'Dikirim',
        'track.tl.4': 'Selesai',
        'track.panel.items': 'Produk dalam Pesanan',
        'track.receipt.t': 'Bukti Pembayaran',
        'track.receipt.hint': '(Klik untuk melihat ukuran penuh)',
        'track.note': 'Pesanan Anda sedang diproses oleh tim kami.',
        'track.reorder': 'Beli Lagi',
        'track.noitems': 'Tidak ada item',
        'track.rate': '★ Beri Ulasan',
        'track.help.1.t': 'Di mana saya bisa menemukan ID pemesanan?',
        'track.help.1.p': 'ID pemesanan tercetak pada struk pembayaran yang diterima setelah checkout.',
        'track.help.2.t': 'Pesanan tidak ditemukan?',
        'track.help.2.p': 'Pastikan ID diketik dengan benar atau hubungi kami dengan menyertakan bukti pembayaran.',
        'track.help.wa': 'Hubungi Kami',
        'acc.gate.t': 'Masuk ke Akunmu',
        'acc.gate.p': 'Login untuk melihat pesanan, ulasan, dan alamat pengirimanmu.',
        'acc.gate.btn': 'Masuk dengan Google',
        'acc.gate.back': '&larr; Kembali ke Beranda',
        'acc.menu.orders': 'Pesanan Saya',
        'acc.menu.reviews': 'Ulasan Saya',
        'acc.menu.addr': 'Alamat Pengiriman',
        'acc.menu.profile': 'Profil Saya',
        'acc.menu.logout': 'Keluar',
        'acc.sec.orders.t': 'Pesanan Saya',
        'acc.sec.orders.sub': 'Riwayat semua pesananmu di sini.',
        'acc.sec.reviews.t': 'Ulasan Saya',
        'acc.sec.reviews.sub': 'Bintang & komentar yang pernah kamu berikan.',
        'acc.sec.addr.t': 'Alamat Pengiriman',
        'acc.sec.addr.sub': 'Daftar alamat tersimpan <small>(maks. 3)</small> &mdash; checkout jadi lebih cepat.',
        'acc.sec.profile.t': 'Profil Saya',
        'acc.sec.profile.sub': 'Ubah nama tampilan &amp; foto profilmu.',
        'acc.f.all': 'Semua',
        'acc.f.pending': 'Menunggu',
        'acc.f.processing': 'Diproses',
        'acc.f.shipped': 'Dikirim',
        'acc.f.completed': 'Selesai',
        'acc.f.cancelled': 'Dibatalkan',
        'acc.f.rated': 'Sudah Dibintangi',
        'acc.f.unrated': 'Belum Dibintangi',
        'acc.loading.orders': 'Memuat pesanan&hellip;',
        'acc.loading.reviews': 'Memuat ulasan&hellip;',
        'acc.loading.addr': 'Memuat alamat&hellip;',
        'acc.addr.add': '+ Tambah Alamat Baru',
        'acc.f.name': 'Nama Penerima',
        'acc.ph.name': 'Nama lengkap',
        'acc.f.wa': 'Nomor WhatsApp',
        'acc.f.kel': 'Kelurahan',
        'acc.ph.kel': 'Nama kelurahan/desa',
        'acc.f.kec': 'Kecamatan',
        'acc.ph.kec': 'Nama kecamatan',
        'acc.f.city': 'Kota / Kabupaten',
        'acc.ph.city': 'Pilih kota/kabupaten',
        'acc.f.prov': 'Provinsi',
        'acc.ph.prov': 'Pilih provinsi',
        'acc.f.zip': 'Kode Pos',
        'acc.f.addr': 'Alamat Lengkap (Jalan &amp; Nomor Rumah)',
        'acc.ph.addr': 'Jl. Contoh No. 10, RT 002/RW 005',
        'acc.btn.save': 'Simpan Alamat',
        'acc.prof.unavail': 'Fitur edit profil belum aktif. Jalankan migrasi <code>supabase/profiles.sql</code> di Supabase SQL Editor dulu.',
        'acc.prof.change': 'Ubah Foto',
        'acc.prof.google': 'Foto Google',
        'acc.prof.quota.loading': 'Memuat kuota&hellip;',
        'acc.prof.name': 'Nama Tampilan',
        'acc.prof.name.ph': 'Nama kamu',
        'acc.prof.name.hint': 'Maksimal 30 karakter.',
        'acc.prof.photo': 'Foto Profil',
        'acc.prof.google.sub': 'Pakai foto dari akun Google kamu.',
        'acc.prof.upload': 'Upload dari Perangkat',
        'acc.prof.upload.sub': 'Gambar JPG/PNG, maksimal 5MB.',
        'acc.prof.reset': 'Kembali ke Foto Default',
        'acc.prof.save': 'Simpan Perubahan',
        'acc.edit.t': 'Ubah Ulasan',
        'acc.edit.verified': 'Pembelian terverifikasi',
        'acc.edit.rating': 'Rating kamu',
        'acc.edit.review': 'Ulasan kamu',
        'acc.edit.ph': 'Bagaimana rasa, aroma, dan produk ini?...',
        'acc.edit.help': 'Ceritakan pengalamanmu agar membantu pembeli lain.',
        'acc.edit.anon': 'Tampilkan sebagai Anonim',
        'acc.edit.anon.sub': 'Nama ditampilkan menyamar (misal: a*****p) &amp; tanpa foto profil.',
        'acc.edit.saving': 'Menyimpan ulasan...',
        'acc.edit.please': 'Mohon tunggu sebentar.',
        'acc.edit.ok': 'Ulasan Berhasil Diubah!',
        'acc.edit.ok.sub': 'Perubahan ulasanmu sudah tersimpan.',
        'cart.viewcart': 'Lihat Keranjang',
        'cart.item': 'Produk',
        'cart.qty': 'Jml',
        'common.ok': 'Mengerti',
        'track.err.idfill.t': 'ID belum diisi',
        'track.err.idfill.p': 'Masukkan ID Pemesanan terlebih dahulu.',
        'track.err.token.t': 'Akses dibatasi',
        'track.err.token.p': 'Tautan lacak ini tidak cocok dengan pesanan mana pun. Bila ini pesananmu, minta tautan baru ke penjual.',
        'track.err.login.t': 'Login diperlukan',
        'track.err.login.p': 'Demi melindungi data pemesan, lacak pesanan hanya bisa dilakukan setelah login. Masuk dengan akun yang dipakai saat memesan.',
        'track.err.denied.p': 'ID pemesanan ini bukan milik akun yang sedang login, atau tidak ditemukan. Pesanan orang lain tidak dapat ditampilkan.',
        'track.status.PENDING': 'Menunggu Pembayaran',
        'track.status.CONFIRMED': 'Diproses',
        'track.status.PAID': 'Diproses',
        'track.status.SHIPPED': 'Dikirim',
        'track.status.DELIVERED': 'Selesai',
        'track.status.COMPLETED': 'Selesai',
        'track.status.CANCELLED': 'Dibatalkan',
        'track.note.PENDING': 'Pesanan Anda sedang menunggu verifikasi pembayaran.',
        'track.note.CONFIRMED': 'Pembayaran dikonfirmasi dan pesanan sedang diproses.',
        'track.note.PAID': 'Pembayaran dikonfirmasi dan pesanan sedang diproses.',
        'track.note.SHIPPED': 'Pesanan telah dikirim. Terima kasih sudah menunggu!',
        'track.note.DELIVERED': 'Pesanan telah sampai. Terima kasih telah berbelanja!',
        'track.note.COMPLETED': 'Pesanan telah selesai. Terima kasih telah berbelanja!',
        'track.note.CANCELLED': 'Pesanan ini telah dibatalkan.',
        'track.note.unknown': 'Status pesanan: ',
        'cart.remove.t': 'Hapus dari keranjang?',
        'cart.remove.msg': 'Yakin ingin menghapus "{n}" dari keranjang?',
        'cart.remove.yes': 'Ya, Hapus',
        'logout.t': 'Keluar dari akun?',
        'logout.msg': 'Sesi loginmu akan berakhir dan keranjang belanja di perangkat ini akan dikosongkan.',
        'logout.yes': 'Ya, Keluar',
        'alert.warning': 'Perhatian',
        'alert.success': 'Berhasil',
        'alert.danger': 'Gagal',
        'alert.info': 'Info',
        'common.okbtn': 'OK',
        'order.ok.t': 'Pesanan Berhasil Dibuat!',
        'order.ok.desc': 'Terima kasih telah berbelanja di Kreasi Guna. Detail pesanan telah dikirim ke email kamu.',
        'order.ok.id': 'Nomor Pesanan',
        'order.ok.pay': 'Metode Pembayaran',
        'order.ok.total': 'Total Pembayaran',
        'order.ok.date': 'Tanggal Pesanan',
        'order.ok.track': 'Lihat Detail Pesanan',
        'co.pay.qr': 'Pindai kode QR di atas dengan aplikasi Gojek / GoPay / QRIS apa pun.',
        'co.pay.transfer.maint': 'Transfer Bank sedang dalam perawatan.',
        'co.pay.transfer.soon': 'Segera Hadir! Gunakan QRIS untuk sementara.',
        'co.pay.processing': 'Memproses Pesanan...',
        'co.pay.receipt.first': 'Unggah bukti pembayaran dulu.',
        'co.db.na': 'Layanan database tidak tersedia. Coba lagi sebentar.',
        'co.order.fail': 'Pesanan gagal dikirim: ',
        'co.note.base': 'Catatan: Silakan tambahkan nomor rumah/blok/RT/RW secara lengkap.',
        'co.note.map': 'Catatan: Lokasi dari peta berhasil dipilih! Silakan tambahkan nomor rumah/blok/RT/RW jika belum lengkap.',
        'co.note.gps': 'Catatan: Lokasi terkini berhasil diisi! Silakan tambahkan nomor rumah/blok/RT/RW secara manual.',
        'co.note.approx': 'Catatan: Silakan lengkapi/ubah alamat ini dengan nomor rumah/blok Anda yang tepat. <span style="color:#d9381e;">(Terdeteksi sebagai lokasi perkiraan - Akurasi: ~{n}m)</span>',
        'co.geo.outarea': 'Lokasi Anda terdeteksi di luar area pengiriman kami (Jakarta, Bekasi, Bandung, Surabaya — khusus Jawa). Silakan pilih kota pengiriman terdekat secara manual.',
        'co.geo.searchfail': 'Gagal melakukan pencarian alamat. Silakan ketik alamat Anda secara manual.',
        'co.geo.listfail': 'Gagal mencari lokasi. Periksa koneksi internet Anda.',
        'co.geo.autoaddrfail': 'Gagal mengambil alamat otomatis. Silakan ketik alamat Anda secara manual.',
        'co.geo.noloc': 'Gagal mendeteksi lokasi terkini.',
        'co.geo.denied': 'Akses lokasi ditolak oleh browser/pengguna. Silakan isi alamat secara manual.',
        'co.geo.gpsfail': 'Gagal mendeteksi lokasi otomatis. Peta akan dibuka di koordinat default (Jakarta), silakan geser pin ke lokasi Anda.',
        'form.name.required': 'Nama wajib diisi.',
        'form.name.min': 'Nama minimal 3 karakter.',
        'form.name.max': 'Nama maksimal 30 karakter.',
        'form.name.letters': 'Nama harus mengandung huruf.',
        'form.phone.required': 'Nomor WhatsApp wajib diisi.',
        'form.phone.format': 'Nomor WhatsApp harus diawali 08 atau 8 (maks 12 digit).',
        'form.email.required': 'Email wajib diisi.',
        'form.email.gmail': 'Email harus berakhiran @gmail.com.',
        'form.email.invalid': 'Masukkan alamat email yang valid.',
        'form.addr.min': 'Alamat minimal 10 karakter.',
        'form.addr.max': 'Alamat maksimal 300 karakter.',
        'form.zip.format': 'Kode pos 5 digit angka.',
        'form.prov.pick': 'Pilih provinsi.',
        'form.city.pick': 'Pilih kota/kabupaten.',
        'form.kel.required': 'Kelurahan wajib diisi.',
        'form.kel.min': 'Kelurahan minimal 2 karakter.',
        'form.kel.max': 'Kelurahan maksimal 80 karakter.',
        'form.kec.required': 'Kecamatan wajib diisi.',
        'form.kec.min': 'Kecamatan minimal 2 karakter.',
        'form.kec.max': 'Kecamatan maksimal 80 karakter.',
        'form.msg.required': 'Pesan wajib diisi.',
        'form.msg.min': 'Pesan minimal 10 karakter.',
        'rate.title': 'Beri Ulasan',
        'rate.title.prefix': 'Beri Ulasan: ',
        'rate.q1': 'Bagaimana pengalamanmu?',
        'rate.q2': 'Ulasan kamu (opsional)',
        'rate.photo': 'Tambah foto (opsional, maksimal 3)',
        'rate.submit': 'Kirim Ulasan ★',
        'rate.sending': 'Mengirim ulasan...',
        'rate.ok.t': 'Ulasan Berhasil Dikirim!',
        'rate.ok.sub': 'Terima kasih telah berbagi pengalamanmu. Ulasanmu sangat berarti bagi kami dan pembeli lainnya.',
        'rate.order': 'Pesanan ',
        'rate.picked': 'Kamu memilih: ',
        'rate.lbl.1': 'Sangat buruk',
        'rate.lbl.2': 'Kurang baik',
        'rate.lbl.3': 'Cukup',
        'rate.lbl.4': 'Bagus',
        'rate.lbl.5': 'Sangat puas',
        'rate.fail': 'Gagal menyimpan rating. Coba lagi.',
        'rate.sendfail': 'Gagal mengirim ulasan. Coba lagi.',
        'acc.saved': 'Tersimpan ✓',
        'confirm.t': 'Yakin?',
        'common.yes': 'Ya',
        'addrbook.title': 'Alamat Tersimpan',
        'addrbook.max': '(maks. 3)',
        'addrbook.save': '+ Simpan alamat ini',
        'addrbook.empty': 'Belum ada alamat tersimpan. Isi form lalu simpan untuk checkout lebih cepat next time.',
        'acc.viewdetail': 'Lihat Detail',
        'acc.hidedetail': 'Sembunyikan Detail',
        'acc.track': 'Lacak',
        'acc.order.empty': 'Belum ada pesanan.',
        'acc.order.startshop': 'Mulai Belanja',
        'acc.order.nocat': 'Tidak ada pesanan dengan kategori ini.',
        'acc.order.showall': 'Tampilkan Semua',
        'acc.order.loadfail': 'Gagal memuat pesanan. Muat ulang halaman untuk coba lagi.',
        'acc.order.more': '+{n} lainnya',
        'acc.note.PENDING': 'Pesananmu sedang menunggu verifikasi pembayaran dari tim kami.',
        'acc.note.CONFIRMED': 'Pembayaran dikonfirmasi dan pesananmu sedang diproses.',
        'acc.note.PAID': 'Pembayaran dikonfirmasi dan pesananmu sedang diproses.',
        'acc.note.SHIPPED': 'Kabar baik! Kopimu sedang dalam perjalanan ke alamatmu.',
        'acc.note.COMPLETED': 'Pesanan selesai. Semoga kamu suka Smart Drip Coffee-mu!',
        'acc.note.DELIVERED': 'Pesanan selesai. Semoga kamu suka Smart Drip Coffee-mu!',
        'acc.note.CANCELLED': 'Pesanan ini dibatalkan. Hubungi kami untuk info lebih lanjut.',
        'acc.note.default': 'Pesanan sedang diproses.',
        'acc.detail.summary': 'Ringkasan Produk',
        'acc.detail.nosummary': 'Tidak ada rincian produk.',
        'acc.detail.ship': 'Informasi Pengiriman',
        'acc.lbl.name': 'Nama:',
        'acc.lbl.phone': 'Telepon:',
        'acc.lbl.addr': 'Alamat:',
        'acc.lbl.ship': 'Pengiriman:',
        'acc.lbl.pay': 'Pembayaran:',
        'acc.receipt': 'Bukti Pembayaran:',
        'acc.buyall': 'Beli Lagi Semua',
        'acc.gone': 'Produk "{n}" sudah tidak ada di katalog.',
        'acc.soldout': 'Maaf, "{n}" sedang habis.',
        'acc.stockfull': 'Stok tidak mencukupi (sudah penuh di keranjang).',
        'acc.added': '"{n}" × {m} ditambahkan ke keranjang',
        'acc.addedbtn': '✓ Ditambahkan',
        'acc.rev.general': 'Ulasan Umum',
        'acc.rev.nocomment': 'Tanpa komentar.',
        'acc.rev.edit': 'Ubah',
        'acc.rev.delete': 'Hapus',
        'acc.edit.nomore': 'Tidak bisa diubah lagi',
        'acc.edit.left': 'Sisa {n}× ubah',
        'acc.rev.unrated': 'Belum dibintangi · Order {n}',
        'acc.rev.empty': 'Belum ada ulasan. Nilai pesananmu lewat halaman Track Order.',
        'acc.rev.nocat': 'Tidak ada ulasan dengan kategori ini.',
        'acc.rev.loadfail': 'Gagal memuat ulasan. Muat ulang halaman untuk coba lagi.',
        'acc.edit.max': 'Ulasan hanya bisa diubah maksimal 2 kali.',
        'acc.edit.empty': 'Tulis komentar dulu sebelum menyimpan.',
        'acc.edit.fail': 'Gagal mengubah ulasan: {n}',
        'acc.edit.trylater': 'coba lagi nanti.',
        'acc.delrev.t': 'Hapus ulasan ini?',
        'acc.delrev.m': 'Ulasan yang dihapus tidak bisa dikembalikan.',
        'acc.delrev.fail': 'Gagal menghapus ulasan: {n}',
        'acc.delrev.yes': 'Ya, Hapus',
        'acc.addr.empty': 'Belum ada alamat tersimpan.',
        'acc.addr.del.t': 'Hapus alamat ini?',
        'acc.addr.del.m': 'Alamat ini akan dihapus dari daftar alamat tersimpan.',
        'acc.quota.left': 'Sisa {n} perubahan hari ini',
        'acc.quota.out': 'Kuota habis — kembali besok',
        'acc.quota.empty': 'Kuota perubahan hari ini sudah habis. Kembali besok ya!',
        'acc.prof.self': 'Foto Sendiri',
        'acc.prof.alt': 'Foto profil',
        'acc.prof.altyou': 'Foto kamu',
        'acc.savephoto.t': 'Simpan Foto Baru',
        'acc.savephoto.m': 'Yakin mau ganti foto profil dengan foto ini? Perubahan akan disimpan (memakai kuota hari ini).',
        'acc.savephoto.yes': 'Ya, Simpan',
        'acc.resetphoto.t': 'Kembali ke Foto Default',
        'acc.resetphoto.m': 'Kamu yakin mau kembali ke foto akun default (foto Google)?',
        'acc.resetphoto.yes': 'Ya, Kembali',
        'acc.file.type': 'File harus berupa gambar: {n}',
        'acc.file.size': 'Ukuran foto maksimal 5MB: {n}',
        'acc.pickfirst': 'Pilih dulu foto yang mau diupload.',
        'acc.saving': 'Menyimpan…',
        'acc.uploadfail': 'Upload foto gagal.',
        'acc.session.expired': 'Sesi kamu berakhir. Login ulang dulu.',
        'acc.nochanges': 'Tidak ada perubahan untuk disimpan.',
        'acc.prof.saved': 'Profil tersimpan! Sisa {n} perubahan hari ini.',
        'acc.prof.fail': 'Gagal menyimpan profil.',
        'acc.prof.savefail': 'Gagal menyimpan.',
        'acc.user': 'Pengguna',
        'acc.st.PENDING': 'Menunggu',
        'acc.st.CONFIRMED': 'Diproses',
        'acc.st.PAID': 'Diproses',
        'acc.st.SHIPPED': 'Dikirim',
        'acc.st.DELIVERED': 'Selesai',
        'acc.st.COMPLETED': 'Selesai',
        'acc.st.CANCELLED': 'Dibatalkan',
        'acc.kel': 'Kel. ',
        'acc.kec': 'Kec. ',
        'sel.city.jakarta-pusat': 'Jakarta Pusat',
        'sel.city.jakarta-selatan': 'Jakarta Selatan',
        'sel.city.jakarta-timur': 'Jakarta Timur',
        'sel.city.jakarta-barat': 'Jakarta Barat',
        'sel.city.jakarta-utara': 'Jakarta Utara',
        'sel.city.kota-bekasi': 'Kota Bekasi',
        'sel.city.kab-bekasi': 'Kabupaten Bekasi',
        'sel.city.kota-bandung': 'Kota Bandung',
        'sel.city.kab-bandung': 'Kabupaten Bandung',
        'sel.city.kota-surabaya': 'Kota Surabaya',
        'sel.prov.jakarta': 'DKI Jakarta',
        'sel.prov.jawa-barat': 'Jawa Barat',
        'sel.prov.jawa-timur': 'Jawa Timur'
    },
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.history': 'History',
        'nav.products': 'Products',
        'nav.brew': 'Brew',
        'nav.contact': 'Contact',
        'nav.track': 'Track Order',
        'nav.cart': 'Cart',
        'auth.login': 'Login',
        'auth.account': 'My Account',
        'auth.logout': 'Logout',
        'footer.explore': 'Explore',
        'footer.eyebrow': 'Got an idea or feedback? We are ready to listen.',
        'footer.title': 'Every drop,<br><em>a story</em>',
        'footer.sub': 'Tell us your coffee taste, we help brew it into reality.',
        'footer.cta': 'Chat via WhatsApp <span aria-hidden="true">&#8599;</span>',
        'footer.brand': 'Smart Drip Coffee &mdash; brew great coffee without hassle.',
        'footer.note': 'Complaints, feedback, and suggestions can be sent via email.',
        'footer.copyright': '&copy; 2026 Smart Drip Coffee &mdash; Kreasi Guna. All rights reserved.',
        'footer.tag': 'Brewing made easier, stories made warmer.',
        'footer.admin': 'Admin Login',
        'footer.backtop': 'Back to top <span aria-hidden="true">&uarr;</span>',
        'footer.contactus': 'Contact Us',
        'lang.id': 'IDN',
        'lang.en': 'EN',
        'home.hero.sub': 'Brew smart, drink better. Experience premium Indonesian coffee in the most practical way.',
        'home.hero.quote': '"The best flavors from the Nusantara mountains, directly in your cup."',
        'home.hero.cta1': 'Explore Products',
        'home.hero.cta2': 'Our Story',
        'home.adv.title': 'Why Drip Bag?',
        'home.adv.sub': 'Bridging the gap between the speed of instant coffee and the uncompromising quality of professional caf&eacute; brewing.',
        'home.adv.1t': '3-Minute Brew',
        'home.adv.1p': 'Real specialty coffee, ready in the time it takes to boil water. No machines required.',
        'home.adv.2t': 'Specialty Grade',
        'home.adv.2p': 'Freshly roasted Single Origin beans from Indonesia\'s most iconic coffee regions.',
        'home.adv.3t': 'Zero Mess',
        'home.adv.3p': 'Self-contained filters. Simply drip, toss, and enjoy. No cleanup, no hassle.',
        'home.journey.title': 'From Peak to Pouch',
        'home.step1.k': '01. ETHICAL SOURCING',
        'home.step1.t': 'The Highest Altitudes',
        'home.step1.p': 'We source directly from small-scale farmers in Gayo and Priangan, ensuring fair prices and the absolute best crop selection.',
        'home.step2.k': '02. PRECISION ROASTING',
        'home.step2.t': 'Locked-in Freshness',
        'home.step2.p': 'Our beans are roasted in small batches to precise profiles that highlight the natural character of the Indonesian soil.',
        'home.step3.k': '03. SMART PACKAGING',
        'home.step3.t': 'Preserving the Aroma',
        'home.step3.p': 'Every drip bag is nitrogen-flushed and sealed in food-grade material to keep that &ldquo;just-roasted&rdquo; smell until the moment you open it.',
        'home.featured.title': 'Featured Selection',
        'home.featured.all': 'View Complete Shop',
        'home.mission.title': 'Our Mission',
        'home.mission.p': 'Produced by <strong>Kreasi Guna</strong>, we aim to introduce premium Indonesian coffee flavors to more people in an easy, practical way while maintaining the highest quality.',
        'home.testi.title': 'What Our Customers Say',
        'home.testi.sub': 'Real reviews and experiences from Smart Drip Coffee lovers.',
        'home.testi.more': 'See All Reviews',
        'home.testi.less': 'Show Fewer Reviews',
        'testi.none': 'No approved reviews yet.',
        'news.read': 'Read More',
        'about.story.title': 'Our Story',
        'about.story.p1': '<strong>Smart Drip Coffee</strong> was born from a deep love for the richness of Indonesian coffee. We believe every coffee bean holds a story from the soil where it grows &mdash; from the Gayo mountains in Sumatra to the Priangan slopes in Garut, West Java.',
        'about.story.p2': 'Produced by <strong>Kreasi Guna</strong>, we exist to introduce premium Indonesian coffee flavors to more people &mdash; in an easy, practical way, while maintaining the highest quality. Every drip bag is packed with selectively chosen beans, freshly roasted, and sealed in food-grade packaging that preserves the aroma until it reaches your hands.',
        'about.f1': 'Single Origin',
        'about.f2': 'Smart Brewing',
        'about.mission.title': 'Our Mission',
        'about.mission.p': 'We exist to introduce premium Indonesian coffee flavors to more people &mdash; in an easy, practical way, while maintaining the highest quality.',
        'about.origins.title': 'Our Coffee Origins',
        'about.gayo.t': 'Gayo Mountains',
        'about.gayo.p': 'Sumatra, 1,200 &ndash; 1,700 masl. Known for its complex earthy notes and full body.',
        'about.priangan.t': 'Priangan Slopes',
        'about.priangan.p': 'Garut, West Java. Famous for its bright acidity and sweet, fruity finish.',
        'hist.hero.t': 'History of Coffee',
        'hist.hero.sub': 'From Ethiopian Legend to the Modern Nusantara Era &bull; &plusmn;5 min read',
        'hist.summary': '<strong>Executive Summary:</strong> Coffee history began in the forests of Ethiopia around the 9th century and spread across the world. From early cultivation in Yemen by Sufi orders, to the coffee house revolution in Europe. In Indonesia, coffee traces back to the VOC era in 1696, passing through the Cultuurstelsel (Forced Cultivation), and today the country is one of the world\'s best specialty coffee producers.',
        'hist.stat1': 'Kaldi\'s legend in Ethiopia',
        'hist.stat2': 'First coffee house in Istanbul',
        'hist.stat3': 'VOC brought coffee to Java',
        'hist.stat4': 'Indonesia\'s world coffee rank',
        'hist.e1.t': 'The Beginning in Ethiopia',
        'hist.e1.p': 'The story of coffee began in <strong>Kaffa, Ethiopia</strong>. According to legend, a shepherd named <strong>Kaldi</strong> noticed his goats became very energetic after eating red coffee berries from a wild tree. Ethiopia is still considered the genetic &ldquo;birthplace&rdquo; of world Arabica coffee.',
        'hist.e2.t': 'Spread Across the Islamic World',
        'hist.e2.p': 'In the 15th century, coffee began to be cultivated in <strong>Yemen</strong> and exported from the legendary port of <strong>Mocha</strong>. Sufi leaders used coffee as a stimulant to stay alert during night prayers. By 1554, the world\'s first coffee house opened in Istanbul, Turkey (Ottoman Empire).',
        'hist.e3.t': 'Coffee Arrives in Europe',
        'hist.e3.p': 'The 17th century marked coffee\'s arrival in Europe through Mediterranean trade routes. The first coffee house opened in <strong>Venice (1645)</strong>, followed by London (1652).',
        'hist.e3.q': '&ldquo;Penny Universities&rdquo; &mdash; for the price of one penny, people could exchange clever ideas for hours in London\'s coffee houses.<small>European coffee houses, 17th century</small>',
        'hist.e4.t': 'The Colonial Era & Coffee in Indonesia',
        'hist.e4.p': 'The Dutch (VOC) brought Arabica seedlings to <strong>Batavia (Jakarta)</strong> in 1696. Although the first attempt failed, the second batch in 1699 thrived and made Java a major coffee exporter.',
        'hist.e4.q': '&ldquo;Max Havelaar&rdquo; &mdash; the novel by Eduard Douwes Dekker (1859) that exposed the suffering of farmers under the Cultuurstelsel.<small>Forced Cultivation System, 1830s</small>',
        'hist.timeline.t': 'Coffee Timeline',
        'hist.tl1': '<strong>Kaldi\'s legend</strong> &amp; lively goats in Ethiopia.',
        'hist.tl2': 'First cultivation in <strong>Yemen (Mocha)</strong>.',
        'hist.tl3': 'First coffee house in <strong>Istanbul</strong>.',
        'hist.tl4': '<strong>VOC</strong> brought coffee seedlings to Java.',
        'hist.tl5': '<strong>First export</strong> of Javanese coffee to Europe.',
        'hist.tl6': 'The <strong>Forced Cultivation System</strong> begins.',
        'hist.tl7': '<strong>Robusta</strong> introduced to Indonesia.',
        'hist.reg.t': 'Indonesia\'s Regional History',
        'hist.reg.sub': 'Details of regions and local history of coffee development across the archipelago:',
        'hist.r1.t': 'Java',
        'hist.r1.p': 'Coffee was introduced by the VOC in 1696. It grew rapidly in the 18th&ndash;19th centuries. Key figures like <strong>Jacob Mossel</strong> guided this agriculture.',
        'hist.r2.t': 'Sumatra (Gayo)',
        'hist.r2.p': 'The VOC started planting in Aceh in the mid-1700s. <strong>Datuk Malikul Saleh</strong> is known as the early pioneer of Aceh coffee exports.',
        'hist.r3.t': 'Sulawesi (Toraja)',
        'hist.r3.p': 'Arabica was introduced around 1750 in Luwu. Toraja became legendary thanks to the support of local kings.',
        'hist.r4.t': 'Bali (Kintamani)',
        'hist.r4.p': 'Coffee was brought from Lombok in the 18th century. Large plantations were initially managed by the <strong>Buleleng Sultanate</strong>.',
        'hist.r5.t': 'Maluku & Papua',
        'hist.r5.p': 'Seedlings reached Maluku in the 1700s. In Papua (Wamena), coffee grew organically in the Baliem Valley and became one of the best.',
        'hist.mod.t': 'The Modern Coffee Movement',
        'hist.mod.h': '<th>Feature</th><th>Arabica</th><th>Robusta</th>',
        'hist.mod.r1': '<td>Taste</td><td>Smooth, Complex, Fruity</td><td>Strong, Bitter, Earthy</td>',
        'hist.mod.r2': '<td>Caffeine</td><td>1 &ndash; 1.5%</td><td>2 &ndash; 2.5%</td>',
        'hist.mod.r3': '<td>Altitude</td><td>1,200 &ndash; 2,000 masl</td><td>0 &ndash; 800 masl</td>',
        'hist.cta.t': 'Taste the History in a Cup of Coffee',
        'hist.cta.p': 'Sumatran heritage you can brew at home &mdash; Sidikalang Arabica &amp; Gayo Robusta.',
        'hist.cta.b1': 'View Coffee Products',
        'hist.cta.b2': 'How to Brew It Right',
        'hist.ref.t': 'References & Sources:',
        'prod.title': 'Our Premium Selection',
        'prod.loading': 'Loading our finest beans...',
        'prod.details': 'See Description',
        'prod.none': 'No products found. Please add products in the Admin Dashboard.',
        'prod.add': 'Add to Cart',
        'prod.soldout': 'Sold Out',
        'prod.low': 'Only {n} left!',
        'prod.nodesc': 'No description available for this product.',
        'prod.stock': 'Stock: {n} units',
        'prod.loading': 'Loading products...',
        'prod.desc': 'Description',
        'prod.reviews': 'Buyer Reviews',
        'prod.seeall': 'See all reviews ({n})',
        'prod.empty': 'No reviews yet for this product. Buy and track your order to leave the first star!',
        'prod.empty2': 'No reviews yet for this product.',
        'prod.shopnow': 'Shop Now',
        'prod.featnone': 'No featured products right now.',
        'prod.norating': 'No rating yet',
        'pd.stocklabel': 'Stock:',
        'pd.unit': 'units',
        'pd.taste': 'Taste Profile',
        'pd.netweight': 'Net Weight',
        'pd.note': '*Cupping SCAA standard. Brewing method determines taste profile.',
        'pd.stat': 'Coffee Stats',
        'pd.statbadge': 'Based on Taste Profile (SCAA Standard)',
        'pd.aroma': 'Aroma',
        'pd.acidity': 'Acidity',
        'pd.body': 'Body',
        'pd.aftertaste': 'Aftertaste',
        'pd.complexity': 'Flavor Complexity',
        'pd.balance': 'Balance',
        'pd.notfound': 'Product not found.',
        'pd.back': 'Back to Products',
        'pd.flavor': 'Flavor Notes',
        'pd.acid': 'Acidity',
        'pd.bdy': 'Body',
        'pd.aft': 'Aftertaste',
        'pd.statdesc.aroma': 'Distinct aroma with a blend of spices and cinnamon.',
        'pd.statdesc.acidity': 'Medium acidity, fresh and balanced.',
        'pd.statdesc.body': 'Medium body, neither too light nor too heavy.',
        'pd.statdesc.aftertaste': 'Clean and pleasant aftertaste.',
        'pd.statdesc.complexity': 'Medium flavor complexity: spices, cinnamon, lemon zest.',
        'pd.statdesc.balance': 'Good balance between flavor elements.',
        'pd.sa.aromaA': 'Complex aroma with various layers of spices and cinnamon.',
        'pd.sa.aromaB': 'Distinct aroma with a blend of spices and cinnamon.',
        'pd.sa.aromaC': 'Simple and clean aroma.',
        'pd.sa.acidA': 'High acidity, fresh and vibrant.',
        'pd.sa.acidB': 'Medium acidity, fresh and balanced.',
        'pd.sa.acidC': 'Low acidity, smooth and mild.',
        'pd.sa.bodyA': 'Full body, thick and satisfying on the palate.',
        'pd.sa.bodyB': 'Medium body, neither too light nor too heavy.',
        'pd.sa.bodyC': 'Light body, smooth and easy to drink.',
        'pd.sa.aftA': 'Clean and pleasant aftertaste.',
        'pd.sa.aftB': 'Long aftertaste, lingering on the palate.',
        'pd.sa.aftC': 'Short and light aftertaste.',
        'pd.sa.cxA': 'High flavor complexity: {n}.',
        'pd.sa.cxB': 'Medium flavor complexity: {n}.',
        'pd.sa.cxC': 'Simple and easy to enjoy flavors.',
        'pd.sa.balA': 'Well-balanced and harmonious flavor blend.',
        'pd.sa.balB': 'Good balance between flavor elements.',
        'pd.sa.balC': 'Flavor balance needs adjustment.',
        'brew.title': 'Brewing Steps',
        'brew.s1.t': '1. Prepare',
        'brew.s1.p': 'Use a 150-180ml cup. Heat water to <strong>91&ndash;96&deg;C</strong>.',
        'brew.s2.t': '2. Tear',
        'brew.s2.p': 'Open the outer package and tear the top of the filter along the perforation line.',
        'brew.s3.t': '3. Hook',
        'brew.s3.p': 'Spread the filter wings and hang them on the rim of the cup.',
        'brew.s4.t': '4. Bloom',
        'brew.s4.p': 'Pour 20&ndash;30ml of hot water and wait <strong>30&ndash;45 seconds</strong> for degassing.',
        'brew.s5.t': '5. Pour',
        'brew.s5.p': 'Pour the remaining water slowly in a circular motion. Total time: <strong>3&ndash;4 minutes</strong>.',
        'brew.s6.t': '6. Enjoy',
        'brew.s6.p': 'Lift the filter, stir briefly, and enjoy your coffee!',
        'brew.tips.t': 'Pro Tips',
        'brew.tips.1': 'Use mineral/filter water (avoid tap water).',
        'brew.tips.2': 'Brewing too long will make the coffee bitter.',
        'brew.tips.3': 'Brew directly over ice for <strong>Iced Coffee</strong>.',
        'brew.avoid.t': 'Avoid This',
        'brew.avoid.1': 'Do not use boiling water (100&deg;C) as it will ruin the aroma.',
        'brew.avoid.2': 'Do not skip the <strong>Bloom</strong> stage.',
        'brew.avoid.3': 'Do not store in damp places or under direct light.',
        'brew.news.t': 'Latest Coffee News & Tips',
        'brew.news.load': 'Fetching the latest brew news...',
        'brew.fb.t': 'Share Your Experience',
        'brew.fb.name': 'Your Name',
        'brew.fb.name.ph': 'Your name or &lsquo;Anonymous&rsquo;',
        'brew.fb.rating': 'Rating',
        'brew.fb.text': 'Your Feedback',
        'brew.fb.text.ph': 'What did you think?',
        'brew.fb.btn': 'Post Review',
        'contact.title': 'Visit Our Brew House',
        'contact.loc.t': 'Our Location',
        'contact.loc.p': 'Jl. Insinyur H. Juanda, Bekasi,<br>West Java, Indonesia',
        'contact.hours.t': 'Opening Hours',
        'contact.hours.mon': 'Monday - Saturday: 09:00 - 17:00 WIB',
        'contact.hours.sun': 'Sunday: Closed',
        'contact.quick.t': 'Quick Contact',
        'contact.quick.wa': 'WhatsApp: +62 812-1909-2900',
        'contact.quick.mail': 'Email: kreasiguna2026@gmail.com',
        'contact.social.mail': 'Email',
        'contact.form.t': 'Send a Message',
        'contact.form.name': 'Full Name',
        'contact.form.name.ph': 'Your name',
        'contact.err.name': 'Name is required (min. 3 characters, letters only).',
        'contact.form.email': 'Email',
        'contact.form.email.ph': 'email@example.com',
        'contact.err.email': 'Please enter a valid email address.',
        'contact.form.wa': 'WhatsApp No.',
        'contact.form.wa.ph': '0812...',
        'contact.err.wa': 'WhatsApp number must start with 08 or 8 (max 12 digits).',
        'contact.form.purpose': 'Purpose',
        'contact.opt.buy': 'Purchase / Order',
        'contact.opt.ask': 'Product Question',
        'contact.opt.other': 'Other',
        'contact.form.purpose2': 'Other purpose (write it yourself)',
        'contact.form.purpose2.ph': 'e.g. Partnership, collaboration, etc',
        'contact.err.purpose': 'Please write your purpose.',
        'contact.form.msg': 'Message',
        'contact.form.msg.ph': 'Write your message here...',
        'contact.err.msg': 'Message is required (min. 10 characters).',
        'contact.btn.email': 'Send to Email',
        'contact.btn.wa': 'Contact via WhatsApp',
        'contact.admin.q': 'Managing the brew house?',
        'cart.title': 'Your Cart',
        'cart.empty': 'Your cart is empty.',
        'cart.missing': 'Product no longer available',
        'stock.out': 'This product is out of stock.',
        'stock.max': 'Quantity has reached the stock limit.',
        'cart.browse': 'Browse Products',
        'cart.continue': '&larr; Continue Shopping',
        'cart.continueBrowse': '&larr; Continue Browsing',
        'cart.back': '&larr; Back',
        'cart.quickadd': 'Add More Products',
        'cart.hide': 'Hide',
        'cart.show': 'Show',
        'cart.seeall': 'See All &rarr;',
        'cart.summary': 'Order Summary',
        'cart.subtotal': 'Subtotal',
        'cart.total': 'Total',
        'cart.checkout': 'Checkout Now &rarr;',
        'step.cart': 'Cart',
        'step.details': 'Details',
        'step.pay': 'Pay',
        'gate.title': 'Checkout',
        'gate.sub': 'Choose how to continue your order.',
        'gate.google.t': 'Login with Google',
        'gate.google.p': 'Faster and easier to track your orders.',
        'gate.google.btn': 'Login with Google',
        'gate.guest.t': 'Continue as Guest',
        'gate.guest.p': 'No login needed. Orders can still be tracked with order number and email.',
        'gate.guest.btn': 'Continue as Guest',
        'gate.info.t': 'By continuing as a guest, you can still:',
        'gate.info.1': 'Make payments',
        'gate.info.2': 'Receive order proof via email',
        'gate.info.3': 'Track orders using order number + email',
        'gate.back': '&larr; Back to Cart',
        'checkout.back': '&larr; Back to Cart',
        'checkout.title': 'Complete Your Order',
        'checkout.empty': 'Your cart is empty. <a href="products.html">Go back to shop</a>.',
        'checkout.form.t': 'Recipient Details',
        'checkout.autofill.q': 'Use your last shipping address?',
        'checkout.autofill.btn': 'Auto Fill',
        'checkout.name': 'Full Name *',
        'checkout.name.err': 'Enter your full name (min. 3 characters).',
        'checkout.wa': 'WhatsApp Number *',
        'checkout.wa.err': 'WhatsApp number must start with 08 or 8 (max 12 digits), e.g. 081234567890.',
        'checkout.email': 'Email *',
        'checkout.email.err': 'Enter a valid email (must end with @gmail.com).',
        'checkout.addr.t': 'Shipping Address',
        'checkout.addr.l': 'Full Address *',
        'checkout.loc.now': 'Current Location',
        'checkout.loc.map': 'Pick on Map',
        'checkout.addr.note': 'Note: Please add your house number/block/RT/RW in full.',
        'checkout.addr.err': 'Enter a complete address (min. 10 characters).',
        'checkout.prov': 'Province *',
        'checkout.prov.ph': 'Select province',
        'checkout.prov.err': 'Select a province.',
        'checkout.city': 'City / Regency *',
        'checkout.city.ph': 'Select a province first',
        'checkout.city.err': 'Select a city/regency.',
        'checkout.zip': 'Postal Code *',
        'checkout.zip.err': '5-digit postal code.',
        'checkout.ship': 'Delivery Service *',
        'checkout.ship.reg': 'Regular (J&amp;T / JNE) &mdash; Rp 15.000',
        'checkout.ship.sameday': 'GoSend Same Day &mdash; Rp 25.000',
        'checkout.ship.instant': 'GoSend Instant &mdash; Rp 45.000',
        'checkout.note': 'Note for Seller (Optional)',
        'checkout.note.ph': 'e.g. Extra bubble wrap...',
        'checkout.saveaddr': 'Save this address for future orders',
        'checkout.final': 'Final Summary',
        'checkout.shipfee': 'Shipping Fee',
        'checkout.pay.scan': 'Scan with your Gojek / GoPay app.',
        'checkout.pay.method': 'Payment Method',
        'checkout.pay.transfer': 'Bank Transfer',
        'checkout.pay.proof': 'Upload Payment Proof',
        'checkout.pay.pick': 'Choose File',
        'checkout.pay.nofile': 'No file selected',
        'checkout.pay.submit': 'Submit Payment & Order',
        'checkout.proceed': 'Proceed to Payment &rarr;',
        'checkout.map.t': 'Drag the Pin to Your Home',
        'checkout.map.sub': 'Drag the map or drop the red pin exactly at your home location so the courier address is accurate.',
        'checkout.map.search.ph': 'Search street, neighborhood, or building name...',
        'checkout.map.search': 'Search',
        'checkout.map.detail': 'House Number / Block / RT-RW Details (Optional):',
        'checkout.map.detail.ph': 'e.g. Block H3 No. 22, RT 02/RW 05',
        'checkout.map.use': 'Use This Location',
        'common.cancel': 'Cancel',
        'common.close': 'Close',
        'track.hero.t': 'Track Your Order',
        'track.hero.p': 'Open the tracking link from your order email, or enter your order ID after logging in.',
        'track.id.label': 'Order ID',
        'track.id.ph': 'e.g. ORD-1792475795722',
        'track.hint': 'The order ID can be found on your purchase receipt.',
        'track.btn': 'Track Order',
        'track.btn.search': 'Searching...',
        'track.recent': 'Your Recent Orders on This Device:',
        'track.err.t': 'Order ID not found.',
        'track.err.p': 'Please check your ID again or contact us via WhatsApp.',
        'track.back': 'Back',
        'track.result.t': 'Order Tracking Result',
        'track.print': 'Print Receipt',
        'track.k.id': 'Order ID',
        'track.k.date': 'Order Date',
        'track.k.status': 'Order Status',
        'track.k.method': 'Payment Method',
        'track.k.delivery': 'Delivery',
        'track.k.total': 'Total Payment',
        'track.tl.1': 'Order Placed',
        'track.tl.2': 'Processing',
        'track.tl.3': 'Shipped',
        'track.tl.4': 'Completed',
        'track.panel.items': 'Items in Order',
        'track.receipt.t': 'Payment Proof',
        'track.receipt.hint': '(Click to view full size)',
        'track.note': 'Your order is being processed by our team.',
        'track.reorder': 'Buy Again',
        'track.noitems': 'No items',
        'track.rate': '★ Rate & Review',
        'track.help.1.t': 'Where can I find my order ID?',
        'track.help.1.p': 'The order ID is printed on the payment receipt received after checkout.',
        'track.help.2.t': 'Order not found?',
        'track.help.2.p': 'Make sure the ID is typed correctly or contact us with your payment proof.',
        'track.help.wa': 'Contact Us',
        'acc.gate.t': 'Log in to Your Account',
        'acc.gate.p': 'Log in to view your orders, reviews, and shipping addresses.',
        'acc.gate.btn': 'Log in with Google',
        'acc.gate.back': '&larr; Back to Home',
        'acc.menu.orders': 'My Orders',
        'acc.menu.reviews': 'My Reviews',
        'acc.menu.addr': 'Shipping Addresses',
        'acc.menu.profile': 'My Profile',
        'acc.menu.logout': 'Logout',
        'acc.sec.orders.t': 'My Orders',
        'acc.sec.orders.sub': 'History of all your orders here.',
        'acc.sec.reviews.t': 'My Reviews',
        'acc.sec.reviews.sub': 'Stars & comments you have given.',
        'acc.sec.addr.t': 'Shipping Addresses',
        'acc.sec.addr.sub': 'Saved address list <small>(max 3)</small> &mdash; faster checkout.',
        'acc.sec.profile.t': 'My Profile',
        'acc.sec.profile.sub': 'Change your display name & profile photo.',
        'acc.f.all': 'All',
        'acc.f.pending': 'Pending',
        'acc.f.processing': 'Processing',
        'acc.f.shipped': 'Shipped',
        'acc.f.completed': 'Completed',
        'acc.f.cancelled': 'Cancelled',
        'acc.f.rated': 'Rated',
        'acc.f.unrated': 'Not Rated Yet',
        'acc.loading.orders': 'Loading orders\u2026',
        'acc.loading.reviews': 'Loading reviews\u2026',
        'acc.loading.addr': 'Loading addresses\u2026',
        'acc.addr.add': '+ Add New Address',
        'acc.f.name': 'Recipient Name',
        'acc.ph.name': 'Full name',
        'acc.f.wa': 'WhatsApp Number',
        'acc.f.kel': 'Village',
        'acc.ph.kel': 'Village name',
        'acc.f.kec': 'District',
        'acc.ph.kec': 'District name',
        'acc.f.city': 'City / Regency',
        'acc.ph.city': 'Select city/regency',
        'acc.f.prov': 'Province',
        'acc.ph.prov': 'Select province',
        'acc.f.zip': 'Postal Code',
        'acc.f.addr': 'Full Address (Street & House Number)',
        'acc.ph.addr': '123 Example St No. 10, RT 002/RW 005',
        'acc.btn.save': 'Save Address',
        'acc.prof.unavail': 'Profile editing is not enabled yet. Run the <code>supabase/profiles.sql</code> migration in Supabase SQL Editor first.',
        'acc.prof.change': 'Change Photo',
        'acc.prof.google': 'Google Photo',
        'acc.prof.quota.loading': 'Loading quota\u2026',
        'acc.prof.name': 'Display Name',
        'acc.prof.name.ph': 'Your name',
        'acc.prof.name.hint': 'Maximum 30 characters.',
        'acc.prof.photo': 'Profile Photo',
        'acc.prof.google.sub': 'Use the photo from your Google account.',
        'acc.prof.upload': 'Upload from Device',
        'acc.prof.upload.sub': 'JPG/PNG image, max 5MB.',
        'acc.prof.reset': 'Back to Default Photo',
        'acc.prof.save': 'Save Changes',
        'acc.edit.t': 'Edit Review',
        'acc.edit.verified': 'Verified purchase',
        'acc.edit.rating': 'Your rating',
        'acc.edit.review': 'Your review',
        'acc.edit.ph': 'How do the taste, aroma, and product feel?...',
        'acc.edit.help': 'Share your experience to help other buyers.',
        'acc.edit.anon': 'Show as Anonymous',
        'acc.edit.anon.sub': 'Name shown masked (e.g. a*****p) &amp; without profile photo.',
        'acc.edit.saving': 'Saving review...',
        'acc.edit.please': 'Please wait a moment.',
        'acc.edit.ok': 'Review Updated!',
        'acc.edit.ok.sub': 'Your review changes have been saved.',
        'cart.viewcart': 'View Cart',
        'cart.item': 'Item',
        'cart.qty': 'Qty',
        'common.ok': 'Got it',
        'track.err.idfill.t': 'Order ID not entered',
        'track.err.idfill.p': 'Please enter your Order ID first.',
        'track.err.token.t': 'Access restricted',
        'track.err.token.p': "This tracking link doesn't match any order. If this is your order, ask the seller for a new link.",
        'track.err.login.t': 'Login required',
        'track.err.login.p': 'To protect buyer data, order tracking is only available after login. Sign in with the account used to place the order.',
        'track.err.denied.p': "This order ID doesn't belong to the signed-in account or was not found. Other people's orders cannot be shown.",
        'track.status.PENDING': 'Awaiting Payment',
        'track.status.CONFIRMED': 'Processing',
        'track.status.PAID': 'Processing',
        'track.status.SHIPPED': 'Shipped',
        'track.status.DELIVERED': 'Completed',
        'track.status.COMPLETED': 'Completed',
        'track.status.CANCELLED': 'Cancelled',
        'track.note.PENDING': 'Your order is awaiting payment verification.',
        'track.note.CONFIRMED': 'Payment confirmed and your order is being processed.',
        'track.note.PAID': 'Payment confirmed and your order is being processed.',
        'track.note.SHIPPED': 'Your order has been shipped. Thank you for waiting!',
        'track.note.DELIVERED': 'Your order has arrived. Thank you for shopping with us!',
        'track.note.COMPLETED': 'Your order is complete. Thank you for shopping with us!',
        'track.note.CANCELLED': 'This order has been cancelled.',
        'track.note.unknown': 'Order status: ',
        'cart.remove.t': 'Remove from cart?',
        'cart.remove.msg': 'Are you sure you want to remove "{n}" from the cart?',
        'cart.remove.yes': 'Yes, Remove',
        'logout.t': 'Log out of your account?',
        'logout.msg': 'Your login session will end and the shopping cart on this device will be cleared.',
        'logout.yes': 'Yes, Log Out',
        'alert.warning': 'Attention',
        'alert.success': 'Success',
        'alert.danger': 'Failed',
        'alert.info': 'Info',
        'common.okbtn': 'OK',
        'order.ok.t': 'Order Placed Successfully!',
        'order.ok.desc': 'Thank you for shopping at Kreasi Guna. Order details have been sent to your email.',
        'order.ok.id': 'Order Number',
        'order.ok.pay': 'Payment Method',
        'order.ok.total': 'Total Payment',
        'order.ok.date': 'Order Date',
        'order.ok.track': 'View Order Details',
        'co.pay.qr': 'Scan the QR code above with your Gojek / GoPay / Any QRIS app.',
        'co.pay.transfer.maint': 'Direct Bank Transfer is currently under maintenance.',
        'co.pay.transfer.soon': 'Coming Soon! Please use QRIS for now.',
        'co.pay.processing': 'Processing Order...',
        'co.pay.receipt.first': 'Upload your payment proof first.',
        'co.db.na': 'Database service is unavailable. Please try again shortly.',
        'co.order.fail': 'Failed to submit order: ',
        'co.note.base': 'Note: Please add your house number / block / RT-RW in full.',
        'co.note.map': 'Note: Location successfully picked from the map! Please add your house number / block / RT-RW if incomplete.',
        'co.note.gps': 'Note: Current location successfully filled! Please add your house number / block / RT-RW manually.',
        'co.note.approx': 'Note: Please complete/change this address with your exact house number / block. <span style="color:#d9381e;">(Detected as approximate location - Accuracy: ~{n}m)</span>',
        'co.geo.outarea': 'Your location is detected outside our delivery area (Jakarta, Bekasi, Bandung, Surabaya — Java only). Please choose the nearest delivery city manually.',
        'co.geo.searchfail': 'Address search failed. Please type your address manually.',
        'co.geo.listfail': 'Location search failed. Check your internet connection.',
        'co.geo.autoaddrfail': 'Failed to fetch the address automatically. Please type your address manually.',
        'co.geo.noloc': 'Failed to detect your current location.',
        'co.geo.denied': 'Location access was denied by the browser/user. Please fill in your address manually.',
        'co.geo.gpsfail': 'Failed to detect location automatically. The map will open at the default coordinates (Jakarta) — please drag the pin to your location.',
        'form.name.required': 'Name is required.',
        'form.name.min': 'Name must be at least 3 characters.',
        'form.name.max': 'Name must be at most 30 characters.',
        'form.name.letters': 'Name must contain letters.',
        'form.phone.required': 'WhatsApp number is required.',
        'form.phone.format': 'WhatsApp number must start with 08 or 8 (max 12 digits).',
        'form.email.required': 'Email is required.',
        'form.email.gmail': 'Email must end with @gmail.com.',
        'form.email.invalid': 'Enter a valid email address.',
        'form.addr.min': 'Address must be at least 10 characters.',
        'form.addr.max': 'Address must be at most 300 characters.',
        'form.zip.format': 'Postal code must be 5 digits.',
        'form.prov.pick': 'Choose a province.',
        'form.city.pick': 'Choose a city/regency.',
        'form.kel.required': 'Sub-district is required.',
        'form.kel.min': 'Sub-district must be at least 2 characters.',
        'form.kel.max': 'Sub-district must be at most 80 characters.',
        'form.kec.required': 'District is required.',
        'form.kec.min': 'District must be at least 2 characters.',
        'form.kec.max': 'District must be at most 80 characters.',
        'form.msg.required': 'Message is required.',
        'form.msg.min': 'Message must be at least 10 characters.',
        'rate.title': 'Write a Review',
        'rate.title.prefix': 'Write a Review: ',
        'rate.q1': 'How was your experience?',
        'rate.q2': 'Your review (optional)',
        'rate.photo': 'Add photos (optional, max 3)',
        'rate.submit': 'Submit Review ★',
        'rate.sending': 'Sending review...',
        'rate.ok.t': 'Review Sent Successfully!',
        'rate.ok.sub': 'Thank you for sharing your experience. Your review means a lot to us and other buyers.',
        'rate.order': 'Order ',
        'rate.picked': 'You picked: ',
        'rate.lbl.1': 'Very poor',
        'rate.lbl.2': 'Not great',
        'rate.lbl.3': 'Average',
        'rate.lbl.4': 'Good',
        'rate.lbl.5': 'Very satisfied',
        'rate.fail': 'Failed to save rating. Try again.',
        'rate.sendfail': 'Failed to send review. Try again.',
        'acc.saved': 'Saved ✓',
        'confirm.t': 'Are you sure?',
        'common.yes': 'Yes',
        'addrbook.title': 'Saved Addresses',
        'addrbook.max': '(max. 3)',
        'addrbook.save': '+ Save this address',
        'addrbook.empty': 'No saved addresses yet. Fill in the form and save for a faster checkout next time.',
        'acc.viewdetail': 'View Details',
        'acc.hidedetail': 'Hide Details',
        'acc.track': 'Track',
        'acc.order.empty': 'No orders yet.',
        'acc.order.startshop': 'Start Shopping',
        'acc.order.nocat': 'No orders in this category.',
        'acc.order.showall': 'Show All',
        'acc.order.loadfail': 'Failed to load orders. Reload the page to try again.',
        'acc.order.more': '+{n} more',
        'acc.note.PENDING': 'Your order is waiting for payment verification from our team.',
        'acc.note.CONFIRMED': 'Payment confirmed and your order is being processed.',
        'acc.note.PAID': 'Payment confirmed and your order is being processed.',
        'acc.note.SHIPPED': 'Good news! Your coffee is on its way to your address.',
        'acc.note.COMPLETED': 'Order complete. We hope you enjoy your Smart Drip Coffee!',
        'acc.note.DELIVERED': 'Order complete. We hope you enjoy your Smart Drip Coffee!',
        'acc.note.CANCELLED': 'This order was cancelled. Contact us for more information.',
        'acc.note.default': 'Your order is being processed.',
        'acc.detail.summary': 'Order Summary',
        'acc.detail.nosummary': 'No product details available.',
        'acc.detail.ship': 'Shipping Information',
        'acc.lbl.name': 'Name:',
        'acc.lbl.phone': 'Phone:',
        'acc.lbl.addr': 'Address:',
        'acc.lbl.ship': 'Shipping:',
        'acc.lbl.pay': 'Payment:',
        'acc.receipt': 'Payment Proof:',
        'acc.buyall': 'Buy All Again',
        'acc.gone': 'Product "{n}" is no longer in the catalog.',
        'acc.soldout': 'Sorry, "{n}" is out of stock.',
        'acc.stockfull': 'Not enough stock (cart is already full).',
        'acc.added': '"{n}" × {m} added to cart',
        'acc.addedbtn': '✓ Added',
        'acc.rev.general': 'General Review',
        'acc.rev.nocomment': 'No comment.',
        'acc.rev.edit': 'Edit',
        'acc.rev.delete': 'Delete',
        'acc.edit.nomore': 'No more edits',
        'acc.edit.left': '{n} edits left',
        'acc.rev.unrated': 'Not rated yet · Order {n}',
        'acc.rev.empty': 'No reviews yet. Rate your orders via the Track Order page.',
        'acc.rev.nocat': 'No reviews in this category.',
        'acc.rev.loadfail': 'Failed to load reviews. Reload the page to try again.',
        'acc.edit.max': 'Reviews can be edited at most 2 times.',
        'acc.edit.empty': 'Write a comment before saving.',
        'acc.edit.fail': 'Failed to update review: {n}',
        'acc.edit.trylater': 'try again later.',
        'acc.delrev.t': 'Delete this review?',
        'acc.delrev.m': 'Deleted reviews cannot be restored.',
        'acc.delrev.fail': 'Failed to delete review: {n}',
        'acc.delrev.yes': 'Yes, Delete',
        'acc.addr.empty': 'No saved addresses yet.',
        'acc.addr.del.t': 'Delete this address?',
        'acc.addr.del.m': 'This address will be removed from your saved addresses.',
        'acc.quota.left': '{n} changes left today',
        'acc.quota.out': 'Quota used — come back tomorrow',
        'acc.quota.empty': 'You have used all changes for today. Come back tomorrow!',
        'acc.prof.self': 'Your Photo',
        'acc.prof.alt': 'Profile photo',
        'acc.prof.altyou': 'Your photo',
        'acc.savephoto.t': 'Save New Photo',
        'acc.savephoto.m': 'Change your profile photo to this one? The change will be saved (uses today\u2019s quota).',
        'acc.savephoto.yes': 'Yes, Save',
        'acc.resetphoto.t': 'Revert to Default Photo',
        'acc.resetphoto.m': 'Revert to your default account photo (Google photo)?',
        'acc.resetphoto.yes': 'Yes, Revert',
        'acc.file.type': 'File must be an image: {n}',
        'acc.file.size': 'Photo size max 5MB: {n}',
        'acc.pickfirst': 'Choose the photo to upload first.',
        'acc.saving': 'Saving\u2026',
        'acc.uploadfail': 'Photo upload failed.',
        'acc.session.expired': 'Your session expired. Please log in again.',
        'acc.nochanges': 'No changes to save.',
        'acc.prof.saved': 'Profile saved! {n} changes left today.',
        'acc.prof.fail': 'Failed to save profile.',
        'acc.prof.savefail': 'Failed to save.',
        'acc.user': 'User',
        'acc.st.PENDING': 'Pending',
        'acc.st.CONFIRMED': 'Processing',
        'acc.st.PAID': 'Processing',
        'acc.st.SHIPPED': 'Shipped',
        'acc.st.DELIVERED': 'Completed',
        'acc.st.COMPLETED': 'Completed',
        'acc.st.CANCELLED': 'Cancelled',
        'acc.kel': 'Ward ',
        'acc.kec': 'District ',
        'sel.city.jakarta-pusat': 'Central Jakarta',
        'sel.city.jakarta-selatan': 'South Jakarta',
        'sel.city.jakarta-timur': 'East Jakarta',
        'sel.city.jakarta-barat': 'West Jakarta',
        'sel.city.jakarta-utara': 'North Jakarta',
        'sel.city.kota-bekasi': 'Bekasi City',
        'sel.city.kab-bekasi': 'Bekasi Regency',
        'sel.city.kota-bandung': 'Bandung City',
        'sel.city.kab-bandung': 'Bandung Regency',
        'sel.city.kota-surabaya': 'Surabaya City',
        'sel.prov.jakarta': 'DKI Jakarta',
        'sel.prov.jawa-barat': 'West Java',
        'sel.prov.jawa-timur': 'East Java'
    }
};

let currentLang = LANG_DEFAULT;

/* Bendera SVG (emoji bendera tidak dirender di Windows) */
const FLAG_SVG = {
    id: '<svg viewBox="0 0 24 16" width="23" height="15" aria-hidden="true"><rect width="24" height="8" fill="#CE1126"/><rect y="8" width="24" height="8" fill="#fff"/></svg>',
    en: '<svg viewBox="0 0 24 16" width="23" height="15" aria-hidden="true"><rect width="24" height="16" fill="#B22234"/><g fill="#fff"><rect y="2.46" width="24" height="1.23"/><rect y="4.92" width="24" height="1.23"/><rect y="7.38" width="24" height="1.23"/><rect y="9.85" width="24" height="1.23"/><rect y="12.31" width="24" height="1.23"/></g><rect width="10" height="8.6" fill="#3C3B6E"/></svg>'
};

function getSavedLang() {
    try {
        const v = localStorage.getItem(LANG_STORAGE_KEY);
        if (v === 'id' || v === 'en') return v;
    } catch (e) {}
    return LANG_DEFAULT;
}

function saveLang(lang) {
    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
}

function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key] !== undefined)
        ? I18N[currentLang][key]
        : key;
}

/* Alias t() untuk dipakai di scope yang mendeklarasikan variabel lokal `t`
   (mis. FORM_VALIDATORS), supaya tidak ter-shadow. */
function tr(key) {
    return t(key);
}

function applyLang(lang) {
    const changed = lang !== currentLang;
    currentLang = lang;
    saveLang(lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-flag').forEach(el => { el.innerHTML = FLAG_SVG[lang] || FLAG_SVG.id; });
    document.querySelectorAll('.lang-code').forEach(el => { el.textContent = t('lang.' + lang); });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        if (k && I18N[currentLang] && I18N[currentLang][k] !== undefined) {
            el.innerHTML = t(k);
        }
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const k = el.getAttribute('data-i18n-ph');
        if (k && I18N[currentLang] && I18N[currentLang][k] !== undefined) {
            el.setAttribute('placeholder', t(k));
        }
    });

    // Konten yang di-generate JS (kartu produk, testimoni, dll) ikut diterjemahkan ulang
    if (changed && typeof window.onLangChange === 'function') {
        try { window.onLangChange(currentLang); } catch (e) {}
    }
}

function toggleLang() {
    applyLang(currentLang === 'id' ? 'en' : 'id');
}

/* Dipanggil applyLang: konten yang di-generate JS (kartu produk, tombol ulasan)
   dirender ulang supaya ikut berganti bahasa. Aman dipanggil berulang. */
window.onLangChange = function () {
    try {
        const pg = document.getElementById('product-grid');
        if (pg && pg.querySelector('.product-card')) initShop();
        const fg = document.getElementById('featured-grid');
        if (fg && fg.querySelector('.product-card')) renderFeaturedProducts();
        const smb = document.getElementById('see-more-btn');
        if (smb && smb.dataset.total && parseInt(smb.dataset.shown) < parseInt(smb.dataset.total)) {
            smb.textContent = t('home.testi.more');
        } else if (smb && smb.dataset.total) {
            smb.textContent = t('home.testi.less');
        }
        const tg = document.getElementById('testimonials-grid');
        if (tg && tg.querySelector('.no-reviews')) renderTestimonials();

        // Keranjang (halaman cart + preview dropdown di nav)
        if (typeof renderCart === 'function') renderCart();
        if (typeof renderCartPreview === 'function') renderCartPreview();

        // Modal ulasan produk: kapasitas bintang + judul/kartu yang memakai nama produk
        const rs = document.getElementById('rate-stars');
        if (rs && rs.dataset.ready) { delete rs.dataset.ready; previewRateStars(0); }
        const rt = document.getElementById('rate-modal-title');
        if (rt && rt.dataset.pname) rt.innerText = t('rate.title.prefix') + rt.dataset.pname;
        const ro = document.getElementById('rate-card-order');
        if (ro && ro.dataset.orderid) ro.innerText = t('rate.order') + ro.dataset.orderid;

        // Hasil lacak pesanan: render ulang agar status/catatan berganti bahasa
        const trRes = document.getElementById('track-result');
        if (trRes && !trRes.classList.contains('hidden') && window._trackOrderData
            && typeof window.handleTrackOrder === 'function') {
            const token = new URLSearchParams(window.location.search).get('token');
            const ti = document.getElementById('track-id-input');
            if (token || (ti && ti.value.trim())) window.handleTrackOrder();
        }

        // Halaman akun (render inline di account.html)
        if (typeof window.renderAccountForLang === 'function') window.renderAccountForLang();

        // Halaman detail produk (product.html?id=...)
        if (typeof window.renderProductDetail === 'function' && document.getElementById('pd-grid')) {
            window.renderProductDetail();
        }
    } catch (e) { /* jangan sampai switch bahasa gagal karena render ulang */ }
};

function initLanguageToggle() {
    const nav = document.querySelector('nav.container');
    if (!nav) return;
    if (document.getElementById('lang-toggle')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-toggle';
    btn.id = 'lang-toggle';
    btn.setAttribute('aria-label', 'Ganti bahasa');
    btn.innerHTML = `<span class="lang-flag" id="lang-flag">${FLAG_SVG.id}</span><span class="lang-code" id="lang-code">IDN</span>`;
    btn.addEventListener('click', toggleLang);
    nav.appendChild(btn);
}

/* ===== PROFIL AKTIF (nama & foto dari tabel profiles, fallback user_metadata) =====
   Tabel profiles belum dimigrasi? -> getActiveProfile() return null dan semua
   titik baca memakai user_metadata seperti biasa (perilaku lama, tanpa error). */
let _profileCache = { userId: null, data: null, fetchedAt: 0 };

/** Ambil profil tampilan user (cached 30 detik). Invalidate pakai invalidateProfileCache(). */
async function getActiveProfile(session) {
    const user = session && session.user;
    if (!user || !supabaseClient) return null;
    const now = Date.now();
    if (_profileCache.userId === user.id && _profileCache.data !== undefined && now - _profileCache.fetchedAt < 30000) {
        return _profileCache.data;
    }
    const meta = user.user_metadata || {};
    const fallback = {
        name: meta.full_name || user.email || 'Pengguna',
        avatar: meta.avatar_url || '',
        profile: null
    };
    let result = fallback;
    try {
        const { data, error } = await supabaseClient.from('profiles').select('*').eq('user_id', user.id).maybeSingle();
        if (!error && data) {
            const googleAvatar = data.google_avatar_url || meta.avatar_url || '';
            const avatar = data.avatar_url || (data.avatar_source === 'google' ? googleAvatar : '') || googleAvatar;
            result = {
                name: data.display_name || meta.full_name || user.email || 'Pengguna',
                avatar: avatar,
                profile: data
            };
        } else if (error && !/relation|does not exist|schema/i.test(error.message || '')) {
            console.warn('Gagal membaca profiles:', error.message);
        }
    } catch (e) {
        console.warn('Gagal membaca profiles:', e);
    }
    _profileCache = { userId: user.id, data: result, fetchedAt: now };
    return result;
}

function invalidateProfileCache() {
    _profileCache = { userId: _profileCache.userId, data: undefined, fetchedAt: 0 };
    activeProfile = null;
}

// USER SESSION & CART STATES (DYNAMIC PER USER ID)
let cart = {};
const FORM_FIELDS = ['customer-name', 'customer-phone', 'customer-email', 'shipping-city', 'customer-province', 'customer-postal-code', 'delivery-service', 'customer-address'];

let currentUserId = null;
let activeProfile = null; // { name, avatar, profile } — dipakai konteks sync (loadUserSpecificState)
window._selectedBookIdx = -1;
let isFirstAuthCheck = true;

function getCartStorageKey() {
    return currentUserId ? `coffee_cart_${currentUserId}` : 'coffee_cart';
}

function getFormStorageKey() {
    return currentUserId ? `checkout_form_data_${currentUserId}` : 'checkout_form_data';
}

function getProfileStorageKey() {
    return currentUserId ? `customer_profile_${currentUserId}` : 'customer_profile';
}

function getRecentOrdersStorageKey() {
    return currentUserId ? `recent_orders_${currentUserId}` : 'recent_orders';
}

function loadUserSpecificState(session) {
    // 1. Reload the cart
    try {
        cart = JSON.parse(localStorage.getItem(getCartStorageKey()) || '{}');
    } catch (e) {
        console.warn("Gagal membaca coffee_cart dari localStorage:", e);
        cart = {};
    }
    renderCart();

    // 2. Reload checkout form or track state depending on the page
    const path = window.location.pathname;
    let page = path.split("/").pop();
    if (page.endsWith('.html')) page = page.slice(0, -5);
    if (page === 'checkout') {
        const saved = localStorage.getItem(getFormStorageKey());
        if (saved) {
            try {
                const data = JSON.parse(saved);
                FORM_FIELDS.forEach(id => {
                    const el = document.getElementById(id);
                    if (el && data[id]) el.value = data[id];
                });
            } catch (e) {
                console.warn("Gagal membaca checkout_form_data dari localStorage:", e);
            }
        } else {
            // Clear fields if no saved form data for this user
            FORM_FIELDS.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
        }

        // Autofill name and email from active session
        const nameEl = document.getElementById('customer-name');
        const emailEl = document.getElementById('customer-email');
        if (session && session.user) {
            if (nameEl) nameEl.value = (activeProfile && activeProfile.name) || session.user.user_metadata.full_name || '';
            if (emailEl) emailEl.value = session.user.email || '';
        } else {
            if (nameEl) nameEl.value = '';
            if (emailEl) emailEl.value = '';
        }
        
        // Trigger shipping update since fields changed
        const provSelect = document.getElementById('customer-province');
        const citySelect = document.getElementById('shipping-city');
        if (provSelect && citySelect) {
            const c = citySelect.value;
            const p = (c && SHIPPING_CITY_PROVINCE[c]) ? SHIPPING_CITY_PROVINCE[c] : provSelect.value;
            populateShippingCities(p, c);
        }
        window.handleShippingUpdate();
        
        if (typeof window.checkAutofillProfile === 'function') {
            window.checkAutofillProfile();
        }
    } else if (page === 'track' || page === '') {
        if (typeof window.renderRecentOrdersTrack === 'function') {
            window.renderRecentOrdersTrack();
        }
    }
}

// --- GOOGLE OAUTH AUTHENTICATION LOGIC ---
async function updateAuthUI() {
    const navLinks = document.getElementById('nav-links');
    if (!navLinks) return;

    let authLi = document.getElementById('auth-nav-item');
    if (!authLi) {
        authLi = document.createElement('li');
        authLi.id = 'auth-nav-item';
        const cartLi = document.getElementById('cart-nav-link')?.parentElement;
        if (cartLi) {
            navLinks.insertBefore(authLi, cartLi);
        } else {
            navLinks.appendChild(authLi);
        }
    }

    if (!supabaseClient) {
        authLi.innerHTML = `<a href="javascript:void(0)" data-i18n="auth.login" style="opacity: 0.5; cursor: not-allowed;">Masuk</a>`;
        return;
    }

    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        
        // Handle User Session State changes
        const oldUserId = currentUserId;
        if (session && session.user) {
            currentUserId = session.user.id;
        } else {
            currentUserId = null;
        }

        // Login (null -> uid): pindahkan isi keranjang tamu 'coffee_cart' ke
        // 'coffee_cart_<uid>' supaya barang yang ditambahkan sebelum login tidak hilang.
        if (currentUserId && !oldUserId) {
            try {
                const guestRaw = localStorage.getItem('coffee_cart');
                const guestCart = guestRaw ? JSON.parse(guestRaw) : null;
                const userKey = `coffee_cart_${currentUserId}`;
                if (guestCart && typeof guestCart === 'object') {
                    const userCart = JSON.parse(localStorage.getItem(userKey) || '{}') || {};
                    let merged = false;
                    Object.keys(guestCart).forEach(k => {
                        const q = parseInt(guestCart[k], 10);
                        if (!k || !(q > 0)) return;
                        userCart[k] = (parseInt(userCart[k], 10) || 0) + q;
                        merged = true;
                    });
                    if (merged) {
                        localStorage.setItem(userKey, JSON.stringify(userCart));
                        cart = userCart;
                    }
                }
                localStorage.removeItem('coffee_cart');
            } catch (e) {
                console.warn('Gagal memindahkan keranjang tamu ke keranjang user:', e);
            }
        }

        // Muat ulang keranjang dari key yang benar SEKARANG (sinkron, sebelum await
        // getActiveProfile). Tanpa ini, renderCart yang jalan di sela await akan
        // menulis isi `cart` lama (baca key tamu = kosong) ke `coffee_cart_<uid>`
        // sehingga keranjang user terhapus (race condition: add produk lalu cart kosong).
        try {
            cart = JSON.parse(localStorage.getItem(getCartStorageKey()) || '{}');
        } catch (e) {
            console.warn("Gagal membaca keranjang per user:", e);
            cart = {};
        }

        if (currentUserId !== oldUserId || isFirstAuthCheck) {
            isFirstAuthCheck = false;
            if (currentUserId !== oldUserId) invalidateProfileCache();
            // Ambil profil (nama/foto hasil edit) lebih dulu — loadUserSpecificState
            // sync dan memakai activeProfile untuk autofill checkout.
            try {
                activeProfile = session && session.user ? await getActiveProfile(session) : null;
            } catch (e) {
                console.warn('Gagal memuat profil untuk nav:', e);
                activeProfile = null;
            }
            loadUserSpecificState(session);
        }

        // Gerbang checkout: sesi sudah pasti (login/kosong) — lanjutkan/blokir di sini
        maybeContinueAfterGateLogin();
        enforceCheckoutGate();

        if (session && session.user) {
            const user = session.user;
            if (!activeProfile) {
                try {
                    activeProfile = await getActiveProfile(session);
                } catch (e) {
                    console.warn('Gagal memuat profil untuk nav:', e);
                }
            }
            const name = (activeProfile && activeProfile.name) || user.user_metadata.full_name || user.email;
            const avatar = (activeProfile && activeProfile.avatar) || user.user_metadata.avatar_url;
            const initial = name.charAt(0).toUpperCase();

            const avatarInner = avatar ? `<img src="${avatar}" alt="${name}">` : initial;
            const avatarCls = avatar ? 'has-img' : '';

            authLi.innerHTML = `
                <div class="user-profile-menu">
                    <button type="button" class="user-nav-trigger" onclick="toggleUserDropdown()" aria-haspopup="true" aria-expanded="false">
                        <span class="user-nav-avatar ${avatarCls}">${avatarInner}</span>
                        <span class="user-nav-name">${name.split(' ')[0]}</span>
                        <svg class="user-nav-caret" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </button>
                    <div id="user-dropdown" class="auth-dropdown hidden">
                        <div class="auth-dd-head">
                            <span class="auth-dd-avatar ${avatarCls}">${avatarInner}</span>
                            <span class="auth-dd-id">
                                <strong title="${name}">${name}</strong>
                                <span title="${user.email}">${user.email}</span>
                            </span>
                        </div>
                        <a href="account.html" class="auth-dd-item">
                            <span class="auth-dd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                            <span class="auth-dd-label" data-i18n="auth.account">Akun Saya</span>
                            <span class="auth-dd-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>
                        </a>
                        <a href="javascript:void(0)" onclick="handleLogout()" class="auth-dd-item is-danger">
                            <span class="auth-dd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></span>
                            <span class="auth-dd-label" data-i18n="auth.logout">Keluar</span>
                        </a>
                    </div>
                </div>
            `;

            // If we are on checkout.html, autofill email and name!
            const path = window.location.pathname;
            let page = path.split("/").pop();
            if (page.endsWith('.html')) page = page.slice(0, -5);
            if (page === 'checkout') {
                const nameEl = document.getElementById('customer-name');
                const emailEl = document.getElementById('customer-email');
                if (nameEl) nameEl.value = (activeProfile && activeProfile.name) || user.user_metadata.full_name || '';
                if (emailEl) emailEl.value = user.email || '';
            }
        } else {
            authLi.innerHTML = `
                <a href="javascript:void(0)" onclick="handleGoogleLogin()" class="nav-login-btn" style="display: inline-flex; align-items: center; gap: 8px; color: var(--coffee-black); text-decoration: none; font-weight: 700; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1.5px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle;">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                    </svg>
                    <span data-i18n="auth.login">Masuk</span>
                </a>
            `;
        }
    } catch (e) {
        console.error("Error updating Auth UI:", e);
    }
    applyLang(currentLang);
}

window.toggleUserDropdown = () => {
    const dropdown = document.getElementById('user-dropdown');
    if (!dropdown) return;
    const nowHidden = dropdown.classList.toggle('hidden'); // true = baru ditutup
    const trigger = document.querySelector('.user-nav-trigger');
    if (trigger) {
        trigger.classList.toggle('open', !nowHidden);
        trigger.setAttribute('aria-expanded', String(!nowHidden));
    }
};

window.handleGoogleLogin = async () => {
    if (!supabaseClient) return showAlertModal("Layanan database belum siap. Muat ulang halaman lalu coba lagi.", { tone: "danger" });
    try {
        const { error } = await supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + window.location.pathname,
                scopes: 'openid email profile'
            }
        });
        if (error) throw error;
    } catch (e) {
        showAlertModal("Login Google gagal: " + e.message, { tone: "danger" });
    }
};

window.handleLogout = async () => {
    if (!supabaseClient) return;
    const confirmed = await showConfirmModal({
        icon: 'logout',
        title: t('logout.t'),
        message: t('logout.msg'),
        noLabel: t('common.cancel'),
        yesLabel: t('logout.yes'),
        variant: 'primary'
    });
    if (!confirmed) return;
    try {
        // Hapus data guest di localStorage agar sesi guest berikutnya bersih dan kosong
        localStorage.removeItem('coffee_cart');
        localStorage.removeItem('checkout_form_data');
        localStorage.removeItem('customer_profile');
        localStorage.removeItem('recent_orders');

        const { error } = await supabaseClient.auth.signOut();
        if (error) throw error;
        window.location.reload();
    } catch (e) {
        showAlertModal("Logout gagal: " + e.message, { tone: "danger" });
    }
};

// Listen for auth state change
if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange(() => {
        updateAuthUI();
    });
}

/* GERBANG CHECKOUT (cart.html): pilih login Google / lanjut sebagai tamu
   sebelum dibolehkan masuk checkout.html. */
window.openCheckoutGate = () => {
    const gate = document.getElementById('checkout-gate');
    if (!gate) return;
    gate.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
};

window.closeCheckoutGate = () => {
    const gate = document.getElementById('checkout-gate');
    if (!gate) return;
    sessionStorage.removeItem('gate_pending');
    gate.classList.add('hidden');
    document.body.style.overflow = '';
};

window.proceedAsGuest = () => {
    sessionStorage.removeItem('gate_pending');
    sessionStorage.setItem('checkout_gate_ok', '1');
    window.location.href = 'checkout.html';
};

window.gateGoogleLogin = () => {
    sessionStorage.setItem('gate_pending', '1');
    window.handleGoogleLogin();
};

// Balik dari OAuth Google — bisa mendarat di halaman mana pun (Site URL fallback)
function maybeContinueAfterGateLogin() {
    if (!sessionStorage.getItem('gate_pending')) return;
    if (currentUserId) {
        // Login sukses: anggap gerbang lolos, langsung masuk checkout dari halaman mana pun
        sessionStorage.removeItem('gate_pending');
        sessionStorage.setItem('checkout_gate_ok', '1');
        window.location.href = 'checkout.html';
    } else if (document.getElementById('checkout-gate')) {
        // Kembali tanpa jadi login (dibatalkan) di cart: buka lagi gerbangnya
        openCheckoutGate();
    } else {
        // Mendarat di halaman lain tanpa login (dibatalkan): buang penanda,
        // biar login nav biasa di halaman itu tetap tinggal di halaman itu
        sessionStorage.removeItem('gate_pending');
    }
}

// checkout.html: kalau belum login dan belum memilih gerbang, lempar balik ke cart
function enforceCheckoutGate() {
    if (!window.location.pathname.includes('checkout')) return;
    if (currentUserId || sessionStorage.getItem('checkout_gate_ok')) return;
    window.location.replace('cart.html');
}

(function initCheckoutGate() {
    const btn = document.getElementById('btn-proceed-checkout');
    const gate = document.getElementById('checkout-gate');
    if (!btn || !gate) return;

    btn.addEventListener('click', (e) => {
        if (currentUserId) return;                       // sudah login: langsung
        if (sessionStorage.getItem('checkout_gate_ok')) return; // pilihan tamu sesi ini
        e.preventDefault();
        openCheckoutGate();
    });

    // Klik area gelap di luar panel = tutup
    gate.addEventListener('click', (e) => {
        if (e.target === gate) closeCheckoutGate();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !gate.classList.contains('hidden')) closeCheckoutGate();
    });
})();

// Check and handle OAuth errors in URL query parameters
if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('error') || urlParams.has('error_description')) {
        const errorDesc = urlParams.get('error_description') || urlParams.get('error') || '';
        const errorCode = urlParams.get('error_code') || '';
        
        console.error("Supabase OAuth Error:", { errorCode, errorDesc });
        
        // Show user-friendly alert
        let displayMessage = "Login gagal. Silakan coba lagi.";
        if (errorCode === 'bad_oauth_state' || errorDesc.toLowerCase().includes('state')) {
            displayMessage = "Login gagal: Sesi login kedaluwarsa atau terdeteksi masalah keamanan (OAuth state tidak cocok). \n\nTips: Pastikan URL browser Anda sama saat memulai login (gunakan http://localhost:3000 atau domain yang sama dengan redirect).";
        } else if (errorDesc) {
            displayMessage = `Login gagal: ${decodeURIComponent(errorDesc.replace(/\+/g, ' '))}`;
        }
        
        showAlertModal(displayMessage, { tone: "danger" });
        
        // Clean URL parameters without reloading
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
    }
}

// Click outside dropdown to close it
document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('user-dropdown');
    const profileMenu = document.querySelector('.user-profile-menu');
    if (dropdown && !dropdown.classList.contains('hidden') && profileMenu && !profileMenu.contains(e.target)) {
        dropdown.classList.add('hidden');
        const trigger = document.querySelector('.user-nav-trigger');
        if (trigger) {
            trigger.classList.remove('open');
            trigger.setAttribute('aria-expanded', 'false');
        }
    }
});

let DYNAMIC_PRODUCTS = [];

// Cari produk dengan id apa pun (string/number) — kunci di Object.keys(cart) & onclick selalu string,
// sedangkan id dari Supabase bisa number. Strict === membuat produk "tidak ditemukan" (silent return).
function findProductById(id) {
    if (id === null || id === undefined) return null;
    const key = String(id);
    return DYNAMIC_PRODUCTS.find(p => p !== null && p !== undefined && String(p.id) === key) || null;
}

// EMAILJS CONFIGURATION
const EMAILJS_SERVICE_ID = 'service_k151d3t';
const EMAILJS_ADMIN_TEMPLATE_ID = 'template_32knsih';
const EMAILJS_BUYER_TEMPLATE_ID = 'template_vsn07oo';

// --- FORM PERSISTENCE LOGIC ---

function saveFormData() {
    const data = {};
    FORM_FIELDS.forEach(id => {
        const el = document.getElementById(id);
        if (el) data[id] = el.value;
    });
    localStorage.setItem(getFormStorageKey(), JSON.stringify(data));
}

function loadFormData() {
    const saved = localStorage.getItem(getFormStorageKey());
    if (!saved) return;
    try {
        const data = JSON.parse(saved);
        FORM_FIELDS.forEach(id => {
            const el = document.getElementById(id);
            if (el && data[id]) {
                el.value = (id === 'customer-phone' && typeof normalizePhoneLocal === 'function')
                    ? normalizePhoneLocal(data[id])
                    : data[id];
            }
        });
    } catch (e) {
        console.warn("Gagal membaca checkout_form_data dari localStorage:", e);
    }
}

function clearFormData() {
    localStorage.removeItem(getFormStorageKey());
    FORM_FIELDS.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    const helperText = document.getElementById('address-helper-text');
    if (helperText) helperText.innerText = t('co.note.base');
}

async function fetchProducts() {
    if (DYNAMIC_PRODUCTS && DYNAMIC_PRODUCTS.length > 0) {
        return DYNAMIC_PRODUCTS;
    }
    console.log("Fetching products from Supabase...");
    if (!supabaseClient) {
        console.error("Supabase client not initialized!");
        return [];
    }
    try {
        const { data, error } = await supabaseClient.from('products').select('*');
        if (error) {
            console.error("Error fetching products:", error);
            return [];
        }
        if (data) {
            console.log("Successfully fetched products:", data.length);
            DYNAMIC_PRODUCTS = data;
            if (typeof renderCart === 'function') {
                renderCart();
            }
            return data;
        }
    } catch (e) {
        console.error("Failed to fetch products from Supabase (network or CORS block):", e);
        return [];
    }
    return [];
}

/** UTILS & SMART CONTRAST */
function getContrastColor(rgbString) {
    if (!rgbString || rgbString === 'rgba(0, 0, 0, 0)' || rgbString === 'transparent') return 'var(--coffee-black)';
    const rgb = rgbString.match(/\d+/g);
    if (!rgb || rgb.length < 3) return 'var(--coffee-black)';
    const r = parseInt(rgb[0]);
    const g = parseInt(rgb[1]);
    const b = parseInt(rgb[2]);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? 'var(--coffee-black)' : 'var(--white)';
}

window.autoAdjustContrast = () => {
    const elements = document.querySelectorAll('.auto-contrast');
    elements.forEach(el => {
        const bg = window.getComputedStyle(el).backgroundColor;
        el.style.color = getContrastColor(bg);
    });
};

/** 1. SHOP & CART */
const DEFAULT_NEWS_IMG = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop";

const MOCK_COFFEE_NEWS = [
    { 
        title: "Panduan Menyeduh Pour-Over & Drip Bag Presisi", 
        description: "Rahasia temperatur air 92°C dan teknik blooming 30 detik untuk mengeluarkan rasa kopi alami yang manis dan seimbang.", 
        urlToImage: "https://images.unsplash.com/photo-1544787210-2211d64b565a?w=600&auto=format&fit=crop", 
        url: "https://www.perfectdailygrind.com/2020/09/a-beginners-guide-to-pour-over-coffee/" 
    },
    { 
        title: "Mengenal Tingkat Sangrai (Roast Profile) Kopi", 
        description: "Light, Medium, atau Dark Roast? Pahami bagaimana karakter rasa kopi berubah dari nuansa fruity ke aroma nutty-caramel.", 
        urlToImage: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop", 
        url: "https://www.ncausa.org/about-coffee/coffee-roasts-guide" 
    },
    { 
        title: "Cold Brew vs. Iced Coffee: Mana Pilihanmu?", 
        description: "Pelajari perbedaan proses ekstraksi dingin selama 12 jam dengan kopi es instan biasa dari segi keasaman dan kelembutan.", 
        urlToImage: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop", 
        url: "https://www.masterclass.com/articles/cold-brew-vs-iced-coffee" 
    },
    { 
        title: "Keistimewaan Biji Kopi Single Origin Nusantara", 
        description: "Menelusuri keunikan cita rasa kopi dari dataran tinggi Gayo, Priangan, hingga Toraja yang mendunia.", 
        urlToImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop", 
        url: "https://www.perfectdailygrind.com/2019/08/indonesias-specialty-coffee-regions-gayo-toraja-java/" 
    },
    { 
        title: "Tips Menyimpan Kopi Agar Tetap Segar & Harum", 
        description: "Hindari udara lembap dan cahaya langsung. Simpan kopi kemasan drip Anda agar rasa dan aroma terjaga maksimal.", 
        urlToImage: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop", 
        url: "https://www.ncausa.org/About-Coffee/How-to-Store-Coffee" 
    },
    { 
        title: "Sains di Balik Ekstraksi Kopi yang Sempurna", 
        description: "Bagaimana rasio kopi dan air 1:15 serta ukuran gilingan memengaruhi tingkat kemanisan dalam cangkir Anda.", 
        urlToImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop", 
        url: "https://www.perfectdailygrind.com/2018/11/water-temperature-coffee-flavor-extraction/" 
    }
];

const SHIPPING_FEES = {
    jakarta: { reg: 15000, sameday: 25000, instant: 45000 },
    bekasi: { reg: 15000, sameday: 25000, instant: 45000 },
    bandung: { reg: 20000, sameday: 35000, instant: 60000 },
    surabaya: { reg: 25000, sameday: 45000, instant: 75000 },
    medan: { reg: 35000, sameday: 60000, instant: 90000 },
    bali: { reg: 30000, sameday: 55000, instant: 85000 }
};

// Cascade Provinsi -> Kota/Kabupaten persis, khusus Jawa (area ongkir terlayani).
// Kunci lama (jakarta/bekasi/bandung/surabaya/medan/bali) dipertahankan sebagai
// legacy supaya pesanan & alamat lama tetap terbaca; tidak muncul di dropdown.
const SHIPPING_CITY_LABELS = {
    'jakarta-pusat': 'Jakarta Pusat', 'jakarta-selatan': 'Jakarta Selatan', 'jakarta-timur': 'Jakarta Timur',
    'jakarta-barat': 'Jakarta Barat', 'jakarta-utara': 'Jakarta Utara',
    'kota-bekasi': 'Kota Bekasi', 'kab-bekasi': 'Kabupaten Bekasi',
    'kota-bandung': 'Kota Bandung', 'kab-bandung': 'Kabupaten Bandung',
    'kota-surabaya': 'Kota Surabaya',
    jakarta: 'Jakarta', bekasi: 'Bekasi', bandung: 'Bandung', surabaya: 'Surabaya', medan: 'Medan', bali: 'Bali'
};
const SHIPPING_CITY_LABELS_EN = {
    'jakarta-pusat': 'Central Jakarta', 'jakarta-selatan': 'South Jakarta', 'jakarta-timur': 'East Jakarta',
    'jakarta-barat': 'West Jakarta', 'jakarta-utara': 'North Jakarta',
    'kota-bekasi': 'Bekasi City', 'kab-bekasi': 'Bekasi Regency',
    'kota-bandung': 'Bandung City', 'kab-bandung': 'Bandung Regency',
    'kota-surabaya': 'Surabaya City',
    jakarta: 'Jakarta', bekasi: 'Bekasi', bandung: 'Bandung', surabaya: 'Surabaya', medan: 'Medan', bali: 'Bali'
};
const SHIPPING_CITY_PROVINCE = {
    'jakarta-pusat': 'jakarta', 'jakarta-selatan': 'jakarta', 'jakarta-timur': 'jakarta', 'jakarta-barat': 'jakarta', 'jakarta-utara': 'jakarta',
    'kota-bekasi': 'jawa-barat', 'kab-bekasi': 'jawa-barat', 'kota-bandung': 'jawa-barat', 'kab-bandung': 'jawa-barat',
    'kota-surabaya': 'jawa-timur',
    jakarta: 'jakarta', bekasi: 'jawa-barat', bandung: 'jawa-barat', surabaya: 'jawa-timur', medan: 'sumut', bali: 'bali'
};
// Hanya kota selectable per provinsi (Jawa). Legacy tidak dimasukkan ke dropdown.
const SHIPPING_PROVINCE_CITIES = {
    'jakarta': ['jakarta-pusat', 'jakarta-selatan', 'jakarta-timur', 'jakarta-barat', 'jakarta-utara'],
    'jawa-barat': ['kota-bekasi', 'kab-bekasi', 'kota-bandung', 'kab-bandung'],
    'jawa-timur': ['kota-surabaya']
};
// Kota persis -> area ongkir (SHIPPING_FEES). Tarif tidak berubah, hanya nama dipecah.
const SHIPPING_CITY_FEE = {
    'jakarta-pusat': 'jakarta', 'jakarta-selatan': 'jakarta', 'jakarta-timur': 'jakarta', 'jakarta-barat': 'jakarta', 'jakarta-utara': 'jakarta',
    'kota-bekasi': 'bekasi', 'kab-bekasi': 'bekasi', 'kota-bandung': 'bandung', 'kab-bandung': 'bandung', 'kota-surabaya': 'surabaya'
};
function shippingCityLabel(city) { const m = currentLang === 'en' ? SHIPPING_CITY_LABELS_EN : SHIPPING_CITY_LABELS; return m[city] || city || ''; }
const SHIPPING_PROVINCE_LABELS = {
    jakarta: 'DKI Jakarta', 'jawa-barat': 'Jawa Barat', 'jawa-tengah': 'Jawa Tengah',
    'jawa-timur': 'Jawa Timur', bali: 'Bali', sumut: 'Sumatera Utara'
};
const SHIPPING_PROVINCE_LABELS_EN = {
    jakarta: 'DKI Jakarta', 'jawa-barat': 'West Java', 'jawa-tengah': 'Central Java',
    'jawa-timur': 'East Java', bali: 'Bali', sumut: 'North Sumatra'
};
function shippingProvinceLabel(p) { const m = currentLang === 'en' ? SHIPPING_PROVINCE_LABELS_EN : SHIPPING_PROVINCE_LABELS; return m[p] || p || ''; }
function shippingFeeTable(city) { const area = SHIPPING_CITY_FEE[city] || city; return (city && SHIPPING_FEES[area]) ? SHIPPING_FEES[area] : null; }

// Isi ulang opsi kota mengikuti provinsi terpilih. Kota pertama dipilih otomatis;
// provinsi tanpa kota terlayani menonaktifkan select kota. Kota legacy (data lama)
// ikut ditampilkan bila cocok provinsi, supaya autofill alamat lama tetap jalan.
function populateShippingCities(province, preferredCity) {
    const citySelect = document.getElementById('shipping-city');
    if (!citySelect) return;
    const prov = province || SHIPPING_CITY_PROVINCE[preferredCity] || '';
    const cities = (SHIPPING_PROVINCE_CITIES[prov] || []).slice();
    if (preferredCity && SHIPPING_CITY_PROVINCE[preferredCity] === prov && !cities.includes(preferredCity)) {
        cities.unshift(preferredCity);
    }
    if (!prov || cities.length === 0) {
        citySelect.innerHTML = `<option value="" selected disabled>${prov ? 'Belum ada kota terlayani' : 'Pilih provinsi dulu'}</option>`;
        citySelect.disabled = true;
        citySelect.value = '';
        return;
    }
    const keep = (preferredCity && cities.includes(preferredCity)) ? preferredCity : cities[0];
    citySelect.innerHTML = '<option value="" disabled>Pilih kota/kabupaten</option>' +
        cities.map(c => `<option value="${c}"${c === keep ? ' selected' : ''}>${shippingCityLabel(c)}</option>`).join('');
    citySelect.disabled = false;
    citySelect.value = keep;
}

let currentShippingFee = 0;
let directSelectedRating = 0;
let customStandItems = [];

// Rating bintang per produk (feedback terikat product_id, hanya yang disetujui) — gagal diam-diam
let PRODUCT_RATINGS = null;
async function fetchProductRatings() {
    if (PRODUCT_RATINGS) return PRODUCT_RATINGS;
    PRODUCT_RATINGS = {};
    try {
        const sb = initSupabase();
        if (!sb) return PRODUCT_RATINGS;
        const base = (cols) => sb.from('feedback')
            .select(cols)
            .eq('is_approved', true)
            .not('product_id', 'is', null)
            .order('created_at', { ascending: false });
        let { data, error } = await base('product_id,rating,customer_name,message,created_at,is_anonymous,photos');
        if (error && /photos/i.test(error.message || '')) {
            // Kolom photos belum ada di DB: ambil tanpa foto
            ({ data, error } = await base('product_id,rating,customer_name,message,created_at,is_anonymous'));
        }
        if (error || !data) return PRODUCT_RATINGS;
        data.forEach(r => {
            if (!r.product_id) return;
            if (!PRODUCT_RATINGS[r.product_id]) PRODUCT_RATINGS[r.product_id] = { total: 0, count: 0, all: [] };
            const e = PRODUCT_RATINGS[r.product_id];
            e.total += (r.rating || 0); e.count += 1;
            e.all.push(r); // semua ulasan — preview pakai slice(0,3), panel "lihat semua" pakai ini
        });
    } catch (e) { /* abaikan: rating tak boleh merusak katalog */ }
    return PRODUCT_RATINGS;
}
function productRatingBadge(pid) {
    const e = PRODUCT_RATINGS && PRODUCT_RATINGS[pid];
    if (!e || !e.count) return `<div class="product-rating" style="color:#bbb;">☆ ${t('prod.norating')}</div>`;
    const avg = e.total / e.count;
    return `<div class="product-rating">${'&#9733;'.repeat(Math.round(avg))} (${avg.toFixed(1)} · ${e.count})</div>`;
}

async function initShop() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    const products = await fetchProducts();
    if (!products || products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 50px;">' + t('prod.none') + '</p>';
        return;
    }

    let ratings = {};
    try {
        ratings = JSON.parse(localStorage.getItem('coffee_reviews') || '[]');
        if (!Array.isArray(ratings)) ratings = [];
    } catch (e) {
        console.warn("Gagal membaca coffee_reviews dari localStorage:", e);
        ratings = [];
    }
    await fetchProductRatings(); // rata-rata resmi dari Supabase (pengganti legacy di bawah)
    grid.innerHTML = products.map(p => {
        const out = p.stock <= 0;
        const low = !out && p.stock <= 5;
        const prodReviews = ratings.filter(r => r.items && r.items.includes(p.name));
        const legacyAvg = prodReviews.length > 0 ? (prodReviews.reduce((a, b) => a + b.rating, 0) / prodReviews.length) : 0;
        const badge = (PRODUCT_RATINGS && PRODUCT_RATINGS[p.id] && PRODUCT_RATINGS[p.id].count)
            ? productRatingBadge(p.id)
            : (legacyAvg > 0
                ? `<div class="product-rating">${'&#9733;'.repeat(Math.round(legacyAvg))} (${legacyAvg.toFixed(1)})</div>`
                : `<div class="product-rating" style="color:#bbb;">☆ Belum ada rating</div>`);
        const imgClass = p.name.includes('BOX') ? 'img-box' : 'img-sachet';
        const imagePath = p.image_url && p.image_url.trim() !== '' ? p.image_url : 'Images/My Product.png';
        const desc = p.description || t('prod.nodesc');
        
return `
            <div class="product-card ${out ? 'out-of-stock' : ''}">
                ${low ? `<div class="stock-urgency">${t('prod.low').replace('{n}', p.stock)}</div>` : ''}
                <img src="${imagePath}" class="${imgClass}" onerror="this.src='Images/My Product.png'" loading="lazy">
                <h3>${p.name}</h3>
                ${badge}
                <div class="product-price">Rp ${parseInt(p.price).toLocaleString('id-ID')}</div>
                  <div class="card-actions">
                    <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn-details" data-i18n="prod.details">${t('prod.details')}</a>
                    <button class="btn-primary w-100" data-i18n="${out ? 'prod.soldout' : 'prod.add'}" onclick="addToCart('${p.id}')" ${out ? 'disabled' : ''}>${out ? t('prod.soldout') : t('prod.add')}</button>
                </div>
            </div>
        `;
    }).join('');
}

window.addToCart = (id) => {
    const p = findProductById(id);
    if (!p) return;
    if ((cart[id] || 0) >= p.stock) return showAlertModal(t('stock.out'));
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    updateCartBadge();
    showToast(t('acc.added').replace('{n}', p.name).replace('{m}', 1));
};

function showToast(message) {
    const existing = document.getElementById('toast-notification');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.innerHTML = `<span>${message}</span>`;
    document.body.appendChild(toast);
    
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

window.updateQty = (id, delta) => {
    const p = findProductById(id);
    if (!p) return;
    const next = (cart[id] || 0) + delta;
    if (next > p.stock) return showAlertModal(t('stock.max'));
    if (next < 1) return;
    cart[id] = next;
    renderCart();
};

function updateCartBadge() {
    const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
    ['cart-badge', 'mm-cart-badge'].forEach((id) => {
        const badge = document.getElementById(id);
        if (!badge) return;
        badge.innerText = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });
    if (typeof renderCartPreview === 'function') renderCartPreview();
}

function ensureCartHoverPreview() {
    const cartLink = document.getElementById('cart-nav-link');
    if (!cartLink) return;
    const wrapper = cartLink.parentElement;
    if (!wrapper) return;
    wrapper.classList.add('cart-nav-wrapper');
    if (!document.getElementById('cart-hover-preview')) {
        const preview = document.createElement('div');
        preview.id = 'cart-hover-preview';
        preview.innerHTML = '<div class="cart-preview-box" id="cart-preview-box"></div>';
        wrapper.appendChild(preview);
    }
    // Lazy-load products on first hover so preview has names/images on all pages
    wrapper.addEventListener('mouseenter', () => {
        if ((!DYNAMIC_PRODUCTS || DYNAMIC_PRODUCTS.length === 0) && !wrapper.dataset.fetching) {
            wrapper.dataset.fetching = '1';
            if (typeof initSupabase === 'function') initSupabase();
            if (typeof fetchProducts === 'function') {
                fetchProducts().then(() => {
                    delete wrapper.dataset.fetching;
                    renderCartPreview();
                });
            }
        } else {
            renderCartPreview();
        }
    });
}

function renderCartPreview() {
    const box = document.getElementById('cart-preview-box');
    if (!box) return;
    const ids = Object.keys(cart || {});
    if (ids.length === 0) {
        box.innerHTML = `<div class="cart-preview-title">${t('cart.title')}</div><div class="cart-preview-empty">${t('cart.empty')}</div>`;
        return;
    }
    let sub = 0;
    const itemsHtml = ids.map((id) => {
        const qty = cart[id];
        const p = (typeof DYNAMIC_PRODUCTS !== 'undefined') ? findProductById(id) : null;
        if (!p) return `<div class="cart-preview-item"><div class="cart-preview-info"><h5>${t('cart.item')}</h5><span>${t('cart.qty')}: ${qty}</span></div></div>`;
        sub += p.price * qty;
        const img = p.image_url && p.image_url.trim() !== '' ? p.image_url : 'Images/My Product.png';
        const isMaxStock = qty >= p.stock;
        return `<div class="cart-preview-item"><img src="${img}" onerror="this.src='Images/My Product.png'" alt=""><div class="cart-preview-info"><h5>${p.name}</h5><span>${qty} x Rp ${parseInt(p.price).toLocaleString('id-ID')}</span></div><div class="preview-qty"><button class="btn-preview-qty" onclick="event.stopPropagation();updateQty('${id}',-1)">-</button><span>${qty}</span><button class="btn-preview-qty" onclick="event.stopPropagation();updateQty('${id}',1)" ${isMaxStock ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>+</button></div></div>`;
    }).join('');
    box.innerHTML = `<div class="cart-preview-title">${t('cart.title')} (${Object.values(cart).reduce((a, b) => a + b, 0)})</div>${itemsHtml}<div class="cart-preview-footer"><div class="cart-preview-total">Rp ${sub.toLocaleString('id-ID')}</div><a href="cart.html" class="btn-preview-cart">${t('cart.viewcart')}</a></div>`;
}

function renderCart() {
    localStorage.setItem(getCartStorageKey(), JSON.stringify(cart));
    updateCartBadge();

    const cont = document.getElementById('cart-items');
    if (!cont) return;

    let sub = 0;
    const ids = Object.keys(cart);

    const isCartPage = document.querySelector('.cart-section') !== null;
    const summaryEl = document.querySelector('.cart-page-summary');
    const containerEl = document.querySelector('.cart-page-container');

    if (ids.length === 0) {
        if (summaryEl) summaryEl.style.display = 'none';
        if (containerEl) containerEl.classList.add('cart-empty');
        if (isCartPage) {
            cont.innerHTML = `<div class="empty-cart"><div class="empty-cart-icon"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></div><p>${t('cart.empty')}</p><a href="products.html" class="btn-primary">${t('cart.browse')}</a></div>`;
        } else {
            cont.innerHTML = `<p class="empty-cart-msg">${t('checkout.empty')}</p>`;
        }
    } else {
        if (summaryEl) summaryEl.style.display = '';
        if (containerEl) containerEl.classList.remove('cart-empty');
        cont.innerHTML = ids.map(id => {
            const p = findProductById(id);
            if (!p) {
                // Produk sudah tidak ada di katalog — tetap tampilkan baris agar keranjang
                // tidak dianggap kosong, dan user masih bisa menghapusnya.
                const missTrash = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;
                if (isCartPage) {
                    return `
                        <div class="cart-row">
                            <div class="cart-row-reveal">
                                <button class="btn-trash" onclick="removeFromCart('${id}')" aria-label="${t('cart.missing')}">${missTrash}</button>
                            </div>
                            <div class="cart-page-item">
                                <div class="cart-item-image">
                                    <img src="Images/My Product.png" alt="">
                                </div>
                                <div class="cart-item-info">
                                    <h4>${t('cart.missing')}</h4>
                                    <div class="cart-item-price">${t('cart.qty')}: ${cart[id]}</div>
                                </div>
                                <div class="cart-item-controls">
                                    <button class="btn-trash btn-trash-inline" onclick="removeFromCart('${id}')" aria-label="${t('cart.missing')}">${missTrash}</button>
                                </div>
                            </div>
                        </div>
                    `;
                }
                return `<div class="cart-item"><div class="cart-item-main"><img class="cart-item-thumb" src="Images/My Product.png" alt=""><div><h4>${t('cart.missing')}</h4><span>${t('cart.qty')}: ${cart[id]}</span></div></div><button class="btn-trash" onclick="removeFromCart('${id}')" aria-label="${t('cart.missing')}">${missTrash}</button></div>`;
            }
            sub += p.price * cart[id];
            const isMaxStock = cart[id] >= p.stock;
            const imagePath = p.image_url && p.image_url.trim() !== '' ? p.image_url : 'Images/My Product.png';

            if (isCartPage) {
                const trashSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;
                return `
                    <div class="cart-row">
                        <div class="cart-row-reveal">
                            <button class="btn-trash" onclick="removeFromCart('${id}')" aria-label="Hapus ${p.name}">${trashSvg}</button>
                        </div>
                        <div class="cart-page-item">
                            <div class="cart-item-image">
                                <img src="${imagePath}" onerror="this.src='Images/My Product.png'" alt="${p.name}">
                            </div>
                            <div class="cart-item-info">
                                <h4>${p.name}</h4>
                                <div class="cart-item-price">Rp ${parseInt(p.price).toLocaleString('id-ID')}</div>
                                <div class="cart-item-subtotal">Subtotal: Rp ${(p.price * cart[id]).toLocaleString('id-ID')}</div>
                            </div>
                            <div class="cart-item-controls">
                                <div class="quantity-controls">
                                    <button class="btn-qty" onclick="updateQty('${id}',-1)" aria-label="Kurangi jumlah">-</button>
                                    <span>${cart[id]}</span>
                                    <button class="btn-qty" onclick="updateQty('${id}',1)" aria-label="Tambah jumlah" ${isMaxStock ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''}>+</button>
                                </div>
                                <button class="btn-trash btn-trash-inline" onclick="removeFromCart('${id}')" aria-label="Hapus ${p.name}">${trashSvg}</button>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `<div class="cart-item"><div class="cart-item-main"><img class="cart-item-thumb" src="${imagePath}" onerror="this.src='Images/My Product.png'" alt=""><div><h4>${p.name}</h4><span>Rp ${parseInt(p.price).toLocaleString('id-ID')} x ${cart[id]} <small style="color: var(--text-muted); font-size: 0.72rem; font-weight: 500;">(Stok: ${p.stock})</small></span></div></div><div class="quantity-controls"><button class="btn-qty" onclick="updateQty('${id}',-1)">-</button><span>${cart[id]}</span><button class="btn-qty" onclick="updateQty('${id}',1)" ${isMaxStock ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''}>+</button></div></div>`;
            }
        }).join('');
    }

    const ship = Number(currentShippingFee) || 0;
    const total = sub > 0 ? sub + ship : 0;

    const sEl = document.getElementById('subtotal');
    if (sEl) sEl.innerText = `Rp ${sub.toLocaleString('id-ID')}`;
    const gEl = document.getElementById('grand-total');
    if (gEl) gEl.innerText = `Rp ${total.toLocaleString('id-ID')}`;

    const cartSubtotal = document.getElementById('cart-subtotal');
    if (cartSubtotal) cartSubtotal.innerText = `Rp ${sub.toLocaleString('id-ID')}`;
    const cartTotalEl = document.getElementById('cart-total');
    if (cartTotalEl) cartTotalEl.innerText = `Rp ${total.toLocaleString('id-ID')}`;

    const mbEl = document.getElementById('mobile-bar-total');
    if (mbEl) mbEl.innerText = `Rp ${total.toLocaleString('id-ID')}`;

    const checkoutGrid = document.getElementById('checkout-products-list');
    if (checkoutGrid) {
        renderCheckoutProductsList();
    }

    const proceedBtn = document.getElementById('btn-proceed-checkout');
    if (proceedBtn) {
        proceedBtn.style.display = ids.length === 0 ? 'none' : 'block';
    }

    const contShopBtn = document.getElementById('btn-continue-shopping');
    if (contShopBtn) {
        contShopBtn.style.display = ids.length === 0 ? 'none' : 'block';
    }

    // Bar total HP: tampil hanya saat ada isi keranjang di halaman checkout
    const paybar = document.getElementById('mobile-paybar');
    const showBar = ids.length > 0 && !!document.querySelector('.checkout-container');
    if (paybar) paybar.style.display = showBar ? '' : 'none';
    document.body.classList.toggle('has-paybar', showBar && window.innerWidth <= 992);
}

/* Tombol lanjut di cart: href & label mengikuti halaman asal kedatangan.
   Asal diambil dari document.referrer (same-origin); kalau kosong (langsung/refresh)
   pakai sessionStorage yang diisi saat user mengklik link menuju cart. */
function initContinueShopping() {
    const link = document.getElementById('btn-continue-shopping');
    if (!link) return;
    let from = '';
    try {
        if (document.referrer) {
            const u = new URL(document.referrer);
            if (u.origin === location.origin) from = u.pathname + u.search + u.hash;
        }
    } catch (e) {}
    if (!from) {
        try { from = sessionStorage.getItem('kg_cart_from') || ''; } catch (e) {}
    }
    const page = (from.split('?')[0].split('/').pop() || 'index').replace(/\.html$/, '');
    if (!from || page === 'cart') {
        link.setAttribute('href', 'products.html');
        link.setAttribute('data-i18n', 'cart.continue');
        link.innerHTML = t('cart.continue');
        return;
    }
    const key = (page === 'index') ? 'cart.continueBrowse'
        : (page === 'products' || page === 'product') ? 'cart.continue'
        : 'cart.back';
    link.setAttribute('href', from);
    link.setAttribute('data-i18n', key);
    link.innerHTML = t(key);
}

/* Catat halaman asal setiap kali user mengklik link menuju cart */
document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    try {
        const u = new URL(a.href, location.href);
        if (u.origin === location.origin && /\/cart(\.html)?$/.test(u.pathname)) {
            sessionStorage.setItem('kg_cart_from', location.pathname + location.search);
        }
    } catch (e2) {}
});

window.toggleQuickAdd = () => {
    const sec = document.querySelector('.quick-add-section');
    const btn = document.getElementById('quick-toggle');
    if (!sec) return;
    const collapsed = sec.classList.toggle('collapsed');
    if (btn) btn.textContent = collapsed ? 'Tampilkan' : 'Sembunyikan';
};

window.removeFromCart = (id) => {
    const p = findProductById(id);
    const name = p ? p.name : 'this item';
    showRemoveConfirm(name).then((confirmed) => {
        if (!confirmed) return;
        delete cart[id];
        renderCart();
    });
};

// Swipe-to-delete di HP: geser item ke kiri untuk membuka tombol tempat sampah
(function setupCartSwipe() {
    let startX = 0, startY = 0, activeRow = null, dragging = false;
    const REVEAL_WIDTH = 72;

    function closeAll() {
        document.querySelectorAll('.cart-page-item.swiped').forEach(el => el.classList.remove('swiped'));
    }

    document.addEventListener('touchstart', (e) => {
        if (window.innerWidth > 768) return;
        const item = e.target.closest ? e.target.closest('.cart-page-item') : null;
        if (!item) { closeAll(); return; }
        if (e.target.closest('.btn-qty, .btn-trash')) return;
        const t = e.touches[0];
        startX = t.clientX;
        startY = t.clientY;
        activeRow = item;
        dragging = true;
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
        if (!dragging || !activeRow) return;
        const t = e.touches[0];
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;
        if (Math.abs(dy) > Math.abs(dx)) { dragging = false; activeRow = null; return; }
        if (dx < 0) {
            activeRow.style.transition = 'none';
            activeRow.style.transform = `translateX(${Math.max(dx, -REVEAL_WIDTH)}px)`;
        }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        if (!dragging || !activeRow) { dragging = false; activeRow = null; return; }
        const dx = e.changedTouches[0].clientX - startX;
        activeRow.style.transition = '';
        activeRow.style.transform = '';
        if (dx < -40) {
            closeAll();
            activeRow.classList.add('swiped');
        } else if (dx > 10) {
            activeRow.classList.remove('swiped');
        } else if (!activeRow.classList.contains('swiped')) {
            closeAll();
        }
        dragging = false;
        activeRow = null;
    });
})();

let _removeConfirmResolver = null;
let _confirmModalAlertMode = false;

const CONFIRM_ICONS = {
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    warning: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    success: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    danger: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
};

function ensureRemoveConfirmModal() {
    if (document.getElementById('confirm-modal-backdrop')) return;
    const html = `
    <div id="confirm-modal-backdrop" class="hidden" role="alertdialog" aria-modal="true" aria-labelledby="confirm-modal-title">
        <div class="confirm-modal-container" onclick="event.stopPropagation()">
            <div class="confirm-modal-icon hidden" id="confirm-modal-icon" aria-hidden="true"></div>
            <h3 id="confirm-modal-title">Remove from cart?</h3>
            <p id="confirm-modal-message">Are you sure?</p>
            <div class="confirm-modal-actions">
                <button class="btn-confirm-cancel" id="confirm-modal-cancel">Cancel</button>
                <button class="btn-confirm-remove" id="confirm-modal-yes">Yes, Remove</button>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
    document.getElementById('confirm-modal-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'confirm-modal-backdrop') closeRemoveConfirm(_confirmModalAlertMode);
    });
    document.getElementById('confirm-modal-cancel').addEventListener('click', () => closeRemoveConfirm(false));
    document.getElementById('confirm-modal-yes').addEventListener('click', () => closeRemoveConfirm(true));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && _removeConfirmResolver) closeRemoveConfirm(_confirmModalAlertMode);
    });
}

/* Modal konfirmasi serbaguna -> Promise<boolean> (true = ya/batal sesuai tombol)
   o.alertMode: true -> hanya satu tombol (pengganti alert), backdrop/Escape = tutup */
function showConfirmModal(opts) {
    const o = opts || {};
    ensureRemoveConfirmModal();
    _confirmModalAlertMode = !!o.alertMode;
    document.getElementById('confirm-modal-title').textContent = o.title || t('confirm.t');
    document.getElementById('confirm-modal-message').textContent = o.message || '';
    const cancel = document.getElementById('confirm-modal-cancel');
    cancel.textContent = o.noLabel || t('common.cancel');
    cancel.classList.toggle('hidden', _confirmModalAlertMode);
    const yes = document.getElementById('confirm-modal-yes');
    yes.textContent = o.yesLabel || t('common.yes');
    yes.classList.toggle('btn-confirm-primary', o.variant === 'primary');
    const iconBox = document.getElementById('confirm-modal-icon');
    const iconPath = o.icon ? CONFIRM_ICONS[o.icon] : null;
    iconBox.innerHTML = iconPath
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPath}</svg>`
        : '';
    iconBox.classList.toggle('hidden', !iconPath);
    ['warning', 'success', 'danger', 'info'].forEach(t => {
        iconBox.classList.toggle('tone-' + t, o.tone === t);
        yes.classList.toggle('btn-tone-' + t, o.tone === t);
    });
    document.getElementById('confirm-modal-backdrop').classList.remove('hidden');
    return new Promise((resolve) => {
        _removeConfirmResolver = resolve;
    });
}

function showRemoveConfirm(productName) {
    return showConfirmModal({
        icon: 'trash',
        title: t('cart.remove.t'),
        message: t('cart.remove.msg').replace('{n}', productName),
        noLabel: t('common.cancel'),
        yesLabel: t('cart.remove.yes')
    });
}

function closeRemoveConfirm(result) {
    const backdrop = document.getElementById('confirm-modal-backdrop');
    if (backdrop) backdrop.classList.add('hidden');
    if (_removeConfirmResolver) {
        _removeConfirmResolver(result);
        _removeConfirmResolver = null;
    }
}

/* Pengganti alert() native: popup kustom satu tombol, non-blocking.
   tone: 'warning' (default) | 'success' | 'danger' | 'info' */
function showAlertModal(message, opts) {
    const o = opts || {};
    const tone = o.tone || 'warning';
    const titles = { warning: 'alert.warning', success: 'alert.success', danger: 'alert.danger', info: 'alert.info' };
    return showConfirmModal({
        alertMode: true,
        icon: o.icon || tone,
        tone: tone,
        title: o.title || t(titles[tone] || 'alert.info'),
        message: message,
        yesLabel: o.yesLabel || t('common.okbtn')
    });
}

let _pendingOrderId = null;
let _pendingTrackToken = null;

function ensureOrderSuccessModal() {
    if (document.getElementById('order-success-backdrop')) return;
    const html = `
    <div id="order-success-backdrop" class="hidden">
        <div class="confetti-canvas" id="confetti-canvas"></div>
        <div class="order-success-container" onclick="event.stopPropagation()">
            <div class="order-success-icon">
                <svg viewBox="0 0 64 64" class="checkmark-circle">
                    <circle class="circle" cx="32" cy="32" r="28" fill="none"/>
                    <path class="checkmark" fill="none" d="M18 34l9 9 20-20"/>
                </svg>
            </div>
            <h3>${t('order.ok.t')}</h3>
            <p class="order-success-desc">${t('order.ok.desc')}</p>
            <div class="order-success-details">
                <div class="detail-row order-number-row">
                    <span class="detail-label" style="font-weight: 700;">${t('order.ok.id')}</span>
                    <span class="detail-value" id="order-success-id" style="font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;" onclick="copyOrderIdFromModal()">KG-00000000-000<span class="copy-icon" style="font-size: 0.75em; opacity: 0.6;">⧉</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">${t('order.ok.pay')}</span>
                    <span class="detail-value" id="order-success-payment">QRIS</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">${t('order.ok.total')}</span>
                    <span class="detail-value" id="order-success-total">Rp 0</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">${t('order.ok.date')}</span>
                    <span class="detail-value" id="order-success-date">-</span>
                </div>
            </div>
            <div class="order-success-actions">
                <a href="#" class="btn-track-order" id="btn-goto-track">${t('order.ok.track')}</a>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
    document.getElementById('order-success-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'order-success-backdrop') goToTrackPage();
    });
}

function showOrderSuccessModal(orderId, orderTotal, trackingToken) {
    ensureOrderSuccessModal();
    _pendingOrderId = orderId;
    _pendingTrackToken = trackingToken || null;
    document.getElementById('order-success-id').textContent = orderId;
    document.getElementById('order-success-payment').textContent = 'QRIS';
    document.getElementById('order-success-total').textContent = orderTotal || 'Rp 0';
    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('order-success-date').textContent = dateStr;
    document.getElementById('btn-goto-track').href = trackingToken
        ? 'track.html?token=' + encodeURIComponent(trackingToken)
        : 'track.html?id=' + encodeURIComponent(orderId);
    document.getElementById('order-success-backdrop').classList.remove('hidden');
    spawnConfetti();
}

function spawnConfetti(canvasId) {
    const canvas = document.getElementById(canvasId || 'confetti-canvas');
    if (!canvas) return;
    const colors = ['#c5a059', '#d4af37', '#27ae60', '#e67e22', '#8e44ad', '#3498db'];
    const pieceCount = 50;
    for (let i = 0; i < pieceCount; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = piece.style.height = (Math.random() * 8 + 6) + 'px';
        piece.style.animationDelay = (Math.random() * 0.5) + 's';
        piece.style.animationDuration = (Math.random() * 1.5 + 2.5) + 's';
        canvas.appendChild(piece);
        setTimeout(() => piece.remove(), 4500);
    }
}

function goToTrackPage() {
    if (_pendingTrackToken) {
        window.location.href = 'track.html?token=' + encodeURIComponent(_pendingTrackToken);
    } else if (_pendingOrderId) {
        window.location.href = 'track.html?id=' + encodeURIComponent(_pendingOrderId);
    } else {
        window.location.href = 'track.html';
    }
}

window.copyOrderId = () => {
    const el = document.getElementById('order-success-id');
    const text = el ? el.textContent : _pendingOrderId;
    if (!text) return;
    const done = () => {
        const btn = document.getElementById('btn-copy-order-id');
        if (btn) btn.innerHTML = '✓ Copied!';
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopyOrderId(text, done));
    } else {
        fallbackCopyOrderId(text, done);
    }
};

function fallbackCopyOrderId(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    if (done) done();
}

window.copyOrderIdFromModal = () => {
    const el = document.getElementById('order-success-id');
    const text = el ? el.textContent.replace('⧉', '').trim() : _pendingOrderId;
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showCopyToast(el));
    } else {
        fallbackCopyOrderId(text, () => showCopyToast(el));
    }
};

function showCopyToast(el) {
    let toast = el.querySelector('.copy-toast');
    if (!toast) {
        toast = document.createElement('span');
        toast.className = 'copy-toast';
        toast.textContent = 'Tersalin!';
        toast.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);bottom:-28px;background:var(--coffee-dark);color:white;padding:4px 10px;border-radius:20px;font-size:0.65rem;font-weight:600;white-space:nowrap;opacity:0;transition:opacity 0.2s,transform 0.2s;pointer-events:none;z-index:10;';
        el.style.position = 'relative';
        el.appendChild(toast);
    }
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(-4px)';
    });
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(4px)';
    }, 1500);
}

function escReceipt(s) {
    return String(s ?? '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Exactly one "Rp" + grouped digits, whatever the DB stored ("Rp 15.000", 15000, …)
function rp(v) {
    const d = String(v ?? '').replace(/[^\d]/g, '');
    if (!d) return String(v ?? '-').trim() || '-';
    return 'Rp' + parseInt(d, 10).toLocaleString('id-ID');
}

// Stored order items look like: "DRIP BAG — ARABICA (x2) [Rp 8.000], BOX ... (x1) [Rp 40.000]"
function parseTrackItems(raw) {
    if (!raw) return [{ name: '(see order details)', qty: 1, price: 0, subtotal: 0 }];
    return String(raw).split(', ').map(chunk => {
        const m = chunk.match(/^(.*?)\s*\(x(\d+)\)\s*\[Rp\s*([\d.,]+)\]\s*$/);
        if (m) {
            const qty = parseInt(m[2], 10);
            const price = parseInt(m[3].replace(/[^\d]/g, ''), 10) || 0;
            return { name: m[1].trim(), qty, price, subtotal: price * qty };
        }
        const q = chunk.match(/\(x(\d+)\)/);
        return { name: chunk.replace(/\s*\(x\d+\)\s*/, ' ').trim() || chunk, qty: q ? parseInt(q[1], 10) : 1, price: 0, subtotal: 0 };
    });
}

function receiptInnerHTML(r) {
    const st = receiptStatus(r);
    const rows = (r.items || []).map((it, i) => `
        <tr>
            <td style="padding:8px;border-bottom:1px solid #eee;">${i + 1}. ${escReceipt(it.name)}</td>
            <td style="padding:8px;border-bottom:1px solid #eee;text-align:center;">${it.qty}</td>
            <td style="padding:8px;border-bottom:1px solid #eee;text-align:right;">Rp${parseInt(it.price || 0).toLocaleString('id-ID')}</td>
        </tr>`).join('');
    const field = (label, val) => `
        <p style="margin:5px 0;font-size:0.9rem;"><b style="display:inline-block;min-width:155px;">${label}</b>: ${escReceipt(val)}</p>`;
    return `
    <h1 style="font-size:1.35rem;margin:0;text-align:center;">KG — SMART DRIP COFFEE</h1>
    <p style="font-size:0.85rem;color:#555;margin:4px 0 0;text-align:center;">Kreasi Guna</p>
    <hr style="border:none;border-top:2px solid #d4af37;margin:12px 0;">
    <h2 style="font-size:1.05rem;margin:0 0 8px;text-align:center;letter-spacing:2px;">ORDER RECEIPT</h2>
    ${field('Order ID', r.orderId)}
    ${field('Date', r.date)}
    <h3 style="font-size:0.8rem;color:#6f4e37;margin:16px 0 4px;letter-spacing:1px;">CUSTOMER INFORMATION</h3>
    ${field('Name', r.customerName)}
    ${field('Phone', r.customerPhone)}
    ${field('Email', r.customerEmail)}
    ${field('Address', r.location)}
    <h3 style="font-size:0.8rem;color:#6f4e37;margin:16px 0 4px;letter-spacing:1px;">DELIVERY &amp; PAYMENT</h3>
    ${field('Delivery', r.delivery)}
    ${field('Payment Method', r.method)}
    <div style="text-align:center;margin:14px 0;"><span style="display:inline-block;background:${st.bg};color:${st.fg};font-weight:800;font-size:0.85rem;padding:10px 22px;border-radius:30px;">${st.icon} ${escReceipt(st.text)}</span></div>
    <table style="width:100%;border-collapse:collapse;margin:8px 0 4px;font-size:0.9rem;"><thead><tr><th style="background:#f5f0e6;text-align:left;padding:8px;">ITEM</th><th style="background:#f5f0e6;text-align:center;padding:8px;">QTY</th><th style="background:#f5f0e6;text-align:right;padding:8px;">PRICE</th></tr></thead><tbody>${rows}</tbody></table>
    <hr style="border:none;border-top:1px solid #e0d5c5;margin:8px 0;">
    ${field('Subtotal', rp(r.subtotal))}
    ${field('Shipping', rp(r.shipping))}
    <p style="margin:8px 0;font-size:1.2rem;font-weight:800;"><b style="display:inline-block;min-width:155px;">TOTAL</b>: ${escReceipt(rp(r.total))}</p>
    <h3 style="font-size:0.8rem;color:#6f4e37;margin:16px 0 4px;letter-spacing:1px;">NOTE</h3>
    <p style="margin:5px 0;font-size:0.9rem;">${escReceipt(r.note)}</p>
    <div style="margin-top:24px;font-size:0.8rem;color:#777;text-align:center;border-top:1px dashed #ccc;padding-top:12px;">Thank you for brewing with Smart Drip Coffee!<br>Keep this receipt &amp; your Order ID to track your order.</div>`;
}

function buildReceiptHTML(r) {
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Receipt ${escReceipt(r.orderId)}</title>
    <style>body{font-family:Arial,Helvetica,sans-serif;color:#222;max-width:640px;margin:0 auto;padding:24px;}td:nth-child(2){text-align:center;}</style>
    </head><body onload="window.print()">${receiptInnerHTML(r)}</body></html>`;
}

function openReceiptWindow(html) {
    const w = window.open('', '_blank', 'width=700,height=800');
    if (!w) {
        showAlertModal('Popup diblokir browser. Izinkan popup untuk mengunduh struk.', { tone: 'danger' });
        return;
    }
    w.document.write(html);
    w.document.close();
}

window.downloadReceipt = () => {
    if (!window._lastReceipt) return showAlertModal('Data struk tidak tersedia.', { tone: 'danger' });
    openReceiptWindow(buildReceiptHTML(window._lastReceipt));
};

function receiptFileName(r, ext) {
    return `receipt-${String(r.orderId || 'order').replace(/[^\w-]+/g, '_')}.${ext}`;
}

function receiptStatus(r) {
    const s = String(r.status || 'PENDING').toUpperCase();
    if (s === 'SHIPPED') return { icon: '🚚', text: 'ORDER SHIPPED — ON THE WAY', bg: '#d4edda', fg: '#155724' };
    if (s === 'COMPLETED') return { icon: '✅', text: 'ORDER COMPLETED', bg: '#d1ecf1', fg: '#0c5460' };
    if (s === 'CANCELLED') return { icon: '❌', text: 'ORDER CANCELLED', bg: '#f8d7da', fg: '#721c24' };
    return { icon: '🟡', text: 'WAITING FOR PAYMENT VERIFICATION', bg: '#fff3cd', fg: '#856404' };
}

// --- Dependency-free receipt files: draw on canvas, no external library ---
function drawReceiptCanvas(r) {
    const SCALE = 2, W = 640, PAD = 40, LBL = 200, LH = 28;
    const COL_QTY = 430, COL_PRICE = 600, ITEM_W = 300;
    const cv = document.createElement('canvas');
    const cx = cv.getContext('2d');
    cx.font = '19px Arial';
    const wrap = (text, maxW) => {
        const words = String(text ?? '-').split(/\s+/).filter(Boolean);
        const lines = [];
        let line = '';
        words.forEach(w => {
            const t = line ? line + ' ' + w : w;
            if (cx.measureText(t).width > maxW && line) { lines.push(line); line = w; }
            else line = t;
        });
        if (line) lines.push(line);
        return lines.length ? lines : ['-'];
    };
    const addrChunks = wrap(r.location, W - PAD - (PAD + LBL));
    const delChunks = wrap(r.delivery, W - PAD - (PAD + LBL));
    const payChunks = wrap(r.method, W - PAD - (PAD + LBL));
    const noteChunks = wrap(r.note, W - PAD * 2);
    const rowLines = (r.items || []).map(it => wrap(it.name, ITEM_W));
    cx.font = '800 18px Arial';
    const badge = receiptStatus(r);
    const badgeText = `${badge.icon}  ${badge.text}`;
    const badgeW = cx.measureText(badgeText).width + 56;
    // ---- height ----
    let h = 56 + 36 + 28 + 24 + 34 + 8;
    h += 2 * LH;                       // Order ID + Date
    h += 10 + 26;                      // section CUSTOMER
    h += 3 * LH + addrChunks.length * LH;
    h += 10 + 26;                      // section DELIVERY
    h += (delChunks.length + payChunks.length) * LH;
    h += 16 + 48 + 24;                 // status pill
    h += 36 + 12;                      // items header
    rowLines.forEach(L => { h += L.length * 30 + 10; });
    h += 12 + 30 + 3 * 34 + 12;        // divider + totals
    h += 10 + 26 + noteChunks.length * LH; // NOTE section
    h += 24 + 30 + 30 + 44;            // dashed + thanks + bottom pad
    cv.width = W * SCALE;
    cv.height = Math.ceil(h) * SCALE;
    cx.scale(SCALE, SCALE);
    cx.fillStyle = '#ffffff';
    cx.fillRect(0, 0, W, h);
    let y = 56;
    cx.textAlign = 'center';
    cx.fillStyle = '#2c1e12';
    cx.font = '800 27px Arial';
    cx.fillText('KG — SMART DRIP COFFEE', W / 2, y);
    y += 36;
    cx.fillStyle = '#777777';
    cx.font = '18px Arial';
    cx.fillText('Kreasi Guna', W / 2, y);
    y += 28;
    cx.strokeStyle = '#d4af37';
    cx.lineWidth = 2;
    cx.beginPath();
    cx.moveTo(PAD, y);
    cx.lineTo(W - PAD, y);
    cx.stroke();
    y += 24;
    cx.fillStyle = '#2c1e12';
    cx.font = '800 20px Arial';
    cx.fillText('ORDER RECEIPT', W / 2, y);
    y += 34;
    cx.textAlign = 'left';
    const field = (label, chunks) => {
        cx.font = '800 19px Arial';
        cx.fillStyle = '#2c1e12';
        cx.fillText(label, PAD, y);
        cx.font = '19px Arial';
        cx.fillStyle = '#222222';
        cx.fillText(':', PAD + LBL - 12, y);
        chunks.forEach((c, k) => cx.fillText(c, PAD + LBL, y + k * LH));
        y += chunks.length * LH;
    };
    const section = (t) => {
        y += 10;
        cx.fillStyle = '#6f4e37';
        cx.font = '800 15px Arial';
        cx.fillText(t, PAD, y);
        y += 26;
        cx.font = '19px Arial';
    };
    field('Order ID', [String(r.orderId ?? '-')]);
    field('Date', [String(r.date ?? '-')]);
    section('CUSTOMER INFORMATION');
    field('Name', [String(r.customerName ?? '-')]);
    field('Phone', [String(r.customerPhone ?? '-')]);
    field('Email', [String(r.customerEmail ?? '-')]);
    field('Address', addrChunks);
    section('DELIVERY & PAYMENT');
    field('Delivery', delChunks);
    field('Payment Method', payChunks);
    // status pill
    y += 16;
    cx.font = '800 18px Arial';
    const pw = Math.min(badgeW, W - PAD * 2);
    const px = (W - pw) / 2;
    cx.fillStyle = badge.bg;
    cx.beginPath();
    const rad = 22;
    cx.moveTo(px + rad, y);
    cx.arcTo(px + pw, y, px + pw, y + 48, rad);
    cx.arcTo(px + pw, y + 48, px, y + 48, rad);
    cx.arcTo(px, y + 48, px, y, rad);
    cx.arcTo(px, y, px + pw, y, rad);
    cx.closePath();
    cx.fill();
    cx.fillStyle = badge.fg;
    cx.textAlign = 'center';
    cx.fillText(badgeText, W / 2, y + 30);
    cx.textAlign = 'left';
    y += 48 + 24;
    // items header
    cx.fillStyle = '#f5f0e6';
    cx.fillRect(PAD, y, W - PAD * 2, 36);
    cx.fillStyle = '#2c1e12';
    cx.font = '800 19px Arial';
    cx.fillText('ITEM', PAD, y + 25);
    cx.textAlign = 'center';
    cx.fillText('QTY', COL_QTY, y + 25);
    cx.textAlign = 'right';
    cx.fillText('PRICE', COL_PRICE, y + 25);
    cx.textAlign = 'left';
    y += 36 + 12;
    cx.font = '19px Arial';
    (r.items || []).forEach((it, i) => {
        const L = rowLines[i];
        cx.fillStyle = '#222222';
        L.forEach((ln, k) => cx.fillText(k === 0 ? `${i + 1}.  ${ln}` : `      ${ln}`, PAD, y + 22 + k * 30));
        cx.textAlign = 'center';
        cx.fillText(String(it.qty), COL_QTY, y + 22);
        cx.textAlign = 'right';
        cx.fillText(`Rp${parseInt(it.price || 0).toLocaleString('id-ID')}`, COL_PRICE, y + 22);
        cx.textAlign = 'left';
        y += L.length * 30 + 10;
    });
    y += 12;
    cx.strokeStyle = '#e0d5c5';
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(PAD, y);
    cx.lineTo(W - PAD, y);
    cx.stroke();
    y += 30;
    const totalRow = (label, value, big) => {
        cx.font = big ? '800 24px Arial' : '19px Arial';
        cx.fillStyle = big ? '#2c1e12' : '#222222';
        cx.fillText(label, PAD, y);
        cx.textAlign = 'right';
        cx.fillText(value, COL_PRICE, y);
        cx.textAlign = 'left';
        y += 34;
    };
    totalRow('Subtotal', rp(r.subtotal));
    totalRow('Shipping', rp(r.shipping));
    totalRow('TOTAL', rp(r.total), true);
    y += 12;
    section('NOTE');
    cx.fillStyle = '#222222';
    cx.font = '19px Arial';
    noteChunks.forEach(t => { cx.fillText(t, PAD, y); y += LH; });
    y += 24;
    cx.strokeStyle = '#cccccc';
    cx.setLineDash([6, 5]);
    cx.beginPath();
    cx.moveTo(PAD, y);
    cx.lineTo(W - PAD, y);
    cx.stroke();
    cx.setLineDash([]);
    cx.fillStyle = '#888888';
    cx.font = '16px Arial';
    cx.textAlign = 'center';
    cx.fillText('Thank you for brewing with Smart Drip Coffee!', W / 2, y + 30);
    cx.fillText('Keep this receipt & your Order ID to track your order.', W / 2, y + 54);
    cx.textAlign = 'left';
    return cv;
}

function dataURLToBytes(dataURL) {
    const b64 = dataURL.split(',')[1];
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
}

// Minimal PDF with one JPEG page (A4 width, proportional height). No libraries.
function jpegToPdf(jpegBytes, imgW, imgH) {
    const enc = (s) => new TextEncoder().encode(s);
    const concat = (parts) => {
        let len = 0;
        parts.forEach(p => { len += p.length; });
        const out = new Uint8Array(len);
        let off = 0;
        parts.forEach(p => { out.set(p, off); off += p.length; });
        return out;
    };
    let pw = 595;
    let ph = Math.round((imgH * pw) / imgW);
    if (ph > 842) { ph = 842; pw = Math.round((imgW * ph) / imgH); }
    const objs = [];
    objs[1] = enc('<< /Type /Catalog /Pages 2 0 R >>');
    objs[2] = enc('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    objs[3] = enc(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> /ProcSet [/PDF /ImageC] >> /Contents 5 0 R >>`);
    const content = enc(`q\n${pw} 0 0 ${ph} 0 0 cm\n/Im0 Do\nQ\n`);
    objs[4] = concat([enc(`<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`), jpegBytes, enc('\nendstream')]);
    objs[5] = concat([enc(`<< /Length ${content.length} >>\nstream\n`), content, enc('\nendstream')]);
    const header = enc('%PDF-1.4\n');
    const bodies = [null];
    for (let n = 1; n <= 5; n++) bodies[n] = concat([enc(`${n} 0 obj\n`), objs[n], enc('\nendobj\n')]);
    const offsets = [0];
    let pos = header.length;
    for (let n = 1; n <= 5; n++) { offsets[n] = pos; pos += bodies[n].length; }
    let xref = `xref\n0 6\n0000000000 65535 f \n`;
    for (let n = 1; n <= 5; n++) xref += `${String(offsets[n]).padStart(10, '0')} 00000 n \n`;
    const trailer = enc(`${xref}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${pos}\n%%EOF`);
    return concat([header, ...bodies.slice(1), trailer]);
}

function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}

window.downloadReceiptAs = (kind, btn) => {
    if (!window._lastReceipt) return showAlertModal('Data struk tidak tersedia.', { tone: 'danger' });
    exportReceiptFile(kind, window._lastReceipt, btn);
};

window.trackReceiptAs = (kind, btn) => {
    exportReceiptFile(kind, getTrackReceiptData(), btn);
};

function exportReceiptFile(kind, data, btn) {
    const original = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.style.opacity = '0.6'; btn.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>...'; }
    const done = () => { if (btn) { btn.disabled = false; btn.style.opacity = '1'; btn.innerHTML = original; } };
    try {
        const canvas = drawReceiptCanvas(data);
        const pngFallback = () => saveBlob(dataURLToBlob(canvas.toDataURL('image/png')), receiptFileName(data, 'png'));
        if (kind === 'pdf') {
            const jpegURL = canvas.toDataURL('image/jpeg', 0.92);
            const pdfBytes = jpegToPdf(dataURLToBytes(jpegURL), canvas.width, canvas.height);
            saveBlob(new Blob([pdfBytes], { type: 'application/pdf' }), receiptFileName(data, 'pdf'));
            done();
        } else if (canvas.toBlob) {
            canvas.toBlob((blob) => {
                if (blob) saveBlob(blob, receiptFileName(data, 'png'));
                else pngFallback();
                done();
            }, 'image/png');
        } else {
            pngFallback();
            done();
        }
    } catch (e) {
        console.error(e);
        done();
        showAlertModal('Gagal mengekspor file. Gunakan tombol Print sebagai gantinya.', { tone: 'danger' });
    }
}

function dataURLToBlob(dataURL) {
    const [head, b64] = dataURL.split(',');
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return new Blob([u8], { type: head.split(':')[1].split(';')[0] });
}

function getTrackReceiptData() {
    const txt = (id) => (document.getElementById(id)?.innerText || '-').trim();
    const items = parseTrackItems(window._trackItemsRaw);
    const od = window._trackOrderData || {};
    return {
        orderId: txt('res-id'),
        date: txt('res-date') !== '-' ? txt('res-date') : new Date().toLocaleString('id-ID'),
        customerName: txt('res-name'),
        customerPhone: txt('res-phone'),
        customerEmail: od.customer_email || '-',
        location: txt('res-address'),
        items: items.length ? items : [{ name: '(see order details)', qty: 1, price: 0, subtotal: 0 }],
        subtotal: window._trackSubtotal || '-', shipping: window._trackShipping || '-',
        total: txt('res-total'),
        delivery: txt('res-delivery'), method: txt('res-method'),
        status: txt('res-status'),
        note: window._trackBuyerNote || '-'
    };
}

window.printTrackReceipt = () => {
    openReceiptWindow(buildReceiptHTML(getTrackReceiptData()));
};

window.reorderItemsList = async (rawItems, btn) => {
    if (!rawItems) return showAlertModal('Tidak ada item untuk dibeli ulang.');
    if (typeof initSupabase === 'function') initSupabase();
    if (btn && !btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
    if ((!DYNAMIC_PRODUCTS || DYNAMIC_PRODUCTS.length === 0) && typeof fetchProducts === 'function') {
        if (btn) { btn.disabled = true; btn.innerHTML = t('prod.loading'); }
        await fetchProducts();
        if (btn) { btn.disabled = false; btn.innerHTML = btn.dataset.origHtml; }
    }
    const byName = {};
    (DYNAMIC_PRODUCTS || []).forEach(p => { byName[String(p.name).toLowerCase()] = p; });
    const items = parseTrackItems(rawItems);
    let added = 0;
    const skipped = [];
    items.forEach(it => {
        const p = byName[String(it.name).toLowerCase()];
        if (!p || p.stock <= 0) { skipped.push(it.name); return; }
        const room = p.stock - (cart[p.id] || 0);
        const qty = Math.min(it.qty, room);
        if (qty <= 0) { skipped.push(it.name); return; }
        cart[p.id] = (cart[p.id] || 0) + qty;
        added += qty;
    });
    renderCart();
    if (!added) return showAlertModal('Tidak ada item yang tersedia saat ini (habis atau keranjang sudah penuh).');
    const msg = skipped.length
        ? `${added} item(s) added back • ${skipped.length} unavailable (${skipped.join(', ')})`
        : `${added} item(s) added back to your cart`;
    if (typeof showToast === 'function') showToast(msg);
    setTimeout(() => { window.location.href = 'cart.html'; }, 1200);
};

window.reorderTrackItems = (btn) => reorderItemsList(window._trackItemsRaw, btn);

// ===== Modal rating produk terikat order (dipakai track.html & account.html) =====
let _ratePending = null;
let _rateValue = 0;
const RATE_LABELS = ['', 'rate.lbl.1', 'rate.lbl.2', 'rate.lbl.3', 'rate.lbl.4', 'rate.lbl.5'];
function rateLabel(i) { return t(RATE_LABELS[i] || ''); }
let _ratePhotos = []; // { file, url } untuk foto yang dipilih

function _rmEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function injectRateModal() {
    if (document.getElementById('rate-modal')) return;
    document.body.insertAdjacentHTML('beforeend', `
    <div id="rate-modal" class="hidden" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 15px;">
        <div class="confetti-canvas" id="rate-confetti-canvas"></div>
        <div class="rm-box">
            <button class="rm-close" onclick="closeRateModal()" aria-label="Tutup">&times;</button>

            <!-- VIEW: FORM -->
            <div id="rate-view-form">
                <h3 id="rate-modal-title" class="rm-title" data-i18n="rate.title">Beri Ulasan</h3>
                <div id="rate-card" class="rm-card">
                    <img id="rate-card-img" class="rm-card-img" src="Images/My Product.png" alt="">
                    <div class="rm-card-info">
                        <strong id="rate-card-name" class="rm-card-name"></strong>
                        <span id="rate-card-order" class="rm-card-order"></span>
                        <span id="rate-card-price" class="rm-card-price"></span>
                    </div>
                </div>
                <div id="rate-verified" class="rm-verified"><span class="rm-check-sm">&#10003;</span> <span data-i18n="acc.edit.verified">Pembelian terverifikasi</span></div>

                <p class="rm-q" data-i18n="rate.q1">Bagaimana pengalamanmu?</p>
                <div id="rate-stars" class="rm-stars" onmouseleave="previewRateStars(0)"></div>
                <div class="rm-pill-wrap"><span id="rate-label-pill" class="rm-pill"></span></div>

                <p class="rm-q" data-i18n="rate.q2">Ulasan kamu (opsional)</p>
                <textarea id="rate-message" class="rm-textarea" maxlength="500" oninput="rateCountChars()" placeholder="Bagaimana rasa, aroma, dan produk ini?..." data-i18n-ph="acc.edit.ph"></textarea>
                <div class="rm-helprow">
                    <p class="rm-help" data-i18n="acc.edit.help">Ceritakan pengalamanmu agar membantu pembeli lain.</p>
                    <span id="rate-charcount" class="rm-charcount">0/500</span>
                </div>

                <p class="rm-q" id="rate-photo-label" data-i18n="rate.photo">Tambah foto (opsional, maksimal 3)</p>
                <div id="rate-photos" class="rm-photos"></div>
                <input type="file" id="rate-photo-input" accept="image/*" multiple style="display:none" onchange="rateAddPhoto(this)">

                <label class="rm-anon" for="rate-anonymous">
                    <input type="checkbox" id="rate-anonymous">
                    <span class="rm-anon-text"><span data-i18n="acc.edit.anon">Tampilkan sebagai Anonim</span>
                        <small data-i18n="acc.edit.anon.sub">Nama ditampilkan menyamar (misal: a*****p) &amp; tanpa foto profil.</small>
                    </span>
                </label>

                <div class="rm-actions">
                    <button onclick="closeRateModal()" class="rm-btn rm-btn-cancel" data-i18n="common.cancel">Batal</button>
                    <button id="rate-submit-btn" onclick="submitRateModal()" class="rm-btn rm-btn-submit" disabled data-i18n="rate.submit">Kirim Ulasan &#9733;</button>
                </div>
            </div>

            <!-- VIEW: LOADING -->
            <div id="rate-view-loading" style="display:none;">
                <div class="rm-spinner"></div>
                <p class="rm-load-title" data-i18n="rate.sending">Mengirim ulasan...</p>
                <p class="rm-load-sub" data-i18n="acc.edit.please">Mohon tunggu sebentar.</p>
            </div>

            <!-- VIEW: SUCCESS -->
            <div id="rate-view-success" style="display:none;">
                <div class="rm-bigcheck">
                    <svg viewBox="0 0 64 64" class="rm-checkmark-circle">
                        <circle class="rm-circle-track" cx="32" cy="32" r="28" fill="none"/>
                        <circle class="rm-circle" cx="32" cy="32" r="28" fill="none"/>
                        <path class="rm-check" fill="none" d="M18 34l9 9 20-20"/>
                    </svg>
                </div>
                <h3 class="rm-success-title" data-i18n="rate.ok.t">Ulasan Berhasil Dikirim!</h3>
                <p class="rm-success-sub" data-i18n="rate.ok.sub">Terima kasih telah berbagi pengalamanmu. Ulasanmu sangat berarti bagi kami dan pembeli lainnya.</p>
                <div id="rate-success-body"></div>
                <button onclick="closeRateModal()" class="rm-btn rm-btn-submit rm-btn-full" data-i18n="common.close">Tutup</button>
            </div>
        </div>
    </div>`);
    applyLang(currentLang);
}

function findProductByName(name) {
    const lname = String(name || '').toLowerCase();
    if (!lname) return null;
    return (DYNAMIC_PRODUCTS || []).find(p => p.name && String(p.name).toLowerCase() === lname)
        || (DYNAMIC_PRODUCTS || []).find(p => p.name && (String(p.name).toLowerCase().includes(lname) || lname.includes(String(p.name).toLowerCase())));
}

window.previewRateStars = function (n) {
    const box = document.getElementById('rate-stars');
    if (!box) return;
    // Render bintang+label sekali saja; hover cukup ganti class, jangan ganti elemen
    // (render ulang innerHTML saat onmouseenter menghancurkan elemen yang mau diklik di desktop)
    if (!box.dataset.ready) {
        box.innerHTML = [1, 2, 3, 4, 5].map(i => `
            <div class="rm-star-col" data-col="${i}" onclick="setRateValue(${i})" onmouseenter="previewRateStars(${i})">
                <span class="rate-star dim" data-val="${i}">&#9733;</span>
                <span class="rm-star-cap">${rateLabel(i)}</span>
            </div>`).join('');
        box.dataset.ready = '1';
    }
    const shown = n || _rateValue;
    box.querySelectorAll('.rm-star-col').forEach((col) => {
        const i = +col.dataset.col;
        const st = col.querySelector('.rate-star');
        st.classList.toggle('lit', i <= shown);
        st.classList.toggle('dim', i > shown);
        col.classList.toggle('picked', i === _rateValue);
    });
    const pill = document.getElementById('rate-label-pill');
    if (pill) {
        if (_rateValue > 0) { pill.textContent = rateLabel(_rateValue); pill.classList.add('on'); }
        else { pill.textContent = ''; pill.classList.remove('on'); }
    }
    const sub = document.getElementById('rate-modal-sub');
    const sb = document.getElementById('rate-submit-btn');
    if (sb) sb.disabled = _rateValue < 1;
    if (sub) sub.textContent = _rateValue > 0 ? t('rate.picked') + rateLabel(_rateValue) : '';
};

window.setRateValue = function (i) {
    _rateValue = i;
    previewRateStars(0);
    const box = document.getElementById('rate-stars');
    const el = box && box.querySelector(`.rate-star[data-val="${i}"]`);
    if (el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
};

// ===== Helpers baru: view, char counter, foto =====
window.rateShowView = function (which) {
    ['form', 'loading', 'success'].forEach(v => {
        const el = document.getElementById('rate-view-' + v);
        if (el) el.style.display = (v === which) ? '' : 'none';
    });
    if (which === 'success') spawnConfetti('rate-confetti-canvas');
};

window.rateCountChars = function () {
    const ta = document.getElementById('rate-message');
    const cc = document.getElementById('rate-charcount');
    if (ta && cc) cc.textContent = (ta.value || '').length + '/500';
};

window.rateTriggerPhoto = function () {
    const inp = document.getElementById('rate-photo-input');
    if (inp) inp.click();
};

window.rateRenderPhotos = function () {
    const wrap = document.getElementById('rate-photos');
    if (!wrap) return;
    let html = _ratePhotos.map((p, i) => `
        <div class="rm-thumb">
            <img src="${p.url}" alt="">
            <button type="button" class="rm-thumb-x" onclick="rateRemovePhoto(${i})" aria-label="Hapus">&times;</button>
        </div>`).join('');
    if (_ratePhotos.length < 3) {
        html += `<button type="button" class="rm-thumb-add" onclick="rateTriggerPhoto()">
            <span class="rm-cam"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span><span>Tambah Foto</span></button>`;
    }
    wrap.innerHTML = html;
    const lbl = document.getElementById('rate-photo-label');
    if (lbl) {
        if (_ratePhotos.length === 0) lbl.textContent = 'Tambah foto (opsional, maksimal 3)';
        else if (_ratePhotos.length < 3) lbl.textContent = `Sisa ${3 - _ratePhotos.length} foto yang dapat dikirim`;
        else lbl.textContent = 'Foto sudah penuh (maksimal 3)';
    }
};

window.rateAddPhoto = function (input) {
    const files = Array.from(input.files || []);
    input.value = '';
    const issues = [];
    for (const f of files) {
        if (_ratePhotos.length >= 3) { issues.push('Maksimal 3 foto.'); break; }
        if (!/^image\//.test(f.type)) { issues.push('File harus berupa gambar: ' + f.name); continue; }
        if (f.size > 5 * 1024 * 1024) { issues.push('Ukuran foto maksimal 5MB: ' + f.name); continue; }
        _ratePhotos.push({ file: f, url: URL.createObjectURL(f) });
    }
    rateRenderPhotos();
    if (issues.length) showAlertModal(issues.join('\n'));
};

window.rateRemovePhoto = function (i) {
    const p = _ratePhotos[i];
    if (p && p.url) URL.revokeObjectURL(p.url);
    _ratePhotos.splice(i, 1);
    rateRenderPhotos();
};

function rateUploadToCloudinary(file) {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('upload_preset', 'unsigned_123');
    return fetch('https://api.cloudinary.com/v1_1/dzwv7azwx/image/upload', { method: 'POST', body: fd })
        .then(r => { if (!r.ok) throw new Error('Cloudinary upload failed'); return r.json(); })
        .then(d => d.secure_url);
}

window.closeRateModal = function () {
    const m = document.getElementById('rate-modal');
    if (m) m.classList.add('hidden');
    _ratePending = null;
    _rateValue = 0;
    _ratePhotos.forEach(p => { if (p.url) URL.revokeObjectURL(p.url); });
    _ratePhotos = [];
    rateShowView('form');
};

window.rateOrderProduct = async function (orderId, itemsRaw, itemName, btn) {
    injectRateModal();
    try {
        if (typeof initSupabase === 'function') initSupabase();
        if ((!DYNAMIC_PRODUCTS || DYNAMIC_PRODUCTS.length === 0) && typeof fetchProducts === 'function') await fetchProducts();
    } catch (e) {}
    const prod = findProductByName(itemName);
    if (!prod) return showAlertModal('Produk "' + itemName + '" sudah tidak ada di katalog.');
    try {
        const { data } = await supabaseClient.from('feedback').select('id,rating').eq('order_id', orderId).eq('product_id', prod.id).limit(1);
        if (data && data.length) {
            if (btn) { btn.disabled = true; btn.textContent = `★ ${data[0].rating || '?'} · Rated`; btn.style.opacity = '0.5'; }
            return showAlertModal(`Kamu sudah kasih ${'★'.repeat(data[0].rating || 0)} (${data[0].rating || '?'}/5) untuk produk ini. Terima kasih!`, { tone: 'info' });
        }
    } catch (e) {}

    // Cari item ini di order untuk harga & qty
    const items = (typeof parseTrackItems === 'function') ? parseTrackItems(itemsRaw) : [];
    const it = items.find(x => x.name === itemName) || items.find(x => itemName.includes(x.name) || x.name.includes(itemName)) || null;
    const unitPrice = (it && it.price) || prod.price || 0;
    const qty = (it && it.qty) || 1;

    _ratePending = { orderId, productId: prod.id, productName: prod.name, btn, unitPrice, qty, image: prod.image_url || 'Images/My Product.png' };
    _rateValue = 0;
    _ratePhotos.forEach(p => { if (p.url) URL.revokeObjectURL(p.url); });
    _ratePhotos = [];

    const rateTitleEl = document.getElementById('rate-modal-title');
    if (rateTitleEl) {
        rateTitleEl.dataset.pname = prod.name;
        rateTitleEl.innerText = t('rate.title.prefix') + prod.name;
    }
    const subEl = document.getElementById('rate-modal-sub');
    if (subEl) subEl.innerText = '';
    document.getElementById('rate-card-img').src = _ratePending.image;
    document.getElementById('rate-card-name').innerText = prod.name;
    const rateOrderEl = document.getElementById('rate-card-order');
    if (rateOrderEl) {
        rateOrderEl.dataset.orderid = orderId;
        rateOrderEl.innerText = t('rate.order') + orderId;
    }
    document.getElementById('rate-card-price').innerText = 'Rp ' + unitPrice.toLocaleString('id-ID') + ' \u00d7 ' + qty;
    document.getElementById('rate-message').value = '';
    rateCountChars();
    rateRenderPhotos();
    const anonBox = document.getElementById('rate-anonymous');
    if (anonBox) anonBox.checked = false;
    previewRateStars(0);
    rateShowView('form');
    document.getElementById('rate-modal').classList.remove('hidden');
};

window.rateTrackItem = function (itemIdx, btn) {
    const items = parseTrackItems(window._trackItemsRaw);
    const it = items[itemIdx];
    if (!it) return;
    rateOrderProduct(window._trackOrderData.order_id, window._trackItemsRaw, it.name, btn);
};

window.submitRateModal = async function () {
    if (!_ratePending) return;
    if (_rateValue < 1) return showAlertModal('Pilih dulu bintangnya (1-5).');
    const msg = (document.getElementById('rate-message').value || '').trim();
    const pending = _ratePending;
    const chosenValue = _rateValue;

    // ===== View loading =====
    const sb = document.getElementById('rate-submit-btn');
    if (sb) sb.disabled = true;
    rateShowView('loading');

    try {
        let sessionName = '', sessionAvatar = '', sessionUserId = null;
        try {
            const { data: { session } } = await supabaseClient.auth.getSession();
            if (session && session.user) {
                const prof = await getActiveProfile(session);
                sessionName = (prof && prof.name) || session.user.user_metadata.full_name || session.user.email || '';
                sessionAvatar = (prof && prof.avatar) || session.user.user_metadata.avatar_url || '';
                sessionUserId = session.user.id;
            }
        } catch (e) {}
        if (!sessionName && typeof accSession !== 'undefined' && accSession && accSession.user) {
            const md = accSession.user.user_metadata || {};
            sessionName = md.full_name || accSession.user.email || '';
            sessionAvatar = md.avatar_url || sessionAvatar;
            if (!sessionUserId) sessionUserId = accSession.user.id;
        }
        if (!sessionName) {
            const el = document.getElementById('res-name');
            if (el && el.innerText && el.innerText.trim() && el.innerText.trim() !== '-') sessionName = el.innerText.trim();
        }

        // ===== Upload foto (maks 3) ke Cloudinary =====
        const photoUrls = [];
        for (const p of _ratePhotos) {
            const u = await rateUploadToCloudinary(p.file);
            if (u) photoUrls.push(u);
        }

        const row = {
            customer_name: sessionName || 'Anonymous',
            rating: chosenValue,
            message: msg,
            product_id: pending.productId,
            order_id: pending.orderId,
            is_approved: true // terikat order asli, langsung tampil
        };
        const anonEl = document.getElementById('rate-anonymous');
        if (anonEl && anonEl.checked) row.is_anonymous = true;
        if (photoUrls.length) row.photos = photoUrls.join(',');
        if (sessionAvatar && /^https?:\/\//i.test(sessionAvatar)) row.avatar_url = sessionAvatar;
        if (sessionUserId) row.user_id = sessionUserId;

        let { error } = await supabaseClient.from('feedback').insert([row]);
        if (error && /user_id/i.test(error.message || '')) {
            // Kolom user_id belum ada di DB: ulangi tanpa pengait akun
            delete row.user_id;
            ({ error } = await supabaseClient.from('feedback').insert([row]));
        }
        if (error && /is_anonymous/i.test(error.message || '')) {
            // Kolom is_anonymous belum ada di DB: ulangi tanpa flag anonim
            delete row.is_anonymous;
            ({ error } = await supabaseClient.from('feedback').insert([row]));
        }
        if (error && /photos/i.test(error.message || '')) {
            // Kolom photos belum ada di DB: ulangi tanpa foto
            delete row.photos;
            ({ error } = await supabaseClient.from('feedback').insert([row]));
        }
        if (error && /product_id|order_id|column/i.test(error.message || '')) {
            // Kolom rating produk belum ada di DB: fallback jadi ulasan umum
            delete row.product_id; delete row.order_id; delete row.avatar_url; delete row.photos;
            row.is_approved = false;
            ({ error } = await supabaseClient.from('feedback').insert([row]));
            if (error) throw error;
        } else if (error) {
            throw error;
        }

        PRODUCT_RATINGS = null;
        if (pending.btn) {
            pending.btn.disabled = true;
            pending.btn.textContent = `★ ${chosenValue} · Rated`;
            pending.btn.style.opacity = '0.5';
        }

        // ===== View sukses =====
        rateRenderSuccess(pending, chosenValue, msg, photoUrls);
        rateShowView('success');
    } catch (err) {
        rateShowView('form');
        if (sb) sb.disabled = false;
        showAlertModal(t('rate.fail'), { tone: 'danger' });
    }
};

function rateRenderSuccess(pending, value, msg, photoUrls) {
    const body = document.getElementById('rate-success-body');
    if (!body) return;
    const stars = [1, 2, 3, 4, 5].map(i =>
        `<span class="rate-star ${i <= value ? 'lit' : 'dim'}" style="font-size:1.3rem;">&#9733;</span>`).join('');
    const imgs = (photoUrls || []).map(u => `<img class="rm-succ-photo" src="${_rmEsc(u)}" alt="" loading="lazy">`).join('');
    body.innerHTML = `
        <div class="rm-card">
            <img class="rm-card-img" src="${_rmEsc(pending.image)}" alt="" onerror="this.src='Images/My Product.png'">
            <div class="rm-card-info">
                <strong class="rm-card-name">${_rmEsc(pending.productName)}</strong>
                <span class="rm-card-order">Order ${_rmEsc(pending.orderId)}</span>
                <span class="rm-card-price">Rp ${(pending.unitPrice || 0).toLocaleString('id-ID')} &times; ${pending.qty || 1}</span>
            </div>
        </div>
        <div class="rm-succ-summary">
            <div class="rm-succ-stars">${stars}</div>
            <div class="rm-succ-label">${_rmEsc(RATE_LABELS[value])}</div>
        </div>
        ${msg ? `<p class="rm-succ-msg">${_rmEsc(msg)}</p>` : ''}
        ${imgs ? `<div class="rm-succ-photos">${imgs}</div>` : ''}`;
}

// Tandai tombol rate yang sudah pernah diberi rating (scope: container)
window.markRatedOrderButtons = async function (orderId, itemsRaw, container) {
    if (!container) return;
    try {
        if (typeof initSupabase === 'function') initSupabase();
        const { data } = await supabaseClient.from('feedback').select('product_id,rating').eq('order_id', orderId).not('product_id', 'is', null);
        if (!data || !data.length) return;
        const rated = {};
        data.forEach(r => { rated[r.product_id] = r.rating; });
        if ((!DYNAMIC_PRODUCTS || !DYNAMIC_PRODUCTS.length) && typeof fetchProducts === 'function') await fetchProducts();
        const items = parseTrackItems(itemsRaw);
        container.querySelectorAll('[data-rate-item]').forEach(btn => {
            const it = items[+btn.dataset.rateItem];
            const prod = it && findProductByName(it.name);
            if (prod && rated[prod.id]) {
                btn.disabled = true;
                btn.textContent = `★ ${rated[prod.id]} · Rated`;
                btn.style.opacity = '0.5';
            }
        });
    } catch (e) {}
};

window.addToCartCheckout = (id) => {
    const p = findProductById(id);
    if (!p) return;
    if ((cart[id] || 0) >= p.stock) return showAlertModal(t('stock.out'));
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
};

function renderCheckoutProductsList() {
    const grid = document.getElementById('checkout-products-list');
    if (!grid) return;
    
    const products = DYNAMIC_PRODUCTS;
    if (products.length === 0) {
        grid.innerHTML = `<p style="font-size: 0.8rem; color: #999;">${t('prod.loading')}</p>`;
        return;
    }
    
    grid.innerHTML = products.map(p => {
        let imgClass = 'img-sachet';
        if (p.name.includes('BOX')) imgClass = 'img-box';
        if (p.name.includes('POUCH')) imgClass = 'img-pouch';
        
        const imagePath = p.image_url && p.image_url.trim() !== '' ? p.image_url : 'Images/My Product.png';
        const currentQtyInCart = cart[p.id] || 0;
        const availableStock = Math.max(0, p.stock - currentQtyInCart);
        const isOutOfStock = p.stock <= 0 || availableStock <= 0;
        
        let stockBadgeColor = 'var(--text-muted)';
        let stockText = `Sisa ${availableStock} unit`;
        if (p.stock <= 0) {
            stockBadgeColor = '#e74c3c';
            stockText = 'Stok Habis';
        } else if (availableStock === 0) {
            stockBadgeColor = '#e67e22';
            stockText = `Max (${p.stock} di keranjang)`;
        } else if (availableStock <= 2) {
            stockBadgeColor = '#e67e22';
        }
        
        return `
            <div style="background: #faf7f5; border: 1px solid var(--border-light); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; text-align: center; gap: 6px; transition: transform 0.2s;"
                 onmouseover="this.style.transform='translateY(-2px)'"
                 onmouseout="this.style.transform='none'">
                <img src="${imagePath}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 12px; overflow: hidden;" onerror="this.src='Images/My Product.png'">
                <div style="flex-grow: 1; display: flex; flex-direction: column; justify-content: center;">
                    <h5 style="margin: 0; font-family: 'Montserrat', sans-serif; font-size: 0.75rem; color: var(--coffee-dark); line-height: 1.2;">${p.name}</h5>
                    <span style="font-size: 0.72rem; color: var(--wood-warm); font-weight: 600; margin-top: 3px;">Rp ${parseInt(p.price).toLocaleString('id-ID')}</span>
                    <span style="font-size: 0.68rem; color: ${stockBadgeColor}; font-weight: 600; margin-top: 2px;">${stockText}</span>
                </div>
                <button type="button" class="btn-qty" onclick="addToCartCheckout('${p.id}')" ${isOutOfStock ? 'disabled' : ''}
                        style="width: 100%; padding: 6px; border: none; background: ${isOutOfStock ? '#ccc' : 'var(--gold-premium)'}; color: white; border-radius: 6px; font-size: 0.7rem; font-weight: 600; cursor: ${isOutOfStock ? 'not-allowed' : 'pointer'}; display: flex; align-items: center; justify-content: center; gap: 4px; transition: background 0.2s;"
                        ${!isOutOfStock ? `onmouseover="this.style.backgroundColor='var(--gold-accent)'" onmouseout="this.style.backgroundColor='var(--gold-premium)'"` : ''}>
                    ${isOutOfStock ? '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg> Habis' : '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Tambah'}
                </button>
            </div>
        `;
    }).join('');
}


window.handleShippingUpdate = () => {
    const citySelect = document.getElementById('shipping-city');
    const serviceSelect = document.getElementById('delivery-service');
    if (!citySelect || !serviceSelect) return;
    
    const city = citySelect.value;
    let serv = serviceSelect.value;

    const table = shippingFeeTable(city);
    // Nilai layanan tersimpan bisa sisa versi lama (tidak ada di tabel); tanpa
    // fallback ini ongkir terhitung 0 sebelum select sempat memperbaiki dirinya.
    if (table && !Number.isFinite(table[serv])) {
        serv = 'reg';
        serviceSelect.value = serv;
    }
    currentShippingFee = (table && Number.isFinite(table[serv])) ? table[serv] : 0;
    const feeEl = document.getElementById('shipping-fee');
    if (feeEl) feeEl.innerText = `Rp ${currentShippingFee.toLocaleString('id-ID')}`;
    
    // Update delivery service options with prices
    if (table) {
        const currentVal = serviceSelect.value;
        const labels = {
            reg: 'Regular (J&T / JNE)',
            sameday: 'GoSend Same Day',
            instant: 'GoSend Instant'
        };
        serviceSelect.innerHTML = Object.keys(labels).map(key => 
            `<option value="${key}" ${key === currentVal ? 'selected' : ''}>${labels[key]} — Rp ${table[key].toLocaleString('id-ID')}</option>`
        ).join('');
    }
    
    saveFormData();
    renderCart();
};

window.setCheckoutStep = (n) => {
    const wrap = document.getElementById('checkout-steps');
    if (!wrap) return;
    wrap.querySelectorAll('.step-item').forEach(el => {
        const s = parseInt(el.dataset.step, 10);
        el.classList.toggle('done', s < n);
        el.classList.toggle('current', s === n);
        const circle = el.querySelector('.step-circle');
        if (circle) circle.textContent = s < n ? '✓' : s;
    });
    wrap.querySelectorAll('.step-line').forEach(el => {
        el.classList.toggle('done', parseInt(el.dataset.line, 10) < n);
    });
};

window.handleProceedToPayment = () => {
    if (Object.keys(cart).length === 0) return showAlertModal('Keranjang masih kosong. Masukkan produk dulu.');
    if (!validateFormFields(checkoutValidationEntries())) return;

    const payArea = document.getElementById('payment-area');
    if (payArea) {
        payArea.classList.remove('hidden');
        document.getElementById('btn-checkout').classList.add('hidden');
        const paybar = document.getElementById('mobile-paybar');
        if (paybar) paybar.style.display = 'none';
        document.body.classList.remove('has-paybar');
        if (typeof setCheckoutStep === 'function') setCheckoutStep(3);

        // Initialize payment display
        window.updatePaymentDisplay();
        
        payArea.scrollIntoView({ behavior: 'smooth' });
    }
};

window.updatePaymentDisplay = () => {
    const methodEl = document.getElementById('payment-method');
    if (!methodEl) return;
    const method = methodEl.value;
    const qrContainer = document.getElementById('qrcode');
    const instruction = document.querySelector('.payment-instruction');
    
    if (!qrContainer || !instruction) return;

    if (method === 'gopay' || method === 'qris') {
        qrContainer.innerHTML = `<img src="Images/QR Merchant Gojek.jpeg" style="width: 250px; border-radius: 12px; box-shadow: var(--shadow-medium);">`;
        instruction.innerText = t('co.pay.qr');
    } else if (method === 'transfer') {
        qrContainer.innerHTML = `<div style="padding: 40px; background: #eee; border-radius: 12px; font-weight: 700; color: #666;"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg> BANK TRANSFER<br><br><span style="font-size: 0.9rem; font-weight: 400;">${t('co.pay.transfer.soon')}</span></div>`;
        instruction.innerText = t('co.pay.transfer.maint');
    }
};

window.handlePlaceOrder = async () => {
    const btn = document.getElementById('btn-place-order');
    const receiptFile = document.getElementById('payment-receipt').files[0];
    if (!receiptFile) return showAlertModal(t('co.pay.receipt.first'));
    if (!supabaseClient) return showAlertModal(t('co.db.na'), { tone: "danger" });

    btn.disabled = true;
    btn.innerText = t('co.pay.processing');

    try {
        const formData = new FormData();
        formData.append('file', receiptFile);
        formData.append('upload_preset', 'unsigned_123'); 
        const cloudResponse = await fetch(`https://api.cloudinary.com/v1_1/dzwv7azwx/image/upload`, { method: 'POST', body: formData });
        if (!cloudResponse.ok) throw new Error("Cloudinary upload failed");
        const cloudData = await cloudResponse.json();
        const receiptUrl = cloudData.secure_url; 
        
        const orderId = 'ORD-'+Date.now();
        const trackingToken = crypto.randomUUID();
        const customerName = document.getElementById('customer-name').value;
        const phoneRaw = document.getElementById('customer-phone').value;
        const customerPhone = '+62' + normalizePhoneLocal(phoneRaw).slice(1);
        const customerEmail = document.getElementById('customer-email').value;
        const province = document.getElementById('customer-province').value;
        const postalCode = document.getElementById('customer-postal-code').value;
        const location = `${shippingCityLabel(document.getElementById('shipping-city').value)}, ${province}, ${postalCode}, ${document.getElementById('customer-address').value}`;
        
        // Detailed Items List
        const itemsList = Object.keys(cart).map(id => {
            const prod = findProductById(id);
            const priceStr = prod ? `Rp ${parseInt(prod.price).toLocaleString('id-ID')}` : 'Rp 0';
            return prod ? `${prod.name} (x${cart[id]}) [${priceStr}]` : `Unknown Item (x${cart[id]})`;
        }).join(', ');

        const subtotalStr = document.getElementById('subtotal').innerText;
        const shippingStr = document.getElementById('shipping-fee').innerText;
        const total = document.getElementById('grand-total').innerText;
        
        // Get full text for courier (e.g. Regular (J&T / JNE))
        const courierEl = document.getElementById('delivery-service');
        const delivery = courierEl.options[courierEl.selectedIndex].text;
        
        const note = document.getElementById('order-note').value;
        const method = document.getElementById('payment-method').value.toUpperCase();

        // --- CONSTRUCT BEAUTIFUL HTML TABLE FOR EMAILS ---
        let itemsHtml = `
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0; font-family: 'Inter', Helvetica, Arial, sans-serif; font-size: 14px; color: #333333;">
            <thead>
                <tr style="background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; text-align: left;">
                    <th style="padding: 12px 10px; font-weight: 600; color: #495057;">Produk</th>
                    <th style="padding: 12px 10px; font-weight: 600; color: #495057; text-align: center;">Jumlah</th>
                    <th style="padding: 12px 10px; font-weight: 600; color: #495057; text-align: right;">Harga</th>
                    <th style="padding: 12px 10px; font-weight: 600; color: #495057; text-align: right;">Subtotal</th>
                </tr>
            </thead>
            <tbody>
        `;

        Object.keys(cart).forEach(id => {
            const prod = findProductById(id);
            if (prod) {
                const price = parseInt(prod.price);
                const qty = cart[id];
                const itemSubtotal = price * qty;
                itemsHtml += `
                <tr style="border-bottom: 1px solid #eaeaea;">
                    <td style="padding: 12px 10px; color: #212529; font-weight: 500;">${prod.name}</td>
                    <td style="padding: 12px 10px; text-align: center; color: #495057;">${qty}</td>
                    <td style="padding: 12px 10px; text-align: right; color: #495057;">Rp ${price.toLocaleString('id-ID')}</td>
                    <td style="padding: 12px 10px; text-align: right; color: #212529; font-weight: 600;">Rp ${itemSubtotal.toLocaleString('id-ID')}</td>
                </tr>
                `;
            }
        });

        itemsHtml += `
            </tbody>
            <tfoot>
                <tr style="border-top: 2px solid #dee2e6;">
                    <td colspan="3" style="padding: 12px 10px 4px 10px; text-align: right; color: #6c757d; font-size: 13px;">Subtotal:</td>
                    <td style="padding: 12px 10px 4px 10px; text-align: right; color: #495057; font-size: 13px; font-weight: 500;">${subtotalStr}</td>
                </tr>
                <tr>
                    <td colspan="3" style="padding: 4px 10px 4px 10px; text-align: right; color: #6c757d; font-size: 13px;">Biaya Pengiriman:</td>
                    <td style="padding: 4px 10px 4px 10px; text-align: right; color: #495057; font-size: 13px; font-weight: 500;">${shippingStr}</td>
                </tr>
                <tr style="font-size: 16px; font-weight: bold;">
                    <td colspan="3" style="padding: 8px 10px 12px 10px; text-align: right; color: #212529;">Total Pembayaran:</td>
                    <td style="padding: 8px 10px 12px 10px; text-align: right; color: #198754;">${total}</td>
                </tr>
            </tfoot>
        </table>
        `;

        // --- NOTIFIKASI EMAIL (VIA EMAILJS) ---
        if (typeof emailjs !== 'undefined') {
            const templateParams = {
                order_id: orderId,
                name: customerName, // Sesuai baris pertama template
                from_name: customerName,
                time: new Date().toLocaleString('id-ID'), // Menambahkan waktu pesanan
                phone: customerPhone, // Sesuai {{phone}} di template
                customer_email: customerEmail,
                shipping_address: location, // Sesuai {{shipping_address}} di template
                order_items: itemsList,
                order_items_table: itemsHtml, // Tabel HTML baru
                total_amount: total,
                delivery_method: delivery,
                customer_note: note,
                receipt_image: receiptUrl,
                tracking_url: window.location.origin + '/track.html?token=' + encodeURIComponent(trackingToken)
            };

            // 1. Kirim email bukti pemesanan ke Penjual/Admin
            try {
                await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_ADMIN_TEMPLATE_ID, templateParams);
                console.log("Email notifikasi untuk admin berhasil dikirim!");
            } catch (e) { 
                console.warn("Gagal mengirim email admin:", e); 
            }

            // 2. Kirim email bukti pemesanan ke Pembeli/Customer
            // Catatan: Pastikan Anda telah membuat template kedua untuk pembeli di dashboard EmailJS Anda.
            // Di template pembeli tersebut, kolom "To Email" harus diisi dengan {{customer_email}} agar email terkirim ke pembeli.
            try {
                await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_BUYER_TEMPLATE_ID, templateParams);
                console.log("Email notifikasi untuk pembeli berhasil dikirim!");
            } catch (e) { 
                console.warn("Gagal mengirim email pembeli:", e); 
            }
        }

        // --- SAVE RECEIPT DATA FOR PRINTING (cart is cleared below) ---
        window._lastReceipt = {
            orderId,
            date: new Date().toLocaleString('id-ID'),
            customerName, customerPhone, customerEmail, location,
            items: Object.keys(cart).map(id => {
                const prod = findProductById(id);
                const qty = cart[id];
                const price = prod ? parseInt(prod.price) : 0;
                return { name: prod ? prod.name : 'Unknown Item', qty, price, subtotal: price * qty };
            }),
            subtotal: subtotalStr, shipping: shippingStr, total,
            delivery, method, note: note || '-', status: 'PENDING'
        };

        const { error: sbError } = await supabaseClient.from('orders').insert([{
            order_id: orderId, 
            customer_name: customerName, 
            customer_phone: customerPhone, 
            customer_email: customerEmail,
            address: location, 
            items: itemsList, 
            total_amount: total, 
            subtotal: subtotalStr,
            shipping_fee: shippingStr,
            receipt_url: receiptUrl, 
            status: 'PENDING',
            delivery_method: delivery,
            note: note,
            payment_method: method,
            tracking_token: trackingToken
        }]);
        if (sbError) throw sbError;
        try { localStorage.setItem('kg_track_token_' + orderId, trackingToken); } catch (e) { /* penyimpanan privat penuh */ }

        // --- AUTOMATIC STOCK REDUCTION ---
        for (const productId in cart) {
            const qtyOrdered = cart[productId];
            const product = findProductById(productId);
            if (product) {
                const newStock = Math.max(0, product.stock - qtyOrdered);
                await supabaseClient.from('products').update({ stock: newStock }).eq('id', productId);
            }
        }

        // --- SAVE PROFILE & ORDER ID FOR AUTOFILL & RECENT ORDERS ---
        const customerProfile = {
            name: customerName,
            phone: customerPhone,
            email: customerEmail,
            city: document.getElementById('shipping-city').value,
            address: document.getElementById('customer-address').value
        };
        localStorage.setItem(getProfileStorageKey(), JSON.stringify(customerProfile));
        if (typeof saveAddressToBook === 'function') {
            saveAddressToBook(customerProfile, true);
        }

        let recentOrders = JSON.parse(localStorage.getItem(getRecentOrdersStorageKey()) || '[]');
        if (!recentOrders.includes(orderId)) {
            recentOrders.unshift(orderId);
            if (recentOrders.length > 5) recentOrders.pop();
            localStorage.setItem(getRecentOrdersStorageKey(), JSON.stringify(recentOrders));
        }

        const orderTotal = document.getElementById('grand-total')?.innerText || 'Rp 0';
        
        // SUCCESS: Clear everything
        cart = {}; 
        localStorage.removeItem(getCartStorageKey());
        clearFormData(); 
        renderCart(); 
        
        showOrderSuccessModal(orderId, orderTotal, trackingToken);

    } catch (error) {
        console.error(error);
        showAlertModal(t('co.order.fail') + error.message, { tone: "danger" });
    } finally {
        btn.disabled = false;
        btn.innerText = t('checkout.pay.submit');
    }
};

/** 2. STAND & REVIEWS */
function initStars() {
    const stars = document.querySelectorAll('.star-d');
    stars.forEach(s => {
        s.onclick = (e) => {
            directSelectedRating = parseInt(e.target.dataset.value);
            stars.forEach(st => st.classList.toggle('active', parseInt(st.dataset.value) <= directSelectedRating));
        };
    });
}

window.submitDirectReview = async () => {
    const nameInput = document.getElementById('direct-review-name');
    const textEl = document.getElementById('direct-review-text');
    const text = textEl ? textEl.value : '';
    if (directSelectedRating === 0) return showAlertModal("Pilih rating bintang dulu.");
    if (!supabaseClient) return showAlertModal("Layanan database tidak tersedia. Coba lagi sebentar.", { tone: "danger" });

    // Ambil identitas sesi login (kalau ada) untuk nama + foto profil
    let sessionName = '', sessionAvatar = '', sessionUserId = null;
    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session && session.user) {
            const prof = await getActiveProfile(session);
            sessionName = (prof && prof.name) || session.user.user_metadata.full_name || session.user.email || '';
            sessionAvatar = (prof && prof.avatar) || session.user.user_metadata.avatar_url || '';
            sessionUserId = session.user.id;
        }
    } catch (e) { /* guest: lanjut tanpa sesi */ }

    const row = {
        customer_name: (nameInput && nameInput.value) || sessionName || 'Anonymous',
        rating: directSelectedRating,
        message: text
    };
    if (sessionAvatar && /^https?:\/\//i.test(sessionAvatar)) row.avatar_url = sessionAvatar;
    if (sessionUserId) row.user_id = sessionUserId;

    try {
        let { error } = await supabaseClient.from('feedback').insert([row]);
        // Kolom user_id belum ada di DB? kirim ulang tanpa pengait akun
        if (error && /user_id/i.test(error.message || '')) {
            delete row.user_id;
            ({ error } = await supabaseClient.from('feedback').insert([row]));
        }
        // Kolom avatar_url belum ada di DB? kirim ulang tanpa foto (tampilan tetap jalan)
        if (error && /avatar_url|column/i.test(error.message || '')) {
            delete row.avatar_url;
            ({ error } = await supabaseClient.from('feedback').insert([row]));
        }
        if (error) throw error;

        if (nameInput) nameInput.value = '';
        if (textEl) textEl.value = '';
        directSelectedRating = 0;
        document.querySelectorAll('.star-d').forEach(s => s.classList.remove('active'));
        showAlertModal("Terima kasih! Ulasanmu menunggu persetujuan admin.", { tone: "success" });
        renderTestimonials(); 
    } catch (err) {
        showAlertModal(t('rate.sendfail'), { tone: "danger" });
    }
};

/** Nama menyamar gaya Shopee: "aditiadwip" -> "a*****p" (huruf awal + akhir saja,
    bintang di tengah maksimal 5). Nama 1-2 huruf -> "a*", nama 3 huruf -> "a**"
    (huruf akhir disembunyikan agar isi nama tidak mudah ditebak). */
function maskAnonymousName(name) {
    const n = String(name || '').trim();
    if (!n) return 'Anonim';
    if (n.length <= 2) return n[0].toLowerCase() + '*';
    if (n.length === 3) return n[0].toLowerCase() + '**';
    return n[0].toLowerCase() + '*'.repeat(Math.min(n.length - 2, 5)) + n[n.length - 1].toLowerCase();
}

async function renderTestimonials() {
    const cont = document.getElementById('testimonials-grid');
    if (!cont) return;
    const sb = initSupabase();
    if (!sb) return;

    try {
        const { data, error } = await sb
            .from('feedback')
            .select('*')
            .eq('is_approved', true)
            .order('created_at', { ascending: false });

        // Marquee "What Our Customers Say" hanya tampilkan ulasan yang punya komentar
        const items = (data || []).filter(r => (r.message || '').trim() !== '');

        if (error || items.length === 0) {
            cont.innerHTML = '<p class="no-reviews" style="text-align:center; grid-column: 1/-1; color: var(--text-muted);">' + t('testi.none') + '</p>';
            return;
        }

        const avatarHtml = r => {
            if (r.is_anonymous) return `<span style="display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; background: var(--latte-accent); color: var(--wood-warm); flex-shrink: 0;"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>`;
            const url = (r.avatar_url && /^https?:\/\//i.test(r.avatar_url)) ? r.avatar_url : '';
            const initial = (r.customer_name || 'A').charAt(0).toUpperCase();
            if (url) return `<img src="${url}" alt="" loading="lazy" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 2px solid var(--gold-premium); flex-shrink: 0;" onerror="this.remove()">`;
            return `<span style="display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; background: var(--gold-premium); color: white; font-weight: 800; font-size: 1rem; flex-shrink: 0;">${initial}</span>`;
        };
        const authorName = r => r.is_anonymous ? maskAnonymousName(r.customer_name) : (r.customer_name || 'Anonymous');
        const cardHtml = r => `
                <div class="testimonial-card">
                    <div class="testimonial-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid rgba(0,0,0,0.06);">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
                            ${avatarHtml(r)}
                            <strong class="testimonial-author" style="color: var(--coffee-black); font-size: 0.98rem; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${authorName(r)}</strong>
                        </div>
                        <div style="color: #f1c40f; font-size: 1rem; letter-spacing: 1px; white-space: nowrap;">${'★'.repeat(r.rating || 5)}${'☆'.repeat(5 - (r.rating || 5))}</div>
                    </div>
                    <p class="testimonial-text" style="margin: 0; font-size: 0.93rem; line-height: 1.6;">"${r.message || ''}"</p>
                </div>
            `;

        // Marquee loop: satu baris mengalir kanan→kiri + bisa digeser manual
        const setHtml = items.map(cardHtml).join('');
        const copies = items.length <= 2 ? 8 : 4; // genap agar wrap mulus
        const seeMoreBtn = document.getElementById('see-more-btn');
        cont.className = 'testimonials-marquee';
        cont.innerHTML = `<div class="marquee-track">${setHtml.repeat(copies)}</div>`;
        if (seeMoreBtn) seeMoreBtn.style.display = 'none';
        initTestimonialMarquee();
    } catch (e) {
        console.warn("Error rendering testimonials:", e);
    }
}

function initTestimonialMarquee() {
    const cont = document.getElementById('testimonials-grid');
    if (!cont || cont.dataset.marqueeInit) return;
    cont.dataset.marqueeInit = '1';
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let paused = reduceMotion, dragging = false, downX = 0, startScroll = 0, moved = false, resumeTimer = null;

    // Setelah user menggeser manual: diam 3 detik baru jalan otomatis lagi
    const scheduleResume = () => {
        if (reduceMotion) return;
        if (resumeTimer) clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => { paused = false; resumeTimer = null; }, 3000);
    };

    cont.addEventListener('mouseenter', () => {
        paused = true;
        if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    });
    cont.addEventListener('mouseleave', () => {
        if (dragging) return;
        if (moved) { moved = false; scheduleResume(); } // habis digeser: jeda 3 detik
        else if (!reduceMotion) paused = false; // cuma hover lewat: langsung lanjut
    });
    cont.addEventListener('touchstart', () => {
        paused = true;
        if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    }, { passive: true });
    cont.addEventListener('touchend', () => { scheduleResume(); });

    // Geser manual dengan mouse
    cont.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        dragging = true; moved = false; downX = e.clientX; startScroll = cont.scrollLeft;
        cont.classList.add('dragging');
        if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    });
    window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - downX;
        if (Math.abs(dx) > 4) moved = true;
        cont.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        cont.classList.remove('dragging');
        if (moved) { moved = false; paused = true; scheduleResume(); } // diam 3 detik
    });

    const step = () => {
        if (!document.body.contains(cont)) return;
        const half = cont.scrollWidth / 2;
        if (!paused && !dragging && half > cont.clientWidth) {
            cont.scrollLeft += 0.6;
        }
        // Normalisasi ke paruh pertama: konten periodik sehingga lompatan tak terlihat
        if (half > 0) {
            if (cont.scrollLeft >= half) cont.scrollLeft -= half;
            else if (cont.scrollLeft < 0) cont.scrollLeft += half;
        }
        requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function toggleSeeMore() {
    const seeMoreBtn = document.getElementById('see-more-btn');
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    if (parseInt(seeMoreBtn.dataset.shown) >= parseInt(seeMoreBtn.dataset.total)) {
        // Currently showing all - switch to show 6 only
        testimonialCards.forEach((card, index) => {
            if (index >= 6) {
                card.classList.add('collapsed');
            }
        });
        seeMoreBtn.textContent = t('home.testi.more');
        seeMoreBtn.dataset.shown = '6';
    } else {
        // Currently showing 6 - switch to show all
        testimonialCards.forEach(card => {
            card.classList.remove('collapsed');
        });
        seeMoreBtn.textContent = t('home.testi.less');
        seeMoreBtn.dataset.shown = seeMoreBtn.dataset.total;
    }
}
window.deleteTestimonial = (id) => {
    localStorage.setItem('coffee_reviews', JSON.stringify(JSON.parse(localStorage.getItem('coffee_reviews') || '[]').filter(r => r.id !== id)));
    renderTestimonials(); initShop();
};

window.addCustomStandItem = () => {
    const v = document.getElementById('new-stand-item').value.trim();
    if (v && !customStandItems.includes(v)) { customStandItems.push(v); document.getElementById('new-stand-item').value = ''; renderCustomStandItems(); }
};

window.removeCustomStandItem = (item) => { customStandItems = customStandItems.filter(i => i !== item); renderCustomStandItems(); };

function renderCustomStandItems() {
    const c = document.getElementById('stand-custom-items-list');
    if (c) c.innerHTML = customStandItems.map(i => `<div class="stand-custom-item">${i} <button onclick="removeCustomStandItem('${i}')" class="btn-remove-item">&times;</button></div>`).join('');
}

window.saveStandToSchedule = () => {
    const loc = document.getElementById('stand-location').value;
    const date = document.getElementById('stand-date').value;
    if (!loc || !date) return showAlertModal("Lokasi dan tanggal wajib diisi.");
    const prs = []; document.getElementsByName('stand-prod').forEach(cb => { if (cb.checked) prs.push(cb.value); });
    const sch = JSON.parse(localStorage.getItem('coffee_stand_schedule') || '[]');
    sch.unshift({ id: 'ST-'+Date.now(), location: loc, date: date, status: document.getElementById('stand-status').value, products: prs, customItems: [...customStandItems] });
    localStorage.setItem('coffee_stand_schedule', JSON.stringify(sch));
    customStandItems = []; renderCustomStandItems(); renderStandSchedule(); showAlertModal("Jadwal stand berhasil disimpan!", { tone: "success" });
};

window.activateStand = (id) => { localStorage.setItem('active_stand_id', id); renderStandSchedule(); renderStandAnnouncement(); };

window.deletePlannedStand = async (id) => {
    const ok = await showConfirmModal({
        icon: 'trash',
        title: 'Hapus jadwal stand?',
        message: 'Jadwal stand ini akan dihapus permanen.',
        noLabel: 'Batal',
        yesLabel: 'Ya, Hapus'
    });
    if (ok) {
        const sch = JSON.parse(localStorage.getItem('coffee_stand_schedule') || '[]').filter(s => s.id !== id);
        localStorage.setItem('coffee_stand_schedule', JSON.stringify(sch));
        if (localStorage.getItem('active_stand_id') === id) localStorage.removeItem('active_stand_id');
        renderStandSchedule(); renderStandAnnouncement();
    }
};

function renderStandSchedule() {
    const c = document.getElementById('planned-stands-list');
    if (!c) return;
    const sch = JSON.parse(localStorage.getItem('coffee_stand_schedule') || '[]');
    const aid = localStorage.getItem('active_stand_id');
    c.innerHTML = sch.map(s => `<div class="planned-stand-card ${s.id === aid ? 'active' : ''}"><h4>${s.location}</h4><p>${s.date}</p><div class="planned-stand-actions">${s.id !== aid ? `<button onclick="activateStand('${s.id}')" class="btn-mini btn-set-active">Activate</button>` : ''}<button onclick="deletePlannedStand('${s.id}')" class="btn-mini btn-delete-stand">Delete</button></div></div>`).join('');
}

/* ==========================================================================
   EVENT ANNOUNCEMENT TOP BANNER & INTERACTIVE EVENT DETAIL MODAL MODULE
   ========================================================================== */

const DEFAULT_EVENTS_DATA = [
    {
        id: 'EVT-BINUS-01',
        location: 'BINUS University',
        location_detail: 'BINUS Anggrek, Booth #12',
        event_date: '11 - 15 Agustus 2026',
        operating_hours: '09.00 - 17.00 WIB',
        image_url: 'Images/binus_stand.jpg',
        description: 'Dapatkan tester kopi gratis & diskon bundling 15% khusus pengunjung stand!',
        items_available: ['Gayo Drip', 'Priangan Drip', 'Starter Pack'],
        is_active: false,
        created_at: new Date().toISOString()
    }
];

window.currentActiveEvent = null;

// Read events from localStorage or initialize with default BINUS event
function getLocalEventsData() {
    try {
        const stored = localStorage.getItem('coffee_events_data');
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch (e) {
        console.warn("Gagal membaca coffee_events_data dari localStorage:", e);
    }
    localStorage.setItem('coffee_events_data', JSON.stringify(DEFAULT_EVENTS_DATA));
    return DEFAULT_EVENTS_DATA;
}

function saveLocalEventsData(events) {
    localStorage.setItem('coffee_events_data', JSON.stringify(events));
}

// Get active event (tries Supabase first, falls back to localStorage)
async function getActiveEvent() {
    let localActive = null;
    try {
        const localEvents = getLocalEventsData();
        localActive = localEvents.find(ev => ev.is_active) || null;
    } catch (e) {}

    if (typeof supabaseClient !== 'undefined' && supabaseClient) {
        try {
            const { data, error } = await supabaseClient
                .from('events')
                .select('*')
                .eq('is_active', true)
                .maybeSingle();
            if (!error && data) {
                return data;
            }
        } catch (e) {
            console.warn("Supabase fetch active event failed, using local storage:", e);
        }
    }
    return localActive;
}

// Realtime Sync Engine for Instant Event Banner Activate / Deactivate
if (typeof window.eventBroadcastChannel === 'undefined') {
    try {
        window.eventBroadcastChannel = new BroadcastChannel('coffee_events_realtime_sync');
        window.eventBroadcastChannel.onmessage = (msg) => {
            if (msg.data && msg.data.type === 'EVENT_CHANGED') {
                if (typeof renderStandAnnouncement === 'function') renderStandAnnouncement();
                if (typeof loadEvents === 'function') loadEvents();
            }
        };
    } catch (e) {
        console.warn("BroadcastChannel not supported:", e);
    }
}

window.addEventListener('storage', (e) => {
    if (e.key === 'coffee_events_data') {
        if (typeof renderStandAnnouncement === 'function') renderStandAnnouncement();
        if (typeof loadEvents === 'function') loadEvents();
    }
});

function notifyEventStatusChange() {
    if (window.eventBroadcastChannel) {
        try {
            window.eventBroadcastChannel.postMessage({ type: 'EVENT_CHANGED', timestamp: Date.now() });
        } catch (e) {}
    }
}

// Render Top Banner
async function renderStandAnnouncement() {
    const banner = document.getElementById('stand-announcement');
    if (!banner) return;

    try {
        const activeEvent = await getActiveEvent();
        if (activeEvent) {
            window.currentActiveEvent = activeEvent;
            banner.classList.remove('hidden');

            const announceMsg = document.getElementById('announce-text');
            if (announceMsg) {
                announceMsg.innerHTML = `Kami sedang buka stand di <strong>${activeEvent.location}</strong>!`;
            }
        } else {
            window.currentActiveEvent = null;
            banner.classList.add('hidden');
        }
    } catch (e) {
        console.error("Error rendering stand announcement:", e);
        banner.classList.add('hidden');
    }
}

// Polling fallback to keep banner status fresh
if (!window.eventBannerPollingInterval) {
    window.eventBannerPollingInterval = setInterval(() => {
        if (typeof renderStandAnnouncement === 'function') renderStandAnnouncement();
    }, 3000);
}

// Dynamically Inject Modal into DOM if it doesn't exist
function ensureEventDetailModalInDOM() {
    if (document.getElementById('event-detail-modal')) return;

    const modalHTML = `
    <div id="event-detail-modal" class="event-modal-backdrop hidden" onclick="window.handleEventBackdropClick(event)">
        <div class="event-modal-container">
            <button class="event-modal-close-btn" onclick="window.closeEventDetailModal()" title="Tutup Modal">&times;</button>
            
            <div class="event-modal-header-banner">
                <div class="modal-live-pill"><span class="pulse-dot"></span> LIVE EVENT</div>
                <h2 id="modal-event-title">Stand Smart Drip Coffee</h2>
            </div>

            <div class="event-modal-scrollable">
                <div class="event-modal-media">
                    <img id="modal-event-img" src="Images/binus_stand.jpg" alt="Foto Lokasi Stand" onerror="this.src='Images/binus_stand.jpg';">
                    <div class="media-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg> Stand Fisik & Booth</div>
                </div>

                <div class="detail-card info-card-location">
                    <div class="detail-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
                    <div class="detail-info">
                        <div class="detail-label">Lokasi Detail & Jam Operasional</div>
                        <div class="detail-value" id="modal-event-location">BINUS Anggrek, Booth #12 | 09.00 - 17.00 WIB</div>
                    </div>
                </div>

                <div class="detail-card info-card-promo">
                    <div class="detail-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></div>
                    <div class="detail-info">
                        <div class="detail-label">Deskripsi Promo / Acara</div>
                        <div class="detail-value" id="modal-event-desc">Dapatkan tester kopi gratis & diskon bundling 15% khusus pengunjung stand!</div>
                    </div>
                </div>

                <div class="detail-card info-card-products">
                    <div class="detail-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg></div>
                    <div class="detail-info">
                        <div class="detail-label">Produk yang Dibawa di Stand</div>
                        <div class="product-badge-list" id="modal-event-products">
                            <span class="product-chip-item">Gayo Drip</span>
                            <span class="product-chip-item">Priangan Drip</span>
                            <span class="product-chip-item">Starter Pack</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="event-modal-footer">
                <a id="modal-event-wa-btn" href="https://wa.me/6281219092900" target="_blank" class="btn-modal-wa">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.004 2c-5.517 0-9.993 4.476-9.993 9.993 0 1.763.459 3.486 1.332 5.006L2 22l5.136-1.313c1.472.803 3.125 1.226 4.864 1.226 5.517 0 9.993-4.476 9.993-9.993C21.997 6.476 17.521 2 12.004 2z"/>
                    </svg>
                    Hubungi Stand via WA
                </a>
                <button class="btn-modal-close" onclick="window.closeEventDetailModal()">Tutup</button>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Open Interactive Event Detail Modal
window.openEventDetailModal = async (eventId) => {
    ensureEventDetailModalInDOM();

    let eventData = window.currentActiveEvent;
    if (eventId) {
        const events = getLocalEventsData();
        eventData = events.find(e => e.id === eventId) || eventData;
    }

    if (!eventData) {
        eventData = await getActiveEvent() || DEFAULT_EVENTS_DATA[0];
    }

    const titleEl = document.getElementById('modal-event-title');
    const imgEl = document.getElementById('modal-event-img');
    const locEl = document.getElementById('modal-event-location');
    const descEl = document.getElementById('modal-event-desc');
    const prodsEl = document.getElementById('modal-event-products');
    const waBtn = document.getElementById('modal-event-wa-btn');

    if (titleEl) titleEl.innerText = eventData.location || 'Stand Event Live';
    if (imgEl) imgEl.src = eventData.image_url || 'Images/binus_stand.jpg';

    const locDetail = eventData.location_detail || eventData.location || 'BINUS Anggrek, Booth #12';
    const hours = eventData.operating_hours || '09.00 - 17.00 WIB';
    if (locEl) locEl.innerText = `${locDetail} | ${hours}`;

    if (descEl) descEl.innerText = eventData.description || 'Dapatkan tester kopi gratis & diskon bundling 15% khusus pengunjung stand!';

    if (prodsEl) {
        let items = [];
        if (Array.isArray(eventData.items_available)) {
            items = eventData.items_available;
        } else if (typeof eventData.items_available === 'string') {
            items = eventData.items_available.split(',').map(s => s.trim()).filter(Boolean);
        }
        if (items.length === 0) items = ['Gayo Drip', 'Priangan Drip', 'Starter Pack'];

        prodsEl.innerHTML = items.map(p => `<span class="product-chip-item">${p}</span>`).join('');
    }

    if (waBtn) {
        const message = `Halo Smart Drip Coffee, saya tertarik dengan promo stand di ${eventData.location || 'BINUS University'} dan ingin bertanya info lebih lanjut.`;
        waBtn.href = `https://wa.me/6281219092900?text=${encodeURIComponent(message)}`;
    }

    const modal = document.getElementById('event-detail-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
};

window.closeEventDetailModal = () => {
    const modal = document.getElementById('event-detail-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
};

window.handleEventBackdropClick = (e) => {
    if (e.target && e.target.id === 'event-detail-modal') {
        window.closeEventDetailModal();
    }
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        window.closeEventDetailModal();
    }
});

/** 3. ADMIN & INVENTORY (Legacy Support) */
window.loginAdmin = () => { window.location.href = 'admin.html'; };

async function getCoffeeNews() {
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (!isLocalhost) {
        displayNews(MOCK_COFFEE_NEWS.slice(0, 3));
        return;
    }
    try {
        const r = await fetch(`https://newsapi.org/v2/everything?q=coffee&pageSize=20&apiKey=${API_KEY}`);
        const d = await r.json();
        let rawArticles = (d && d.articles && Array.isArray(d.articles)) ? d.articles : [];
        
        // Filter out invalid, empty, or removed articles from API response
        let articles = rawArticles.filter(a => {
            if (!a || !a.title || !a.url) return false;
            const title = a.title.trim().toLowerCase();
            const desc = (a.description || '').trim().toLowerCase();
            const url = (a.url || '').trim().toLowerCase();
            if (title.includes('[removed]') || desc.includes('[removed]') || url.includes('removed.com') || title.length < 5) {
                return false;
            }
            return true;
        });

        if (articles.length < 3) {
            articles = MOCK_COFFEE_NEWS;
        }

        const day = new Date().getDate();
        const itemsToDisplay = 3;
        const startIndex = (day * itemsToDisplay) % (articles.length <= itemsToDisplay ? 1 : articles.length - itemsToDisplay + 1);
        displayNews(articles.slice(startIndex, startIndex + itemsToDisplay));
    } catch (e) { 
        displayNews(MOCK_COFFEE_NEWS.slice(0, 3)); 
    }
}

function displayNews(articles) {
    const g = document.getElementById('news-grid');
    if (!g) return;
    const fallbackImg = typeof DEFAULT_NEWS_IMG !== 'undefined' ? DEFAULT_NEWS_IMG : "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop";

    g.innerHTML = articles.map(a => {
        const imgSrc = (a.urlToImage && a.urlToImage.trim() !== '' && !a.urlToImage.includes('removed.com')) 
            ? a.urlToImage 
            : fallbackImg;

        return `
            <article class="news-card">
                <img src="${imgSrc}" class="news-image" onerror="this.onerror=null; this.src='${fallbackImg}';" loading="lazy" alt="${a.title}">
                <div class="news-body">
                    <h3>${a.title}</h3>
                    <p class="news-desc">${a.description || ''}</p>
                    <a href="${a.url}" target="_blank" rel="noopener noreferrer" data-i18n="news.read">${t('news.read')} &rarr;</a>
                </div>
            </article>
        `;
    }).join('');
}

async function renderFeaturedProducts() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
initSupabase();
    const products = await fetchProducts();
    if (!products || products.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: var(--text-muted);">' + t('prod.featnone') + '</p>';
        return;
    }
    const featured = products.slice(0, 3);
    await fetchProductRatings();
    grid.innerHTML = featured.map(p => {
        let imgClass = 'img-sachet';
        if (p.name && p.name.includes('BOX')) imgClass = 'img-box';
        if (p.name && p.name.includes('POUCH')) imgClass = 'img-pouch';
        
        const imagePath = p.image_url && p.image_url.trim() !== '' ? p.image_url : 'Images/My Product.png';
        const low = p.stock > 0 && p.stock <= 5;

        return `
            <div class="product-card">
                ${low ? `<div class="stock-urgency">${t('prod.low').replace('{n}', p.stock)}</div>` : ''}
                <img src="${imagePath}" class="${imgClass}" onerror="this.src='Images/My Product.png'" loading="lazy">
                <h3>${p.name}</h3>
                ${productRatingBadge(p.id)}
                <div class="product-price">Rp ${parseInt(p.price).toLocaleString('id-ID')}</div>
                 <div class="card-actions">
                    <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn-details" data-i18n="prod.details">${t('prod.details')}</a>
                    <a href="products.html" class="btn-primary w-100" data-i18n="prod.shopnow">${t('prod.shopnow')}</a>
                </div>
            </div>
        `;
    }).join('');
}

let leafletMap = null;
let leafletMarker = null;
let tempCoordinate = null;
let modalOpenTime = 0; // Menghindari ketukan ganda / click-through di mobile

function matchShippingCity(detectedCityOrState, currentSelection) {
    const text = (detectedCityOrState || '').toLowerCase();

    // DKI Jakarta — kota administrasi persis
    if (text.includes('jakarta pusat')) return 'jakarta-pusat';
    if (text.includes('jakarta selatan')) return 'jakarta-selatan';
    if (text.includes('jakarta timur')) return 'jakarta-timur';
    if (text.includes('jakarta barat')) return 'jakarta-barat';
    if (text.includes('jakarta utara')) return 'jakarta-utara';
    // Bekasi & Bandung — default Kota, Kabupaten bila disebut eksplisit
    if (text.includes('bekasi')) return text.includes('kabupaten') ? 'kab-bekasi' : 'kota-bekasi';
    if (text.includes('bandung')) return text.includes('kabupaten') ? 'kab-bandung' : 'kota-bandung';
    if (text.includes('surabaya')) return 'kota-surabaya';
    // Jabodetabek lain (Jakarta generik, Bogor, Depok, Tangerang) -> Jakarta Pusat
    if (text.includes('jakarta') ||
        text.includes('tangerang') ||
        text.includes('depok') ||
        text.includes('bogor')) {
        return 'jakarta-pusat';
    }

    // Pertahankan pilihan manual yang masih valid (kota selectable).
    if (currentSelection && SHIPPING_CITY_FEE[currentSelection]) {
        return currentSelection;
    }

    return '';
}

function matchProvince(detectedState) {
    const text = (detectedState || '').toLowerCase();
    if (text.includes('jakarta')) return 'jakarta';
    if (text.includes('jawa barat') || text.includes('west java')) return 'jawa-barat';
    if (text.includes('jawa tengah') || text.includes('central java')) return 'jawa-tengah';
    if (text.includes('jawa timur') || text.includes('east java')) return 'jawa-timur';
    if (text.includes('bali')) return 'bali';
    if (text.includes('sumatera utara') || text.includes('north sumatra')) return 'sumut';
    return '';
}

function initLeafletMap(lat, lon, accuracy) {
    tempCoordinate = { lat, lon, accuracy };
    
    // Perbaikan path marker icon Leaflet
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });
    
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) return;

    if (!leafletMap) {
        // Inisialisasi peta Leaflet yang berpusat pada koordinat (hanya sekali)
        // Menonaktifkan animasi zoom, keyboard focus, dan fade untuk mereduksi flickering saat inisialisasi di dalam modal flexbox
        leafletMap = L.map('map-container', {
            zoomAnimation: false,
            fadeAnimation: false,
            keyboard: false
        }).setView([lat, lon], 17);
        
        // Tambahkan layer tile OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(leafletMap);
        
        // Tambahkan marker/pin merah yang bisa digeser (draggable)
        leafletMarker = L.marker([lat, lon], {
            draggable: true
        }).addTo(leafletMap);
        
        // Update koordinat sementara saat pin digeser oleh pengguna
        leafletMarker.on('dragend', function (event) {
            const marker = event.target;
            const position = marker.getLatLng();
            tempCoordinate = {
                lat: position.lat,
                lon: position.lng,
                accuracy: 0
            };
        });
        
        // Update marker saat area peta diklik
        leafletMap.on('click', function (event) {
            const latlng = event.latlng;
            leafletMarker.setLatLng(latlng);
            tempCoordinate = {
                lat: latlng.lat,
                lon: latlng.lng,
                accuracy: 0
            };
        });
    } else {
        // Jika peta sudah pernah dibuat, cukup ubah posisi tengah peta & pin secara instan (menghindari flickering buat ulang DOM)
        leafletMap.setView([lat, lon], 17);
        leafletMarker.setLatLng([lat, lon]);
    }

    // Perbaiki rendering tiles Leaflet saat ukuran kontainer modal berubah
    setTimeout(() => {
        if (leafletMap) {
            leafletMap.invalidateSize();
        }
    }, 200);
}

// Pasang event listener untuk tombol-tombol modal peta
document.addEventListener('DOMContentLoaded', () => {
    const receiptInput = document.getElementById('payment-receipt');
    const receiptBox = document.getElementById('receipt-upload-box');
    const receiptName = document.getElementById('receipt-file-name');
    if (receiptInput && receiptBox && receiptName) {
        receiptInput.addEventListener('change', () => {
            const f = receiptInput.files[0];
            receiptName.textContent = f ? f.name : 'Belum ada file dipilih';
            receiptBox.classList.toggle('has-file', !!f);
        });
    }

    const btnCancel = document.getElementById('btn-cancel-map');
    const btnClose = document.getElementById('btn-close-map');
    const btnConfirm = document.getElementById('btn-confirm-map');
    const modal = document.getElementById('map-modal');
    const searchInput = document.getElementById('map-search-input');
    const btnSearch = document.getElementById('btn-map-search');
    const searchResults = document.getElementById('map-search-results');
    const detailInput = document.getElementById('map-detail-input');
    
    // Cek apakah klik terjadi terlalu cepat setelah modal terbuka (mencegah click-through / ketukan tembus)
    const isClickThrough = () => {
        return (Date.now() - modalOpenTime) < 400;
    };
    
    const resetSearchState = () => {
        if (searchInput) searchInput.value = '';
        if (detailInput) detailInput.value = '';
        if (searchResults) {
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';
        }
    };
    
    if (btnCancel) {
        btnCancel.onclick = () => {
            if (isClickThrough()) return;
            if (modal) modal.style.display = 'none';
            resetSearchState();
        };
    }
    if (btnClose) {
        btnClose.onclick = () => {
            if (isClickThrough()) return;
            if (modal) modal.style.display = 'none';
            resetSearchState();
        };
    }

    // -------------------------------------------------------------
    // LOGIKA PENCARIAN LOKASI (SEARCH BAR ALA GOJEK)
    // -------------------------------------------------------------
    if (btnSearch && searchInput && searchResults) {
        const performSearch = async (isAutocomplete = false) => {
            const query = searchInput.value.trim();
            if (!query) {
                searchResults.style.display = 'none';
                searchResults.innerHTML = '';
                return;
            }

            // Auto-extract and populate details if user types Blok/No/RT/RW
            const extractSpecificDetails = (text) => {
                if (!text) return '';
                const parts = [];
                const blokMatch = text.match(/blok\s*[a-z0-9\-]+/i);
                if (blokMatch) parts.push(blokMatch[0]);
                const noMatch = text.match(/no\.?\s*[0-9]+/i);
                if (noMatch) parts.push(noMatch[0]);
                const rtrwMatch = text.match(/rt\s*\d+\s*(\/?\s*rw\s*\d+)?/i);
                if (rtrwMatch) parts.push(rtrwMatch[0]);
                return parts.map(p => p.trim()).join(', ');
            };

            const extracted = extractSpecificDetails(query);
            if (extracted && detailInput && !detailInput.value) {
                detailInput.value = extracted;
            }

            if (!isAutocomplete) {
                btnSearch.disabled = true;
                btnSearch.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>...';
            } else {
                searchResults.innerHTML = `
                    <div style="padding: 10px 12px; font-size: 0.8rem; color: #999; display: flex; align-items: center; gap: 8px;">
                        <div style="width: 14px; height: 14px; border: 2px solid #ccc; border-top-color: var(--wood-warm); border-radius: 50%; animation: spin-mini 0.8s linear infinite;"></div>
                        Mencari lokasi...
                    </div>
                `;
                searchResults.style.display = 'block';
            }

            try {
                // Fetch search query using OpenStreetMap Nominatim Search API
                const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&accept-language=id&limit=5`;
                const response = await fetch(url);
                if (!response.ok) throw new Error("Gagal mencari lokasi.");
                let data = await response.json();

                // Fallback 1: Bersihkan detail spesifik nomor rumah, blok, RT/RW
                if ((!data || data.length === 0) && query.length > 3) {
                    let cleanedQuery = query
                        .replace(/blok\s*[a-z0-9\-]+/gi, '')
                        .replace(/no\.?\s*[0-9]+/gi, '')
                        .replace(/rt\s*\d+\s*(\/?\s*rw\s*\d+)?/gi, '')
                        .replace(/rw\s*\d+/gi, '')
                        .replace(/\s+/g, ' ')
                        .trim();

                    if (cleanedQuery !== query && cleanedQuery.length > 3) {
                        const fallbackResponse = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cleanedQuery)}&accept-language=id&limit=5`);
                        if (fallbackResponse.ok) {
                            const fallbackData = await fallbackResponse.json();
                            if (fallbackData && fallbackData.length > 0) {
                                data = fallbackData;
                            }
                        }
                    }
                }

                // Fallback 2: Penyesuaian istilah sekolah/instansi (misal SD Islam -> SDI)
                if ((!data || data.length === 0) && query.length > 3) {
                    // Gunakan query yang mungkin sudah dibersihkan oleh Fallback 1
                    let cleanedQuery = query
                        .replace(/blok\s*[a-z0-9\-]+/gi, '')
                        .replace(/no\.?\s*[0-9]+/gi, '')
                        .replace(/rt\s*\d+\s*(\/?\s*rw\s*\d+)?/gi, '')
                        .replace(/rw\s*\d+/gi, '')
                        .replace(/\s+/g, ' ')
                        .trim();
                    
                    let fallbackQuery = cleanedQuery;
                    const qLower = cleanedQuery.toLowerCase();
                    
                    if (qLower.includes('sd islam')) {
                        fallbackQuery = cleanedQuery.replace(/sd islam/gi, 'SDI');
                    } else if (qLower.includes('smp islam')) {
                        fallbackQuery = cleanedQuery.replace(/smp islam/gi, 'SMPI');
                    } else if (qLower.includes('sma islam')) {
                        fallbackQuery = cleanedQuery.replace(/sma islam/gi, 'SMAI');
                    } else if (qLower.includes('sd negeri')) {
                        fallbackQuery = cleanedQuery.replace(/sd negeri/gi, 'SDN');
                    } else if (qLower.includes('smp negeri')) {
                        fallbackQuery = cleanedQuery.replace(/smp negeri/gi, 'SMPN');
                    } else if (qLower.includes('sma negeri')) {
                        fallbackQuery = cleanedQuery.replace(/sma negeri/gi, 'SMAN');
                    } else if (qLower.includes('sd ') && !qLower.includes('sdi ')) {
                        fallbackQuery = cleanedQuery.replace(/sd\s+/gi, 'SDI ');
                    }
                    
                    if (fallbackQuery !== cleanedQuery) {
                        const fallbackResponse = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fallbackQuery)}&accept-language=id&limit=5`);
                        if (fallbackResponse.ok) {
                            const fallbackData = await fallbackResponse.json();
                            if (fallbackData && fallbackData.length > 0) {
                                data = fallbackData;
                            }
                        }
                    }
                }

                if (data && data.length > 0) {
                    searchResults.innerHTML = data.map(item => {
                        const displayName = item.display_name;
                        const mainName = displayName.split(',')[0];
                        const detailsName = displayName.split(',').slice(1).join(',').trim();
                        const escapedDisplayName = displayName.replace(/"/g, '&quot;');
                        return `
                            <div class="search-result-item" data-lat="${item.lat}" data-lon="${item.lon}" data-display-name="${escapedDisplayName}"
                                 style="padding: 10px 12px; cursor: pointer; border-bottom: 1px solid #f0f0f0; font-size: 0.8rem; transition: background 0.2s;"
                                 onmouseover="this.style.backgroundColor='#f7f7f7'"
                                 onmouseout="this.style.backgroundColor='white'">
                                <svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> <strong>${mainName}</strong><br>
                                <span style="color: #666; font-size: 0.75rem;">${detailsName}</span>
                            </div>
                        `;
                    }).join('');

                    searchResults.style.display = 'block';

                    // Attach click handler to each item
                    searchResults.querySelectorAll('.search-result-item').forEach(item => {
                        item.onclick = () => {
                            const lat = parseFloat(item.getAttribute('data-lat'));
                            const lon = parseFloat(item.getAttribute('data-lon'));
                            const displayName = item.getAttribute('data-display-name');
                            
                            // Pindahkan peta ke lokasi pencarian
                            if (leafletMap) {
                                leafletMap.setView([lat, lon], 17);
                                leafletMarker.setLatLng([lat, lon]);
                                tempCoordinate = { lat, lon, accuracy: 0 };
                            }
                            
                            // Update input text with the full detailed display name (not shortened)
                            searchInput.value = displayName;
                            searchResults.style.display = 'none';
                        };
                    });
                } else {
                    searchResults.innerHTML = `
                        <div style="padding: 12px; font-size: 0.8rem; color: #666; line-height: 1.4;">
                            <svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> Lokasi tidak ditemukan.<br>
                            <span style="font-size: 0.72rem; color: #999;"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg> <strong>Tip Pencarian:</strong> Persingkat kata kunci Anda. Coba ketik <em>"Al-Azhar Summarecon"</em> atau <em>"Summarecon Bekasi"</em> saja daripada alamat lengkap spesifik.</span>
                        </div>
                    `;
                    searchResults.style.display = 'block';
                }
            } catch (error) {
                console.error(error);
                searchResults.innerHTML = `<div style="padding: 10px 12px; font-size: 0.8rem; color: #d9381e;">${t('co.geo.listfail')}</div>`;
                searchResults.style.display = 'block';
            } finally {
                if (!isAutocomplete) {
                    btnSearch.disabled = false;
                    btnSearch.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Cari';
                }
            }
        };

        btnSearch.onclick = () => performSearch(false);
        searchInput.onkeypress = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(false);
            }
        };

        // Real-time Autocomplete Suggestions (Debounced)
        let debounceTimer;
        searchInput.oninput = () => {
            clearTimeout(debounceTimer);
            const query = searchInput.value.trim();
            if (query.length < 3) {
                searchResults.style.display = 'none';
                searchResults.innerHTML = '';
                return;
            }
            debounceTimer = setTimeout(() => {
                performSearch(true);
            }, 600); // Tunggu 600ms setelah mengetik selesai sebelum memanggil API
        };

        // Tutup hasil pencarian jika klik di luar daerah hasil pencarian
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target) && !btnSearch.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }
    
    if (btnConfirm) {
        btnConfirm.onclick = async () => {
            if (isClickThrough()) return;
            if (!tempCoordinate) return;
            const { lat, lon, accuracy } = tempCoordinate;
            
            // Baca detail sebelum mereset search state
            const detailsValue = detailInput ? detailInput.value.trim() : '';
            
            // Tutup modal peta
            if (modal) modal.style.display = 'none';
            resetSearchState();
            
            const btn = document.getElementById('btn-open-map');
            const addressArea = document.getElementById('customer-address');
            const helperText = document.getElementById('address-helper-text');
            
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Mengambil Alamat...';
            }
            
            try {
                // Lakukan reverse geocoding berdasarkan pin koordinat terakhir
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&accept-language=id`);
                if (!response.ok) throw new Error("Gagal mengambil data alamat.");
                const data = await response.json();
                
                if (data && data.address) {
                    const addr = data.address;
                    
                    // Cari nama tempat / gedung / perumahan yang bukan administratif
                    const nonPoiKeys = new Set([
                        'house_number', 'road', 'street', 'suburb', 'village', 'neighbourhood', 'hamlet', 
                        'city_district', 'subdistrict', 'district', 'city', 'town', 'municipality', 'county', 
                        'state_district', 'state', 'province', 'postcode', 'country', 'country_code', 'continent'
                    ]);
                    let poiName = '';
                    for (const key in addr) {
                        if (!nonPoiKeys.has(key) && addr[key] !== 'yes' && addr[key] !== 'no') {
                            poiName = addr[key];
                            break;
                        }
                    }

                    const houseNumber = addr.house_number || '';
                    const road = addr.road || addr.street || '';
                    const neighbourhood = addr.neighbourhood || '';
                    const suburb = addr.suburb || '';
                    const village = addr.village || addr.hamlet || '';
                    const subdistrict = addr.city_district || addr.subdistrict || addr.district || '';
                    const city = addr.city || addr.town || addr.municipality || addr.county || '';
                    const state = addr.state || addr.province || '';
                    const postcode = addr.postcode || '';

                    const adminParts = [];

                    // 1. Jalan & Nomor Rumah
                    let roadStr = road;
                    if (roadStr && houseNumber) {
                        roadStr += ` No. ${houseNumber}`;
                    }
                    if (roadStr) {
                        adminParts.push(roadStr);
                    }

                    // Helper untuk menambahkan bagian alamat tanpa duplikasi nama
                    function addPart(val, prefix = '') {
                        if (!val) return;
                        const cleanVal = val.trim();
                        if (!cleanVal) return;
                        
                        const isDup = adminParts.some(p => {
                            const cleanP = p.toLowerCase()
                                .replace(/^(kel\.|des\.|kec\.|kota\/kab\.|kota|kabupaten|provinsi)\s+/g, '')
                                .trim();
                            return cleanP === cleanVal.toLowerCase();
                        });
                        
                        const isPoiDup = poiName ? (cleanVal.toLowerCase() === poiName.toLowerCase()) : false;
                        if (!isDup && !isPoiDup) {
                            adminParts.push(prefix ? `${prefix} ${cleanVal}` : cleanVal);
                        }
                    }

                    addPart(neighbourhood);

                    let suburbPrefix = '';
                    if (suburb) {
                        const sLower = suburb.toLowerCase();
                        if (!sLower.startsWith('kel') && !sLower.startsWith('des')) {
                            suburbPrefix = 'Kel.';
                        }
                    }
                    addPart(suburb, suburbPrefix);

                    let villagePrefix = '';
                    if (village) {
                        const vLower = village.toLowerCase();
                        if (!vLower.startsWith('kel') && !vLower.startsWith('des')) {
                            villagePrefix = 'Kel./Desa';
                        }
                    }
                    addPart(village, villagePrefix);

                    let subdistrictPrefix = '';
                    if (subdistrict) {
                        const sLower = subdistrict.toLowerCase();
                        if (!sLower.startsWith('kec')) {
                            subdistrictPrefix = 'Kec.';
                        }
                    }
                    addPart(subdistrict, subdistrictPrefix);

                    let cityPrefix = '';
                    if (city) {
                        const cLower = city.toLowerCase();
                        if (!cLower.startsWith('kota') && !cLower.startsWith('kab')) {
                            cityPrefix = 'Kota/Kab.';
                        }
                    }
                    addPart(city, cityPrefix);

                    addPart(state);

                    let formattedAddress = '';
                    if (poiName) {
                        formattedAddress += poiName + ' - ';
                    }
                    formattedAddress += adminParts.join(', ');
                    
                    if (postcode) {
                        formattedAddress += ' ' + postcode;
                    }
                    
                    if (!formattedAddress || formattedAddress.trim() === '-' || formattedAddress.trim() === '') {
                        formattedAddress = data.display_name;
                    }
                    
                    if (addressArea) {
                        let finalAddress = formattedAddress;
                        if (detailsValue) {
                            finalAddress = detailsValue + ', ' + formattedAddress;
                        }
                        addressArea.value = finalAddress;
                        
                        if (helperText) {
                            if (accuracy > 100) {
                                helperText.innerHTML = t('co.note.approx').replace('{n}', Math.round(accuracy));
                            } else {
                                helperText.innerHTML = t('co.note.map');
                            }
                        }
                        addressArea.dispatchEvent(new Event('input'));
                    }
                    
                    // Coba cocokkan kota untuk otomatisasi ongkir
                    const citySelect = document.getElementById('shipping-city');
                    const currentSelection = citySelect ? citySelect.value : '';
                    const cityLower = (city || addr.state || '').toLowerCase();
                    const matchedCity = matchShippingCity(cityLower, currentSelection);
                    
                    // Auto-fill provinsi & kode pos
                    const stateName = addr.state || addr.province || '';
                    const matchedProvince = matchProvince(stateName);
                    const provSelect = document.getElementById('customer-province');
                    if (citySelect) {
                        if (matchedCity) {
                            const prov = SHIPPING_CITY_PROVINCE[matchedCity] || matchedProvince;
                            if (provSelect && prov) provSelect.value = prov;
                            populateShippingCities(prov, matchedCity);
                            citySelect.classList.add('touched');
                        } else {
                            if (provSelect && matchedProvince) { provSelect.value = matchedProvince; populateShippingCities(matchedProvince, ''); }
                            showAlertModal(t('co.geo.outarea'), { tone: "info" });
                        }
                        citySelect.dispatchEvent(new Event('change'));
                    }
                    const postalInput = document.getElementById('customer-postal-code');
                    if (postalInput && postcode) {
                        postalInput.value = postcode;
                    }
                } else {
                    showAlertModal("Alamat tidak ditemukan untuk koordinat ini.", { tone: "danger" });
                }
            } catch (error) {
                console.error(error);
                showAlertModal(t('co.geo.searchfail'), { tone: "danger" });
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg> Pilih di Peta';
                }
            }
        };
    }
});

// TOMBOL 1: Langsung Autofill Lokasi Terkini Tanpa Peta (Instan)
window.detectUserLocationDirect = () => {
    const btn = document.getElementById('btn-detect-location');
    const addressArea = document.getElementById('customer-address');
    const helperText = document.getElementById('address-helper-text');
    
    if (!navigator.geolocation) {
        showAlertModal("Fitur Geolokasi tidak didukung oleh browser Anda.", { tone: "info" });
        return;
    }
    
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Mendeteksi...';
    
    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const accuracy = position.coords.accuracy;
        
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&accept-language=id`);
            if (!response.ok) throw new Error("Gagal mengambil data alamat.");
            const data = await response.json();
            
            if (data && data.address) {
                const addr = data.address;
                
                // Cari nama tempat / gedung / perumahan yang bukan administratif
                const nonPoiKeys = new Set([
                    'house_number', 'road', 'street', 'suburb', 'village', 'neighbourhood', 'hamlet', 
                    'city_district', 'subdistrict', 'district', 'city', 'town', 'municipality', 'county', 
                    'state_district', 'state', 'province', 'postcode', 'country', 'country_code', 'continent'
                ]);
                let poiName = '';
                for (const key in addr) {
                    if (!nonPoiKeys.has(key) && addr[key] !== 'yes' && addr[key] !== 'no') {
                        poiName = addr[key];
                        break;
                    }
                }

                const houseNumber = addr.house_number || '';
                const road = addr.road || addr.street || '';
                const neighbourhood = addr.neighbourhood || '';
                const suburb = addr.suburb || '';
                const village = addr.village || addr.hamlet || '';
                const subdistrict = addr.city_district || addr.subdistrict || addr.district || '';
                const city = addr.city || addr.town || addr.municipality || addr.county || '';
                const state = addr.state || addr.province || '';
                const postcode = addr.postcode || '';

                const adminParts = [];

                // 1. Jalan & Nomor Rumah
                let roadStr = road;
                if (roadStr && houseNumber) {
                    roadStr += ` No. ${houseNumber}`;
                }
                if (roadStr) {
                    adminParts.push(roadStr);
                }

                // Helper untuk menambahkan bagian alamat tanpa duplikasi nama
                function addPart(val, prefix = '') {
                    if (!val) return;
                    const cleanVal = val.trim();
                    if (!cleanVal) return;
                    
                    const isDup = adminParts.some(p => {
                        const cleanP = p.toLowerCase()
                            .replace(/^(kel\.|des\.|kec\.|kota\/kab\.|kota|kabupaten|provinsi)\s+/g, '')
                            .trim();
                        return cleanP === cleanVal.toLowerCase();
                    });
                    
                    const isPoiDup = poiName ? (cleanVal.toLowerCase() === poiName.toLowerCase()) : false;
                    if (!isDup && !isPoiDup) {
                        adminParts.push(prefix ? `${prefix} ${cleanVal}` : cleanVal);
                    }
                }

                addPart(neighbourhood);

                let suburbPrefix = '';
                if (suburb) {
                    const sLower = suburb.toLowerCase();
                    if (!sLower.startsWith('kel') && !sLower.startsWith('des')) {
                        suburbPrefix = 'Kel.';
                    }
                }
                addPart(suburb, suburbPrefix);

                let villagePrefix = '';
                if (village) {
                    const vLower = village.toLowerCase();
                    if (!vLower.startsWith('kel') && !vLower.startsWith('des')) {
                        villagePrefix = 'Kel./Desa';
                    }
                }
                addPart(village, villagePrefix);

                let subdistrictPrefix = '';
                if (subdistrict) {
                    const sLower = subdistrict.toLowerCase();
                    if (!sLower.startsWith('kec')) {
                        subdistrictPrefix = 'Kec.';
                    }
                }
                addPart(subdistrict, subdistrictPrefix);

                let cityPrefix = '';
                if (city) {
                    const cLower = city.toLowerCase();
                    if (!cLower.startsWith('kota') && !cLower.startsWith('kab')) {
                        cityPrefix = 'Kota/Kab.';
                    }
                }
                addPart(city, cityPrefix);

                addPart(state);

                let formattedAddress = '';
                if (poiName) {
                    formattedAddress += poiName + ' - ';
                }
                formattedAddress += adminParts.join(', ');
                
                if (postcode) {
                    formattedAddress += ' ' + postcode;
                }
                
                if (!formattedAddress || formattedAddress.trim() === '-' || formattedAddress.trim() === '') {
                    formattedAddress = data.display_name;
                }
                
                if (addressArea) {
                    addressArea.value = formattedAddress;
                    
                    if (helperText) {
                        if (accuracy > 100) {
                            helperText.innerHTML = t('co.note.approx').replace('{n}', Math.round(accuracy));
                        } else {
                            helperText.innerHTML = t('co.note.gps');
                        }
                    }
                    addressArea.dispatchEvent(new Event('input'));
                }
                
                // Coba cocokkan kota untuk otomatisasi ongkir
                const citySelect = document.getElementById('shipping-city');
                const currentSelection = citySelect ? citySelect.value : '';
                const cityLower = (city || addr.state || '').toLowerCase();
                const matchedCity = matchShippingCity(cityLower, currentSelection);
                
                // Auto-fill provinsi & kode pos
                const stateName = addr.state || addr.province || '';
                const matchedProvince = matchProvince(stateName);
                const provSelect = document.getElementById('customer-province');
                if (citySelect) {
                    if (matchedCity) {
                        const prov = SHIPPING_CITY_PROVINCE[matchedCity] || matchedProvince;
                        if (provSelect && prov) provSelect.value = prov;
                        populateShippingCities(prov, matchedCity);
                        citySelect.classList.add('touched');
                    } else {
                        if (provSelect && matchedProvince) { provSelect.value = matchedProvince; populateShippingCities(matchedProvince, ''); }
                        showAlertModal(t('co.geo.outarea'), { tone: "info" });
                    }
                    citySelect.dispatchEvent(new Event('change'));
                }
                const postalInput = document.getElementById('customer-postal-code');
                if (postalInput && postcode) {
                    postalInput.value = postcode;
                }
            } else {
                showAlertModal("Alamat tidak ditemukan untuk koordinat ini.", { tone: "danger" });
            }
        } catch (error) {
            console.error(error);
            showAlertModal(t('co.geo.autoaddrfail'), { tone: "danger" });
        } finally {
            btn.disabled = false;
            btn.innerHTML = originalText;
        }
    }, (error) => {
        console.error(error);
        btn.disabled = false;
        btn.innerHTML = originalText;
        let msg = t('co.geo.noloc');
        if (error.code === error.PERMISSION_DENIED) {
            msg = t('co.geo.denied');
        }
        showAlertModal(msg, { tone: "danger" });
    }, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    });
};

// TOMBOL 2: Buka Modal Peta Interaktif & Geser Pin
window.detectUserLocationMap = () => {
    const btn = document.getElementById('btn-open-map');
    
    if (!navigator.geolocation) {
        showAlertModal("Fitur Geolokasi tidak didukung oleh browser Anda.", { tone: "info" });
        return;
    }
    
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Mendeteksi...';
    
    navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const accuracy = position.coords.accuracy;
        
        btn.disabled = false;
        btn.innerHTML = originalText;
        
        // Tampilkan modal peta
        const modal = document.getElementById('map-modal');
        if (modal) {
            modalOpenTime = Date.now(); // Catat waktu modal dibuka untuk pengaman klik-tembus
            modal.style.display = 'flex';
        }
        
        // Inisialisasi Peta Leaflet
        setTimeout(() => {
            initLeafletMap(lat, lon, accuracy);
        }, 150);
        
    }, (error) => {
        console.error(error);
        btn.disabled = false;
        btn.innerHTML = originalText;
        
         showAlertModal(t('co.geo.gpsfail'), { tone: "danger" });
        
        // Buka modal peta dengan pusat default Jakarta
        const modal = document.getElementById('map-modal');
        if (modal) {
            modalOpenTime = Date.now();
            modal.style.display = 'flex';
        }
        setTimeout(() => {
            initLeafletMap(-6.2088, 106.8456, 1000);
        }, 150);
    }, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    });
};

// Smart Link Prefetching for Instant Navigation
function initLinkPrefetching() {
    const prefetched = new Set();
    const prefetchLink = (href) => {
        if (!href || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('http') || prefetched.has(href)) return;
        prefetched.add(href);
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = href;
        document.head.appendChild(link);
    };

    document.querySelectorAll('a[href]').forEach(a => {
        const href = a.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('javascript:') && !href.startsWith('http')) {
            a.addEventListener('mouseenter', () => prefetchLink(href), { passive: true, once: true });
            a.addEventListener('touchstart', () => prefetchLink(href), { passive: true, once: true });
        }
    });
}

// Statistik kunjungan per halaman (tabel page_views) — gagal diam-diam, tak boleh merusak halaman
function trackPageView(sb, pageName) {
    try {
        if (!sb || !pageName) return;
        sb.rpc('bump_page_view', { p: pageName }).then(() => {}, () => {});
    } catch (e) { /* abaikan */ }
}

/** MOBILE DRAWER MENU (di-inject, tiru contoh: section Jelajahi / Pesanan & Akun) */
function buildMobileMenu(currentName) {
    const I = {
        home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
        info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
        book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
        coffee: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
        dripper: '<path d="M3 3h18l-6 9v8h-6v-8z"/><line x1="12" y1="14" x2="12" y2="17"/>',
        mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
        package: '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
        user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
        arrow: '<polyline points="9 18 15 12 9 6"/>',
        close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
    };
    const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
    const item = (href, ico, label, key, opts = {}) => {
        const page = (href.split('?')[0].split('#')[0].split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
        const active = page === currentName ? ' active' : '';
        const badge = opts.badge ? '<span class="mm-badge" id="mm-cart-badge">0</span>' : '';
        const arrow = opts.arrow ? `<span class="mm-arrow">${svg(I.arrow)}</span>` : '';
        const i18n = key ? ` data-i18n="${key}"` : '';
        return `<a href="${href}" class="mm-item${active}"><span class="mm-ico">${svg(I[ico])}</span><span class="mm-label"${i18n}>${label}</span>${badge}${arrow}</a>`;
    };
    const drawer = document.createElement('aside');
    drawer.id = 'mm-drawer';
    drawer.className = 'mm-drawer';
    drawer.innerHTML = `
        <div class="mm-head">
            <div class="mm-logo"><span>KG</span><div class="mm-logo-sub">Kreasi Guna</div></div>
            <button class="mm-close" aria-label="Tutup menu">${svg(I.close)}</button>
        </div>
        <nav class="mm-nav">
            <p class="mm-section-title">Jelajahi</p>
            ${item('index.html', 'home', 'Beranda', 'nav.home')}
            ${item('about.html', 'info', 'Tentang Kami', 'nav.about')}
            ${item('history.html', 'book', 'Sejarah Kami', 'nav.history')}
            ${item('products.html', 'coffee', 'Produk', 'nav.products')}
            ${item('brew.html', 'dripper', 'Panduan Brew', 'nav.brew')}
            ${item('contact.html', 'mail', 'Kontak', 'nav.contact')}
            <p class="mm-section-title">Pesanan &amp; Akun</p>
            ${item('track.html', 'package', 'Lacak', 'nav.track', { arrow: true })}
            ${item('account.html', 'user', 'Akun Saya', 'auth.account', { arrow: true })}
            ${item('cart.html', 'cart', 'Keranjang', 'nav.cart', { badge: true, arrow: true })}
        </nav>`;
    document.body.appendChild(drawer);
    return drawer;
}

/** INITIALIZE */
document.addEventListener('DOMContentLoaded', async () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const getPageName = (path) => {
        if (!path) return 'index';
        let clean = path.split('/').pop().split('?')[0].split('#')[0];
        if (clean.endsWith('.html')) clean = clean.slice(0, -5);
        return (!clean || clean === '') ? 'index' : clean;
    };
    const currentName = getPageName(window.location.pathname);

    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(link => {
            const linkName = getPageName(link.getAttribute('href'));
            link.classList.toggle('active', linkName === currentName);
        });
    }

    initLanguageToggle();

    if (menuToggle) {
        const mmDrawer = buildMobileMenu(currentName);
        const setMenu = (open) => {
            menuToggle.classList.toggle('active', open);
            mmDrawer.classList.toggle('active', open);
            document.body.classList.toggle('menu-open', open);
        };
        menuToggle.addEventListener('click', () => setMenu(!mmDrawer.classList.contains('active')));
        mmDrawer.querySelector('.mm-close').addEventListener('click', () => setMenu(false));
        mmDrawer.querySelectorAll('.mm-item').forEach(a => a.addEventListener('click', () => setMenu(false)));
        updateCartBadge();
    }

    // Terapkan bahasa tersimpan SETELAH drawer & elemen dinamis lain terpasang
    applyLang(getSavedLang());

    // Initialize EmailJS globally if loaded
    if (typeof emailjs !== 'undefined') {
        emailjs.init({
            publicKey: window.ENV?.EMAILJS_PUBLIC_KEY || "[REDACTED_EMAILJS_PUBLIC_KEY]"
        });
    }

    // Initialize Auth UI
    updateAuthUI();

    // Smart Link Prefetching for Instant Navigation
    initLinkPrefetching();

    try {
        cart = JSON.parse(localStorage.getItem(getCartStorageKey()) || '{}');
    } catch (e) {
        console.warn("Gagal membaca coffee_cart dari localStorage:", e);
        cart = {};
    }
    ensureCartHoverPreview();
    updateCartBadge();

    const path = window.location.pathname;
    let page = path.split("/").pop();
    if (page.endsWith('.html')) {
        page = page.slice(0, -5);
    }

    // Only fetch products on pages that actually need them
    const sb = initSupabase();

    // Catat kunjungan halaman untuk statistik admin (kecuali halaman admin sendiri)
    const trackName = !page ? 'index' : page;
    if (trackName !== 'admin') trackPageView(sb, trackName);

    const needsProducts = ['index', '', 'products', 'admin', 'checkout'].includes(page);
    if (needsProducts && sb) {
        fetchProducts().then(() => {
            if (page === 'index' || page === '') {
                renderFeaturedProducts();
            }
            if (page === 'checkout') {
                renderCart();
                window.handleShippingUpdate();
            }
        });
    }

    if (page === 'index' || page === '') { 
        renderStandAnnouncement(); 
        renderTestimonials();
    }
    else if (page === 'track') {
        if (typeof window.renderRecentOrdersTrack === 'function') {
            window.renderRecentOrdersTrack();
        }
        const urlParams = new URLSearchParams(window.location.search);
        const idFromUrl = urlParams.get('id');
        const tokenFromUrl = urlParams.get('token');
        if (tokenFromUrl) {
            const searchCard = document.querySelector('.tk-search-card');
            if (searchCard) searchCard.classList.add('hidden');
            const heroNote = document.querySelector('.tk-hero p');
            if (heroNote) heroNote.textContent = 'Menampilkan pesanan dari tautan lacak Anda.';
            setTimeout(() => { if (typeof handleTrackOrder === 'function') handleTrackOrder(); }, 500);
        } else if (idFromUrl) {
            const input = document.getElementById('track-id-input');
            if (input) {
                input.value = idFromUrl;
                setTimeout(() => { if (typeof handleTrackOrder === 'function') handleTrackOrder(); }, 500);
            }
        }
    }
    else if (page === 'products') { initShop(); renderCart(); }
    else if (page === 'product') { fetchProducts().then(() => { renderProductDetail(); renderCart(); }); }
    else if (page === 'cart') {
        initContinueShopping();
        const needsProducts = true;
        if (needsProducts && sb) {
            fetchProducts().then(() => { renderCart(); });
        } else {
            renderCart();
        }
    }
    else if (page === 'checkout') { 
        loadFormData();

        const provSelect = document.getElementById('customer-province');
        const citySelect = document.getElementById('shipping-city');
        // Sinkronkan provinsi<->kota; data tersimpan versi lama bisa mismatch.
        if (provSelect && citySelect) {
            const savedCity = citySelect.value;
            const prov = (savedCity && SHIPPING_CITY_PROVINCE[savedCity]) ? SHIPPING_CITY_PROVINCE[savedCity] : provSelect.value;
            populateShippingCities(prov, savedCity);
        }
        window.handleShippingUpdate();

        if (typeof window.checkAutofillProfile === 'function') {
            window.checkAutofillProfile();
        }
        if (typeof window.renderAddressBook === 'function') {
            window.renderAddressBook();
        }
        
        FORM_FIELDS.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', saveFormData);
                el.addEventListener('change', saveFormData);
            }
        });

        // Validasi inline: merah muncul setelah blur / submit (bukan sambil ketik).
        checkoutValidationEntries().forEach(({ el, validator }) => initInlineValidation(el, validator));

        if (provSelect) {
            provSelect.addEventListener('change', () => {
                provSelect.classList.add('touched');
                populateShippingCities(provSelect.value, '');
                window.handleShippingUpdate();
            });
        }
        if (citySelect) {
            citySelect.addEventListener('change', (e) => {
                e.target.classList.add('touched');
                const prov = SHIPPING_CITY_PROVINCE[citySelect.value];
                if (prov && provSelect) provSelect.value = prov;
                window.handleShippingUpdate();
            });
        }

        // Nomor WhatsApp: hanya digit, maks 12, buang awalan 62 agar tidak jadi +62 ganda.
        const phoneEl = document.getElementById('customer-phone');
        if (phoneEl) {
            phoneEl.addEventListener('input', () => {
                let digits = phoneEl.value.replace(/\D/g, '').slice(0, 12);
                if (digits.startsWith('62') && digits.length > 2) digits = '0' + digits.slice(2);
                if (phoneEl.value !== digits) phoneEl.value = digits;
            });
        }

        // Alamat: counter batas atas.
        const addrEl = document.getElementById('customer-address');
        const addrCount = document.getElementById('address-count');
        if (addrEl && addrCount) {
            const updAddrCount = () => { addrCount.textContent = `${addrEl.value.length}/300`; };
            addrEl.addEventListener('input', updAddrCount);
            updAddrCount();
        }

        initNameAutoCapitalize(document.getElementById('customer-name'));

        const serviceSelect = document.getElementById('delivery-service');
        if (serviceSelect) {
            serviceSelect.addEventListener('change', (e) => {
                serviceSelect.classList.add('touched');
                window.handleShippingUpdate();
            });
        }
        
        document.getElementById('payment-method')?.addEventListener('change', window.updatePaymentDisplay);
    }

    /* Dropdown kustom untuk checkout: native <select> dijaga sebagai sumber nilai
       (tersembunyi), UI .acc-sel dibangun di atasnya agar tampak bundar/kustom
       bukan dropdown bawaan browser. */
    (function initCheckoutCustomSelects() {
        const IDs = ['customer-province', 'shipping-city', 'delivery-service', 'payment-method',
            'contact-purpose', 'stand-status'];

        function syncSel(wrap) {
            const select = wrap.querySelector('select');
            if (!select) return;
            const btn = wrap.querySelector('.acc-sel-btn');
            if (btn) btn.disabled = select.disabled;
            const btnVal = wrap.querySelector('.acc-sel-val');
            const selOpt = select.options[select.selectedIndex] || null;
            if (!select.value || select.selectedIndex < 0 || !selOpt || selOpt.disabled || selOpt.value === '') {
                btnVal.textContent = selOpt ? selOpt.text : (wrap.dataset.placeholder || 'Pilih...');
                btnVal.classList.add('placeholder');
            } else {
                btnVal.textContent = selOpt.text;
                btnVal.classList.remove('placeholder');
            }
            wrap.querySelectorAll('.acc-sel-opt').forEach(li => {
                const o = select.options[+li.dataset.idx];
                if (!o) return;
                const on = o.value === select.value && !o.disabled;
                li.classList.toggle('active', on);
                li.querySelector('.acc-sel-check').classList.toggle('hidden', !on);
            });
        }

        function buildMenu(wrap, select) {
            const menu = wrap.querySelector('.acc-sel-menu');
            menu.innerHTML = '';
            Array.from(select.options).forEach((o, idx) => {
                const on = o.value === select.value && !o.disabled;
                const li = document.createElement('li');
                li.className = 'acc-sel-opt' + (on ? ' active' : '');
                li.dataset.idx = idx;
                li.role = 'option';
                if (o.disabled) li.setAttribute('aria-disabled', 'true');
                li.innerHTML = `<span>${o.text}</span>
                    <svg class="acc-sel-check${on ? '' : ' hidden'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
                li.addEventListener('click', () => {
                    if (o.disabled) return;
                    const prev = select.value;
                    select.value = o.value;
                    if (select.value !== prev) select.dispatchEvent(new Event('change', { bubbles: true }));
                    wrap.querySelector('.acc-sel-btn').focus();
                });
                menu.appendChild(li);
            });
            syncSel(wrap);
        }

        IDs.forEach(id => {
            const select = document.getElementById(id);
            if (!select || select.closest('.acc-sel')) return;
            const wrap = document.createElement('div');
            wrap.className = 'acc-sel checkout-sel';
            select.parentNode.insertBefore(wrap, select);
            wrap.appendChild(select);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'acc-sel-btn';
            btn.setAttribute('aria-haspopup', 'listbox');
            btn.innerHTML = `<span class="acc-sel-val placeholder"></span>
                <svg class="acc-sel-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
            const menu = document.createElement('ul');
            menu.className = 'acc-sel-menu';
            menu.setAttribute('role', 'listbox');
            wrap.appendChild(btn);
            wrap.appendChild(menu);

            const close = () => { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
            const toggle = () => {
                if (select.disabled) return;
                if (wrap.classList.contains('open')) { close(); return; }
                // Buka dropdown lain → tutup semua dropdown checkout yang sedang terbuka.
                document.querySelectorAll('.checkout-sel.open').forEach(w => {
                    w.classList.remove('open');
                    const b = w.querySelector('.acc-sel-btn');
                    if (b) b.setAttribute('aria-expanded', 'false');
                });
                wrap.classList.add('open');
                buildMenu(wrap, select);
                syncSel(wrap);
                btn.setAttribute('aria-expanded', 'true');
                btn.focus();
            };
            btn.addEventListener('click', toggle);
            btn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
                if (e.key === 'Escape') close();
            });
            select.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;opacity:0';
            wrap.classList.add('enhanced');
            syncSel(wrap);

            const protoDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
            Object.defineProperty(select, 'value', {
                configurable: true,
                get() { return protoDesc.get.call(this); },
                set(v) { protoDesc.set.call(this, v); syncSel(wrap); }
            });

            const mo = new MutationObserver(() => { buildMenu(wrap, select); syncSel(wrap); });
            mo.observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.checkout-sel')) {
                document.querySelectorAll('.checkout-sel.open').forEach(w => {
                    w.classList.remove('open');
                    const btn = w.querySelector('.acc-sel-btn');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
            });
        }

        });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.checkout-sel.open').forEach(w => w.classList.remove('open')); });
    })();

    /* Hapus highlight alamat tersimpan saat user mengedit form checkout secara manual. */
    (function initClearBookSelectionOnEdit() {
        const form = document.getElementById('checkout-form');
        if (!form) return;
        const clear = () => {
            if (window._selectedBookIdx === -1) return;
            window._selectedBookIdx = -1;
            document.querySelectorAll('#address-book-list .address-book-item.selected').forEach(el => el.classList.remove('selected'));
        };
        form.addEventListener('input', clear);
        form.addEventListener('change', clear);
    })();
    if (page === 'about') { renderTestimonials(); }
    else if (page === 'brew') { getCoffeeNews(); initStars(); }
    else if (page === 'contact') {
        // Inisialisasi EmailJS jika ada
        if (typeof emailjs !== 'undefined') {
            emailjs.init({
                publicKey: window.ENV?.EMAILJS_PUBLIC_KEY || "[REDACTED_EMAILJS_PUBLIC_KEY]"
            });
        }

        const cf = document.getElementById('contact-form');
        const btnSubmit = document.getElementById('btn-submit-contact');
        const btnWhatsapp = document.getElementById('btn-whatsapp-contact');

        const validateContactForm = () => {
            const base = validateFormFields([
                { el: document.getElementById('contact-name'), validator: FORM_VALIDATORS.name },
                { el: document.getElementById('contact-email'), validator: FORM_VALIDATORS.emailLoose },
                { el: document.getElementById('contact-whatsapp'), validator: FORM_VALIDATORS.phone },
                { el: document.getElementById('contact-message'), validator: FORM_VALIDATORS.message }
            ]);
            if (!base) return false;
            const purposeSel = document.getElementById('contact-purpose');
            const custom = document.getElementById('contact-purpose-custom');
            const customGroup = document.getElementById('contact-purpose-custom-group');
            const err = customGroup.querySelector('.error-message');
            if (purposeSel.value === 'lainnya' && customGroup && !customGroup.classList.contains('hidden')) {
                if (!custom.value.trim()) {
                    customGroup.classList.add('has-error');
                    err.style.display = 'block';
                    custom.focus();
                    return false;
                }
                customGroup.classList.remove('has-error');
                err.style.display = 'none';
            }
            return true;
        };

        if (cf) {
            // Validasi inline: merah muncul setelah blur / submit.
            [
                ['contact-name', FORM_VALIDATORS.name],
                ['contact-email', FORM_VALIDATORS.emailLoose],
                ['contact-whatsapp', FORM_VALIDATORS.phone],
                ['contact-message', FORM_VALIDATORS.message]
            ].forEach(([id, v]) => initInlineValidation(document.getElementById(id), v));
            initNameAutoCapitalize(document.getElementById('contact-name'));

            const contactPhone = document.getElementById('contact-whatsapp');
            if (contactPhone) {
                contactPhone.addEventListener('input', () => {
                    let digits = contactPhone.value.replace(/\D/g, '').slice(0, 12);
                    if (digits.startsWith('62') && digits.length > 2) digits = '0' + digits.slice(2);
                    if (contactPhone.value !== digits) contactPhone.value = digits;
                });
            }

            const purposeSel = document.getElementById('contact-purpose');
            const customGroup = document.getElementById('contact-purpose-custom-group');
            const custom = document.getElementById('contact-purpose-custom');
            const toggleCustom = () => {
                if (!purposeSel || !customGroup) return;
                if (purposeSel.value === 'lainnya') {
                    customGroup.classList.remove('hidden');
                } else {
                    customGroup.classList.add('hidden');
                    customGroup.classList.remove('has-error');
                    customGroup.querySelector('.error-message').style.display = 'none';
                }
            };
            if (purposeSel && customGroup && custom) {
                purposeSel.addEventListener('change', toggleCustom);
                toggleCustom();
                custom.addEventListener('input', () => {
                    if (purposeSel.value === 'lainnya' && custom.value.trim()) {
                        customGroup.classList.remove('has-error');
                        customGroup.querySelector('.error-message').style.display = 'none';
                    }
                });
            }

            cf.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (!validateContactForm()) return;
                if (!btnSubmit) return;
                const originalText = btnSubmit.innerHTML;
                btnSubmit.disabled = true;
                btnSubmit.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Mengirim...';

                try {
                    const name = document.getElementById('contact-name').value;
                    const email = document.getElementById('contact-email').value;
                    const phone = document.getElementById('contact-whatsapp').value;
                    const purposeSel = document.getElementById('contact-purpose');
                    const purposeCustom = document.getElementById('contact-purpose-custom');
                    let purpose = purposeSel.value;
                    if (purpose === 'lainnya' && purposeCustom) purpose = purposeCustom.value.trim() || purposeSel.value;
                    const message = document.getElementById('contact-message').value;

                    const templateParams = {
                        order_id: "CONTACT_FORM_SUBMISSION",
                        name: name,
                        from_name: name,
                        phone: phone,
                        customer_email: email,
                        shipping_address: "Keperluan: " + purpose.toUpperCase(),
                        customer_note: message,
                        time: new Date().toLocaleString('id-ID'),
                        order_items: "Pesan Kontak",
                        total_amount: "-"
                    };

                    if (typeof emailjs !== 'undefined') {
                        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_ADMIN_TEMPLATE_ID, templateParams);
                        showAlertModal("Pesan Anda berhasil dikirim ke email kami! Terima kasih.", { tone: "success" });
                        cf.reset();
                        toggleCustom();
                    } else {
                        throw new Error("Sistem email sedang tidak aktif.");
                    }
                } catch (err) {
                    console.error(err);
                    showAlertModal("Gagal mengirim pesan: " + err.message, { tone: "danger" });
                } finally {
                    btnSubmit.disabled = false;
                    btnSubmit.innerHTML = originalText;
                }
            });
        }

        if (btnWhatsapp && cf) {
            btnWhatsapp.addEventListener('click', () => {
                if (!validateContactForm()) return;

                const name = document.getElementById('contact-name').value;
                const email = document.getElementById('contact-email').value;
                    const phone = document.getElementById('contact-whatsapp').value;
                    const purposeSel = document.getElementById('contact-purpose');
                    const purposeCustom = document.getElementById('contact-purpose-custom');
                    let purpose = purposeSel.value;
                    if (purpose === 'lainnya' && purposeCustom) purpose = purposeCustom.value.trim() || purposeSel.value;
                    const message = document.getElementById('contact-message').value;

                    const waText = `Halo KG Smart Drip Coffee, saya *${name}* (${email}, WA: ${phone})\n\n*Keperluan:* ${purpose.toUpperCase()}\n*Pesan:* ${message}`;
                const waUrl = `https://wa.me/6281219092900?text=${encodeURIComponent(waText)}`;
                window.open(waUrl, '_blank');
            });
        }
    }
});

window.handleEmailClick = () => {
    const email = "kreasiguna2026@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
        showAlertModal("Alamat email kreasiguna2026@gmail.com berhasil disalin ke clipboard!\nMembuka Gmail...", { tone: "success" });
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank');
    }).catch(() => {
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank');
    });
};

window.checkAutofillProfile = () => {
    const profileStr = localStorage.getItem(getProfileStorageKey());
    const banner = document.getElementById('autofill-banner');
    if (profileStr && banner) {
        banner.classList.remove('hidden');
    }
};

window.autofillShippingProfile = () => {
    const profileStr = localStorage.getItem(getProfileStorageKey());
    if (!profileStr) return;
    try {
        const p = JSON.parse(profileStr);
        applyAddressToForm(p);
        const banner = document.getElementById('autofill-banner');
        if (banner) banner.classList.add('hidden');
    } catch (e) {
        console.error("Gagal melakukan autofill:", e);
    }
};

/* Nomor telepon lokal: '08..' | '+62..' | '62..' | '8..' -> selalu '08..' */
function normalizePhoneLocal(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.startsWith('62')) d = '0' + d.slice(2);
    else if (d.startsWith('8')) d = '0' + d;
    return d;
}

/* Valid bila hasil normalisasi 9-12 digit diawali 08 */
function isValidPhoneLocal(raw) {
    return /^08\d{7,10}$/.test(normalizePhoneLocal(raw));
}

/* Email ketat: hanya @gmail.com (tolak suffix aneh seperti .comwdfsf) */
function isValidEmailStrict(raw) {
    const e = String(raw || '').trim().toLowerCase();
    return /^[^\s@]+@gmail\.com$/.test(e);
}

/* ===== Validasi form inline (merah di bawah field, tampil setelah blur/submit) ===== */
function isValidEmailLoose(raw) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(raw || '').trim());
}

const FORM_VALIDATORS = {
    name(v) {
        const t = String(v || '').trim();
        if (!t) return tr('form.name.required');
        if (t.length < 3) return tr('form.name.min');
        if (t.length > 30) return tr('form.name.max');
        if (!/\p{L}/u.test(t)) return tr('form.name.letters');
        return '';
    },
    phone(v) {
        const t = String(v || '').trim();
        if (!t) return tr('form.phone.required');
        if (!isValidPhoneLocal(t)) return tr('form.phone.format');
        return '';
    },
    emailGmail(v) {
        const t = String(v || '').trim();
        if (!t) return tr('form.email.required');
        if (!isValidEmailStrict(t)) return tr('form.email.gmail');
        return '';
    },
    emailLoose(v) {
        const t = String(v || '').trim();
        if (!t) return tr('form.email.required');
        if (!isValidEmailLoose(t)) return tr('form.email.invalid');
        return '';
    },
    address(v) {
        const t = String(v || '').trim();
        if (t.length < 10) return tr('form.addr.min');
        if (t.length > 300) return tr('form.addr.max');
        return '';
    },
    postal(v) {
        return /^\d{5}$/.test(String(v || '').trim()) ? '' : tr('form.zip.format');
    },
    province(v) {
        return v ? '' : tr('form.prov.pick');
    },
    city(v) {
        return v ? '' : tr('form.city.pick');
    },
    kelurahan(v) {
        const t = String(v || '').trim();
        if (!t) return tr('form.kel.required');
        if (t.length < 2) return tr('form.kel.min');
        if (t.length > 80) return tr('form.kel.max');
        return '';
    },
    kecamatan(v) {
        const t = String(v || '').trim();
        if (!t) return tr('form.kec.required');
        if (t.length < 2) return tr('form.kec.min');
        if (t.length > 80) return tr('form.kec.max');
        return '';
    },
    message(v) {
        const t = String(v || '').trim();
        if (!t) return tr('form.msg.required');
        if (t.length < 10) return tr('form.msg.min');
        return '';
    }
};

/* Kapitalisasi nama per kata saat blur: "adi suherman" → "Adi Suherman". */
function titleCaseName(s) {
    return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase()
        .replace(/(^|[\s./-])(\p{L})/gu, (m, sep, ch) => sep + ch.toUpperCase());
}

function initNameAutoCapitalize(el) {
    if (!el || el._nameCap) return;
    el._nameCap = true;
    const fix = () => {
        const t = titleCaseName(el.value);
        if (t && t !== el.value) {
            el.value = t;
            el.dispatchEvent(new Event('input', { bubbles: true }));
        }
    };
    el.addEventListener('blur', fix);
    el.addEventListener('change', fix);
}

function setFieldError(el, msg) {
    if (!el) return;
    const group = el.closest('.form-group') || el.closest('.acc-field');
    if (!group) return;
    let err = group.querySelector('.error-message');
    if (msg) {
        group.classList.add('has-error');
        if (!err) {
            err = document.createElement('div');
            err.className = 'error-message';
            const anchor = group.querySelector('.acc-sel, select, textarea, input:not([type="hidden"])') || el;
            if (anchor && anchor.parentElement) anchor.parentElement.insertBefore(err, anchor.nextSibling);
            else group.appendChild(err);
        }
        err.textContent = msg;
        err.style.display = 'block';
    } else {
        group.classList.remove('has-error');
        if (err) {
            err.textContent = '';
            err.style.display = 'none';
        }
    }
}

function validateFieldNow(el, validator) {
    if (!el || typeof validator !== 'function') return true;
    const msg = validator(el.value);
    setFieldError(el, msg);
    el.dataset.touched = '1';
    return !msg;
}

function initInlineValidation(el, validator) {
    if (!el || el._inlineVal || typeof validator !== 'function') return;
    el._inlineVal = true;
    el.addEventListener('blur', () => {
        el.dataset.touched = '1';
        setFieldError(el, validator(el.value));
    });
    el.addEventListener('input', () => {
        if (el.dataset.touched) setFieldError(el, validator(el.value));
    });
    el.addEventListener('change', () => {
        if (el.dataset.touched) setFieldError(el, validator(el.value));
    });
}

/* Validate semua field; tampilkan error pertama + scroll. true = lolos. */
function validateFormFields(entries) {
    let firstBad = null;
    (entries || []).forEach(({ el, validator }) => {
        if (!el) return;
        const ok = validateFieldNow(el, validator);
        if (!ok && !firstBad) firstBad = el;
    });
    if (firstBad) {
        try {
            const focusTarget = (firstBad.tagName === 'SELECT' && firstBad.closest('.acc-sel'))
                ? firstBad.closest('.acc-sel').querySelector('.acc-sel-btn')
                : firstBad;
            focusTarget.focus({ preventScroll: true });
            firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (e) { /* ignore */ }
    }
    return !firstBad;
}

function checkoutValidationEntries() {
    return [
        { el: document.getElementById('customer-name'), validator: FORM_VALIDATORS.name },
        { el: document.getElementById('customer-phone'), validator: FORM_VALIDATORS.phone },
        { el: document.getElementById('customer-email'), validator: FORM_VALIDATORS.emailGmail },
        { el: document.getElementById('customer-province'), validator: FORM_VALIDATORS.province },
        { el: document.getElementById('shipping-city'), validator: FORM_VALIDATORS.city },
        { el: document.getElementById('customer-postal-code'), validator: FORM_VALIDATORS.postal },
        { el: document.getElementById('customer-address'), validator: FORM_VALIDATORS.address }
    ];
}

function getAddressBookKey() {
    return currentUserId ? `address_book_${currentUserId}` : 'address_book';
}

function getAddressBook() {
    try {
        return JSON.parse(localStorage.getItem(getAddressBookKey()) || '[]');
    } catch (e) {
        return [];
    }
}

function saveAddressToBook(entry, silent) {
    if (!entry || !entry.name || !entry.address) {
        if (!silent) showAlertModal('Isi nama dan alamat dulu.');
        return false;
    }
    let book = getAddressBook();
    // Pertahankan kelurahan/kecamatan lama jika entry baru (dari checkout) tidak membawanya
    const prev = book.find(b => b.email === entry.email && b.address === entry.address);
    book = book.filter(b => !(b.email === entry.email && b.address === entry.address));
    book.unshift({
        name: entry.name, phone: entry.phone || '', email: entry.email || '',
        kelurahan: entry.kelurahan || (prev ? prev.kelurahan : '') || '',
        kecamatan: entry.kecamatan || (prev ? prev.kecamatan : '') || '',
        city: entry.city || '', province: entry.province || '', postalCode: entry.postalCode || '', address: entry.address
    });
    if (book.length > 3) book = book.slice(0, 3);
    localStorage.setItem(getAddressBookKey(), JSON.stringify(book));
    if (typeof window.renderAddressBook === 'function') window.renderAddressBook();
    return true;
}

function applyAddressToForm(p) {
    if (!p) return;
    if (p.name && document.getElementById('customer-name')) document.getElementById('customer-name').value = titleCaseName(p.name);
    if (p.phone && document.getElementById('customer-phone')) document.getElementById('customer-phone').value = normalizePhoneLocal(p.phone);
    if (p.email && document.getElementById('customer-email')) document.getElementById('customer-email').value = p.email;
    if (p.city || p.province) {
        const provSelect = document.getElementById('customer-province');
        const prov = (p.city && SHIPPING_CITY_PROVINCE[p.city]) ? SHIPPING_CITY_PROVINCE[p.city] : (p.province || '');
        if (provSelect && prov) provSelect.value = prov;
        populateShippingCities(prov, p.city);
    }
    if (p.postalCode && document.getElementById('customer-postal-code')) document.getElementById('customer-postal-code').value = p.postalCode;
    if (p.address && document.getElementById('customer-address')) {
        // Sisipkan kelurahan/kecamatan ke teks alamat checkout (checkout tak punya field terpisah)
        let addr = p.address;
        const detail = [p.kelurahan ? 'Kel. ' + p.kelurahan : '', p.kecamatan ? 'Kec. ' + p.kecamatan : ''].filter(Boolean).join(', ');
        if (detail && !addr.toLowerCase().includes(String(p.kelurahan || '').toLowerCase())) {
            addr = addr + (addr.endsWith(',') ? '' : ',') + ' ' + detail;
        }
        document.getElementById('customer-address').value = addr;
    }
    if (typeof saveFormData === 'function') saveFormData();
    if (typeof window.handleShippingUpdate === 'function') window.handleShippingUpdate();
}

window.renderAddressBook = () => {
    const form = document.getElementById('checkout-form');
    if (!form) return;
    let section = document.getElementById('address-book-section');
    if (!section) {
        section = document.createElement('div');
        section.id = 'address-book-section';
        section.innerHTML = `
            <div class="address-book-title"><svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> <span data-i18n="addrbook.title">Alamat Tersimpan</span> <small data-i18n="addrbook.max">(maks. 3)</small></div>
            <div id="address-book-list"></div>
            <button type="button" class="btn-save-address" id="btn-save-address" data-i18n="addrbook.save" onclick="saveCurrentFormAddress()">+ Simpan alamat ini</button>`;
        const banner = document.getElementById('autofill-banner');
        if (banner && banner.parentElement === form) {
            form.insertBefore(section, banner);
        } else {
            form.insertBefore(section, form.firstChild);
        }
        applyLang(currentLang);
    }
    const list = document.getElementById('address-book-list');
    if (!list) return;
    const book = getAddressBook();
    if (book.length === 0) {
        list.innerHTML = '<div class="address-book-empty" data-i18n="addrbook.empty">Belum ada alamat tersimpan. Isi form lalu simpan untuk checkout lebih cepat next time.</div>';
        applyLang(currentLang);
        return;
    }
    list.innerHTML = book.map((b, i) => `
        <div class="address-book-item${window._selectedBookIdx === i ? ' selected' : ''}" data-idx="${i}">
            <button type="button" class="address-book-use" onclick="applyBookAddress(${i})">
                <strong>${b.name}</strong><span>${b.city ? shippingCityLabel(b.city) + ' — ' : ''}${b.address}</span>
            </button>
            <button type="button" class="address-book-del" onclick="deleteBookAddress(${i})" title="Hapus">×</button>
        </div>`).join('');
};

window.saveCurrentFormAddress = () => {
    const entry = {
        name: document.getElementById('customer-name')?.value.trim(),
        phone: document.getElementById('customer-phone')?.value.trim(),
        email: document.getElementById('customer-email')?.value.trim(),
        city: document.getElementById('shipping-city')?.value,
        province: document.getElementById('customer-province')?.value,
        postalCode: document.getElementById('customer-postal-code')?.value.trim(),
        address: document.getElementById('customer-address')?.value.trim()
    };
    const ok = validateFormFields([
        { el: document.getElementById('customer-name'), validator: FORM_VALIDATORS.name },
        { el: document.getElementById('customer-phone'), validator: FORM_VALIDATORS.phone },
        { el: document.getElementById('customer-address'), validator: FORM_VALIDATORS.address }
    ]);
    if (!ok) return false;
    entry.phone = normalizePhoneLocal(entry.phone);
    return saveAddressToBook(entry);
};

window.checkoutSaveAddress = (btn) => {
    if (!btn || !window.saveCurrentFormAddress()) return;
    if (btn.dataset.t) clearTimeout(Number(btn.dataset.t));
    if (!btn.dataset.label) btn.dataset.label = btn.innerHTML;
    btn.innerHTML = t('acc.saved');
    btn.style.background = 'var(--gold-premium)';
    btn.style.color = '#fff';
    btn.dataset.t = setTimeout(() => {
        btn.innerHTML = btn.dataset.label;
        btn.style.background = '';
        btn.style.color = '';
        delete btn.dataset.t;
    }, 1800);
};

window.applyBookAddress = (i) => {
    const book = getAddressBook();
    if (!book[i]) return;
    window._selectedBookIdx = i;
    applyAddressToForm(book[i]);
    document.querySelectorAll('#address-book-list .address-book-item').forEach((el, idx) => {
        el.classList.toggle('selected', idx === i);
    });
};

window.deleteBookAddress = (i) => {
    const book = getAddressBook();
    book.splice(i, 1);
    if (window._selectedBookIdx === i) window._selectedBookIdx = -1;
    else if (window._selectedBookIdx > i) window._selectedBookIdx--;
    localStorage.setItem(getAddressBookKey(), JSON.stringify(book));
    window.renderAddressBook();
};

window.renderRecentOrdersTrack = () => {
    const container = document.getElementById('recent-orders-container');
    const list = document.getElementById('recent-orders-list');
    if (!container || !list) return;

    let recentOrders = JSON.parse(localStorage.getItem(getRecentOrdersStorageKey()) || '[]');
    // Deduplicate while preserving order (first occurrence wins)
    recentOrders = [...new Set(recentOrders)];
    // Update storage with deduplicated array
    localStorage.setItem(getRecentOrdersStorageKey(), JSON.stringify(recentOrders));

    if (recentOrders.length === 0) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    list.innerHTML = recentOrders.map(id => `
        <button type="button" class="recent-order-badge" onclick="fillAndTrackOrder('${id}')" 
                style="background: white; border: 1px solid #ddd; padding: 6px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; color: var(--coffee-dark); cursor: pointer; transition: all 0.2s ease; outline: none;"
                onmouseover="this.style.borderColor='var(--gold-premium)'; this.style.backgroundColor='#fffbf2';"
                onmouseout="this.style.borderColor='#ddd'; this.style.backgroundColor='white';">
            ${id}
        </button>
    `).join('');
};

window.fillAndTrackOrder = (id) => {
    let token = null;
    try { token = localStorage.getItem('kg_track_token_' + id); } catch (e) { /* penyimpanan privat */ }
    if (token) {
        window.location.href = 'track.html?token=' + encodeURIComponent(token);
        return;
    }
    const input = document.getElementById('track-id-input');
    if (input) {
        input.value = id;
        if (typeof handleTrackOrder === 'function') handleTrackOrder();
    }
};

window.hideTrackResult = () => {
    const r = document.getElementById('track-result');
    if (r) r.classList.add('hidden');
};

// Timeline 4 langkah (Dibuat → Diproses → Dikirim → Selesai): cur = indeks langkah
// aktif (0-based). PENDING→0 (Dibuat), CONFIRMED/PAID→1 (Diproses), SHIPPED→2 (Dikirim),
// DELIVERED/COMPLETED→3 (Selesai).
function setTrackTimeline(status) {
    const s = String(status || 'PENDING').toUpperCase();
    const map = { 'PENDING': 0, 'CONFIRMED': 1, 'PAID': 1, 'SHIPPED': 2, 'DELIVERED': 3, 'COMPLETED': 3 };
    const cancelled = s === 'CANCELLED';
    const cur = cancelled ? -1 : (map[s] !== undefined ? map[s] : 0);
    for (let i = 0; i < 4; i++) {
        const el = document.getElementById('tl-' + (i + 1));
        if (!el) continue;
        el.classList.remove('done', 'current');
        if (cancelled) continue;
        if (i < cur) el.classList.add('done');
        else if (i === cur) el.classList.add('current');
    }
    const bar = document.getElementById('tl-bar');
    if (bar) bar.style.width = cancelled ? '0%' : (cur * 25) + '%';
}

const TRACK_STATUS_LABELS = {
    'PENDING': 'Menunggu Pembayaran',
    'CONFIRMED': 'Diproses',
    'PAID': 'Diproses',
    'SHIPPED': 'Dikirim',
    'DELIVERED': 'Selesai',
    'COMPLETED': 'Selesai',
    'CANCELLED': 'Dibatalkan'
};

window.handleTrackOrder = async () => {
    const input = document.getElementById('track-id-input');
    const trackResult = document.getElementById('track-result');
    const trackError = document.getElementById('track-error');
    const trackBtn = document.getElementById('track-btn');
    const trackBtnText = document.getElementById('track-btn-text');

    const token = new URLSearchParams(window.location.search).get('token');
    if (!token && (!input || !input.value.trim())) {
        showConfirmModal({
            alertMode: true,
            title: t('track.err.idfill.t'),
            message: t('track.err.idfill.p'),
            yesLabel: t('common.ok')
        });
        return;
    }

    const orderId = input ? input.value.trim() : '';

    if (trackResult) trackResult.classList.add('hidden');
    if (trackError) trackError.classList.add('hidden');
    if (trackBtn) trackBtn.disabled = true;
    if (trackBtnText) trackBtnText.innerText = t('track.btn.search');

    try {
        const sb = initSupabase();
        if (!sb) throw new Error('Database tidak tersedia');

        let data = null;
        if (token) {
            const r = await sb.rpc('track_order_by_token', { p_token: token });
            if (r.error) throw r.error;
            data = (r.data && r.data[0]) || null;
            if (!data) {
                showConfirmModal({
                    alertMode: true,
                    icon: 'lock',
                    title: t('track.err.token.t'),
                    message: t('track.err.token.p'),
                    yesLabel: t('common.ok')
                });
                return;
            }
        } else {
            const { data: { session } } = await sb.auth.getSession();
            if (!session) {
                showConfirmModal({
                    alertMode: true,
                    icon: 'lock',
                    title: t('track.err.login.t'),
                    message: t('track.err.login.p'),
                    yesLabel: t('common.ok')
                });
                return;
            }

            const q = await sb
                .from('orders')
                .select('*')
                .eq('order_id', orderId)
                .single();

            if (q.error && q.error.code !== 'PGRST116') throw q.error;
            data = q.data;
            if (!data) {
                showConfirmModal({
                    alertMode: true,
                    icon: 'lock',
                    title: t('track.err.token.t'),
                    message: t('track.err.denied.p'),
                    yesLabel: t('common.ok')
                });
                return;
            }
        }

        window._trackOrderData = data;
        window._trackItemsRaw = data.items;
        window._trackSubtotal = data.subtotal || null;
        window._trackShipping = data.shipping_fee || null;
        window._trackBuyerNote = data.note || null;

        const $ = (id) => document.getElementById(id);
        const rawStatus = String(data.status || 'PENDING').toUpperCase();

        $('res-id').innerText = data.order_id;

        const createdDate = data.created_at ? new Date(data.created_at) : null;
        const dateStr = createdDate && !isNaN(createdDate)
            ? createdDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + createdDate.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
            : '-';
        $('res-date').innerText = dateStr;
        $('tl-d1').innerText = dateStr;

        const statusEl = $('res-status');
        statusEl.innerText = t('track.status.' + rawStatus) !== ('track.status.' + rawStatus)
            ? t('track.status.' + rawStatus)
            : (TRACK_STATUS_LABELS[rawStatus] || rawStatus);
        statusEl.className = 'status-badge ' + rawStatus.toLowerCase();

        $('res-method').innerText = data.payment_method || '-';
        $('res-delivery').innerText = data.delivery_method || '-';
        $('res-total').innerText = rp(data.total_amount);

        $('res-name').innerText = data.customer_name || '-';
        $('res-phone').innerText = data.customer_phone || '-';
        $('res-address').innerText = data.address || '-';

        setTrackTimeline(rawStatus);

        const items = parseTrackItems(data.items);
        const canRate = (rawStatus === 'COMPLETED' || rawStatus === 'SHIPPED' || rawStatus === 'DELIVERED');
        const renderItem = (it, idx) => `
            <div class="tk-item">
                <img src="${it.img || 'Images/My Product.png'}" alt="" onerror="this.src='Images/My Product.png'" loading="lazy">
                <div class="tk-item-info">
                    <strong>${escReceipt(it.name)}</strong>
                    <span>Rp ${parseInt(it.price || 0).toLocaleString('id-ID')} &times; ${it.qty}</span>
                </div>
                <div class="tk-item-side">
                    ${canRate ? `<button class="tk-rate-btn" data-rate-item="${idx}" onclick="rateTrackItem(${idx}, this)">${t('track.rate')}</button>` : ''}
                    <span class="tk-item-sub">Rp ${parseInt(it.subtotal || 0).toLocaleString('id-ID')}</span>
                </div>
            </div>
        `;
        const itemsHtml = items.map(renderItem).join('');
        $('res-items-list').innerHTML = itemsHtml || `<p style="color:#999;font-size:0.9rem;">${t('track.noitems')}</p>`;
        if (canRate) markRatedOrderButtons(data.order_id, data.items, $('res-items-list'));

        const ship = rp(data.shipping_fee);
        $('res-summary').innerHTML = `
            <div class="tk-summary-row"><span>${t('cart.subtotal')}</span><span>${rp(data.subtotal)}</span></div>
            <div class="tk-summary-row"><span>${t('checkout.shipfee')}</span><span>${ship}</span></div>
            <div class="tk-summary-row grand"><span>${t('cart.total')}</span><span>${rp(data.total_amount)}</span></div>
        `;

        // Thumbnail produk: cari gambar dari katalog berdasar nama item pertama
        let thumb = '';
        try {
            if ((!DYNAMIC_PRODUCTS || DYNAMIC_PRODUCTS.length === 0) && typeof fetchProducts === 'function') {
                await fetchProducts();
            }
            const firstName = (items[0] && items[0].name || '').toLowerCase();
            const prod = (DYNAMIC_PRODUCTS || []).find(p => String(p.name).toLowerCase() === firstName);
            if (prod && prod.image_url) thumb = prod.image_url;
            // Sisipkan img ke item agar konsisten
            items.forEach(it => {
                const p = (DYNAMIC_PRODUCTS || []).find(x => String(x.name).toLowerCase() === String(it.name).toLowerCase());
                if (p && p.image_url) it.img = p.image_url;
            });
            if (thumb) {
                $('res-items-list').innerHTML = items.map(renderItem).join('');
                if (canRate) markRatedOrderButtons(data.order_id, data.items, $('res-items-list'));
            }
        } catch (e) { /* katalog gagal: thumbnail default */ }
        $('res-thumb').src = thumb || 'Images/My Product.png';

        const receiptEl = $('res-receipt');
        const receiptSection = $('res-receipt-section');
        if (data.receipt_url) {
            receiptEl.src = data.receipt_url;
            receiptSection.classList.remove('hidden');
        } else {
            receiptSection.classList.add('hidden');
        }

        const noteKey = 'track.note.' + rawStatus;
        $('res-note').innerText = t(noteKey) !== noteKey ? t(noteKey) : (t('track.note.unknown') + rawStatus);

        trackResult.classList.remove('hidden');
        trackResult.scrollIntoView({ behavior: 'smooth', block: 'start' });

    } catch (err) {
        console.error('Track order error:', err);
        if (trackError) trackError.classList.remove('hidden');
    } finally {
        if (trackBtn) trackBtn.disabled = false;
        if (trackBtnText) trackBtnText.innerText = t('track.btn');
    }
};

window.openProductModal = (product) => {
    const modal = document.getElementById('product-detail-modal');
    if (!modal) return;
    
    const imagePath = product.image_url && product.image_url.trim() !== '' ? product.image_url : 'Images/My Product.png';
    const desc = product.description || t('prod.nodesc');
    const out = product.stock <= 0;
    
    document.getElementById('modal-product-img').src = imagePath;
    document.getElementById('modal-product-img').onerror = function() { this.src = 'Images/My Product.png'; };
    document.getElementById('modal-product-name').innerText = product.name;
    document.getElementById('modal-product-price').innerText = 'Rp ' + parseInt(product.price).toLocaleString('id-ID');
    document.getElementById('modal-product-stock').innerText = out ? t('prod.soldout') : t('prod.stock').replace('{n}', product.stock);
    document.getElementById('modal-product-desc').innerText = desc;
    const revBox = document.getElementById('modal-product-reviews');
    if (revBox) {
        const e = PRODUCT_RATINGS && PRODUCT_RATINGS[product.id];
        if (e && e.count) {
            const avg = (e.total / e.count).toFixed(1);
            const rounded = Math.min(5, Math.round(e.total / e.count));
            const shown = (e.all || []).slice(0, 3);
            const seeAll = e.count > 3
                ? `<button type="button" class="pm-see-all" onclick="openReviewsAllModal('${product.id}')">${t('prod.seeall').replace('{n}', e.count)}</button>`
                : '';
            revBox.innerHTML = `<h4><span>${t('prod.reviews')}</span><span class="pm-avg"><span class="pm-stars">${'★'.repeat(rounded)}${'☆'.repeat(5 - rounded)}</span> (${avg} · ${e.count})</span></h4>` +
                shown.map(s => {
                    const r = Math.max(0, Math.min(5, Number(s.rating) || 0));
                    return `<div class="pm-review"><div class="pm-rhead"><span class="pm-name">${s.is_anonymous ? maskAnonymousName(s.customer_name) : (s.customer_name || 'Anonymous')}</span><span class="pm-stars">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</span></div><span class="pm-msg">${s.message || ''}</span></div>`;
                }).join('') + seeAll;
        } else {
            revBox.innerHTML = `<h4>${t('prod.reviews')}</h4><p class="pm-empty">${t('prod.empty')}</p>`;
        }
    }
    
    const addToCartBtn = document.getElementById('modal-add-to-cart');
    addToCartBtn.setAttribute('data-i18n', out ? 'prod.soldout' : 'prod.add');
    if (out) {
        addToCartBtn.disabled = true;
        addToCartBtn.innerText = t('prod.soldout');
        addToCartBtn.style.opacity = '0.5';
        addToCartBtn.style.cursor = 'not-allowed';
    } else {
        addToCartBtn.disabled = false;
        addToCartBtn.innerText = t('prod.add');
        addToCartBtn.style.opacity = '1';
        addToCartBtn.style.cursor = 'pointer';
        addToCartBtn.onclick = function() { addToCart(product.id); closeProductModal(); };
    }
    
    modal.classList.remove('hidden');
    modalOpenTime = Date.now();
};

window.closeProductModal = () => {
    const modal = document.getElementById('product-detail-modal');
    if (modal) modal.classList.add('hidden');
};

function injectProductModal() {
    if (document.getElementById('product-detail-modal')) return;
    
    const modalHTML = `
    <div id="product-detail-modal" class="product-modal-backdrop hidden" onclick="if (Date.now() - modalOpenTime > 300 && event.target === this) closeProductModal()">
        <div class="product-modal-container" onclick="event.stopPropagation()">
            <button class="product-modal-close-btn" onclick="closeProductModal()" title="Close">&times;</button>
            <div class="product-modal-content">
                <div class="product-modal-image">
                    <img id="modal-product-img" src="" alt="Product Image" onerror="this.src='Images/My Product.png'">
                </div>
                <div class="product-modal-details">
                    <h2 id="modal-product-name"></h2>
                    <div class="product-modal-price" id="modal-product-price"></div>
                    <div class="product-modal-stock" id="modal-product-stock"></div>
                    <div class="product-modal-description">
                        <h4 data-i18n="prod.desc">Deskripsi</h4>
                        <p id="modal-product-desc"></p>
                    </div>
                    <div class="product-modal-reviews" id="modal-product-reviews"></div>
                    <button class="btn-primary w-100" id="modal-add-to-cart" data-i18n="prod.add">Tambah ke Keranjang</button>
                </div>
            </div>
        </div>
    </div>`;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    // Modal disuntik setelah applyLang awal berjalan — terapkan bahasa sekarang
    applyLang(currentLang);
}

document.addEventListener('DOMContentLoaded', injectProductModal);

function reviewDateStr(iso) {
    if (!iso) return '';
    try {
        return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return ''; }
}

function injectReviewsAllModal() {
    const html = `
    <div id="reviews-all-modal" class="product-modal-backdrop reviews-all-backdrop hidden" onclick="if (event.target === this) closeReviewsAllModal()">
        <div class="reviews-all-container" onclick="event.stopPropagation()">
            <button class="product-modal-close-btn" onclick="closeReviewsAllModal()" title="Tutup">&times;</button>
            <div class="reviews-all-head">
                <h3 data-i18n="prod.reviews">Ulasan Pembeli</h3>
                <div class="reviews-all-summary" id="reviews-all-summary"></div>
            </div>
            <div class="reviews-all-list" id="reviews-all-list"></div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
    applyLang(currentLang);
}

document.addEventListener('DOMContentLoaded', injectReviewsAllModal);

window.openReviewsAllModal = (productId) => {
    const modal = document.getElementById('reviews-all-modal');
    const list = document.getElementById('reviews-all-list');
    const summary = document.getElementById('reviews-all-summary');
    if (!modal || !list) return;
    const e = PRODUCT_RATINGS && PRODUCT_RATINGS[productId];
    const all = (e && e.all) || [];
    if (e && e.count) {
        const avg = (e.total / e.count).toFixed(1);
        const rounded = Math.min(5, Math.round(e.total / e.count));
        summary.innerHTML = `<span class="pm-stars">${'★'.repeat(rounded)}${'☆'.repeat(5 - rounded)}</span> (${avg} · ${e.count} ${t('prod.reviews')})`;
    } else {
        summary.innerHTML = '';
    }
    if (!all.length) {
        list.innerHTML = `<p class="pm-empty">${t('prod.empty2')}</p>`;
    } else {
        list.innerHTML = all.map(s => {
            const r = Math.max(0, Math.min(5, Number(s.rating) || 0));
            const date = reviewDateStr(s.created_at);
            const photos = String(s.photos || '').split(',')
                .map(u => u.trim())
                .filter(u => /^https?:\/\//i.test(u))
                .map(u => `<img class="ra-photo" src="${u}" alt="Foto ulasan" loading="lazy" onclick="window.open(this.src, '_blank')">`)
                .join('');
            return `<div class="ra-item">
                <div class="ra-head">
                    <span class="ra-name">${s.is_anonymous ? maskAnonymousName(s.customer_name) : (s.customer_name || 'Anonymous')}</span>
                    <span class="pm-stars">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</span>
                    ${date ? `<span class="ra-date">${date}</span>` : ''}
                </div>
                ${s.message ? `<span class="ra-msg">${s.message}</span>` : ''}
                ${photos ? `<div class="ra-photos">${photos}</div>` : ''}
            </div>`;
        }).join('');
    }
    modal.classList.remove('hidden');
    list.scrollTop = 0;
};

window.closeReviewsAllModal = () => {
    const modal = document.getElementById('reviews-all-modal');
    if (modal) modal.classList.add('hidden');
};

/* ===== Halaman Detail Produk (product.html?id=...) ===== */
let pdQty = 1;

window.renderProductDetail = async () => {
    const grid = document.getElementById('pd-grid');
    if (!grid) return;
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (!id) {
        grid.innerHTML = `<div class="pd-notfound"><p>${t('pd.notfound')}</p><a href="products.html" class="btn-primary">${t('pd.back')}</a></div>`;
        return;
    }
    const products = await fetchProducts();
    const p = products.find(x => String(x.id) === String(id));
    if (!p) {
        grid.innerHTML = `<div class="pd-notfound"><p>${t('pd.notfound')}</p><a href="products.html" class="btn-primary">${t('pd.back')}</a></div>`;
        return;
    }

    pdQty = 1;
    const imagePath = p.image_url && p.image_url.trim() !== '' ? p.image_url : 'Images/My Product.png';
    const out = p.stock <= 0;
    const low = !out && p.stock <= 5;
    const price = parseInt(p.price).toLocaleString('id-ID');

    await fetchProductRatings();
    const rating = PRODUCT_RATINGS && PRODUCT_RATINGS[p.id];
    let ratingHTML = `<div class="product-rating" style="color:#bbb;">☆ ${t('prod.norating')}</div>`;
    if (rating && rating.count) {
        const avg = (rating.total / rating.count).toFixed(1);
        const rounded = Math.min(5, Math.round(rating.total / rating.count));
        ratingHTML = `<div class="product-rating">${'★'.repeat(rounded)}${'☆'.repeat(5 - rounded)} (${avg} · ${rating.count})</div>`;
    }

    // Breadcrumb nama + kategori
    const bcName = document.getElementById('pd-bc-name');
    if (bcName) bcName.textContent = p.name;
    const catLabel = p.name.includes('BOX') ? 'Drip Box' : (p.name.includes('POUCH') || p.name.includes('EPEPO') ? 'Espresso Pouch' : 'Drip Bag');
    const bcCat = document.getElementById('pd-bc-cat');
    if (bcCat) bcCat.textContent = catLabel;

    // Taste profile (opsional, tampil jika ada datanya)
    const tpFields = [
        [t('pd.flavor'), p.flavor_notes],
        [t('pd.acid'), p.acidity],
        [t('pd.bdy'), p.body],
        [t('pd.aft'), p.aftertaste]
    ].filter(f => f[1] && String(f[1]).trim() !== '');
    const hasTaste = tpFields.length > 0;
    const netWeight = p.net_weight && String(p.net_weight).trim() !== '' ? p.net_weight : '';

    // Stat Kopi (radar)
    const stats = pdDeriveStats(p);
    const statLabels = { 'Aroma': t('pd.aroma'), 'Acidity': t('pd.acidity'), 'Body': t('pd.body'), 'Aftertaste': t('pd.aftertaste'), 'Flavor Complexity': t('pd.complexity'), 'Balance': t('pd.balance') };
    const statsL = stats.map(s => ({ ...s, label: statLabels[s.label] || s.label }));
    const radarSVG = pdBuildRadar(statsL);
    const statList = statsL.map(s => `
        <div class="pd-stat-row">
            <span class="pd-stat-label">${s.label}</span>
            <span class="pd-stat-grade g${s.grade}">${s.grade}</span>
            <span class="pd-stat-desc">${s.desc}</span>
        </div>`).join('');

    grid.innerHTML = `
        <div class="pd-left">
            <div class="pd-img-box">
                <img id="pd-img" src="${imagePath}" alt="${p.name}" onerror="this.src='Images/My Product.png'">
                ${low ? `<div class="stock-urgency">${t('prod.low').replace('{n}', p.stock)}</div>` : ''}
            </div>
        </div>
        <div class="pd-mid">
            <span class="pd-cat-badge">${p.name.includes('BOX') ? 'Drip Box' : (p.name.includes('POUCH') || p.name.includes('EPEPO') ? 'Espresso Pouch' : 'Drip Bag')}</span>
            <h1 class="pd-name">${p.name}</h1>
            <div class="pd-price">Rp ${price}</div>
            ${ratingHTML}
            <div class="pd-stock ${out ? 'out' : ''}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                <span>${t('pd.stocklabel')} <strong class="${out ? '' : 'ok'}">${out ? t('prod.soldout') : p.stock + ' ' + t('pd.unit')}</strong></span>
            </div>
            ${hasTaste ? `
            <div class="pd-taste">
                <h4>${t('pd.taste')}</h4>
                <div class="pd-taste-grid">
                    ${tpFields.map(f => `<div class="pd-taste-row"><span class="pd-taste-label">${f[0]}</span><span class="pd-taste-val">${f[1]}</span></div>`).join('')}
                    ${netWeight ? `<div class="pd-taste-row"><span class="pd-taste-label">${t('pd.netweight')}</span><span class="pd-taste-val">${netWeight}</span></div>` : ''}
                </div>
                <p class="pd-taste-note">${t('pd.note')}</p>
            </div>` : (netWeight ? `
            <div class="pd-taste">
                <div class="pd-taste-grid">
                    <div class="pd-taste-row"><span class="pd-taste-label">${t('pd.netweight')}</span><span class="pd-taste-val">${netWeight}</span></div>
                </div>
            </div>` : '')}
            <div class="pd-actions">
                <div class="pd-qty">
                    <button type="button" class="pd-qty-btn" onclick="pdChangeQty(-1)" aria-label="Kurangi">&minus;</button>
                    <input type="number" id="pd-qty-input" value="1" min="1" readonly aria-label="Jumlah">
                    <button type="button" class="pd-qty-btn" onclick="pdChangeQty(1)" aria-label="Tambah">+</button>
                </div>
                <button class="pd-add-btn" id="pd-add-btn" ${out ? 'disabled' : ''} onclick="pdAddToCart('${p.id}')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    ${out ? t('prod.soldout') : t('prod.add')}
                </button>
            </div>
        </div>
        <div class="pd-stat">
            <div class="pd-stat-header">
                <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"></path><path d="M12 20V4"></path><path d="M6 20v-6"></path></svg> ${t('pd.stat')}</h4>
                <span class="pd-stat-badge">${t('pd.statbadge')}</span>
            </div>
            <div class="pd-radar-wrap">${radarSVG}</div>
            <div class="pd-stat-list">${statList}</div>
        </div>
        <div class="pd-reviews">
            <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> ${t('prod.reviews')} ${rating ? `(${rating.count})` : ''}</h4>
            <div id="pd-reviews-list">${pdRenderReviews(rating)}</div>
        </div>
    `;

    // Judul halaman
    document.title = p.name + ' | KG — Smart Drip Coffee';

    pdSetupStatAnim();
};

/* Animasi radar: area arsiran mengembang dari tengah.
   Disiapkan ulang di tiap render (render ganda/boot bahasa EN & toggle bahasa tetap animasi);
   observer lama diputus dulu supaya tidak berebut. Replay saat back/forward (bfcache). */
let pdStatIO = null;
function pdSetupStatAnim() {
    const wrap = document.querySelector('.pd-radar-wrap');
    const shape = wrap && wrap.querySelector('.pd-radar-shape');
    if (!wrap || !shape) return;
    if (pdStatIO) { pdStatIO.disconnect(); pdStatIO = null; }
    shape.classList.remove('pd-shape-anim');
    shape.classList.add('pd-shape-prep');
    pdStatIO = new IntersectionObserver((entries) => {
        for (const e of entries) {
            if (e.isIntersecting && e.target.isConnected) {
                const s = e.target.querySelector('.pd-radar-shape');
                if (s) {
                    s.classList.remove('pd-shape-prep');
                    s.classList.add('pd-shape-anim');
                }
                if (pdStatIO) { pdStatIO.disconnect(); pdStatIO = null; }
                break;
            }
        }
    }, { threshold: 0.3 });
    pdStatIO.observe(wrap);
}
window.addEventListener('pageshow', (e) => {
    if (e.persisted) pdSetupStatAnim();
});

function pdRenderReviews(rating) {
    if (!rating || !rating.count) return `<p class="pm-empty">${t('prod.empty')}</p>`;
    const all = rating.all || [];
    return all.map(s => {
        const r = Math.max(0, Math.min(5, Number(s.rating) || 0));
        const date = reviewDateStr(s.created_at);
        const name = s.is_anonymous ? maskAnonymousName(s.customer_name) : (s.customer_name || 'Anonymous');
        return `<div class="pm-review"><div class="pm-rhead"><span class="pm-name">${name}</span><span class="pm-stars">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</span></div><span class="pm-msg">${s.message || ''}</span>${date ? `<span class="ra-date">${date}</span>` : ''}</div>`;
    }).join('');
}

/* ===== Stat Kopi: derive grades dari taste profile ===== */
function pdDeriveStats(p) {
    const fn = (p.flavor_notes || '').toLowerCase();
    const ac = (p.acidity || '').toLowerCase();
    const bd = (p.body || '').toLowerCase();
    const at = (p.aftertaste || '').toLowerCase();
    const parts = fn ? fn.split(',').map(s => s.trim()).filter(Boolean) : [];

    // Aroma
    const aromaG = parts.length >= 4 ? 'A' : parts.length >= 2 ? 'B' : 'C';
    const aromaDesc = parts.length >= 4 ? t('pd.sa.aromaA') : parts.length >= 2 ? t('pd.sa.aromaB') : t('pd.sa.aromaC');

    // Acidity
    const acG = ac === 'high' ? 'A' : ac === 'medium' ? 'B' : 'C';
    const acDesc = ac === 'high' ? t('pd.sa.acidA') : ac === 'medium' ? t('pd.sa.acidB') : t('pd.sa.acidC');

    // Body
    const bdG = (bd === 'full' || bd === 'heavy') ? 'A' : bd === 'medium' ? 'B' : 'C';
    const bdDesc = (bd === 'full' || bd === 'heavy') ? t('pd.sa.bodyA') : bd === 'medium' ? t('pd.sa.bodyB') : t('pd.sa.bodyC');

    // Aftertaste
    const atG = at === 'clean' ? 'A' : at === 'long' || at === 'lingering' ? 'B' : 'C';
    const atDesc = at === 'clean' ? t('pd.sa.aftA') : (at === 'long' || at === 'lingering') ? t('pd.sa.aftB') : t('pd.sa.aftC');

    // Flavor Complexity
    const cxG = parts.length >= 4 ? 'A' : parts.length >= 2 ? 'B' : 'C';
    const cxDesc = parts.length >= 4 ? t('pd.sa.cxA').replace('{n}', parts.slice(0, 4).join(', ')) : parts.length >= 2 ? t('pd.sa.cxB').replace('{n}', parts.join(', ')) : t('pd.sa.cxC');

    // Balance
    const gVal = g => g === 'A' ? 3 : g === 'B' ? 2 : 1;
    const avg = (gVal(acG) + gVal(bdG) + gVal(atG) + gVal(cxG)) / 4;
    const balG = avg >= 2.5 ? 'A' : avg >= 1.5 ? 'B' : 'C';
    const balDesc = balG === 'A' ? t('pd.sa.balA') : balG === 'B' ? t('pd.sa.balB') : t('pd.sa.balC');

    return [
        { label: 'Aroma', sub: '', grade: aromaG, desc: aromaDesc },
        { label: 'Acidity', sub: '', grade: acG, desc: acDesc },
        { label: 'Body', sub: '', grade: bdG, desc: bdDesc },
        { label: 'Aftertaste', sub: '', grade: atG, desc: atDesc },
        { label: 'Flavor Complexity', sub: '', grade: cxG, desc: cxDesc },
        { label: 'Balance', sub: '', grade: balG, desc: balDesc }
    ];
}

/* ===== Radar chart SVG (hexagon 6 sumbu) ===== */
function pdBuildRadar(stats) {
    const W = 380, H = 280, cx = W / 2, cy = H / 2 + 4, R = 78;
    const n = stats.length;
    const angle = i => (-Math.PI / 2) + (i * 2 * Math.PI / n);
    const pt = (i, r) => [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))];
    const gVal = g => g === 'A' ? 1 : g === 'B' ? 0.66 : 0.33;

    // Grid hexagon (3 level)
    let grid = '';
    for (let lvl = 1; lvl <= 3; lvl++) {
        const r = R * lvl / 3;
        const pts = Array.from({ length: n }, (_, i) => pt(i, r).join(',')).join(' ');
        grid += `<polygon points="${pts}" fill="none" stroke="#e0d0b8" stroke-width="1"/>`;
    }
    // Axis lines
    let axes = '';
    for (let i = 0; i < n; i++) {
        const [x, y] = pt(i, R);
        axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e0d0b8" stroke-width="1"/>`;
    }
    // Data polygon
    const dataPts = stats.map((s, i) => pt(i, R * gVal(s.grade)).join(',')).join(' ');
    // Labels
    let labels = '';
    stats.forEach((s, i) => {
        const [lx, ly] = pt(i, R + 28);
        const anchor = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end';
        labels += `<text x="${lx}" y="${ly}" text-anchor="${anchor}" dominant-baseline="middle" font-size="11" font-weight="700" fill="#4a2c1a">${s.label}</text>`;
        // Grade badge
        const [bx, by] = pt(i, R + 12);
        labels += `<circle cx="${bx}" cy="${by}" r="10" fill="${s.grade === 'A' ? '#2e7d32' : s.grade === 'B' ? '#f5a623' : '#999'}"/><text x="${bx}" y="${by}" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" fill="#fff">${s.grade}</text>`;
    });

    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${grid}${axes}<g class="pd-radar-shape"><polygon points="${dataPts}" fill="rgba(245,166,35,0.35)" stroke="#f5a623" stroke-width="2"/>${stats.map((s, i) => { const [dx, dy] = pt(i, R * gVal(s.grade)); return `<circle cx="${dx}" cy="${dy}" r="4" fill="#f5a623" stroke="#fff" stroke-width="1.5"/>`; }).join('')}</g>${labels}</svg>`;
}

window.pdChangeQty = (delta) => {
    const input = document.getElementById('pd-qty-input');
    if (!input) return;
    const urlParams = new URLSearchParams(window.location.search);
    const p = (DYNAMIC_PRODUCTS || []).find(x => String(x.id) === String(urlParams.get('id')));
    const max = p ? p.stock : 99;
    pdQty = Math.max(1, Math.min(max || 1, pdQty + delta));
    input.value = pdQty;
};

window.pdAddToCart = (id) => {
    const p = findProductById(id);
    if (!p) return;
    if ((cart[id] || 0) + pdQty > p.stock) return showAlertModal(t('stock.max'));
    cart[id] = (cart[id] || 0) + pdQty;
    renderCart();
    updateCartBadge();
    showToast(t('acc.added').replace('{n}', p.name).replace('{m}', pdQty));
};
