# Struktur & Pembaruan Copywriting Website Laras.ai

Dokumen ini merangkum struktur halaman dan pembaruan copywriting **Homepage Laras.ai (Section 1–8, lengkap hingga Footer)** yang telah diselaraskan dengan hasil meeting *Strategize Website & Socmed* (Patricco, Adam, Annisha, dan Ayu).

## 1. Prinsip Strategi Website (Acuan Utama)

* **Positioning "Service as a Software":** Jual jasa dan hasil nyata dalam bentuk software—bukan jual aplikasi atau fitur satuan (*scan receipt*, *approval*, 2FA). Posisikan Laras layaknya merekrut asisten/konsultan ahli yang langsung membereskan pekerjaan tanpa memaksa user belajar software baru.
* **Keamanan & Skalabilitas:** Tegaskan bahwa inti produk adalah memastikan koneksi perusahaan ke AI berjalan aman, nyaman, dan mudah. Mulai dari Finance sebagai *use case* aktif, sambil menjaga framing tetap terbuka untuk lintas divisi (HR, Project Management, operasional lainnya).
* **Khusus Calon Customer (Bukan Investor):** Website diprioritaskan untuk jualan langsung ke calon pengguna dan berfungsi sebagai pengganti brosur cetak. Materi investor tetap dipisah di *pitch deck* tersendiri.
* **Struktur Berlapis:** Jaga **Homepage (Halaman 1)** tetap ringkas dan bebas istilah teknis yang membingungkan. Penjelasan detail tiap fitur (seperti memo atau *purchase*) ditempatkan di halaman fitur terpisah.
* **Aturan 30 Detik & 5 Detik:** Pengunjung harus langsung paham apa yang ditawarkan dan tertarik mencoba dalam **maksimal 30 detik** di Homepage (dan **5 detik** untuk menangkap maksud tiap poin/kartu).
* **Problem-First & Dampak Terukur:** Buka narasi dari masalah harian yang langsung terasa relevan (*"ini persis masalah di kantor saya"*), lalu jual dampak konkret seperti penghematan waktu (**seharian penuh → ~5 menit**) dan kelegaan saat *approval* (analisa otomatis + *reminder* netral tanpa sungkan).

---

## 2. Navigasi & CTA Global (Navbar)

* **Menu Rekomendasi:** `Solutions` *(menggantikan `Features` agar konsisten dengan pendekatan problem-first)* · `How It Works` · `Pricing` · `About`
* **Catatan QA:** Pastikan setiap item menu memiliki halaman atau *anchor section* tujuan yang aktif (tidak ada *dead link*).
* **CTA Navbar:** `Start Free Trial` (Primary) · `Log In` (Text/Ghost)

---

## 3. Section 1: Hero

### Tujuan Section
Dalam 5–30 detik pertama, pengunjung langsung menangkap 3 hal: (1) Laras adalah asisten AI perusahaan yang aman dengan ruang kerja privat untuk menjaga pengeluaran, (2) cara pakai praktis cukup kirim nota/bukti transaksi tanpa belajar software baru, dan (3) mengotomatisasi tagihan rutin sekaligus mendeteksi kenaikan harga, tagihan ganda, dan kesalahan pajak sebelum uang keluar.

### Copywriting — Versi Inggris (Default)
* **Headline (H1):** `Protect company spending with a secure AI assistant` *(sorot `secure AI assistant` menggunakan font serif **Cormorant Bold Italic**)*
* **Subheadline:** `Drop your receipts into a private company workspace. Laras automates routine bills and catches price hikes, duplicates, and tax errors before payout.`
* **Primary CTA:** `Start Free Trial`
* **Secondary CTA:** `Schedule a Demo`
* **Store Badges (ukuran sekunder di bawah CTA utama):** `App Store` · `Google Play`

### Copywriting — Versi Bahasa Indonesia
* **Headline (H1):** `Jaga pengeluaran perusahaan dengan asisten AI yang aman` *(sorot `asisten AI yang aman` menggunakan font serif **Cormorant Bold Italic**)*
* **Subheadline:** `Kirim nota ke ruang kerja privat perusahaan Anda. Laras mengotomatisasi tagihan rutin dan mendeteksi kenaikan harga, tagihan ganda, atau salah pajak sebelum uang keluar.`
* **Primary CTA:** `Mulai Coba Gratis`
* **Secondary CTA:** `Jadwalkan Demo`
* **Store Badges (ukuran sekunder di bawah CTA utama):** `App Store` · `Google Play`

