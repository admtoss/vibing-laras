# Laras Brand Illustration Asset Styleguide (Agent Reference)

> **Target Pembaca:** AI Agents (Image Generator, Video/Motion Generator, Frontend/UI Coding Agent, Design System Agent)  
> **Tujuan:** Menjadi *single source of truth* agar setiap aset ilustrasi UI untuk brand **Laras**—baik dalam bentuk **gambar statis (`.webp` / `.png` / `.svg`)**, **video pendek (`.webm` / `.mp4`)**, maupun **komponen UI interaktif**—memiliki tampilan, palet warna, gradien, dan rasa produk yang 100% konsisten.  
> **Referensi Visual Internal:** Folder [`Interactive reference/`](../Interactive%20reference/) (4 gambar `.webp` + 1 video `.webm`) dan [`public/assets/Logo-laras.svg`](../public/assets/Logo-laras.svg).

---

## 1. System Directives untuk Agen (Aturan Wajib)

Saat diminta membuat aset ilustrasi untuk **Laras**, patuhi 5 aturan tidak dapat ditawar berikut:

1. **Product-First UI Only:** Seluruh ilustrasi harus berupa **potongan antarmuka UI produk nyata yang minimalis dan bersih** (*orthographic front-facing crisp UI cards*). **Bukan** ilustrasi kartun, karakter manusia, maskot, atau objek 3D abstrak.
2. **Calm Editorial Fintech Mood:** Terinspirasi oleh kualitas visual produk finansial modern (*clean Ramp-style micro-UI*) yang tenang, lega (*generous whitespace*), tajam, dan terpercaya—mencerminkan positioning Laras (*"Not software. A service."*).
3. **Strict Brand Palette & Gradient Only:** Gunakan **hanya** palet warna dan gradien resmi Laras pada Bagian 2. Dilarang keras memakai biru generik (`#3B82F6`), ungu neon AI, atau *glow* futuristik.
4. **One Story per Canvas:** Setiap gambar atau video hanya menampilkan **1 momen kerja spesifik** (maksimal 1 kartu fokus utama + 1–3 *floating tags/pills* atau 3 baris transaksi bertumpuk).
5. **Real, Legible Data:** Semua teks dan angka di dalam UI harus terbaca tajam, realistis (konteks bisnis Indonesia/global, nominal Rupiah berformat `Rp 18.500.000` atau `Rp 245.000`), tanpa *Lorem Ipsum* atau teks acak/kabur.

---

## 2. Brand Color Schema & Gradient Tokens

### 2.1 Surface, Border & Typography Ink

| Token | Hex | Kegunaan Wajib |
| :--- | :--- | :--- |
| `stage-warm` | `#F4F3EC` | Latar belakang kanvas/panggung utama (*Warm Paper / Oat Neutral*) |
| `stage-soft` | `#FAF9F5` | Permukaan baris sekunder, sub-panel, atau *sidebar rail* |
| `surface-card` | `#FFFFFF` | Permukaan kartu UI utama dan *floating extraction tags* |
| `border-hairline` | `#E5E3DA` | Garis tepi `1px` untuk kartu utama di atas *warm stage* |
| `border-divider` | `#ECEEF2` | Garis pemisah antar baris di dalam tabel/kartu |
| `ink-primary` | `#0B1F33` | Judul kartu, angka nominal utama, dan tombol aksi primer (*Deep Navy*) |
| `ink-secondary` | `#475467` | Label baris, subjudul, teks isi |
| `ink-muted` | `#667085` / `#98A2B3` | Metadata, tanggal, timestamp, teks tidak aktif |

### 2.2 Semantic Status Tokens (Wajib Ikon + Teks, Jangan Warna Saja)

| Status | Background | Text / Icon | Border / Ring | Contoh Label |
| :--- | :--- | :--- | :--- | :--- |
| **Emerald Trust** (Solusi / Aman / Terverifikasi) | `#E9F3EC` | `#0D5240` / `#14745A` | `rgba(20,116,90,0.18)` | `Matched`, `Auto-coded`, `Encrypted`, `Approved`, `Tercatat` |
| **Warm Amber** (Masalah / Perhatian / Menunggu) | `#FFF7ED` | `#9A4A17` / `#B45309` | `#F5D0A9` | `Needs review`, `Missing receipt`, `Waiting approval`, `Data at risk` |
| **Laras Teal Soft** (Scope / Proses AI) | `#EDF6F7` | `#285E6B` | `rgba(60,159,176,0.25)` | `Team scope`, `Comparing...`, `Syncing` |
| **Neutral / Draft** (Belum Diproses / Terisolasi) | `#F4F3EC` | `#475467` | `#E5E3DA` | `Draft`, `Own only`, `Training Off`, `Pending in Excel` |

