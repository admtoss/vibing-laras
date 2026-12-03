# Guideline Ilustrasi Aset — Laras.ai

> **Status:** Aktif (v1.0)  
> **Lingkup:** Website Marketing (Next.js), Pitch Deck, Materi Sosial Media, dan Aset Produk  
> **Referensi Visual Utama:** Folder [`Interactive reference/`](../Interactive%20reference/) (4 gambar `.webp` + 1 video `.webm`)  
> **Sumber Token Brand:** [`public/assets/Logo-laras.svg`](../public/assets/Logo-laras.svg), [`app/globals.css`](../app/globals.css), [`components/v3/v3-copy.ts`](../components/v3/v3-copy.ts)

---

## 1. Filosofi Visual: "Calm, Crisp, Product-First UI"

Laras diposisikan sebagai **asisten operasional senior** (*Not software. A service.*)—tenang, teliti, dapat dipercaya, dan langsung menunjukkan hasil kerja nyata. Oleh karena itu, seluruh ilustrasi Laras **wajib berbasis potongan UI produk nyata (*UI-card micro-illustration*)**, bukan ilustrasi kartun, karakter manusia vektor, atau objek 3D abstrak.

### Prinsip Inti
1. **Satu Fokus per Panggung:** Setiap ilustrasi hanya menceritakan **1 momen kerja** (misalnya: *auto-coding*, *approval flag*, *audit log*, atau *data isolation*). Hindari menumpuk lebih dari 2 lapisan kartu.
2. **Permukaan Tenang, Kontras Tajam:** Kartu UI putih bersih (`#FFFFFF`) duduk di atas panggung *warm paper* (`#F4F3EC`) dengan bayangan tipis dan *hairline border*—tanpa *chrome* jendela gelap atau dekorasi kartun.
3. **Gradien untuk Momen "AI Intelligence":** *Laras Signature Gradient* dipakai secara terukur untuk menandai kehadiran kecerdasan Laras (ikon *dot-matrix AI*, *ambient wash* halus, *active progress/shimmer*, atau *dark executive card*) agar keterbacaan teks UI tetap tinggi.
4. **Data Nyata, Bukan Placeholder:** Selalu gunakan nominal Rupiah yang realistis (`Rp 18.500.000`, `Rp 245.000`), nama vendor Indonesia/internasional yang masuk akal, serta angka dengan `tabular-nums`.

### Audit Visual: Before vs. After (Anti-Patterns yang Dihapus)

| Elemen | Kondisi Lama (Dilarang) | Standar Baru Laras.ai (Wajib) |
| :--- | :--- | :--- |
| **Warna Aksen** | Biru kobalt generik (`#3B82F6`, `#3B6EF5`) | Palet Laras: Emerald Trust (`#14745A`), Warm Amber (`#B45309`), Deep Navy (`#0B1F33`), dan Laras Gradient (`#B15B10 → #3C9FB0`) |
| **Window Chrome** | Header bar gelap `#415067` + 3 titik macOS merah/kuning/hijau | Kartu UI *frameless* putih bersih (`ring-1 ring-[#E5E3DA]`) atau header minimalis monokrom tanpa titik macOS |
| **Elemen Kartun** | Kalkulator mini, avatar wajah berkacamata, garis kilau `AccentRays`, struk miring bertumpuk | Komponen UI murni: *floating extraction tag*, *status pill*, *clean ledger row*, *AI dot-matrix icon* |
| **Latar Panggung** | Radial abu-abu dingin (`rgba(226,232,240,0.62)`) | Stage *Warm Paper* `#F4F3EC` + sapuan *ambient wash* halus dari palet gradien Laras (opacity ≤ 16%) |

---

## 2. Color Schema & Gradient System

### 2.1 Core Surface & Ink Tokens