### Panduan Visual & Perbaikan Mockup Chat
* **Header Mockup:** Ubah `Your AI finance asistant` *(perbaiki typo huruf `s`)* menjadi **`Your Secure Company AI`** agar tidak mengunci Laras hanya untuk Finance.
* **Sapaan Awal Bubble:** *"Hello! I’m Laras, your company AI assistant. Drop your receipts, invoices, or chats and I’ll handle the rest."*
* **Contoh Interaksi di Mockup:** Tampilkan user mengirim beberapa bukti sekaligus (struk, *invoice*, *screenshot* belanja), lalu Laras membalas dengan ringkasan rapi + 1 tanda peringatan (*flag*) konkret—misalnya mendeteksi kenaikan harga vendor atau ketidaksesuaian pajak (PPN)—sebelum menunggu konfirmasi simpan.
* **Catatan Detail UI Hero:** Pastikan kapitalisasi tombol CTA seragam (Title Case: `Start Free Trial` & `Schedule a Demo` / `Mulai Coba Gratis` & `Jadwalkan Demo`) dengan *horizontal padding* simetris. Untuk versi Bahasa Indonesia, jika subheadline turun ke baris ketiga di desktop, lebarkan sedikit `max-width` container teks atau ringkas ujung kalimatnya menjadi `...sebelum dibayar.` agar tetap jatuh rapi di dua baris.

---

## 4. Section 2: The Problem

### Struktur Layout
* **Header Section:** Rata tengah (`max-width: 720px`) berisi Eyebrow, Headline H2, dan 1 kalimat pengantar.
* **3-Column Problem Grid:** 3 kartu sejajar (`grid-cols-1 md:grid-cols-3`, `gap: 24px`), masing-masing berisi ikon masalah yang berbeda, tag singkat, judul, dan deskripsi maksimal 2–3 baris.

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `THE PROBLEM`
* **Headline (H2):** `Where company spending leaks before payout`
* **Subheadline:** `When teams still check bills and approvals by hand, billing mistakes get paid and routine work piles up.`

| Kartu | Ikon Rekomendasi | Tag | Judul Kartu | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Nota dengan tanda peringatan / grafik naik | `Missed billing errors` | **Wrong numbers get paid** | Manual checks miss vendor price hikes, duplicate invoices, and tax errors. By the time anyone notices, the money has already left the bank. |
| **2** | Dokumen menumpuk / jam | `Manual work & slow sign-offs` | **Routine bills pile up and approvals stall** | Finance loses hours sorting repeat monthly bills. Approvers still verify every line by hand, while staff feel awkward chasing busy bosses for urgent payments. |
| **3** | Gembok terbuka / peringatan | `The tool dilemma` | **Rigid apps or risky public AI** | Buying another approval tool means forcing your team to learn new forms. Pasting company invoices into public AI chats puts sensitive financial data at risk. |

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `MASALAHNYA`
* **Headline (H2):** `Kenapa pengeluaran perusahaan sering bocor sebelum dibayar`
* **Subheadline:** `Saat tim masih mengecek tagihan dan persetujuan secara manual, salah bayar mudah lolos dan kerja rutin ikut menumpuk.`

| Kartu | Ikon Rekomendasi | Tag | Judul Kartu | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Nota dengan tanda peringatan / grafik naik | `Salah bayar terlewat` | **Angka keliru telanjur dibayar** | Pengecekan manual sering melewatkan kenaikan tarif vendor, tagihan ganda, atau salah hitung pajak. Saat baru disadari, uang sudah keluar dari rekening. |
| **2** | Dokumen menumpuk / jam | `Kerja manual & approval lambat` | **Tagihan rutin menumpuk, persetujuan ikut macet** | Tim finance habis waktu merekap tagihan bulanan yang sama. Atasan harus mengecek setiap angka manual, sementara staf sungkan terus menagih pembayaran mendesak. |
| **3** | Gembok terbuka / peringatan | `Dilema alat kerja` | **Aplikasi kaku atau AI publik yang berisiko** | Membeli aplikasi approval baru memaksa tim belajar form dari awal. Di sisi lain, memasukkan nota kantor ke chat AI publik berisiko membocorkan data keuangan perusahaan. |

### Catatan Perbaikan Visual Section 2
* Pastikan ikon pada **Card 1, Card 2, dan Card 3 tidak kembar** dan tidak memakai ikon perisai centang (yang memberi kesan "aman", bukan masalah).
* Pastikan tinggi teks ketiga kartu seimbang agar grid rapi di desktop maupun mobile.

---

## 5. Section 3: Bridge Statement (Transisi ke Solusi)

### Tujuan Section
Menjembatani 3 masalah di Section 2 menuju rincian solusi per peran (Section 4) dalam satu pernyataan utuh tanpa deskripsi tambahan, bebas jargon korporat/teknis, dan terbaca dalam 5 detik.

### Copywriting — Versi Inggris (Default)
> `You shouldn’t have to learn another app. Let a private AI assistant sort, check, and follow up for you.`