### 2.3 Signature Brand Gradients (Wajib untuk Momen AI & Aksen)

1. **Laras 4-Stop Signature Gradient** (ekstraksi langsung dari `Logo-laras.svg`):
   ```css
   linear-gradient(135deg, #B15B10 0%, #B57E57 37.5%, #61908E 75%, #3C9FB0 100%)
   ```
   - **Cara Pemakaian yang Benar:**
     - **Ambient Stage Wash:** Sapuan radial sangat lembut (`opacity 8%–14%`) di sudut kanvas `#F4F3EC` (hangat `#B15B10` di satu sisi, sejuk `#3C9FB0` di sisi berlawanan).
     - **Laras AI Dot-Matrix Icon:** Ikon klaster 7 titik melingkar (motif kecerdasan Laras) diberi warna gradien 4-stop ini.
     - **Hairline Accent Bar / Outline:** Garis tipis `1px–2.5px` di tepi atas kartu AI atau *outline* frame.
   - **Larangan:** Jangan gunakan gradien solid `100%` sebagai latar belakang penuh di balik teks kecil (`< 12px`) agar kontras tetap memenuhi WCAG AA.

2. **Hero Atmospheric Dark Mesh** (untuk *Dark Executive Card* / *Vault* / *Biometric 2FA*):
   - Base: `#151E2C`
   - Ambient radial blend: Warm Bronze `#9C7C50` (opacity 30–35%) + Deep Teal `#3F5F68` (opacity 45–55%) + Dark Umber `#54472F`
   - Teks & ikon di atas gelap: `#FFFFFF`, `rgba(255,255,255,0.72)`, dan Sage Mint `#8FD6B4` untuk indikator aktif/terverifikasi.

3. **User Input Chat Bubble Soft Gradient** (khusus gelembung pesan masuk/input dari pengguna):
   ```css
   background: linear-gradient(225deg, rgba(193, 141, 63, 0.42) 0%, rgba(132, 212, 225, 0.42) 100%), #FFFFFF;
   ```
   - Dipasangkan dengan teks **Deep Navy `#0B1F33`** (bukan teks putih di atas navy/biru gelap) dan preview lampiran dokumen berlatar putih bersih `#FFFFFF`.

### 2.4 Chat Simulation & Interactive Card Component Rules
- **User Input Bubble:** Menggunakan *User Input Chat Bubble Soft Gradient* (`rounded-[18px_4px_18px_18px]`, `ring-1 ring-[#0B1F33]/6`, teks `#0B1F33`, metadata `#475467`). Dilarang memakai latar biru solid atau navy gelap untuk bubble input user.
- **Laras Response Bubble:** Kartu putih bersih `#FFFFFF` (`rounded-[4px_16px_16px_16px]`, `ring-1 ring-[#E5E3DA]`, bayangan lembut deep-navy). **Jangan** memasang garis border gradien di sisi atas bubble respons Laras (garis gradien hanya dipakai untuk *active processing bar* pada *Laras Processing Bubble*).
- **Raised / Embossed CTA Buttons (Tombol Timbul di Dalam Card Response Laras):**
  - **Primary Raised CTA** (`Confirm`, `Submit Approval`, `Yes, send it`, pilihan utama):
    ```css
    background: linear-gradient(180deg, #2D4E70 0%, #1F3A56 48%, #172D44 100%);
    box-shadow: inset 0 2px 3px rgba(255,255,255,0.28), inset 0 -3px 5px rgba(7,17,29,0.45), 0 3px 8px -2px rgba(11,31,51,0.28), 0 1px 2px rgba(11,31,51,0.16);
    ```
    Teks & ikon `#FFFFFF`, radius `12px–14px`.
  - **Secondary Raised CTA** (`Save`, pilihan sekunder):
    ```css
    background: linear-gradient(180deg, #F7F7F5 0%, #ECECE8 100%);
    border: 1.25px solid #1E3854;
    box-shadow: inset 0 1.5px 2px rgba(255,255,255,0.92), inset 0 -2px 3px rgba(11,31,51,0.06), 0 2px 5px -2px rgba(11,31,51,0.12);
    ```
    Teks `#1E3854`, radius `12px–14px`.
- **Floating Tooltip Cards:** Kartu putih bersih `#FFFFFF` (`rounded-[14px]`, `ring-1 ring-[#E5E3DA]`, bayangan deep-navy) hanya berisi teks label (`#667085`) & isi (`#0B1F33`), **tanpa** garis gradien di bagian atas dan **tanpa** ikon *dot-matrix*.

