# 📝 Jurnal Pengembangan: Smart Drip Coffee (Evolution to V2)

### **1. Deskripsi Proyek**
Membangun platform e-commerce kopi premium (Smart Drip Coffee) yang mengintegrasikan pusat data cloud, manajemen inventaris otomatis, dan dashboard analitik visual. Proyek ini berevolusi dari landing page statis menjadi aplikasi web dinamis berskala produksi.

---

### **2. Tech Stack & Ekosistem (V2 Upgrade)**
*   **Frontend:** HTML5, CSS3 (Custom Properties & Responsive Grid), JavaScript (Vanilla ES6+).
*   **Backend & Database (BaaS):** 
    *   **Supabase:** Menggantikan `localStorage` sebagai database utama (PostgreSQL). Menangani persistensi data untuk Produk, Pesanan, Event, dan Feedback.
*   **API & Service Integration:** 
    *   **Cloudinary:** Penyimpanan bukti pembayaran melalui *Unsigned Uploads*.
    *   **EmailJS:** Notifikasi email transaksional dua sisi (untuk admin/penjual menggunakan `template_32knsih` dan pembeli/customer menggunakan `template_vsn07oo`).
    *   **Google Chart/Chart.js:** Visualisasi data statistik di dashboard admin.
*   **State Management:** LocalStorage digunakan secara strategis untuk *Form Persistence* dan *Cart State*.

---

### **3. Milestone Fitur Utama (Detail)**

#### **A. Dynamic Cloud Infrastructure (Database)**
*   **Schema Design:** Membangun relasi data untuk melacak penjualan.
*   **Autopilot Inventory:** Implementasi logika *atomic update* di mana stok produk berkurang secara otomatis seketika setelah transaksi divalidasi oleh sistem.
*   **Data Integrity:** Menggunakan SQL Repair scripts untuk memastikan skema database (kolom, tipe data) selalu sinkron dengan logika bisnis di frontend.

#### **B. Advanced Admin Dashboard (Control Center)**
*   **Visual Business Intelligence:** 
    *   Implementasi grafik garis interaktif untuk memantau tren pesanan harian.
    *   Algoritma penghitung "Best Seller" yang secara otomatis mengurai (parsing) data pesanan untuk menentukan produk terpopuler.
*   **Unified Management (All-in-One):**
    *   **Product CRUD:** Kontrol penuh atas nama, harga, stok, dan lokasi gambar.
    *   **Order Intelligence:** Detail pesanan mendalam termasuk rincian kurir, catatan pembeli, dan verifikasi bukti bayar visual.
    *   **Data Export:** Fitur "Download Excel (CSV)" untuk ekspor laporan penjualan dengan format yang dioptimalkan (BOM & Auto-Separator).
    *   **Feedback Moderation:** Sistem kurasi ulasan pelanggan sebelum dipublikasikan ke publik.
    *   **Live Event Controller:** Fitur untuk mengaktifkan/menonaktifkan pengumuman stand bazar secara real-time.

#### **C. Customer Experience (UX) Engineering**
*   **Private Order Tracking:** Sistem pelacakan pesanan berbasis Order ID unik, memastikan privasi antar pembeli tetap terjaga tanpa mewajibkan registrasi akun (User-friendly).
*   **Form Auto-Save:** Mencegah kehilangan data input pembeli saat halaman ter-refresh secara tidak sengaja melalui sinkronisasi *Real-time LocalStorage*.
*   **Visual Validation:** Memberikan *instant feedback* (highlight merah & pesan error) saat pengguna salah memasukkan format email atau nomor telepon.
*   **Dual-Receipt Email Notification:** Mengirimkan salinan detail pesanan secara otomatis baik ke penjual (admin) maupun pembeli (customer) sesaat setelah transaksi checkout dilakukan menggunakan API EmailJS.
*   **User Geolocation Auto-Fill:** Tombol "Gunakan Lokasi Terkini" pada formulir alamat checkout yang mendeteksi koordinat GPS pengguna secara otomatis menggunakan HTML5 Geolocation API, menerjemahkannya ke nama jalan/kota nyata menggunakan Nominatim API (reverse geocoding), lalu otomatis mengisi kolom alamat dan kota tujuan (yang secara otomatis memperbarui ongkos kirim).

---

### **4. Technical Challenges & Engineering Solutions**

| Masalah | Analisis Teknis | Solusi Engineering |
| :--- | :--- | :--- |
| **Database Schema Drift** | Perubahan kolom di Supabase sering terhambat oleh *cache* atau inkonsistensi tipe data (Array vs Text). | Implementasi **Master Fix SQL** (Drop & Recreate) untuk memastikan skema tabel 100% akurat. |
| **JS Reference Errors** | Penambahan library eksternal (CDN) sering menyebabkan tabrakan variabel atau fungsi yang tidak terdefinisi (*null*). | Menggunakan **Global Namespace (window.object)** dan *Safety Checks* (if-existence) pada setiap manipulasi DOM. |
| **UI Scalability** | Modal detail pesanan yang sangat panjang menyebabkan elemen penting (tombol update) terpotong di layar kecil. | Implementasi **Flexbox Modal Layout** dengan area scroll internal yang terisolasi (*Fixed Header & Footer*). |
| **Image Fallback** | Link gambar yang salah atau terhapus merusak estetika website (ikon broken image). | Penambahan event listener **onerror** pada elemen `<img>` untuk otomatis memuat gambar *placeholder* default. |
| **Accidental Deletion** | Menghapus data penting (produk/pesanan) tanpa sengaja dapat merusak laporan keuangan. | Implementasi **Confirmation Prompts** dengan pesan dinamis yang menyebutkan nama item sebelum proses `DELETE` dilakukan. |
| **Excel CSV Mess** | File CSV seringkali tidak terformat rapi (berantakan) saat dibuka di Microsoft Excel. | Penambahan **UTF-8 BOM** dan instruksi `sep=,` agar Excel otomatis mengenali kolom dan karakter spesial secara rapi. |
| **Dual Email Notification** | Kebutuhan untuk mengirim bukti pemesanan ke dua pihak secara independen (penjual dan pembeli) dengan template/tujuan yang berbeda menggunakan batasan EmailJS gratis. | Konfigurasi pemanggilan API ganda (`emailjs.send`) dengan memisahkan template admin (`template_32knsih`) dan template pembeli (`template_vsn07oo`) yang dinamis berdasarkan input email pembeli. |
| **User Address Entry & Autocomplete** | Pengguna seringkali kesulitan menuliskan alamat lengkap secara manual secara presisi, yang dapat memengaruhi keakuratan pengiriman dan ongkos kirim. | Integrasi tombol "Gunakan Lokasi Terkini" menggunakan **HTML5 Geolocation API** dan **OpenStreetMap Nominatim Reverse Geocoding API** untuk mengisi textarea alamat lengkap dan select dropdown kota secara instan. |
| **CSS Pollution & Conditional Deletion** | Class `.btn-delete` global di `style.css` menyembunyikan semua tombol hapus admin secara tidak sengaja karena bentrok nama. Selain itu, tombol hapus pesanan tidak terfilter sehingga bisa memicu penghapusan pesanan aktif. | Menyesuaikan selector di `style.css` menjadi `.testimonial-card .btn-delete` agar terisolasi, serta mengkondisikan tombol hapus pesanan di `admin.html` agar hanya dirender untuk pesanan berstatus `'CANCELLED'`. |
| **WhatsApp Floating Button & Contact Redirection** | Tombol WA melayang tidak ada di halaman pelacakan/sejarah. Selain itu, tautan email (`mailto:`) sering membuka tab kosong baru yang tidak menutup otomatis jika tidak memiliki klien email lokal. | Menambahkan tombol WA melayang di semua halaman. Mengubah alur tombol kontak Email menggunakan fungsi `handleEmailClick()` di `app.js` untuk otomatis menyalin alamat email ke clipboard dan mengarahkan ke halaman tulis Gmail Web secara aman. |
| **Contact Form split Email/WhatsApp** | Kebutuhan untuk memproses pesan formulir kontak lewat EmailJS (masuk ke kotak masuk email) sambil menyediakan opsi obrolan cepat langsung ke WhatsApp. | Memisahkan form kontak menjadi dua opsi tombol: Tombol Submit (`✉️ Kirim ke Email`) yang memicu pengiriman data via EmailJS, dan Tombol Shortcut (`💬 Hubungi via WhatsApp`) yang memvalidasi form lalu menyusun pesan teks terformat ke API WhatsApp. |
| **WhatsApp SVG Logo Accuracy** | Ikon WA sebelumnya adalah siluet putih dasar yang rentan terpotong oleh CSS `overflow: hidden` di beberapa browser dan kurang menyerupai logo resmi WhatsApp. | Mengganti SVG siluet dengan SVG resmi WhatsApp bertumpuk 2-lapisan (balon chat whites + lingkaran hijau & telepon cut-out), serta membersihkan batasan overflow pada CSS untuk rendering yang 100% presisi. |
| **Account Session Cart, Profile & Order History Isolation** | Menggunakan kunci global (`coffee_cart`, `checkout_form_data`, `customer_profile`, dan `recent_orders`) di `localStorage` membuat data keranjang, autofill alamat, dan riwayat pelacakan pesanan milik pengguna sebelumnya bocor ke pengguna lain yang login di browser/perangkat yang sama. | Mengubah seluruh kunci tersebut menjadi dinamis berdasarkan ID sesi aktif Supabase (`*_userId`). Ketika user melakukan login/logout atau ganti akun, sistem secara otomatis memuat ulang keranjang belanja, memperbarui profil autofill, dan menampilkan daftar nomor pelacakan pesanan (`recent_orders`) yang sesuai secara terisolasi. Selain itu, saat melakukan logoff (logout), seluruh data guest akan dihapus bersih (reset) agar sesi guest berikutnya dimulai dengan form & keranjang kosong tanpa sisa data akun sebelumnya. |
| **Mobile Burger Menu Scroll Clipping** | Pada layar HP / landscape, hamburger menu yang terbuka (`.nav-links`) tidak bisa di-scroll jika item menu melebihi tinggi layar, serta `justify-content: center` memotong bagian atas menu. Selain itu, scroll layar background tetap aktif. | Mengubah alignment menu ke `justify-content: flex-start`, menambahkan `overflow-y: auto`, `max-height: 100dvh`, serta `padding-top: 100px`. Menambahkan class `body.menu-open { overflow: hidden; }` saat menu aktif untuk mengunci scroll halaman utama di belakangnya. |
| **Mobile & Tablet 2-Column Product Layout** | Tampilan katalog produk (`.product-grid`) di perangkat mobile sebelumnya hanya menampilkan 1 produk per baris (1 kolom vertikal), memaksa pengguna melakukan scroll sangat panjang. | Mengubah sistem grid CSS responsif menjadi 2 kolom (`grid-template-columns: repeat(2, 1fr)`), serta menyesuaikan proporsi padding kartu, ukuran font judul, harga, dan tombol *Add to Cart* agar tampil presisi dan compact di layar HP/tablet. |
| **Checkout Stock Transparency & Real-time Limit** | Pada halaman checkout, fitur *Quick-Add* ("Tambah Produk Lain") dan daftar keranjang tidak menampilkan jumlah stok yang tersedia, sehingga pembeli tidak tahu berapa sisa stok dan bisa bingung jika mencoba menambah barang melebihi stok. | Menambahkan badge info stok real-time (`Stok: X unit` / `Sisa X unit`), menampilkan indikator stok di rincian keranjang, serta menonaktifkan tombol `➕ Tambah` otomatis (menjadi `🚫 Habis`) ketika batas stok maksimal dalam keranjang tercapai. |
| **Checkout UI Redundancy Cleanup** | Komponen `payment-area` menampilkan blok duplikat `Total Amount to Pay` yang persis sama dengan nilai `Total` di atasnya, membuat sidebar ringkasan belanja terpotong dan terlalu tinggi (*cluttered*). | Menghapus blok duplikat `payment-amount-display` di `checkout.html`, membuat alur dari `Final Summary` langsung menuju pilihan pembayaran & formulir bukti transfer dengan bersih dan intuitif. |
| **Active Navigation Menu Link Highlight (UX)** | Pengguna tidak dapat mengetahui halaman mana yang sedang mereka buka karena tautan menu di header/navbar (`.nav-links`) tidak memiliki penanda visual aktif (*active indicator*). | Mengimplementasikan pendeteksian otomatis URL halaman aktif di `app.js` yang memberikan class `active`. Menambahkan garis penanda emas (*gold indicator bar*) di desktop dan badge latar belakang *soft gold* pada drawer menu HP. |
| **Page Navigation Delay (0.5s) & White Flash** | Navigasi antar halaman HTML (Multi-Page App) terasa ada jeda 0.5 detik dan kedipan putih (*white flash*) karena browser memuat ulang seluruh resource dari nol saat link diklik. | Menambahkan **Native View Transitions API** (`@view-transition { navigation: auto; }`) di `style.css` untuk animasi *cross-fade* mulus 0.2s, serta mengimplementasikan **Smart Hover Link Prefetching** di `app.js` untuk memuat HTML di latar belakang saat kursor menyentuh menu. |
| **Home Page Featured Selection Products Loading** | Bagian "Featured Selection" di `index.html` tidak menampilkan daftar produk karena tag script Supabase menggunakan atribut `defer`, menyebabkan `typeof supabase` bernilai `undefined` saat `app.js` mengeksekusi inisialisasi awal. | Menghapus atribut `defer` dari tag script Supabase di `index.html` & `about.html`, membuat fungsi inisialisasi `initSupabase()` yang tangguh (*lazy-loaded*) di `app.js`, serta memastikan `renderFeaturedProducts()` selalu dipanggil setelah data produk Supabase berhasil dimuat. |
| **Coffee News Quality Filtering & Image Fallback** | Beberapa artikel dari NewsAPI menampilkan gambar rusak/hilang, tautan 404, atau artikel terhapus bertuliskan `[Removed]`. | Mengimplementasikan **Article Quality Filter** di `getCoffeeNews()` untuk membuang artikel mati/terhapus, menambahkan **Fallback Image Handler** (`onerror`) dengan foto kopi HD Unsplash di `displayNews()`, serta memperbarui daftar `MOCK_COFFEE_NEWS` dengan artikel kopi terverifikasi dan berbahasa Indonesia yang edukatif. |
| **Approved Testimonials / Feedback on Home Page** | Ulasan pelanggan yang disetujui Admin sebelumnya hanya muncul di `about.html`, membuat calon pembeli di `index.html` (Home) tidak langsung melihat ulasan positif. | Menambahkan komponen **What Our Brewers Say** di `index.html` di bawah bagian *Our Mission*, menyesuaikan `renderTestimonials()` di `app.js` agar memuat ulasan yang disetujui Admin (*is_approved = true*) secara dinamis pada halaman Home, serta mempercantik tata letak kartu ulasan di `style.css`. |
| **Feedback Redundancy & Admin Evaluation Archive with Pagination** | Menampilkan ulasan publik di `about.html` terasa duplikat karena sudah dipindah ke Home (`index.html`). Selain itu, Admin belum memiliki cara untuk memfilter masukan/kritik buruk (rating ≤ 3) dan mengatur jumlah ulasan per halaman jika jumlah ulasan membengkak. | Menghapus `testimonials-section` dari `about.html`. Menambahkan fitur **Quick Stats**, **Dropdown Filter Tampilan**, **Dropdown Limit (10, 25, 50, 100, Semua)**, serta **Tombol Pagination Halaman (Next, Prev, Halaman 1, 2, dst)** dan **Highlight Visual** (`⚠️ Evaluasi Produk`) pada tabel Feedback di `admin.html`. |
| **Testimonial Card Modern Header-Layout & Compact Sizing** | Layout kartu ulasan publik sebelumnya menaruh bintang rating di paling atas dan nama pengulas di paling bawah dengan ukuran kartu yang agak terlalu lebar. Jika ulasan hanya ada 1 item, kartu melebarkan ukurannya melintasi seluruh grid (stretching). | Memperbarui `renderTestimonials()` di `app.js` dengan struktur header terpisah (**Nama Pengulas** & **Rating ★** di atas, pesan di bawah). Mengunci batas lebar maksimal kartu (`max-width: 360px`), menambahkan `justify-content: center` pada grid CSS di `style.css` sehingga bila ulasan hanya berjumlah 1 (atau 2), kartu tetap berukuran ideal dan berada terpusat di tengah halaman Home. |

---

### **5. Kesimpulan & Status Proyek**
Sistem **Smart Drip V2** saat ini dalam status **Stable**. Arsitektur telah siap untuk menangani trafik nyata dengan manajemen data yang terpusat dan aman di cloud.

*Update Terakhir: 7 Agustus 2026*

---

### **6. Recent Updates (12 Agustus 2026)**

| Fitur | Deskripsi Detail | File Terkait |
| :--- | :--- | :--- |
| **Product Card Enhancement** | Setiap kartu produk kini menampilkan: gambar produk (fixed 250px height, object-fit: cover agar proporsi konsisten), nama produk, rating bintang (dari review), harga dalam Rupiah, stok tersedia, tombol **"See Description"** (buka modal detail), dan tombol **"Add to Cart"**. Gambar produk diseragamkan ukurannya agar grid rapi. | `app.js`, `style.css`, `products.html` |
| **Product Detail Modal** | Klik "See Description" membuka modal slide-up dengan: gambar produk besar (350px max), nama produk, harga, status stok (tersedia/habis), deskripsi lengkap (dari field `description` di Supabase, fallback ke "No description available"), dan tombol **"Add to Cart"** yang sekaligus menutup modal dan menambah item ke keranjang. Modal responsif: desktop 2 kolom (gambar kiri, detail kanan), mobile 1 kolom vertikal. | `app.js`, `style.css` |
| **Dedicated Cart Page (`cart.html`)** | Halaman keranjang baru (`cart.html`) dengan layout 2 kolom: kiri daftar item (gambar 80px, nama, harga, subtotal, kontrol +/- qty, tombol hapus), kanan ringkasan order (subtotal, total, tombol **"Checkout Now →"** ke `checkout.html`, link **"← Continue Shopping"**). Empty state menampilkan ikon keranjang kosong + tombol belanja. | `cart.html`, `app.js`, `style.css` |
| **Cart Icon in Nav** | Ikon keranjang (SVG) ditambahkan di header navigation (posisi sebelum item "Track") di **semua halaman**. Badge merah di kanan atas menampilkan jumlah total item, update real-time via `localStorage` per user session. Ikon highlight (emas) saat berada di halaman `cart.html`. | `products.html`, `checkout.html`, `index.html`, `about.html`, `history.html`, `brew.html`, `contact.html`, `track.html`, `app.js` |
| **Removed Cart from Products Page** | Bagian "Your Cart" (daftar item, subtotal, grand total, tombol Proceed to Checkout) dihapus total dari `products.html`. Halaman produk kini fokus murni pada katalog (product grid). Checkout dipindah ke halaman terpisah `cart.html` → `checkout.html`. | `products.html` |
| **Toast Notification** | Notifikasi toast muncul dari **kanan atas** (slide-in) saat user klik "Add to Cart": teks `"[Nama Produk] added to cart"`, background gelap, teks putih, rounded, shadow. Auto-hilang setelah 2.5 detik dengan animasi slide-out. Menggunakan `cubic-bezier` untuk efek bounce halus. | `app.js`, `style.css` |
| **Cart Badge Auto-Update** | Fungsi `updateCartBadge()` dipanggil di: `renderCart()` (setiap add/update/remove), `loadUserSpecificState()` (saat login/switch user), dan `DOMContentLoaded` (init halaman). Badge sembunyi (`display: none`) saat keranjang kosong. | `app.js` |
| **Consistent Image Sizing** | Gambar produk di kartu menggunakan `height: 250px; object-fit: cover; object-position: center` (desktop) dan `height: 160px` (mobile ≤768px). **Dihapus** class padding per-tipe (`img-box`, `img-sachet`, `img-pouch`) dan transform scale hover yang tidak konsisten. Semua gambar kini crop center seragam. | `style.css` |
| **Button Alignment Fix** | Tombol "See Description" & "Add to Cart" dibungkus `<div class="card-actions">` dengan `margin-top: auto` + `display: flex; flex-direction: column; gap: 10px`. Memastikan kedua tombol selalu **align di bawah kartu** (sticky bottom) meski nama produk beda panjang (1 vs 2 baris) atau rating beda. | `app.js`, `style.css` |
| **Home Page Featured Selection Products Loading** | Bagian "Featured Selection" di `index.html` tidak menampilkan daftar produk karena tag script Supabase menggunakan atribut `defer`, menyebabkan `typeof supabase` bernilai `undefined` saat `app.js` mengeksekusi inisialisasi awal. | `index.html`, `app.js` |
| **Coffee News Quality Filtering & Image Fallback** | Beberapa artikel dari NewsAPI menampilkan gambar rusak/hilang, tautan 404, atau artikel terhapus bertuliskan `[Removed]`. | `app.js` |
| **Approved Testimonials / Feedback on Home Page** | Ulasan pelanggan yang disetujui Admin sebelumnya hanya muncul di `about.html`, membuat calon pembeli di `index.html` (Home) tidak langsung melihat ulasan positif. | `index.html`, `app.js`, `style.css` |
| **Feedback Redundancy & Admin Evaluation Archive with Pagination** | Menampilkan ulasan publik di `about.html` terasa duplikat karena sudah dipindah ke Home (`index.html`). Selainnya, Admin belum memiliki cara untuk memfilter masukan/kritik buruk (rating ≤ 3) dan mengatur jumlah ulasan per halaman jika jumlah ulasan membengkak. | `about.html`, `admin.html` |
| **Testimonial Card Modern Header-Layout & Compact Sizing** | Layout kartu ulasan publik sebelumnya menaruh bintang rating di paling atas dan nama pengulas di paling bawah dengan ukuran kartu yang agak terlalu lebar. Jika ulasan hanya ada 1 item, kartu melebarkan ukurannya melintasi seluruh grid (stretching). | `app.js`, `style.css` |
| **See-More Testimonials Toggle** | Fitur **"Lihat Semua Ulasan"** pada halaman Home (`index.html`). Awalnya hanya menampilkan 6 ulasan terbaru, tombol **"Lihat Semua Ulasan"** akan menampilkan semua ulasan dengan animasi smooth slide-up/Down. Tombol akan berganti menjadi **"Lihat Lebih Sedikit"** ketika semua ulasan terlihat, dan bisa di-klik lagi untuk menyembunyikan ulasan kembali ke 6 ulasan pertama. | `index.html`, `app.js`, `style.css` |

*Update Terakhir: 19 Agustus 2026*

---

### **7. Recent Updates (9 September 2026)**

| Fitur | Deskripsi Detail | File Terkait |
| :--- | :--- | :--- |
| **Toast Position Fix** | Posisi notifikasi toast `#toast-notification` digeser turun dari `top: 30px` ke `top: 90px` agar tidak menutupi ikon keranjang di sticky header saat user klik "Add to Cart". | `style.css` |
| **Cart Qty Minus Clamp** | Tombol `-` pada keranjang kini berhenti di qty `1` (`if (next < 1) return`) dan tidak lagi menghapus produk secara diam-diam. Penghapusan hanya bisa lewat tombol **Remove**. | `app.js` |
| **Centered Remove Confirm Modal** | Mengganti browser `confirm()` bawaan dengan modal kustom di tengah layar (`#confirm-modal-backdrop`, z-index 5000, backdrop blur). Pesan: `Are you sure you want to remove "[Nama Produk]" from the cart?` dengan tombol **Cancel** / **Yes, Remove**. Mendukung klik backdrop & tombol Escape untuk batal. | `app.js`, `style.css` |
| **Cart Hover Preview** | Hover ikon keranjang di navbar kini menampilkan dropdown preview (`#cart-hover-preview`, 300px): thumbnail, nama, qty x harga, subtotal, dan tombol **View Cart**. Di-inject via JS (`ensureCartHoverPreview`) agar jalan di semua halaman tanpa edit HTML. Lazy-load `fetchProducts()` saat hover pertama + auto-refresh via `updateCartBadge()`. Disembunyikan di mobile. | `app.js`, `style.css` |
| **Quick +/- in Hover Preview** | Dropdown preview keranjang kini interaktif: setiap item punya tombol `-` / `+` (`.preview-qty`) yang memanggil `updateQty()` langsung tanpa ke `cart.html`. Minus tetap clamp di `1`, plus nonaktif saat capai stok maksimal. | `app.js`, `style.css` |
| **Low-Stock Urgency Badge** | Kartu produk (`renderShop` + `renderFeaturedProducts`) kini menampilkan badge oranye `Only X left!` (`.stock-urgency`, absolute top-left) saat `0 < stok <= 5`. Threshold 5 agar tidak berisik. `Sold Out` tetap untuk stok 0. | `app.js`, `style.css` |
| **Order Success Modal + Copy ID** | Mengganti `alert()` murahan setelah checkout dengan modal tengah (`#order-success-backdrop`): ikon sukses, Order ID dalam box dashed + tombol **Copy** (Clipboard API + fallback), dan tombol **Track My Order →**. Klik backdrop ikut redirect ke `track.html?id=...`. | `app.js`, `style.css` |
| **Saved Address Book (max 3)** | Bagian 📒 di atas form checkout (`#address-book-section`, inject via JS): simpan hingga 3 alamat per user (`address_book_<userId>` di localStorage), klik chip untuk autofill + update ongkir, tombol hapus per item, auto-save diam-diam setelah order sukses. Terisolasi per akun seperti cart. | `app.js`, `style.css` |
| **Long-Press Cart Peek (mobile)** | Hover preview tidak jalan di HP, jadi ikon keranjang kini mendukung tahan-tekan ~0.65 detik (`touchstart` timer + `navigator.vibrate`): membuka preview sebagai panel fixed top + tombol ✕, tap biasa tetap ke `cart.html`, tap di luar menutup. Long-press kedua menutup lagi. | `app.js`, `style.css` |
| **Long-Press Peek Fixes** | Perbaikan hasil tes HP: (1) menu bawaan browser ("Open in new tab") selalu di-block via `contextmenu preventDefault` pada ikon keranjang agar tidak muncul sebelum timer; (2) panel mobile diubah menjadi bottom-sheet full-width (56px thumbnail, font & tombol qty lebih besar, `max-height 75vh`, animasi slide-up) agar isi keranjang terbaca; (3) `initSupabase()` dipastikan jalan sebelum lazy-fetch produk di halaman tanpa preload. | `app.js`, `style.css` |
| **Peek Squeeze & Cache Fix** | Aduan "panel tipis" dari screenshot HP: (1) breakpoint panel mobile disamakan ke `1024px` mengikuti drawer menu (sebelumnya `768px`, tablet/mode desktop-site dapat dropdown desktop yang terjepit); (2) dropdown desktop diberi `width: 300px` eksplisit anti-squeeze; (3) cache-bust `style.css`/`app.js` `v=1.0.5` → `v=1.0.6` di semua 10 halaman agar HP tidak lagi menampilkan file lama dari cache. | `style.css`, semua `*.html` |
| **Long-Press Peek Removed** | Fitur tahan-tekan dihapus total atas permintaan: dikhawatirkan mengganggu fungsi utama ikon keranjang (tap → `cart.html`). Kembali ke awal: tap selalu navigasi penuh (termasuk menu browser bawaan), preview hanya bonus hover di desktop/laptop. Seluruh JS long-press, `preview-open`, tombol ✕, dan CSS bottom-sheet dibersihkan. | `app.js`, `style.css` |
| **Downloadable Receipt** | Struk pesanan yang bisa di-print / Save as PDF: tombol **🧾 Download Receipt** di modal sukses (data lengkap dari `window._lastReceipt`: item, qty, harga, subtotal, ongkir, total) + tombol **Print / Save Receipt** di `track.html` untuk cetak ulang kapan saja. Dibangun via `buildReceiptHTML()` + `window.print()` di tab baru, dengan escape HTML anti-XSS. | `app.js`, `style.css`, `track.html` |
| **Receipt Price Parse Fix** | Aduan struk dari Track menampilkan Qty 1 / Rp 0: `printTrackReceipt()` sebelumnya membaca teks DOM yang sudah dibuang harganya. Kini string mentah `items` (`"Nama (x2) [Rp 8.000]"`) disimpan ke `window._trackItemsRaw` lalu diurai via `parseTrackItems()` menjadi nama + qty + harga + subtotal yang benar. | `app.js`, `track.html` |
| **Receipt Subtotal/Shipping Fix** | Aduan struk Track menampilkan `Subtotal: -` / `Shipping: -`: nilainya ada di DB tapi tidak dirender halaman Track. Kini `data.subtotal` & `data.shipping_fee` disimpan ke `window._trackSubtotal/_trackShipping` dan dipakai di struk (fallback `-` untuk order lama yang belum punya kolom). | `app.js`, `track.html` |
| **Receipt PDF/PNG Download** | Opsi unduhan langsung selain Print: tombol **🖨️ Print / 📄 PDF / 🖼️ PNG** di modal sukses & halaman Track. PDF/PNG dirender client-side via `html2pdf.js` CDN (bundle html2canvas + jsPDF), file bernama `receipt-ORD-....pdf/png`, dengan busy-state & fallback ke Print bila library/CDN gagal. Cache-bust aset ke `v=1.0.7` di semua halaman. | `app.js`, `style.css`, `checkout.html`, `track.html`, semua `*.html` |
| **Receipt Lib Self-Loading** | Perbaikan alert "library still loading": app kini memuat sendiri `html2pdf.js` saat dibutuhkan (`ensureReceiptLib()` dengan fallback cdnjs → unpkg, tanpa tergantung cache HTML lama) + pre-warm 2 detik setelah halaman checkout/track dibuka. Gagal total (offline/adblock) baru menyarankan Print. Cache-bust ke `v=1.0.8`. | `app.js`, semua `*.html` |
| **PDF/PNG Buttons Removed** | Tombol PDF/PNG dihapus atas permintaan, kembali ke satu tombol **🧾 Download Receipt** (Print) di modal sukses & Track. Seluruh kode `html2pdf` (CDN tags, loader, export, pre-warm, CSS) dibersihkan. Cache-bust ke `v=1.0.9`. | `app.js`, `style.css`, `checkout.html`, `track.html`, semua `*.html` |
| **Admin Order Search & Filter** | Pencarian + filter status di tabel Orders (`admin.html`): input 🔍 mencocokkan Order ID / nama / telepon / email, dropdown filter PENDING / SHIPPED / COMPLETED / CANCELLED, plus penghitung `Showing X of Y`. Filter client-side dari cache `allOrdersData` tanpa query DB tambahan, baris & aksi (View/Del) tidak berubah. | `admin.html` |
| **Admin Fuzzy Search** | Aduan "Adi tidak ketemu": pencarian diganti fuzzy subsequence (`fuzzyMatch()`) — huruf yang diketik cukup muncul berurutan, tak harus bersebelahan. `adi` kini menemukan Aditia, Andini, Aldi; `brt` menemukan Budiarto. Berlaku per kolom + gabungan semua kolom. | `admin.html` |
| **Admin Search Ranking** | Hasil pencarian diurutkan relevansinya (`matchScore()`): persis dulu (`Adi`), lalu awalan (`Adiani`, `Aditia`), lalu substring, terakhir fuzzy (`Andini`, `Aldi`); dalam skor sama tetap terbaru dulu. | `admin.html` |
| **Admin Search Tightening** | Aduan `Fa` ikut menampilkan Feri/gtgf/Adi: pencocokan gabungan antar-kolom dihapus (huruf `f` di satu kolom tidak boleh berpasangan dengan `a` di kolom lain), dan email/telepon hanya substring persis (tanpa fuzzy) agar `@gmail`/`mail` tidak membocorkan match. Kini `Fa` → Fallen Leaf, Fabi, Fadil (+Rifal yang memang mengandung "fa"). | `admin.html` |
| **Sales Trend De-Kink** | Aduan garis grafik bengkok: chart memakai label string per hari-berisi-order sehingga hari kosong hilang dan jarak-x tidak proporsional. Kini sumbu harian kontinu (order tertua → hari ini, maks 30 hari) dengan hari kosong diisi 0, label `9 Sep`, grid-x disembunyikan, ticks-y integer. | `admin.html` |
| **Sales Trend Rewrite** | Chart ditulis ulang dari nol (`renderSalesTrend()`): jendela tetap 14 hari terakhir (bentuk selalu konsisten), hari kosong = 0, order di luar jendela diabaikan, tension 0.3 anti-overshoot, titik harian terlihat (putih-tepi), fill + grid-x mati. | `admin.html` |
| **Sales Trend Per-Month** | Chart kini per bulan agar tidak campur: dropdown 6 bulan terakhir (default bulan berjalan), sumbu = seluruh tanggal bulan itu (28/30/31 dinamis) dengan hari kosong = 0, order bulan lain tidak masuk, ticks-x dibatasi 10 agar label `9 Sep` tidak berdesakan. | `admin.html` |
| **Buy Again (Reorder)** | Tombol **🔁 Buy Again** di hasil Track: mengurai ulang item order (`parseTrackItems`), mencocokkan nama ke katalog (fetch bila perlu), menambah ke keranjang dengan cap stok (sold out / penuh dilewati + disebut di toast), lalu redirect ke `cart.html` setelah toast 1.2 detik. Catatan: `history.html` adalah artikel sejarah kopi, bukan riwayat order — jadi fitur hanya di Track. Cache-bust ke `v=1.0.10`. | `app.js`, `track.html`, semua `*.html` |
| **Checkout Steps Indicator** | Penanda progres **Cart → Details → Pay** di `cart.html` (langkah 1 aktif), `checkout.html` (langkah 2 aktif, pindah ke 3 via `setCheckoutStep()` saat area pembayaran dibuka), dan modal sukses (semua ✓). Style `.checkout-steps` emas/abu + responsif wrap. Cache-bust ke `v=1.0.11`. | `style.css`, `cart.html`, `checkout.html`, `app.js`, semua `*.html` |
| **Steps Alignment Fix** | Aduan garis penghubung tidak sejajar: trail boleh wrap di HP sehingga garis jatuh di tengah baris. Kini `nowrap` + label anti-wrap, `line-height: 1` pada lingkaran, dan mode kompak ≤480px (lingkaran 22px, garis 14px). Cache-bust ke `v=1.0.12`. | `style.css`, semua `*.html` |
| **Steps Grid Rebuild** | Aduan berlanjut di desktop (wrap bukan penyebab): trail dibangun ulang di atas CSS grid 5 kolom eksplisit — konektor secara struktural tidak bisa jatuh ke baris lain, selalu sejajar tengah lingkaran. Cache-bust ke `v=1.0.13`. | `style.css`, semua `*.html` |
| **Steps Dead-Center Lines** | Minta garis pas di tengah lingkaran: tinggi baris dikunci persis sebesar lingkaran (28px, 22px di HP) sehingga garis 2px otomatis terpusat sempurna apa pun ukuran label. Cache-bust ke `v=1.0.14`. | `style.css`, semua `*.html` |
| **Steps Margin Leak Fix** | Akar masalah garis turun akhirnya ketemu (bukti: CSS live sudah benar tapi render tetap salah): rule lama journey `.step-item { margin-bottom: clamp(...) }` bocor ke item stepper karena nama class sama, mengangkat lingkaran di atas garis. Ditutup via `.checkout-steps .step-item { margin-bottom: 0 }` yang scoped agar spacing journey tidak ikut mati. Cache-bust ke `v=1.0.15`. | `style.css`, semua `*.html` |
| **Direct PDF/PNG Receipt Download** | Permintaan unduhan langsung tanpa print: tombol **📄 PDF** (via `html2pdf.js` → `receipt-ORD-....pdf`) dan **🖼️ PNG** (via `html2canvas` → download link) di modal sukses & halaman Track, tetap berdampingan dengan Print. Library self-load saat diklik (fallback cdnjs → unpkg) + preload di kedua halaman + pre-warm 2 detik, busy-state `⏳...`, fallback ke Print bila gagal. Cache-bust ke `v=1.0.16`. | `app.js`, `style.css`, `checkout.html`, `track.html`, semua `*.html` |
| **Zero-Dependency PDF/PNG Export** | Aduan "could not load library" (CDN tak terjangkau dari HP): seluruh ketergantungan eksternal dibuang. Struk digambar manual via Canvas 2D (`drawReceiptCanvas()`), PNG via `toBlob`, PDF via builder biner minimal (`jpegToPdf()`: JPEG XObject + xref terverifikasi di Node). Tanpa internet tambahan selain halaman itu sendiri. Cache-bust ke `v=1.0.17`. | `app.js`, semua `*.html` |
| **Receipt Column Overlap Fix** | Aduan kata bertumpuk di struk (bukti: `receipt-ORD-...png` menunjukkan `Rp 35.00Rp 35.000` berhimpit): kolom Price–Subtotal hanya berjarak 95px sementara teks ~100px. Kolom disebar (Qty 360, Price 470, Subtotal 600) + kolom nama menyempit ke 230px dengan wrap otomatis yang ikut mengatur tinggi baris. Cache-bust ke `v=1.0.18`. | `app.js`, semua `*.html` |
| **Tidy Receipt Redesign** | Struk dirapikan sesuai sketsa: header tengah + `ORDER RECEIPT`, field label-berjajar (`Order ID : ...`), seksi `CUSTOMER INFORMATION` / `DELIVERY & PAYMENT`, badge status berwarna (`receiptStatus()`: PENDING 🟡 / SHIPPED / COMPLETED / CANCELLED), tabel ITEM–QTY–PRICE lega, TOTAL tegas, seksi NOTE berisi catatan pembeli (Track memakai kolom `note` DB, bukan teks status). Berlaku untuk file (canvas) & Print. Cache-bust ke `v=1.0.19`. | `app.js`, `track.html`, semua `*.html` |
| **Receipt Currency & Label Fix** | Aduan `Rp Rp15.000` ganda + label `Payment Method` menempel nilai: helper `rp()` menormalkan semua varian simpanan menjadi tepat satu `Rp` + digit tergrup (teruji: `"Rp Rp15.000"` → `Rp15.000`), dipakai di TOTAL canvas & Print; kolom label canvas dilebarkan 175→200 dan label Print 130→155px. Cache-bust ke `v=1.0.20`. | `app.js`, semua `*.html` |
| **Receipt Divider Overlap Fix** | Aduan garis acak menimpa tulisan (bukti: garis Hz memotong kata `Subtotal`): pembatas di atas total hanya berjarak 8px dari baseline teks sehingga masuk zona huruf. Jarak jadi 30px + kalkulasi tinggi kanvas diselaraskan. Cache-bust ke `v=1.0.21`. | `app.js`, semua `*.html` |
| **Buy Again Button Restored** | Aduan tombol hilang: tertimpa saat baris tombol struk ditulis ulang (`fffcd94`) — git history membuktikan. Tombol emas dikembalikan di samping Print/PDF/PNG (fungsi `reorderTrackItems` untungnya selamat). Cache-bust ke `v=1.0.22`. | `track.html`, semua `*.html` |
| **Admin Login Outage Fix** | Aduan tidak bisa login admin: refactoring chart menyisakan satu `}` berlebih sehingga seluruh script admin gagal parse dan login ikut mati. Brace dibuang, kedua blok inline script lolos `node --check`. Pelajaran: syntax-check `admin.html` setiap edit. | `admin.html` |