| Token | Hex | Kegunaan |
| :--- | :--- | :--- |
| `stage-warm` | `#F4F3EC` | Latar belakang utama kanvas/panggung ilustrasi |
| `stage-soft` | `#FAF9F5` | Baris sekunder, latar sub-panel, atau *muted card* |
| `surface-card` | `#FFFFFF` | Permukaan kartu UI utama dan *floating tag* |
| `border-hairline` | `#E5E3DA` | Garis tepi 1px kartu utama di atas *warm stage* |
| `border-subtle` | `#ECEEF2` | Garis pemisah antar baris (*row divider*) di dalam kartu |
| `ink-primary` | `#0B1F33` | Judul kartu, nominal utama, dan tombol CTA primer |
| `ink-secondary` | `#475467` | Label baris, subjudul, deskripsi singkat |
| `ink-muted` | `#667085` / `#98A2B3` | Timestamp, metadata, teks non-aktif |

### 2.2 Semantic Status Tokens (Teks + Ikon Wajib, Jangan Warna Saja)

| Konteks | Background | Text / Icon | Ring / Border | Contoh Status |
| :--- | :--- | :--- | :--- | :--- |
| **Emerald Trust** (Solusi / Aman / Selesai) | `#E9F3EC` | `#0D5240` / `#14745A` | `#14745A` (18%) | `Matched`, `Auto-coded`, `Encrypted`, `Approved` |
| **Warm Amber** (Masalah / Perhatian / Menunggu) | `#FFF7ED` | `#9A4A17` / `#B45309` | `#F5D0A9` | `Needs review`, `Missing receipt`, `Waiting approval`, `Data at risk` |
| **Neutral / Draft** (Belum Diproses / Terisolasi) | `#F4F3EC` | `#475467` | `#E5E3DA` | `Draft`, `Unsorted`, `Own only`, `Training Off` |

### 2.3 Laras Signature Gradient & Dark Atmospheric Palette

Diambil langsung dari identitas resmi di [`Logo-laras.svg`](../public/assets/Logo-laras.svg) dan shader Hero [`v3-copy.ts`](../components/v3/v3-copy.ts):

1. **Laras Signature Linear Gradient (4-Stop):**
   ```css
   --laras-gradient: linear-gradient(
     135deg,
     #B15B10 0%,
     #B57E57 37.5%,
     #61908E 75%,
     #3C9FB0 100%
   );
   ```
   - **Kapan dipakai:**
     - **AI Ambient Wash:** Sapuan gradien radial ber-opacity rendah (`8%–14%`) di sudut panggung `#F4F3EC` untuk memberi kehangatan & kedalaman tanpa mengganggu teks.
     - **AI Dot-Matrix & Spark Indicator:** Ikon matriks titik AI (terinspirasi dari `78c24f33...webp` & `f16562a5...webm`) menggunakan gradien ini saat fase pemrosesan aktif.
     - **Active AI Strip / Hairline Border:** Garis aksen 1–2px atau *status bar* pemrosesan AI (`Comparing with October...`, `Generating memo...`).
   - **Aturan Larangan:** Jangan jadikan gradien 100% opacity sebagai latar belakang penuh di balik teks berukuran `< 12px` karena menurunkan kontras.

2. **Hero Atmospheric Dark Mesh (Untuk Executive / Security Card):**
   - Base: `#151E2C`
   - Blend accents: `#9C7C50` (Warm Bronze), `#3F5F68` (Deep Teal), `#54472F` (Dark Umber), `#1D2A3C` (Midnight Slate)
   - Aksen teks/ikon di atas gelap: `#FFFFFF`, `#FFFFFF` (70%), dan `#8FD6B4` (Sage Mint) untuk status terverifikasi.
   - **Kapan dipakai:** Kartu verifikasi Biometrik 2FA, Corporate Card, Private Data Vault, atau elemen *masked sensitive data*.

