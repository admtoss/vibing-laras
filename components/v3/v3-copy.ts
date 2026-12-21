import type { ChatLang } from "@/components/ui/chat-simulation";

export type LangV3 = ChatLang;

export const APP_LOGIN_URL = "https://app.laras.ai/login";
export const STORE_URL_APPLE = "https://www.apple.com/app-store/";
export const STORE_URL_PLAY = "https://play.google.com/store";
export const SUPPORT_EMAIL = "info@laras.id";
export const SUPPORT_EMAIL_HREF = "mailto:info@laras.id";
export const WHATSAPP_DISPLAY = "+62 823 2010 2573";
export const WHATSAPP_URL = "https://wa.me/6282320102573";
export const DEMO_MAILTO =
  "mailto:info@laras.id?subject=Schedule%20a%20Demo%20%E2%80%94%20Laras.ai";

export const HERO_BG_V3 = "#151e2c";
export const HERO_COLORS_V3 = ["#9c7c50", "#3f5f68", "#54472f", "#1d2a3c"];

export type ProblemCardV3 = {
  tag: string;
  title: string;
  desc: string;
};

export type BridgeSegmentV3 = {
  text: string;
  bold: boolean;
};

export type MeetLarasCardV3 = {
  id: number;
  title: string;
  desc: string;
};

export type ComparisonRowV3 = {
  chatbot: string;
  laras: string;
};

export type ServiceCardV3 = {
  id: "expenses" | "payables";
  stepLabel: string;
  badge: string;
  title: string;
  desc: string;
  leftHeader: string;
  rightHeader: string;
  rows: { problem: string; laras: string }[];
};

export type HowItWorksStepV3 = {
  num: string;
  title: string;
  body: string;
};

export const MEET_LARAS_HOMEPAGE_IDS = [1, 2, 3, 4, 7, 8] as const;

export const COPY_V3: Record<
  LangV3,
  {
    nav: {
      meetLaras: string;
      services: string;
      servicesItems: { anchor: string; label: string; desc: string }[];
      security: string;
      technology: string;
      login: string;
      primary: string;
    };
    hero: {
      eyebrow: string;
      h1Prefix: string;
      h1Accent: string;
      sub: string;
      primary: string;
      secondary: string;
      microCopy: string;
      capabilityStrip: {
        availableLabel: string;
        availableValue: string;
        soonLabel: string;
        soonValue: string;
      };
    };
    problem: {
      eyebrow: string;
      h2: string;
      sub: string;
      cards: ProblemCardV3[];
    };
    bridge: {
      segments: BridgeSegmentV3[];
    };
    meetLaras: {
      eyebrow: string;
      h2: string;
      sub: string;
      pageSub: string;
      closing: string;
      actionLink: string;
      cards: MeetLarasCardV3[];
      pageBottomCta: {
        h2: string;
        sub: string;
        primary: string;
        secondary: string;
      };
    };
    comparison: {
      h2: string;
      sub: string;
      leftHeader: string;
      rightHeader: string;
      rows: ComparisonRowV3[];
    };
    services: {
      eyebrow: string;
      h2: string;
      sub: string;
      cards: ServiceCardV3[];
      trustCallout: string;
      comingSoonStrip: string;
    };
    security: {
      eyebrow: string;
      h2: string;
      sub: string;
      cards: { title: string; body: string }[];
      commitmentLink: string;
    };
    howItWorks: {
      eyebrow: string;
      h2: string;
      sub: string;
      steps: HowItWorksStepV3[];
    };
    finalCta: {
      eyebrow: string;
      h2: string;
      sub: string;
      primary: string;
      secondary: string;
      microCopy: string;
      orDownload: string;
    };
    footer: {
      aboutBlurb: string;
      cols: {
        h: string;
        items: { label: string; href: string; external?: boolean }[];
      }[];
      copyright: string;
    };
  }