*Update Terakhir: 9 September 2026*


### **7. Catatan 14 September 2026**

Hari ini fokus ke halaman history sama beres-beres home:

- Halaman history dirombak. Tabel timeline yang datar itu diganti timeline vertikal (garis emas + titik per tahun), terus ditambah daftar isi sticky di atas, progress bar tipis pas baca, sama kutipan-kutipan ("Penny Universities", "Max Havelaar") biar nggak kayak tembok teks. Di bawahnya ada ajakan "Rasakan Sejarahnya" yang nyambung ke produk. Kartu daerah-daerah akhirnya dibalikin polos aja (emoji + judul + deskripsi) soalnya versi pakai label rasa malah kelihatan kosong. (`history.html`, `style.css`)
- Bagian "From Peak to Pouch" di home ganti gambar ke `Pohon Gayo.webp` (foto tegak, pas buat kolom teks yang panjang) dan dikunci pakai `object-fit: cover` biar tingginya ngikutin teks terus. Grid-nya juga dibetulin biar nggak luber di HP (`minmax(min(300px,100%),1fr)`). Jarak tombol View Complete Shop ke Our Mission dirapetin. (`index.html`, `style.css`)
- Nemu akar masalah teks journey yang luber ke kanan: ternyata class `.step-item` punya checkout (`display: flex` + `nowrap`) bocor ke home karena namanya sama persis. Sekarang yang checkout di-scope ke `.checkout-steps`, home aman. (`style.css`)
- Pengaman overflow buat grid journey: anak-anaknya dipaksa `min-width: 0`, teks boleh patah kata. (`style.css`)
- Push `7eb6bbd` ke main. Yang ikut cuma 4 file (termasuk gambar Pohon Gayo). Screenshot-screenshot sama folder `Coba Entre 2` nggak ikut, biarin lokal aja.

### **8. Nanti dikerjain (ditunda dulu)**

- **SEO biar muncul di Google.** Rencananya: bikin `robots.txt`, `sitemap.xml`, meta description, Open Graph, daftar ke Search Console, terus kunci `admin.html` supaya nggak keindeks. Ditunda, nunggu aba-aba.

### **9. Catatan 15 September 2026**

- Spacing diseragamkan: semua section sekarang 96px (desktop) / 64px (HP), judul section 48/32px. Sebelumnya campur aduk — 120, 100, 80 — bahkan `.shop-section` kedobel definisinya. Inline style di `index.html` yang nimpa-nimpa juga dibersihin. Commit `fe3f738`. (`style.css`, `index.html`)
- Checkout: total yang tadinya bisa jadi `Rp NaN` (ongkir nggak dikenal balikannya `undefined`) sekarang dipagari, nggak akan NaN lagi. Grid checkout juga dibetulin (`minmax(0,1fr)`) supaya sidebar Final Summary nggak kepental keluar layar. Commit `51a7d10`, `df4bdb3`. (`app.js`, `style.css`)
- Tombol Track yang pil orennya miring: penyebabnya sepele, sisa `padding-bottom: 4px` dari menu biasa plus spasi ekor `letter-spacing`. Udah dilurusin pakai selektor yang lebih spesifik. Berlaku semua halaman. (`style.css`)

### **10. Ide UI/UX yang belum dieksekusi**

Buat jaga-jaga, daftarnya disimpen di sini dulu:

1. Hero home dibikin satu pesan tegas + satu tombol utama, yang sekunder dikecilin.
2. Kartu produk disamain gayanya sama tombol Track (pil gold), hover foto yang alus.
3. (Udah dijelasin, belum dikerjain) Drawer menu HP: background coklat tua, tiap menu ada ikon, Track jadi tombol full-width, animasi masuknya gantian.
4. Bahasa diseragamkan: judul/CTA Inggris, penjelasan Indonesia.
5. Skeleton loading ala Featured dipakai juga di halaman products sama track.
6. Rating bintang per produk (terikat order, tampil rata-rata di kartu katalog) — dijadwalkan Jumat.


### **11. Catatan 16 September 2026**

- Testimoni home diubah jadi marquee yang ngalir terus kanan ke kiri, ngeloop selamanya, plus bisa diseret manual (mouse di desktop, swipe di HP). Tombol "Lihat Semua Ulasan" dipensiunkan karena nggak relevan lagi. Commit `60d9300`. (`app.js`, `style.css`)
- Kelanjutannya: habis digeser manual, marqueenya diam 3 detik dulu baru jalan lagi. Sempat nggak gerak sama sekali gara-gara satu variabel (`seeMoreBtn`) kehapus pas rewrite — udah dibetulin.
- Checkout opsi 3: ringkasan jadi sticky di desktop, di HP muncul bar bawah (total live + tombol bayar, ngumpet pas keranjang kosong atau udah masuk pembayaran), dan "Tambah Produk Lain" bisa dilipat. Commit `4c6244e`. (`app.js`, `checkout.html`, `style.css`)
- Foto profil di feedback: yang login Google fotonya ikut kesimpen (kolom `avatar_url`, dibikin manual di SQL editor) dan nongol di kartu. Yang nggak ada fotonya dapat lingkaran inisial gold (Dina jadi "D"). Sengaja satu warna biar tetap kalem. Sempat dikira error padahal penyebabnya kode belum di-push — udah naik di `c862a84`.
- Alert habis kirim feedback dibiarin bawaan browser dulu, belum diganti modal.
- Sinkron keranjang antar-HP/laptop diputusin nggak usah: keranjang tetap lokal per perangkat. Alasannya udah dibahas (konflik edit, butuh internet terus, kasus guest-login ribet).
- Catatan jurnal bagian 7–10 ditulis ulang pakai bahasa santai biar nggak kelihatan bikinan AI.
- Statistik kunjungan per halaman: tiap halaman publik manggil `bump_page_view` (gagal diam-diam biar nggak ganggu pengunjung), dashboard admin nambah kartu Page Views. Butuh tabel + function `page_views` dibikin manual di SQL editor. Belum di-push.


### **12. Catatan 14 Oktober 2026**

Bulan ini jatah progresnya buat SEO, yang dari September ditunda terus. Ternyata nggak seseram itu:

- Bikin `robots.txt` di root. Isinya ngizinin bot Google masuk ke halaman publik, tapi nolak `/admin`, `/cart`, `/checkout`, `/track`. Plus nunjukin lokasi sitemap. (`robots.txt`)
- Bikin `sitemap.xml` isi 6 halaman publik aja: Home `/`, `/products`, `/about`, `/brew`, `/history`, `/contact`. Pakai URL bersih (tanpa `.html`) ngikutin `cleanUrls: true` di Vercel. Yang transaksi/privat nggak dimasukin. (`sitemap.xml`)
- Halaman admin dikunci pakai `<meta name="robots" content="noindex, nofollow">` biar kalaupun bot nyasar masuk, nggak bakal dipajang di hasil search. Dibuka manual tetap normal. (`admin.html`)
- Semua halaman publik dipasang meta description + Open Graph + canonical + twitter card. Jadi pas link di-share ke WA/IG/Telegram muncul kartu cantik (judul + deskripsi + gambar `Latar Belakang Home 2.png`), bukan link polos. Deskripsi tiap halaman dibedain sesuai isinya. (`index.html`, `products.html`, `about.html`, `brew.html`, `history.html`, `contact.html`)
- Abis push ke Vercel tinggal cek `/robots.txt` sama `/sitemap.xml` kebuka, terus daftarin domain `kreasi-guna-v2.vercel.app` ke Google Search Console sekali. Sisanya nunggu Google mampir 3-14 hari.
- Update verifikasi: properti URL prefix `https://kreasi-guna-v2.vercel.app/` di Search Console **terverifikasi via Tag HTML** (`google-site-verification` di `index.html`, commit `7535367`). File verifikasi jangan dihapus biar status ijo terus. Lanjut submit `sitemap.xml` di menu Sitemaps.
- Update sitemap: `sitemap.xml` awalnya "Tidak dapat mengambil", setelah kirim ulang + tunggu akhirnya **Berhasil diproses (Terakhir dibaca 14/10/26, Halaman ditemukan: 6, Video: 0)**. SEO Oktober resmi tamat.
- Pelajaran indexing: sempat salah inspeksi `/product` (tanpa S, "URL tidak dikenali"). Yang bener `/products` statusnya "Ditemukan - saat ini tidak diindeks" (udah kedeteksi via sitemap, tinggal antre). Pas klik "Minta pengindeksan" kena **Kuota Terlampaui** (jatah harian Google habis, kesedot buat URL salah). Solusinya: 1 URL per hari mulai besok, sisanya biarin jalur sitemap otomatis 3-14 hari. Cara cek: `site:kreasi-guna-v2.vercel.app`.


### **13. Catatan 19 Oktober 2026**

Hari ini ngerapatin cart, checkout, sama gerbang login sebelum bayar:

- Item di Track yang udah dinilai sekarang nampilin skor bintang yang dikasih, jadi kelihatan "kamu kasih 4" nggak cuma tanda udah pernah. Commit `52a5f99`. (`track.html`, `app.js`)
- Cart dirombak sesuai contoh: tombol qty jadi lingkaran outline hitam, foto produk membulat (radius 20px, 16px di HP), tombol "Checkout Now" dikasih radius, "← Continue Shopping" dipindah ke bawah daftar produk biar nggak keburu ke-scroll, spasi "Order Summary" diseragamkan. Di HP item bisa di-swipe ke kiri buat muncul tombol hapus. Commit `184d56a`. (`cart.html`, `app.js`, `style.css`)
- Gerbang checkout: pencet "Checkout Now" belum login → muncul pilihan **Login** atau **Lanjut sebagai Tamu** (aksen gold, ngikutin contoh). Login Google dari gerbang otomatis balik ke checkout (flag di sessionStorage), tamu juga boleh lanjut. Pengecekan dipasang juga di `checkout.html` biar nyasar ke sana tanpa login tetap ketangkep. **Pending dari kamu:** isi Supabase Dashboard → Authentication → URL Configuration (Site URL + Redirect URLs) biar `redirectTo` Google-nya jalan. Commit `184d56a`. (`cart.html`, `checkout.html`, `app.js`, `style.css`)
- Label tombol full-width ("Checkout Now", "Shop Now") dipusatin lewat `.w-100`. Commit `f7f571f`. (`style.css`)
- Baris produk di checkout dapet thumbnail 56px kotak bundar sebelum nama (ngikutin contoh "Ringkasan Pesanan"), gambar di kartu quick-add juga dibulatin. Commit `a3b0cef`. (`app.js`, `style.css`)
- Aduan foto drip bag di cart nggak kelihatan kotak bundar: ternyata `My Product.png` itu landscape (1195×544), pakai `object-fit: contain` cuma jadi pita bersudut tajam di tengah kotak. Diganti `cover` di cart, thumb checkout, dan quick-add — foto jadi selalu ngisi kotak yang udah dibulatkan. Commit `6cab751`. (`style.css`, `app.js`)
- Cache-bust sampai `v=1.0.30`. Semua push ke main, Vercel auto-deploy. Backup `backup-2026-10-19/` plus screenshot/contoh gambar "Contoh..." dibiarin lokal aja, nggak ikut commit.
- Fix centang hijau terpotong: SVG viewBox diperbesar 52→64, radius 25→28, path diperpanjang, dasharray disesuaikan. Commit `95bbe96`. Cache-bust ke `v=1.0.41`, push ke main. (`app.js`, `style.css`)


### **14. Catatan 20 Oktober 2026**

Checkout & cart dirapatin sesuai contoh. Sambil lihat beberapa referensi gambar, muncul juga ide fitur halaman user: bikin halaman akun sendiri berisi **Pesanan Saya, Ulasan Saya, dan Alamat Pengiriman** — baru dieksekusi siang 20 Oktober juga (lihat Catatan 15):

- Bekasi masuk jadi kota pengiriman (fee sama Jakarta: 15k/25k/45k), `matchShippingCity()` deteksi "bekasi" → return `'bekasi'`, Jabodetabek lain tetap `'jakarta'`. Commit `fd04c8b`, `9c466eb`. (`app.js`)
- Label dropdown Layanan Pengiriman sekarang nampilin harga per opsi (mis. `Regular (J&T / JNE) — Rp 15.000`), harga ikut berubah pas ganti kota lewat `handleShippingUpdate()`. Default Jakarta terpilih. Commit `f50a04e`. (`app.js`)
- Dropdown Layanan Pengiriman (native `<select>`) tetap pakai styling bawaan browser untuk popup opsi-nya — nggak bisa di-style pakai CSS. Sudah diputuskan biarkan saja (opsi paling aman).
- **Redesign alamat pengiriman checkout** sesuai referensi `Images/Contoh Tampilan  Alamat Pengiriman Halaman Checkout.jpeg`: form dipecah jadi dua section — **Data Penerima** (Nama Lengkap, Nomor WhatsApp dengan prefix +62 & ikon WA, Email) dan **Alamat Pengiriman** (Alamat Lengkap + tombol deteksi lokasi, Kota/Kabupaten, Provinsi dropdown, Kode Pos). Nambah checkbox "Simpan alamat ini untuk pesanan berikutnya", tombol jadi "Lanjut ke Pembayaran →". `handleProceedToPayment()` validasi provinsi & kode pos juga; nomor HP otomatis prepend `+62` sebelum disimpan. Address book nyimpen province & postalCode. Commit `8130089`. Cache-bust `v=1.0.46`. (`checkout.html`, `app.js`)
- Tombol **Lokasi Terkini** & **Pilih di Peta** sekarang auto-fill **Provinsi** (dropdown, lewat helper baru `matchProvince()`) dan **Kode Pos** dari data Nominatim — user nggak perlu isi manual lagi setelah detect lokasi. `matchShippingCity()` valid list juga ditambah `'bekasi'`. Commit `e57e292`. Cache-bust `v=1.0.47`. (`app.js`)

- Judul "Complete Your Order" di checkout diratakan tinggi dengan "Final Summary" (tighten line-height, margin-top: 0). Commit `dddf8aa`. (`style.css`)
- Tombol quick-add "➕ Tambah" di checkout jadi emas (`--gold-premium`), `.btn-primary` (Checkout Now, Proceed to Payment, dll.) dikasih `border-radius: 12px`. Commit `0fd8251`. (`style.css`, `app.js`)
- Modal sukses order dirombak total ngikutin referensi gambar: "Pesanan Berhasil Dibuat!" + deskripsi terima kasih, 4 baris detail (Nomor Pesanan, QRIS, Total, Tanggal), tombol "Lihat Detail Pesanan" (emas) + "Lacak Pesanan Sebagai Tamu" (outline). Commit `ec6089c`. (`app.js`, `style.css`)
- Fix total jadi Rp 0: ambil `grand-total` **sebelum** clear cart, terus lempar ke modal. Commit `3fbb616`. (`app.js`)
- Nomor Pesanan label + value dibold, klik nomor = copy (toast "Tersalin!"), tombol bawah cuma "Lihat Detail Pesanan". Commit `6f02cfe`. (`app.js`)
- Tambah ikon copy `⧉` di samping nomor. Commit `b8efbdd`. (`app.js`)
- Nomor Pesanan dipindah tengah, icon ✅ diganti **lingkaran hijau + centang SVG animasi draw**, confetti jatuh pas modal muncul, toast copy nggak ganti teks nomor. Commit `1cf84e4`. (`app.js`, `style.css`)
- Order Summary di cart **disembunyikan pas keranjang kosong** (`display: none`), muncul pas ada item. Commit `7ffabda`. (`app.js`)
- Empty cart state di tengah penuh: grid jadi 1 kolom, `.cart-page-items` flex center + `min-height: 400px`. Commit `228b095`. (`app.js`, `style.css`)
- Cache-bust sampai `v=1.0.40`. Semua push ke main, Vercel auto-deploy.


### **15. Catatan 20 Oktober 2026 (lanjutan siang)**

Lanjutan sesi pagi (Catatan 14): polesan UI plus **eksekusi ide halaman akun** (versi basic, ide-nya dari sesi sebelumnya), ngikutin 3 contoh gambar (Pesanan Saya, Ulasan Saya, Alamat Pengiriman):

- **Address book di-restyle** biar matching desain checkout baru: container jadi kartu putih bersudut bundar (hapus border dashed), item alamat pakai background `#fafafa` + hover gold, tombol hapus merah, tombol "Simpan alamat ini" full-width gold outline. Teks di-Indonesikan ("Alamat Tersimpan", "maks. 3"). Commit `0f6b0b1`. Cache-bust `v=1.0.48`. (`style.css`, `app.js`)
- Perapian mikro: tombol "See Description" di produk nggak pecah dua baris (`white-space: nowrap`), header quick-add checkout nggak numpuk di HP, layout alamat checkout jadi satu kolom penuh di HP (class `.address-grid`), Total di paybar nggak ikut nge-wrap. Commits `4fe3b7b`, `7a8f2a8`, `340bc19`.
- Toast sukses dipindah ke tengah bawah (full-width di HP, `text-align: center`) biar nggak nempel kiri. Commit `7d2a11a`.
- Burger menu HP dikasih bayangan ke kanan + `overscroll-behavior: contain` biar scroll nggak bocor ke halaman di belakangnya. Commit `b5a022c`. Cache-bust `v=1.0.53`.
- **`account.html` (baru)** — layout sidebar (avatar + nama + email, menu: Pesanan Saya / Ulasan Saya / Alamat Pengiriman / Keluar) + konten di kanan. Belum login → kartu gerbang "Masuk dengan Google". Meta `noindex, nofollow` + masuk `robots.txt` (`Disallow: /account`) biar nggak keindeks. (`account.html`, `robots.txt`)
- **Pesanan Saya**: fetch `orders` by `customer_email`, kartu per order (ID, tanggal, chip status berwarna, preview item, total). "Lihat Detail" expand inline: timeline 4-step (Dibuat/Diproses/Dikirim/Selesai — mapping status PENDING/SHIPPED/COMPLETED; CANCELLED nggak ada timeline, diganti catatan merah), ringkasan produk + subtotal/ongkir/total, info pengiriman/pembayaran, preview bukti bayar. Tombol "Lacak" → `track.html?id=ORD-xxx`.
- **`track.html`** sekarang auto-track dari URL `?id=` — biar tombol Lacak dari halaman akun (atau link manapun) langsung nampilin hasilnya. (`track.html`)
- **Ulasan Saya**: fetch `feedback` dua jalur — by `customer_name` (nama lengkap session) + `order_id in` (order milik user), digabung & dedupe. Kartu: foto produk (lookup `DYNAMIC_PRODUCTS`), nama produk / "Ulasan Umum", bintang, komentar, tombol Ubah (prompt) & Hapus (confirm + delete Supabase).
- **Alamat Pengiriman**: baca/tulis address book localStorage per-user (maks. 3, fungsi lama `getAddressBook` dipakai ulang). Form tambah/ubah: nama, HP, kota, provinsi, kode pos, alamat. Validasi nama ≥3 & alamat ≥10 karakter (sama kayak checkout).
- **Dropdown user di header** (`app.js`): nambah item "👤 Akun Saya" → `account.html` sebelum Logout.
- CSS `.acc-*` di `style.css` (grid `260px 1fr`, sticky sidebar, ≤868px jadi 1 kolom + menu jadi baris wrap).
- Cache-bust `v=1.0.54` semua HTML. `node --check app.js` lolos. Commit `247f705`.
- **Poles dropdown user di header**: markup + style inline diganti class CSS (`.user-nav-trigger`, `.auth-dd-*`). Jadi kartu menu rapi: header gradasi cream (avatar 40px + nama + email, ellipsis kalau kepanjangan), item "👤 Akun Saya" & "🚪 Logout" dengan hover cream + border-left gold, animasi muncul 0.18s, chevron berputar pas dibuka. Tombol trigger jadi `<button>` asli (bisa keyboard/aria), `aria-expanded` ikut update, klik di luar juga reset chevron-nya. Item menu pakai selektor `.auth-dropdown .auth-dd-item` biar nggak kalah sama `.nav-links a { font-size: 1.6rem }` di drawer HP. Dropdown dipusatin (`left: 50%`) pas ≤1024px biar nggak keluar tepi. Cache-bust `v=1.0.55`. (`app.js`, `style.css`)
- **Poles item menu dropdown (Akun Saya / Logout)**: emoji mentah `👤`/`🚪` diganti **SVG stroke** (`currentColor` — tampilannya konsisten antar device dan ikut warna hover). Tiap item dapat icon badge 28px (background cream → gold pas hover; variant merah buat Logout), item geser 2px halus pas hover, dan "Akun Saya" dikasih panah `›` di kanan biar kelihatan sebagai link navigasi. Border-left diganti geser halus biar lebih clean. Cache-bust `v=1.0.56`. (`app.js`, `style.css`)


### **16. Catatan 20 Oktober 2026 (lanjutan sore)**

Hari ini fokus Track Order sama halaman akun, ngejar 3 contoh gambar (hasil track, detail pesanan, hero track):

- **Track Order auto-track + status badge**: `handleTrackOrder()` di `app.js` (query Supabase by `order_id`, render hasil + item + timeline + struk) supaya `track.html?id=...` langsung nampilin hasil — dipakai juga dari tombol Lacak di halaman akun. Status chip (PENDING/SHIPPED/COMPLETED/CANCELLED) nempel di hasil cari. Commit `32b47e2`. (`track.html`, `app.js`, `style.css`)
- **Redesign Track Order sesuai contoh** (`Images/Contoh Tampilan Tract Order.png`): hero pakai `Images/Header Tract Order.png` sebagai background + overlay gelap, form cari dengan ikon, hasil pencarian (info order, timeline 5 langkah hijau, daftar item + struk + tombol Buy Again), section bantuan WhatsApp. Semua emoji diganti **ikon SVG stroke gaya Feather** (`.tico`) biar seragam antar device. Commit `d7feb72`, `0d97993`, `f9430fe`, `30153c2`. (`track.html`, `style.css`, `app.js`)
- **Fix mojibake masif**: emoji di banyak file HTML rusak jadi karakter `â`/`ðŸ` (encoding ketuker cp1252→UTF-8). Dibetulin bulk pakai script Node roundtrip per-baris — `admin.html` (43 baris) + semua halaman root (133 baris: account, history, brew, checkout, index, about, contact, cart, products). Sambil jalan, `rp()` di `account.html` dipagari kayak app.js biar nggak balik `Rp NaN`. Commit `21c994c`, `9cf8db6`. (`admin.html` + semua `*.html`, `account.html`)
- **Badge ikon emoji di account**: menu sidebar & judul section dikasih badge rounded (`.acc-ico` 26px cream, aktif → gold + shadow, logout merah; `.acc-ico-lg` 34px gradasi gold buat judul). Gate login 🔒 jadi lingkaran gold 76px, empty state pakai lingkaran dashed gold. Commit `b95375e`. (`account.html`, `style.css`)
- **Pesanan selesai: Beri Ulasan + Beli Lagi per item** (ngikutin `Images/Contoh Tampilan Halaman User bagian Pesanan Saya.jpeg`): tiap item punya thumbnail, harga × qty, subtotal, tombol ★ Beri Ulasan (modal bintang, simpan ke `feedback` terikat `order_id`+`product_id`, kalau udah pernah jadi "★ n · Rated") dan 🛒 Beli Lagi (cek stok, masuk keranjang). Fungsi rating dipindah ke `app.js` (`rateOrderProduct`, `markRatedOrderButtons`, modal) biar dipakai bareng Track & Account — tombol rate di Track sempat hilang pas redesign, balik lagi. Commit `2547c99`. (`account.html`, `app.js`, `style.css`, `track.html`)
- **Emoji account diganti SVG Feather total**: 🔒📅⭐📍🚪📦⚠️🛒🧾🚚🔁 semua jadi SVG stroke custom (papan ikon `ACC_ICONS` + helper `accIco()`), warna ngikutin konteks (badge aktif putih, tombol gold putih). Karakter `★`/`✓` dibiarkan (dingbat teks, tampil konsisten). Commit `2a6d12b`. (`account.html`, `style.css`)
- **Halaman Detail Pesanan full-page** sesuai `Images/Contoh Tampilan Halaman User Setelah Menekan Detail Pesanan bagian Pesanan Saya.jpeg`: tombol Detail nyembunyiin daftar order, buka halaman sendiri — link "← Kembali ke Pesanan Saya", judul + chip status, nomor & tanggal order, tombol atas (Lihat Struk, Pesan Ulang, Hubungi Kami, Beri Ulasan emas), timeline 5 langkah (Dibuat → Pembayaran Berhasil → Diproses → Dikirim → Selesai, lingkaran hijau + ikon + tanggal), kolom kiri produk (foto, nama, qty, subtotal + aksi per item) + Ringkasan Pembayaran, kolom kanan Informasi Pengiriman & Pembayaran (chip Berhasil/Menunggu), banner "Butuh Bantuan?" WhatsApp. Status CONFIRMED/PAID/DELIVERED nambah di `STATUS_STYLES`. Sidebar akun tetap sticky (udah dari sononya, dipertahankan). Commit `9003b84`. (`account.html`, `style.css`)
- Cache-bust `app.js`/`style.css` account & track sampai `v=1.0.65`. `node -c app.js` + cek inline script lolos tiap commit. Semua push ke main, Vercel auto-deploy.
- **Rollback sementara**: halaman Detail Pesanan full-page (commit `9003b84`) di-undo (`ffca10a`) karena tampilannya amburadul di browser. Tombol Detail balik jadi accordion "Lihat Detail" lama, CSS halaman detail baru ikut ditarik, cache-bust ke `v=1.0.66`. Commit aslinya masih ada di git — kalau mau dikerjain ulang tinggal dari nol atau cherry-pick. Fitur lain (ikon SVG, Beri Ulasan/Beli Lagi, Track redesign) tetap.


### **17. Catatan 21 Oktober 2026**

Lanjutan halaman akun, fokus tampilan HP dari screenshot `Images/Contoh Tampilan HP di Halaman Account Yang HArus Diperbaiki.png`:

- **Menu sidebar HP**: awalnya grid 2 kolom (commit `cdc817f`) tapi "Alamat Pengiriman" kekerempet/tekstil nggak lega — user minta diperbaiki. Diubah jadi **daftar vertikal 1 baris penuh** (pola menu akun e-commerce: icon kiri + teks, tap target gede, "Keluar" merah di bawah). Item dikasih bg `#fafafa` + border tipis biar jelas sebagai menu. Commit `b5d45b7`. (`style.css`)
- **Avatar HP**: sempat diganti inisial gold semua (avatar Google default warnanya acak, ungu di screenshot — `cdc817f`), tapi user mau foto profil Google tetap dipakai. Logic `avatar_url` dibalikin, avatar dipaksa **bulat** di HP dengan `flex-shrink: 0` + `min-width: 72px` (yang bikin lonjong itu flex row sidebar nge-shrink avatar). Commit `89413c0`. (`account.html`, `style.css`)
- Cache-bust account `v=1.0.66` → `v=1.0.69`. `node -c app.js` + cek encoding lolos tiap commit. Push ke main, Vercel auto-deploy.
- **Burger menu mobile dirombak** (commit `bd3f5b5`): drawer baru `#mm-drawer` di-inject via JS (`buildMobileMenu()`) — pola sama kayak auth dropdown, karena `.nav-links` dipakai bareng desktop. Di ≤1024px `.nav-links` jadi `display: none !important`, hamburger toggle `mm-drawer.active` + `body.menu-open`. Drawer: bg `Images/Burger Menu Background Coffee Bean Cascade Border.png` (biji kopi cascade, sisi kiri transparan), head (logo KG + tombol X), dua section — **Jelajahi** (Beranda/Tentang Kami/Sejarah Kami/Produk/Panduan Brew/Kontak) dan **Pesanan & Akun** (Lacak Pesanan/Akun Saya/Keranjang + chevron), ikon SVG Feather stroke, badge keranjang `#mm-cart-badge` sinkron di `updateCartBadge()`. Desktop nav tetap utuh. Semua halaman root bump `v=1.0.70`. **Inkonsistensi label**: drawer Bahasa Indonesia sesuai contoh, desktop masih Inggris — tawarkan unifikasi ke user.
- **Insiden link aset `.0.70`**: commit burger menu (`bd3f5b5`) salah ngedit link aset di **semua 11 halaman** — `style.css?v=1.0.70` jadi `.0.70`, `app.js?v=1.0.70` juga ikut. Browser nggak nemu file `.0.70`, CSS & JS gagal load total → seluruh situs tampil tanpa styling. Fix: commit `4aea56e` balikin link yang benar. Screenshot bukti: `Images/Tampilan Burger Menu yang Harus Diperbaiki.png`.
- **Hardening `check-assets.js`**: script validasi yang cek tiap `*.html` wajib punya `style.css?v=X.Y.Z` & `app.js?v=X.Y.Z` dengan format versi bener, versi harus sama antar halaman, plus deteksi link rusak gaya `href="."`. Jalankan `npm run check:assets` sebelum push. (`check-assets.js`, `package.json`)
- **Burger menu restyle sesuai contoh**: background biji kopi dihapus sementara (user minta cek drawer bersih dulu), item menu dibuat **full-width + `min-height: 56px`** biar mudah tap di HP, `.mm-nav` dikasih `display: flex; flex-direction: column; align-items: flex-start` biar item **rata kiri penuh** (sebelumnya center). Font item sedikit diperbesar (`1.05rem`). Cache `v=1.0.71` → `v=1.0.75`. (`style.css`)
- **Fix encoding mojibake emoji**: perintah PowerShell `Set-Content` tanpa `-Encoding UTF8` merusak emoji di 11 halaman (jadi `?` / belah ketupat ). Ditulis ulang via Node dengan UTF-8 encoding benar. Emoji dipulihkan: ⚡🏆✨ (advantage cards), ➔ (banner arrow), 🌍☕ (about features), ★ (star rating account), 🛒 (empty cart), 👤 (guest button), ✓ (checkout step), ✕ (admin sidebar), «‹» (admin pagination), 🌋🌿⛰🌺🏝 (history regions), ✉️ (contact email button). Cache `v=1.0.76` → `v=1.0.78`. (`index.html`, `about.html`, `account.html`, `admin.html`, `brew.html`, `cart.html`, `checkout.html`, `contact.html`, `history.html`)


### **18. Rekap Progress (sampai 22 Oktober 2026)**

Daftar progress yang udah kelar, urut tanggal — ringkas doang, detailnya tetap ada di catatan harian masing-masing:

- **Sampai 7 Agustus 2026** — Fondasi Smart Drip V2: berhenti jadi landing page statis, jadi e-commerce beneran. Database Supabase (produk, pesanan, feedback), dashboard admin (CRUD, grafik penjualan, best seller, ekspor CSV), stok autopilot, lacak pesanan tanpa daftar akun, kirim email struk dua arah lewat EmailJS.
- **12–19 Agustus 2026** — Katalog & keranjang: kartu produk + modal "See Description", halaman `cart.html` sendiri, badge keranjang + toast notifikasi, gambar produk diseragamkan, testimoni home + tombol "Lihat Semua Ulasan".
- **9 September 2026** — Gelombang besar: hover preview keranjang (plus minus), modal sukses pesanan + Copy ID, address book, tombol Download Receipt, pencarian admin fuzzy + ranking, grafik sales trend per bulan, Buy Again, indikator langkah checkout, plus fix login admin yang sempat mati.
- **14 September 2026** — Halaman history dirombak (timeline vertikal, daftar isi sticky, progress bar baca), foto "From Peak to Pouch" diganti + grid HP dibetulin.
- **15 September 2026** — Spacing semua section diseragamkan (96/64px), fix total `Rp NaN`, tombol Track dilurusin.
- **16 September 2026** — Testimoni home jadi marquee yang ngalir (diam 3 detik kalo diseret manual), checkout opsi 3 (ringkasan sticky di desktop + bar total di HP), foto profil nongol di ulasan (avatar Google / inisial gold).
- **14 Oktober 2026** — SEO kelar: `robots.txt`, `sitemap.xml`, meta description + Open Graph di semua halaman publik, verifikasi Google Search Console, sitemap resmi kebaca (6 halaman).
- **19 Oktober 2026** — Cart & gerbang checkout: skor bintang nongol di Track, cart dirombak (qty outline, foto membulat, swipe hapus di HP), gerbang Login / Lanjut sebagai Tamu sebelum bayar, thumbnail baris checkout, fix centang modal sukses.
- **20 Oktober 2026** — Batch checkout sesuai contoh: Bekasi masuk + ongkir per-opsi, form alamat dipecah (Data Penerima + Alamat Pengiriman), auto-fill provinsi & kode pos dari deteksi lokasi, modal sukses + nomor pesanan bold/copy/⧉, ringkasan pesanan & empty cart dirapikan. Siang–sore: halaman akun user (`account.html`: Pesanan Saya, Ulasan Saya, Alamat Pengiriman), lacak otomatis dari URL `?id=`, poles dropdown header (kartu menu rapi + icon SVG), address book restyle, polesan mikro HP (toast tengah, burger menu, layout checkout), **perbaiki Track Order** (Enter/err/loading). Sore: Track Order dirombak sesuai contoh (hero gambar, ikon SVG Feather, timeline, hasil + struk + Buy Again), fix mojibake emoji di semua halaman, halaman akun: badge ikon di menu/judul, pesanan selesai punya tombol Beri Ulasan + Beli Lagi per item (rating tersimpan ke `feedback`), emoji account total diganti SVG custom. Detail Pesanan full-page sempat dibuat tapi di-rollback (amburadul), balik ke accordion lama. Cache aset terakhir `v=1.0.66`.
- **21 Oktober 2026** — Polesan tampilan HP halaman akun: menu sidebar jadi daftar vertikal 1 baris penuh (bukan 2 kolom kekerempet), avatar Google dipertahankan + dipaksa bulat (`flex-shrink: 0`). Burger menu mobile dirombak jadi drawer sectioned (Jelajahi / Pesanan & Akun) meniru contoh, ikon SVG Feather. Insiden link aset `.0.70` (seluruh situs tanpa CSS) difix + hardening `check-assets.js`. Burger menu restyle: bg biji kopi dihapus, item full-width rata kiri `min-height: 56px`. Fix encoding mojibake emoji di semua halaman (⚡🏆✨➔🌍☕🛒👤✓✕★ «‹» 🌋🌿⛰🌺🏝✉️). Cache aset terakhir `v=1.0.78`.
- **22 Oktober 2026** — Fitur rating/ulasan: fix bintang nggak bisa diklik di laptop (hover re-render), fix emoji timeline Pesanan Saya jadi ✓, redesign popup "Beri Ulasan" sesuai contoh (kartu produk, bintang berlabel + pill, counter 500, foto maks 3 via Cloudinary ke kolom `photos`, view loading/sukses), poles visual via screenshot Chrome headless, emoji 📷 Tambah Foto jadi SVG + teks bantuan sejajar counter, scrollbar popup di-hide (scroll tetap jalan), footer detail pesanan dibersihkan (hapus "Lacak Pesanan" dobel, "Lacak" kartu tetap), chip status HP disingkat "Menunggu" biar sebaris sejajar Order ID, preview item pesanan dipecah per baris (maks 2 + "N lainnya" baris sendiri), harga total sejajar baris terakhir (`align-self: flex-end`). Sore: timeline Pesanan Saya ganti angka 1–4 jadi ikon SVG konsisten dengan Track (file/package/truck/check), halaman akun dilebar `1080→1200px`, Ringkasan Produk tampil foto thumbnail untuk semua status (bukan hanya selesai), dropdown kustom Kotakab/Provinsi pakai trigger bundar 12px + panah SVG, form alamat tambah field Kelurahan/Kecamatan, tampilkan format `Kel.·Kec.·KotaProvinsi·KodePos` di kartu, validasi input wajib isi, data ikut simpan di address book. Cache aset terakhir `v=1.0.94`.


### **19. Catatan 22 Oktober 2026**

Fokus hari ini: alur rating/ulasan — dari bug bintang di laptop sampai redesign total popup "Beri Ulasan" sesuai contoh gambar user.