### Copywriting — Versi Bahasa Indonesia
> `Anda tak perlu belajar aplikasi baru lagi. Serahkan urusan rekap, pengecekan, dan pengingat ke asisten AI privat.`

### Panduan Visual Section 3
* Gunakan satu blok tipografi besar tanpa sub-deskripsi, dengan kontras dua warna (kalimat pertama abu-abu lembut → kalimat kedua hitam tegas) dan *whitespace* lapang yang langsung mengalir ke kartu solusi di Section 4.

---

## 6. Section 4: Solution per Role

### Tujuan Section
Menunjukkan bagaimana Laras membantu setiap peran di perusahaan secara nyata—berawal dari hasil akhir (bukan daftar istilah fitur teknis)—dengan format ringkas agar langsung terbaca dalam 5 detik.

### Struktur Layout
* **Header Section:** Rata tengah (`max-width: 720px`) berisi Eyebrow, Headline H2, dan 1 kalimat pengantar.
* **Role Grid (2x2 Grid di desktop, 1 kolom di mobile, `gap: 24px`):** 4 kartu sejajar dengan tinggi seragam. Masing-masing kartu memuat **Label Peran + Headline Hasil + 1 kalimat deskripsi + 3 poin 1 baris** (tanpa label `Live` dan tanpa micro-CTA di dalam kartu; hanya Card 4 yang membawa penanda `Coming Soon`).

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `SOLUTIONS BY ROLE`
* **Headline (H2):** `Built to take the busywork off every role’s plate`
* **Subheadline:** `Start with Finance today—where manual tracking and slow sign-offs hurt most—and expand to other teams as your company grows.`

#### Card 1 — For Employees
* **Headline:** `Submit expenses in seconds—no forms`
* **Deskripsi:** `Drop receipts, chats, or invoices in one place. Laras drafts everything cleanly.`
* **Poin Manfaat:**
  * Send multiple receipts in one chat
  * Confirm the draft before it’s saved
  * Track status without chasing Finance

#### Card 2 — For Managers
* **Headline:** `Approve faster with AI checks done`
* **Deskripsi:** `Stop verifying every number by hand—Laras reviews each request before it reaches you.`
* **Poin Manfaat:**
  * Flags vendor price hikes, delivery fees, and taxes
  * Clear summary ready for a quick decision
  * Secure mobile sign-off with biometric 2FA

#### Card 3 — For Finance
* **Headline:** `Close monthly recaps in minutes`
* **Deskripsi:** `Let Laras handle the repetitive sorting and follow-ups so your team focuses on what matters.`
* **Poin Manfaat:**
  * Sorts recurring monthly bills automatically
  * Files every receipt neatly by month
  * Sends neutral reminders for urgent approvals
  * *(Catatan verifikasi dev sebelum tayang)*: Tambahkan poin **priority sorting & budget visibility** jika fitur *bank sync* sudah *live*, atau beri label *Coming Soon* jika masih dalam *roadmap*.

#### Card 4 — For HR & Other Divisions (`Coming Soon`)
* **Headline:** `One secure AI built for every team`
* **Deskripsi:** `Finance is just the start—expanding next to HR, projects, and daily internal ops.`
* **Poin Manfaat:**
  * Upcoming HR and project workflows
  * Same company permissions and audit trail
  * One familiar chat experience across divisions

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `SOLUSI PER PERAN`
* **Headline (H2):** `Dirancang untuk meringankan beban kerja di setiap peran`
* **Subheadline:** `Mulai dari Finance hari ini—area yang paling menyita waktu untuk rekap dan persetujuan—lalu berkembang ke divisi lain seiring pertumbuhan perusahaan Anda.`

#### Card 1 — Untuk Karyawan
* **Headline:** `Ajukan pengeluaran dalam hitungan detik`
* **Deskripsi:** `Cukup kirim struk, chat, atau invoice. Laras langsung menyusun drafnya rapi.`
* **Poin Manfaat:**
  * Kirim banyak struk sekaligus di satu chat
  * Konfirmasi draf sebelum disimpan
  * Pantau status tanpa tanya Finance bolak-balik

#### Card 2 — Untuk Manajer
* **Headline:** `Approve cepat, AI sudah cek duluan`
* **Deskripsi:** `Tak perlu lagi memeriksa setiap angka manual—Laras meninjau pengajuan sebelum sampai ke Anda.`
* **Poin Manfaat:**
  * Menandai kenaikan harga vendor, ongkir, dan pajak
  * Ringkasan jelas agar keputusan lebih cepat
  * Persetujuan aman di HP dengan 2FA biometrik

