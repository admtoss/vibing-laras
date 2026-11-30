# Struktur & Copywriting Website Laras.ai (Tersinkronisasi)

Dokumen ini merangkum struktur halaman, layout aktual, dan copywriting **Homepage Laras.ai (Section 1–8, lengkap hingga Footer)** yang telah diaudit untuk gaya bahasa natural (*humanized*) dan disinkronkan dengan implementasi website saat ini ([app/page.tsx](file:///Users/impacto/Documents/Landing%20Page%20Laras.ai/app/page.tsx), [app/layout.tsx](file:///Users/impacto/Documents/Landing%20Page%20Laras.ai/app/layout.tsx), dan komponen visual di `components/ui/`), berlandaskan hasil meeting *Strategize Website & Socmed* (Patricco, Adam, Annisha, dan Ayu).

* **Metadata Global (`app/layout.tsx`):**
  * **Title:** `Laras.ai — Secure Company AI for Daily Operations`
  * **Description:** `Save hours on daily operations with a secure AI assistant. Turn a full day of manual work into 5 minutes. Just chat.`
  * **Tipografi:** `Geist` (sans), `Geist Mono` (mono), dan `Cormorant` (600/700 Italic untuk aksen headline).

---

## 1. Prinsip Strategi Website (Acuan Utama)

* **Positioning "Service as a Software":** Jual jasa dan hasil nyata dalam bentuk software, bukan jual aplikasi atau fitur satuan (*scan receipt*, *approval*, 2FA). Posisikan Laras layaknya merekrut asisten/konsultan ahli yang langsung membereskan pekerjaan tanpa memaksa user belajar software baru.
* **Keamanan & Skalabilitas:** Tegaskan bahwa inti produk adalah memastikan koneksi perusahaan ke AI berjalan aman, nyaman, dan mudah. Mulai dari Finance sebagai *use case* aktif, sambil menjaga framing tetap terbuka untuk lintas divisi (HR, Project Management, operasional lainnya).
* **Khusus Calon Customer (Bukan Investor):** Website diprioritaskan untuk jualan langsung ke calon pengguna dan berfungsi sebagai pengganti brosur cetak. Materi investor tetap dipisah di *pitch deck* tersendiri.
* **Struktur Berlapis:** Jaga **Homepage (Halaman 1)** tetap ringkas dan bebas istilah teknis yang membingungkan. Penjelasan detail tiap fitur ditempatkan terpisah saat dibutuhkan.
* **Aturan 30 Detik & 5 Detik:** Pengunjung harus langsung paham apa yang ditawarkan dan tertarik mencoba dalam **maksimal 30 detik** di Homepage (dan **5 detik** untuk menangkap maksud tiap poin/kartu).
* **Problem-First & Dampak Terukur:** Buka narasi dari masalah harian yang langsung terasa relevan (*"ini persis masalah di kantor saya"*), lalu jual dampak konkret seperti penghematan waktu (**seharian penuh → ~5 menit**) dan kelegaan saat *approval* (analisa otomatis + *reminder* netral tanpa sungkan).

---

## 2. Navigasi & CTA Global (Navbar)

* **Menu Utama (EN):** `Solutions` (`#solutions`) · `How It Works` (`#how-it-works`) · `Pricing` (`#pricing`) · `Security` (`#security`)
* **Menu Utama (ID):** `Solusi` (`#solutions`) · `Cara Kerja` (`#how-it-works`) · `Harga` (`#pricing`) · `Keamanan` (`#security`)
* **Language Switcher:** Toggle pill `EN` | `ID` di sisi kanan navbar (desktop) dan di dalam drawer navigasi (mobile). Default bahasa: **English (`en`)**.
* **CTA Navbar:**
  * **Secondary/Ghost:** `Log In` / `Masuk` *(mengarah ke `#pricing`)*
  * **Primary Pill:** `Start Free Trial` / `Mulai Uji Coba Gratis` *(mengarah ke `#pricing`)*
* **Perilaku Visual:** Transparan penuh di atas Hero, berubah menjadi *floating glass pill* (`bg-white/90 backdrop-blur-xl`) setelah melewati Hero, otomatis tersembunyi saat scroll ke bawah dan muncul kembali saat scroll ke atas, serta dilengkapi drawer responsif di mobile.

---

## 3. Section 1: Hero (`#hero`)

### Tujuan & Struktur Section
Dalam 5–30 detik pertama, pengunjung langsung menangkap 3 hal: (1) Laras adalah layanan asisten AI yang aman untuk operasional harian perusahaan, (2) tidak perlu belajar software baru, dan (3) mampu memangkas pekerjaan manual seharian menjadi hitungan menit.

* **Layout:** Rata tengah di atas latar *shader* gelap `Velaris` (`#151e2c`), langsung dibuka dengan Headline H1 (tanpa eyebrow, tanpa micro-copy, dan tanpa micro-trust strip), diikuti Subheadline, 2 tombol CTA, link store kompak, lalu kartu simulasi chat interaktif `ChatSimulation` (`max-w-[646px]`).

### Copywriting — Versi Inggris (Default)
* **Headline (H1):** `Save hours on daily operations` / `with a secure AI assistant` *(sorot `secure AI assistant` menggunakan font serif **Cormorant Bold Italic**)*
* **Subheadline:** `Turn a full day of manual work into 5 minutes. Just chat.`
* **Primary CTA:** `Start Free Trial` *(mengarah ke `#pricing`)*
* **Secondary CTA:** `Schedule a Demo` *(mengarah ke `#cta`)*
* **Store Links (baris kompak di bawah CTA):** `App Store` · `Google Play`

### Copywriting — Versi Bahasa Indonesia
* **Headline (H1):** `Hemat waktu operasional harian` / `dengan asisten AI yang aman` *(sorot `asisten AI yang aman` menggunakan font serif **Cormorant Bold Italic**)*
* **Subheadline:** `Pangkas kerja manual seharian jadi 5 menit. Cukup lewat chat.`
* **Primary CTA:** `Mulai Uji Coba Gratis` *(mengarah ke `#pricing`)*
* **Secondary CTA:** `Jadwalkan Demo` *(mengarah ke `#cta`)*
* **Store Links (baris kompak di bawah CTA):** `App Store` · `Google Play`

### Mockup Chat Interaktif (`ChatSimulation` — 5 Frame Otomatis + Progress Dots)
* **Header Mockup:** `Laras` · `Your Secure Company AI` *(dwibahasa EN & ID, sinkron dengan language switcher)*.
* **Alur 5 Frame Interaktif (dengan floating tooltip di setiap frame):**
  1. **Frame 1 (Drop Multiple Proofs / Kirim Banyak Bukti):** Sapaan *typing animation* — EN: *"Hello! I’m Laras, your company AI assistant. Drop your receipts, invoices, or chats and I’ll handle the rest."* | ID: *"Halo! Saya Laras, asisten AI perusahaan Anda. Kirim struk, invoice, atau chat Anda, biar saya yang membereskan sisanya."* User melampirkan 3 bukti sekaligus (foto struk, `INV-042.pdf` PT Sumber Kertas, `order-chat.png` Marketplace Screenshot) dengan prompt `"Create an expense draft from today’s 3 ops proofs"` / `"Tolong buatkan draf pengeluaran dari 3 bukti hari ini"`.
  2. **Frame 2 (No Forms Needed / Tanpa Isi Form):** Pesan user terkirim beserta 3 lampiran; Laras menampilkan status `"Laras is reading 3 files"` / `"Laras sedang membaca 3 bukti"`.
  3. **Frame 3 (Smart Draft Fields / Saran Isian Otomatis):** Tabel ringkasan draf yang bisa diedit (`3 files · receipt, invoice, screenshot` · `editable`) dengan `suggestion by Laras` untuk `Vendor` (`PT Sumber Kertas`), `Activity/Kegiatan` (`Office & Ops Supplies` / `Kebutuhan Operasional Kantor`), `Date/Tanggal` (`26 Nov 2026`), `Total` (`Rp 3,420,000` / `Rp 3.420.000`), dan `Category/Kategori` (`Office Supplies`) + tombol `Save and continue` / `Simpan dan lanjut`.
  4. **Frame 4 (Confirm & Submit / Siap Diajukan):** Kartu draf memo `EXPENSE` (`Draft`) bernomor `EXP-2026-1042` (`Monthly Office & Ops Supplies` / `Kebutuhan Kantor & Operasional Bulanan`, `3 Items • 3 Receipts`, `Rp 3,420,000`) dengan tombol `Save` / `Simpan` dan `Submit Approval`.
  5. **Frame 5 (Post-Submit AI Analysis / Analisa AI Setelah Diajukan):** Memo berhasil diajukan (`Requested by Dina · General Affairs`, `Expires in 2 days`). Laras menyematkan `SUMMARY BY LARAS` untuk approver yang menandai invoice kertas PT Sumber Kertas 14% lebih tinggi dari pembayaran rutin Oktober, dilengkapi pill flag `Routine Amount Change (+14%)` / `Perubahan Nominal Rutin (+14%)` dan label `Approve only via Mobile App`.

---

## 4. Section 2: The Problem (`#problem`)

### Struktur Layout
* **Header Section:** Rata kiri (`max-w-2xl text-left`) berisi Headline H2 dan 1 kalimat pengantar *(tanpa eyebrow di UI)*.
* **3-Column Problem Grid:** 3 kartu sejajar (`grid-cols-1 md:grid-cols-3`, `gap: 24px`). Setiap kartu memuat pill tag amber di kiri, ikon masalah berbeda di kanan (`Files`, `Clock`, `LockSimpleOpen`), **ilustrasi UI kustom** (`ManualWorkIllustration`, `ApprovalWorkflowIllustration`, `ToolDilemmaIllustration`), judul kartu, dan deskripsi singkat.

### Copywriting — Versi Inggris (Default)
* **Headline (H2):** `Why routine company work still eats up your team’s entire day`
* **Subheadline:** `Manual tracking, heavy checking, and awkward follow-ups already slow down daily operations.`

| Kartu | Ikon & Ilustrasi | Tag | Judul Kartu | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `Files` · `ManualWorkIllustration` *(Expenses window, tumpukan struk, kalkulator)* | `Hours Lost to Manual Work` | **A full day spent sorting receipts and repeat bills** | Matching dozens of receipts, chats, and monthly bills takes hours just to keep records neat and easy to trace later. |
| **2** | `Clock` · `ApprovalWorkflowIllustration` *(Stepper Approval Workflow mandek di Pending, avatar manajer, invoice, toast Waiting for approval)* | `Stuck Approvals` | **Slow sign-offs and awkward urgent follow-ups** | Managers delay approvals because they have to check prices and taxes by hand, while staff hesitate to keep chasing busy bosses for urgent payments. |
| **3** | `LockSimpleOpen` · `ToolDilemmaIllustration` *(Accounting Software vs Chat with AI, perisai gembok, peringatan Sensitive data at risk)* | `The Tool Dilemma` | **Rigid software is a chore; public AI isn’t safe** | Buying another app means learning new forms all over again, while pasting company data into public AI chats puts sensitive records at risk. |

### Copywriting — Versi Bahasa Indonesia
* **Headline (H2):** `Kenapa pekerjaan rutin kantor masih menyita waktu tim Anda seharian`
* **Subheadline:** `Rekap manual, pengecekan berulang, dan persetujuan yang tersendat membuat operasional harian melambat.`

| Kartu | Ikon & Ilustrasi | Tag | Judul Kartu | Deskripsi |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `Files` · `ManualWorkIllustration` | `Habis Waktu di Kerja Manual` | **Seharian habis untuk rekap nota dan tagihan rutin** | Mencocokkan puluhan struk, chat, dan tagihan tetap bulanan menyita waktu lama hanya agar arsip rapi dan riwayatnya mudah dicari. |
| **2** | `Clock` · `ApprovalWorkflowIllustration` | `Approval Tersendat` | **Persetujuan lambat dan sungkan menagih** | Atasan lama menyetujui karena harus mengecek angka, kenaikan harga vendor, dan pajak secara manual, sementara staf sungkan terus menagih pembayaran mendesak. |
| **3** | `LockSimpleOpen` · `ToolDilemmaIllustration` | `Dilema Alat Kerja` | **Software biasa ribet; AI publik tidak aman** | Membeli aplikasi baru berarti belajar form dari awal lagi, sementara memasukkan data kantor ke chat AI umum membahayakan keamanan data perusahaan. |

---

## 5. Section 3: Bridge Statement (`#bridge`)

### Tujuan & Struktur Visual
Menjembatani 3 masalah di Section 2 menuju rincian solusi per peran (Section 4) dalam satu pernyataan utuh tanpa deskripsi tambahan.

* **Visual:** Ditampilkan di dalam **Selection Frame** (kotak ber-border hijau `#14745A/75` dengan 4 titik sudut *corner handles* dan latar *dot-grid* halus), rata kiri, dengan Eyebrow kecil di kiri atas.
* **Animasi:** *Magic Text* word-by-word scroll reveal (`GSAP ScrollTrigger` scrub), kontras bobot tipis (`font-light`) untuk kalimat pertama dan tegas (`font-semibold`) untuk kalimat kedua.

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `Our belief`
* **Statement (H2):**
  > `“You shouldn’t have to learn another app. Let an AI assistant sort, check, and follow up for you.”`

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `Keyakinan kami`
* **Statement (H2):**
  > `“Anda tak perlu belajar aplikasi baru lagi. Serahkan urusan merapikan, mengecek, dan mengingatkan ke asisten AI yang aman.”`

---

## 6. Section 4: Solutions by Role (`#solutions`)

### Tujuan Section
Menunjukkan bagaimana Laras membantu setiap peran di perusahaan secara nyata, berawal dari hasil akhir (bukan daftar istilah fitur teknis), dengan format ringkas agar langsung terbaca dalam 5 detik.

### Struktur Layout (Sticky Split Layout)
* **Latar Section:** Krem lembut (`#F4F3EC`).
* **Header Section:** Rata tengah (`max-w-3xl text-center`) berisi Eyebrow pill, Headline H2, dan 1 kalimat pengantar.
* **2-Column Sticky Split (`lg:grid-cols-[1fr_400px]`):**
  * **Kolom Kiri:** 4 kartu besar vertikal (`min-h-[78vh]` di desktop) masing-masing memiliki anchor ID (`#solutions-employees`, `#solutions-managers`, `#solutions-finance`, `#solutions-hr`), memuat Label Peran, Headline Hasil, garis pemisah tipis, 1 kalimat deskripsi, dan 3 poin singkat. Hanya Card 4 yang membawa badge `Coming Soon`.
  * **Kolom Kanan (Desktop):** Satu panel preview *sticky* yang otomatis berganti mengikuti kartu aktif di viewport:
    * Card 1: `/assets/for-staff.webp`
    * Card 2: `/assets/for-manager.webp`
    * Card 3: `/assets/for-admin.webp` *(tampil lebar/overlap `-ml-28 w-[660px]`)*
    * Card 4: Kartu placeholder `Coming Soon` (`"HR & cross-division mockup is on its way"` / `"Mockup HR & lintas divisi sedang disiapkan"`)
  * Di mobile/tablet (`< lg`), preview tampil langsung di bagian bawah masing-masing kartu.

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `Solutions by Role`
* **Headline (H2):** `Built to take the busywork off every role’s plate`
* **Subheadline:** `Start with Finance, where manual tracking and slow sign-offs cost the most time. Expand to other teams as you grow.`

#### Card 1 (`#solutions-employees`) — For Employees
* **Headline:** `Submit expenses in seconds, without forms`
* **Deskripsi:** `Drop receipts, chats, or invoices in one place. Laras drafts everything cleanly.`
* **Poin Manfaat:**
  * Send multiple receipts in one chat
  * Confirm the draft before it’s saved
  * Track status without chasing Finance

#### Card 2 (`#solutions-managers`) — For Managers
* **Headline:** `Approve faster with AI checks done`
* **Deskripsi:** `Laras checks numbers, vendor price hikes, and taxes before requests reach you.`
* **Poin Manfaat:**
  * Flags unusual prices, fees, and taxes
  * Instant summary without manual checking
  * Secure mobile sign-off with 2FA

#### Card 3 (`#solutions-finance`) — For Finance
* **Headline:** `Turn a full day’s recap into 5 minutes`
* **Deskripsi:** `Auto-sort recurring bills, file receipts by month, and follow up on urgent approvals.`
* **Poin Manfaat:**
  * Auto-classifies recurring monthly bills
  * Auto-files receipts neatly by month
  * Neutral reminders for urgent approvals

#### Card 4 (`#solutions-hr`) — For HR & Other Divisions (`Coming Soon`)
* **Headline:** `One secure AI built for every team`
* **Deskripsi:** `Finance is just the start. Next up: HR, projects, and daily ops.`
* **Poin Manfaat:**
  * Upcoming HR and internal ops workflows
  * Same company permissions and audit trail
  * Tell us which team you need next

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `Solusi per Peran`
* **Headline (H2):** `Mengurangi kerja rutin untuk setiap tim`
* **Subheadline:** `Mulai dari Finance, area yang paling menyita waktu untuk rekap dan persetujuan. Setelah itu, perluas ke divisi lain seiring perusahaan berkembang.`

#### Card 1 (`#solutions-employees`) — Untuk Karyawan
* **Headline:** `Ajukan pengeluaran dalam hitungan detik`
* **Deskripsi:** `Cukup kirim struk, chat, atau invoice. Laras langsung menyusun drafnya rapi.`
* **Poin Manfaat:**
  * Kirim banyak struk sekaligus di satu chat
  * Konfirmasi draf sebelum disimpan
  * Pantau status tanpa tanya Finance bolak-balik

#### Card 2 (`#solutions-managers`) — Untuk Manajer
* **Headline:** `Approve cepat, AI sudah cek duluan`
* **Deskripsi:** `Laras mengecek angka, kenaikan harga vendor, dan pajak sebelum sampai ke Anda.`
* **Poin Manfaat:**
  * Tandai harga, ongkir, atau pajak tak wajar
  * Ringkasan inti tanpa cek manual satu-satu
  * Persetujuan aman di HP dengan 2FA

#### Card 3 (`#solutions-finance`) — Untuk Finance
* **Headline:** `Rekap seharian beres dalam 5 menit`
* **Deskripsi:** `Kelompokkan tagihan rutin, arsipkan nota per bulan, dan ingatkan approval mendesak.`
* **Poin Manfaat:**
  * Klasifikasi otomatis tagihan rutin bulanan
  * Arsip nota otomatis dan rapi per bulan
  * Pengingat netral untuk approval mendesak

#### Card 4 (`#solutions-hr`) — Untuk HR & Divisi Lainnya (`Coming Soon`)
* **Headline:** `Satu AI aman untuk semua divisi`
* **Deskripsi:** `Dimulai dari Finance, lalu menyusul untuk HR, proyek, dan operasional lainnya.`
* **Poin Manfaat:**
  * Alur kerja HR dan admin internal mendatang
  * Kontrol akses dan audit trail yang sama
  * Beri tahu divisi mana yang Anda butuhkan

---

## 7. Section 5: Security & Trust (`#security`)

### Tujuan Section
Menjawab keraguan terbesar pengambil keputusan (*"Aman nggak menghubungkan data perusahaan ke AI?"*) sebelum masuk ke alur pemakaian, dengan bahasa yang tenang, non-teknis, dan langsung terpahami dalam 5 detik.

### Struktur Layout (4-Card Bento Grid)
* **Header Section:** Rata tengah (`max-w-[720px]`) berisi Eyebrow pill hijau, Headline H2, dan 1 kalimat pengantar.
* **Atas Kiri (Card 1 — `ConfirmBeforeSavingIllustration`):** Preview draf `#EXP-204` (`Rp 3,420,000`), toast `Awaiting your confirm` / `Menunggu konfirmasi Anda`, serta action bar `Confirm & Save` / `Edit`.
* **Atas Kanan (Card 2 — `PrivateWorkspaceIllustration`):** Perbandingan `Public AI Chat` (`Training Off` / `Tidak Dibagikan`) vs `Private Workspace` (`Encrypted` & `Isolated`), perisai gembok hijau, dan badge `Privacy Compliant · Private Data Vault` / `Sesuai Aturan · Privasi Data`.
* **Tengah Full-Width Krem `#F4F3EC` (Card 3 — `AuditTrailBiometricIllustration`):** Stepper 3 langkah `#AUD-2026-042` (`Drafted → Confirmed → 2FA Signed`), badge `Immutable Audit Log`, dan kartu verifikasi biometrik navy (`Biometrics verified, signature recorded · Full audit trail saved automatically`).
* **Bawah Full-Width (Card 4 — `RoleAccessIllustration`):** Panel `Role Permissions` 3 peran (`Employee / Manager / Finance`), badge `Role-Scoped · 3 Access Tiers`, dan pill data tersamarkan (`Company Totals •••••• — Hidden for Staff`).

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `SAFE COMPANY AI`
* **Headline (H2):** `Connect your company to AI safely`
* **Subheadline:** `Unlike public AI chats, Laras keeps company data private, puts your team in charge of every decision, and logs each action automatically.`

#### Card 1 (Atas Kiri) — Nothing saved without your confirmation
* **Deskripsi:** `Laras drafts and checks the details, but never saves or approves on its own. Your team always has the final say.`

#### Card 2 (Atas Kanan) — Your data stays strictly private
* **Deskripsi:** `Company receipts, invoices, and chats stay inside your private workspace. Nothing is shared externally, and storage follows applicable data privacy laws.`

#### Card 3 (Tengah Full-Width Krem) — Permanent, audit-ready records
* **Deskripsi:** `Every draft, edit, and biometric sign-off is logged automatically, so monthly reviews and audits are ready anytime.`

#### Card 4 (Bawah Full-Width) — Access matched to every role
* **Deskripsi:** `Employees, managers, and Finance only see the records meant for them, so sensitive company numbers stay protected.`

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `AI AMAN UNTUK PERUSAHAAN`
* **Headline (H2):** `Hubungkan perusahaan Anda ke AI dengan aman`
* **Subheadline:** `Berbeda dari chat AI publik, Laras menjaga data perusahaan tetap privat, menempatkan tim Anda sebagai pemegang keputusan akhir, dan mencatat setiap aktivitas secara otomatis.`

#### Card 1 (Atas Kiri) — Tidak ada yang disimpan tanpa konfirmasi Anda
* **Deskripsi:** `Laras membantu menyusun dan mengecek detail, tetapi tidak pernah menyimpan atau menyetujui sendiri. Keputusan akhir selalu di tangan tim Anda.`

#### Card 2 (Atas Kanan) — Data perusahaan tetap privat
* **Deskripsi:** `Struk, invoice, dan chat tersimpan eksklusif di ruang kerja privat perusahaan Anda, tidak dibagikan ke pihak lain, dan mengikuti aturan perlindungan data yang berlaku.`

#### Card 3 (Tengah Full-Width Krem) — Catatan permanen siap audit
* **Deskripsi:** `Setiap draf, perubahan, dan persetujuan biometrik tercatat otomatis, sehingga pengecekan bulanan maupun audit jauh lebih ringan.`

#### Card 4 (Bawah Full-Width) — Akses dibatasi sesuai peran
* **Deskripsi:** `Karyawan, manajer, dan Finance hanya melihat data sesuai wewenangnya, sehingga angka sensitif perusahaan tetap terlindungi.`

---

## 8. Section 6: How It Works (`#how-it-works`)

### Tujuan Section
Setelah rasa aman terjawab di Section 5, tunjukkan betapa ringkasnya alur pemakaian sehari-hari dalam 4 langkah berurutan (memakai satu contoh transaksi utuh `Rp3.42M` lintas Step 1–4) sehingga pengunjung langsung terdorong mencoba di section Pricing/CTA berikutnya.

### Struktur Layout (Split Interactive Steps)
* **Latar Section:** Krem lembut (`#F4F3EC`).
* **Header Section:** Rata tengah (`max-w-[720px]`) berisi Eyebrow pill, Headline H2, dan 1 kalimat pengantar.
* **2-Column Interactive Layout (`lg:grid-cols-[1fr_1.05fr]`):**
  * **Kolom Kiri (Stepper Interaktif 01–04):** 4 tab vertikal yang dapat diklik; langkah aktif menampilkan deskripsi + bar progres hijau, sedangkan langkah lain tampil ringkas. Di mobile/tablet (`< lg`), mockup tampil inline tepat di bawah tab yang aktif.
  * **Kolom Kanan (1 Layar Mockup HP Dinamis — `HowItWorksMockup`):** Frame HP dengan header konsisten `Laras` / `Your Secure Company AI` dan indikator `01 / 04` s.d. `04 / 04`, yang bertransisi otomatis mengikuti langkah aktif (dwibahasa EN & ID).

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `HOW IT WORKS`
* **Headline (H2):** `From raw receipts and chats to approved records in 4 steps`
* **Subheadline:** `Laras sorts and checks the details. Your team just confirms and decides.`

#### Step 01 — Drop receipts, invoices, or chats
* **Deskripsi:** `Send photos, PDFs, or marketplace screenshots in English or Indonesian. Laras reads vendors, dates, taxes, and totals in one go.`
* **Visual Layar Kanan:** Chat mengirim 3 file (`INV-042_SumberKertas.pdf`, `Receipt_OfficeSupply.jpg`, `Marketplace_Order.png`) dengan pesan `Recap 3 ops receipts & check PPN` → Laras membalas `3 files read · Rp3.42M total` (`Checking vendor prices, dates, and PPN 11%...`).

#### Step 02 — Checked and drafted before saving
* **Deskripsi:** `Laras formats the draft to match your company standards and flags vendor price hikes, unusual fees, or tax mismatches before anything is saved.`
* **Visual Layar Kanan:** Kartu `AI-Checked Draft` senilai `Rp3,420,000` (`PT Sumber Kertas + 2 others · PPN 11% Matched`), kotak peringatan `! Vendor price +14%, flagged before saving`, dan tombol `Confirm & Save Draft` / `Edit`.

#### Step 03 — Fast mobile sign-off
* **Deskripsi:** `Approvers review AI-checked summaries from their phone with biometric 2FA and digital signatures, plus neutral reminders for urgent payments.`
* **Visual Layar Kanan:** Layar `Manager Sign-Off Rp3.42M` (`AI Checked · 1 Flag Noted`), strip `Urgent payment · Neutral reminder sent`, rincian (`Office paper: +14% flag`, `PPN 11%: Matched`, `Attached proofs: 3 files`), tombol `Approve` / `Return`, dan bar `Biometric 2FA & digital signature ready`.

#### Step 04 — Filed by month, ready anytime
* **Deskripsi:** `Recurring bills are sorted automatically and every receipt is filed neatly by month. Ask Laras in chat for an instant PDF or Excel summary anytime.`
* **Visual Layar Kanan:** Pesan `Send this month’s finance recap` → kartu `Monthly Finance Recap` (`Ready`, `24 receipts filed by month`, `Recurring monthly bills: Auto-sorted`, `Receipt archive: Filed neatly`) + tombol `Download PDF` dan `Export Excel`.

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `CARA KERJA`
* **Headline (H2):** `Dari struk dan chat berantakan hingga catatan siap audit dalam 4 langkah`
* **Subheadline:** `Laras membereskan rekap dan pengecekan. Tim Anda tinggal konfirmasi dan memutuskan.`

#### Step 01 — Kirim struk, invoice, atau chat
* **Deskripsi:** `Kirim foto struk, PDF, atau screenshot belanja dalam bahasa Indonesia maupun Inggris. Laras membaca vendor, tanggal, pajak, dan total sekaligus.`

#### Step 02 — Dicek dan disusun sebelum disimpan
* **Deskripsi:** `Laras menyusun draf sesuai format perusahaan Anda lalu menandai kenaikan harga vendor, ongkir tak wajar, atau selisih pajak sebelum disimpan.`

#### Step 03 — Persetujuan cepat dari HP
* **Deskripsi:** `Approver meninjau ringkasan yang sudah dicek AI langsung dari HP dengan 2FA biometrik dan tanda tangan digital, lengkap dengan pengingat netral untuk pembayaran mendesak.`

#### Step 04 — Tersusun per bulan, siap kapan saja
* **Deskripsi:** `Tagihan rutin dikelompokkan otomatis dan setiap nota diarsipkan rapi per bulan. Cukup minta Laras di chat untuk ringkasan PDF atau Excel kapan saja.`

---

## 9. Section 7: Pricing (`#pricing` & anchor `#free-trial`)

### Tujuan Section
Menyajikan skema lisensi **Feature Play** (semua fitur AI Laras tersedia di seluruh paket berbayar) secara transparan berbasis jumlah pengguna (*seats*), kuota **`task/bulan`** gabungan perusahaan, dan level *approval*.

### Aturan Bisnis & Terminologi
* **Terminologi:** Selalu gunakan `Company` / `Perusahaan` (bukan `Merchant`).
* **Sapaan & Satuan:** Konsisten memakai sapaan **`Anda`** dan satuan **`task`** di seluruh paket (tanpa jargon *tokens*, *API calls*, atau *weighted chats*).
* **Format Mata Uang:** Rupiah (`Rp`) tanpa desimal. Angka harga Basic dan Pro saat ini adalah **harga dummy untuk kebutuhan UI (`PRICING_DUMMY`)** dan wajib diganti dengan angka resmi sebelum rilis.
* **Alur CTA:** Paket Trial mengarah ke `#cta`; seluruh paket berbayar (`Basic`, `Pro`, `Enterprise`) langsung mengarah ke WhatsApp (`https://wa.me/6282320102573`) dengan pesan otomatis berisi nama paket pilihan user.

### Struktur Layout
* **Header & Billing Toggle:** Rata tengah (`max-w-[720px]`) dengan segmented toggle `[ Monthly | Annual ]` / `[ Bulanan | Tahunan ]`.
* **4-Column Pricing Grid (`md:grid-cols-2 xl:grid-cols-4`):** 4 kartu sejajar (`Trial`, `Basic`, `Pro` dengan elevasi visual, border hijau `#14745A`, dan badge `Most Popular` / `Paling Populer`, serta `Enterprise`).
* **Task Allowance Note Card:** Bar krem `#F4F3EC` tanpa ikon tepat di bawah 4 kartu harga berisi penjelasan kuota bulanan dan definisi `1 task`. *(Tidak ada Add-On Seats Strip, kotak catatan pembayaran manual, maupun baris Data Safety terpisah).*

### Copywriting — Versi Inggris (Default)
* **Eyebrow:** `PRICING`
* **Headline (H2):** `Choose the plan that fits your company`
* **Subheadline:** `Every paid plan includes Laras’s full AI, from automatic receipt reading to price-hike and duplicate checks.`
* **Billing Toggle:** `[ Monthly ]` | `[ Annual ]`

| Elemen | Trial (`Free`) | Basic | Pro (`Most Popular`) | Enterprise |
| :--- | :--- | :--- | :--- | :--- |
| **Price (Monthly — Dummy)** | `Rp 0` | `Rp 299.000/month` *(dummy)* | `Rp 999.000/month` *(dummy)* | `Custom` |
| **Price (Annual — Dummy)** | `Rp 0` | `Rp 249.000/month` *(dummy, Billed annually)* | `Rp 849.000/month` *(dummy, Billed annually)* | `Custom` |
| **Sub-caption** | Try Laras with your team | For small teams speeding up approvals | For growing companies needing multi-level control | For large companies with custom governance |
| **Users** | 2 users (Admin + 1 member) | 2 included seats | 10 included seats | 50 included seats |
| **Allowance** | 70 total tasks (no expiry) | 400 tasks/month (company pool) | 2,000 tasks/month (company pool) | 10,000 tasks/month base (customizable) |
| **Approval Levels** | Up to 2 approval levels | Up to 2 approval levels | Up to 5 approval levels | Unlimited approval levels |
| **What’s included** | Full Basic features | Automatic receipt & invoice reading, vendor checks, and duplicate detection | Everything in Basic + **Device Binding** (1 registered phone per user) + **Scheduled Automation** (automated reports & reminders) | Everything in Pro + dedicated activation support & custom company allowance |
| **CTA** | `Start Free Trial` *(`#cta`)* | `Contact Sales` *(WhatsApp)* | `Get Pro` *(WhatsApp)* | `Talk to Us` *(WhatsApp)* |

* **Task Allowance Note Card (EN):** `Monthly task allowance refreshes every month. 1 task = 1 request or recap processed by Laras.`

### Copywriting — Versi Bahasa Indonesia
* **Eyebrow:** `HARGA`
* **Headline (H2):** `Pilih paket yang pas untuk skala perusahaan Anda`
* **Subheadline:** `Semua fitur AI Laras tersedia penuh di tiap paket berbayar, dari baca struk otomatis sampai deteksi kenaikan harga dan duplikat.`
* **Billing Toggle:** `[ Bulanan ]` | `[ Tahunan ]`

| Elemen | Trial (`Gratis`) | Basic | Pro (`Paling Populer`) | Enterprise |
| :--- | :--- | :--- | :--- | :--- |
| **Harga (Bulanan — Dummy)** | `Rp 0` | `Rp 299.000/bulan` *(dummy)* | `Rp 999.000/bulan` *(dummy)* | `Hubungi Kami` |
| **Harga (Tahunan — Dummy)** | `Rp 0` | `Rp 249.000/bulan` *(dummy, Ditagih tahunan)* | `Rp 849.000/bulan` *(dummy, Ditagih tahunan)* | `Hubungi Kami` |
| **Sub-caption** | Untuk mencoba alur kerja Laras bersama tim Anda | Untuk tim kecil yang mulai merapikan persetujuan | Untuk perusahaan berkembang dengan kontrol berlapis | Untuk perusahaan besar dengan kebutuhan khusus |
| **Pengguna** | 2 pengguna (Admin + 1 anggota) | Termasuk 2 pengguna | Termasuk 10 pengguna | Termasuk 50 pengguna |
| **Kuota Perusahaan** | 70 task total (tanpa batas waktu) | 400 task/bulan (kuota gabungan perusahaan) | 2.000 task/bulan (kuota gabungan perusahaan) | Basis 10.000 task/bulan (dapat disesuaikan) |
| **Level Approval** | Maksimal 2 level approval | Maksimal 2 level approval | Maksimal 5 level approval | Level approval tidak terbatas |
| **Termasuk** | Fitur lengkap paket Basic | Baca struk & invoice otomatis, cek vendor, dan deteksi duplikat | Semua fitur Basic + **Device Binding** (1 HP terdaftar per pengguna) + **Otomasi Terjadwal** (laporan & pengingat rutin otomatis) | Semua fitur Pro + dukungan aktivasi & kuota khusus perusahaan |
| **CTA** | `Mulai Gratis` *(`#cta`)* | `Hubungi Tim Laras` *(WhatsApp)* | `Pilih Paket Pro` *(WhatsApp)* | `Konsultasi Enterprise` *(WhatsApp)* |

* **Task Allowance Note Card (ID):** `Kuota task diperbarui setiap bulan. 1 task = 1 pengajuan atau rekap yang diproses Laras.`

---

## 10. Section 8: Final CTA & Footer (`#cta` & `#about`)

### Tujuan & Struktur Visual
Menutup Homepage di atas latar *shader* gelap `Velaris` (`#151e2c`) yang konsisten dengan Hero. Memuat *callback* ke janji utama (*full day → 5 minutes*), jalur konversi lengkap (daftar gratis, jadwal demo, unduh aplikasi mobile), serta navigasi Footer yang sinkron dengan seluruh anchor halaman.

### Copywriting Final CTA — Versi Inggris (Default)
* **Headline (H2):** `Ready to turn a full day of routine ops into 5 minutes?` *(sorot `5 minutes?` dengan **Cormorant Bold Italic**)*
* **Subheadline:** `Delegate daily expense tracking and checking to a secure company AI.`
* **Primary CTA:** `Start Free Trial` *(`#pricing`)*
* **Secondary CTA:** `Schedule a Demo` *(`mailto:info@laras.id?subject=Schedule%20a%20Demo%20%E2%80%94%20Laras.ai`)*
* **Divider Label:** `Or download our mobile app`
* **Store Badges (pill kompak gelap):** `Download on the App Store` · `GET IT ON Google Play`

### Copywriting Final CTA — Versi Bahasa Indonesia
* **Headline (H2):** `Siap memangkas kerja rutin seharian jadi 5 menit?` *(sorot `5 menit?` dengan **Cormorant Bold Italic**)*
* **Subheadline:** `Mulai delegasikan pencatatan dan pengecekan pengeluaran harian ke asisten AI perusahaan yang aman.`
* **Primary CTA:** `Mulai Uji Coba Gratis` *(`#pricing`)*
* **Secondary CTA:** `Jadwalkan Demo` *(`mailto:info@laras.id?subject=Schedule%20a%20Demo%20%E2%80%94%20Laras.ai`)*
* **Divider Label:** `Atau unduh aplikasi mobile kami`
* **Store Badges (pill kompak gelap):** `Download on the App Store` · `GET IT ON Google Play`

### Struktur & Copywriting Footer (`#about`)
* **Kolom Brand (Kiri):**
  * **Logo:** `/assets/Logo-laras.svg` (`Laras.ai`)
  * **Deskripsi (EN):** `Laras.ai is a secure company AI assistant that helps teams delegate daily operations without learning new software.`
  * **Deskripsi (ID):** `Laras.ai adalah layanan asisten AI aman untuk perusahaan yang membantu tim mendelegasikan operasional harian tanpa perlu belajar software baru.`
  * **Kontak Resmi:** `WhatsApp +62 823 2010 2573` | `info@laras.id`
* **Kolom Link 1 — `Solutions` / `Solusi`:**
  * `For Employees` / `Untuk Karyawan` (`#solutions-employees`)
  * `For Managers` / `Untuk Manajer` (`#solutions-managers`)
  * `For Finance` / `Untuk Finance` (`#solutions-finance`)
  * `HR & Other Divisions (Coming Soon)` / `HR & Divisi Lainnya (Segera Hadir)` (`#solutions-hr`)
* **Kolom Link 2 — `Product` / `Produk`:**
  * `The Problem` / `Masalahnya` (`#problem`)
  * `Security & Trust` / `Keamanan & Kepercayaan` (`#security`)
  * `How It Works` / `Cara Kerja` (`#how-it-works`)
  * `Pricing` / `Harga` (`#pricing`)
* **Kolom Link 3 — `Company` / `Perusahaan`:**
  * `About Laras.ai` / `Tentang Laras.ai` (`#about`)
  * `Schedule a Demo` / `Jadwalkan Demo` (`mailto:info@laras.id?...`)
  * `Privacy Policy` / `Kebijakan Privasi` (`/privacy-policy`)
  * `Terms of Service` / `Syarat & Ketentuan` (`/terms`)
* **Bottom Bar:** `Copyright 2026 Laras.ai. All rights reserved.` · Language Switcher: `Bahasa Indonesia (ID) | English (EN)`

---

## 11. Checklist Validasi Sebelum Rilis

- [x] **Perbaikan Typo & Framing Mockup:** Header chat di Hero (`ChatSimulation`) dan Section 6 (`HowItWorksMockup`) sudah konsisten memakai `Laras` · `Your Secure Company AI`.
- [x] **Audit Humanizer Copywriting (EN & ID):** Em dash berlebih, pola *not X but Y*, kata klise AI (*quietly*, *aligned with*, *effortless*, *streamlining*, *Key Capabilities*), dan terjemahan kaku di seluruh section telah dibersihkan, serta judul langkah Section 6 disamakan ke *sentence case*.
- [x] **Interaksi Section 4 & Section 6:** Sticky split preview di Section 4 dan Split Interactive Steps (`01`–`04`) di Section 6 sudah aktif di desktop maupun mobile/tablet.
- [x] **Sinkronisasi Navbar, Footer & Kontak:** Seluruh anchor section (`#solutions`, `#problem`, `#security`, `#how-it-works`, `#pricing`, `#about`), halaman `/privacy-policy` & `/terms`, serta kontak WhatsApp (`+62 823 2010 2573`) dan email (`info@laras.id`) sudah tersambung tanpa label `(Live)`.
- [ ] **Uji 30 Detik ke User Internal (Ayu & Annisha):** Tunjukkan Homepage dan cek apakah dalam 30 detik mereka langsung paham apa yang ditawarkan dan tertarik mencoba (*download* / *free trial*).
- [ ] **Uji 5 Detik per Kartu:** Pastikan setiap judul & deskripsi kartu di Section 2, Section 4, dan Section 5 langsung bisa dipahami dalam sekali lirik tanpa istilah teknis yang membingungkan.
- [ ] **Ganti Harga Dummy di Section 7:** Ganti `PRICING_DUMMY` (`Rp 299.000` / `Rp 999.000` beserta harga tahunannya) di [app/page.tsx](file:///Users/impacto/Documents/Landing%20Page%20Laras.ai/app/page.tsx#L63-L69) dengan harga resmi sebelum tayang.
- [ ] **Tautkan URL Produksi Final:** Ganti placeholder link `STORE_URL_APPLE`, `STORE_URL_PLAY`, serta link `Log In` / `Start Free Trial` (yang saat ini mengarah ke `#pricing` / `#cta`) ke URL aplikasi & store resmi Laras.ai saat rilis.