- **Fix rating bintang tidak bisa diklik di laptop** (commit `d943982`): akar masalah di `previewRateStars()` (`app.js`) — setiap `onmouseenter` bintang, seluruh `<span>` di-render ulang lewat `box.innerHTML`, menghancurkan elemen yang sedang mau diklik (mousedown & mouseup jatuh ke elemen berbeda → event `click` tak pernah terpicu). HP lolos karena tap tak memicu hover. Fix: render bintang sekali (`dataset.ready`), hover cukup toggle class `lit`/`dim`. Animasi `pop` di `setRateValue` ikut beres (elemen tak lagi dilepas dari DOM). Cache `app.js v=1.0.79`.
- **Fix emoji timeline Pesanan Saya jadi tanda tanya** (commit `1cbbd1c`): dot langkah "Pesanan Dibuat → Diproses → Dikirim → Selesai" (`account.html` `acc-step-dot`) menampilkan `?` — sisa kerusakan encoding dari commit `37bfe1a`; centang asli `✓` dari commit awal `247f705` rusak dan belum dipulihkan. Ditulis sebagai HTML entity `&#10003;` (murni ASCII di source, tampil ✓ di browser) supaya tak mudah rusak encoding lagi.
- **Redesign popup "Beri Ulasan"** (commit `7f3b4b9`): user pilih desain "single rating + foto" dari dua contoh (`Images/Contoh Tampilan Desktop and Mobile Review Flow UI.png` & `Images/Example tampilan Pakai Foto dan Minimal Deskripsi Desktop maupun HP.png`), upload ke Cloudinary, fokus modal saja. Popup jadi 3 view dalam satu modal `#rate-modal`: **Form** (kartu produk foto+nama+Order ID+Rp×qty+badge "Pembelian terverifikasi", 5 bintang berlabel "Sangat buruk…Sangat puas" + pill emas saat dipilih, textarea opsional counter `0/500`, foto opsional maks 3 dengan tombol hapus per thumbnail), **Loading** (spinner "Mengirim ulasan…"), **Success** (centang hijau + ringkasan bintang/teks/foto). Upload foto memakai pola Cloudinary yang sudah jalan di checkout (preset `unsigned_123`), disimpan ke kolom baru `photos` (teks, URL dipisah koma) — user sudah menjalankan SQL `ALTER TABLE feedback ADD COLUMN IF NOT EXISTS photos text` di Supabase; ada fallback insert ulang tanpa `photos` kalau kolom belum ada. Markup modal duplikat + CSS inline di `track.html` dihapus (satu sumber: `injectRateModal()`). Cache `app.js v=1.0.80`, `style.css v=1.0.79`.
- **Poles visual popup via screenshot Chrome headless** (commit `3248673`): verifikasi visual pakai halaman uji `_test-rate.html` + Chrome headless (`--headless=new --screenshot`, dukung query `?pick=4`/`?loading`/`?success`), file uji dihapus setelah selesai. Perbaikan yang terlihat di screenshot: (1) jeda kosong besar antara label bintang & "Ulasan kamu" karena pill `min-height: 30px` selalu menyediakan ruang padahal kosong → pill kini `display: none` sampai dipilih (muncul dengan animasi); (2) judul wrap 2 baris → font `1.15 → 1.05rem`; (3) bintang abu `#e3ddd2` nyaris tak terlihat → `#d6cfbf`; (4) bintang di view sukses hitam (CSS `.lit` hanya berlaku di dalam `#rate-stars`) → scope baru `.rm-succ-stars .rate-star` emas. Mobile 390px diverifikasi lewat iframe (Chrome headless punya lebar minimum ~512px — screenshot "390" sebelumnya artifact crop, bukan bug). Cache `style.css v=1.0.80`.
- **Dua fix kecil popup dari screenshot user** (`Images/Tampilan Penilaian di Halaman Pesanan Saya.png`): (1) emoji 📷 di tombol "Tambah Foto" — ditulis ulang jadi **SVG Feather camera** (stroke `currentColor`), konsisten dengan ikon SVG lain dan tak lagi bergantung rendering emoji; (2) counter `0/500` semula baris terpisah di atas teks bantuan → digabung jadi satu baris `.rm-helprow` (flex `space-between`, baseline): "Ceritakan pengalamanmu…" di kiri, counter di kanan. Di HP teks bantuan wrap sendiri, counter tetap sejajar baris pertama. Verifikasi desktop + mobile 390px via Chrome headless. Cache `v=1.0.80` → `v=1.0.81` (11 halaman root).
- **Scrollbar popup Beri Ulasan di-hide** (user pilih "hide, scroll tetap jalan"): `.rm-box` semula pakai `overflow-y: auto` default — scrollbar abu browser nongol di tepi kotak putih kalau konten luap (jendela pendek ~720p), kelihatan "aneh". Ditambah `scrollbar-width: none` + `.rm-box::-webkit-scrollbar { display: none }` — pola sama kayak `.testimonials-marquee`. Scroll wheel/touch/keyboard tetap jalan, yang hilang cuma bar-nya (HP juga jadi konsisten, di sana tak ada scrollbar terlihat). Verifikasi di jendela 900×680 (konten luap): screenshot 1 — konten terpotong tanpa scrollbar; screenshot 2 — `scrollTop` dipaksakan ke bawah, tombol Batal/Kirim tetap tercapai. Catatan: di layar sangat pendek tak ada petunjuk visual scroll, tapi di 1080p modal muat semua. Cache `v=1.0.81` → `v=1.0.82` (css & js kembar, dipaksa `check-assets.js`).
- **Footer detail pesanan dibersihkan**: hapus link "Lacak Pesanan" di `acc-detail-actions` (account.html) — redundant karena timeline status yang sama sudah ada persis di atasnya di dalam accordion. Selain itu `track.html` memang bukan peta driver (cuma timeline status + struk + Buy Again), jadi tak ada yang hilang. Tombol **"Lacak" di kartu pesanan dipertahankan** sebagai satu-satunya pintasan ke halaman status/struk. Wrapper footer kini dirender hanya kalau pesanan selesai (isi: "Beli Lagi Semua" saja) — pesanan belum selesai = tanpa footer, tak ada ruang kosong. Cache `v=1.0.82` → `v=1.0.83`.
- **Chip status pesanan di HP dirapikan** (dari screenshot `Images/Tampilan Halaman Pesanan Saya Perbaikan Bagian Tulisan Status Pemesanan.png`): chip "MENUNGGU VERIFIKASI" lebar (≈168px, padahal sisa ruang sejajar Order ID cuma ≈92px di HP 360) sehingga wrap ke baris 2 dan nempel kiri — nyasar. Percobaan pertama: teks dibiarkan panjang, chip cuma diratakan kanan (`margin-left: auto`) — user setuju tapi setelah tahu sisa ruangnya sesempit itu, pilih **pendekkan teks**. Label `PENDING` di `STATUS_STYLES` (account.html): `'Menunggu Verifikasi'` → **`'Menunggu'`** — penjelasan lengkap "menunggu verifikasi pembayaran…" tetap ada di detail accordion. Chip padding 14 → 12px. Hasil: semua status (Menunggu/Dibatalkan/Selesai/Dikirim) **sebaris kanan atas sejajar ORD-…**. Verifikasi halaman uji kartu statis iframe 360px (4 varian status), file uji dihapus. `margin-left: auto` tetap dipertahankan sebagai jaga-jaga wrap. Cache `v=1.0.84` → `v=1.0.85`.
- **Preview item pesanan dipecah per baris** (dari screenshot `Images/Tampilan Peletakan Produk yang Jangan Berdempetan.png`): preview item digabung `join(', ')` jadi satu teks panjang → wrap di tengah frasa ("…DRIP BAG —" / "ARABICA 2 +1 lainnya") dan barisnya rapet/berdempetan. Diubah: maks **2 produk, tiap produk satu baris** (span `.acc-item-line` block), **"+N lainnya" baris sendiri** (`.acc-more` block, gold) — sesuai contoh user (BOX PREMIUM ROBUSTA / DRIP BAG ARABIKA / +1 lainnya). `.acc-order-items` dikasih `line-height: 1.5` biar lega; `.acc-order-mid` `align-items: center` → **`flex-start`** (Rp rata atas sejajar baris 1, bukan ke tengah kalau item 3 baris); `.acc-order-total` dikasih `margin-left: auto` — saat wrap ke baris sendirian (mis. 2 produk + total lebar) Rp tetap **rata kanan**, nggak nempel kiri. Qty tetap tampil kalau >1. Verifikasi iframe 360px 3 varian (1/2/3 produk), file uji dihapus. Cache `v=1.0.85` → `v=1.0.86`.
- **Posisi harga total digeser ke baris terakhir** (usulan user): semula `flex-start` (Rp sejajar baris 1, menggantung kosong di kanan baris "+1 lainnya"). Ditambah `align-self: flex-end` di `.acc-order-total` → Rp **sejajar baris terakhir** daftar: 3 produk = sejajar "+1 lainnya", 2 produk = sejajar produk ke-2 (atau wrap rata kanan di bawahnya kalau total kelebaran), 1 produk = sama seperti sekarang. Gaya total-struk: daftar selesai → harga di kanan bawah. Verifikasi iframe 360px 3 varian, file uji dihapus. Cache `v=1.0.86` → `v=1.0.87`.
- **Timeline Pesanan Saya pakai ikon SVG** (commit `76b609b`): dot langkah diganti dari angka 1–4 jadi ikon SVG Feather konsisten dengan halaman Track — **Pesanan Dibuat** (file), **Diproses** (package), **Dikirim** (truck), **Selesai** (check). Langkah selesai tetap tampil centang, langkah aktif tampil ikonnya. Ikon `check` ditambahkan ke `ACC_ICONS`. Struktur 4 langkah dipertahankan (tanpa "Pembayaran Berhasil") karena tidak ada fitur tunda bayar ala Shopee. Cache `v=1.0.88` → `v=1.0.89`.
- **Halaman akun dilebarkan** (commit `ca1d106`): `.account-main` max-width `1080px` → `1200px` (sama dengan container utama) — sebelumnya masih ada sisa kosong kiri-kanan di layar lebar. Cache `v=1.0.89` → `v=1.0.90`.
- **Ringkasan Produk tampil foto untuk semua status** (commit `ffc593d`): sebelumnya foto thumbnail di "Ringkasan Produk" hanya muncul untuk pesanan COMPLETED/DELIVERED — status PENDING/SHIPPED tampil teks polos. Katalog (`fetchProducts`) dipanggil tanpa syarat status, dan baris `!isDone` diberi `<img class="acc-item-thumb">` + grid layout sama seperti baris selesai (thumb 46px + nama/qty + subtotal). Konsisten dengan halaman Track yang selalu tampil foto. Responsif HP: thumbnail di kiri, harga turun ke baris bawah. Cache `v=1.0.90` → `v=1.0.91`.
- **Popup edit ulasan ganti prompt()** (menggantikan `prompt()` bawaan browser yang jelek): tombol "Ubah" di Ulasan Saya sebelumnya memanggil `prompt()` — dialog abu-abu bawaan browser, tidak konsisten dengan gaya situs. Diganti modal kustom `#acc-edit-modal` di `account.html` yang meniru gaya popup "Beri Ulasan" (kelas `rm-*` yang sudah ada): kartu produk (foto + nama + Order ID), badge "Pembelian terverifikasi", bintang rating (read-only), textarea + counter `0/500`, tombol Batal/Simpan, view loading "Menyimpan ulasan…". Dukung tutup via tombol X, klik backdrop, dan Escape. Simpan → update kolom `feedback.message` → refresh daftar. Cache `v=1.0.91` → `v=1.0.92`.
- **Form alamat di AKUN lebih lengkap** (commit `d4a93c5`): tambah field **Kelurahan** dan **Kecamatan** di form alamat pengiriman account; label "Kota / Wilayah Pengiriman" diganti jadi **"Kota / Kabupaten"** (konsisten dengan checkout); textarea alamat dijadiin jalan & nomor rumah/RT-RW saja (kelurahan/kecamatan sudah terpisah); tampilkan kartu alamat dengan format `Kel. NamaKel · Kec. NamaKec · KotaProvinsi KodePos`. Validasi input: kelurahan/kecamatan minimal 2 karakter, kota wajib dipilih, provinsi wajib dipilih, kode pos 5 angka. Data ikut disimpan di `address book` dan kompatibel dengan `saveAddressToBook` di `app.js`. Cache `v=1.0.92` → `v=1.0.93`.
- **Dropdown kustom di form akun** (commit `d4a93c5`): ganti `<select>` native di form alamat akun (Kota/Kabupaten, Provinsi) jadi dropdown kustom dengan trigger bundar 12px + panah chevron SVG warna abu-abu; daftar opsi juga bundar (radius 8px), hover emas, opsi aktif emas + centang; menekpan Escape/klik luar menutup. Hanya pengaruh form alamat akun, checkout/admin tidak tersentuh. Cache `v=1.0.93` → `v=1.0.94`.


### **20. Catatan 30 Oktober 2026**

Fokus hari ini: meneruskan sisa kerusakan encoding dari commit `94ce434` (v=1.0.71) + merapikan checkbox alamat checkout.

- **Restorasi karakter terkorupsi di semua halaman (11 file HTML, 138 baris)**: sisa kerusakan encoding commit `94ce434` — emoji jadi `?` dan tanda baca non-ASCII (`—` `–` `•` `…` `×` `≤` `°` `±` `é`) terhapus total. Sumber pemulihan: commit `4aea56e` (terverifikasi utuh). Isi: `?` di cart (`←` Continue Shopping, Checkout Now `→`, `←` Kembali ke Keranjang), checkout (`☕` Tambah Produk Lain, `💡`/`📍`/`🗺️`/`🔍`, 3 opsi ongkir `—` Rp), account (`←` Kembali ke Beranda, `✓` Ditambahkan), brew (`💡` Pro Tips, `⚠️` Hindari Ini), admin (~39 baris: `☕`📊📦🛒🎫💬📈📋👁️🕒📥🔍📁⭐✅🔒🔴👤📞📧📍🚚📝📄`⚠️` + `≤` + `★`/`☆` + `•` items + placeholder password `••••••••`); plus em-dash "Smart Drip Coffee — Kreasi Guna" di title/meta/footer semua halaman, bullet `•`, rentang angka (91–96°C, 20–30ml, 3–4 menit, abad 18–19, 1.200–2.000 mdpl, ±5 menit), `…` di loading akun, `×` di toast akun, `café` di index. Ditulis pakai **HTML entity ASCII** (`&mdash; &rarr; &bull; &#9749;` dsb) di teks HTML biar kebal korupsi encoding lagi (preseden `&#10003;`); di dalam `<script>`/`<style>` tetap karakter asli karena entity tak di-parse di sana. Admin paginasi `‹`/`«`/`»` yang sudah diganti manual dipertahankan, `Next ?` jadi `›`.
- **Perubahan desain yang bukan korupsi TIDAK disentuh**: ikon fitur about (🌍/☕), ikon tiap era di history (🌋🌿⛰🌺🏝), ikon header index (⚡🏆✨), panah banner `➤`, tombol Tamu `👤`, gaya paginasi `«‹»`.
- **Checkbox "Simpan alamat ini" jadi tombol dengan feedback** (request user): `checkout.html` baris 183–186 — checkbox `#save-address` ternyata UI mati (tidak pernah dibaca JS mana pun). Diganti tombol `.btn-save-address` full-width gold outline `onclick="checkoutSaveAddress(this)"`. `app.js`: `saveCurrentFormAddress()` kini return boolean (`return saveAddressToBook(entry)`), helper baru `checkoutSaveAddress(btn)`: sukses → label sementara **"Tersimpan ✓"** + fill emas 1,8 detik lalu balik; gagal validasi tetap alert. Tidak bentrok dengan tombol `#btn-save-address` "+ Simpan alamat ini" yang di-inject `renderAddressBook()`.
- **Verifikasi**: re-run deteksi 3-pass vs `4aea56e` → sisa diff murni perubahan desain yang disengaja; scan `?` liar 94 kandidat → semuanya ternyata pertanyaan/ternary/URL sah; `node --check app.js` OK; `npm run check:assets` OK (11 halaman). CRLF dipertahankan. Cache `v=1.0.94` → `v=1.0.95`.


### **21. Catatan 2 November 2026**

Fokus: perbaikan tampilan Track Order di HP sesuai screenshot user (`Images/Tampilan halaman tract order di HP 1 & 2.jpeg`) + fade timeline — **tanpa mengubah tampilan desktop**.

- **Chip "Beri Ulasan" pindah ke kolom kanan atas baris item (request user)**: masalah di HP2 — baris `.tk-item` satu flex `[foto][nama][tombol][subtotal]` bikin kolom nama kesempit (~65px), nama pecah 4–5 baris, `× qty` nempel sendiri di baris bawah, tombol nyangkut di tengah baris. `app.js renderItem` (≈4247): tombol + subtotal dibungkus `<div class="tk-item-side">`. CSS `track.html`: `.tk-item-side { display: contents }` → desktop tetap anak flex sebaris persis seperti lama (**pixel-identik, dibuktikan diff screenshot 1280px sebelum/sesudah — beda hanya noise animasi FAB**); di `@media (max-width: 768px)`: `.tk-item { align-items: flex-start }` + side jadi kolom rata kanan (`flex-direction: column; align-items: flex-end`) → chip di atas, subtotal di bawahnya, `btnR = subR = itemR` (rata pojok kanan). `@media ≤480px`: gap 10px, nama 0.84rem/1.4, chip `padding 4px 9px; font-size 0.68rem`. Hasil di 360px: nama 2/4/3 baris (sebelumnya 3/5/4 + tumpang tindih teks/chip). `markRatedOrderButtons` & `rateTrackItem` tetap jalan (selector `[data-rate-item]` tak peduli posisi DOM).
- **Fade tepi kanan timeline (scroll hint, approved user)**: timeline sudah `overflow-x:auto` tapi di HP terpotong tanpa petunjuk bisa digeser. Dibungkus `<div class="tk-timeline-clip">` (markup +4 indent) dengan `::after` gradasi putih 34px + `z-index: 5`; JS kecil toggle class `.at-end` saat wrap mentok/tak scrollable → fade hilang (desktop selalu at-end → tak tampil). **2 bug saat pengembangan**: (1) `::after` yang dipasang di dalam elemen `overflow-x:auto` ikut ter-scroll — nempel di ujung konten 660px, bukan tepi layar → solusi: wrapper non-scroll; (2) `.tk-line`/konten timeline menumpuk DI ATAS pseudo (stacking order) jadi fade tak pernah menutupi apa pun → tambah `z-index: 5` (diuji pakai background merah sementara, di-render benar). `MutationObserver` pada `#track-result` supaya state fade dihitung ulang saat hasil pelacakan muncul.
- **Tooling testing**: Chrome headless `--window-size=360` ternyata di-clamp ke ~512px (lebar minimum window) → screenshot mobile diuji lewat iframe 360px sementara; metrik layout diukur dari DOM (title/postMessage) karena lampiran gambar dari read tool tidak selalu konsisten. Hook uji `?test=1` dan file iframe sementara dihapus sebelum commit.
- **Verifikasi**: desktop 1280px before/after pixel-identik (sisa beda = region animasi FAB yang memang beda antar run identik); mobile 360px: chip rata kanan atas, kartu info & area di atas item tidak berubah (diff mulai y=1238), fade terlihat di baris timeline (1132–1169); `node --check app.js` OK; `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.95` → `v=1.0.96`.

### **22. Catatan 2 November 2026 (footer baru)**

Fokus: restyle footer statis (10 halaman) mengikuti referensi `Images/Contoh Tampilan Footer biar bagus.png` — struktur disalin dari referensi, palet tetap brand (cokelat `#2c1e12` + emas `#c5a059` + krem).

- **Footer tiga bagian**: (1) CTA hero — eyebrow "PUNYA IDE? BAWA KE SINI." + judul Playfair "Satu cangkir, / *sejuta cerita.*" (baris 2 emas italic) + subteks + tombol krem "Diskusi via WhatsApp ↗" (`wa.me/6281219092900`); watermark SVG daun kiri–kanan (`opacity .07`, disembunyi ≤600px); (2) 3 kolom — brand + tagline | "Jelajahi" 7 nav (Home…Track Order) | "Hubungi kami" (ikon inline IG/Email/WA + catatan saran lewat email); (3) bottom bar — copyright | tagline "Seduh lebih mudah, cerita lebih hangat." | Admin Login + "Ke atas ↑" (`window.scrollTo` inline; `app.js` tak diubah). Admin Login **tetap hanya** di 5 halaman lama (index, about, products, brew, cart); account/contact/track/checkout/history tanpa. checkout & history yang dulu cuma 1 baris copyright ikut footer penuh (disengaja, sudah diberi tahu user).
- **2 bug CSS saat dev**: (a) `.footer-bottom p { margin: 0 }` (spesifitas 0,1,1) mengalahkan `.ft-right { margin-right: 72px }` (0,1,0) → "Ke atas" tertimpa WA float → dibetulkan jadi `.footer-bottom .ft-right`; (b) aturan global `nav { align-items: center }` menyejajarkan isi kolom Jelajahi ke tengah → `.ft-links { align-items: flex-start; text-align: left }`.
- **Font**: link Google Fonts kini nambah `family=Playfair+Display:ital,wght@0,700;1,700` (10 halaman; `admin.html` memang tak punya link font, tak disentuh). Efek samping: pemakaian `'Playfair Display'` di `style.css` (nominal pembayaran checkout) yang selama ini fallback serif ikut tampil Playfair — itu memang maksud desain awal. `account.html` & `track.html` ternyata **tak load font sama sekali** → link font disisipkan sebelum `style.css`.
- **Layout responsive**: `.ft-cta` flex → stack ≤900px; `.ft-grid` 3 kolom → 2 (≤900) → 1 (≤600, tombol full-width); `.footer-bottom .ft-right { margin-right: 72px }` biar bebas WA float (reset ≤600). `.footer-socials`/`.footer-content` dihapus dari CSS; aturan `.social-icon` bodi tetap utuh (dipakai halaman contact).
- Verifikasi: screenshot headless 1280px + 360px (trik iframe temp, file temp sudah dihapus) — desktop & HP rapi, link admin sesuai varian lama; `npm run check:assets` OK (11 halaman konsisten). Cache `v=1.0.96` → `v=1.0.97` (22 referensi). CRLF dipertahankan.


### **23. Catatan 2 November 2026 (footer: heading sejajar + judul track di HP)**

Fokus: dua perbaikan UI dari screenshot user (`Images/Tampilan Footer yang Harus diperbaiki bagian Jelajahi dan Hubungi kami tidak sejajar. Buat terbagi rata 3.png` dan `Images/Tulisan Hasil Pelacakan Pesanan di halaman Tract Harus Diperbaiki.png`).

- **Heading kolom footer disamakan dengan brand + sejajar baseline** (`style.css`: `.ft-grid`, `.ft-logo`, `.ft-grid h4`): `.ft-grid` tetap `repeat(3, 1fr)` (terbagi rata 3) ditambah `align-items: baseline` → "Kreasi Guna." / "Jelajahi" / "Hubungi kami" duduk di garis yang sama (sebelumnya brand tampak lebih rendah karena heading cuma 0.8rem). Ukuran heading dinaikkan ke `clamp(1.35rem, 2.6vw, 1.65rem)` — nilai clamp yang sama persis dengan `.ft-logo` supaya tak pernah beda lagi, `line-height: 1.2` untuk keduanya, `.ft-logo` jadi `display: block`, `margin-bottom` heading 18 → 20px. **Letter-spacing 2.5px → 1px**: di ukuran baru "HUBUNGI KAMI" ≈ 209px masih muat di kolom ±350px (1200 − padding − 2×gap ÷ 3), kalau 2.5px tetap dipakai luber.
- **Judul "Hasil Pelacakan Pesanan" satu baris di HP** (`track.html`, `@media (max-width: 560px)`): `h3 { flex: 1 }` sebelumnya terjepit di antara tombol Kembali & Cetak Struk jadi pecah 2–3 baris. Diganti `order: -1; flex: 0 0 100%` (dapat barisnya sendiri) + `text-align: left` + `font-size: 1.15rem`; tombol turun ke baris kedua dengan `justify-content: space-between; gap: 12px`. **Di atas 560px tampilan tidak berubah.** Percobaan awal `text-align: center; font-size: 1.05rem` ditinggalkan karena judul justru tampak menggantung di tengah.
- Verifikasi: Chrome headless lewat iframe sementara di 1280px / 820px / 390px — desktop & tablet 3 kolom rata dengan heading sebaseline, HP stack rapi; before/after track disimpan di `scratch/shot-track-before.png` & `scratch/shot-track-after.png`. Harness iframe dihapus, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.97` → `v=1.0.98`.




### **24. Catatan 2 November 2026 (footer: tagline sebaris + Jelajahi dua kolom)**

Fokus: dua request user — tagline "Smart Drip Coffee — seduh kopi enak tanpa ribet." disejajarkan dengan "Home" dan "@kreasiguna", serta daftar Jelajahi (7 item) dibagi dua kolom biar tidak panjang ke bawah.

- **Tagline sebaris dengan item pertama kolom lain** (`style.css` `.ft-brand p`): `margin-top` `12px` → `20px` supaya jarak sesudah baris pertama sama persis dengan `margin-bottom` h4 (20px). Karena `.ft-logo` dan `.ft-grid h4` sudah pakai `clamp()` + `line-height` yang sama dan `.ft-grid` sudah `align-items: baseline`, baris kedua ikut sejajar sendiri. Diukur pakai `Range` ink-box di Chrome headless 1280px: baris 1 logo y5104–5140 vs h4 y5107–5139; baris 2 tagline y5162–5179 vs Home y5163–5181 vs @kreasiguna y5163–5181 → **selisih ≤2px**.
- **Jelajahi jadi 2 sub-kolom 4+3**: markup di 10 halaman dibungkus `<div class="ft-links-cols">` (script Node sekali pakai, sudah dihapus; indent `<nav>` sempat hilang kena regex dan dibetulkan balik). CSS: `.ft-links { display: block }` — **wajib ditulis eksplisit**, karena `nav { display: flex }` global dari header tetap apply kalau `.ft-links` tidak men-set `display`. `.ft-links-cols { display: grid; grid-template-rows: repeat(4, auto); grid-auto-flow: column; column-gap: 18px; row-gap: 11px }` → `grid-auto-flow: column` menjaga urutan baca tetap **kolom-major** (Home/About/History/Products | Brew/Contact/Track Order), bukan zig-zag seperti row-flow. Tinggi kolom turun 244px → 133px.
- Verifikasi: screenshot headless 1280px / 820px / 390px (`scratch/foot-1280.png`, `foot-820.png`, `foot-390.png`) — baris 1 & 2 sejajar di desktop, sub-kolom tetap muat di tablet dan HP. Harness iframe & script sementara dihapus. `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.98` → `v=1.0.99`.


### **25. Catatan 2 November 2026 (judul testimoni + gap home dirapatkan)**

Fokus: copy "What Our Brewers Say" → "What Our Customers Say" (`index.html` ≈226, ejaan dengan `s` jamak — "Customer says" salah secara grammar) dan request user bahwa halaman home "banyak gap", terutama *Preserving the Aroma* → *Featured Selection*.

- **Penyebab gap**: semua section home dapat `padding: 96px 0` dari aturan bersama (`style.css` ≈982), jadi batas dua section = 96 + 96 = 192px whitespace. Diukur dengan harness iframe + `getBoundingClientRect()` di 1280px: jarak teks terakhir step ke-3 ke judul Featured Selection **232px**.
- **Aturan khusus home** (`style.css`, blok baru setelah `.journey-section`): `.advantage-section { padding-bottom: 56px }`, `.mission-snippet + .testimonials-section { padding-top: 56px }`, `.journey-section { padding-top: 56px; padding-bottom: 48px }`. Selector adjacent dipakai supaya `.testimonials-section` di halaman lain tak ikut berubah — dan memang `advantage-section`/`journey-section`/`mission-snippet`/`testimonials-section` **hanya ada di `index.html`** (dicek `grep -l`), jadi aman. `index.html`: inline `padding-top` Featured Selection 96px → 48px.
- **Blok ≤768px (`style.css` ≈1736) menimpa aturan di atas** dengan `padding: 64px 0` → ditambah override home yang sama persis pola di dalamnya (48/48/44) supaya ritmenya seragam desktop–HP.
- Hasil (ink-to-ink, harness `getBoundingClientRect`): advantage→journey 252→172, journey→featured 192→96, mission→testimonials 206→166 (1280px). journey→featured di 390px 137→117. Tinggi total home turun ±210px. Gap hero→advantage (309px) **disengaja tidak disentuh** — itu `min-height: 100vh` hero, bukan padding.
- Verifikasi: screenshot headless 1280px & 390px region perbatasan section (`scratch/home-journey-featured.png`, `home-m-jf.png`) — tidak ada elemen patah/overlap. Harness & screenshot sementara dihapus, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.99` → `v=1.0.101` (1.0.100 dipakai commit judul testimoni).


### **26. Catatan 2 November 2026 (kartu Our Coffee Origins krempet di HP)**

Fokus: screenshot user — di HP dua kartu "Gayo Mountains" / "Priangan Slopes" (`about.html` ≈84) berdesakan, teksnya cuma muat 2–3 kata per baris.

- **Akar masalah bukan di markup about**: `about.html` sudah menulis `style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))"` (harusnya 1 kolom di HP), tapi aturan responsif `.product-grid { grid-template-columns: repeat(2, 1fr) !important }` (`style.css` ≈1761 di ≤768px, ≈1810 di ≤480px) ikut menimpa elemen itu karena kartu origins memakai class yang sama. **`!important` di stylesheet selalu mengalahkan inline style** — itu sebabnya inline-nya tampak tidak berfungsi.
- **Ukur sebelum** (harness iframe 390px): `gridCols "182.5px 182.5px"`, `cardW 183`, lebar teks **123px**, `h3` 2 baris, `p` 6 baris.
- **Perbaikan** (`style.css`, blok baru `@media (max-width: 700px)` sebelum blok 480px): `.origins-section .product-grid { grid-template-columns: 1fr !important; gap: 18px }`. Butuh `!important` juga — kalau tidak, kalah oleh `!important` yang lama; setelah dua-duanya `!important` yang menentukan adalah spesifitas (`.origins-section .product-grid` 0,2,0 > `.product-grid` 0,1,0). **Breakpoint 700px, bukan 768px**, supaya tablet kecil tetap 2 kolom (di 768px teks masih 311px = nyaman) dan hanya HP yang stack.
- **Tidak ada efek ke grid produk lain** (satu-satunya pemakai `.product-grid` selain about: `#featured-grid` di `index.html` dan `#product-grid` di `products.html`): diverifikasi `#featured-grid` di 390px tetap `"177.6px 177.6px"` (2 kolom).
- Hasil sesudah: 390px → `cardW 375`, teks **315px**, `h3` 1 baris, `p` 2 baris; 700px 1 kolom; 768px & 1280px tidak berubah (371px / 580px). Verifikasi visual: screenshot headless about.html 390px (atas + section origins) dan index.html 390px. Harness sementara dihapus, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.101` → `v=1.0.102`.


### **27. Catatan 2 November 2026 (gap brew: Hindari Ini → Latest Coffee News)**

Fokus: user lihat ruang kosong besar antara kartu "Pro Tips / Hindari Ini" dan judul *Latest Coffee News & Tips* di `brew.html`.

- **Tumpuk tiga sumber jarak** (`brew.html` ≈96 + `style.css` ≈984): `.hacks-container` inline `margin-bottom: 100px`, lalu `.news-section { padding: 96px 0 }` — **196px** cuma untuk satu perpindahan bagian, dan 96+96=192px lagi di batas news → feedback. Diukur pakai harness iframe: `gap: 196` (1280px), `164` (390px, margin 100px tetap jalan karena tak pernah di-override blok HP).
- **Perbaikan**: margin inline 100px dihapus (sisa ritme dari padding section saja) + blok baru di `style.css` ≈986: `.news-section { padding-top: 56px; padding-bottom: 56px }` dan `.feedback-section { padding-top: 56px }`; override yang sama (48px) di dalam `@media (max-width: 768px)` karena blok itu men-set ulang `padding: 64px 0` untuk class yang sama. **Aman**: `.news-section` dan `.feedback-section` masing-masing cuma dipakai brew.html (dicek `grep -n` di semua HTML), beda dari `.contact-section`/`.admin-section` yang tetap 96px.
- Hasil: Hindari Ini → judul news **196 → 56px** (1280px) dan **164 → 48px** (390px); news → feedback 218 → 138px; tinggi halaman brew turun ±220px. Verifikasi visual screenshot 1280px & 390px, harness sementara dihapus, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.102` → `v=1.0.103`.


### **28. Catatan 2 November 2026 (perbaikan tampilan halaman History, tanpa gambar baru)**

Fokus: user minta halaman sejarah "diperbagus" tapi masih ragu soal aset — disepakati **pass CSS-only dulu**, urusan foto era diputuskan kemudian. Semua perubahan ada di `<style>` dan markup `history.html`; `style.css` bersama tidak disentuh jadi nol risiko ke halaman lain.