> = {
  en: {
    nav: {
      meetLaras: "Meet Laras",
      services: "Services",
      servicesItems: [
        {
          anchor: "#expenses",
          label: "Expenses",
          desc: "Reimbursements, cash advances & daily spending",
        },
        {
          anchor: "#payables",
          label: "Payables",
          desc: "Supplier invoices, rent & recurring bills",
        },
      ],
      security: "Security",
      technology: "Technology",
      login: "Log In",
      primary: "Talk to Laras",
    },
    hero: {
      eyebrow: "Your company's operations assistant",
      h1Prefix: "Hand it to Laras.",
      h1Accent: "Consider it done.",
      sub: "Laras is an AI operations assistant for your company. Hand her the work and she finishes it, checks it, and brings you only the decisions, reminding and alerting you before a problem reaches you.",
      primary: "Talk to Laras now",
      secondary: "Schedule a Demo",
      microCopy: "70 free tasks · No expiry · No credit card",
      capabilityStrip: {
        availableLabel: "Available now:",
        availableValue: "Finance (Expenses & Payables)",
        soonLabel: "Coming soon:",
        soonValue: "HR, Legal & IT",
      },
    },
    problem: {
      eyebrow: "The problem",
      h2: "Most tools still leave the work with your team",
      sub: "Between manual checks, rigid apps, and public chatbots, someone on your team still ends up chasing receipts, retyping invoices, and catching mistakes too late.",
      cards: [
        {
          tag: "The software trap",
          title: "Software gives you a form, not finished work",
          desc: "Buying an expense or approval app still means staff fill in forms, Finance retypes into Excel, and someone chases approvals on WhatsApp.",
        },
        {
          tag: "Manual checks fail",
          title: "Mistakes and late bills slip through",
          desc: "Vendor prices creep up, the same receipt gets claimed twice, and due dates get missed. By month-end, the money has already left the bank.",
        },
        {
          tag: "Chatbots fall short",
          title: "Public AI replies fast, then stops",
          desc: "Pasting company invoices into public AI chats puts financial data at risk. They forget your rules, guess when unsure, and never follow through.",
        },
      ],
    },
    bridge: {
      segments: [
        { text: "Not software. A service.", bold: true },
        {
          text: "Software gives you a tool and leaves the work with you. Laras does the work.",
          bold: false,
        },
      ],
    },
    meetLaras: {
      eyebrow: "Meet Laras",
      h2: "She works like your most senior consultant.",
      sub: "A good consultant does not hand you a form, and she does not wait to be chased. She takes the work, thinks about it, checks it, and comes back with it done, then keeps watch before something goes wrong.",
      pageSub:
        "A good consultant does not hand you a form, and she does not wait to be chased. She takes the work, thinks about it, checks it, and comes back with it done. Then she keeps watch: she reminds you what is due, tells you what changed, and warns you before something goes wrong. That is how Laras works, for everyone in your company, every day.",
      closing: "Laras spoils the people she works for. That is the point.",
      actionLink: "See all 9 ways Laras works",
      cards: [
        {
          id: 1,
          title: "She remembers everything",
          desc: "Your vendors, your past payments, your approval flow. You never explain something twice.",
        },
        {
          id: 2,
          title: "She checks her own work twice",
          desc: "Totals are added again and every document is compared with your history before it reaches you.",
        },
        {
          id: 3,
          title: "She gives analysis, not just data",
          desc: '“This rent is Rp 1,500,000 higher than October” is more useful than a table.',
        },
        {
          id: 4,
          title: "She reconciles afterwards",
          desc: "When the payment slip comes back, she matches it to what was approved and reports any difference.",
        },
        {
          id: 5,
          title: "She keeps a log of everything",
          desc: "Who asked, who approved, what changed and when. Nothing she does is invisible.",
        },
        {
          id: 6,
          title: "She asks. You never fill in a form",
          desc: "She explains what she could not read, then asks one clear question.",
        },
        {
          id: 7,
          title: "She does not wait to be asked",
          desc: "She reminds approvers, tells you what is overdue, and alerts you when something looks wrong.",
        },
        {
          id: 8,
          title: "She learns how you like things done",
          desc: "When she notices a pattern, she asks whether to do it that way next time.",
        },
        {
          id: 9,
          title: "She knows where her job ends",
          desc: "She prepares. Your people decide. She never approves and never pays.",
        },
      ],
      pageBottomCta: {
        h2: "The simplest test is one real receipt.",
        sub: "70 free tasks · No expiry · No credit card",
        primary: "Talk to Laras now",
        secondary: "Back to Homepage",
      },
    },
    comparison: {
      h2: "Chatbots answer. Laras finishes the job.",
      sub: "You have met the chatbot that replies fast and solves nothing. Laras is a different kind of thing.",
      leftHeader: "A chatbot",
      rightHeader: "Laras",
      rows: [
        {
          chatbot: "Answers your question",
          laras: "Hands you the finished work",
        },
        {
          chatbot: "Waits for you to ask",
          laras: "Reminds, notifies and alerts you first",
        },
        {
          chatbot: "Forgets you every time",
          laras: "Remembers your company",
        },
        {
          chatbot: "Guesses when unsure",
          laras: "Says what she is unsure of, then asks",
        },
        {
          chatbot: "Gives a general reply",
          laras: "Gives the figure, the date and her reasoning",
        },
        {
          chatbot: "Stands between you and a person",
          laras: "Brings every decision to a named person",
        },
      ],
    },
    services: {
      eyebrow: "Services · Finance available now",
      h2: "Expenses and supplier bills, handled.",
      sub: "Send receipts, invoices, or payment requests in chat. Laras drafts, checks, and tracks everything before money leaves your bank.",
      cards: [
        {
          id: "expenses",
          stepLabel: "Expenses",
          badge: "FINANCE · AVAILABLE NOW",
          title: "Expenses, handled.",
          desc: "Reimbursements, cash advances and everyday company spending. Your staff send the receipt or invoice. Laras does the rest.",
          leftHeader: "The problem today",
          rightHeader: "What Laras does",
          rows: [
            {
              problem: "Receipts sit in pockets until they fade or get lost",
              laras:
                "She takes the receipt or invoice the moment it is sent, as a photo or a PDF, and keeps it",
            },
            {
              problem: "Staff type a memo in Word for every claim",
              laras: "She writes the memo herself, in your company's own format",
            },
            {
              problem: "Approvals are chased on WhatsApp",
              laras:
                "She takes each memo to the right approvers, level by level, and reminds them",
            },
            {
              problem: "The same receipt is claimed twice and nobody notices",
              laras:
                "She checks every receipt against every earlier one, so no duplicate gets through",
            },
            {
              problem:
                "A claim breaks the budget or the policy, and it is found at month-end",
              laras:
                "She checks every claim against your company's budget and policy before an approver sees it",
            },
            {
              problem:
                "Finance retypes everything into Excel, and you see it a month late",
              laras:
                'She keeps the record as she goes and answers "how much did we spend?" at any time',
            },
          ],
        },
        {
          id: "payables",
          stepLabel: "Payables",
          badge: "FINANCE · AVAILABLE NOW",
          title: "Payables, handled.",
          desc: "Supplier invoices, rent, subscriptions and every bill your company pays. Forward the invoice. Laras checks it before you pay it.",
          leftHeader: "The problem today",
          rightHeader: "What Laras does",
          rows: [
            {
              problem:
                "Invoices arrive by email, WhatsApp and paper, and someone types them in",
              laras:
                "She reads every invoice down to the line item, in Rupiah or foreign currency",
            },
            {
              problem: "A supplier's price goes up and nobody notices",
              laras:
                "She compares each line with what you paid that supplier before, and shows the difference",
            },
            {
              problem: "The same bill is paid twice",
              laras:
                "She flags a charge that has already been submitted, before it is approved",
            },
            {
              problem:
                "Approvers sign because they cannot tell what they are signing",
              laras:
                "She puts a short risk summary on every memo, with her reasoning",
            },
            {
              problem: '"Has this been paid?" is asked every week',
              laras:
                "She keeps the payment status of every bill and matches the payment slip when it comes back",
            },
            {
              problem: "Bills are paid late because nobody watched the due date",
              laras:
                "She watches the due dates and alerts you before a bill is late",
            },
          ],
        },
      ],
      trustCallout:
        "Your money never moves through Laras. Your finance team pays from your own bank, as it does today.",
      comingSoonStrip: "Coming soon: HR · Legal · IT",
    },
    security: {
      eyebrow: "Security & privacy",
      h2: "Your data is yours. Protecting it comes first.",
      sub: "You hand Laras your company's receipts, invoices and payments. We treat that as a matter of trust, and security is our first priority.",
      cards: [
        {
          title: "It belongs to you",
          body: "Everything you and your company give Laras stays yours.",
        },
        {
          title: "Never sold, never shared",
          body: "We do not sell your data and we do not pass it to anyone else.",
        },
        {
          title: "Masked before any AI model reads it",
          body: "Laras can convert sensitive details before they reach a language model.",
        },
      ],
      commitmentLink: "Read our security and privacy commitment",
    },
    howItWorks: {
      eyebrow: "How it works",
      h2: "Hand it over in chat. Consider it done in 4 steps.",
      sub: "She prepares, checks, and follows up. Your people only confirm and decide.",
      steps: [
        {
          num: "01",
          title: "Send the receipt or invoice",
          body: "Forward a photo, PDF, or chat in English or Indonesian. She reads every line item, vendor, tax, and total right away, with no forms to fill in.",
        },
        {
          num: "02",
          title: "She checks it twice and drafts the memo",
          body: "She writes the memo in your company's own format and compares every line against your history, flagging price hikes, duplicates, or policy issues before anything is saved.",
        },
        {
          num: "03",
          title: "Your people approve on their phone",
          body: "She routes the memo to the right approvers level by level with a short risk summary and neutral reminders. Approvers sign off on mobile with biometric 2FA. Laras never approves and never pays.",
        },
        {
          num: "04",
          title: "Matched, filed, and ready anytime",
          body: "When the payment slip comes back, she matches it to what was approved and files every receipt neatly by month. Ask her in chat anytime for a PDF or Excel summary.",
        },
      ],
    },
    finalCta: {
      eyebrow: "Your free trial starts with a conversation",
      h2: "Talk to Laras now.",
      sub: "Say hello, send her one receipt or invoice, and watch her finish the job. Laras prepares. Your people decide.",
      primary: "Talk to Laras now",
      secondary: "Schedule a Demo",
      microCopy: "70 free tasks · No expiry · No credit card",
      orDownload: "Or download the mobile app",
    },
    footer: {
      aboutBlurb:
        "Laras.ai is an AI operations assistant service that helps teams delegate daily operations without learning new software.",
      cols: [
        {
          h: "Services",
          items: [
            { label: "Expenses", href: "/#expenses" },
            { label: "Payables", href: "/#payables" },
            { label: "HR, Legal & IT (Coming Soon)", href: "/#services" },
          ],
        },
        {
          h: "Product",
          items: [
            { label: "Meet Laras", href: "/meet-laras" },
            { label: "Security & Privacy", href: "/#security" },
            { label: "Technology", href: "/technology" },
            { label: "How It Works", href: "/#how-it-works" },
          ],
        },
        {
          h: "Company",
          items: [
            { label: "Schedule a Demo", href: DEMO_MAILTO },
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms of Service", href: "/terms" },
          ],
        },
      ],
      copyright: "Copyright 2026 Laras.ai. All rights reserved.",
    },
  },
  id: {
    nav: {
      meetLaras: "Kenali Laras",
      services: "Layanan",
      servicesItems: [
        {
          anchor: "#expenses",
          label: "Expenses",
          desc: "Reimbursement, kasbon & belanja operasional harian",
        },
        {
          anchor: "#payables",
          label: "Payables",
          desc: "Invoice supplier, sewa kantor & tagihan rutin",
        },
      ],
      security: "Keamanan",
      technology: "Teknologi",
      login: "Masuk",
      primary: "Bicara dengan Laras",
    },
    hero: {
      eyebrow: "Asisten operasional perusahaan Anda",
      h1Prefix: "Serahkan ke Laras.",
      h1Accent: "Anggap saja beres.",
      sub: "Laras adalah asisten AI operasional untuk perusahaan Anda. Berikan pekerjaannya. Laras menyelesaikan, mengecek ulang, dan hanya membawa keputusan ke Anda, lengkap dengan pengingat sebelum masalah terjadi.",
      primary: "Bicara dengan Laras",
      secondary: "Jadwalkan Demo",
      microCopy: "70 task gratis · Tanpa batas waktu · Tanpa kartu kredit",
      capabilityStrip: {
        availableLabel: "Tersedia sekarang:",
        availableValue: "Finance (Expenses & Payables)",
        soonLabel: "Segera hadir:",
        soonValue: "HR, Legal & IT",
      },
    },
    problem: {
      eyebrow: "Masalahnya",
      h2: "Sebagian besar alat kerja tetap meninggalkan pekerjaannya di tim Anda",
      sub: "Di antara pengecekan manual, aplikasi yang kaku, dan chatbot publik, tim Anda tetap harus mengejar nota, mengetik ulang invoice, dan baru sadar saat salah bayar sudah terjadi.",
      cards: [
        {
          tag: "Jebakan software",
          title: "Aplikasi memberi form, bukan pekerjaan beres",
          desc: "Membeli aplikasi approval tetap membuat staf mengisi form, Finance mengetik ulang ke Excel, dan tim harus menagih persetujuan di WhatsApp.",
        },
        {
          tag: "Cek manual rawan lolos",
          title: "Salah bayar dan telat bayar mudah terlewat",
          desc: "Harga vendor naik diam-diam, nota yang sama diklaim dua kali, dan jatuh tempo terlewat. Saat baru ketahuan akhir bulan, uang sudah keluar dari rekening.",
        },
        {
          tag: "Chatbot tak tuntas",
          title: "AI publik cepat membalas, lalu berhenti",
          desc: "Memasukkan invoice ke chat AI publik berisiko membocorkan data keuangan. Mereka lupa aturan kantor Anda, menebak saat ragu, dan tak pernah menuntaskan prosesnya.",
        },
      ],
    },
    bridge: {
      segments: [
        { text: "Bukan sekadar software. Ini layanan asisten.", bold: true },
        {
          text: "Software memberi Anda alat, tapi pekerjaannya tetap Anda yang kerjakan. Laras membereskannya untuk Anda.",
          bold: false,
        },
      ],
    },
    meetLaras: {
      eyebrow: "Kenali Laras",
      h2: "Bekerja layaknya konsultan paling senior di tim Anda.",
      sub: "Konsultan yang andal tidak menyodorkan form kosong dan tidak menunggu dikejar. Ia menerima pekerjaan, memikirkannya, mengecek ulang, lalu kembali dengan hasil siap putus, dan terus berjaga sebelum masalah terjadi.",
      pageSub:
        "Konsultan yang andal tidak menyodorkan form kosong dan tidak menunggu dikejar. Ia menerima pekerjaan, memikirkannya, mengecek ulang, lalu kembali dengan hasil siap putus. Setelah itu ia terus berjaga: mengingatkan jatuh tempo, memberi tahu perubahan, dan memperingatkan sebelum masalah terjadi. Begitulah cara Laras bekerja untuk seluruh tim Anda, setiap hari.",
      closing:
        "Laras memanjakan tim yang bekerja dengannya. Memang itu tujuannya.",
      actionLink: "Lihat 9 cara kerja Laras selengkapnya",
      cards: [
        {
          id: 1,
          title: "Mengingat semuanya",
          desc: "Vendor Anda, riwayat pembayaran, hingga alur persetujuan. Anda tak perlu menjelaskan dua kali.",
        },
        {
          id: 2,
          title: "Mengecek pekerjaannya dua kali",
          desc: "Total dihitung ulang dan setiap dokumen dibandingkan dengan riwayat perusahaan sebelum sampai ke Anda.",
        },
        {
          id: 3,
          title: "Memberi analisa, bukan sekadar data",
          desc: '“Sewa bulan ini naik Rp 1.500.000 dibanding Oktober” jauh lebih berguna daripada tabel mentah.',
        },
        {
          id: 4,
          title: "Mencocokkan bukti bayar setelahnya",
          desc: "Saat bukti transfer kembali, Laras mencocokkannya dengan nilai yang disetujui dan melaporkan jika ada selisih.",
        },
        {
          id: 5,
          title: "Mencatat semua riwayat",
          desc: "Siapa yang mengajukan, siapa yang menyetujui, apa yang berubah, dan kapan. Semuanya transparan.",
        },
        {
          id: 6,
          title: "Bertanya singkat, tanpa isi form",
          desc: "Jika ada bagian nota yang buram atau kurang, Laras menjelaskan lalu mengajukan satu pertanyaan jelas.",
        },
        {
          id: 7,
          title: "Tidak menunggu diminta",
          desc: "Laras mengingatkan approver, melaporkan tagihan jatuh tempo, dan memberi peringatan saat ada kejanggalan.",
        },
        {
          id: 8,
          title: "Belajar cara kerja tim Anda",
          desc: "Saat melihat pola berulang, Laras bertanya apakah cara tersebut ingin dijadikan standar berikutnya.",
        },
        {
          id: 9,
          title: "Tahu batas tugasnya",
          desc: "Laras menyiapkan semuanya. Tim Anda yang memutuskan. Ia tidak pernah menyetujui dan tidak pernah membayar.",
        },
      ],
      pageBottomCta: {
        h2: "Cara termudah mengujinya adalah lewat satu nota asli.",
        sub: "70 task gratis · Tanpa batas waktu · Tanpa kartu kredit",
        primary: "Bicara dengan Laras",
        secondary: "Kembali ke Beranda",
      },
    },
    comparison: {
      h2: "Chatbot sekadar menjawab. Laras menuntaskan pekerjaan.",
      sub: "Anda pasti pernah bertemu chatbot yang membalas cepat tapi tak menyelesaikan apa pun. Laras bekerja dengan cara yang berbeda.",
      leftHeader: "Chatbot biasa",
      rightHeader: "Laras",
      rows: [
        {
          chatbot: "Sekadar menjawab pertanyaan",
          laras: "Menyerahkan hasil kerja yang sudah beres",
        },
        {
          chatbot: "Menunggu Anda bertanya dulu",
          laras: "Mengingatkan, memberi kabar, dan memperingatkan lebih awal",
        },
        {
          chatbot: "Selalu lupa konteks sebelumnya",
          laras: "Mengingat aturan dan riwayat perusahaan Anda",
        },
        {
          chatbot: "Menebak saat ragu",
          laras: "Menjelaskan bagian yang diragukan, lalu bertanya",
        },
        {
          chatbot: "Memberi jawaban umum",
          laras: "Memberi angka, tanggal, dan alasan analisanya",
        },
        {
          chatbot: "Menghalangi Anda dari orang yang tepat",
          laras: "Membawa setiap keputusan ke penanggung jawab yang jelas",
        },
      ],
    },
    services: {
      eyebrow: "Layanan · Finance tersedia sekarang",
      h2: "Pengeluaran harian dan tagihan vendor, semua beres.",
      sub: "Kirim struk, invoice, atau pengajuan lewat chat. Laras menyusun, mengecek, dan memantau semuanya sebelum uang keluar dari rekening.",
      cards: [
        {
          id: "expenses",
          stepLabel: "Pengeluaran",
          badge: "FINANCE · TERSEDIA SEKARANG",
          title: "Pengeluaran Harian (Expenses)",
          desc: "Reimbursement, kasbon, dan belanja operasional harian. Staf cukup kirim nota atau invoice, dan Laras membereskan sisanya.",
          leftHeader: "Masalah hari ini",
          rightHeader: "Yang dilakukan Laras",
          rows: [
            {
              problem: "Struk tertinggal di saku sampai pudar atau hilang",
              laras: "Menyimpan foto atau PDF nota seketika saat dikirim",
            },
            {
              problem: "Staf harus mengetik memo di Word untuk tiap klaim",
              laras: "Menyusun memo otomatis sesuai format perusahaan Anda",
            },
            {
              problem: "Persetujuan harus dikejar manual di WhatsApp",
              laras:
                "Mengirim memo ke approver berjenjang dan mengingatkan mereka",
            },
            {
              problem: "Nota yang sama diklaim dua kali tanpa ketahuan",
              laras:
                "Mengecek setiap nota terhadap riwayat agar bebas duplikat",
            },
            {
              problem:
                "Klaim melanggar budget/kebijakan baru ketahuan akhir bulan",
              laras:
                "Memeriksa budget dan aturan perusahaan sebelum dilihat approver",
            },
            {
              problem:
                "Finance mengetik ulang ke Excel dan laporan telat sebulan",
              laras:
                'Mencatat otomatis dan siap menjawab "total pengeluaran" kapan saja',
            },
          ],
        },
        {
          id: "payables",
          stepLabel: "Tagihan Vendor",
          badge: "FINANCE · TERSEDIA SEKARANG",
          title: "Tagihan Vendor (Payables)",
          desc: "Invoice supplier, sewa kantor, langganan, dan seluruh tagihan rutin perusahaan. Teruskan invoicenya, Laras cek sebelum dibayar.",
          leftHeader: "Masalah hari ini",
          rightHeader: "Yang dilakukan Laras",
          rows: [
            {
              problem:
                "Invoice datang lewat email, WA, dan kertas lalu diketik manual",
              laras:
                "Membaca detail setiap baris invoice dalam Rupiah maupun valuta asing",
            },
            {
              problem: "Harga supplier naik diam-diam tanpa ada yang sadar",
              laras:
                "Membandingkan tiap item dengan pembayaran sebelumnya dan menampilkan selisihnya",
            },
            {
              problem: "Tagihan yang sama terbayar dua kali",
              laras:
                "Menandai tagihan yang sudah pernah diajukan sebelum disetujui",
            },
            {
              problem: "Approver tanda tangan tanpa tahu konteks risikonya",
              laras:
                "Menyertakan ringkasan risiko dan alasan di setiap memo",
            },
            {
              problem: 'Pertanyaan "ini sudah dibayar belum?" muncul tiap minggu',
              laras:
                "Melacak status bayar tiap tagihan dan mencocokkan bukti transfernya",
            },
            {
              problem: "Tagihan telat dibayar karena tanggal jatuh tempo terlewat",
              laras:
                "Memantau jatuh tempo dan mengingatkan sebelum terlambat",
            },
          ],
        },
      ],
      trustCallout:
        "Uang Anda tidak pernah lewat Laras. Tim finance tetap membayar langsung dari rekening bank perusahaan Anda, seperti hari ini.",
      comingSoonStrip: "Segera hadir: HR · Legal · IT",
    },
    security: {
      eyebrow: "Keamanan & privasi",
      h2: "Data Anda milik Anda. Melindunginya adalah prioritas utama.",
      sub: "Anda memercayakan nota, invoice, dan data pembayaran perusahaan kepada Laras. Keamanan dan privasi menjadi dasar dari setiap proses kami.",
      cards: [
        {
          title: "Sepenuhnya milik Anda",
          body: "Semua yang Anda dan perusahaan berikan kepada Laras tetap milik Anda.",
        },
        {
          title: "Tidak pernah dijual, tidak pernah dibagikan",
          body: "Kami tidak menjual data Anda dan tidak meneruskannya kepada pihak lain.",
        },
        {
          title: "Disamarkan sebelum dibaca model AI",
          body: "Laras dapat menyamarkan detail sensitif sebelum mencapai model bahasa AI.",
        },
      ],
      commitmentLink: "Baca komitmen keamanan dan privasi kami",
    },
    howItWorks: {
      eyebrow: "Cara kerja",
      h2: "Kirim lewat chat. Beres dalam 4 langkah.",
      sub: "Laras menyiapkan, mengecek, dan menindaklanjuti. Tim Anda cukup konfirmasi dan memutuskan.",
      steps: [
        {
          num: "01",
          title: "Kirim nota atau invoice",
          body: "Teruskan foto struk, PDF, atau chat dalam bahasa Indonesia maupun Inggris. Laras langsung membaca tiap item, vendor, pajak, dan totalnya, tanpa perlu mengisi form.",
        },
        {
          num: "02",
          title: "Dicek ulang dan disusun jadi memo",
          body: "Laras menyusun memo sesuai format perusahaan Anda lalu membandingkan tiap angka dengan riwayat sebelumnya, menandai kenaikan harga, duplikat, atau selisih kebijakan sebelum disimpan.",
        },
        {
          num: "03",
          title: "Tim Anda menyetujui lewat HP",
          body: "Laras meneruskan memo ke approver berjenjang lengkap dengan ringkasan risiko dan pengingat netral. Approver tinggal setujui di HP dengan biometrik 2FA. Laras tidak pernah menyetujui dan tidak pernah membayar.",
        },
        {
          num: "04",
          title: "Dicocokkan, diarsipkan, dan siap kapan saja",
          body: "Saat bukti transfer kembali, Laras mencocokkannya dengan nilai yang disetujui dan mengarsipkan setiap nota rapi per bulan. Cukup tanya di chat kapan saja untuk ringkasan PDF atau Excel.",
        },
      ],
    },
    finalCta: {
      eyebrow: "Coba gratis dimulai dari satu percakapan",
      h2: "Bicara dengan Laras sekarang.",
      sub: "Sapa Laras, kirim satu foto nota atau invoice, dan lihat ia membereskannya. Laras menyiapkan, tim Anda yang memutuskan.",
      primary: "Bicara dengan Laras",
      secondary: "Jadwalkan Demo",
      microCopy: "70 task gratis · Tanpa batas waktu · Tanpa kartu kredit",
      orDownload: "Atau unduh aplikasi mobile",
    },
    footer: {
      aboutBlurb:
        "Laras.ai adalah layanan asisten AI operasional untuk perusahaan yang membantu tim mendelegasikan pekerjaan harian tanpa perlu belajar software baru.",
      cols: [
        {
          h: "Layanan",
          items: [
            { label: "Pengeluaran Harian (Expenses)", href: "/#expenses" },
            { label: "Tagihan Vendor (Payables)", href: "/#payables" },
            { label: "HR, Legal & IT (Segera Hadir)", href: "/#services" },
          ],
        },
        {
          h: "Produk",
          items: [
            { label: "Kenali Laras", href: "/meet-laras" },
            { label: "Keamanan & Privasi", href: "/#security" },
            { label: "Teknologi", href: "/technology" },
            { label: "Cara Kerja", href: "/#how-it-works" },
          ],
        },
        {
          h: "Perusahaan",
          items: [
            { label: "Jadwalkan Demo", href: DEMO_MAILTO },
            { label: "Kebijakan Privasi", href: "/privacy-policy" },
            { label: "Syarat & Ketentuan", href: "/terms" },
          ],
        },
      ],
      copyright: "Copyright 2026 Laras.ai. All rights reserved.",
    },
  },
};