---

## 3. Tipografi, Geometri & Elevasi

- **Font:** Clean geometric sans-serif (`Geist` / `Inter` / `SF Pro`) untuk label UI; monospace (`Geist Mono`) atau `tabular-nums` untuk nominal rupiah, nomor invoice (`#INV-2026-042`), dan jam (`09:14`).
- **Sudut (*Concentric Border Radius*):**
  - Outer Stage Frame: `16px`
  - Primary Floating UI Card: `14px–16px`
  - Inner Row / Icon Box: `8px`
  - Floating Extraction Tag: `10px`
  - Status Pill / CTA Button: `Full Pill (9999px)`
- **Pencahayaan & Bayangan (*Elevation*):**
  - Gunakan *flat orthographic front view* (kamera lurus 90° ke depan, tanpa distorsi perspektif miring kecuali *hover micro-lift*).
  - Bayangan lembut bernuansa *deep navy* (`rgba(11, 31, 51, 0.08)` hingga `0.14`), bukan bayangan hitam pekat.

---

## 4. Strict Negative Constraints (Yang DILARANG Dihasilkan Agen)

Setiap agen **wajib menolak / menghindari** elemen berikut:
- **NO Off-Brand Blue:** Tidak boleh ada biru kobalt/teknologi generik (`#3B82F6`, `#2563EB`, `#3B6EF5`) atau ungu-pink neon AI.
- **NO macOS Window Chrome:** Tidak boleh ada bar header gelap `#415067` dengan 3 titik merah-kuning-hijau (*traffic light dots*).
- **NO Cartoon / Clipart:** Tidak boleh ada karakter manusia vektor, avatar wajah, kalkulator kartun, garis kilau komik (*spark/rays*), kertas struk miring bertumpuk, atau ikon 3D glossy.
- **NO Visual Clutter:** Tidak boleh ada dashboard penuh grafik kompleks, teks mikro yang tidak terbaca, atau lebih dari 3–4 baris data dalam satu kartu.
- **NO Brand Naming Error:** Di dalam UI/copy selalu tulis **`Laras`** (bukan `Laras AI` atau `Laras.ai`; `Laras.ai` hanya untuk footer/legal).

---

## 5. Lima Composition Archetypes (Blueprint Layout)

Setiap aset baru harus memilih **tepat satu** dari 5 *archetype* berikut (mengacu pada folder `Interactive reference/`):

| Archetype | Referensi | Struktur Visual | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| **A. Focused Auto-Coded Card** | `55d80436...webp` | 1 kartu putih terpusat (ikon vendor + nama + nominal kanan) + 2–3 baris tag terverifikasi bertumpuk di bawahnya + *hairline* Laras gradient di atas. | Auto-coding biaya, draf memo siap konfirmasi, ringkasan approval. |
| **B. Stacked Exception List** | `73b09520...webp` | 3 kartu baris putih terpisah vertikal (`gap 8–10px`) dengan status amber/neutral + 1 *full-width status bar* di bagian bawah. | Masalah input manual, *accruing transactions*, pengecekan nota. |
| **C. Clean Frameless Ledger** | `7f71fa35...webp` | Jendela aplikasi tanpa header gelap & tanpa titik macOS; *sidebar rail* tipis (`#FAF9F5`) di kiri + tabel bersih dengan *divider* tipis & *status pill* di kanan. | Tabel transaksi, hak akses peran (*Role Permissions*), perbandingan data. |
| **D. Document + Floating Tags** | `78c24f33...webp` | 1 kartu dokumen/invoice di tengah + 2–3 *floating white tags* berikon **Laras AI Dot-Matrix** menumpuk rapi di tepi + 1 *anchor pill* di bawah-tengah. | Ekstraksi invoice AI, isolasi *Private Workspace*, peringatan risiko AI publik. |
| **E. Multi-Stage AI Micro-Motion** | `f16562a5...webm` | Sekuens animasi 3–4 fase di posisi panggung tetap: Input kartu → *Laras AI Dot-Matrix* memindai → Transisi *status pill* → Hasil akhir rapi (tahan 2s lalu loop). | Video pendek `.webm`/`.mp4`, *product showcase*, *How It Works*. |

---

## 6. Prompt Templates untuk Agen Generator Gambar (Image Agents)

Agen pembuat gambar dapat langsung menggunakan struktur prompt bahasa Inggris di bawah ini agar hasil *rendering* stabil dan tajam.