- **Enam section bernomor jadi kartu era** (`.era-card` + `data-era="01..06"`): nomor diambil dari `content: attr(data-era)` jadi prefix angka di `<h2>` dihapus (tidak dobel). Angka samar 130px Playfair `rgba(197,160,89,.14)` di pojok kanan atas, `top:-22px` + `overflow:hidden` supaya terpotong sebagai bleed, bukan tempel. Selector `[data-era] h2 { margin-top: 0 }` menimpa `.history-content h2 { margin-top: 60px }` — **spesifitasnya sama (0,1,1)**, yang menang karena letaknya lebih belakang; kalau blok dipindah aturannya bisa batal.
- **Isi di dalam kartu ikut dinaikkan ke permukaan putih**: `.era-card .region-card { background: var(--white) }` (aslinya `#f9f9f9` → jadi abu di atas krem). `.era-card > :last-child { margin-bottom: 0 !important }` — `!important` wajib karena `img` di section Ethiopia memakai `margin: 20px 0` inline.
- **stats-band**: dari 4 kotak mengambang jadi satu pita `repeat(4,1fr)` dengan `border-right` antar sel + label uppercase 0.76px tracking; di ≤600px jadi 2×2 (`nth-child(2n)` buang border kanan, `nth-child(-n+2)` tambah garis bawah). Angka pindah dari Montserrat ke Playfair biar seirama dengan heading brand.
- **regional-grid 5 kartu tidak yatim lagi**: `@media (min-width:600px) { .region-card:last-child { grid-column: span 2 } }`. Di kontainer 900px grid-nya 2 kolom (`auto-fit minmax(280px,1fr)`), jadi 5 item = 2+2+1; kartu penutup melebar penuh. Dibungkus `min-width` supaya di 1 kolom tidak minta track ke-2.
- **data-table**: zebra `tbody tr:nth-child(even) { background: #fffdf5 }`, sel pertama tebal, border bawah baris terakhir dihapus. `.year-col` dibiarkan (CSS mati dari tabel lama, di luar cakupan).
- **ref-section** jadi catatan kaki: kotak `#fafafa` → tanpa background, `border-top` + judul uppercase kecil.
- **Bug UI yang ikut dibersihkan**: catatan development masih tampil ke pembaca di section timeline — `<p>Scroll ke bawah — versi baru, gampang dibaca di HP:</p>` (sebelumnya `history.html:188`) dihapus. Heading era-voc juga ditulis ulang `&` → `&amp;` (render identik, markup valid).
- **Satu temuan saat verifikasi visual**: di 390px angka samar menabrak judul ("Awal Mula di Ethiopia" jatuh di bawah "01"). Solusi: numeral di HP dikecilkan ke 78px + opacity 0.11 **dan** `.era-card h2 { padding-right: 74px }` supaya judul wrap sebelum zona angka. Desktop tidak terpengaruh.
- Verifikasi: screenshot headless 1280px (5 irisan) + 390px — reveal animation dipaksa tampil lewat `<style>` suntikan di iframe supaya tidak tertangkap fade. JS TOC aktif (`history.html` ≈337) hanya bergantung pada `href`/`id`, jadi perubahan teks heading aman. Harness sementara dihapus, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.103` → `v=1.0.104`.


### **29. Catatan 2 November 2026 (History: latar krem kartu era dilepas)**

Fokus: user suka penomoran eranya tapi merasa warna krem kartu bertabrakan dengan putih (`Images/...725fa1fc-...png`, kartu era 04). Ditawarkan tiga arah (lepas latar / off-white netral / putih+bayangan) dan dipilih **lepas latar krem**.

- **Yang bikin aneh = layering, bukan kremnya**: badan halaman putih → kartu era krem → di dalamnya kartu region & tabel putih lagi, jadi krem-putih-krem bertumpuk. Karena itu `.era-card` kehilangan `background`, `border`, `border-radius`, `padding`, dan `overflow: hidden` — pemisahan antar era sekarang dipegang **angka samar + garis emas di bawah judul + `margin-bottom: 56px`** (44px di HP).
- **Ikut dihapus**: `.era-card .region-card { background: var(--white) }` — override itu dulu dibuat justru supaya kartu region tidak jadi "abu di atas krem"; setelah latar krem hilang, `.region-card` asli (`#f9f9f9` + border `#eee`) malah paling jelas terbaca di atas putih. Aturan `padding` `.era-card` di blok ≤600px juga dihapus karena tanpa kartu ia jadi indentasi palsu di dalam `.container` yang sudah punya padding sendiri.
- **Angka samar**: `top: -22px` → `-14px` (HP `-6px`). Tanpa `overflow: hidden` angka tidak terpotong lagi, jadi posisinya tidak boleh terlalu naik ke margin section sebelumnya.
- **Tetap krem** (satu blok, tidak bertingkat): `.executive-summary` `#fef9e7` dan `.stats-band` `#fffdf5`.
- Verifikasi: screenshot headless 1280px (3 irisan) & 390px — judul tetap wrap sebelum zona angka (`.era-card h2 { padding-right: 74px }` masih aktif di HP), tidak ada tabrakan warna. Harness sementara dihapus, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.104` → `v=1.0.105`.


### **30. Catatan 2 November 2026 (pewarnaan admin disamakan ke palet brand → DI-REVERT)**

Fokus: user minta "perbaiki pewarnaan halaman admin", scope dipilih **samakan ke palet brand** (sidebar cokelat, aksen emas, chart emas). Sudah dikerjakan, sudah di-commit + push (`ec3079a`, v=1.0.106), lalu user bilang **kurang cocok** → dipilih **revert penuh**.

- **Status sekarang**: `admin.html` dan `style.css` **identik byte** dengan `6eb55a6` (dicek `git diff --quiet 6eb55a6 -- <file>`). Semua halaman lain cuma kembali ke referensi `v=1.0.105`, lalu dinaikkan ke `v=1.0.107` — bukan balik ke 1.0.105, karena `?v=1.0.106` sudah sempat terbit dan browser ada yang menyimpan style.css versi brand di bawah query itu.
- **Isi yang sempat dikerjakan dan sekarang hilang lagi** (catatan biar tidak perlu riset ulang): `:root` admin ditukar ke `--primary #6f4e37` / `--warning #c5a059` / `--success #2e7d32` / `--danger #c0392b` / sidebar `#2c1e12` / latar `#f6f2ec` + token baru `--surface-line`, `--input-line`, `--muted #7a6a58`, `--gold-deep #9c7420`, `--danger-on-dark #e06c5f`; Google Fonts (Inter/Montserrat/Playfair) ditambahkan — sebelumnya `body { font-family:'Inter' }` tidak pernah punya `<link>` font jadi diam-diam jatuh ke fallback; chart `#3498db` → emas; chip biru `#e3f2fd`/`#1565c0` → class `.chip` krem; pagination `#e0e0e0` → `#efe8dd`; ±22 abu dingin inline (`#888/#999/#777/#666/#444/#ccc/#eee/#ddd/#f8f9fa/#eef2f7`) diganti token; `.admin-section { border-top }` di `style.css:1442` ikut dihangatkan (class itu hanya dipakai admin).
- **Dua bug kontras yang ikut kembali bersama revert** — masih terbuka, bukan selera: (1) `.status-badge { color: white }` dipaksa ke semua badge, padahal `PENDING` (`var(--warning)` = `#f1c40f`) dan `HIDDEN` (`#ffeaa7`) berlatar kuning → ≈1.5:1, praktis tidak terbaca. Solusi yang sudah teruji: buang `color:white` dari `.status-badge`, pindahkan pasangan latar+teks ke class (`bg-pending` krem-teksgelap, `bg-shipped`, `bg-done`, `bg-cancel`, `bg-muted`) dan pakai di 4 template JS: status order, stok AVAILABLE/SOLD OUT, event LIVE/OFF, feedback LIVE/HIDDEN. (2) `.btn-secondary` diwarisi dari `style.css` (teks + border **putih**, memang untuk hero gelap) dipakai di 3 modal admin (`Cancel`/`Batal`/`Close`) → nyaris tak terlihat di atas modal putih. Solusi: override lokal `.btn-secondary { border:2px solid var(--primary); color:var(--primary); background:transparent }` di blok `<style>` admin (letaknya setelah `<link>` jadi menang spesifitas setara).
- **Verifikasi yang sudah dilakukan waktu itu** (pola harness layak pakai lagi): screenshot headless 1280px untuk kelima tab + layar login + modal Order Details + modal Product, dan 390px untuk stats/orders, lewat iframe `scratch/ashot.html` yang memaksa `showSection(sec)` dan meng-klik `[onclick^="viewOrder"]`. Catatan teknis: di halaman luar harness, `const top = ...` melempar SyntaxError karena `top` restricted global — pakai nama lain. Data Supabase benar-benar termuat jadi badge asli teruji.
- **Temuan kecil yang sengaja tidak disentuh**: template pagination feedback menulis `disabled style="opacity:0.4; cursor:not-allowed;"` di belakang atribut `style` yang sudah ada → atribut `style` kedua dibuang parser, jadi tombol page yang disabled tidak pernah meredup. Bug markup, bukan warna.
- Verifikasi revert: `git diff --quiet 6eb55a6 -- admin.html style.css index.html` (identik), `npm run check:assets` OK (11 halaman, 22 referensi, v=1.0.107). CRLF dipertahankan. Cache `v=1.0.105` → `v=1.0.107`.


### **31. Catatan 3 November 2026 (filter kategori pesanan di Pesanan Saya)**

Fokus: user minta tombol kategori ala e-commerce ("diproses, dikirim, selesai") di halaman akun biar gampang nyari pesanan.

- **Tab filter di `account.html`** (`#orders-filter`, di bawah judul section Pesanan Saya): `Semua · Menunggu · Diproses · Dikirim · Selesai · Dibatalkan`, tiap tab ada hitungan jumlah (`.acc-filter-count`) yang dihitung ulang tiap render. Gaya pill mengikuti pola `.toc-inner a` (history.html); bar di-`overflow-x:auto` jadi bisa digeser di HP dan scrollbar-nya disembunyikan. Bar `hidden` by default dan hanya diperlihatkan `loadOrders()` kalau pesanan ada — user kosong tidak melihat tab sia-sia.
- **Filtering client-side**: `accOrders` sudah di-fetch penuh, jadi ganti tab cukup panggil `renderOrders()` ulang. Grup status di `ORDER_FILTER_GROUPS` — `PROCESSING` = `CONFIRMED`/`PAID`, `COMPLETED` = `COMPLETED`/`DELIVERED`, case-insensitive, status kosong dianggap `PENDING`. Index asli dipertahankan (`map((o,i)=>({o,i}))`), jadi `toggleOrderDetail`/`accReorder`/`accRateItem` tetap menunjuk `accOrders[idx]` yang benar walau daftar tersaring; detail yang sedang terbuka dipaksa ditutup (`accOpenIdx = -1`) saat ganti tab karena innerHTML di-render ulang. Kategori kosong → empty state "Tidak ada pesanan dengan kategori ini." + tombol Tampilkan Semua; empty state "Belum ada pesanan" (lama) pindah ke `renderOrders()` juga.
- **Status Diproses dibuka**: `STATUS_STYLES` ditambah `CONFIRMED`/`PAID` (label "Diproses", chip `#ffe5cc`/`#92400e`) dan `DELIVERED` (label "Selesai"); timeline detail (`doneCount`/`currentIdx`) dan `noteMap` ikut menangani status itu. Admin diberi opsi `CONFIRMED` di dropdown filter **dan** dropdown ubah status, plus warna badge baris `#d35400` (putih di atasnya ≈4.1:1; `#e67e22` cuma ≈3:1) — tanpa ini tab "Diproses" mustahil terisi karena admin sebelumnya cuma punya 4 status.
- **CSS baru `style.css`**: `.acc-filter-bar` / `.acc-filter-btn` / `.acc-filter-count` ditaruh setelah `.acc-order-actions`; tidak ada risiko spesifitas karena `.hidden` global memakai `display:none !important` (`style.css:1607`) walau aturan `.acc-filter-bar{display:flex}` ditulis setelahnya.
- Verifikasi: sintaks inline script `account.html`+`admin.html` lewat `new Function`, brace balance `style.css` 888/888, uji logika filter terhadap 8 status contoh (semua grup sesuai harapan), `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.107` → `v=1.0.108` di 11 halaman sekaligus — `check-assets.js` menuntut versi identik antar halaman **dan** antar aset (`style.css` + `app.js`), makanya `app.js` ikut naik padahal filenya tidak diubah.


### **32. Catatan 3 November 2026 (filter kategori ulasan di Ulasan Saya)**

Fokus: lanjutan fitur filter — bagian **Ulasan Saya** dikasih kategori `Semua · Sudah Dibintangi · Belum Dibintangi`, mengikuti pola Pesanan Saya.

- **Konteks data (dicek read-only langsung ke Supabase)**: tabel `feedback` berisi 12 baris, **semuanya rating 5** — tidak ada rating 0/kosong, dan semua jalur insert (`rateOrderProduct`, `submitDirectReview`) memaksa rating ≥1. Artinya kalau "belum dibintangi" didefinisikan sebagai nilai rating 0, tab-nya bakal selalu kosong. Ditawarkan ke user, dipilih: **"Belum dibintangi" = produk dari pesanan Selesai yang belum pernah kamu ulas**.
- **`buildUnratedList()`**: ambil `accOrders` berstatus `COMPLETED`/`DELIVERED`, parse item pakai `parseTrackItems` asli, cocokkan nama → katalog via `findProductByName` asli (exact + fuzzy), lalu buang yang sudah punya feedback dengan pasangan `order_id`+`product_id` — set-nya dibangun dari `accReviews` yang sudah di-fetch, jadi **tanpa query Supabase tambahan**. Produk dobel dalam 1 order di-dedupe per order; produk yang sudah lenyap dari katalog dilewati (tombol rate pasti error); `product_id` string vs number aman karena key object otomatis di-string-kan; order beda dengan produk sama → 2 entri, karena rating memang per order.
- **Tab & render**: `#reviews-filter` (bar `hidden` kalau ulasan + belum-dinilai sama-sama kosong) memakai ulang `.acc-filter-bar` / `.acc-filter-btn` / `.acc-filter-count` — **CSS tidak berubah sama sekali**. `renderReviews()` merender kartu ulasan dengan index asli dipertahankan (Ubah/Hapus tetap menunjuk `accReviews[i]` yang benar) lalu kartu belum-dinilai (bintang kosong, teks "Belum dibintangi · Order ORD-…", tombol `.acc-btn-rate` ★ Beri Ulasan → `accRateUnrated()` → `rateOrderProduct`). Tab "Semua" = ulasan dulu, kartu belum-dinilai di bawahnya. Empty state dibedakan: benar-benar kosong → "Belum ada ulasan…"; kategori yang kosong → "Tidak ada ulasan dengan kategori ini." + tombol Tampilkan Semua.
- **Refresh setelah rating**: `rateOrderProduct` (app.js) tidak punya callback, tapi **semua** jalur tutup modal lewat `closeRateModal()` (ikon ×, tombol Batal, dan tombol Tutup di layar sukses). `window.closeRateModal` dibungkus di account.html: kalau modal tadi dibuka dari tab ini (`accRateFromReviews`), `loadReviews()` dipanggil ulang → item pindah ke "Sudah Dibintangi" dan hitungan tab ikut update. Rating dari detail Pesanan Saya tidak kena flag-nya, jadi perilaku lama tidak berubah.
- **Verifikasi**: 8 unit test `buildUnratedList` memakai `parseTrackItems`/`findProductByName` **asli** dari app.js — catatan: regex stub pertama salah karena format item di DB adalah `(x2)` **berhuruf x**, bukan `(2)`, sehingga 4 tes sempat gagal palsu (bug di test, bukan di kode) — setelah dibetulkan semua lulus. Sintaks inline script lewat `new Function` 0 error, `npm run check:assets` OK (11 halaman, 22 referensi), CRLF & UTF-8 utuh. Cache `v=1.0.108` → `v=1.0.109` di 11 halaman.


### **33. Catatan 3 November 2026 (konfirmasi sebelum logout)**

Fokus: user minta logout tidak langsung — muncul pertanyaan "apakah kamu yakin ingin logout?" dulu.

- **Kenapa perlu**: tombol **Keluar** di sidebar akun (`account.html`) dan item **Logout** di dropdown header (dibuat `updateAuthUI()` di `app.js`) langsung memanggil `handleLogout()` tanpa halangan — gampang kepentok pas scroll di HP. Admin sudah duluan punya konfirmasi (`admin.html:540`, `confirm('Are you sure you want to logout?')`), jadi cuma sisi user yang bolong.
- **Solusi**: satu baris di `app.js` `handleLogout` → `if (!confirm('Apakah kamu yakin ingin logout?')) return;` dan **letaknya sebelum blok `try`** — ini penting, karena blok itu menghapus `coffee_cart`, `checkout_form_data`, `customer_profile`, `recent_orders` dari localStorage; kalau konfirmasinya ditaruh di dalam `try`, cancel sudah keburu menghapus data guest.
- **Kenapa `confirm()` native, bukan modal brand**: konsisten dengan pola di seluruh proyek (`Hapus ulasan ini?`, `Hapus alamat ini?`, hapus pesanan/produk/event di admin), satu edit menutup dua titik panggil sekaligus, dan tanpa CSS/markup baru. Modal kustom memang lebih cantik, tapi untuk dialog yang tampil 1 detik biayanya tidak sepadan — kalau nanti mau diganti, tinggal pakai elemen `.hidden` mengikuti pola `acc-edit-modal`.
- **Jangkauan**: grep memastikan `handleLogout` cuma dipanggil dari dua titik itu, tidak ada logout otomatis yang ikut kena konfirmasi; `admin.html` sengaja tidak disentuh karena sudah ada.
- Verifikasi: `node --check app.js` lolos, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.109` → `v=1.0.110` di 11 halaman.


### **34. Catatan 3 November 2026 (popup logout diperbagus jadi modal brand)**

Fokus: user minta popup logout diperbagus — konfirmasi `confirm()` native (entri 33) diganti modal kustom senada brand.

- **Modal yang sudah ada dimanfaatkan, bukan dibuat baru**: proyek ternyata sudah punya modal konfirmasi generik `#confirm-modal-backdrop` (app.js, dipakai hapus keranjang lewat `showRemoveConfirm`) lengkap dengan CSS sendiri (kartu putih radius 16, backdrop blur, animasi `modalSlideIn`). Fungsinya diumumkan jadi **`showConfirmModal(opts) -> Promise<boolean>`** dengan opsi `title`, `message`, `yesLabel`, `noLabel`, `icon`, `variant`. `showRemoveConfirm(name)` tinggal jadi pembungkus tipis dengan copy lama persis, jadi dialog hapus keranjang tidak berubah isinya sama sekali.
- **Ikon**: `CONFIRM_ICONS` (path SVG gaya Feather sesuai project: `logout`, `trash`) dirender ke kotak `.confirm-modal-icon` — lingkaran 56px, latar emas lembut `rgba(197,160,89,.16)`, ikon warna `--wood-warm`. Kalau opsi `icon` kosong, kotak ikon disembunyikan pakai class `hidden` (aturan global `display:none !important`).
- **Tombol "Ya"**: default tetap merah `.btn-confirm-remove` (perilaku lama); `variant: 'primary'` menambahkan class `.btn-confirm-primary` → latar `--coffee-dark #2c1e12` + teks putih (≈15:1 — jauh lebih aman daripada emas `#c5a059` yang cuma ≈2.3:1) dan hover `#1c130b`. Spesifitas `.btn-confirm-remove.btn-confirm-primary:hover` (0,3,0) mengalahkan `:hover` merah lama.
- **`handleLogout`**: `await showConfirmModal({ icon: 'logout', title: 'Keluar dari akun?', message: 'Sesi loginmu akan berakhir dan keranjang belanja di perangkat ini akan dikosongkan.', noLabel: 'Batal', yesLabel: 'Ya, Keluar', variant: 'primary' })`, dan batal → `return` **sebelum** blok `try` yang menghapus `coffee_cart` dkk. dari localStorage (prinsip yang sama dengan entri 33). `confirm()` native dihapus. Karena modal di-inject `app.js`, satu implementasi menutup sidebar akun **dan** dropdown header di semua halaman; `admin.html` tetap punya konfirmasi miliknya sendiri.
- **Aksesibilitas**: backdrop diberi `role="alertdialog"`, `aria-modal`, `aria-labelledby="confirm-modal-title"`; kotak ikon `aria-hidden`. Escape, klik backdrop, dan tombol batal semuanya melewati resolver Promise yang sama (`_removeConfirmResolver` tunggal, sudah pola itu dari awal) — tidak ada jalur yang bisa meninggalkan resolver nyangkut.
- Verifikasi: harness DOM mini dengan 20 asersi — copy lama dialog hapus keranjang persis, teks/judul/label ikon, variant primary terpasang saat logout & terlepas saat dibuka tanpa variant, resolve `true`/`false`, dan `handleLogout` dipastikan pakai modal (bukan `confirm()`) sambil tetap `auth.signOut()` + `reload` — semua lulus. Ditambah `node --check app.js`, brace CSS 892/892, `npm run check:assets` OK (11 halaman, 22 referensi). CRLF utuh. Cache `v=1.0.110` → `v=1.0.111`.


### **35. Catatan 3 November 2026 (tagline footer: "Setiap tetes, ada cerita")**

Fokus: user ganti judul besar di blok CTA footer.

- **Teks lama** `Satu cangkir,` / `sejuta cerita.` → **baru** `Setiap tetes,` / `ada cerita`. Titik di akhir sengaja **tidak dipakai** (ikut persis seperti yang ditulis user); kalau mau dikembalikan tinggal tambah `.` di dalam `<em>`.
- **Struktur markup tidak berubah**: baris pertama tetap teks biasa, baris kedua tetap `<em>` — dan `.ft-title em { color: var(--gold-premium) }` (`style.css` ≈1641) yang bikin baris kedua jadi emas. Jadi "ada cerita" otomatis ikut bergaya emas miring Playfair seperti sebelumnya, tanpa perlu sentuh CSS.
- **Yang diubah 10 halaman**, bukan 11: blok `.ft-cta` ini ada di semua halaman publik + account/cart/checkout/track; `admin.html` memang tidak punya footer ini (dicek `grep -rn "sejuta cerita" *.html` → 0 sisa, dan `Setiap tetes,` muncul tepat 1x per file).
- Verifikasi: `git diff` memastikan hanya 10 baris `ft-title` yang berubah (pekerjaan filter pesanan/ulasan & modal logout di `account.html` tidak ikut kesenggol). Screenshot headless footer `index.html` 1280px & 390px. `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.111` → `v=1.0.112`.


### **36. Catatan 3 November 2026 (eyebrow footer diganti + pecahan baris di HP dirapikan)**

Fokus: user minta teks kecil di atas tagline footer ("Punya ide? Bawa ke sini.") diganti biar tidak ketahuan copy-paste dari web lain, lalu tulisan baru itu ternyata pecah jelek di HP.

- **Teks**: `Punya ide? Bawa ke sini.` → `Punya ide atau masukan? Kami siap mendengar.` (persis usulan user). Dipasang di 10 halaman — sama seperti `ft-title`, `admin.html` tidak punya blok `.ft-cta`. `.ft-eyebrow` dipakai hanya di situ (grep: 10×), jadi tidak ada efek samping ke tempat lain.
- **Masalah yang muncul**: uppercase + tracking bikin teks 44 karakter itu tidak muat 1 baris di HP, dan browser memecahnya jadi "PUNYA IDE ATAU MASUKAN? KAMI SIAP" / "MENDENGAR." — satu kata yatim di baris kedua, terlihat rusak.
- **Angka hasil pengukuran** (bukan tebakan; harness `--dump-dom` yang nulis hasil ke dokumen top, bukan iframe — `--dump-dom` cuma men-serialize dokumen teratas). Ruang tersedia di viewport 390px = **336px**. Lebar teks diukur dengan node klonan `white-space:nowrap; width:auto` (penting: `getBoundingClientRect().width` pada `<p>` blok mengembalikan lebar *kontainer*, bukan lebar teks): **466px** @tracking 3px, **404px** @1.6px, **387px** @1.2px. Artinya supaya muat 1 baris tracking harus nyaris 0px — bukan solusi.
  - Catatan: aturan praktisnya ≈1px lebar per karakter per 1px tracking (44 karakter ≈ 44px per 1px). Perkiraan awal saya "turunkan letter-spacing kemungkinan cukup" ternyata SALAH dan sudah dikoreksi pakai angka di atas.
- **Fix yang dipasang** (`style.css`, di dalam blok `@media (max-width: 600px)` footer yang sudah ada, bukan breakpoint baru):
  `.ft-eyebrow { letter-spacing: 2.2px; text-wrap: balance; }`
  Tracking sedikit diturunkan (masih terasa "eyebrow", hemat ±35px) + `text-wrap: balance` supaya pecahannya jadi dua baris seimbang, bukan satu kata yatim.
- **Verifikasi visual**: 390px → `w=351 h=42 lines=2` render "PUNYA IDE ATAU MASUKAN?" / "KAMI SIAP MENDENGAR." (kata yatim hilang); 1280px → `w=466 h=21 lines=1` (desktop tidak berubah sama sekali, fix-nya cuma di dalam media query).
- **Kalau browser target tidak mendukung `text-wrap: balance`** (Safari lama), fallback-nya cuma kembali ke pecahan awal — tidak ada layout yang rusak. Masih aman.
- Verifikasi lain: `npm run check:assets` OK (11 halaman, 22 referensi). CRLF dipertahankan. Cache `v=1.0.112` → `v=1.0.113`.


### **37. Catatan 3 November 2026 (emoji di modal Detail Pesanan → sprite SVG)**

Fokus: user tanya apakah halaman admin sebaiknya ganti emoji dengan SVG. Setelah dihitung, yang layak cuma satu blok — sisanya dibiarkan.

- **Kenapa tidak semuanya**: `admin.html` punya 13 baris ber-emoji, 8 di antaranya menumpuk di satu tempat (label vertikal di `viewOrder()`, sekarang `admin.html:1313-1325`). Di situ emoji paling kelihatan rusak: warnanya ikut font emoji OS (Segoe UI Emoji) jadi tidak bisa diwarnai, tinggi/titik dasar tiap glyph beda-beda sehingga kolom tidak rata, dan alamat panjang melipat ke baris kedua yang **nabrak di bawah ikon**. Yang tidak disentuh dan alasannya: `🔴 LIVE` (badge status, 1 glyph), `⚠️` di chip Evaluasi Produk, `☕` di chip nama produk, `☕`/`💬` di dalam `<option>` filter (option tidak bisa berisi markup), dan `★`/`☆` rating — dua yang terakhir itu **glyph tipografi biasa, bukan emoji**, sudah konsisten, jangan diubah.
- **Sprite, bukan inline**: 8 `<symbol id="ai-*" viewBox="0 0 24 24">` ditaruh sekali tepat setelah `<body>` (`admin.html:109-122`), tiap label jadi 1 baris `<svg class="adm-ico" viewBox="0 0 24 24"><use href="#ai-user"/></svg>`. Kalau inline, tiap ikon ±5 baris di dalam string `innerHTML` template — gendut dan tidak bisa dipakai ulang.
  - **PENTING**: sprite diparkir `position:absolute;width:0;height:0;overflow:hidden`, **bukan `display:none`** — ada browser yang tidak me-resolve `<use>` ke dalam sprite yang induknya `display:none`. Jangan "dirapikan" jadi `display:none`.
- **Ikonnya Feather (stroke, MIT-style) dan memakai ulang `.adm-ico` yang sudah ada** (`admin.html:94`: `width:1em; stroke:currentColor; fill:none; stroke-width:2`) — jadi ukurannya ikut ukuran font dan tidak perlu CSS ikon baru. Path `package` memang sudah ada di nav Products; duplikasi ini disengaja, nav-nya statis dan tidak ikut direfactor.
- **CSS baru 3 baris** (`admin.html:99-101`, setelah `.adm-dot`): `.rcpt-line { display:flex; align-items:flex-start; gap:9px; margin:0 0 9px }` + ikon `margin-top:0.22em` + `.rcpt-line > span { flex:1 1 auto; min-width:0 }`. `min-width:0` itu yang bikin teks panjang melipat di kolomnya sendiri, bukan di bawah ikon. Tiap label sekarang `<span>`-nya dibungkus — kalau lupa bungkus, `<br>` di baris Items jadi flex item aneh.
- **Warna `#7f8c8d`**, bukan palet brand: tema admin masih biru/slate (`--admin-sidebar:#2c3e50`) karena re-theme brand di §30 sudah di-revert. Jadi ikonnya grey slate satu keluarga, bukan `--wood-warm`.
- **Cara verifikasi (reusable, penting)**: `viewOrder()` tidak bisa dipanggil langsung dari harness karena `adminSupabase` itu `const` (`admin.html:501`) sehingga tidak bisa di-stub. Jalur yang dipakai: harness di `scratch/` me-`fetch('../admin.html')`, **ekstrak template literal aslinya** dari sumber (anchor `"order-details-content').innerHTML = \`"` sampai penutup `` `; `` — aman karena backtick bersarang di dalam template ditutup oleh `` ` : '-'}``, bukan `` `; ``), lalu render dengan `new Function('data', 'return \`' + tpl + '\`')` pakai data palsu (alamat 4 baris + note panjang + 3 item) ke dalam iframe `admin.html`. Jadi yang diuji **persis kode yang dikirim**, bukan salinan yang bisa melenceng. Modal dipaksa `display:block` + `#admin-login-screen` disembunyikan biar hasil screenshot pendek.
- **Angka hasil**: 8 baris label, `emojiLeft=0`, semua `<use>` resolve (`useW/useH` 11-15px — bukan kosong), posisi x ikon `241,241,241,241` di list luar dan `251,251,252` di dalam dua kotak (selisih 10px = padding kotak, jadi kolomnya konsisten), tinggi baris 26px (1 baris) / 51px (2 baris) / 102px (Items 3 baris). Screenshot 600px dan 430px: kolom ikon rata, alamat melipat rapi di kolom teks.
- Cek lain: `<svg>` balance 18/18, `id="ai-*"` tidak tabrakan di 11 halaman, `.rcpt-line` tidak dipakai di file lain, `npm run check:assets` OK. Cache `v=1.0.113` → `v=1.0.114`.


### **38. Catatan 3 November 2026 (sisa emoji admin jadi SVG + fix kontras badge)**

Fokus: lanjutan entri 37 — user lewat pertanyaan memilih "ganti **semua** ke SVG" dan untuk warna "bug kontras dulu aja" (palet tidak disentuh). Hasil akhir: scan menyeluruh (literal **dan** entity HTML — `&#9888;`, `&#9749;`, dll yang berdigit pendek sempat kelewat di scan awal) → **0 emoji tersisa** selain `★☆` rating yang memang tetap jadi teks.

- **Yang diganti di commit ini** (entri 37 cuma modal Detail Pesanan):
  - **Nav sidebar** 5 item → `bar-chart-2`/`package`/`shopping-cart`/`calendar`/`message-square`; **judul kartu statistik** 4 → `trending-up`/`clipboard`/`eye`/`clock`; **brand ☕** (login `KG Admin` + mobile header `KG ADMIN`) → ikon cangkir kopi custom; **tombol close sidebar** → `x`.
  - **Tombol Download Excel** → `download` (tombolnya sudah `inline-flex; gap:5px`, jadi langsung rapi).
  - **Search order**: `🔍` ada di `placeholder` yang **tidak bisa memuat SVG** → ikon `search` diposisikan absolut di dalam pembungkus `position:relative` (15px, `left:11px`) + input `padding-left:34px`. Placeholder jadi teks polos "Search Order ID / name / phone...".
  - **Label LIVE event** (checkbox) & **badge LIVE events** → `.adm-dot` (`fill:currentColor; stroke:none`) merah `#e74c3c`/`#c0392b` — `.adm-dot` baru dipakai di sini.
  - **Stat "Arsip Evaluasi"** + **chip "Evaluasi Produk"** → `alert-triangle`; **chip nama produk** → ikon kopi.
  - **`<option>` tidak bisa memuat markup** (alasan entri 37 membiarkannya): solusinya bukan dibiarkan ber-emoji, tapi **emoji dihapus dari teksnya** — 5 opsi filter feedback + 2 opsi filter produk (HTML) + 1 di JS `sel.innerHTML`. Teksnya tetap jelas dari konteks label "Filter Tampilan:"/"produk".
  - Yang **tidak** diubah: `★☆` rating (glyph tipografi, sudah konsisten dengan halaman akun/track) — sama seperti entri 37.
- **Fix kontras** (keputusan user: perbaiki bug saja, jangan recolor — rebrand entri 30 sudah pernah di-revert):
  - **`.status-badge`** — `color:white` dibuang dari aturan dasar (saran entri 30). Tiap pemakaian kini punya pasangan latar+teks eksplisit, hue dipertahankan:
    - **Orders**: PENDING `#f1c40f`+`#2c1e12` (≈9.7:1), COMPLETED `#2ecc71`+`#2c1e12` (≈7.6:1); CONFIRMED `#bf4a00`, SHIPPED `#2a7ab8`, CANCELLED `#c0392b` — tiga-tiganya **digelapkan 1-2 step dari hue aslinya** (`#d35400`/`#3498db`/`#e74c3c`) karena di latar terang itu teks putih (≈3.4-4.1) *dan* teks gelap (≈3.9-4.4) sama-sama gagal 4.5; dengan gelap + putih ≈4.6-5.4 ✓. Makna warna tetap identik (oranye=konfirmasi, biru=kirim, merah=batal).
    - **Stock**: AVAILABLE `#2ecc71`+gelap (7.6:1), SOLD OUT `#c0392b`+putih (5.4:1, dulu putih di `#e74c3c` ≈3.8).
    - **Events**: inline `color:white` → `#2c1e12` (LIVE hijau ≈7.6:1; OFF `#7f8c8d` ≈4.6:1 — dulu putih ≈3.1-3.5).
    - **Feedback LIVE/HIDDEN**: `#55efc4`/`#ffeaa7` + `#2c1e12` (≈11:1 & ≈13:1 — dulu putih ≈1.7 & ≈1.3, paling parah).
  - **`.btn-secondary`** — definit dari `style.css` memang gaya hero (border+teks putih) untuk latar gelap; dipakai di 3 modal admin (Cancel/Batal/Close) yang latarnya putih → nyaris tak terlihat. Override di style lokal admin (setelah link, jadi menang cascade): border/teks `#2c1e12`, hover kebalikannya. Tidak memengaruhi halaman lain karena aturannya lokal.
- **Verifikasi**: scan ulang `total: 0` (di luar ★☆); brace style admin 55/55; kedua script inline parse OK (`new Function`); `npm run check:assets` OK (11 halaman, 22 referensi); CRLF utuh di 11 file. Cache `v=1.0.114` → `v=1.0.115`.
- **Catatan interleaving**: sesi ini berjalan bersamaan dengan sesi entri 37 di file yang sama. CSS `.adm-ico`/`.adm-dot`, override `.btn-secondary`, dan pembuangan `color:white` `.status-badge` ditulis di sini tapi ikut ter-stage ke commit `c25b601` (entri 37 menyebutnya "yang sudah ada") — tidak menduplikasi, hanya urutan commit-nya yang saling menyusul. Modal Detail Pesanan yang dikerjakan entri 37 tidak tersentuh di commit ini.


### **39. Catatan 3 November 2026 (hangatkan netral admin — sidebar & warna fungsional tetap)**

Fokus: user kembali minta ganti warna admin setelah entri 30 di-revert. Pelajaran entri 30: waktu itu user ingat "hitam di kiri, krem di kanan" dan kurang cocok — jadi kali ini scope dibatasi lewat tanya jawab: **hanya netral yang dihangatkan**, sidebar slate + warna fungsional tidak disentuh, dan **preview screenshot dulu** sebelum commit.

- **Yang diubah** (keputusan user: "Hangatkan netral saja"):
  - `admin.html` — 74 penggantian dari 15 token warna: `--admin-bg`/`table th`/filter bar `#f8f9fa` → `#f7f5f0`; border `#eee` → `#eae3d7` (12×), `#ddd` → `#ded6c9` (3×), `#ccc` → `#d4cbbe` (15×); teks redup `#888` → `#877a6b` (17×) plus `#999`/`#777`/`#666`/`#444`/`#aaa` ke padanan yang se-luminans; pagination `#e0e0e0` → `#e4ddd0` dan halaman aktif `#2d3436` → `#2c1e12` (senada `.btn-secondary`); latar scroll modal `#fafafa` → `#f9f7f2`; kotak Receipt `#eef2f7` → `#f0ebe2`; badge OFF `#7f8c8d` → `#938a7e` — nilainya dipilih yang luminans ≥0.25 supaya teks gelap `#2c1e12` tetap lolos ≥4.5:1 (kandidat lebih gelap seperti `#8a8074` cuma ≈4.1:1, gagal).
  - `style.css:1442` — `.admin-section` border-top `#ddd` → `#ded6c9`; class itu hanya dipakai admin, jadi satu-satunya sentuhan ke CSS situs.