3. **Komponen Simulasi Chat (User Bubble, Laras Response, & Raised Buttons):**
   - **User Input Bubble:** Latar soft gradient `linear-gradient(225deg, rgba(193, 141, 63, 0.42) 0%, rgba(132, 212, 225, 0.42) 100%), #FFFFFF` dengan teks Deep Navy `#0B1F33` dan lampiran berlatar putih bersih `#FFFFFF` (bukan biru/navy gelap).
   - **Laras Response Bubble:** Putih bersih `#FFFFFF` (`ring-1 ring-[#E5E3DA]`), **tanpa** garis border gradien di sisi atas (gradien bar hanya dipakai pada indikator *processing*).
   - **Tombol Timbul (*Raised CTA Buttons*) di dalam Card Response:**
     - **Primary:** Gradien vertikal Deep Navy (`#2D4E70 → #1F3A56 → #172D44`) dengan *inner top highlight* (`rgba(255,255,255,0.28)`) dan *inner bottom shade* (`rgba(7,17,29,0.45)`) agar tampak timbul (*pillowy embossed*).
     - **Secondary:** Permukaan lembut `#F7F7F5 → #ECECE8`, border `1.25px solid #1E3854`, *inner highlight* tipis, dan teks `#1E3854`.
   - **Floating Tooltip:** Kartu putih bersih `#FFFFFF` (`ring-1 ring-[#E5E3DA]`) teks saja, tanpa garis gradien atas dan tanpa ikon titik-titik (*dot-matrix*).

---

## 3. Tipografi, Bentuk, Elevasi & Skala Micro-UI

Mengikuti aturan dasar [`app/globals.css`](../app/globals.css):

- **Font Family:**
  - UI & Label: `Geist` (`font-sans`), tracking ketat (`tracking-tight`) untuk judul & nominal.
  - Angka, Kode Invoice, Timestamp: `Geist Mono` (`font-mono`) atau `tabular-nums` agar lebar angka selalu sejajar saat beranimasi.
- **Hierarki Ukuran Micro-UI (pada kanvas standar `320px–440px`):**
  - Judul kartu / Nominal hero: `13px–16px` (`font-semibold` / `font-bold`, `tabular-nums`)
  - Judul baris / Vendor: `10px–11.5px` (`font-semibold`, `#0B1F33`)
  - Sub-label / Tanggal / Nominal baris: `9px–10px` (`font-medium`, `#667085`)
  - Pill / Status badge: `8.5px–9.5px` (`font-semibold`, `whitespace-nowrap`)
- **Radius Bertingkat (*Concentric Radii*):**
  - Stage / Outer Frame: `16px` (`rounded-2xl`)
  - Primary Floating UI Card: `12px–14px` (`rounded-xl` / `rounded-[14px]`)
  - Inner Row / Icon Tile: `8px` (`rounded-lg`)
  - Status Badges / Floating Tags / Buttons: `9999px` (`rounded-full`) atau `10px` (`rounded-[10px]`) untuk *extraction tag* bergaya Ramp.
- **Elevasi (Diffused Navy Shadow):**
  - Layer 1 (Primary Card): `0 10px 28px -8px rgba(11, 31, 51, 0.08), 0 1px 3px rgba(11, 31, 51, 0.04)`
  - Layer 2 (Floating Tag / Action Pill): `0 12px 24px -6px rgba(11, 31, 51, 0.12), 0 2px 6px rgba(11, 31, 51, 0.05)`
  - Layer 3 (Dark Executive Card): `0 14px 30px -6px rgba(11, 31, 51, 0.22)`

---

## 4. Lima Archetype Komposisi (Berbasis `Interactive reference/`)

Seluruh ilustrasi baru **wajib memilih salah satu dari 5 archetype** di bawah ini agar struktur visual tetap seragam di seluruh halaman dan materi pemasaran.