#### Card 3 — Untuk Finance
* **Headline:** `Tutup rekap bulanan dalam hitungan menit`
* **Deskripsi:** `Biarkan Laras membereskan urusan rutin dan pengingat agar tim Anda fokus pada kasus penting.`
* **Poin Manfaat:**
  * Merapikan tagihan rutin bulanan secara otomatis
  * Mengarsipkan setiap nota rapi per bulan
  * Mengirim pengingat netral untuk approval mendesak
  * *(Catatan verifikasi dev sebelum tayang)*: Tambahkan poin **sortir prioritas & visibilitas budget/kas** jika fitur *bank sync* sudah *live*, atau tandai sebagai *Coming Soon* jika masih di *roadmap*.

#### Card 4 — Untuk HR & Divisi Lainnya (`Coming Soon`)
* **Headline:** `Satu AI aman untuk semua divisi`
* **Deskripsi:** `Dimulai dari Finance—segera hadir untuk HR, proyek, dan operasional internal lainnya.`
* **Poin Manfaat:**
  * Alur kerja HR dan proyek yang segera hadir
  * Kontrol akses dan audit trail yang sama
  * Satu pengalaman chat yang sama di semua divisi

### Panduan Visual Section 4
* **Pembeda Visual Card 4:** Beri gaya visual sedikit lebih kalem (misalnya *border* putus-putus halus dan penanda `Coming Soon` berwarna netral) pada **Card 4 (HR & Other Divisions)** agar langsung terbaca berbeda dari 3 kartu aktif tanpa perlu memberi label `Live` di kartu lain.
* **Jaga Kerapian Homepage:** Hindari menaruh penjelasan teknis panjang (cara kerja OCR, aturan kuorum, struktur database) di kartu Homepage—arahkan pengunjung yang penasaran ke halaman fitur terpisah.

---

## 7. Section 5: Security & Trust

### Tujuan Section
Menjawab keraguan terbesar pengambil keputusan (*"Aman nggak menghubungkan data perusahaan ke AI?"*) sebelum masuk ke alur pemakaian—dengan bahasa yang tenang, non-teknis, dan langsung terpahami dalam 5 detik.

### Struktur Layout (Bento Grid)
Menggunakan layout **Bento 4 Kartu** (2 kartu atas sejajar + 1 kartu krem *full-width* di tengah + 1 kartu *full-width* di bawah) agar 4 pilar keamanan tampil berimbang dan aset visual kartu krem biometrik dapat langsung dimanfaatkan:
* **Header Section:** Rata tengah (`max-width: 720px`) berisi Eyebrow, Headline H2, dan 1 kalimat pengantar.
* **Atas Kiri (Card 1):** *Confirm Before Saving* — preview kartu draf + tombol `Confirm & Save` / `Edit`.
* **Atas Kanan (Card 2):** *Private Company Data* — visual *private workspace* + badge ringan `UU PDP Ready · Jakarta`.
* **Tengah Full-Width Krem (Card 3):** *Permanent Audit Trail* — mockup kartu biometrik & *audit trail* (`Biometrics verified, signature recorded · Full audit trail saved automatically`).
* **Bawah Full-Width (Card 4):** *Role-Based Access* — micro-UI 3 peran (*Employee / Manager / Finance*) dengan batas akses data masing-masing.

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `SAFE COMPANY AI`
* **Headline (H2):** `Built to connect your company to AI—safely`
* **Subheadline:** `Unlike public AI chats, Laras keeps your company data private, puts humans in charge of every decision, and logs every action automatically.`

#### Card 1 (Atas Kiri) — Nothing saved without your confirmation
* **Deskripsi:** `Laras drafts and checks the details, but never saves or approves on its own. Your team always has the final say.`

#### Card 2 (Atas Kanan) — Your data stays strictly private
* **Deskripsi:** `Company receipts, invoices, and chats stay inside your private workspace—never shared and aligned with Indonesia’s UU PDP.`

#### Card 3 (Tengah Full-Width Krem) — Permanent, audit-ready records
* **Deskripsi:** `Every draft, edit, and biometric sign-off is recorded automatically—making monthly reviews and external audits effortless.`

#### Card 4 (Bawah Full-Width) — Access matched to every role
* **Deskripsi:** `Employees, managers, and Finance only see the records meant for them, so sensitive company numbers stay protected.`

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `AI AMAN UNTUK PERUSAHAAN`
* **Headline (H2):** `Dirancang agar perusahaan Anda terhubung ke AI dengan aman`
* **Subheadline:** `Berbeda dari chat AI publik, Laras menjaga data perusahaan tetap privat, menempatkan manusia sebagai pemegang keputusan akhir, dan mencatat setiap aktivitas secara otomatis.`

#### Card 1 (Atas Kiri) — Tidak ada yang disimpan tanpa konfirmasi Anda
* **Deskripsi:** `Laras membantu menyusun dan mengecek detail, tetapi tidak pernah menyimpan atau menyetujui sendiri. Keputusan akhir selalu di tangan tim Anda.`