- **Yang tidak disentuh**: sidebar `--admin-sidebar:#2c3e50`, semua `--primary/success/warning/danger`, chart biru, pasangan badge kontras entri 38, putih kartu, cokelat brand (`#3d2b1f`, `#d4af37`), dan tint semantik (`#e3f2fd`, `#e8f5e9`, `#fff3e0`, `#fff8eb`).
- **Kenapa tidak mengulang entri 30**: yang diingat user dari kegagalan itu "hitam di kiri + krem di kanan" — sidebar `#2c1e12` dan penambahan font Google ikut andil bikin kesannya drastis. Kali ini sidebar tetap slate dan font tidak ditambah: yang berkesan cuma "ruangannya jadi hangat", identitas dashboard (biru aktif, badge, chart) tidak berubah.
- **Preview sebelum commit** (proses yang tidak ada di entri 30): harness `scratch/ashot.html` — iframe `admin.html`, login dipaksa disembunyikan dari luar lalu `showSection(stats|orders)` dipanggil, polling sampai data Supabase asli termuat (`stat-revenue` diawali "Rp" / tabel orders sudah ada `<tr>`), kemudian Chrome headless `--headless=new --virtual-time-budget=30000 --screenshot` dengan `--allow-file-access-from-files` (wajib, supaya harness file:// boleh menyentuh DOM iframe-nya) dan `--user-data-dir` terpisah (kalau tidak, Chrome yang sedang terbuka bikin prosesnya diam-diam gagal). 4 screenshot `before-*`/`after-*` (1280px, tab Statistics + Orders, data asli 39 orders) ditunjukkan ke user untuk dibandingkan sebelum commit.
- Verifikasi: scan sisa warna dingin = 0, script inline parse OK, brace admin 55/55 dan `style.css` 893/893, `npm run check:assets` OK (11 halaman, 22 referensi), CRLF utuh. Cache `v=1.0.115` → `v=1.0.116`.


### **40. Catatan 4 November 2026 (poles bagian Feedback admin — ikon SVG, avatar, fix pagination)**

Fokus: user minta polish bagian Feedback admin.html — visual lebih enak, ikon SVG, poles umum — dengan alur preview dulu (screenshot sebelum commit) seperti entri 39.

- **Yang diubah** (semua di `admin.html`, gaya lokal + template `filterFeedback`):
  - **Tombol aksi baris** — teks `Hide`/`Approve` + `Del` → tombol ikon SVG (`eye-off` untuk yang LIVE = sembunyikan, `eye` untuk yang hidden = tampilkan, `trash` untuk hapus) dengan tooltip `title`; class baru `.btn-icon` (padding inline-flex). Alasan: teks "Del" rapuh terhadap lebar kolom, ikon seragam dengan nav sidebar.
  - **3 chip statistik** — Total dapat ikon `message-square`, Avg Rating ikon bintang terisi (`fill:currentColor; stroke:none` override `.adm-ico`), Arsip sudah `alert-triangle`; chip jadi `inline-flex; gap:6px` supaya ikon-teks rata.
  - **Avatar inisial** — lingkatan `.fb-avatar` 28px `#2c1e12` berisi huruf depan nama (aditia→A, Feri→F…), `Anonymous`→A.
  - **Hover baris** — `.table-wide tbody tr:hover` `#f7f5f0` + transisi 0.15s. Baris eval ≤3★ dipindah dari inline `style` ke class `fb-eval-row` (inline style menang cascade sehingga hover tidak bisa menimpanya) dengan aturan sendiri: dasar tint oranye `rgba(255,243,224,.4)`, hover `#fff3e0`.
  - **Kolom pesan** — warna `#4a3f35`, `line-height:1.45`, pesan kosong tampil `-` (dulu kosong melompong).
  - **Bug pagination** — tombol disabled nulis `disabled style="opacity:0.4..."` sebagai attribute **kedua** `style`; parser HTML mengabaikan attribute kedua, jadi opasitas 40% tidak pernah terpakai (tombol «/Prev tetap solid). Digabung jadi satu `style` + `disabled` terpisah — diverifikasi visual: « & ‹ Prev kini pudar di `after-feedback-full.png`.
  - **Empty state** — kalau filter cocok 0 baris: ikon chat + "Belum ada feedback" + subteks, bukan satu baris teks polos.
- **Harness**: debug sempat menampilkan screenshot seolah section Orders yang tampil padahal banner bilang `want=feedback vis=sec-feedback` — ternyata run debug terakhir benar (Feedback tampil), yang ke baca Orders adalah file lama; harness kini menyembunyikan banner `#dbg` otomatis saat `READY` supaya before/after bersih. Tinggi iframe dinaikkan sementara ke 1750px untuk memotret pagination (di bawah fold 900px), lalu dikembalikan.
- **Verifikasi**: 2 script inline parse OK, brace style admin 61/61, scan sisa `disabled style=` = 0, `npm run check:assets` OK, CRLF utuh. 3 screenshot (`before-feedback.png`, `after-feedback.png`, `after-feedback-full.png`) ditunjukkan ke user → approval "Ya boleh". Cache `v=1.0.116` → `v=1.0.117`. File scratch/ tidak ikut di-stage.


### **41. Catatan 4 November 2026 (Feedback admin: header, kartu statistik, bar filter dirapikan)**

Fokus: user kirim screenshot bagian Feedback admin dan minta "perbagus". Yang dikerjakan cuma zona header + statistik + filter di `admin.html` — tabel, pagination, dan JS `filterFeedback()` tidak disentuh.

- **Font brand dipasang di admin** — `admin.html:21` sudah menulis `font-family:'Inter'` dan judul pakai Montserrat, tapi halaman admin satu-satunya yang **tidak** menarik Google Fonts, jadi semuanya diam-diam jatuh ke font sistem. Ditambah `preconnect` + `css2?Inter+Montserrat`. Ini mengubah metrik teks di SELURUH dashboard (bukan cuma Feedback) — kalau tidak suka, buang 4 baris `<link>` di head admin.html, sisanya tetap jalan.
- **3 chip statistik → kartu statistik** — dulu pill inline `background:#e3f2fd/#e8f5e9/#fff3e0` warna Material yang tidak nyambung sama palet kopi. Jadi kartu `ikon + label + angka` dengan tint hangat: total `#f4efe7`/`#6f4e37`, rating `#fbf5e6`/`#a8811f` (gold brand), arsip `#fdefe7`/`#c25a25`. Bintang `&#9733;` di belakang angka Avg Rating dihapus — sudah ada ikon bintang, dobel. Angka sekarang `<span id="fb-stat-avg">5.0</span><span class="fb-stat-unit">/5</span>`, dan `≤3★` jadi unit di kartu arsip, bukan di dalam label.
- **Judul dikasih aksen brand** — garis kiri 3px `#c5a059` + Montserrat 800, di bawahnya border pemisah `#ece5d9`.
- **Inline style → class** — `fb-head`, `fb-title`, `fb-stats`, `fb-stat*`, `fb-filters`, `fb-filter-group`, `fb-field`, `fb-select`. Kurang lebih 400 inline `style=` di admin.html masih ada; ini baru yang di zona Feedback.
- **`<select>` digarap beneran** — `appearance:none` + chevron SVG data-URI (panah native Windows yang kotak hilang), hover `#b9ab96`, `:focus-visible` ring gold `rgba(197,160,89,.22)`.
- **Aksesibilitas filter** — dulu satu label `<label>Filter Tampilan:</label>` tanpa `for` menggantung di 2 select. Sekarang tiap control punya label sendiri: **Filter** → `fb-filter-rating`, **Produk** → `fb-filter-product`, **Per halaman** → `fb-per-page`. Teks option dipendekkan ("Arsip Evaluasi Produk (Rating ≤ 3)" → "Perlu Evaluasi (≤ 3★)") supaya bar muat satu baris; `value` tidak berubah jadi JS filter tetap sama.
- **Bug layout yang ketemu pas verifikasi** — `.fb-stats` sempat jadi flex-item di dalam `.fb-head`; grid `repeat(auto-fit, minmax(158px,1fr))` di dalam flex-item tidak punya lebar container pasti, jadi collapse ke **1 kolom** dan head jadi 212px tinggi. Perbaikan: statistik diturunin ke baris sendiri di bawah judul.
- **Breakpoint viewport ternyata salah untuk admin** — sidebar makan 260px cuma sampai 768px, jadi di viewport 820px konten efektif tinggal 465px tapi media query masih ngira "desktop". Ganti ke **container query**: `#sec-feedback { container: inline-size / fb }` + grid `minmax(min(190px,100%),1fr)`, dan `@container #fb (max-width:430px)` untuk menumpuk bar filter. Hasil terukur: 1440→3 kolom, 1280→3 (kartu 284px), 1024/768→3 (±200px), 820→2, 390→1; label tidak ada yang terpotong dan `scrollWidth == clientWidth` di semua lebar.
- **Verifikasi**: harness iframe sementara di `scratch/fb-shot.html` (sudah dihapus), data asli 12 ulasan dari Supabase, `loadFeedback()` + filter eval/live/produk + pagination `25 per halaman` ("Menampilkan 1 - 12 dari 12 ulasan (Halaman 1 dari 1)") jalan semua, `CSS.supports('container-type','inline-size')` = true, `document.fonts.check` Montserrat & Inter = true, 3 label `for` semuanya resolve ke element yang ada. `npm run check:assets` OK. **Catatan: screenshot visual GAGAL diambil** — browser in-app lagi `visibilityState=hidden` (`NATIVE_BROWSER_VIEWPORT_UNAVAILABLE`), jadi semua klaim di atas berbasis pengukuran DOM & fungsional, bukan konfirmasi mata. Cache `v=1.0.117` → `v=1.0.118`.


### **42. Catatan 4 November 2026 (dropdown Feedback admin jadi bisa dibundar — `appearance: base-select`)**

Fokus: user kirim screenshot dropdown `fb-filter-rating` yang masih terbuka gaya native (kotak tajam, highlight biru solid Windows) dan minta "kubus bundar sedikit".

- **Kenapa entri 41 belum menyelesaikan ini** — `border-radius` di `.fb-select` cuma membulatkan **kotaknya**; daftar opsi digambar widget OS yang kebal CSS. Satu-satunya jalan keluar tanpa mengganti `<select>` dengan dropdown karangan sendiri adalah `appearance: base-select` (Chrome/Edge 131+, "customizable select") yang melepas widget OS sehingga `::picker(select)`, `::picker-icon`, dan `<option>` ikut di-styled.
- **Digarap di `admin.html`** (blok `@supports (appearance: base-select)` baru, ~20 baris, hanya `.fb-select`): popup radius 12px + padding 5px + border `#e0d7c9` + shadow `rgba(44,30,18,.18)`; tiap `option` radius 8px, hover `#f4efe7`, `:checked` `#ece1cd` + bold (highlight biru Windows hilang); chevron pindah dari `background-image` ke `::picker-icon` sungguhan dan `rotate: 180deg` saat `:open`.
- **Dibungkus `@supports`** — Firefox dan browser tanpa dukungan tetap jatuh ke tampilan entri 41 (kotak bundar + chevron background-image), tidak ada yang rusak.
- **Jebakan lebar** — dengan `base-select`, lebar select diukur dari opsi **terpilih**, bukan terlebar: kotak menyusut ke 156px dan bar filter bergeser tiap ganti opsi. Dikunci `min-width` per id (rating 200 / produk 190 / per-halaman 140). Terukur di 1280px: stabil saat pindah "Semua Feedback" → "Perlu Evaluasi" → balik, `filtersH` 67px tetap satu baris, tanpa overflow.
- **Verifikasi**: `CSS.supports('appearance','base-select')` true di Chrome 150; `getComputedStyle(sel,'::picker(select)')` membaca balik radius 12px / padding 5px / border / shadow / bg putih, `::picker-icon` 13x13 berisi SVG, `option` padding 8px radius 8px. `loadFeedback()` + filter + pagination tetap jalan (12 ulasan asli). Snapshot accessibility: 3 combobox kini bernama **FILTER / PRODUK / PER HALAMAN** — efek samping bagus dari `for=` di entri 41. **Screenshot & klik sungguhan GAGAL lagi** (`NATIVE_BROWSER_VIEWPORT_UNAVAILABLE`, `visibilityState=hidden`), dan `showPicker()` menolak dipanggil dari skrip (`NotAllowedError: requires a user gesture`) — jadi bentuk popup yang terbuka **belum dikonfirmasi mata**, baru computed style.
- **Bump versi pakai Python, bukan sed** — `sed -i` di Git Bash (MSYS text mode) ternyata menghapus CR di SELURUH file yang disentuhnya; di entri 41 itu terjadi di 11 HTML dan harus dibetulkan pasca-hoc. Kali ini `open(p,'rb').read().replace(...)` + tulis biner, CR per file dicek sama dengan jumlah baris (156/1038/1466/206/178/336/245/422/291/125/580). `npm run check:assets` OK. Cache `v=1.0.118` → `v=1.0.119`.


### **43. Catatan 4 November 2026 (gap 96px di atas tiap bagian admin dihapus)**

Fokus: user lapor "kalau aku cek halaman admin, ada gap besar di atasnya tiap bagiannya".

- **Penyebabnya bukan markup admin** — `style.css:984` menulis `.news-section, .contact-section, .admin-section { padding: 96px 0; }` (ritme section halaman marketing) dan `style.css:1747` variant HP `64px 0`, plus `style.css:1442` `.admin-section { border-top: 1px solid #ded6c9; }`. Jadi tiap `<section class="admin-section">` di dashboard dapat **96px ruang kosong + garis mendatar di atas konten**, di atas `.main-content { padding: 40px }` → total 136px. Garis `border-top`-nya kelihatan melayang jauh di atas kartu.
- **Cara nemunya**: bukan pakai mata, tapi baca computed style tiap section lewat `evaluate_script` — `getComputedStyle(section).paddingTop` keluar `64px` padahal admin.html tidak pernah mendeklarasikannya. Kueri `grep "admin-section"` di admin.html nihil, jadi rule-nya pasti dari file lain.
- **Digarap di `admin.html` blok `<style>` sendiri** (bukan di `style.css`): `.admin-section { padding: 0; border-top: none; }`. Alasannya — `contact.html:138-148` juga pakai kelas `.admin-section` untuk tab admin lama (Order History / Inventory / Stand Manager) yang memang hidup di dalam section marketing dan butuh ritme 96px itu. Aturan halaman-lokal cuma kena admin.html, `contact.html` tidak tersentuh.
- **Tidak ada margin tersisa**: `style.css:30` punya reset `* { margin: 0; padding: 0 }`, jadi setelah padding section dinolkan tidak ada margin heading yang bocok naik. Terukur setelah fix: `sectionPadTop 0px`, `borderTop 0px`, dan **semua 5 section mulai 40px** dari tepi atas `.main-content` (sebelumnya 136px) — posisi heading kini konsisten Stats/Products/Orders/Events/Feedback.
- **Verifikasi**: `git diff -U0` di 10 HTML non-admin cuma 2 baris versi (dikonfirmasi `sort | uniq -c`); bump `v=1.0.119` → `v=1.0.120` pakai Python biner, CR == LF per file (156/1038/1473/206/178/336/245/422/291/125/580); `npm run check:assets` OK. **Screenshot tetap diblok** (`take_screenshot` butuh user gesture), jadi konfirmasi lewat angka, bukan gambar.
- **Yang sengaja tidak digarap**: `#sec-stats` masih `<h1>` 32px di luar kartu sementara 4 section lain `<h2>` di dalam `.admin-card` — beda ukuran judul, tapi itu soal hierarki judul, bukan gap. Baru diubah kalau user minta.


### **44. Catatan 4 November 2026 (Page Views admin selama ini mati diam-diam — SQL-nya tidak pernah ada di repo)**

Fokus: kartu Page Views di admin berbunyi "Belum ada data. Jalankan SQL page_views di Supabase, lalu buka halaman web." dan user tanya harus ngapain.

- **Akar masalahnya**: pesan itu ditulis `admin.html:724` untuk dua keadaan sekaligus — `error` ATAU `data.length === 0` — jadi tidak ada yang bisa membedakan "tabel kosong" dari "tabel tidak ada". Probe langsung ke REST API menjawabnya: `GET /rest/v1/page_views` → `404 PGRST205` (relation tidak ada) dan `POST /rest/v1/rpc/bump_page_view` → `404 PGRST202`. Jadi bukan kosong, memang **belum pernah dibuat**. `find -name "*.sql"` di repo juga nihil — JOURNAL entri lama cuma menyebut "jalankan SQL page_views" tanpa pernah menyimpan filenya, dan `trackPageView` (`app.js:3697`) menelan error diam-diam (`.then(() => {}, () => {})`), jadi pencacahnya gagal senyap sejak fitur ini ditulis.
- **File baru `supabase/page_views.sql`** — skema + fungsi disimpan ke repo supaya tidak hilang lagi. Isinya: tabel `(page text primary key, views bigint, updated_at timestamptz)`, RLS dinyalakan, policy `for select using (true)`, dan `bump_page_view(p text)` sebagai `security definer` dengan `search_path` dikunci (`insert ... on conflict (page) do update set views = page_views.views + 1`). `revoke ... from public` lalu `grant execute` ke `anon, authenticated, service_role`. Semua pernyataan idempoten (`if not exists` / `or replace` / `drop policy if exists`) jadi aman dijalankan ulang.
- **Kenapa policy SELECT-nya terbuka** — dan ini jebakan yang paling mungkin salah tebak: dashboard admin membaca tabel pakai **anon key** (gate admin di `admin.html` cuma kosmetik, tidak ada service role di client). Kalau RLS dikunci tanpa policy baca, PostgREST **tidak error** — barisnya disaring jadi 0 row, dan kartu tetap berbunyi "Belum ada data" persis seperti gejala awal. Konsekuensi yang diterima sadar: siapa pun yang punya anon key bisa membaca jumlah kunjungan per halaman. Yang tersimpan cuma angka agregat, tanpa identitas pengunjung. Mau dirahasiakan → pencacah harus pindah ke sisi server (Edge Function), bukan ditambal di sini.
- **Kesalahan verifikasi yang harus diingat**: aku sempat menyimpulkan "cache PostgREST basi" dan menyuruh user `notify pgrst, 'reload schema'` — **salah**, dan sumbernya tesku sendiri. Aku membandingkan `PGRST202` dari `POST /rpc/bump_page_view` berbody `{}`, padahal body kosong berarti "cari fungsi TANPA parameter"; fungsi kita punya satu parameter bernama `p` text, jadi `PGRST202` memang jawaban yang benar sejak awal dan tidak pernah membuktikan apa-apa. Probe yang jujur: `{"p": null}` → keluar `400 23502 null value in column "page" violates not-null constraint`, dan error itu **datang dari dalam fungsi** — bukti fungsi terdaftar dan tereksekusi, sekaligus tidak menulis baris apa pun.
- **Verifikasi yang benar (ujung ke ujung, lewat kode aplikasi)**: buka `index.html` di browser → `list_network_requests` menunjukkan `POST .../rest/v1/rpc/bump_page_view [204]`, dan `GET /rest/v1/page_views?select=*&order=views.desc` naik `index: 1 → 2`. Yang memanggil jadi `app.js:3817`, bukan aku menyuntik. Bentuk baris (`page`, `views`) juga sudah cocok dengan yang dibaca `admin.html:722`.
- **Sisa yang diketahui**: angka `1` pertama bukan kunjungan asli, tapi efek `select public.bump_page_view('index')` dari skrip diagnostik — bisa dibersihkan `delete from public.page_views where page = 'index';`. Peringatan "Potential issue detected / destructive operations" dari Supabase waktu itu cuma karena kata `drop`/`alter`/`revoke` tanpa melihat objeknya, dan ketiga objek yang disasar memang belum ada. Bump `v=1.0.120` → `v=1.0.121` pakai Python biner, CR == LF di 11 halaman, `npm run check:assets` OK.


### **45. Catatan 9 November 2026 (form produk admin: upload gambar langsung dari komputer)**

Fokus: user ingat input gambar produk di admin masih berupa teks "Image Path" yang harus mengetik nama file manual, dan minta bisa upload langsung dari file sendiri — plus opsi tetap mengisi URL manual.

- **Form digarap di `admin.html:494-512`** mengikuti pola form event yang sudah jalan: hidden `<input type="file" accept="image/*">` + tombol label "Pilih Gambar dari Komputer" + span nama berkas, lalu text input URL/Path tetap ada di bawahnya ("atau masukkan URL/Path Gambar") dengan preview 90×90 (`Images/My Product.png` + `onerror` fallback) dan note sumber gambar.
- **Upload ke Cloudinary, bukan base64 seperti form event** — `handleEventImageFileSelect` mengubah file jadi base64 dan menyimpannya langsung ke Supabase, tapi Supabase menolak row >50 KB sehingga gambar besar diganti default diam-diam. Produk memakai jalur yang sudah teruji untuk foto review: `rateUploadToCloudinary` (`app.js:1693`, unsigned preset `unsigned_123`, cloud `dzwv7azwx`) → `secure_url` yang disimpan ke `products.image_url` (bentuk data di database tidak berubah, storefront tidak perlu diutak-atik). Helper lokal `uploadProductImageToCloudinary` memakai fungsi itu kalau ada, dengan fallback fetch mandiri.
- **Precedence file vs URL**: pilih file → file menang, preview pakai `URL.createObjectURL` (instan, tanpa membaca isi file); mengetik di field URL membatalkan pilihan file (`updateProductImagePreview` me-reset file input + span). Karena `form.reset()`/assignment `.value=` tidak memicu event `input`, reset manual lewat `resetProductImageField()` dipanggil dari `openProductModal()` dan `editProduct()`.
- **Saat Save**: kalau ada file terpilih, tombol Save (`button[form="product-form"]`) dinonaktifkan dan tulisannya jadi "Uploading..." selama request; gagal → `alert` dan form **tidak** disimpan (user tidak kehilangan input lain). Saat Edit, note membedakan gambar URL lama vs base64 lama ("Gambar tersimpan (base64)").
- **Verifikasi**: kedua blok script inline `admin.html` parse OK lewat `new Function`; bump `v=1.0.121` → `v=1.0.122` biner (latin1) di 11 halaman sehingga CRLF utuh; `npm run check:assets` OK (11 halaman, 22 referensi konsisten). Sisi storefront tidak berubah — `app.js:584` sudah membaca `p.image_url` apa adanya (URL Cloudinary sama dengan URL lokal bagi browser).


### **46. Catatan 9 November 2026 (Logout admin dikasih ikon + semua alert/confirm native admin jadi modal popup)**

Fokus: user minta "kasih emoji untuk LogOut admin, sama kasih pop-up yang bukan cuman alert di halaman admin". Untuk ikon dipilih SVG lewat tanya jawab (emoji literal ditolak — konsisten dengan keputusan entri 37/38 yang menghapus semua emoji dari admin).

- **Ikon Logout** (`admin.html:240`): item `<li>` Logout sidebar kini berisi SVG feather `log-out` (path identik dengan `CONFIRM_ICONS.logout` di `app.js:877` dan tombol "Keluar" `account.html:67`). Lima nav lainnya sudah punya `.adm-ico`, jadi Logout akhirnya seragam; warna stroke ikut `color: var(--danger)` milik itemnya.
- **`showConfirmModal` dikasih mode alert** (`app.js`): opsi baru `alertMode: true` menyembunyikan tombol Cancel (`classList.toggle('hidden', ...)`) sehingga tinggal satu tombol OK, dan backdrop/Escape kini me-resolve `true` (bukan `false`) saat mode aktif — nilai resolve-nya memang tidak dipakai pemanggil alert, yang penting modal selalu bisa ditutup. Flag `_confirmModalAlertMode` disimpan global karena handler backdrop/Escape dibuat sekali di `ensureRemoveConfirmModal()`. Backward compatible: `showRemoveConfirm` (hapus keranjang) dan `handleLogout` user (entri 34) tidak mengirim `alertMode` jadi perilakunya persis lama.
- **Helper `showAlertModal(title, message)`** di admin (`admin.html:691`) = pembungkus tipis `showConfirmModal({ alertMode:true, variant:'primary', yesLabel:'OK' })` — `variant:'primary'` supaya tombol OK gelap (`--coffee-dark`), bukan merah `.btn-confirm-remove` yang memang berarti "aksi destruktif".
- **14 titik diganti, 0 sisa** (dicek regex `\balert\(|(?<![A-Za-z])confirm\(` di admin.html = 0):
  - **7 confirm → modal konfirmasi** dengan ikon `trash`/`logout` + "Batal / Ya, Hapus": logout admin, hapus produk, hapus event, hapus feedback, hapus pesanan. Semua call site sudah berada di fungsi `async` sehingga `await showConfirmModal(...)` tinggal disisipkan — bentuk `if (...)` tidak berubah.
  - **7 alert → `showAlertModal`**: login kosong, login gagal, upload gambar gagal, event tersimpan, export CSV gagal (`return showAlertModal(...)` — aman karena fungsi juga async), gagal fetch detail pesanan, gagal update status.
- **Z-index**: `#confirm-modal-backdrop` di `style.css:2500` = 5000, modal admin = 2000 (`admin.html:95`) — jadi popup konfirmasi tampil di atas modal produk/event yang sedang terbuka (misal alert saat form produk terbuka saat upload gagal).
- **Yang sengaja TIDAK disentuh**: `alert`/`confirm` di `app.js` (sisi customer: keranjang, checkout, ulasan, geolokasi) dan `account.html` — user meminta khusus halaman admin; menggantinya semua berisiko mengubah perilaku halaman lain yang belum diuji.
- **Verifikasi**: `node --check app.js` lolos, 2 blok script inline `admin.html` parse OK via `new Function`, `npm run check:assets` OK. Bump `v=1.0.122` → `v=1.0.123` biner (latin1) di 11 halaman, CR utuh.


### **47. Catatan 9 November 2026 (penanda halaman aktif di burger menu jadi bundar)**

Fokus: user lihat "tanda oren kotak" di drawer burger menu yang menandai halaman aktif dan minta dibundarin.

- **Titiknya**: `.mm-item.active .mm-ico` (`style.css:869`) — ikon item aktif di drawer `#mm-drawer` diberi background `var(--gold-premium)` (`#c5a059`, kesan oren-emas) + ikon putih. Wadahnya `.mm-ico` 26×26px **tanpa `border-radius` sama sekali**, jadi penandanya tampil sebagai kotak bersudut tajam — satu-satunya marker kotak di drawer (item biasa `border-radius: 12px`, badge cart `11px`).
- **Fix**: `border-radius: 8px` di rule dasar `.mm-ico` — **kotak bersudut membulat**, bukan lingkaran penuh. (Awalnya ditulis `50%` dan sudah dikoreksi user: "maksudku kotak bundar, bukan bundar" — 8px di kotak 26px terbaca jelas sebagai rounded square.) Ditaruh di rule dasar (bukan di rule `.active`) supaya transisi background/color yang sudah ada tetap mulus; item non-aktif latarnya transparan jadi tidak ada perubahan visual lain. Ikon 22px di dalam kotak 26px masih muat dengan sisa 2px tiap sisi.
- **Yang tidak disentuh**: penanda desktop `.nav-links a.active::after` (`style.css:118`, garis emas 3px) sudah `border-radius: 2px` dan user hanya membahas burger menu.
- **Verifikasi**: brace `style.css` 893/893, `npm run check:assets` OK. Bump `v=1.0.123` → `v=1.0.125` biner (latin1) di 11 halaman (124 sempat terlanjur dipakai commit `63702c0` versi lingkaran), CR utuh.


### **48. Catatan 9 November 2026 (bintang ulasan di modal See Description dirapikan)**

Fokus: user lihat bintang di modal detail produk (tombol "See Description") dan tanya "bagusan dibiarin atau digimanain?" Setelah diberi tiga temuan, user pilih **rapikan**.

- **Akar masalahnya: `#modal-product-reviews` tidak punya CSS sama sekali** — semua gayanya inline di string JS (`app.js:4377-4387`). Akibatnya: (1) bintang `<b>★★★★★</b>` berwarna hitam warisan teks, padahal `.product-rating` (`style.css:1157`) mengecat bintang kartu produk gold `#f1c40f`; (2) judul `Ulasan Pembeli · ★ 5.0 (3)` adalah `<h4>` default — huruf kecil, beda ukuran — sementara judul DESCRIPTION di atasnya (`style.css:1283`) uppercase + letter-spacing 1.5px; (3) format header beda dari kartu (`★ 5.0 (3)` satu bintang vs `★★★★★ (5.0 · 12)`).
- **CSS baru** (`style.css` setelah aturan `.product-modal-description p`, +6 rule → brace 893→899): `.product-modal-reviews h4` disamakan persis dengan h4 Description; `.pm-stars { color:#f1c40f; letter-spacing:1px }`; `.pm-review` (border-top, padding, font 0.85rem, line-height); `.pm-review .pm-stars { margin-right:6px }`; `.pm-name { color:#999 }`; `.pm-empty` (pengganti inline style empty state).
- **JS dirender ulang dengan class, bukan inline**: header kini `Ulasan Pembeli · <span class="pm-stars">★★★★☆</span> (4.8 · 12)` — bintang di-round (`Math.min(5, Math.round(...))`) plus `☆` pelengkap sampai 5, format `(avg · count)` identik dengan `productRatingBadge`. Tiap sampel ulasan: `★★★☆☆ — pesan · Nama`.
- **Bug fallback ikut diperbaiki**: `'★'.repeat(s.rating || 5)` artinya rating 0/kosong tampil **5 bintang penuh** (salah); diganti `Number(s.rating) || 0` + clamp 0-5 sehingga bintang kosong (`☆`) yang tampil. Saat ini semua 12 baris feedback di DB rating 5 (entri 32) jadi tampilannya tidak berubah untuk data sekarang, tapi data 0-4 nanti tidak lagi menyesatkan.
- **Yang tidak disentuh**: `productRatingBadge` di kartu produk, badge rating di `renderFeaturedProducts`, dan sumber datanya (`PRODUCT_RATINGS`) — hanya presentasi modal.
- **Verifikasi**: `node --check app.js` lolos, `npm run check:assets` OK (11 halaman), brace `style.css` 899/899. Bump `v=1.0.125` → `v=1.0.126` biner (latin1), CR utuh.


### **49. Catatan 9 November 2026 (layout modal ulasan: ringkasan bintang di kanan atas, respon jadi blok rata)**

Fokus: lanjutan entri 48 — user minta "bintangnya di kanan atas, sama respon tidak miring-miring", lalu konfirmasi "mungkin terapin?".

- **Diagnosis "miring"**: sebelumnya tiap respon adalah **satu baris inline** `★★★★★ — pesan · Nama`. Untuk pesan panjang, baris pertama nempel setelah bintang tapi baris lanjutan wrap balik ke tepi kiri kontainer — tepi kiri bertahap (paragraf cuma "berindeks" di baris pertama), dan nama yang ikut inline makin membuat blok terlihat tidak sejajar. Bukan ada rotasi CSS; miring = ragged left edge.
- **Judul jadi flex** (`.product-modal-reviews h4`, `style.css`): `display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px`. Markup JS dipecah jadi dua span — `<span>Ulasan Pembeli</span>` kiri, `<span class="pm-avg">★★★★☆ (4.8 · 12)</span>` kanan. **Jangan gabung jadi satu text node**: flex memecah text node jadi anonymous flex item, jadi pisahan span ini wajib supaya bintang benar-benar nempel ke angka di kanan, bukan jadi item tengah. `.pm-avg` dikasih `margin-left:auto` + `white-space:nowrap` supaya tetap rata kanan bahkan saat wrap (dengan flex-wrap saja, item tunggal di baris kedua jatuh ke kiri).
- **Respon jadi tiga blok `display:block`**: `.pm-stars` (baris sendiri di atas pesan, `margin-bottom:2px`), `.pm-msg` (pesan penuh, semua baris rata kiri — ini inti fix anti-miring), `.pm-name` (`margin-top:2px`, nama baris sendiri sehingga panjang pesan yang beda tidak menggeser nama ke mana-mana). Aturan lama `.pm-review .pm-stars { margin-right:6px }` dihapus (tidak relevan untuk blok). Padding `.pm-review` 8px → 10px.
- **JS** (`app.js` `openProductModal`): template respon diganti dari string inline satu baris jadi tiga span; logika rating (round, clamp 0-5, format `avg · count`) **tidak berubah** dari entri 48.
- **Verifikasi**: `node --check app.js` lolos, `npm run check:assets` OK, brace `style.css` 899 → 901. Bump `v=1.0.126` → `v=1.0.127` biner (latin1), CR utuh.


### **50. Catatan 9 November 2026 (respon ulasan modal: nama sebaris dengan bintang, pesan di bawahnya)**

Fokus: usulan user sendiri sebagai alternatif entri 49 — "nama sampingnya bintang, bawahnya responnya" (dikonfirmasi "ya" untuk diterapkan, mengganti layout tiga-baris entri 49).

- **Markup per respon**: dari `<div class="pm-stars">` + `<span class="pm-msg">` + `<span class="pm-name">` (tiga blok bertumpuk) jadi `<div class="pm-rhead"><span class="pm-name">Nama</span><span class="pm-stars">★★★★★</span></div><span class="pm-msg">Pesan…</span>` — baris nama+bintang sebagai header, pesan di bawahnya.
- **CSS**: rule lama `.pm-review .pm-stars { display:block; margin-bottom }` dan `.pm-name { display:block; color:#999; margin-top }` **dihapus**; gantinya `.pm-rhead` (flex, `align-items:center`, `gap:8px`, `flex-wrap:wrap`, `margin-bottom:2px`) dan `.pm-name` restyle jadi `var(--coffee-dark)` + `font-weight:600` (dari grey `#999`) — nama naik peran jadi label ulasan, bukan keterangan terakhir. `.pm-msg` tetap blok rata kiri (inti anti-miring entri 49 tetap dipertahankan). Jumlah rule tidak berubah (brace 901/901).
- **Urutan**: nama dulu baru bintang (sesuai susunan kalimat user "nama sampingnya bintang"); kalau mau dibalik tinggal tukar urutan dua span di dalam `.pm-rhead`.
- **Yang tidak berubah**: ringkasan `★★★★☆ (4.8 · 12)` di kanan atas judul (entri 49), logika rating, empty state.
- **Verifikasi**: `node --check app.js` lolos, `npm run check:assets` OK (11 halaman), brace 901/901. Bump `v=1.0.127` → `v=1.0.128` biner (latin1), CR utuh.


### **51. Catatan 10 November 2026 (card modal See Description di HP tidak kepotong lagi)**

Fokus: user kirim screenshot `Contoh Tampilan di halaman Products setelah menekan see description.jpeg` dan melaporkan "ukuran cardnya kepotong… mungkin kepanjangan untuk di hp" — card modal produk memanjang melewati batas layar sehingga tepi bawahnya tidak pernah kelihatan.

- **Akar masalahnya: `max-height: 90vh` vs tinggi viewport nyata di HP.** `vh` = *large viewport* (ukuran layar saat URL bar/browser toolbar sembunyi); saat toolbar tampil, viewport terlihat lebih pendek dari `vh`. Backdrop `position: fixed` + `height: 100%` menyesuaikan viewport terlihat, sedangkan card dibolehkan setinggi `90vh` → card bisa lebih tinggi dari area terlihat dan terpotong di bawah (persis seperti screenshot: card mentok tepi bawah, sudut membulat bawah tidak pernah tampil).
- **Fix di `@media (max-width: 768px)`** (`style.css`): `.product-modal-backdrop` dikasih `height: 100dvh` (progressive enhancement — browser tanpa `dvh` tetap jatuh ke `height: 100%` rule dasar) dan `padding` 20px → 12px; `.product-modal-container` dikasih `max-height: calc(100dvh - 24px)` yang menimpa `90vh`. `dvh` = *dynamic viewport height*: ikut naik-turun saat URL bar muncul/hilang, jadi card selalu muat utuh (sudut atas + bawah kelihatan) dan hanya konten di dalamnya yang melakukan scroll.
- **`overscroll-behavior: contain`** ditambahkan ke rule dasar `.product-modal-container` — saat isi modal mentok di bawah, scroll tidak "bocor" (chain) ke halaman products di belakangnya.
- **Yang tidak disentuh**: layout desktop (grid 2 kolom; `90vh + 40px padding < 100vh` di desktop jadi memang selalu muat), posisi tombol close, dan markup `app.js` (nol perubahan JS — konten/kontrol modal tidak berubah).
- **Verifikasi**: brace `style.css` 903/903, `node --check app.js` lolos, `npm run check:assets` OK (11 halaman). Bump `v=1.0.128` → `v=1.0.129` di 22 referensi (11 halaman × CSS+JS) lewat penggantian level byte; CRLF dan byte non-ASCII semua utuh.


### **52. Catatan 10 November 2026 (emoji di halaman Brew diganti SVG)**

Fokus: user tanya "Halaman brew masih ada emoji yang bukan svg, biarkan atau ubah?" — setelah diberi daftar temuan, user pilih **ubah semua (brew + banner index + modal Detail Stand)**.

- **Temuan di lingkup Brew**: `brew.html:56` panah `➤` (U+27A4) tombol banner, `:98` `💡` judul Pro Tips, `:106` `⚠️` judul Hindari Ini; banner identik di `index.html:134`; modal Detail Stand (di-inject `app.js`, dibuka dari tombol banner itu) berisi `📸` media-badge, `📍`/`📝`/`☕` tiga `.detail-icon`, dan prefix `☕ ` di tiap chip produk (`app.js:2736`).
- **Arah repo sudah bulat**: jurnal entri 37/38 menghapus semua emoji dari admin (emoji literal ditolak) dan entri 46 memakai SVG untuk ikon logout — jadi ini menyelesaikan sisa emoji di halaman customer. Bonus: `💡⚠️☕` selama ini tampil sebagai emoji warna sistem (Noto di Android / Segoe di Windows) yang bentuknya beda-beda antar perangkat, sementara SVG stroke feather selalu seragam.
- **Penggantinya (semua SVG stroke feather gaya repo**: `viewBox="0 0 24 24"`, `stroke="currentColor"`, `aria-hidden`): panah → feather `arrow-right`; `💡` → lucide `lightbulb`; `⚠️` → feather `alert-triangle`; `📸` → feather `camera`; `📍` → feather `map-pin`; `📝` → feather `file-text`; `☕` → feather `coffee` **memakai path yang sudah ada di repo** (`app.js:3715`, set ikon drawer mobile). Prefix `☕ ` di chip dihapus — chip versi statis (`app.js:2674-2676`) memang tidak pernah ber-ikony jadi versi dinamis ikut seragam; teks chip tetap.
- **CSS baru** (`style.css`, satu blok komentar "ikon SVG inline pengganti emoji" setelah `.banner-cta-btn:hover .arrow-icon`): `.banner-cta-btn .arrow-icon svg` 1em display-block (animasi hover `translateX(4px)` di span induk tetap jalan), `.hack-card h3 svg` 1.1em `vertical-align:-0.15em` + margin 6px, `.media-badge svg` 1em, `.detail-icon svg` 22px display-block (kotak ikon 44px). `currentColor` membuat warna ikon otomatis ikut teks induk — tidak ada warna hardcoded.
- **Yang sengaja TIDAK disentuh**: bintang `★`/`☆` (U+2605/U+2606) — itu glyph teks yang jadi konvensi "bintang" seluruh situs (kartu produk, modal ulasan, form rating `.star-d` dengan sibling selector `:hover ~`/`.active ~` yang bergantung pada span teks; menggantinya SVG = rombak sistem rating lintas halaman), `&bull;`/`&#8599;`/`&uarr;` simbol teks footer, serta emoji halaman lain di luar lingkup (`⚠️`/`📍` alamat peta `app.js:3174/3415`, `💡` `checkout.html:83/134`) — kalau mau diseragamkan tinggal bilang.
- **Verifikasi**: `node --check app.js` lolos, brace `style.css` 903 → 907/907, `npm run check:assets` OK (11 halaman), scan ulang `brew.html` = 0 sisa emoji dan region modal `app.js` 2640-2740 bersih. Bump `v=1.0.129` → `v=1.0.130` di 22 referensi (byte-level), CRLF utuh.


### **53. Catatan 10 November 2026 (perataan teks bullet di kartu hack Brew)**

Fokus: user kasih screenshot `Images/Tampilan Halaman Brew Perataan Teks.png` — baris yang wrap di kartu Pro Tips/Hindari Ini balik ke kolom paling kiri (di bawah bullet), bukan sejajar kolom teks pertama.

- **Penyebab**: `brew.html` kedua `<ul>` memakai `list-style: none; padding: 0` dengan bullet manual `&bull; ` di awal tiap `<li>` — teks pertama ter-indent ~10px karena karakter bullet, tapi baris wrap mulai dari x=0 (tidak ada hanging indent), jadi sisa baris ("aroma.", "langsung.") miring ke kiri.
- **Perbaikan**: ganti jadi list marker asli — `<ul style="list-style: disc; padding-left: 1.5em;">` dan hapus prefix `&bull; ` dari 6 `<li>` (2 kartu × 3 item). Browser otomatis pasang hanging indent: marker disc di gutter, semua baris (termasuk yang wrap) sejajar di kolom yang sama (24px, dekat kolom teks heading ±26px dari tepi konten). Inline style dipertahankan karena brew.html memang konsisten styling via inline.
- **Kenapa bukan `text-indent` negatif**: lebar glyph `&bull;` tidak tepat 1em (bergantung font), sehingga indent baris wrap pasti meleset; marker asli = browser yang hitung. Opsi `display:flex` per-`<li>` juga dipertimbangkan, lebih ribet tanpa keunggulan.
- **Pemakaian `&bull;` lain di repo** (di luar lingkup, tidak disentuh): `admin.html:208` placeholder titik password (bukan bullet), `history.html:293-296` daftar sumber referensi dengan pola sama (`<li>&bull; ...` + `list-style:none`) — **kemungkinan besar bug wrap yang sama ada di halaman History**, tinggal bilang kalau mau diperbaiki sekalian. `history.html:181` `&bull;` sebagai pemisah teks biasa — biarkan.
- **Verifikasi**: 0 sisa `&bull;` di list `brew.html`, `npm run check:assets` OK (11 halaman, `v=1.0.130` konsisten), CRLF utuh. **Tanpa bump versi** — perubahan hanya HTML, `style.css`/`app.js` tidak berubah jadi referensi cache tetap valid.


### **54. Catatan 10 November 2026 (pesanan pelanggan berhenti bisa dibaca orang asing)**

Fokus: user minta "1 orang cuma bisa pakai ID pemesanan dia; kalau nebak ID orang lain muncul popup restricted". Sebelumnya itu bukan sekadar risiko — terukur dari internet luar: `GET /rest/v1/orders` dengan anon key publik membalas `200` dan `Content-Range: 0-0/39`, artinya **39 pesanan** lengkap (`customer_name`, `customer_email`, `customer_phone`, `address`, `note`, `receipt_url`, `payment_method`) bisa ditarik siapa pun tanpa login.

- **Kenapa ID saja tidak cukup**: `app.js:2069` membuat ID sebagai `'ORD-'+Date.now()` — waktu milidetik, bisa disapu/ditebak, dan sekaligus membocorkan jam pesan. Dan popup yang muncul dari browser tidak melindungi apa pun: data sudah terkirim sebelum popup tampil (terbukti lewat `curl`, tanpa popup sama sekali). Penolakan harus dari server.
- **Solusi yang dipilih (login = bukti kepemilikan)**: `supabase/orders_privacy.sql` menyapu semua policy SELECT lama di `orders` lalu membuat satu policy `to authenticated` dengan `customer_email = auth.jwt()->>'email' OR auth.jwt()->>'email' = 'kreasiguna2026@gmail.com'`. Jadi pelanggan hanya melihat pesanan ber-email sama dengan akun loginnya; admin (satu email terdaftar) melihat semua; anon tidak melihat apa-apa. Policy INSERT/UPDATE/DELETE hanya dibuat bila belum ada, supaya checkout & dashboard tetap jalan tanpa melebarkan aturan yang sudah terpasang.
- **Sengaja lebih ketat dari cek admin di client**: `admin.html:667-671` juga menganggap admin siapa pun yang login via provider `email`. Kalau predikat itu dipakai di server dan signup email/password dibuka, akun asing mana pun jadi "admin" dan membaca semua pesanan. Maka server hanya percaya email terdaftar.
- **JS (`app.js` handleTrackOrder)**: sebelum query, cek `sb.auth.getSession()`; tanpa session → modal `showConfirmModal({alertMode:true, icon:'lock', title:'Login diperlukan'})`. Dengan session tapi server menolak (`data` kosong, error `PGRST116` = nol baris) → modal **'Akses dibatasi'**: "ID pemesanan ini bukan milik akun yang sedang login...". Error selain PGRST116 tetap dilempar ke jalur error lama. Ikon `lock` ditambah ke `CONFIRM_ICONS`.
- **Tamu ikut terlayani (kunci lacak)**: user menolak kehilangan checkout tamu, jadi ditambahkan `tracking_token uuid not null default gen_random_uuid()` di `orders` (pesanan lama ikut terisi otomatis oleh default) + fungsi `track_order_by_token(p_token uuid)` `security definer` yang hanya mengembalikan baris ber-token cocok; grant execute ke `anon, authenticated`. Token salah = nol baris, dan fungsi itu tidak menerima `order_id` sama sekali jadi tidak bisa dipakai menebak pesanan orang.
- **JS kunci lacak**: checkout membuat `crypto.randomUUID()`, mengirimnya sebagai `tracking_token`, menyimpannya di `localStorage['kg_track_token_<orderId>']`, dan meneruskannya ke `showOrderSuccessModal` sehingga tombol "Lihat Detail Pesanan" menjadi `track.html?token=...`. `templateParams` EmailJS mendapat `tracking_url` (origin + tautan) supaya template email pembeli bisa memuatnya — **satu kali setup di dashboard EmailJS**, bukan kerja per pesanan. `fillAndTrackOrder` (badge pesanan terakhir) memakai token dari localStorage bila ada, jadi tamu tetap bisa klik tanpa login. `handleTrackOrder`: ada `?token=` → RPC; tidak ada → alur login + ID dengan modal penolakan.
- **Konsekuensi yang diterima**: pemesan login melacak lewat ID (kepemilikan = email sama); tamu lewat tautan berkunci yang diterimanya sendiri saat checkout/email. Admin hanya turun tangan bila tamu kehilangan tautan dan tidak login. Pesanan tamu lama (sebelum kolom ada) punya token yang belum diketahui siapa pun — admin bisa membacanya dari tabel bila perlu mengirim ulang.
- **Urutan wajib**: run SQL di Supabase **dulu**, baru deploy `app.js`. Kalau JS tayang duluan, insert checkout mengirim kolom `tracking_token` yang belum ada → **checkout gagal**. Ini alasan urutan tidak boleh dibalik.
- **Verifikasi lokal**: `node --check app.js` OK; bump `v=1.0.130` → `v=1.0.131` di 11 halaman via Python biner (CR == LF per file); `npm run check:assets` OK. **Belum di-push** — menunggu user run SQL dan memberi aba-aba. Uji end-to-end (login → ID sendiri tampil; ID orang lain → modal Akses dibatasi; anon → dump 401/0 baris) dilakukan setelah SQL jalan.
- **Dua bug yang ketahuan saat review ulang (user tanya "sudah benar belum?") dan sudah diperbaiki**: (1) guard `if (!input.value.trim()) alert(...)` di awal `handleTrackOrder` jalan **sebelum** cabang token, sehingga `track.html?token=...` dengan input kosong langsung ditolak dan kuncinya tidak pernah dipakai — guard kini hanya berlaku bila tidak ada token, dan alert native diganti modal sesuai konvensi repo. (2) `enable row level security` tanpa policy tulis akan mematikan checkout bila RLS sebelumnya mati — SQL kini membuat policy INSERT (`anon, authenticated`, `with check (true)`) dan UPDATE/DELETE (admin email) **hanya bila belum ada** policy untuk command itu, jadi tidak melebarkan permukaan yang sudah terpasang.


### **55. Catatan 10 November 2026 (ongkir checkout kadang Rp 0 + error tersembunyi di langkah PAY)**

Fokus: user melaporkan Final Summary checkout kadang menampilkan Shipping Fee Rp 0 dan Total = subtotal saja ("kadang ngebug, bisa tadi"), padahal di lain waktu normal.

- **Akar masalah ongkir nol**: `loadUserSpecificState` memulihkan form dengan `el.value = data[id] || ''`. Bila JSON tersimpan tidak punya kunci `delivery-service` (sisa versi lama), select layanan dikosongkan saat event auth async menyusul. `handleShippingUpdate` menghitung ongkir **sebelum** select memperbaiki dirinya (rebuild option otomatis memilih opsi pertama), sehingga ongkir 0 menempel pada tampilan itu; sembuh hanya bila ada panggilan `handleShippingUpdate` berikutnya (race dengan `fetchProducts().then`) — itulah sumber "kadang". Direproduksi deterministik di browser test: sekali panggil `handleShippingUpdate` setelah select dikosongkan → fee Rp 0 dan total = subtotal, persis screenshot user; panggilan kedua sembuh.
- **Akar masalah PAY**: `handleProceedToPayment` menulis ke `#payment-grand-total`, id yang hanya ada di `version_old/checkout.html` (sudah dihapus saat redesign). TypeError terjadi setiap lanjut ke PAY, sehingga `updatePaymentDisplay()` (gambar QR) dan scroll tidak pernah jalan.
- **Perbaikan (app.js saja)**: (1) restore form hanya bila nilai tersimpan ada (`if (el && data[id])`), tidak menimpa select dengan string kosong; (2) `handleShippingUpdate` fallback ke `reg` bila nilai layanan tidak ada di tabel kota, **sebelum** menghitung ongkir; (3) hapus tulisan ke id mati `payment-grand-total` di `handleProceedToPayment` dan `renderCart`.
- **Verifikasi**: `node --check` OK; `npm run check:assets` OK (`v=1.0.132` konsisten di 11 halaman, CRLF utuh); browser test terhadap server lokal: data tersimpan tanpa `delivery-service` → fee Rp 15.000 / total Rp 63.000; select dipaksa kosong → tetap Rp 15.000; lanjut PAY → step 3 aktif, area bayar tampil, gambar QR terinjek, tanpa error. **Belum di-push** — menunggu izin user.


### **56. Catatan 11 November 2026 (animasi sukses ulasan: lingkaran progress, centang draw, konfeti)**

Fokus: user minta success view modal ulasan (rate) dianimasikan "kayak lingkaran progress, terus centang, nanti ada konfeti" — sebelumnya hanya pop-in lingkaran statis dengan polyline centang yang tidak pernah digambar.

- **Markup** (`app.js`, view `#rate-view-success`): `.rm-bigcheck` diganti dari `<svg viewBox="0 0 24 24">` polyline statis jadi SVG 64×64 berisi track ring (`rm-circle-track`), lingkaran stroke (`rm-circle`), dan path centang (`rm-check`) — identik dengan pola modal sukses pesanan yang sudah ada.
- **Animasi** (`style.css`): reuse keyframes global `circle-draw` (0.6s) dan `checkmark-draw` (delay 0.55s) lewat stroke-dasharray/offset; track ring statis `#e8f7ec` biar efek progress-nya kelihatan. `rm-pop-in` dipertahankan. View di-toggle `display:none` → tampil, jadi animasi otomatis restart tiap kali sukses tampil — tidak perlu restart manual.
- **Konfeti**: `spawnConfetti()` kini menerima parameter `canvasId` (default `'confetti-canvas'` — modal pesanan tidak berubah perilaku). Modal rate dapat `#rate-confetti-canvas`; `rateShowView('success')` memanggil `spawnConfetti('rate-confetti-canvas')`.
- **Kenapa canvas konfeti sendiri per modal**: `.confetti-canvas` z-index 4999 < backdrop `#rate-modal` z-index 9999 — pakai canvas modal pesanan, konfetinya tertimbun di belakang backdrop dan tidak terlihat.
- **Commit**: `5101202`.


### **57. Catatan 11 November 2026 (edit ulasan: view sukses + konfeti, batas edit 2 kali)**

Fokus: user tanya "kalau ngubah/gedit ulasan tidak ada pop up seperti setelah berhasil memesan, perlu kah?" — pilih view sukses (opsi 2); lalu minta "bisa ubah 2 kali kalau user salah masukin".

- **Sebelumnya senyap**: `saveAccEditReview` (`account.html`) langsung `closeAccEditModal()` + `loadReviews()` — modal nutup diam-diam, pengguna tidak dapat konfirmasi apa pun bahwa perubahan tersimpan. Beda jauh dengan submit baru yang punya view sukses + konfeti.
- **View sukses**: modal edit `#acc-edit-modal` diberi view ketiga `#acc-edit-view-success` (markup centang SVG sama dengan rate modal, kelas `rm-bigcheck`/`rm-success-*` dipakai ulang tanpa CSS baru) + canvas `#acc-edit-confetti-canvas`. Simpan berhasil → sembunyikan loading, tampilkan sukses, `spawnConfetti('acc-edit-confetti-canvas')`; `editReview()` me-reset ketiga view + `disabled` tombol simpan (tanpa ini, buka modal edit kedua kali tombolnya permanen mati karena state disabled menempel).
- **Batas edit 1 → 2 kali**: permintaan awal "cuman bisa sekali" → kolom boolean `edited` (SQL `supabase/feedback_edited.sql`); user ubah jadi "bisa ubah 2 kali" → diganti `edit_count smallint not null default 0`. SQL versi akhir idempotent: add column kalau belum ada, lalu blok DO migrasi `edited=true` → `edit_count=1` dan drop kolom `edited` (cek `information_schema` dulu supaya aman dijalankan ulang). Guard: tombol **Ubah** disembunyikan saat `edit_count >= 2` (`accReviewCard`), `editReview()` alert "maksimal 2 kali" bila lolos guard.
- **Fallback tanpa SQL**: update kirim `edit_count`; bila error mengandung `edit_count|column`, ulangi update tanpa kolom itu. Jadi kode aman ditayang duluan dan tetap jalan sebelum SQL dijalankan — tapi batas editnya belum aktif (tombol Ubah selalu muncul). Berbeda dengan orders_privacy yang urutannya wajib SQL dulu; di sini SQL hanya mengaktifkan fitur, bukan prasyarat simpan.
- **Status DB**: user sudah run SQL dua kali (versi boolean `edited`, lalu versi `edit_count` yang sekalian memigrasikan).
- **Commits**: `2979c73` (view sukses + konfeti + batas 1), `0a64794` (batas 2 via `edit_count`).
- **Verifikasi**: `npm run check:assets` OK (11 halaman). Bump `v=1.0.132` → `v=1.0.133` di 22 referensi (11 halaman × CSS+JS). **Catatan prosedur**: bump pertama salah pakai konversi ASCII (`Encoding.ASCII`) yang merusak karakter non-ASCII (`—` jadi `???` di 10 halaman) — langsung `git checkout --` semua HTML dan diulang dengan penggantian byte 1:1 (Latin-1) yang hanya menyentuh string versi; diff bersih 22 baris, tidak ada kerusakan encoding.


### **58. Catatan 11 November 2026 (emoji UI sisa diganti SVG stroke — pilihan 3)**

Fokus: inventaris emoji aktif dipecah 3 pilihan; pilihan 3 (UI/button) diganti SVG stroke gaya repo (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `aria-hidden`). Pilihan 1 (status pesanan 🚚✅❌🟡) dan 2 (ikon dekoratif 🌍☕⚡🏆✨ 🌋🌿⛰️🌺🏝️) **tidak disentuh**; ★ ☆ (rating) dan ✓ (langkah checkout / Copied) tetap teks — konvensi situs (jurnal entri 52).

- **Lokasi diganti (29 kemunculan)**:
  - `app.js` (15): 🛒 empty cart, ⏳ loading ×3 (export receipt, search, kirim kontak), 🚫 Habis / ➕ Tambah (kartu checkout), 🏦 bank transfer, 📍 hasil cari, ⚠️ + 💡 tip lokasi, 🔍 Cari/Mengambil Alamat/Mendeteksi ×4, 🗺️ Pilih di Peta, 📒 alamat tersimpan.
  - `cart.html` (2): 🛒 empty-cart, 👤 tombol tamu.
  - `contact.html` (1): ✉️ Kirim ke Email.
  - `checkout.html` (7, entri HTML entity): ☕ heading quick-add, 💡 ×2 banner/helper, 📍 ×2 deteksi/pin, 🗺️ pilih peta, 🔍 cari.
- **Path SVG**: feather/lucide yang sudah ada di repo dipakai ulang (shopping-cart, user, mail, search, map, map-pin, alert-triangle, lightbulb, coffee, book); baru: clock (⏳), ban-circle (🚫), plus (➕), landmark (🏦).
- **CSS**: utility `.ui-ico` (`style.css`, blok ikon SVG pengganti emoji) — `width/height: 1em`, `vertical-align: -0.15em`, `flex-shrink: 0`. Ikut skala font parent (empty-cart 3rem → 48px).
- **Status tombol loading**: `innerHTML` diganti SVG+teks; restore pakai `original`/`originalText` yang sudah menangkap SVG — perilaku tidak berubah.
- **Scan akhir**: sisa emoji aktif hanya pilihan 1 & 2 + ★☆✓ (31 kemunculan, semua di luar lingkup). Pilihan 3 = 0.
- **Verifikasi**: `node --check app.js` OK; `npm run check:assets` OK (`v=1.0.133` konsisten 11 halaman).


### **59. Catatan 12 November 2026 (rapikan tampilan checkout: merchant, Final Summary, tombol Pilih File)**

Fokus: user kasih screenshot "Tampila Halaman Checkout Final Summary Harus diperbaiki" — nama merchant pecah 3 baris ("Gojek - KG / Smart Drip / Coffee"), Final Summary minta center & bisa scroll, tombol upload bukti bayar masih input file default browser.

- **Nama merchant** (`.merchant-header`): semula `flex row` + `space-between` memaksa nama panjang wrap berantakan di kolom kanan. Percobaan pertama `flex-column` (commit `6efd5b4`) ternyata terlalu tinggi, user minta "kecilin aja tulisannya" → revert (`b1ed2cb`) lalu settle di `flex row` + `gap: 12px`, label `0.7rem` letter-spacing 1px, nama `0.9rem` `text-align: right` — satu baris, ringkas, wrap hanya bila benar-benar panjang.
- **Percobaan payment-mode (direvert)**: commit `6efd5b4` sempat menambah `.checkout-container.payment-mode` (sembunyikan `.cart-details`, single-column, max-width 640px center) + toggle class di `handleProceedToPayment`. User minta "balik ke repo sebelumnya" → seluruh mekanisme itu dibatalkan di revert `b1ed2cb`; hanya perkecil teks merchant yang dipertahankan.
- **Final Summary center + scrollable** (commit `57cb2f6`): `.order-summary > h3 { text-align: center; }` + `.order-summary` dapat `max-height: calc(100vh - 120px)` `overflow-y: auto` `overscroll-behavior: contain` — card sticky tidak lagi melangkahi viewport saat payment area (QR + form) muncul. Di mobile (`max-width: 992px`) `max-height` dilepas (`none`/`visible`) biar flow scroll halaman biasa.
- **Scrollbar disembunyikan** (commit `ed13bca`, `v=1.0.136`): `scrollbar-width: none` + `::-webkit-scrollbar { display: none }` — scroll tetap jalan, bar visual hilang → tampilan smooth sesuai permintaan.
- **Tombol Pilih File custom** (commit `1e15d4e`, `v=1.0.137`): input file default diganti wrapper `.file-upload-box` (border dashed latte, hover gold) berisi `<input type=file>` tersembunyi + `<button class="btn-file-pick">` (ikon SVG upload + teks) + `<span id="receipt-file-name">` yang JS-nya di `DOMContentLoaded` update nama file & toggle class `has-file` (border solid gold). Input asli tetap dipakai `handlePlaceOrder` lewat `files[0]` — alur submit tidak berubah.
- **Inventaris file input aktif**: hanya `checkout.html` yang dulu tampil default; `admin.html` (produk & event) sudah `display:none` + label custom; `rate-photo-input` juga tersembunyi. Folder backup tidak disentuh.
- **Diskusi warna (belum dieksekusi)**: user tanya hijau atau apa; direkomendasikan `--wood-warm` (#6f4e37) atau `--gold-premium` — hijau dianggap nyeleneh dengan palet kopi/emas. Menunggu keputusan.
- **Commits (semua sudah push)**: `6efd5b4` → `b1ed2cb` → `57cb2f6` → `ed13bca` → `1e15d4e`. Bump `v=1.0.133` → `v=1.0.137` di `checkout.html` (CSS+JS).
- **Sisa**: warna tombol Pilih File belum dipilih/diterapkan.


### **60. Catatan 12 November 2026 (burger menu rapi, ulasan anonim gaya Shopee, gambar kartu & modal See Description persegi)**

Lanjutan dari #59: bersihkan drawer burger menu, lalu bangun fitur ulasan anonim sesuai contoh Shopee, terakhir seragamkan kotak gambar produk.

- **Drawer burger menu** (commit `a75249c`, `v=1.0.139`): bg biji kopi "Coffee Bean Cascade" sempat dipasang lalu user pilih **hapus permanen** — CSS `.mm-drawer` bersih tanpa gambar latar (pertanyaan "mau dipasang balik?" di catatan besok sudah tidak berlaku).
- **Ulasan anonim** (commit `c5ded5d`, `v=1.0.140`): kolom `is_anonymous` via `supabase/feedback_anonymous.sql` (idempotent `add column if not exists`; kode fallback retry insert/update tanpa kolom kalau belum jalan — regex `/is_anonymous/i` dicek **sebelum** fallback generik `product_id|order_id|column` supaya tidak salah cabang). SQL sudah di-run user, diverifikasi via REST `feedback?select=id,is_anonymous` balik `is_anonymous:false`.
- **UI anonim**: checkbox "Tampilkan sebagai Anonim" di modal Beri Ulasan (app.js `injectRateModal`, reset tiap modal dibuka) dan modal edit ulasan account (`#acc-edit-anon`, preset dari `f.is_anonymous`, payload fallback dua tahap). Nama publik disamar gaya Shopee lewat `maskAnonymousName(name)` → huruf awal + `*` sepanjang isi + huruf akhir huruf kecil (`aditiadwip` → `a********p`, `annaravinta` → `a*********a`, 1-2 huruf → `a*`) — panjang nama terbaca tapi isinya tidak; berlaku di testimonials beranda (authorName) dan modal produk (`pm-name`). Avatar publik: ikon orang SVG generic di lingkaran latte — tanpa foto profil Google maupun initial huruf. Admin tetap lihat **nama asli** untuk moderasi + badge ungu "Anonim" + teks "tampil: menyamar".
- **Gambar kartu produk persegi** (`v=1.0.141`): `.product-card img` semula `height: 250px` fixed — kotaknya jadi rasio beda-beda karena lebar ikut kolom grid (clamp 250-320px). Diganti `aspect-ratio: 1/1` + `height: auto` (`object-fit: cover; object-position: center` dipertahankan) → semua gambar jadi kotak seragam, dipasin ke tengah kotak; override mobile `height: 160px` dihapus biar aturan aspect-ratio berlaku (lebar kartu HP ~160px, jadi tingginya mirip). Class `img-box/img-sachet/img-pouch` sudah tidak punya CSS di `style.css` aktif (hanya di `version_old`) — tidak perlu disentuh.
- **Modal See Description: gambar kotak 1:1** (commit `309d773`, `v=1.0.142`): klarifikasi user — yang dimaksud "kartu gambar dipasin" ternyata gambar di modal See Description, bukan cuma grid. `.product-modal-image img` semula `max-height: 350px` + `object-fit: contain` → tiap produk tampil beda ukuran/tinggi (contoh user: gambar 40x100 harus jadi kotak 40x40). Diganti `aspect-ratio: 1/1` + `height: auto` + `object-fit: cover; object-position: center` — semua gambar modal jadi persegi seragam, kepotong rapi di tengah. Grid kartu (perubahan `v=1.0.141`) dipertahankan juga.
- **Commits**: `a75249c` → `c5ded5d` → `857fbf7` → `309d773` → commit jurnal ini.


### **61. Catatan 12 November 2026 (panel "Lihat semua ulasan" + gambar modal sticky)**

Fokus: modal See Description — user minta semua pendapat pembeli bisa dilihat (scroll, foto, tanggal) tanpa memenuhi modal, lalu gambar jangan ikut scroll.

- **Kolom `photos` diverifikasi ada** di DB via REST (`feedback?select=photos`) — foto ulasan disimpan sebagai CSV URL Cloudinary, lama `null` (kolom mungkin dibuat belakangan / upload jarang).
- **Panel "Lihat semua ulasan"** (commit `88cb822`, `v=1.0.143`):
  - `fetchProductRatings`: select tambah `photos` (fallback retry tanpa `photos` kalau kolom belum ada — regex `/photos/i`), semua baris disimpan di `e.all` (bukan cuma 3 `samples` lagi; `samples` dihapus, preview pakai `e.all.slice(0,3)`).
  - Preview modal tetap 3 ulasan terbaru + tombol `pm-see-all` **"Lihat semua ulasan (N)"** yang muncul kalau `e.count > 3`.
  - Overlay baru `#reviews-all-modal` (z-index 2100, di atas modal See Description yang 2000), inject via `injectReviewsAllModal` di DOMContentLoaded: header (judul + ringkasan `★★★★☆ (4.5 · N ulasan)`) + `reviews-all-list` scrollable berisi **semua** ulasan — nama (mask anonim), bintang, tanggal `reviewDateStr` (`toLocaleDateString('id-ID')`), pesan (`pre-wrap`), thumbnail foto 74px (klik → `window.open` tab baru, hanya URL http/https). Tutup via × atau klik backdrop. Tombol tidak muncul kalau ≤3 ulasan (sudah tampil semua di preview).
- **Gambar modal See Description sticky** (commit `272d060`, `v=1.0.144`): user minta "gambar tidak kescroll, see descriptionnya aja yang kescroll". `.product-modal-image` dapat `position: sticky; top: 0; align-self: start` (grid item harus `align-self: start` biar sticky-nya jalan) — desktop: kolom gambar menempel, kolom kanan yang jalan. Mobile (≤768): `.product-modal-content` diganti dari `grid 1 kolom` jadi `flex column` (sticky grid item terkunci di row-nya sendiri, fleksibel) + `z-index: 1` + shadow bawah + `img max-height: 42dvh` — teks scroll di bawah gambar yang tetap teratas.
- **Commits**: `88cb822` → `272d060` → commit jurnal ini. Bump `v=1.0.143` → `v=1.0.144`.


### **62. Catatan 24 November 2026 (masking nama anonim dipendekkan)**

Fokus: user minta nama anonim jangan terlalu panjang bintangnya — pola lama (`aditiadwip` → `a********p`, bintang sepanjang nama) mengungkap panjang asli nama.

- **`maskAnonymousName(name)` di app.js** (pola lama didokumentasikan di #60, sudah tidak berlaku) diubah — bintang di tengah **maksimal 5**, huruf akhir hanya tampil kalau nama ≥4 huruf:
  - 1–2 huruf → `a*` (`ai` → `a*`)
  - 3 huruf → `a**`, huruf belakang disembunyikan (`ani` → `a**`, `max` → `m**`) — kalau tetap `a*i` sisa huruf tersembunyi cuma 1, gampang ditebak
  - ≥4 huruf → huruf awal + `min(len-2, 5)` bintang + huruf akhir huruf kecil (`aditia` → `a****a`, `aditiadwip` → `a*****p`, `aditia teresa` → `a*****a`)
  - kosong → `Anonim` (tidak berubah)
- Berlaku otomatis di 3 titik pemanggil: testimonials beranda (`authorName`), modal See Description (`pm-name`), panel "Lihat semua ulasan" (`ra-name`). Admin tetap nama asli, "Ulasan Saya" tidak menampilkan nama.
- Bump cache `v=1.0.144` → `v=1.0.145` di 11 file HTML (biar `app.js` lama tidak di-serve dari cache).


### **63. Catatan 24 November 2026 (marquee testimonials: buang ulasan tanpa komentar)**

- **`renderTestimonials()` (app.js)**: ulasan yang hanya kasih bintang tanpa pesan (`message` null / `""` / spasi saja) tidak dimunculkan di marquee "What Our Customers Say" — kartu dengan tanda kutip kosong `""` jadi tidak enak dilihat. Filter client-side `items = data.filter(r => (r.message || '').trim() !== '')` setelah query; kalau semua tersaring keluar → empty state lama. Sekalian amankan crash kalau query error (`data` null → `data.length` dulu bisa throw, sekarang `data || []`).
- **Tidak berlaku untuk**: badge rata-rata rating produk, modal See Description, panel "Lihat semua ulasan", moderasi admin — di sana ulasan tanpa komentar tetap tampil/dihitung.
- Bump cache `v=1.0.145` → `v=1.0.146` di 11 file HTML.


### **64. Catatan 24 November 2026 (indikator sisa edit ulasan + validasi komentar kosong)**

Konteks: dicek ulang ternyata fitur batas edit 2× **sudah aktif** (kolom `edit_count` ada di DB, diverifikasi via REST; kode guard di account.html lengkap) — jadi `feedback_edited.sql` bukan pekerjaan tertunda lagi. Dua perbaikan UX di sekitarnya:

- **Indikator sisa edit** (`accReviewCard`, account.html): di baris aksi kartu ulasan sekarang ada teks hak kanan `Sisa 2× ubah` / `Sisa 1× ubah`, dan saat `edit_count >= 2` → `Tidak bisa diubah lagi` (tombol Ubah tetap tersembunyi — sebelumnya user tidak diberi tahu kenapa tombolnya hilang). CSS `.acc-edit-left` (muted, `margin-left: auto`) + di ≤480px teks turun ke baris sendiri di bawah tombol (`.acc-review-actions` dikasih `flex-wrap: wrap` + `align-items: center`).
- **Validasi komentar kosong saat edit** (`saveAccEditReview`): simpan ditolak dengan alert "Tulis komentar dulu sebelum menyimpan." kalau isi textarea kosong/spasi — dicek **sebelum** tombol di-disable & view loading, jadi tidak perlu reset state. Ulasan awal yang memang tanpa komentar tetap bisa diedit untuk *menambah* komentar (aturannya simpan = wajib non-kosong).
- Bump cache `v=1.0.146` → `v=1.0.147` di 11 file HTML.


### **65. Catatan 25 November 2026 (env.js: buang NEWS_API_KEY & LEGACY_ADMIN_PASSWORD dari browser)**

Konteks: analisa ulang web menemukan `env.js` live masih mengirim 5 kunci ke semua pengunjung, padahal 2 di antaranya tidak dipakai di live. Keduanya dicabut dari generator — whitelist jadi 3 kunci yang benar-benar dibaca halaman.

- **NEWS_API_KEY**: hanya dipakai cabang `localhost` di `getCoffeeNews` (app.js); di live berita selalu pakai `MOCK_COFFEE_NEWS`. Fallback `API_KEY` di app.js:1 cuma placeholder (bukan kunci asli), jadi aman dibiarkan.
- **LEGACY_ADMIN_PASSWORD**: tidak dibaca halaman mana pun yang sekarang — `loginAdmin` (app.js) cuma redirect ke admin.html, dan admin.html pakai auth Supabase. Hanya `version_old/app.js` (backup lama) yang membacanya, dengan fallback hardcoded yang nilainya sudah dirotasi/mati.
- **Fix**: `generate-env-js.js` di-whitelist ke `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `EMAILJS_PUBLIC_KEY`. Karena `env.js` di-gitignore dan dibuat saat build (`vercel.json` buildCommand `node generate-env-js.js`), whitelist generator inilah gerbangnya — env var di dashboard Vercel boleh tetap ada.
- **Verifikasi**: lokal — regenerate env.js jadi 3 kunci, buka index & brew: berita tetap 3 kartu mock, produk load, tanpa error console. Live setelah push — env.js = 3 kunci, kunci retained non-empty (40/208/17), home 200, dua kunci lama hilang.
- Commit `8504667` (push `6f68cd7..8504667`). Salinan `env.js` di folder backup ternyata 404 di live (tidak ikut ter-deploy). Sisa exposure yang masih ditunda: `/JOURNAL.md`, `/version_old/*`, `/backup-2026-10-19/*`, `.gitignore`, `vercel.json` publicly fetchable → satu `.vercelignore` (belum disentuh, masih ditunda user).


### **66. Catatan 25 November 2026 (limitation form checkout: nomor WhatsApp, cascade provinsi→kota, alamat)**

Konteks: user minta "limitation" di form checkout. Akar masalah: tombol "Lanjut ke Pembayaran" itu `type="button"` (onclick `handleProceedToPayment`), jadi pattern/minlength HTML tidak pernah dipicu — JS cuma cek field kosong. Plus provinsi & kota dua select independen yang defaultnya mismatch (Jawa Barat vs Jakarta).

- **Cascade Provinsi → Kota/Kabupaten**: peta `SHIPPING_CITY_PROVINCE` / `SHIPPING_PROVINCE_CITIES` / `SHIPPING_CITY_LABELS` + helper `populateShippingCities(prov, preferred)` di app.js. Pilih provinsi → opsi kota diisi ulang hanya kota terlayani di provinsi itu (kota pertama auto-pilih); provinsi tanpa kota (Jawa Tengah) → select kota disabled "Belum ada kota terlayani". Pilih kota → provinsi ikut tersinkron. Urutan HTML address-grid diubah: Provinsi dulu, baru Kota/Kabupaten, lalu Kode Pos; default keduanya placeholder (fix mismatch lama). Semua call site disinkronkan: init checkout, `loadUserSpecificState`, `applyAddressToForm` (autofill), 2 blok geolocation — data lama mismatch diperbaiki otomatis (city menentukan province).
- **Nomor WhatsApp**: `maxlength=13` + `inputmode=numeric` + filter input hanya digit (huruf/simbol dibuang live). Validasi JS 9-13 digit angka.
- **Alamat**: `maxlength=300` + counter live "x/300", min 10 dipaksa di JS. Catatan pesanan `maxlength=200`. Kode pos `maxlength=5` + inputmode numeric.
- **Validasi nyata di `handleProceedToPayment`**: cart tidak kosong, nama≥3, phone 9-13 digit, email format valid, provinsi & kota terisi, kode pos 5 digit, alamat≥10 — masing-masing alert spesifik (sebelumnya satu alert generic).
- **Uji browser lokal** (evaluate_script): cascade Jabar→[Bekasi,Bandung]/Jakarta→Jakarta/Jateng→disabled; pilih Bandung→provinsi Jabar+ongkir 20.000; filter 'abc812def…'→'81234567890'; counter 24/300; proceed valid→pay muncul; 6 kasus invalid→alert spesifik+pay tetap hidden; autofill mismatch {city:jakarta,prov:jabar}→disinkronkan ke DKI Jakarta. Tanpa error console.
- Bump cache `v=1.0.147` → `v=1.0.148` di 11 HTML.
- Catatan: hanya form checkout yang diubah; form alamat account.html (acc-sel) masih provinsi/kota independen — bisa menyusul kalau diminta. Jawa Tengah tetap ada di daftar provinsi tapi tanpa kota terlayani (ongkir belum covering Jateng).


### **67. Catatan 25 November 2026 (kota/kabupaten persis khusus Jawa + form alamat akun disamakan)**

Konteks: user cek "apakah sudah benar kabupaten/kota/provinsinya?". Jawaban: pemetaan provinsi sudah benar geografinya, TAPI dropdown "Kota/Kabupaten" memakai nama area sederhana — "Bali" itu nama provinsi bukan kota, dan cuma 6 kota terlayani. User minta: daftar **detail/persis** (nama administratif asli), **hanya Jawa** ("belum bisa luar daerah Jawa"), dan Bali dibuang. Jawa Tengah ikut dilepas karena belum ada kota/ongkir terlayani.

- **Registry kota persis** (app.js): `SHIPPING_CITY_LABELS`/`SHIPPING_CITY_PROVINCE` dipecah jadi 10 kota selectable — DKI Jakarta (Jakarta Pusat/Selatan/Timur/Barat/Utara), Jawa Barat (Kota Bekasi, Kabupaten Bekasi, Kota Bandung, Kabupaten Bandung), Jawa Timur (Kota Surabaya). `SHIPPING_PROVINCE_CITIES` hanya memuat kota selectable per provinsi (Jabar 4, DKI 5, Jatim 1). Kunci lama (jakarta/bekasi/bandung/surabaya/medan/bali) **dipertahankan sebagai legacy** di LABELS/PROVINCE supaya pesanan & alamat lama tetap terbaca, tapi tidak muncul di dropdown.
- **Ongkir tidak berubah**: peta baru `SHIPPING_CITY_FEE` (kota persis → area ongkir) + helper `shippingFeeTable(city)`; `handleShippingUpdate` pakai helper ini. Semua kota DKI → tarif jakarta (15rb), Kota/Kab Bekasi → bekasi (15rb), Kota/Kab Bandung → bandung (20rb), Kota Surabaya → surabaya (25rb). `SHIPPING_FEES.medan`/`.bali` disisakan untuk data lama.
- **`populateShippingCities`**: opsi kota = kota selectable provinsi itu; bila `preferredCity` legacy cocok provinsi (mis. alamat lama 'jakarta'), ikut ditampilkan supaya autofill tetap jalan. Provinsi tanpa kota → select disabled.
- **`matchShippingCity` (geolokasi)**: mengembalikan kota persis — "Jakarta Selatan"→jakarta-selatan, "Kabupaten Bekasi"→kab-bekasi, "Bandung"→kota-bandung, "Surabaya"→kota-surabaya, Jabodetabek lain (Bogor/Depok/Tangerang/Jakarta generik)→jakarta-pusat. Bali/Denpasar/Medan tidak lagi dicocokkan. Teks alert "luar area" diperbarui jadi (Jakarta, Bekasi, Bandung, Surabaya — khusus Jawa) di 2 blok geolokasi.
- **checkout.html**: dropdown provinsi hanya DKI Jakarta/Jawa Barat/Jawa Timur (hapus Jateng/Bali/Sumut); dropdown kota jadi placeholder saja (diisi JS). Label error "Pilih kota/kabupaten".
- **account.html disamakan**: `CITY_LABELS` jadi precise+legacy (tampilan alamat/pesanan lama aman); opsi form alamat kota → 10 precise Jawa (tiap `li` diberi `data-prov`), provinsi → 3 Jawa. Cascade ringan `filterAccCities(province)` dipanggil dari `pickAccSel`/`setAccSel` saat provinsi berubah: sembunyikan opsi kota tak cocok, reset pilihan kota lama bila mismatch. `PROVINCE_LABELS` tetap memuat legacy untuk tampilan data lama.
- **Uji browser lokal** (evaluate_script, server :8124): checkout DKI→5 kota/ongkir 15rb, Jabar→4 kota (Kota Bandung 20rb, Kab Bekasi 15rb), Jatim→Kota Surabaya 25rb; sync kota→provinsi valid; autofill legacy {city:jakarta}→opsi "Jakarta" muncul+ongkir 15rb, {city:bali}→opsi "Bali" muncul (provinsi placeholder, area discontinued); matchShippingCity persis benar; proceed valid (kota-bandung)→pay muncul+total 60rb. Akun: 10 opsi kota/3 provinsi, Jabar→4 visible, pindah DKI→5 visible+kota Bandung lama direset. Tanpa error console di dua halaman.
- Bump cache `v=1.0.148` → `v=1.0.149` di 11 HTML.
- Catatan: alamat lama di luar Jawa (Medan/Bali) tetap tampil di akun, tapi form edit/checkout tidak lagi menawarkannya sebagai pilihan (area discontinued) — user pilih ulang kota Jawa bila mau checkout. Kepulauan Seribu tidak dimasukkan (logistik beda). Jawa Tengah bisa ditambah nanti bila ongkir Semarang dll sudah ada.


### **68. Catatan 25 November 2026 (validasi WA 08/8 + bendera, "Tambah Produk Lain" pindah ke cart)**

Konteks: user dapat saran teman (Rio B27). Dari 6 saran, dikerjakan dulu yang aman & jelas: (1) limitation nomor WhatsApp diawali 08/8 + logo bendera Indonesia di +62, (2) pindah section "Tambah Produk Lain" dari checkout ke cart. Saran "logic tambahkan produk lain dibenerin" dicek: logikanya sudah benar (tersimpan, badge update, stok terjaga, grid refresh) — belum ada bug jelas, butuh contoh spesifik bila ada perilaku yang dirasa salah. Fitur "akun bisa tambah akun lain + hapus akun" DITUNDA (besar & destruktif, perlu bahas scope dulu).

- **WhatsApp 08/8** (app.js `handleProceedToPayment`): tambah guard `if (!/^(08|8)/.test(phoneDigits))` → alert "Nomor WhatsApp harus diawali 08 atau 8 (contoh: 081234567890)." sebelum cek panjang 9-13. Penggabungan ke +62 sudah membuang `0` depan (app.js:2178 `phoneRaw.startsWith('0') ? '+62'+slice(1) : '+62'+phoneRaw`), jadi `0812…` → `+62812…` (tidak dobel 0).
- **Bendera Indonesia di +62** (checkout.html): `select#phone-prefix` (cuma 1 opsi +62, tidak dibaca JS mana pun) diganti `div#phone-prefix` badge berisi SVG bendera merah-putih (`rect fill #e70011` atas, `#ffffff` bawah) + teks "+62". Placeholder input jadi `081234567890`, pattern `(08|8)[0-9]{7,11}` (konsistensi; pattern tidak fire karena tombol type=button), teks error diperbarui. Emoji bendera 🇮🇩 sengaja TIDAK dipakai (Windows tidak render flag emoji, jadi huruf "ID").
- **"Tambah Produk Lain" pindah checkout → cart**: blok `.quick-add-section` (header + toggle `#quick-toggle` + grid `#checkout-products-list`) dipindah dari checkout.html ke cart.html (dalam `.cart-page-items`, setelah link Continue Shopping). Id grid sengaja tetap `checkout-products-list` supaya `renderCart`/`renderCheckoutProductsList`/`addToCartCheckout`/`toggleQuickAdd` (generic) langsung jalan tanpa ubah call site. Cart sudah fetch products (branch `page==='cart'` → `fetchProducts().then(renderCart)`), dan `renderCart` memanggil `renderCheckoutProductsList` bila grid ada → grid terisi di cart, termasuk saat keranjang kosong. Panggilan `renderCheckoutProductsList()` yang kini no-op di init checkout & fetch.then checkout dihapus. CSS `.quick-add-section.collapsed #checkout-products-list{display:none}` sudah ada (style.css:1949).
- **Bonus terkait v1.0.149**: field `location` order (app.js `handlePlaceOrder`) kini pakai `shippingCityLabel(city)` — sebelumnya menyimpan kunci mentah (`kota-bandung`); sekarang nama terbaca (`Kota Bandung`).
- **Uji browser lokal** (evaluate_script, server :8125): cart grid terisi 5 produk, tambah → badge 1 + localStorage tersimpan + cart-items update, toggle collapse/expand jalan. Checkout: grid/section quick-add TIDAK ada, `#phone-prefix` DIV ber-SVG bendera + "+62", nomor `1234567890` → alert 08/8 + pay hidden, `081234567890` & `81234567890` → pay muncul. Tanpa error console.
- Bump cache `v=1.0.149` → `v=1.0.150` di 11 HTML.
- Catatan: fitur akun (tambah/switch akun lain + hapus akun) belum disentuh — "hapus akun" destruktif (pesanan/ulasan/alamat), perlu desain + konfirmasi terpisah.


### **69. Catatan 25 November 2026 (badge stok "Tambah Produk Lain" konsisten — sisa turun 1 per tekan)**

Konteks: lanjutan saran Rio "logic tambahkan produk lain dibenerin". User kasih contoh konkret: di keranjang ada 1 produk, stok 5, tekan Tambah malah angka stoknya jadi 3. Direproduksi di browser lokal (server :8123, evaluate_script): qty keranjang naik benar 1 per tekan (bukan increment ganda), tapi **badge stoknya yang tidak konsisten** — `renderCheckoutProductsList` menampilkan **stok total** (`Stok: N unit`) selama sisa > 2, lalu mendadak ganti menampilkan **sisa** (`Sisa X unit`) begitu sisa ≤ 2. Akibatnya sekali tekan angka yang tampil bisa loncat turun lebih dari 1 (mis. stok 4: qty 1 → "Stok: 4", tekan → qty 2 → "Sisa 2"; turun 2 padahal nambah 1). Itu yang dirasakan user sebagai "stok 5 jadi 3".

- **Fix** (app.js `renderCheckoutProductsList` ~2018-2028): badge sekarang SELALU menampilkan sisa stok yang konsisten — default `stockText = "Sisa ${availableStock} unit"` (`availableStock = max(0, p.stock - qtyDiKeranjang)`). Cabang: `p.stock <= 0` → "Stok Habis" (merah, tombol disabled); `availableStock === 0` → "Max (N di keranjang)" (oranye, disabled); `availableStock <= 2` → warna oranye (teks tetap "Sisa X unit"). previously teks "Sisa X" hanya di cabang ≤2; sekarang jadi default, jadi angka turun tepat 1 tiap tekan.
- **Uji browser lokal** (evaluate_script, :8123, produk BOX PREMIUM ROBUSTA stok 4): qty 1 → "Sisa 3", tekan → qty 2 "Sisa 2", tekan → qty 3 "Sisa 1", tekan → qty 4 "Max (4 di keranjang)" + tombol "Habis"/disabled, tekan lagi tetap 4 (limit stok terjaga). Keranjang kosong → semua badge "Sisa {stok penuh}" (4/9/40/34/4), tombol aktif. Tanpa error console.
- Bump cache `v=1.0.150` → `v=1.0.151` di 11 HTML (22 penggantian, CRLF terjaga; `npm run check:assets` OK).
- Catatan: ini murni perbaikan tampilan badge; logika tambah/stok/penyimpanan sudah benar dari #68. Fitur akun (tambah/switch + hapus) masih DITUNDA.


### **70. Catatan 26 November 2026 (ganti alert() native + validasi form alamat checkout/akun)**

Konteks: sisa `alert()` native di file aktif sudah 0 (audit menyeluruh; backup lama di `backup-2026-10-19/` dkk. berisi alert lama tapi bukan file aktif). Fokus: (1) tutup sisa alert native + pasang tone kustom per kategori, (2) fix bug `+62+62` di phone checkout, (3) validasi limitasi form alamat (nama max 30, phone wajib, alamat max 300, dll). Commit `179e52c`.

- **Tone `showAlertModal` otomatis per kategori** (keputusan user): error/gagal → `danger`, sukses → `success`, informatif → `info`, validasi input/stok → default `warning`. Helper tone dipasang manual di kasus kunci: popup diblokir, data struk hilang, alamat tidak ditemukan, geolokasi gagal/didukung, luar area pengiriman (`info`).
- **Fix bug `+62+62`**: root cause — `applyAddressToForm` menyalin phone mentah (`+62812…`) ke input checkout yang punya prefix statis `+62`, lalu `handlePlaceOrder` lama: `phoneRaw.startsWith('0') ? '+62'+slice(1) : '+62'+phoneRaw` (salah jika sudah `+62…`). Helper baru `normalizePhoneLocal(raw)` (konversi `+62..`/`62..`/`8..` → `08..`) + `isValidPhoneLocal(raw)` (`/^08\d{7,11}$/`). Dipakai di: `applyAddressToForm`, `handlePlaceOrder` (`'+62' + normalizePhoneLocal(phoneRaw).slice(1)`), `handleProceedToPayment`, `saveCurrentFormAddress`, `loadFormData`, input listener checkout (buang awalan `62` live), `editAddress` account.
- **`<form id="checkout-form" novalidate>`** + kedua button "Lanjut ke Pembayaran" (desktop & mobile-paybar) `type="button"` — menghilangkan validation bubble HTML5 native yang muncul di atas tombol (kemungkinan besar penyebab "alert native" yang masih terlihat user; selain cache versi lama `v=1.0.151`).
- **Validasi limitasi form alamat** (app.js `saveCurrentFormAddress` + account.html `accSaveAddress`): nama 3–30 karakter; phone wajib + `isValidPhoneLocal` + normalisasi; kelurahan/kecamatan 2–80; alamat 10–300; kode pos 5 digit. Input HTML: nama `maxlength=30`, phone `maxlength=13 inputmode=numeric required`, postal `maxlength=5 inputmode=numeric`.
- **account.html**: sisa `alert()` di Buy Again / edit ulasan diganti `showAlertModal`.
- **Bump cache** `v=1.0.152` → `v=1.0.153` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK, scan 0 `alert()` native. Push `179e52c`.


### **71. Catatan 26 November 2026 (email ketat @gmail.com, telepon maks 12 digit, tombol kembali ke keranjang)**

Konteks: user minta (1) validasi email ketat — di belakang harus `@gmail.com`, tolak iseng seperti `blabla@gmail.comwdfsf`; (2) nomor telepon kelebihan 1 karakter, maks 12 saja; (3) checkout belum ada tombol kembali ke keranjang (panah). Commit `d2572d7`.

- **Email ketat** (app.js): helper baru `isValidEmailStrict(raw)` → regex `/^[^\s@]+@gmail\.com$/i`. Dipakai di `handleProceedToPayment` (ganti regex longgar lama). `blabla@gmail.comwdfsf` ❌ ditolak, `nama@gmail.com` ✅ diterima. Pesan error: *"Masukkan email yang valid (harus berakhiran @gmail.com)."* Input checkout: placeholder `contoh@gmail.com`, `maxlength=100`, `autocomplete=email`, teks error diperbarui. Catatan: hanya form checkout; field email akun (Supabase auth) tidak disentuh.
- **Telepon maks 12 digit** (sebelumnya 13): `isValidPhoneLocal` → `/^08\d{7,10}$/` (9–12 digit); input listener `slice(0, 12)`; `maxlength="12"` di checkout (`customer-phone`, pattern `(08|8)[0-9]{7,10}`) & account (`acc-addr-phone`); semua pesan error 9-13 → 9-12 / maks 12 digit.
- **Tombol kembali ke keranjang** (checkout.html): link `← Kembali ke Keranjang` (`href=cart.html`, class `.checkout-back-cart`) di atas judul "Complete Your Order". CSS baru di style.css: inline-block, margin-bottom 12px, font 0.85rem muted, hover gold (meniru pola `.acc-gate-back`).
- **Bump cache** `v=1.0.153` → `v=1.0.154` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK. Push `d2572d7`.
- Catatan: kalau nanti mau longgarkan email (domain lain selain Gmail), tinggal ubah `isValidEmailStrict` — satu titik saja.


### **72. Catatan 27 November 2026 (validasi inline semua form — merah di bawah field, bukan popup)**

Konteks: user minta validasi merah muncul **di bawah field** setelah blur (klik area kosong) atau submit — bukan popup `showAlertModal` per-field. Diterapkan ke checkout, account (alamat), dan contact. Commit berikutnya (v=1.0.155).

- **Helper inline di app.js** (sebelum `getAddressBookKey`): `FORM_VALIDATORS` (name/phone/emailGmail/emailLoose/address/postal/province/city/kelurahan/kecamatan/message; name pakai `/\p{L}/u` — tolak `123456`), `setFieldError(el,msg)` (toggle `.has-error` + inject/tampilkan `.error-message`), `validateFieldNow` (set `data-touched`), `initInlineValidation(el,validator)` (blur → tampilkan; input/change → live update hanya jika sudah `data-touched`), `validateFormFields(entries)` (validasi semua, return bool, focus + scroll smooth ke field pertama yang gagal), `checkoutValidationEntries()`.
- **CSS `style.css`**: blok `/* Validasi inline JS */` — `.form-group.has-error .error-message` / `.acc-field.has-error .error-message` display block + border merah input/select/textarea/`.acc-sel-btn`. Dropdown checkout `.form-group select` → `appearance:none`, `border-radius:12px`, chevron SVG data-URI (seperti `.acc-sel`). `.address-book-item.selected .address-book-use` → border gold + bg `#fffbf2`.
- **Checkout**: `handleProceedToPayment` — hanya "Keranjang kosong" → `showAlertModal`; field error → `validateFormFields(checkoutValidationEntries())` inline. Init: `checkoutValidationEntries().forEach(initInlineValidation)`. `saveCurrentFormAddress` pakai `validateFormFields` (nama/phone/alamat). `applyBookAddress` set `window._selectedBookIdx` + class `.selected`; `renderAddressBook` render highlight; `deleteBookAddress` menyesuaikan index; `window._selectedBookIdx = -1` di global.
- **Account**: `<form id="acc-addr-form" novalidate>`; `accSaveAddress` pakai `validateFormFields` (8 field termasuk hidden city/province via `FORM_VALIDATORS.city/province`) alih-alih `showAlertModal`; IIFE `initAccAddrInlineValidation` bind blur ke 6 field visible; `pickAccSel` clear `setFieldError(hidden,'')` saat opsi dipilih.
- **Contact**: `#contact-form novalidate`; `validateContactForm` (name/emailLoose/phone/message) dipakai di submit EmailJS **dan** tombol WhatsApp (ganti `cf.checkValidity()`); input listener contact-WA strip non-digit + `slice(0,12)` + konversi `62…`→`0…`. Error-message div diperbarui (ID/EN → pesan Indonesia + `maxlength`).
- **Bump cache** `v=1.0.154` → `v=1.0.155` di 11 HTML (22 penggantian). Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos), scan sisa `showAlertModal` per-field validasi = 0 (hanya rating bintang yang tetap modal — bukan field form).
- Catatan: popup `showAlertModal` tetap untuk non-field (keranjang kosong, sukses kirim, dsb). Kalau mau longgarkan email domain lain, ubah `emailLoose`/`emailGmail` di `FORM_VALIDATORS` — satu titik.


### **73. Catatan 27 November 2026 (dropdown custom checkout + auto-clear highlight alamat)**

Konteks: user minta (1) dropdown checkout jadi kotak bundar kustom (`.acc-sel` style) bukan native `<select>`, (2) highlight alamat tersimpan terpilih (`window._selectedBookIdx` / class `.selected`) otomatis dihapus saat form diedit manual.

- **Dropdown kustom checkout** (app.js `initCheckoutCustomSelects`): native `<select>` dijaga sebagai sumber nilai (diposisikan 1px/opacity 0, tak terlihat), UI `.acc-sel` (btn + menu) dibangun di atasnya via JS. Value hook `Object.defineProperty(select,'value',{...})` tangkap semua penyeset `.value` programatis (termasuk `populateShippingCities`/`applyAddressToForm`) agar tampilan selalu sinkron; MutationObserver (`childList`+`attributes disabled`) rebuild menu saat opsi berubah. Klik opsi → `select.value = …` + dispatch `change` (bubbles) agar listener asli (`change` provinsi→isi kota, delivery-service→ongkir, payment-method→tampilan pembayaran) tetap jalan. Menu ditutup klik di luar / Esc. CSS `.acc-sel-btn:disabled` ditambahkan.
- **Auto-clear highlight** (checkout init): `input`/`change` pada `#checkout-form` reset `window._selectedBookIdx = -1` + hapus class `.selected` di item alamat tersimpan, saat user mengetik/mengubah field secara manual (tidak terpicu saat nilai di-set secara programatis).
- **`validateFormFields`**: fokus dialihkan ke `.acc-sel-btn` bila field gagal adalah select yang sudah di-custom (agar scroll/focus tidak menyentuh input 1px tersembunyi).
- **Bump cache** `v=1.0.155` → `v=1.0.156` di 11 HTML (22 penggantian). Verifikasi: `node --check app.js` OK, `npm run check:assets` OK.


### **74. Catatan 27 November 2026 (dropdown checkout saling tutup, auto-Kapital nama, kode pos proporsional, sisa kuota foto ulasan)**

Konteks: 4 permintaan user: (1) buka dropdown checkout satunya → yang lain otomatis tutup; (2) nama otomatis Kapital per kata saat tekan tempat luar (`adi suherman` → `Adi Suherman`); (3) field kode pos terlalu besar tidak sebanding dengan form di sebelahnya; (4) ulasan tampilkan sisa kuota foto (misal sudah 1 → "sisa 2 foto yang dapat dikirim").

- **Dropdown saling tutup** (app.js `toggle`): state `open` diganti pakai `wrap.classList.contains('open')` (closure `let open` dihapus — supaya penutupan programatis dari dropdown lain tetap sinkron). Saat membuka, semua `.checkout-sel.open` lain di-close dulu (class + `aria-expanded`).
- **Auto-Kapital nama** (app.js baru): `titleCaseName(s)` — trim, rapikan spasi, lowercase, lalu Kapital huruf pertama tiap kata (regex `(^|[\s./-])(\p{L})/gu`). `initNameAutoCapitalize(el)` pasang listener `blur` + `change`; saat nilai berubah dispatch `input` (bubble) supaya `saveFormData`/validasi ikut jalan. Dipasang di: checkout `customer-name`, contact `contact-name`, account `acc-addr-name` (account.html), plus `applyAddressToForm` (alamat tersimpan juga di-Kapital saat diterapkan).
- **Kode pos proporsional** (style.css): `.address-grid` `1fr 1fr 1fr` → `1fr 1fr 0.6fr` (kolom ketiga/ kode pos jadi ~60% lebar kolom lain — pas untuk 5 digit). Mobile tetap 1 kolom (media query lama).
- **Sisa kuota foto ulasan** (app.js): label `Tambah foto (opsional, maksimal 3)` dikasih `id="rate-photo-label"`; `rateRenderPhotos` update teks dinamis: 0 foto → teks awal; 1–2 foto → `Sisa N foto yang dapat dikirim`; 3 foto → `Foto sudah penuh (maksimal 3)`. Ikut berubah saat foto ditambah/dihapus.
- **Bump cache** `v=1.0.156` → `v=1.0.157` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos).


### **75. Catatan 27 November 2026 (fix tanggal journal #72/#73 + tinggi kode pos disamakan dropdown)**

Konteks: user (1) menemukan entri journal #72 & #73 bertanggal "26 November 2026" padahal dikerjakan 27 November (commit `691d641` & `4637ebd` keduanya 27 Nov — diverifikasi via `git log --date`); (2) field kode pos checkout **ketinggian** (lebih tinggi) dari dropdown Provinsi/Kota di sebelahnya — lihat gambar `Images/Contoh Tampilan Halaman Checkout Ukuran Kode Pos yang Harus Diperbaiki.png`.

- **Tanggal journal**: heading #72 dan #73 diubah `26 November 2026` → `27 November 2026`. #70/#71 tetap 26 November (commit konten `179e52c`/`d2572d7` memang 26 Nov; hanya jurnalnya di-commit pagi 27 Nov via `b6d2282`).
- **Tinggi kode pos** (style.css): akar masalah — input `.form-group input` padding `16px` + font `1rem` → tinggi ~53px, sedangkan dropdown kustom `.acc-sel-btn` padding `11px 13px` + font `0.9rem` → ~41px. Fix: `.address-grid .form-group input { height: 42px; padding: 0 13px; font-size: 0.9rem; border-radius: 12px; }` + `.address-grid .acc-sel-btn { height: 42px; padding-top/bottom: 0 }` → ketiga field di baris itu seragam 42px, font & radius (12px) ikut match. Mobile tetap 1 kolom.
- **Bump cache** `v=1.0.157` → `v=1.0.158` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK.


### **76. Catatan 27 November 2026 (catatan alamat sejajar counter + jarak form checkout dirapikan)**

Konteks: user (1) minta tulisan "Catatan: …" disejajarkan dengan angka batasan `118/300` (gambar `Images/Contoh Tampilan Halaman Checkout Untuk Tulisan Catatan tolong disejajarkan dengan angka batasan, biar rapih.png`) — sebelumnya counter di baris kanan sendiri lalu catatan di baris kiri berikutnya (zigzag, tidak rapi); (2) jarak antar-form di checkout tidak konsisten dan "hampir berhimpitan".

- **Catatan + counter satu baris** (checkout.html): div counter lama + `<p id="address-helper-note">` digabung jadi `<div class="address-helper-row">` (catatan `flex: 1` di kiri, `#address-count` `flex-shrink: 0` di kanan). Inline style dipindah ke CSS baru `.address-helper-row` (margin-top 6px dari textarea). ID `address-helper-text`/`address-count` dipertahankan — JS (`clearFormData`, deteksi lokasi, `updAddrCount`) hanya ubah `textContent`, jadi aman.
- **Jarak grid alamat → Layanan Pengiriman = 0px** (akar "hampir berhimpitan"): `.address-grid` tidak punya `margin-bottom` sementara `.address-grid .form-group { margin-bottom: 0 }` (desktop) — jadi jaraknya cuma sisa line-height label. Fix: `.address-grid` dikasih `margin-bottom: 30px` (sama dengan `.form-group` default) → semua jarak antar-form checkout seragam 30px (NAMA→WA→EMAIL→h3→ALAMAT→grid→LAYANAN→CATATAN→tombol).
- **Mobile**: `.address-grid .form-group:last-child { margin-bottom: 0 }` ditambah di media query — mencegah margin 20px item terakhir di dalam grid menumpuk dengan margin 30px grid (jadi 50px). Hasil HP: jarak dalam grid 20px, keluar grid 30px = sama dengan form lain di HP.
- **Bump cache** `v=1.0.158` → `v=1.0.159` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK.


### **77. Catatan 01 Desember 2026 (fitur edit nama & foto profil + fix nav akun hilang)**

Konteks: (1) fitur baru halaman account — ubah nama tampilan & foto profil pengguna (gambar `Images/Tampilan Halaman Account Perlu Perbaikan bagian Gambar Akun Pengguna Current.png`) dengan limit server-side 2x/hari zona `Asia/Jakarta` (reset 00:00 WIB), pilihan foto dari akun Google atau upload sendiri via Cloudinary unsigned upload (`upload_preset: unsigned_123`), menyimpan di tabel `profiles` (bukan `user_metadata`); (2) nav akun (sidebar account) tiba-tiba hilang setelah beberapa deploy.

- **Fitur edit profil** (v=1.0.160): form `#prof-form` di `#section-profile` (account.html:207) dengan field Nama Tampilan (maks 30 char) + Foto Profil (2 opsi: Foto Google / Upload dari Perangkat), akun foto aktif dari `user_metadata.avatar_url` Google, tombol "Ubah Foto" (`profPickFile`), tombol simpan `saveProfile` dengan batas quota & validasi, notifikasi quota tersisa. Data disimpan ke `profiles` via Supabase, UKT kolom `avatar_url` + `display_name`.
- **Nav akun hilang FIXED** (v=1.0.161–162): `let activeProfile = null;` terlambat di-declare (TDZ) sedangkan `updateAuthUI` memakainya → ReferenceError tertangkap try/catch sehingga nav tidak pernah render. Dipindahkan deklarasi ke baris 20 (scope global), duplikat di bawah dihapus; juga tangani error `getActiveProfile` di `updateAuthUI` biar tetap render walau query gagal. Commit `70e965b` (161) + `4dceedc` (162), bump cache `v=1.0.161` → `v=1.0.162`.


### **78. Catatan 01 Desember 2026 (perbaikan render Profil Saya: kuota, nama, thumbnail & foto)**

Konteks: setelah fitur edit profil (v=1.0.160), section Profil Saya macet — kuota selalu "Memuat kuota…", nama kosong, thumbnail profil kosong, walaupun foto Google user `user_metadata.avatar_url` ada (sidebar tampil).

- **Fallback render instan + fallback user_metadata** (v=1.0.163–165): `initProfSection`/`profRender` dibungkus try/catch dengan fallback `user_metadata`; `profRenderFallback()` di-render **sebelum** query profiles agar tampil instan; tambah `withTimeout(promise, 8000)` untuk `sync_profile`/`getActiveProfile` (diagnosis: query menggantung → kuota/nama/thumb tak pernah terisi); placeholder "+" (`profPlusSvg`) untuk foto belum di-upload (`.acc-prof-empty`); OAuth `scopes: 'openid email profile'` di `signInWithOAuth`.
- **Tombol Ubah Foto + detail error** (v=1.0.166): tombol "Ubah Foto" (`profPickFile`, `.acc-prof-edit-btn`) muncul di samping avatar; pesan error simpan menampilkan `err.message` aktual.
- **Helper profil dipindah ke scope global** (v=1.0.167): `activeProfile`, `_profileCache`, `getActiveProfile`, `invalidateProfileCache` sebelumnya tersembunyi **di dalam** `renderFeaturedProducts` (edit salah tempat) → error "invalidateProfileCache is not defined" saat save profil; dipindah ke scope global agar bisa dipakai account.html; `renderFeaturedProducts` dibersihkan. Bump cache `v=1.0.163` → `v=1.0.167`, verifikasi `node --check app.js` + `npm run check:assets` OK.


### **79. Catatan 02 Desember 2026 (rapikan checkout HP, layout status pesanan, tombol reset foto default)**

Konteks: user (1) layout status pesanan di Pesanan Saya (HP) panjang dan terpotong/berantakan (gambar `Images/Tampilan Halaman Pesanan Saya Perbaikan Bagian Tulisan Status Pemesanan.png`); (2) checkout di HP ada gap besar di paling atas dan konten "agak terhimpit" kiri-kanan (gambar `Images/Tampilan Halaman Checkout yang harus Diperbaiki 1.jpeg` / `2.jpeg`); (3) ingin tombol untuk kembali ke foto profil default (foto Google).

- **Layout status Pesanan Saya HP**: `.acc-order-top` pakai `flex-wrap: nowrap` + `> div:first-child { flex: 1 1 auto; min-width: 0 }`, `.acc-order-id` ellipsis (`overflow/text-overflow/white-space nowrap`), `.acc-status-chip` `flex-shrink: 0`; di `@media (max-width: 480px)` chip dikecilkan (`font-size: 0.65rem`, padding `4px 9px`) + `.acc-order-id { font-size: 0.88rem }`.
- **Checkout HP**: gap atas dikecil — `.checkout-section` mobile padding-top 64px → 24px (ditetapkan di media query 992px **dan** 768px setelah aturan global agar tidak saling menimpa); konten lebih lega — `.cart-details, .order-summary` padding 40px → `20px 16px` di mobile (cart-details punya padding 40px yang menambah gap atas & bikin konten sempit/"terhimpit").
- **Tombol "↺ Kembali ke Foto Default"**: baru di akun profil (account.html:248), muncul saat sumber foto "upload", konfirmasi via `showConfirmModal`, bersihkan pilihan upload lalu simpan ke foto Google (`.acc-prof-reset-btn`). Bump cache `v=1.0.167` → `v=1.0.168` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos), inline script account.html OK via `new Function`, commit `bf0c3ca` pushed ke branch `main`.