### Archetype A — Focused Auto-Coded Card
- **Referensi:** `Interactive reference/55d80436-261d-4c7e-8549-ffaa6135cb8f.webp`
- **Anatomi:** 1 kartu putih terpusat di atas *warm stage*. Bagian atas berisi kotak ikon/logo (`rounded-lg`), nama vendor + status singkat di tengah, dan nominal besar rata kanan. Bagian bawah berisi 2–3 baris berlatar lembut (`#E9F3EC` atau `#FAF9F5`) dengan ikon centang + label terstruktur.
- **Cocok untuk:** Auto-coding pengeluaran, draf memo siap konfirmasi, ringkasan persetujuan (*Approval Summary*).

### Archetype B — Stacked Exception List + Bottom Status Bar
- **Referensi:** `Interactive reference/73b09520-dfd9-4f23-8324-aa63e63a5f74.webp`
- **Anatomi:** 3 kartu baris putih terpisah (bukan 1 kotak besar) yang tersusun vertikal dengan celah `8px–10px`. Setiap baris menampilkan ikon, nama transaksi, teks status amber (`Missing receipt`, `Needs review`), nominal `tabular-nums`, dan ikon status di kanan. Di bawahnya terdapat 1 *full-width status bar* (berwarna lembut atau beraksen gradien Laras).
- **Cocok untuk:** *The software trap / manual expense pile*, *accruing/reconciling transactions*, atau daftar peran akses (*Role Permissions*).

### Archetype C — Clean Frameless Ledger Window
- **Referensi:** `Interactive reference/7f71fa35-018b-493f-b653-1a3431ec651d.webp`
- **Anatomi:** Jendela aplikasi bersih **tanpa** header gelap dan **tanpa** tombol traffic-light. Sisi kiri memiliki *sidebar rail* tipis (`#F4F3EC` / `#EFECE4`) dengan ikon monokrom halus; sisi kanan berisi judul tegas, tab sederhana, dan daftar baris dengan *row divider* tipis serta *semantic pill badge* di kanan.
- **Cocok untuk:** Tampilan tabel transaksi, *Role Permissions*, atau perbandingan sistem akuntansi.

### Archetype D — Document Preview + Floating Extraction Pills
- **Referensi:** `Interactive reference/78c24f33-1f24-4459-a419-276c9f8edaac.webp`
- **Anatomi:** 1 kartu dokumen/invoice bernuansa *soft tinted surface* di tengah, dikelilingi 2–3 *floating tag* putih (`shadow-md`, ikon **Laras AI Dot-Matrix** + label singkat) yang sedikit menumpuk di tepi kartu, dan 1 *anchor pill/button* mencolok di bagian bawah-tengah.
- **Cocok untuk:** Ekstraksi invoice otomatis, *Private Workspace vs Public AI*, dan peringatan risiko data (*Tool Dilemma*).

### Archetype E — Multi-Stage AI Micro-Motion Loop
- **Referensi:** `Interactive reference/f16562a5-7eeb-4739-8887-193eb339f7a6.webm`
- **Anatomi:** Sekuens animasi 3–4 fase di posisi panggung yang tetap (*zero layout shift*):
  1. **Fase 1 — Input:** Kartu transaksi / dokumen mentah muncul bersih.
  2. **Fase 2 — AI Processing:** Ikon **Laras AI Dot-Matrix** (bergradien `#B15B10 → #3C9FB0`) berdenyut halus di tepi dokumen atau di dalam baris status (`Comparing with October...` / `Generating memo...`).
  3. **Fase 3 — Verified Output:** Status pill berubah ke Emerald Trust (`Matched`, `Memo auto-generated`) dengan hasil akhir yang rapi.
  4. **Jeda Baca:** Tahan hasil akhir selama `2.0–2.5 detik` sebelum kembali ke Fase 1 secara halus.
- **Cocok untuk:** Hero showcase, kartu fitur *How It Works*, dan aset video pendek untuk LinkedIn / Deck.

---

## 5. Spesifikasi Motion, Video & Format Aset

### 5.1 Kapan Memilih Kode Interaktif vs. Video vs. Gambar Statis