### 6.1 Master Formula (Image Generation)
```text
Minimalist product UI micro-illustration in a clean flat orthographic front-facing view, inspired by modern fintech UI cards (Ramp-style editorial clarity).
Canvas background: warm off-white paper (#F4F3EC) with an ultra-subtle ambient gradient wash of warm bronze (#B15B10 at 10% opacity) on one corner and soft cerulean teal (#3C9FB0 at 10% opacity) on the opposite corner.
Subject: [INSERT ARCHETYPE A/B/C/D + EXACT UI CONTENT & LABELS].
Color schema: pure white floating UI cards (#FFFFFF) with crisp 1px warm borders (#E5E3DA) and soft diffused navy drop shadows; deep navy typography (#0B1F33); muted slate secondary text (#667085); [Emerald trust accents (#14745A on #E9F3EC) OR Warm amber alert accents (#B45309 on #FFF7ED)]; signature 4-stop brand gradient (#B15B10 to #B57E57 to #61908E to #3C9FB0) used sparingly on a 2px top accent hairline and a minimal 7-dot circular AI cluster icon.
Typography: crisp geometric sans-serif (Geist / Inter), aligned tabular numbers for Rupiah currency. High contrast, generous negative space, ultra-clean vector-like UI sharpness, 2x retina clarity.
```

### 6.2 Mandatory Negative Prompt (Image & Video)
```text
Negative prompt: cartoon, clipart, human characters, illustrated avatars, 3D glossy blobs, isometric tilt, skewed perspective, macOS traffic light window dots, dark grey browser bar, generic cobalt blue (#3B82F6), neon purple or pink AI glow, cyberpunk, dark sci-fi, cluttered dashboard, unreadable gibberish text, blurry typography, photorealistic hand or desk, stock photo, watermark.
```

### 6.3 Contoh Prompt Siap Pakai (Archetype D — Invoice Extraction)
```text
Minimalist fintech product UI micro-illustration, flat orthographic front-facing view, aspect ratio 4:3.
Stage: warm off-white paper background (#F4F3EC) with very subtle ambient bronze (#B15B10) and teal (#3C9FB0) corner glow.
Center focal element: a clean white invoice preview card (#FFFFFF, 14px rounded corners, 1px #E5E3DA border, soft diffused shadow) with a thin 2px top accent bar in a bronze-to-teal gradient (#B15B10 -> #B57E57 -> #61908E -> #3C9FB0). Inside the card: header "PT Mitra Logistik", subtitle "November Billing", and bold deep-navy amount "Rp 18.500.000" above clean minimal skeleton lines.
Overlapping the card edges: two crisp floating white tag pills (#FFFFFF, soft shadow) each featuring a small 7-dot circular AI icon in bronze-to-teal gradient — top-left pill reads "Office Rent", middle-right pill reads "Auto-coded".
Bottom-center overlapping anchor pill: dark atmospheric navy-teal gradient (#151E2C with subtle #3F5F68 sheen) reading "Ready for Approval" with a small sage-mint (#8FD6B4) checkmark icon.
Crisp geometric sans-serif typography, generous whitespace, ultra-clean UI precision.
```

---

## 7. Storyboard & Spesifikasi untuk Agen Generator Video / Motion

Gunakan spesifikasi ini saat menghasilkan aset video (`.webm` / `.mp4`) atau animasi motion (After Effects / Rive / Remotion / Framer Motion) mengikuti **Archetype E** (`Interactive reference/f16562a5...webm`).

### 7.1 Technical Output Specs
- **Format:** `.webm` (VP9, target `< 400 KB`) + fallback `.mp4` (H.264)
- **Resolusi & Rasio:** `960×720` atau `1200×900` (`4:3`) untuk kartu fitur; `1280×800` (`16:10`) untuk *wide showcase*
- **Frame Rate:** `60 fps` (minimal `30 fps`), *seamless loop*
- **Durasi Ideal:** `8–12 detik` per siklus penuh
- **Kurva Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (cepat di awal, mendarat sangat lembut tanpa *bounce* berlebihan)
- **Kamera:** **100% statis (locked orthographic 2D)**. Tidak ada *camera shake*, *zoom* dramatis, atau rotasi 3D.