### **80. Catatan 02 Desember 2026 (kartu quick-add dibesarin saat cart kosong di laptop)**

Konteks: setelah fix cart kosong melebar penuh (v=1.0.169), grid quick-add `minmax(130px, 1fr)` bikin kartu produk mungil & banyak kolom (~8 kolom) di laptop. Perbaiki biar kartu lebih besar.

- **Kartu lebih besar saat kosong** (`style.css`): `grid-template-columns: repeat(auto-fill, minmax(130px, 1fr))` yang tadinya inline style di `cart.html:72` dipindah ke CSS biar bisa di-override; untuk `.cart-page-container.cart-empty` dipakai `minmax(180px, 1fr)` → ~6 kolom, kartu lebih lega. `.quick-add-section.collapsed #checkout-products-list { display: none }` dipertahankan.
- **Bump cache** `v=1.0.169` → `v=1.0.170` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos), commit `541cb52` pushed ke branch `main`.


### **81. Catatan 02 Desember 2026 (dropdown custom contact + foto upload bertahan & tombol edit ganti foto)**

Konteks: user (1) dropdown native "masif" di halaman contact (Keperluan, Status stand) ingin diganti dropdown custom bundar seperti checkout; (2) foto upload dari perangkat harus tetap tersimpan walau pindah ke Foto Google, dan kartu "Upload dari Perangkat" perlu tombol edit/ganti foto dengan konfirmasi sebelum simpan.