| Format | Kapan Digunakan | Spesifikasi Teknis |
| :--- | :--- | :--- |
| **React + Tailwind + Motion (Prioritas Web)** | Kartu landing page (`Problem`, `Security`, `How It Works`) yang membutuhkan teks tajam di semua DPI dan **dwibahasa `ID`/`EN` otomatis**. | Bungkus dalam `IllustrationStage` responsif; wajib patuhi `useReducedMotion()`; ukuran panggung tetap agar *zero CLS*. |
| **Video Loop (`.webm` + fallback `.mp4`)** | Sekuens panjang (Archetype E) untuk media sosial, *product tour*, atau embed marketing yang kompleks. | Codec VP9 (`.webm`) + H.264 (`.mp4`), `60fps`, resolusi `960×720` atau `1200×900` (4:3), durasi `8–12 detik`, target ukuran `< 400 KB`, `autoplay muted loop playsInline`. |
| **Gambar Statis (`.webp` / `.svg`)** | Pitch deck, artikel blog, dokumentasi, atau *fallback poster* video. | Rasio `4:3` atau `16:10`, ekspor `2x` Retina (`1200×900`), kompresi `.webp` quality `85–90` (`< 80 KB`), background stage `#F4F3EC` (bukan transparan tanpa konteks). |

### 5.2 Aturan Gerak (*Motion Tokens*)
- **Easing Standar:** `cubic-bezier(0.16, 1, 0.3, 1)` (cepat di awal, mendarat sangat halus tanpa memantul berlebihan).
- **Durasi:**
  - *Entrance* kartu utama: `0.55s–0.65s`
  - *Stagger* baris / *floating tag*: `0.08s–0.12s` per elemen
  - *Micro-pulse* pada Laras AI Dot-Matrix: `2.4s–3.2s` `easeInOut` (*ambient*, tidak mengganggu fokus baca)
- **Aksesibilitas (`prefers-reduced-motion`):** Saat aktif, seluruh animasi masuk dan *loop* dimatikan—komponen langsung menampilkan *final verified state* yang paling informatif.

---

## 6. Checklist QA Aset Sebelum Rilis

Pastikan setiap aset ilustrasi baru memenuhi 10 kriteria berikut:
1. [ ] **Zero Off-Brand Blue:** Tidak ada warna biru `#3B82F6` / `#2563EB` / `#3B6EF5` di ikon, stepper, atau shield.
2. [ ] **Zero Cartoon / Window Dots:** Tidak ada *macOS traffic light dots*, bar gelap `#415067`, kalkulator kartun, avatar wajah vektor, atau garis kilau `AccentRays`.
3. [ ] **Stage Konsisten:** Menggunakan kanvas `#F4F3EC` (atau kartu gelap `#151E2C` untuk *executive card*) dengan *ambient wash* gradien Laras yang lembut.
4. [ ] **Gradien Terukur:** *Laras Signature Gradient* (`#B15B10 → #B57E57 → #61908E → #3C9FB0`) hadir di momen AI / aksen tanpa menurunkan kontras teks.
5. [ ] **Archetype Jelas:** Mengikuti salah satu dari 5 *archetype* pada Bagian 4.
6. [ ] **Teks + Ikon pada Status:** Setiap *status pill* memiliki label teks dan ikon (tidak mengandalkan warna saja).
7. [ ] **Angka Sejajar:** Seluruh nominal rupiah dan kode menggunakan `tabular-nums`.
8. [ ] **Data Realistis & Dwibahasa:** Copy tersedia dalam `EN` dan `ID` (untuk komponen web) tanpa teks terpotong (*clipping*) atau *Lorem Ipsum*.
9. [ ] **Responsif:** Aman dirender pada layar mobile `360px` maupun desktop `1440px` tanpa *overflow*.
10. [ ] **Reduced Motion:** Tetap terbaca jelas dan lengkap saat `prefers-reduced-motion: reduce` aktif.