#### Card 2 (Atas Kanan) — Data perusahaan tetap privat
* **Deskripsi:** `Struk, invoice, dan chat tersimpan eksklusif di ruang kerja privat perusahaan Anda—tidak dibagikan ke pihak lain dan selaras dengan UU PDP.`

#### Card 3 (Tengah Full-Width Krem) — Catatan permanen siap audit
* **Deskripsi:** `Setiap draf, perubahan, dan persetujuan biometrik tercatat otomatis—membuat pengecekan bulanan maupun audit jauh lebih ringan.`

#### Card 4 (Bawah Full-Width) — Akses dibatasi sesuai peran
* **Deskripsi:** `Karyawan, manajer, dan Finance hanya melihat catatan sesuai wewenangnya, sehingga data sensitif perusahaan tetap terlindungi.`

---

## 8. Section 6: How It Works

### Tujuan Section
Setelah rasa aman terjawab di Section 5, tunjukkan betapa ringkasnya alur pemakaian sehari-hari dalam 4 langkah berurutan (memakai satu contoh transaksi utuh `Rp3.42M` lintas Step 1–4) sehingga pengunjung langsung terdorong mencoba di section CTA/Pricing berikutnya.

### Struktur Layout (Split Interactive Steps — Opsi 2)
* **Header Section:** Rata tengah (`max-width: 720px`) berisi Eyebrow, Headline H2, dan 1 kalimat pengantar.
* **2-Column Interactive Layout:**
  * **Kolom Kiri (Stepper Interaktif 1–4):** Daftar 4 langkah vertikal yang dapat diklik (*active step* terbuka menampilkan deskripsi + aksen indikator progres; langkah lainnya tampil ringkas sebagai judul bernomor `01`–`04`).
  * **Kolom Kanan (1 Layar Mockup Dinamis):** Satu wadah visual utama (HP/aplikasi) yang berubah otomatis mengikuti langkah yang sedang aktif—memperlihatkan alur transaksi `Rp3.42M` dari Step 1 hingga Step 4 dengan bersih tanpa *floating pill* yang menutupi teks.
* **Catatan Mobile App Download:** Tombol `App Store` dan `Google Play` ditempatkan di Hero dan Final CTA bawah agar tidak mengulang section mobile secara terpisah.

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `HOW IT WORKS`
* **Headline (H2):** `From raw receipts and chats to approved records in 4 steps`
* **Subheadline:** `Laras handles the sorting and checking—your team only confirms and decides.`

#### Step 01 — Drop Receipts, Invoices, or Chats
* **Deskripsi:** `Send photos, PDFs, or marketplace screenshots in English or Indonesian. Laras reads vendors, dates, taxes, and totals in one go.`
* **Visual Layar Kanan:** Chat dengan `Laras` mengirim 3 struk/invoice (`Recap 3 ops receipts & check PPN` → `3 files read. Checking vendor prices...`).

#### Step 02 — Checked & Drafted Before Saving
* **Deskripsi:** `Laras formats the draft to match your company standards and flags vendor price hikes, unusual fees, or tax mismatches before anything is saved.`
* **Visual Layar Kanan:** Kartu draf `Rp3,420,000` dengan tanda peringatan `! Vendor price +14% — Flagged before saving` dan tombol konfirmasi.

#### Step 03 — Fast Mobile Sign-Off
* **Deskripsi:** `Approvers review AI-checked summaries from their phone with biometric 2FA and digital signatures—plus neutral reminders for urgent payments.`
* **Visual Layar Kanan:** Layar `Manager Sign-Off Rp3.42M` (rincian `Office paper +14% flag`, `PPN 11% Matched`, tombol `Approve` / `Return`, serta konfirmasi biometrik).

#### Step 04 — Filed by Month, Ready Anytime
* **Deskripsi:** `Recurring bills are sorted automatically and every receipt is filed neatly by month. Ask Laras in chat for an instant PDF or Excel summary anytime.`
* **Visual Layar Kanan:** Chat rekap `Monthly Finance Recap` dengan status arsip bulanan rapi (`24 receipts filed by month`) dan tombol unduh PDF/Excel—tanpa *floating pill* yang menutupi teks.

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `CARA KERJA`
* **Headline (H2):** `Dari struk dan chat berantakan hingga catatan siap audit dalam 4 langkah`
* **Subheadline:** `Laras membereskan rekap dan pengecekan—tim Anda tinggal konfirmasi dan memutuskan.`

#### Step 01 — Kirim Struk, Invoice, atau Chat
* **Deskripsi:** `Kirim foto struk, PDF, atau screenshot belanja dalam bahasa Indonesia maupun Inggris. Laras membaca vendor, tanggal, pajak, dan total sekaligus.`