- **Dropdown custom contact** (app.js `initCheckoutCustomSelects`): tambahkan ID `contact-purpose` + `stand-status` ke daftar yang di-enhance (native `<select>` dijaga sebagai sumber nilai, UI `.acc-sel` dibangun di atasnya). Sudah jalan di semua halaman karena IIFE ini berjalan di `DOMContentLoaded` tanpa batasan halaman. CSS `.acc-sel-btn` sudah global (width 100%) jadi tampil rapi di `.form-group`.
- **Foto upload bertahan + tombol edit** (`supabase/profiles.sql`, `account.html`, `style.css`): tambah kolom `uploaded_avatar_url` (add column if not exists) supaya foto upload tidak ditimpa saat pindah ke Foto Google (`update_profile` hanya menimpa `uploaded_avatar_url` saat sumbernya `upload`, di luar itu dipertahankan). `account.html`: `profRender` baca `uploaded_avatar_url` sebagai foto upload (fallback lama kalau belum migrasi); `saveProfile` jangan kosongkan `profFileUrl` saat sumber google; kartu "Upload dari Perangkat" dapati tombol "Ubah Foto" (`acc-prof-src-edit`) yang muncul saat ada foto upload, alur: pilih file → konfirmasi `showConfirmModal` → simpan; batalkan kembali ke state terakhir.
- **Bump cache** `v=1.0.170` → `v=1.0.171` di 11 HTML. Catatan: user harus jalankan ulang `supabase/profiles.sql` di Supabase SQL Editor untuk migrasi kolom baru & fungsi `update_profile` baru (file dirancang aman diulang).


### **82. Catatan 02 Desember 2026 (fix: dropdown contact jadi custom & scope toggleCustom)**

Konteks: dropdown custom `contact-purpose` + `stand-status` di halaman contact masih native (bawaan browser) karena `initCheckoutCustomSelects` (IIFE) masih tertinggal di dalam blok `else if (page === 'checkout')` di `app.js` — baru jalan di halaman checkout, bukan contact. Selain itu, blok `toggleCustom` (show/hide input "Lainnya") sebelumnya tersisip di dalam `document.addEventListener('click')` di IIFE tersebut, padahal dipanggil dari submit handler contact → bisa ReferenceError runtime.
- **Pindahkan IIFE ke luar blok page** (`app.js`): `initCheckoutCustomSelects` sekarang dijalankan di `DOMContentLoaded` setelah rantai if/else halaman, jadi native `<select>` di halaman contact juga di-enhance jadi `.acc-sel` kotak sudut bundar (`border-radius: 12px`) di kedua dropdown (Keperluan & Status stand). `initClearBookSelectionOnEdit` pindah sekalian (punya guard `if (!form) return`, aman di semua halaman). Rantai `else if (about/brew/contact)` berubah jadi `if` agar rantai checkout bisa ditutup sebelum IIFE. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos).
- **Perbaiki `toggleCustom`** (`app.js`, blok `contact` di dalam `if (cf)`): didefinisikan di scope yang benar dengan pengecekan null, terdaftar sebagai listener `change` pada `#contact-purpose`, dipanggil saat inisialisasi & setelah `cf.reset()` di submit handler.
- **Bump cache** `v=1.0.172` → `v=1.0.173` di 11 HTML. Commit & push ke branch `main` (hash muncul di log commit).


### **83. Catatan 02 Desember 2026 (badge pesanan baru di admin)**

Konteks: admin ingin tanda notifikasi (seperti ikon mail/badge) di samping menu "Orders" kalau ada pesanan baru, dengan angka 1, 2, dst.
- **Badge notifikasi** (`admin.html`): tambah `<span id="admin-orders-badge" class="admin-notif-badge">0</span>` di samping teks "Orders" di sidebar; CSS `.admin-notif-badge` (merah, border-radius 10px, disembunyikan via `.empty` saat nol).
- **Logika** (`admin.html`): `updateOrdersBadge()` menghitung order dengan status `PENDING` dari `allOrdersData` sebagai "pesanan baru", menampilkan angka pada badge dan menyembunyikannya saat 0; dipanggil di akhir `loadOrders()` (jadi terupdate saat halaman orders dibuka, setelah hapus pesanan, dan setelah ubah status via `handleUpdateStatus`). Tidak ada kolom `is_new` di tabel `orders`, jadi `PENDING` dijadikan representasi "baru".
- **Bump cache** `v=1.0.173` → `v=1.0.174` di 11 HTML. Verifikasi: inline script admin.html OK via `new Function`, `npm run check:assets` OK (11 halaman lolos). Commit & push ke branch `main`.


### **84. Catatan 02 Desember 2026 (hapus langkah "Pembayaran Berhasil" di Track Order)**

Konteks: pembayaran dilakukan manual (bukti diunggah & diverifikasi admin), jadi langkah otomatis "Pembayaran Berhasil" di timeline halaman pelacakan (`track.html`) menyesatkan.
- **track.html**: hapus step `tl-2` ("Pembayaran Berhasil"). Timeline sekarang 4 langkah: Pesanan Dibuat → Diproses → Dikirim → Selesai.
- **app.js** (`setTrackTimeline`): loop 4 langkah (`i < 4`), bar lebar `cur * 25%`. Status mapping tidak berubah (PENDING=1, CONFIRMED/PAID=2, SHIPPED=3, DELIVERED/COMPLETED=4) jadi saat admin mengonfirmasi pembayaran, langkah aktif langsung bergeser ke "Diproses" — sesuai alur manual.
- **Bump cache** `v=1.0.174` → `v=1.0.175` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos), track.html tidak lagi mengandung `tl-2` / "Pembayaran Berhasil". Commit & push ke branch `main`.


### **85. Catatan 02 Desember 2026 (fix status "Selesai" di Track Order)**

Konteks: user kirim gambar `Images/Contoh Tampilan halaman Tract, Status Selesai Perlu Diperbaiki.png` — badge status tampil "COMPLETED" mentah (Inggris, tanpa pill) saat pesanan selesai; referensi `Images/Contoh Tampilan halaman Selesai di Tract.jpeg` (marketplace lain) menunjukkan label "Selesai" yang benar.
- **Label badge** (`app.js` `TRACK_STATUS_LABELS`): tambah `COMPLETED: 'Selesai'` dan `PAID: 'Diproses'` — sebelumnya status COMPLETED jatuh ke fallback `rawStatus` → tampil "COMPLETED" tanpa terjemahan. `statusText` (catatan di bawah timeline) juga ditambah `COMPLETED` + `PAID`.
- **CSS badge** (`track.html`): tambah `.status-badge.completed` + `.status-badge.paid` (pill hijau) — sebelumnya class `completed` tidak ada di CSS → tampil teks hitam polos tanpa pill.
- **Kalibrasi ulang map timeline** (`app.js` `setTrackTimeline`): setelah langkah "Pembayaran Berhasil" dihapus (#84), map tidak disesuaikan (off-by-one untuk 4 langkah) — PENDING salah tampil "Diproses" aktif, CONFIRMED aktif di "Dikirim", dst. Map baru (indeks 0-based): `PENDING:0, CONFIRMED/PAID:1, SHIPPED:2, DELIVERED/COMPLETED:3` → COMPLETED men-highlight "Selesai" sebagai langkah aktif (konsisten dengan desain lama di mana langkah terakhir = current), bar `cur * 25%`. Struk print/PDF/PNG ikut benar karena `getTrackReceiptData()` membaca teks dari DOM badge.
- **Bump cache** `v=1.0.175` → `v=1.0.176` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos). Commit & push ke branch `main`.


### **86. Catatan 02 Desember 2026 (fix timeline "Selesai" tidak tersorot — ID step track.html salah nomor)**

Konteks: user kirim gambar `Images/Perbaikan Status Selesai.png` — badge sudah benar "SELESAI" (pill hijau), tapi di timeline langkah "Dikirim" yang tersorot (current) sementara "Selesai" tetap putih. Akar masalahnya bukan map status, melainkan **ID elemen step di `track.html` tidak konsisten dengan loop `setTrackTimeline`**: saat langkah "Pembayaran Berhasil" dihapus (#84), step yang tersisa tetap memakai ID lama `tl-1, tl-3, tl-4, tl-5` (tl-2 dilepas, sisanya tidak dinomori ulang), sedangkan JS me-loop `tl-1` s/d `tl-4`. Akibatnya `tl-2` tidak ada → `continue`, `tl-3` (Diproses) dan `tl-4` (Dikirim) yang kena class, dan `tl-5` (Selesai) **tidak pernah disentuh** → selalu putih untuk status apa pun.
- **Renumber ID step** (`track.html`): `tl-3→tl-2` (Diproses), `tl-4→tl-3` (Dikirim), `tl-5→tl-4` (Selesai); tanggal step ikut `tl-d3→tl-d2`, `tl-d4→tl-d3`, `tl-d5→tl-d4` (hanya `tl-d1` yang dipakai JS, sisanya konsistensi). Sekarang COMPLETED/DELIVERED → `cur=3` → tl-1..3 `done`, tl-4 (Selesai) `current` — sesuai referensi.
- **Bump cache** `v=1.0.176` → `v=1.0.177` di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos).


### **87. Catatan 03 Desember 2026 (toggle bahasa ID/EN di nav + footer, fix overflow footer)**