### 7.2 Standard 4-Beat Sequence (10-Second Loop Blueprint)
1. **Beat 1 (0.0s – 2.2s) — Raw Input:** Kartu transaksi / dokumen bersih muncul di tengah panggung `#F4F3EC` (fade + vertical rise `12px`, `0.55s`). Contoh: `Invoice-sewa-November.pdf · Rp 18.500.000`.
2. **Beat 2 (2.2s – 4.8s) — AI Processing:** Ikon **Laras AI Dot-Matrix** (7 titik bergradien `#B15B10 → #3C9FB0`) muncul dan berputar/berdenyut halus di sisi dokumen atau di dalam baris status (`Comparing with October rent...`).
3. **Beat 3 (4.8s – 7.8s) — Verified Insight & Action:** Kartu bertransisi halus (*zero layout shift*) menampilkan hasil kerja Laras: *pill* status berubah menjadi Emerald Trust (`Matched` / `Memo draft ready`) atau Amber Flag (`+Rp 1.500.000 vs October`) dengan tipografi tajam.
4. **Beat 4 (7.8s – 10.0s) — Reading Hold & Seamless Reset:** Tahan tampilan hasil akhir selama minimal `2.0 detik` agar penonton sempat membaca, lalu *cross-fade* halus kembali ke Beat 1.

### 7.3 Prompt Template untuk Video Generation Agent
```text
Clean 2D flat UI motion graphics animation, locked front-facing orthographic camera, 60fps, seamless 10-second loop on a warm off-white paper canvas (#F4F3EC) with subtle warm bronze (#B15B10) and soft teal (#3C9FB0) corner ambient wash.
[0s-2s]: A crisp white floating UI card (#FFFFFF, 14px radius, subtle navy shadow) displays an expense invoice "Office Rent" and "Rp 18.500.000" in sharp deep navy (#0B1F33) geometric sans-serif typography.
[2s-5s]: A minimal 7-dot circular AI icon in bronze-to-teal gradient (#B15B10 to #3C9FB0) gently pulses as a soft status row animates "Checking October history...".
[5s-8s]: Smooth ease-out transition reveals a crisp emerald trust pill (#E9F3EC background, #0D5240 text) reading "Memo draft ready" alongside an amber flag note "+Rp 1.500.000 vs Oct".
[8s-10s]: Hold steady for reading, then softly cross-fade back to the initial card.
Zero camera movement, zero 3D perspective, zero morphing or garbled text, ultra-clean fintech UI motion design.
```

---

## 8. Data & Copywriting Rules (EN / ID)

Agar aset selalu terasa autentik dengan pasar Laras:
- **Format Mata Uang:** Gunakan `Rp` dengan titik pemisah ribuan (`Rp 85.000`, `Rp 1.420.000`, `Rp 12.500.000`, `Rp 18.500.000`).
- **Nama Entitas Realistis:** `PT Sumber Kertas`, `PT Mitra Logistik`, `Sewa Kantor / Office Rent`, `Parkir & Tol / Parking & Toll`, `Ibu Ratna`, `Pak Budi`.
- **Panjang Label:**
  - Judul kartu: maks `3–4 kata`
  - Status pill / floating tag: maks `2–3 kata` (`Needs review`, `Auto-coded`, `Data at risk`, `Memo siap`)
- **Kontras Bahasa:** Jangan mencampur bahasa Indonesia dan Inggris dalam satu label pill yang sama kecuali istilah standar bisnis (`Invoice`, `PPN 11%`, `Audit Log`).

---

## 9. Pre-Delivery Self-Audit Checklist (Untuk Agen)

Sebelum menyerahkan aset gambar, video, atau kode kepada pengguna, agen wajib memverifikasi 8 poin ini:
1. [ ] Latar belakang menggunakan *Warm Paper* `#F4F3EC` (atau *Dark Atmospheric* `#151E2C` untuk kartu eksekutif), bukan putih polos tanpa batas atau abu-abu dingin.
2. [ ] Tidak ada warna biru generik (`#3B82F6`), ungu neon, *macOS window dots*, atau elemen kartun/avatar.
3. [ ] Gradien resmi Laras (`#B15B10 → #B57E57 → #61908E → #3C9FB0`) hadir secara terukur di momen AI / aksen tanpa mengganggu keterbacaan teks.
4. [ ] Mengikuti tepat 1 dari 5 *Composition Archetypes* (Bagian 5).
5. [ ] Semua *status pill* memiliki kombinasi **ikon + teks** dengan palet Emerald Trust / Warm Amber / Neutral yang benar.
6. [ ] Seluruh teks tajam, terbaca jelas, realistis, dan bebas typo atau teks acak.
7. [ ] Untuk video/motion: kamera statis 2D, transisi halus *ease-out*, dan memiliki jeda baca minimal `2 detik` di state akhir.
8. [ ] Penulisan nama brand di dalam UI konsisten menggunakan **`Laras`** (bukan `Laras AI`).