#### Step 02 — Dicek & Disusun Sebelum Disimpan
* **Deskripsi:** `Laras menyusun draf sesuai format perusahaan Anda lalu menandai kenaikan harga vendor, ongkir tak wajar, atau selisih pajak sebelum disimpan.`

#### Step 03 — Persetujuan Cepat dari HP
* **Deskripsi:** `Approver meninjau ringkasan yang sudah dicek AI langsung dari HP dengan 2FA biometrik dan tanda tangan digital—lengkap dengan pengingat netral untuk pembayaran mendesak.`

#### Step 04 — Tersusun per Bulan, Siap Kapan Saja
* **Deskripsi:** `Tagihan rutin dikelompokkan otomatis dan setiap nota diarsipkan rapi per bulan. Cukup minta Laras di chat untuk ringkasan PDF atau Excel kapan saja.`

---

## 9. Section 7: Pricing

### Tujuan Section
Menyajikan skema lisensi **Feature Play** (kecerdasan penuh AI Laras tersedia di semua paket berbayar) secara transparan berbasis jumlah pengguna (*seats*), kuota **`task/bulan`** gabungan perusahaan, dan level *approval*, dengan aktivasi praktis melalui transfer bank manual bersama tim Laras.

### Aturan Bisnis & Terminologi
* **Terminologi:** Selalu gunakan `Company` / `Perusahaan` (jangan gunakan `Merchant`).
* **Sapaan & Satuan:** Konsisten memakai sapaan **`Anda`** (selaras dengan Section 1–6) dan satuan **`task`** di seluruh paket (tanpa jargon teknis seperti *tokens*, *API calls*, atau *weighted chats*).
* **Format Mata Uang:** Rupiah (`Rp`) tanpa desimal. Angka harga Basic dan Pro di bawah adalah **harga dummy untuk kebutuhan mockup UI** dan wajib diganti dengan angka resmi sebelum rilis.
* **Alur Aktivasi:** Paket Trial langsung menuju pendaftaran gratis; seluruh paket berbayar diarahkan ke WhatsApp (`+62 823 2010 2573`) atau email (`info@laras.id`) untuk aktivasi via transfer bank manual.

### Struktur Layout
* **Header & Billing Toggle:** Rata tengah (`max-width: 720px`) dengan toggle `[ Monthly | Annual ]` / `[ Bulanan | Tahunan ]` dan catatan kuota di bawahnya.
* **4-Column Pricing Grid:** 4 kartu sejajar (`Trial`, `Basic`, `Pro` dengan elevasi visual & badge `Most Popular` / `Paling Populer`, dan `Enterprise`).
* **Add-On Seats Strip:** Bar informasi ringkas tepat di bawah 4 kartu untuk penambahan pengguna kapan saja (`+200 tasks/month`).
* **Footer Trust & Manual Activation Note:** Strip 2 kolom (Cara Pembayaran & Aktivasi + Keamanan Data).

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `PRICING`
* **Headline (H2):** `Choose the plan that fits your company`
* **Subheadline:** `Laras’s full AI intelligence is included in every paid plan—from automatic receipt reading to price-hike and duplicate checks.`
* **Billing Toggle:** `[ Monthly ]` | `[ Annual ]`
* **Catatan di bawah toggle:** `Allowance resets monthly (no rollover). 1 task = 1 request or recap processed by Laras.`

| Elemen | Trial (`Free`) | Basic | Pro (`Most Popular`) | Enterprise |
| :--- | :--- | :--- | :--- | :--- |
| **Price (Monthly — Dummy)** | `Rp 0` | `Rp 299.000/month` *(dummy)* | `Rp 999.000/month` *(dummy)* | `Custom` |
| **Price (Annual — Dummy)** | `Rp 0` | `Rp 249.000/month` *(dummy, billed annually)* | `Rp 849.000/month` *(dummy, billed annually)* | `Custom` |
| **Sub-caption** | Try Laras with your team | For small teams streamlining approvals | For growing companies needing multi-level control | For large companies with custom governance |
| **Users** | 2 users (Admin + 1 member) | 2 included seats | 10 included seats | 50 included seats |
| **Allowance** | 70 total tasks (no expiry) | 400 tasks/month (company pool) | 2,000 tasks/month (company pool) | 10,000 tasks/month base (customizable) |
| **Approval Levels** | Up to 2 approval levels | Up to 2 approval levels | Up to 5 approval levels | Unlimited approval levels |
| **Key Capabilities** | Full Basic features | Automatic receipt & invoice reading, vendor checks, and duplicate detection | Everything in Basic + **Device Binding** (1 registered phone per user) + **Scheduled Automation** (automated reports & reminders) | Everything in Pro + dedicated activation support & custom company allowance |
| **CTA** | `Start Free Trial` *(Free signup)* | `Contact Sales` *(WhatsApp / Email)* | `Get Pro` *(WhatsApp / Email)* | `Talk to Us` *(WhatsApp / Email)* |