Konteks: user ingin pemilihan bahasa di kanan nav — kotak lonjong (pill) dengan bendera + tulisan IDN/EN sampingnya. Scope: nav, footer, dan mobile drawer saja (konten halaman & admin belum diterjemahkan). Default: Bahasa Indonesia.

- **i18n** (`app.js`): kamus `I18N` (id/en) dengan kunci `nav.*`, `auth.*`, `footer.*`, `lang.*`; `currentLang` disimpan ke `localStorage` (`smartdrip_lang`); `applyLang(lang)` ganti `document.documentElement.lang`, update tombol, dan swap `innerHTML` semua elemen `[data-i18n]`; `t()` fallback ke kunci jika hilang.
- **Tombol bahasa** (`initLanguageToggle`): `<button class="lang-toggle">` di-inject ke setiap `nav.container` (10 halaman) — dalamnya `<span class="lang-flag">🇮🇩/🇺🇸</span>` + `<span class="lang-code">IDN/EN</span>`, klik ganti bahasa. Tampil di desktop (kanan nav) dan HP (di samping hamburger, karena `.nav-links` disembunyikan).
- **HTML**: 10 halaman diberi `data-i18n` + teks sumber Bahasa Indonesia di nav-links, footer (ft-links, CTA, brand, note, footer-bottom), termasuk drawer (`buildMobileMenu`) dan auth UI dinamis (Login/ Akun Saya / Keluar). `account.html`, `checkout.html` (nav lebih pendek), dan `history.html` (footer-bottom tanpa Admin Login) diedit masing-masing.
- **CSS overflow** (`style.css`): `.ft-links-cols` diubah dari `grid-auto-flow: column` dengan track `auto` (max-content → meledak lebar saat teks IDN lebih panjang) jadi `grid-template-columns: repeat(2, minmax(0, 1fr))` agar kolom terbatas & teks link dapat wrapping (`overflow-wrap: anywhere`, `width: 100%`); `.ft-grid > * { min-width: 0 }` biar item susut; `.footer-bottom .ft-right { margin-right: 0 }` di `@media 900px`. Mengatasi footer geser ke kanan melebihi layar (layar hitam saat geser kanan).
- **Bump cache** `v=1.0.177` �+' `v=1.0.178` (style.css + app.js) di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos).

### **88. Catatan 03 Desember 2026 (perbaikan header setelah toggle bahasa)**

Konteks: setelah diterapkan terjemahan, header rusak: logo "KG Kreasi Guna" susur ke 3 baris, link keranjang jadi teks "KERANJANG" (ikon+badge hilang), dan halaman meledak ke kanan (garis gelap karena `html { background: var(--coffee-dark) }`).

- **Cart link** (10 HTML): hapus `data-i18n="nav.cart"` dari `<a class="cart-nav-icon">` — `applyLang` mengganti `innerHTML` seluruh elemen, jadi ikon SVG + badge cart dihapus dan diganti teks. Cart desktop tetap ikon-only seperti asli.
- **CSS** (`style.css`): `.nav-links li { margin-left: clamp(8px, 2vw, 24px) }` (dari 15/3vw/40); `.logo { flex-shrink: 0 }` + `.logo-subtitle { white-space: nowrap }` biar logo tidak disusut-kencur; `.lang-toggle { flex-shrink: 0 }` dan margin kecil. Header kini muat di dalam container tanpa overflow horizontal.

- **CSS** (`style.css`): `.nav-links a { font-size: 0.8rem; letter-spacing: 0.8px }` (dari 0.85rem / 1.5px) — teks nav lebih rapat & sempit.
- **Teks**: `nav.track` berubah "Lacak Pesanan" → "Lacak" di kamus i18n (`app.js`), drawer (`buildMobileMenu`), nav-links, dan footer (10 HTML). EN tetap "Track Order".
- **Bump cache** `v=1.0.178` �+' `v=1.0.179` (style.css + app.js) di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos).

### **90. Catatan 03 Desember 2026 (bendera toggle bahasa pakai SVG + rata tengah)**

Konteks: user cek tombol ganti bahasa — bendera tidak muncul dan isi tombol belum rata. Akar masalah: emoji bendera (🇮🇩/🇺🇸) **tidak dirender Windows/Chrome** (jadi huruf "ID"/"US" atau kosong).

- **SVG bendera** (`app.js` `FLAG_SVG`): Indonesia (merah-putih) & AS (stripes+bintang biru) sebagai inline SVG 23×15. Dipakai di `initLanguageToggle` (awal) dan `applyLang` (`innerHTML`, bukan `textContent`). Flag putih dikasih `box-shadow: 0 0 0 1px rgba(0,0,0,.18)` di CSS biar tidak hilang di background putih.
- **Rata isi tombol** (`style.css`): `.lang-flag { display: inline-flex; align-items: center; line-height: 0 }`, `.lang-flag svg { display: block }`, `.lang-code { line-height: 1 }`, `.lang-toggle { justify-content: center }` — flag & teks kini vertikal-tengah.
- **Bump cache** `v=1.0.179` �+' `v=1.0.180` (style.css + app.js) di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos).

### **91. Catatan 03 Desember 2026 (footer dikembalikan ke layout asli + toggle bahasa di drawer HP)**

Konteks: user cek footer — susunan teks tidak stabil (berubah dari layout asli); dan minta toggle bahasa dipindah ke dalam burger menu di HP.

- **Footer** (`style.css`): `.ft-links-cols` dikembalikan ke `grid-template-rows: repeat(4, auto)` + `grid-auto-flow: column` (layout asli: 2 kolom mengikuti isi); `.ft-links a` kembali `width: fit-content`; tambah `min-width: 0` pada `.ft-links-cols`, `.ft-links a`, serta `.ft-grid > * { min-width: 0 }` agar kolom bisa menyusut & teks IDN panjang (`overflow-wrap: anywhere`) tidak mendorong halaman meledak ke kanan (hilangkan bagian hitam saat digeser kanan).
- **Toggle bahasa HP**: header toggle disembunyikan di `@media (max-width: 1024px)`; toggle baru (bendera SVG + IDN/EN) ditambahkan di dalam drawer `#mm-drawer` (pill hitam, tengah) dengan `onclick="toggleLang()"`. `applyLang` memperbarui semua `.lang-flag` / `.lang-code` (header + drawer) via `querySelectorAll`.
- **Bump cache** `v=1.0.180` �+' `v=1.0.181` (style.css + app.js) di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos).

### **92. Catatan 03 Desember 2026 (HP: hapus toggle bahasa dari drawer, hamburger ke kanan, toggle bahasa ke kiri)**

Konteks: user cek versi HP — toggle bahasa masih muncul di luar burger menu di layar >1024px (mis. iPad landscape); serta minta burger menu ke samping kanan & toggle bahasa ke tempat hamburger sebelumnya (kiri, di samping logo).

- **Drawer HP**: hapus tombol toggle bahasa dari template `#mm-drawer` di `buildMobileMenu` (`app.js`); hapus CSS `.mm-drawer .lang-toggle`.
- **Header HP** (`style.css`): `@media (max-width: 1024px)` �+' `@media (max-width: 1200px)`; `.nav.container .lang-toggle { display: inline-flex !important; order: 2; }`, `.mobile-menu-toggle { order: 3; margin-left: auto; }` — hasil: hamburger di kanan, toggle bahasa di kiri di samping logo. Desktop (>1200px) tetap toggle bahasa di kanan header.
- **Bump cache** `v=1.0.182` �+' `v=1.0.183` (style.css + app.js) di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos). Commit & push ke branch `main`.

### **93. Catatan 03 Desember 2026 (toggle bahasa HP di pinggir kanan samping hamburger)**

Konteks: user cek versi HP �?" toggle bahasa terasa di tengah (aneh), minta dipinggir ke sebelah kanan.

- **CSS** (`style.css`, `@media (max-width: 1200px)`): `.nav.container .lang-toggle { order: 2; margin-left: auto; }` dan `.mobile-menu-toggle { order: 3; }` (hapus margin-left: auto dari hamburger) �?" hasil: hamburger ujung kanan paling luar, toggle bahasa menempel di kiri hamburger (kanan header). Toggle tidak lagi muncul di tengah.
- **Bump cache** `v=1.0.183` �+' `v=1.0.184` (style.css + app.js) di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos). Commit & push ke branch `main`.

### **94. Catatan 03 Desember 2026 (toggle bahasa HP rapat ke kanan + modal produk HP)**

Konteks: user cek HP — toggle bahasa masih agak jauh dari burger menu di tablet; dan modal detail produk (setelah menekan "See Description") tampak aneh di HP.

- **Toggle HP** (`style.css`, `@media (max-width: 1200px)`): `.nav.container .lang-toggle { order: 2; margin-left: auto; }` dan `.mobile-menu-toggle { order: 3; }` — toggle melekat ke kiri hamburger di ujung kanan header (tidak lagi di tengah). Desktop (>1200px) tetap toggle di kanan header.
- **Modal produk HP** (`style.css`, `@media (max-width: 768px)`): `.product-modal-image { position: static; }` (gambar tidak lagi menempel dan menutupi deskripsi saat discroll) dan gambar `max-height: 42dvh` �+' `30dvh` biar deskripsi lebih cepat terbaca.
- **Bump cache** `v=1.0.184` �+' `v=1.0.185` (style.css + app.js) di 11 HTML. Verifikasi: `node --check app.js` OK, `npm run check:assets` OK (11 halaman lolos). Commit & push ke branch `main`.

### **95. Catatan 09 Desember 2026 (terjemahan badan halaman: ID ↔ EN benar-benar jalan)**

Konteks: user laporkan toggle bahasa tidak berfungsi — konten yang tadinya Inggris tidak berubah ke Indonesia. Akar masalah: `data-i18n` hanya dipasang di nav + footer, sedangkan seluruh badan halaman (hero, section, kartu, form) adalah teks Inggris polos tanpa tanda, sehingga `applyLang` tidak menyentuhnya.

- **Konvensi**: sumber HTML = Bahasa Indonesia, kamus `I18N.en` yang menggantinya saat toggle (konsisten dengan nav/footer).
- **6 halaman utama** diberi `data-i18n` + teks sumber Indonesia: `index`, `about`, `history`, `products`, `brew`, `contact` (blok admin di contact.html dilewati — tersembunyi). Total **189 kunci** dipakai, semua terverifikasi ada di kamus `id` & `en` (skrip cek khusus).
- **Kamus `I18N`** (`app.js`): +150+ kunci per bahasa (`home.*`, `about.*`, `hist.*`, `prod.*`, `brew.*`, `contact.*`, `testi.*`, `news.*`, plus `footer.contactus` yang sebelumnya hilang dari kamus).
- **`applyLang`** diperluas: dukung `data-i18n-ph` (placeholder input) dan panggil hook `window.onLangChange` **hanya saat bahasa benar-benar berubah** (flag `changed`) untuk me-render ulang konten yang di-generate JS.
- **Teks JS di-`t()`-kan**: kartu produk (`See Description`/`Add to Cart`/`Sold Out`/`Only {n} left!`/`Belum ada rating`), featured grid (`Shop Now`), modal produk (stok, judul Deskripsi, ulasan, tombol keranjang), tombol `Read More` berita, tombol `Lihat Semua Ulasan`, semua pesan kosong — plus `data-i18n` pada tombol/modal agar ikut berganti saat toggle.
- **Urutan inisialisasi**: `applyLang(getSavedLang())` dipindah ke **setelah** `buildMobileMenu` (label drawer ikut terjemah) dan tetap jalan walau `menuToggle` tidak ada; `injectProductModal`/`injectReviewsAllModal` memanggil `applyLang(currentLang)` setelah menyuntik HTML-nya.
- **Verifikasi**: `node --check app.js` OK; `npm run check:assets` OK (v=1.0.186, 11 halaman); skrip cek 189 kunci `ALL OK`, kamus tanpa duplikat (196 key/bahasa); tes logika `applyLang` di Node (DOM tiruan): ID → EN → ID → toggle → kunci tak dikenal, semuanya lulus.
- **Bump cache** `v=1.0.185` → `v=1.0.186` (style.css + app.js) di 11 HTML.

### **96. Catatan 14 Desember 2026 (terjemahan halaman transaksional: cart/checkout/track/account + teks JS)**

Konteks: laporan user — (1) menu/footer di halaman checkout menempel ke tombol ganti bahasa, (2) halaman selain Home/About/Products/Brew/Contact belum bisa ganti bahasa. Diagnosis: toggle berfungsi di semua halaman; akar masalah murni badan halaman + string JS tanpa `data-i18n`/`t()`.

- **3 fix CSS laporan lama** (`style.css`): `html { overflow-x: hidden; }` (baris ~31) biar tidak ada scroll horizontal; `@media 992px` `.checkout-container { grid-template-columns: 1fr; gap: 20px; }` (menu/footer tidak lagi berdempetan di HP); `@media 768px` `.product-modal-image img { width: auto; max-height: 30dvh; margin: 0 auto; display: block; }`.
- **`cart.html`** badan di-`data-i18n` penuh + `<html lang="id">` (192 baris).
- **`checkout.html`** badan di-`data-i18n`: final summary (`checkout.final`, `cart.subtotal`, `checkout.shipfee`, `cart.total`), area pembayaran (`checkout.pay.*`), mobile paybar, map modal (`checkout.map.*`).
- **`track.html`** badan di-`data-i18n` + `<html lang="id">`: hero, form id, hint, hasil (id/tanggal/status/metode/pengiriman/total), timeline `track.tl.1-4`, panel item, struk, catatan, `track.reorder`, 3 kartu bantuan.
- **`account.html` badan statis** di-`data-i18n` penuh: gate, sidebar, section head/sub, filter pesanan & ulasan, loading, form alamat (label + placeholder + opsi kota/provinsi baru `sel.city.*`/`sel.prov.*` yang dibungkus `<span data-i18n>` agar SVG check tidak hilang), profil, modal edit ulasan.
- **`account.html` inline script** di-`t()`-kan total: `STATUS_STYLES.label` jadi kunci `acc.st.*`, `noteMap` jadi `acc.note.*`, timeline pakai `track.tl.1-4`, kartu pesanan/ulasan/alamat, semua modal konfirmasi (`acc.savephoto.*`, `acc.resetphoto.*`, `acc.delrev.*`, `acc.addr.del.*`), pesan error/kuota/profil (`acc.quota.*`, `acc.prof.*`, `acc.saving`, `acc.session.expired`, dll). `fmtDate` kini pakai locale mengikuti `currentLang`.
- **Label kota/provinsi lintas bahasa** (`app.js`): + `SHIPPING_CITY_LABELS_EN`, `SHIPPING_PROVINCE_LABELS`/`_EN`, helper `shippingProvinceLabel()`; `shippingCityLabel()` kini memilih map sesuai `currentLang` — dipakai checkout/track/alamat akun.
- **`window.renderAccountForLang()`** (di account.html, dipanggil `onLangChange`): render ulang pesanan (buka lagi detail yang sedang terbuka), ulasan, alamat, `profRender()`, sinkron label dropdown terpilih + label tombol form alamat (mode edit vs simpan).
- **Kamus `I18N`**: +±100 kunci per bahasa (`acc.*`, `sel.*`, `cart.*`, `checkout.*`, `track.*`, `form.*`, `rate.*`, `alert.*`, `addrbook.*`, `common.*`, `confirm.*`) — kedua dict seimbang.
- **Verifikasi**: `node --check app.js` OK; skrip cek kunci `437 keys / ALL OK`; cek inline script semua halaman OK; `npm run check:assets` OK (v=1.0.187, 11 halaman).
- **Bump cache** `v=1.0.186` → `v=1.0.187` (style.css + app.js) di 11 HTML.

### **97. Catatan 15 Desember 2026 (bug keranjang: produk tidak bisa dimasukkan / checkout bilang kosong)**

Konteks: laporan user — (1) barang ditambah via quick-add "Tambah Produk Lain" di `cart.html` → di `checkout.html` dibilang kosong, (2) di `products.html` tombol Add to Cart tidak memasukkan apa pun, baik sebelum maupun setelah login.

Diagnosis kode (2 cacat nyata yang saling melengkapi):

- **Cacat utama — perbandingan `id` produk pakai `===` ketat.** Kunci di `Object.keys(cart)` dan nilai yang dikirim `onclick="addToCart('${p.id}')"` **selalu string**, sedangkan `id` dari Supabase bisa `number`. Akibatnya `DYNAMIC_PRODUCTS.find(p => p.id === id)` selalu gagal → `if (!p) return;` **diam-diam** (tanpa toast, tanpa badge) di `addToCart`, `addToCartCheckout`, `updateQty`, `removeFromCart`, dan `renderCart` (`if (!p) return ''` → daftar baris jadi kosong → subtotal Rp 0 → checkout bilang "keranjang kosong"). Konsisten dengan laporan: kegagalan terjadi **sebelum dan sesudah login** (tidak bergantung sesi), dan quick-add di cart juga ikut gagal sehingga checkout memang tidak pernah menerima barang. Pencocokan yang `id`-nya berasal dari Supabase langsung (mis. stok, feedback) tetap jalan — hanya jalur yang lewat `Object.keys`/`onclick` yang patah.
  - **Fix**: helper baru `findProductById(id)` (app.js, tepat setelah `let DYNAMIC_PRODUCTS`) yang mencocokkan `String(p.id) === String(id)`. Semua 10 pemakaian `DYNAMIC_PRODUCTS.find(...)` yang membandingkan id diganti ke helper ini.
- **Cacat kedua — keranjang tamu tidak pernah dipindah ke keranjang user saat login.** Kunci storage: `coffee_cart` (tamu) vs `coffee_cart_<uid>` (login) via `getCartStorageKey()`, **tanpa migrasi**; `loadUserSpecificState()` menimpa `cart` dari kunci sesuai sesi saat ini, dan `handleLogout()` malah menghapus `coffee_cart`. Jadi barang yang ditambahkan sebelum login hilang saat sesi terbentuk (gejala: keranjang terisi → sesaat kemudian kosong).
  - **Fix**: di `updateAuthUI()`, tepat setelah `currentUserId` diisi, cabang `currentUserId && !oldUserId` menggabungkan isi `coffee_cart` ke `coffee_cart_<uid>` (jumlah dijumlahkan, kunci invalid dibuang), menulisnya balik ke storage, menimpa `cart`, lalu `localStorage.removeItem('coffee_cart')`.
- **Baris produk hilang dari katalog**: `renderCart()` dulu `return ''` untuk item yang tidak ditemukan → keranjang terlihat kosong tanpa penjelasan. Kini dirender sebagai baris "Produk tidak tersedia lagi / Product no longer available" (kunci `cart.missing`) dengan tombol hapus, untuk halaman cart **dan** tampilan checkout.
- **Terjemahan pesan di alur yang sama**: `addToCart` kini pakai `t('acc.added')`; modal stok pakai kunci baru `stock.out` & `stock.max` (ID+EN).
- **Verifikasi**: `node --check app.js` OK; skrip cek kunci `441 keys / ALL OK`; `npm run check:assets` OK (v=1.0.188, 11 halaman).
- **Bump cache** `v=1.0.187` → `v=1.0.188` (style.css + app.js) di 11 HTML.
- **Belum terjawab dari user**: apakah tombol Add to Cart menampilkan toast + badge ikut naik (kalau tidak → memang kena cacat id di atas). Kalau masih gagal setelah fix ini, langkah berikutnya: cek `p.stock` (bisa `null`/string dari form admin) dan pastikan produk benar-benar `enabled`/ada di tabel `products`.

### **98. Catatan 15 Desember 2026 (bug keranjang lanjutan: login → cart & checkout kosong padahal sudah diisi)**

Konteks: user melaporkan **saat login**, produk yang ditambah via `products.html` tidak muncul di `cart.html`, dan quick-add di `cart.html` tidak muncul di `checkout.html`. Fix #97 (`findProductById` + migrasi keranjang tamu) sudah terdeploy (terverifikasi `app.js` live punya helper & HTML live pakai `?v=1.0.188`), sehingga cacat id bukan penyebabnya. Flow tamu terbukti normal lewat reproduksi headless Chrome (products → cart → gate → checkout semua tampil).

**Diagnosis — race condition di `updateAuthUI()` (app.js):**

1. `DOMContentLoaded` membaca keranjang dengan `getCartStorageKey()` saat `currentUserId` **masih null** → `cart` = isi key tamu (`coffee_cart`, umumnya kosong) — baris 5454.
2. `updateAuthUI()` mengisi `currentUserId = uid` (sinkron, sesudah `await getSession`), lalu merge tamu→user (tamu kosong → `cart` **tetap `{}`**), lalu `await getActiveProfile(session)` (query jaringan profiles) — baris 1493–1531.
3. **Di jendela await itu**, callback `fetchProducts().then(() => renderCart())` (cart baris 5518, checkout baris 5482) dapat berjalan lebih dulu. `renderCart()` baris pertama selalu `localStorage.setItem(getCartStorageKey(), JSON.stringify(cart))` — dengan `currentUserId` sudah `uid`, ia **menulis `{}` ke `coffee_cart_<uid>` → data keranjang user terhapus permanen**.
4. `loadUserSpecificState()` (sesudah await) membaca key yang sudah hancur → `cart = {}` → halaman tampil "Keranjang belanjamu kosong" / badge 0.

Ini menjelaskan kedua gejala: add di products lalu buka cart = kosong; quick-add di cart lalu buka checkout = kosong (checkout mengalami race yang sama).

**Bukti reproduksi deterministik** (Chrome headless + stub sesi login + tunda query profiles 3 detik + preload `coffee_cart_<uid>` = `{produk: 2}`):

- Tanpa fix: di t=1.0s/2.2s/5.2s → `userKey` = `{}`, tampil "Keranjang belanjamu kosong", badge 0 (**bug tereplikasi persis**).
- Dengan fix: `userKey` tetap `{produk: 2}` di semua titik waktu, baris item & badge tampil.

**Fix**: di `updateAuthUI()`, tepat setelah merge tamu→user dan **sebelum** `await getActiveProfile` pertama, tambah pembacaan sinkron `cart = JSON.parse(localStorage.getItem(getCartStorageKey()) || '{}')`. Karena tidak ada titik `await` antara pengisian `currentUserId` dan blok ini, `renderCart` yang jalan selama jendela race selalu menulis isi keranjang yang benar (bukan `{}` dari key tamu).

**Verifikasi**: `node run7.js` (skenario race) lulus dengan fix; uji regresi flow tamu penuh (run4: products → cart → gate → guest → checkout, subtotal Rp 40.000) tidak berubah; `npm run check:assets` OK.

**Bump cache** `v=1.0.188` → `v=1.0.189` (style.css + app.js) di 11 HTML — memaksa browser memuat `app.js` baru.

### **99. Catatan 15 Desember 2026 (tombol bahasa masih di tengah header HP — selector salah)**

Konteks: laporan user + screenshot (`Images/Contoh tampilan Lokasi Tombol Bahasa Yang Harus Diperbaiki supaya berdampingan dengan tombol burger menu.png`) — di layar HP tombol toggle bahasa (`EN`/`IDN`) terlihat **di tengah** header, bukan menempel di kiri tombol burger.

Diagnosis (diukur langsung via CDP di viewport 411px): `order` lang-toggle = `0` dan `margin-left` = `10px` — artinya rule media query **tidak pernah terpakai**, padahal di `style.css` sudah ada `.nav.container .lang-toggle { order: 2; margin-left: auto; }` (fix lama, dicatat di entri sebelumnya). Penyebabnya: **selector `.nav.container` salah**. Elemen header adalah `<nav class="container">` (tag `nav` + class `container`), sedangkan `.nav.container` mencari *elemen dengan dua class* `nav` dan `container` — tidak ada elemen yang cocok, jadi bloknya mati total akibat satu titik salah ketik (`.nav` vs `nav`). Akibatnya `space-between` membagi rata 3 item terlihat (logo, lang-toggle, burger) → lang-toggle jatuh di tengah, persis seperti screenshot.

**Fix** (`style.css`, `@media (max-width: 1200px)`): selector diganti `nav.container .lang-toggle` (tag+class) + tambah `margin-right: 14px` biar ada jarak ke burger. Urutan flex kini: logo (order 0) → lang-toggle (order 2, `margin-left: auto` menyerap ruang sisa) → burger (order 3): logo di kiri, [toggle bahasa + burger] menempel di ujung kanan.

**Verifikasi**: ukur ulang CDP 411px — `order: 2`, `margin-left: auto` (≈78px), jarak toggle→burger 14px, burger nempel di tepi kanan; screenshot header memastikan tampilan sesuai permintaan. Desktop (>1200px) tidak tersentuh (rule ada di dalam media query). `npm run check:assets` OK.

**Bump cache** `v=1.0.189` → `v=1.0.190` (style.css + app.js) di 11 HTML.


### **100. Catatan 28 & 29 Desember 2026 (halaman detail produk `product.html?id=…` — layout 3 kolom, Stat Kopi radar, i18n lengkap)**

Konteks: user minta tombol "See Description" membuka halaman detail produk penuh (`product.html?id=…`) menggantikan modal, mengikuti gambar referensi `Images/Contoh Tampilan Halaman Product, Tolong Dirapihkan.png` — lalu serangkaian permintaan perapihan lanjutan (ukuran gambar, breadcrumb, Stat Kopi, i18n toggle, hapus Description & galeri thumbnail); hari kedua (29 Des) menyusul perapihan tampilan HP.

- **Halaman & routing**: `product.html` baru (breadcrumb, `noindex`, cache `v=1.0.191`); `app.js` routing `page === 'product'` (~line 5526) panggil `fetchProducts().then(renderProductDetail)` sendiri — entry `'product'` **dihapus** dari array `needsProducts`. Tombol See Description di kartu produk kini `href product.html?id=…` (modal lama tidak dipakai untuk jalur ini).
- **Layout 3 kolom final** (`style.css` blok `.pd-*` ~line 4310–4506): `.pd-grid` = `260px | 300px | 1fr` → gambar (max 260px) | info (dirapatkan: font/padding/margin kompaktif) | Stat Kopi (360px). Responsive: 1024px → 2 kolom (stat full-width), 768px → 1 kolom. Gambar sempat 380→320→280→260px bertahap sesuai permintaan; sticky gambar & galeri thumbnail sempat ada lalu **dihapus** atas permintaan user.
- **Breadcrumb 4 level**: `🏠 › Produk › Kategori › Nama` — kategori di-hardcode heuristic (BOX→Drip Box, POUCH/EPEPO→Espresso Pouch, lain→Drip Bag). Rule global `nav { justify-content: space-between }` (style.css:75) bikin breadcrumb tersebar → di-override `.pd-breadcrumb { justify-content: flex-start !important }`.
- **Stat Kopi radar chart**: grade diturunkan otomatis dari taste profile via `pdDeriveStats(p)` (Aroma/Flavor Complexity dari jumlah `flavor_notes`; Acidity/Body/Aftertaste dari field; Balance = rata-rata), SVG hexagon 6 sumbu via `pdBuildRadar(statsL)`; label min-width 110px + `viewBox` 380px supaya teks ID tidak terpotong. Semua label & deskripsi i18n (`pd.sa.*`, 18 varian ID+EN).
- **Taste profile DB**: `supabase/product_detail_columns.sql` (kolom `flavor_notes, acidity, body, aftertaste, net_weight`) **sudah di-run user** di Supabase; data 5 produk (Drip Bag Arabica/Robusta, Box Premium Arabica/Robusta, EPEPO) **diisi via REST API** PATCH dan diverifikasi terisi.
- **Blok Description dihapus** dari halaman detail + CSS `.pd-desc-block` ikut dibuang (permintaan user).
- **i18n lengkap**: semua teks halaman detail (judul, info, taste, qty/add-to-cart, ulasan) pakai `data-i18n`/`t()` dengan key `pd.*` ID+EN; **fix**: `window.onLangChange` kini memanggil `renderProductDetail()` ulang supaya render dinamis (radar, ulasan, breadcrumb) ikut berganti bahasa (commit `9cf5e7f` — sebelumnya hanya elemen statis yang terjemah).
- **Commits (semua sudah push ke `origin/main`, repo `aditiadwi/Kreasi-Guna`)**: `4079e30` (halaman detail + taste profile + bump v=1.0.191) → `6e8c875` → `f94189c` → `a3b2294` (Stat Kopi radar) → `bc31d56` → `7ea61c0` → `95c9e4f` → `0879343` (buang thumbnail) → `ea1b99b` → `def661d` (hapus Description) → `dba149d` (i18n halaman) → `16417a5` (i18n taste + Stat Kopi) → `9cf5e7f` (re-render on toggle) → `bb6b2ee` → `0bd7bf7` (label radar fix).
- **Verifikasi berulang**: `node --check app.js` lolos, `npm run check:assets` OK (12 halaman, `v=1.0.191` konsisten), brace `style.css` balance setiap kali. Encoding CRLF/latin1 utuh.
- **HP: tombol qty & keranjang sebaris (29 Des)**: user kasih screenshot `Images/Contoh Tampilan Halaman Product di HP, Sesuaikan tombol -1+ sama tombol keranjang supaya samping sampingan.png` — di ≤768px `.pd-actions` sempat `flex-direction: column` (qty di atas, tombol penuh di bawah). Diganti `flex-wrap: nowrap` + `.pd-qty { flex-shrink: 0 }` + `.pd-add-btn { flex: 1 }` → `[− 1 +]` di kiri, "Tambah ke Keranjang" melebar ke sisa ruang. Bump `v=1.0.191` → `v=1.0.192` di 12 halaman (24 referensi, byte-level Latin-1), verifikasi `check:assets` OK + brace 1105/1105. Commit `32551df`.


### **101. Catatan 30 Desember 2026 (animasi radar Stat Kopi: area arsiran mengembang + fix race render ganda)**

Konteks: user minta animasi "di gambar statnya, area yang diarsir ngembang kayak JoJo Bizarre Adventure" — dua iterasi desain lalu laporan "refresh kadang ngembang, sebagian besar tidak" yang ternyata bug race, bukan selera.

- **Iterasi 1 — fade kartu (commit `4ee15a1`, `v=1.0.193`)**: kartu `.pd-stat` fade+scale sekali saat masuk layar via IntersectionObserver + flag `pdStatAnimated`. User klarifikasi yang dimaksud bukan kartunya tapi **polygon arsirannya** → diganti.
- **Iterasi 2 — polygon mengembang (commit `af7897d`, `v=1.0.194`)**: polygon data + titik vertex dibungkus `<g class="pd-radar-shape">` (grid & label statis); CSS `@keyframes radarGrow` `scale(0)→scale(1)` dengan `transform-box: view-box; transform-origin: 190px 144px` (= cx,cy radar) + easing back-out `cubic-bezier(0.34,1.56,0.64,1)` 0.65s → overshoot ±6% ala anime. Guard `prefers-reduced-motion`. Trigger sama: prep (opacity 0) → IntersectionObserver `threshold: 0.3` → anim. Diukur via CDP: transform `0.22 → 0.65 → 1.06 → 1.0`.
- **Bug "sebagian besar tidak ngembang" (user, 30 Des)**: diuji via CDP (Node 24 `WebSocket` global + Edge `--remote-debugging-port`, server statis lokal) → **ter-reproduksi deterministik**: panggil `renderProductDetail()` dua kali dengan jeda 800ms → class akhir tinggal `pd-radar-shape` (tanpa anim = statis). Akar masalah: flag `pdStatAnimated` sekali-jalan — saat bahasa tersimpan EN, boot memanggil render **dua kali** (`applyLang(getSavedLang())` line 5547 → `onLangChange` → render #A, lalu routing line 5623 → render #B; `fetchProducts()` tidak dedup jadi dua fetch paralel yang selesai di frame berbeda). IO render #A fires true di sela → flag=true → render #B (DOM pengganti) kena early-return → tidak pernah animasi. Skenario serupa: toggle bahasa & back/forward (bfcache) juga bikin statis. Reload EN/ID lokal lolos semua (latency localhost terlalu kecil untuk race-nya — karena itu bug lolos dari test pertama).
- **Fix (commit `dd60ddd`, `v=1.0.195`)**: flag **dibuang**; `pdSetupStatAnim()` disiapkan ulang di tiap render — `pdStatIO` lama di-`disconnect()` dulu (observer tidak berebut), shape di-remove `pd-shape-anim` lalu di-add `pd-shape-prep`; callback IO menambah guard `e.target.isConnected` + re-query shape dari target. Efek samping yang diterima: render ganda & toggle bahasa kini **memutar animasi ulang** (dari pada statis), back/forward via `window.addEventListener('pageshow', e => e.persisted && pdSetupStatAnim())` ikut replay.
- **Verifikasi CDP (semua ✓)**: race render ganda 800ms → `ANIMATES` (sebelumnya `STATIC`); reload EN ×3 & ID ×3 → animasi jalan tiap kali; toggle ID↔EN ×2 → re-animate. `node --check app.js` OK, `check:assets` OK (`v=1.0.195` di 12 halaman), brace `style.css` 1115/1115.
- **Catatan UX**: di desktop radar ada di layar pertama (grid 3 kolom) jadi animasi jalan saat konten muncul — kalau mata masih di gambar/judul bisa kelewat; di HP jalan saat radar masuk layar. Commits: `4ee15a1` → `af7897d` → `dd60ddd` (semua sudah push).


### **102. Catatan 30 Desember 2026 (tombol lanjut di cart ikut asal kedatangan + label jadi Continue Browsing)**

Konteks: user minta tombol "← Continue Shopping" di `cart.html` tidak hardcode ke products — kalau masuk cart dari home, tombolnya harus balik ke home ("continue browsing"); dari products → products; plus ikut toggle bahasa. Lanjutan: label "Continue Shopping"-nya sendiri diganti jadi "Continue Browsing".

- **Deteksi asal** (`initContinueShopping`, dipanggil di routing `page === 'cart'`): href diambil dari `document.referrer` (hanya same-origin, `pathname+search+hash` — query `product.html?id=…` ikut utuh); kalau kosong (buka langsung/refresh) fallback ke `sessionStorage['kg_cart_from']` yang diisi oleh listener click global (setiap klik `a[href]` yang menuju `cart.html` menyimpan `location.pathname+search`); kalau tetap kosong atau referrer = cart sendiri → default `products.html` (perilaku lama).
- **Label per asal** via swap atribut `data-i18n` (jadi otomatis ikut toggle bahasa tanpa handler tambahan): index/products/product → `cart.continue`; halaman lain (checkout, contact, dll) → `cart.back` (`← Kembali` / `← Back`); fallback → `cart.continue`. Awalnya ada key kembar `cart.continueBrowse` untuk index — **disatukan** saat label diganti.
- **Label diganti (commit `6696442`)**: `cart.continue` ID `← Lanjut Belanja` → `← Lanjut Jelajahi`, EN `← Continue Shopping` → `← Continue Browsing` (key `cart.continueBrowse` dihapus dari kedua kamus; teks statis di `cart.html:61` ikut). Tombol empty-state `cart.browse` ("Lihat Produk"/"Browse Products") tidak disentuh — itu CTA eksplisit ke products dan tombol lanjut memang tersembunyi saat keranjang kosong (`renderCart` line 2428).
- **Visibilitas tidak berubah**: `btn-continue-shopping` tetap `display:none` saat cart kosong (aturan lama `renderCart`).
- **Verifikasi CDP (semua ✓)**: home→cart = `/index.html` + "← Lanjut Jelajahi"; products→cart = `/products.html`; product detail→cart = URL dengan `?id=` utuh; direct load tanpa jejak = `products.html` default; storage fallback index = benar; toggle EN→ID→EN = "← Continue Browsing" ↔ "← Lanjut Jelajahi". `node --check` OK, `check:assets` OK (`v=1.0.196` → `v=1.0.197`), push `741e440` (fitur) + `6696442` (label).

### **Catatan buat besok (lanjut)**

- **Cek burger menu di HP setelah deploy**: buka halaman mana pun → tap hamburger → pastikan drawer tampil (item full-width rata kiri, section Jelajahi/Pesanan & Akun, ikon, badge keranjang). Test close via X dan via klik item. ~~bg biji kopi~~ sudah diputuskan hapus permanen (#60). Label drawer + nav desktop kini sama-sama Bahasa Indonesia dan ikut toggle ID/EN (#95).
- **Lanjutan terjemahan**: halaman `cart`, `checkout`, `track`, `account` **sudah** di-`data-i18n` + teks JS di-`t()`-kan (#96). Yang **belum**: halaman `admin` (sidebar admin sendiri, sengaja dilewati) + teks error bawaan Supabase/exception yang masih mentah, serta `<title>` setiap halaman (belum ikut toggle bahasa).
- Tes alur akun end-to-end di HP & desktop: login → Pesanan Saya (detail expand) → Beri Ulasan/Beli Lagi di item selesai → Ulasan (ubah/hapus) → Alamat (tambah/ubah/hapus)
- Kalau mau lanjut lagi: bikin ulang halaman Detail Pesanan full-page dari nol (commit `9003b84` cuma jadi referensi, jangan langsung cherry-pick — harus dirapikan dulu biar nggak amburadul)
- Cek RLS Supabase tabel `feedback`: kalau UPDATE/DELETE ditolak buat user biasa, tombol Ubah/Hapus ulasan bakal error — perlu policy khusus atau dipindah server-side
- Cek hasil deploy Vercel: pastikan Track Order hero + halaman Detail Pesanan tampil benar di HP
- Supabase Dashboard → Authentication → URL Configuration (Site URL + Redirect URLs) — biar OAuth Google jalan
- Ide lanjutan halaman akun (versi lanjutan): Wishlist, Metode Pembayaran, Pengaturan Akun, timeline detail pakai timestamp asli kalau kolomnya ada