* **Add-On Seats Strip (EN):** `Need more seats? Add users anytime and get +200 tasks/month added to your company pool.`
* **Footer Note — How Payment Works (EN):** `Simple activation via manual bank transfer—no credit card required. Our team is ready to help on WhatsApp (+62 823 2010 2573) or info@laras.id.`
* **Footer Note — Data Safety (EN):** `Your company’s financial records and memo history stay private, secure, and accessible anytime.`

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `HARGA`
* **Headline (H2):** `Pilih paket yang pas untuk skala perusahaan Anda`
* **Subheadline:** `Kecerdasan penuh AI Laras tersedia di semua paket berbayar—mulai dari baca struk otomatis hingga deteksi kenaikan harga dan duplikat.`
* **Billing Toggle:** `[ Bulanan ]` | `[ Tahunan ]`
* **Catatan di bawah toggle:** `Kuota diperbarui setiap bulan (tanpa rollover). 1 task = 1 pengajuan atau rekap yang diproses Laras.`

| Elemen | Trial (`Gratis`) | Basic | Pro (`Paling Populer`) | Enterprise |
| :--- | :--- | :--- | :--- | :--- |
| **Harga (Bulanan — Dummy)** | `Rp 0` | `Rp 299.000/bulan` *(dummy)* | `Rp 999.000/bulan` *(dummy)* | `Hubungi Kami` |
| **Harga (Tahunan — Dummy)** | `Rp 0` | `Rp 249.000/bulan` *(dummy, ditagih tahunan)* | `Rp 849.000/bulan` *(dummy, ditagih tahunan)* | `Hubungi Kami` |
| **Sub-caption** | Untuk mencoba alur kerja Laras bersama tim Anda | Untuk tim kecil yang mulai merapikan persetujuan | Untuk perusahaan berkembang dengan kontrol berlapis | Untuk perusahaan besar dengan kebutuhan khusus |
| **Pengguna** | 2 pengguna (Admin + 1 anggota) | Termasuk 2 pengguna | Termasuk 10 pengguna | Termasuk 50 pengguna |
| **Kuota Perusahaan** | 70 task total (tanpa batas waktu) | 400 task/bulan (kuota gabungan perusahaan) | 2.000 task/bulan (kuota gabungan perusahaan) | Basis 10.000 task/bulan (dapat disesuaikan) |
| **Level Approval** | Maksimal 2 level approval | Maksimal 2 level approval | Maksimal 5 level approval | Level approval tidak terbatas |
| **Fitur Utama** | Fitur lengkap paket Basic | Baca struk & invoice otomatis, cek vendor, dan deteksi duplikat | Semua fitur Basic + **Device Binding** (1 HP terdaftar per pengguna) + **Otomasi Terjadwal** (laporan & pengingat rutin otomatis) | Semua fitur Pro + dukungan aktivasi & kuota khusus perusahaan |
| **CTA** | `Mulai Gratis` *(Daftar gratis)* | `Hubungi Tim Laras` *(WhatsApp / Email)* | `Pilih Paket Pro` *(WhatsApp / Email)* | `Konsultasi Enterprise` *(WhatsApp / Email)* |

* **Add-On Seats Strip (ID):** `Butuh kursi pengguna tambahan? Tambah anggota kapan saja dan dapatkan +200 task/bulan ke kuota gabungan perusahaan Anda.`
* **Footer Note — Pembayaran & Aktivasi (ID):** `Aktivasi praktis melalui transfer bank manual tanpa kartu kredit. Tim kami siap membantu lewat WhatsApp (+62 823 2010 2573) atau info@laras.id.`
* **Footer Note — Keamanan Data (ID):** `Data keuangan dan riwayat memo perusahaan Anda tersimpan privat, aman, dan tetap bisa diakses kapan saja.`

---

## 10. Section 8: Final CTA & Footer

### Tujuan Section
Menutup Homepage dengan *callback* langsung ke janji utama di Hero (*secure AI assistant* & *private company workspace*), menyediakan jalur konversi lengkap (daftar gratis, demo, unduh aplikasi mobile), serta menyajikan navigasi Footer yang 100% sinkron dengan struktur halaman dan kontak resmi CS.

### Copywriting Final CTA — Versi Inggris (Default)
* **Headline (H2):** `Ready to hand off routine bills to a secure AI assistant?` *(opsional: sorot `secure AI assistant?` dengan **Cormorant Bold Italic** agar konsisten dengan Hero)*
* **Subheadline:** `Keep every receipt, price check, and approval inside one private company workspace.`
* **Primary CTA:** `Start Free Trial`
* **Secondary CTA:** `Schedule a Demo`
* **Micro-copy (opsional tepat di bawah CTA):** `70 free tasks · No expiry · No credit card`
* **Divider Label:** `Or download our mobile app`
* **Store Badges:** `Download on the App Store` · `GET IT ON Google Play`

### Copywriting Final CTA — Versi Bahasa Indonesia
* **Headline (H2):** `Siap serahkan tagihan rutin ke asisten AI yang aman?` *(opsional: sorot `asisten AI yang aman?` dengan **Cormorant Bold Italic**)*
* **Subheadline:** `Kelola semua nota, cek harga, dan persetujuan dalam satu ruang kerja privat.`
* **Primary CTA:** `Mulai Coba Gratis`
* **Secondary CTA:** `Jadwalkan Demo`
* **Micro-copy (opsional tepat di bawah CTA):** `70 task gratis · Tanpa batas waktu · Tanpa kartu kredit`
* **Divider Label:** `Atau unduh aplikasi mobile kami`
* **Store Badges:** `Download on the App Store` · `GET IT ON Google Play`

### Struktur & Copywriting Footer
* **Kolom Brand (Kiri):**
  * **Logo:** `Laras AI`
  * **Deskripsi (EN):** `Laras.ai is a secure company AI assistant service by PT Brilliann Nuswantara Bhagawanta—helping teams delegate daily operations without learning new software.` *(cek kembali ejaan resmi `Brilliann` sesuai akta perusahaan)*
  * **Deskripsi (ID):** `Laras.ai adalah layanan asisten AI aman untuk perusahaan dari PT Brilliann Nuswantara Bhagawanta—membantu tim mendelegasikan operasional harian tanpa perlu belajar software baru.`
  * **Kontak Resmi:** `WhatsApp +62 823 2010 2573` | `info@laras.id`
* **Kolom Link 1 — `Solutions` / `Solusi`:** *(tanpa label `Live`)*
  * `For Employees` / `Untuk Karyawan`
  * `For Managers` / `Untuk Manajer`
  * `For Finance` / `Untuk Finance`
  * `HR & Other Divisions (Coming Soon)` / `HR & Divisi Lainnya (Segera Hadir)`
* **Kolom Link 2 — `Product` / `Produk`:** *(sinkron dengan urutan section Homepage)*
  * `The Problem` / `Masalahnya`
  * `Security & Trust` / `Keamanan & Kepercayaan`
  * `How It Works` / `Cara Kerja`
  * `Pricing` / `Harga`
* **Kolom Link 3 — `Company` / `Perusahaan`:**
  * `About Laras.ai` / `Tentang Laras.ai`
  * `Schedule a Demo` / `Jadwalkan Demo`
  * `Privacy Policy` / `Kebijakan Privasi`
  * `Terms of Service` / `Syarat & Ketentuan`
* **Bottom Bar:** `Copyright 2026 Laras.ai. All rights reserved.` · Language Switcher: `Bahasa Indonesia (ID) | English (EN)`

---

## 11. Checklist Validasi Sebelum Rilis

- [ ] **Uji 30 Detik ke User Internal (Ayu & Annisha):** Tunjukkan Homepage dan cek apakah dalam 30 detik mereka langsung paham apa yang ditawarkan dan tertarik mencoba (*download* / *free trial*).
- [ ] **Uji 5 Detik per Kartu:** Pastikan setiap judul & deskripsi kartu di Section 2, Section 4, dan Section 5 langsung bisa dipahami dalam sekali lirik tanpa istilah teknis yang membingungkan.
- [ ] **Cek Typo & Framing Mockup:** Pastikan `Your Secure Company AI` sudah menggantikan `Your AI finance asistant`, header chat mockup di Section 6 konsisten memakai `Laras`, dan ejaan `PT Brilliann Nuswantara Bhagawanta` di Footer sesuai akta resmi.
- [ ] **Cek Interaksi Section 6:** Pastikan perpindahan Step 01–04 pada *Split Interactive Steps* berjalan mulus di desktop maupun mobile, dan tidak ada teks mockup yang tertutup badge.
- [ ] **Ganti Harga Dummy di Section 7:** Pastikan harga dummy `Rp 299.000` / `Rp 999.000` (dan harga tahunannya) sudah diganti dengan angka resmi sebelum website tayang.
- [ ] **Cek Sinkronisasi Navbar, Footer & CTA:** Pastikan tidak ada label `(Live)` tersisa di Footer, kolom `Product` memuat `Security & Trust`, serta semua link menu, tombol CTA, WhatsApp (`+62 823 2010 2573`), dan email (`info@laras.id`) aktif tanpa *dead link*.
