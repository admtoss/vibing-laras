"use client";

import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type StoryLang = "en" | "id";

export type LarasServicesStoryProps = {
  lang: StoryLang;
};

export const SCENE_DURATION_FRAMES = 165; // 5.5s per scene at 30fps for soft reveal + generous reading
export const SCENES_PER_TRACK = 6;
export const TRACK_DURATION_FRAMES = SCENE_DURATION_FRAMES * SCENES_PER_TRACK; // 990 frames (33s)
export const STORY_WIDTH = 1080;
export const STORY_HEIGHT = 600;

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

const LARAS_GRADIENT =
  "linear-gradient(135deg, #B15B10 0%, #B57E57 37.5%, #61908E 75%, #3C9FB0 100%)";

const STAGE_BG_WARM =
  "radial-gradient(ellipse 78% 70% at 15% 15%, rgba(177, 91, 16, 0.09) 0%, transparent 62%), radial-gradient(ellipse 74% 68% at 88% 85%, rgba(60, 159, 176, 0.10) 0%, transparent 64%), #F4F3EC";

const STAGE_BG_TRUST =
  "radial-gradient(ellipse 78% 70% at 86% 18%, rgba(60, 159, 176, 0.11) 0%, transparent 62%), radial-gradient(ellipse 72% 66% at 14% 86%, rgba(20, 116, 90, 0.10) 0%, transparent 64%), #F4F3EC";

const FONT_SANS =
  '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO =
  '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, monospace';

type SceneCopy = {
  laras: string;
  highlight: string;
  problem: string;
};

const STORY_LABELS: Record<
  StoryLang,
  {
    replacing: string;
    expenses: SceneCopy[];
    payables: SceneCopy[];
  }
> = {
  en: {
    replacing: "Instead of",
    expenses: [
      {
        laras:
          "She takes the receipt or invoice the moment it is sent, as a photo or a PDF, and keeps it",
        highlight: "the moment it is sent",
        problem: "Receipts sit in pockets until they fade or get lost",
      },
      {
        laras: "She writes the memo herself, in your company's own format",
        highlight: "writes the memo herself",
        problem: "Staff type a memo in Word for every claim",
      },
      {
        laras:
          "She takes each memo to the right approvers, level by level, and reminds them",
        highlight: "right approvers",
        problem: "Approvals are chased on WhatsApp",
      },
      {
        laras:
          "She checks every receipt against every earlier one, so no duplicate gets through",
        highlight: "no duplicate",
        problem: "The same receipt is claimed twice and nobody notices",
      },
      {
        laras:
          "She checks every claim against your company's budget and policy before an approver sees it",
        highlight: "budget and policy",
        problem:
          "A claim breaks the budget or the policy, and it is found at month-end",
      },
      {
        laras:
          'She keeps the record as she goes and answers "how much did we spend?" at any time',
        highlight: '"how much did we spend?"',
        problem:
          "Finance retypes everything into Excel, and you see it a month late",
      },
    ],
    payables: [
      {
        laras:
          "She reads every invoice down to the line item, in Rupiah or foreign currency",
        highlight: "down to the line item",
        problem:
          "Invoices arrive by email, WhatsApp and paper, and someone types them in",
      },
      {
        laras:
          "She compares each line with what you paid that supplier before, and shows the difference",
        highlight: "shows the difference",
        problem: "A supplier's price goes up and nobody notices",
      },
      {
        laras:
          "She flags a charge that has already been submitted, before it is approved",
        highlight: "already been submitted",
        problem: "The same bill is paid twice",
      },
      {
        laras: "She puts a short risk summary on every memo, with her reasoning",
        highlight: "short risk summary",
        problem: "Approvers sign because they cannot tell what they are signing",
      },
      {
        laras:
          "She keeps the payment status of every bill and matches the payment slip when it comes back",
        highlight: "matches the payment slip",
        problem: '"Has this been paid?" is asked every week',
      },
      {
        laras: "She watches the due dates and alerts you before a bill is late",
        highlight: "before a bill is late",
        problem: "Bills are paid late because nobody watched the due date",
      },
    ],
  },
  id: {
    replacing: "Menggantikan",
    expenses: [
      {
        laras: "Menyimpan foto atau PDF nota seketika saat dikirim",
        highlight: "seketika saat dikirim",
        problem: "Struk tertinggal di saku sampai pudar atau hilang",
      },
      {
        laras: "Menyusun memo otomatis sesuai format perusahaan Anda",
        highlight: "memo otomatis",
        problem: "Staf harus mengetik memo di Word untuk tiap klaim",
      },
      {
        laras: "Mengirim memo ke approver berjenjang dan mengingatkan mereka",
        highlight: "approver berjenjang",
        problem: "Persetujuan harus dikejar manual di WhatsApp",
      },
      {
        laras: "Mengecek setiap nota terhadap riwayat agar bebas duplikat",
        highlight: "bebas duplikat",
        problem: "Nota yang sama diklaim dua kali tanpa ketahuan",
      },
      {
        laras: "Memeriksa budget dan aturan perusahaan sebelum dilihat approver",
        highlight: "budget dan aturan",
        problem: "Klaim melanggar budget/kebijakan baru ketahuan akhir bulan",
      },
      {
        laras:
          'Mencatat otomatis dan siap menjawab "total pengeluaran" kapan saja',
        highlight: '"total pengeluaran"',
        problem: "Finance mengetik ulang ke Excel dan laporan telat sebulan",
      },
    ],
    payables: [
      {
        laras:
          "Membaca detail setiap baris invoice dalam Rupiah maupun valuta asing",
        highlight: "setiap baris invoice",
        problem:
          "Invoice datang lewat email, WA, dan kertas lalu diketik manual",
      },
      {
        laras:
          "Membandingkan tiap item dengan pembayaran sebelumnya dan menampilkan selisihnya",
        highlight: "menampilkan selisihnya",
        problem: "Harga supplier naik diam-diam tanpa ada yang sadar",
      },
      {
        laras: "Menandai tagihan yang sudah pernah diajukan sebelum disetujui",
        highlight: "sudah pernah diajukan",
        problem: "Tagihan yang sama terbayar dua kali",
      },
      {
        laras: "Menyertakan ringkasan risiko dan alasan di setiap memo",
        highlight: "ringkasan risiko",
        problem: "Approver tanda tangan tanpa tahu konteks risikonya",
      },
      {
        laras:
          "Melacak status bayar tiap tagihan dan mencocokkan bukti transfernya",
        highlight: "mencocokkan bukti transfernya",
        problem: 'Pertanyaan "ini sudah dibayar belum?" muncul tiap minggu',
      },
      {
        laras: "Memantau jatuh tempo dan mengingatkan sebelum terlambat",
        highlight: "sebelum terlambat",
        problem: "Tagihan telat dibayar karena tanggal jatuh tempo terlewat",
      },
    ],
  },
};

// ── Shared Primitives (100% deterministic, driven by Remotion frame) ─────────

const LarasDots: React.FC<{ size?: number; tone?: "gradient" | "emerald" }> = ({
  size = 24,
  tone = "gradient",
}) => {
  const frame = useCurrentFrame();
  const rot = (frame * 2.2) % 360;
  const gradId = `laras-dots-${tone}`;
  const fill = tone === "emerald" ? "#14745A" : `url(#${gradId})`;
  const dots = [
    { cx: 12, cy: 4.5, r: 1.75 },
    { cx: 18.2, cy: 8.2, r: 1.75 },
    { cx: 18.2, cy: 15.8, r: 1.75 },
    { cx: 12, cy: 19.5, r: 1.75 },
    { cx: 5.8, cy: 15.8, r: 1.75 },
    { cx: 5.8, cy: 8.2, r: 1.75 },
    { cx: 12, cy: 12, r: 1.9 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ rotate: `${rot}deg`, flexShrink: 0 }}
    >
      {tone === "gradient" && (
        <defs>
          <linearGradient
            id={gradId}
            x1="2"
            y1="2"
            x2="22"
            y2="22"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#B15B10" />
            <stop offset="38%" stopColor="#B57E57" />
            <stop offset="75%" stopColor="#61908E" />
            <stop offset="100%" stopColor="#3C9FB0" />
          </linearGradient>
        </defs>
      )}
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={fill} />
      ))}
    </svg>
  );
};

const Pill: React.FC<{
  tone: "trust" | "alert" | "neutral" | "dark";
  children: React.ReactNode;
}> = ({ tone, children }) => {
  const styles: Record<string, React.CSSProperties> = {
    trust: {
      background: "#E9F3EC",
      color: "#0D5240",
      border: "1px solid rgba(20, 116, 90, 0.22)",
    },
    alert: {
      background: "#FFF7ED",
      color: "#9A4A17",
      border: "1px solid #F5D0A9",
    },
    neutral: {
      background: "#F4F3EC",
      color: "#475467",
      border: "1px solid #E5E3DA",
    },
    dark: {
      background: "#0B1F33",
      color: "#FFFFFF",
      border: "1px solid rgba(255,255,255,0.12)",
    },
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        borderRadius: 999,
        padding: "5px 12px",
        fontSize: 13,
        fontWeight: 600,
        whiteSpace: "nowrap",
        ...styles[tone],
      }}
    >
      {children}
    </span>
  );
};

const CheckIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#14745A",
  size = 15,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <circle cx="10" cy="10" r="9" fill={color} />
    <path
      d="M6.2 10.3L8.8 12.8L14 7.4"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AlertIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#B45309",
  size = 15,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <circle cx="10" cy="10" r="9" fill={color} />
    <path
      d="M10 5.8V10.6M10 13.8H10.01"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const HighlightedHeadline: React.FC<{
  text: string;
  keyword: string;
  sweep: number;
}> = ({ text, keyword, sweep }) => {
  const idx = text.indexOf(keyword);
  if (idx === -1) {
    return <span>{text}</span>;
  }

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + keyword.length);
  const after = text.slice(idx + keyword.length);

  return (
    <span>
      {before}
      <span
        style={{
          position: "relative",
          display: "inline-block",
          padding: "0px 7px",
          margin: "0 1px",
          color: "#0D5240",
          zIndex: 0,
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "1px 0px",
            borderRadius: 6,
            background:
              "linear-gradient(90deg, rgba(20, 116, 90, 0.14) 0%, rgba(60, 159, 176, 0.18) 100%)",
            transformOrigin: "left center",
            scale: `${sweep} 1`,
            zIndex: -1,
          }}
        />
        {match}
      </span>
      {after}
    </span>
  );
};

/**
 * Unified SceneShell:
 * - Soft sequential reveal: 1. Point (+ linear keyword highlight) -> 2. Instead of -> 3. Illustration
 * - Tight, cohesive vertical spacing with no checkmark icon on the point.
 */
const SceneShell: React.FC<{
  tone: "warm" | "trust";
  stepNum: number;
  lang: StoryLang;
  copy: SceneCopy;
  children: React.ReactNode;
}> = ({ tone, lang, copy, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 1. Point reveals gently (frames 0 -> 24)
  const pointOpacity = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const pointY = interpolate(frame, [0, 24], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Natural linear left-to-right keyword highlight sweep (frames 16 -> 46)
  const highlightSweep = interpolate(frame, [16, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // 2. "Instead of" reveals gently second (frames 18 -> 40)
  const insteadOpacity = interpolate(frame, [18, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const insteadY = interpolate(frame, [18, 40], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // 3. Illustration reveals gently third (frames 32 -> 58)
  const visualOpacity = interpolate(frame, [32, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const visualY = interpolate(frame, [32, 58], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const visualScale = interpolate(frame, [32, 58], [0.975, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const replacingLabel = STORY_LABELS[lang].replacing;

  return (
    <AbsoluteFill
      style={{
        background: tone === "trust" ? STAGE_BG_TRUST : STAGE_BG_WARM,
        fontFamily: FONT_SANS,
        color: "#0B1F33",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 24,
        padding: "24px 48px 28px",
        opacity: exitOpacity,
      }}
    >
      {/* Top: Sequential Reveal — 1. Point (no check icon, animated highlight), 2. Instead of */}
      <div
        style={{
          width: "100%",
          maxWidth: 820,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            opacity: pointOpacity,
            translate: `0px ${pointY}px`,
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.38,
            letterSpacing: "-0.015em",
            color: "#0B1F33",
          }}
        >
          <HighlightedHeadline
            text={copy.laras}
            keyword={copy.highlight}
            sweep={highlightSweep}
          />
        </div>

        <p
          style={{
            opacity: insteadOpacity,
            translate: `0px ${insteadY}px`,
            margin: "6px 0 0",
            fontFamily: FONT_SANS,
            fontSize: 15,
            fontWeight: 400,
            lineHeight: 1.4,
            color: "#667085",
          }}
        >
          <span>{replacingLabel}:</span> <span>{copy.problem}</span>
        </p>
      </div>

      {/* Bottom: 3. Dominant Micro-Product UI Illustration (tighter spacing) */}
      <div
        style={{
          width: "100%",
          maxWidth: 860,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: visualOpacity,
          translate: `0px ${visualY}px`,
          scale: `${visualScale}`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

const CardSurface: React.FC<{
  children: React.ReactNode;
  width?: number | string;
  gradientTop?: boolean;
  style?: React.CSSProperties;
}> = ({ children, width = "100%", gradientTop = true, style }) => (
  <div
    style={{
      width,
      background: "#FFFFFF",
      borderRadius: 18,
      border: "1px solid #E3E1D8",
      boxShadow:
        "0 20px 44px -16px rgba(11, 31, 51, 0.11), 0 4px 12px rgba(11, 31, 51, 0.04)",
      overflow: "hidden",
      ...style,
    }}
  >
    {gradientTop && (
      <div style={{ height: 4, width: "100%", background: LARAS_GRADIENT }} />
    )}
    {children}
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
// ACT I — EXPENSES (SCENES 01–06)
// ══════════════════════════════════════════════════════════════════════════════

const ExpenseScene01: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const scanY = interpolate(frame, [10, 42], [0, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const savedOpacity = interpolate(frame, [28, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const savedScale = interpolate(frame, [28, 42], [0.93, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const isId = lang === "id";

  return (
    <SceneShell
      tone="warm"
      stepNum={1}
      lang={lang}
      copy={STORY_LABELS[lang].expenses[0]}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 26, width: "100%" }}>
        <CardSurface width={305} gradientTop={false} style={{ position: "relative" }}>
          <div style={{ padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill tone="neutral">{isId ? "Foto Struk · WA" : "Receipt Photo"}</Pill>
              <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#98A2B3" }}>09:42</span>
            </div>
            <div
              style={{
                marginTop: 14,
                padding: 15,
                borderRadius: 12,
                background: "#FAF9F5",
                border: "1px dashed #D6D4CA",
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0B1F33" }}>
                {isId ? "Kopi Kenangan · Klien" : "Client Coffee & Lunch"}
              </div>
              <div style={{ marginTop: 6, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: "#14745A" }}>
                Rp 285.000
              </div>
              <div style={{ marginTop: 6, fontSize: 12, color: "#667085" }}>
                14 Dec 2026 · PPN 11%
              </div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 16,
              right: 16,
              top: 52,
              height: 3,
              borderRadius: 4,
              background: LARAS_GRADIENT,
              translate: `0px ${scanY}px`,
              opacity: interpolate(frame, [10, 14, 38, 44], [0, 0.9, 0.9, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
        </CardSurface>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, flexShrink: 0 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 999,
              background: "#FFFFFF",
              border: "1px solid #E3E1D8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 24px -8px rgba(11,31,51,0.14)",
            }}
          >
            <LarasDots size={24} />
          </div>
          <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#14745A", fontWeight: 700 }}>
            OCR → VAULT
          </span>
        </div>

        <CardSurface width={385} style={{ opacity: savedOpacity, scale: `${savedScale}` }}>
          <div style={{ padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 16, fontWeight: 700 }}>
                {isId ? "Tersimpan di Vault Laras" : "Saved in Laras Vault"}
              </span>
              <Pill tone="trust">
                <CheckIcon size={13} />
                {isId ? "Aman" : "Archived"}
              </Pill>
            </div>
            <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 9 }}>
              {[
                { k: "Merchant", v: isId ? "Kopi Kenangan" : "Client Lunch" },
                { k: isId ? "Total" : "Amount", v: "Rp 285.000", mono: true },
                { k: isId ? "Format" : "File", v: "JPG + PDF · Indexed", mono: true },
              ].map((row) => (
                <div
                  key={row.k}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "9px 13px",
                    borderRadius: 10,
                    background: "#FAF9F5",
                    border: "1px solid #ECEAE2",
                    fontSize: 14,
                  }}
                >
                  <span style={{ color: "#667085" }}>{row.k}</span>
                  <span style={{ fontWeight: 600, fontFamily: row.mono ? FONT_MONO : FONT_SANS }}>
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardSurface>
      </div>
    </SceneShell>
  );
};

const ExpenseScene02: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const rows = [
    { label: isId ? "Jenis Klaim" : "Claim Type", val: isId ? "Reimbursement · Klien" : "Reimbursement · Client Meal" },
    { label: isId ? "Pusat Biaya" : "Cost Center", val: "Sales & Growth · Q4" },
    { label: isId ? "Total Klaim" : "Claim Total", val: "Rp 285.000", mono: true },
    { label: isId ? "Lampiran" : "Attachment", val: isId ? "Struk asli terlampir ✓" : "Original receipt attached ✓", green: true },
  ];

  return (
    <SceneShell tone="warm" stepNum={2} lang={lang} copy={STORY_LABELS[lang].expenses[1]}>
      <CardSurface width={680}>
        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <LarasDots size={24} />
              <div>
                <div style={{ fontSize: 17, fontWeight: 700 }}>
                  {isId ? "Memo Klaim Otomatis" : "Auto-Drafted Claim Memo"}
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#667085" }}>
                  MEMO-EXP-2026-104 · {isId ? "Format Perusahaan Anda" : "Your Company Template"}
                </div>
              </div>
            </div>
            <Pill tone="trust">
              <CheckIcon size={13} />
              {isId ? "Siap Kirim" : "Ready"}
            </Pill>
          </div>

          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 9 }}>
            {rows.map((r, i) => {
              const start = 10 + i * 8;
              const op = interpolate(frame, [start, start + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const tx = interpolate(frame, [start, start + 12], [12, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              });
              return (
                <div
                  key={r.label}
                  style={{
                    opacity: op,
                    translate: `${tx}px 0px`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 15px",
                    borderRadius: 11,
                    background: "#FAF9F5",
                    border: "1px solid #ECEAE2",
                    fontSize: 14.5,
                  }}
                >
                  <span style={{ color: "#667085", fontWeight: 500 }}>{r.label}</span>
                  <span
                    style={{
                      fontWeight: 700,
                      color: r.green ? "#14745A" : "#0B1F33",
                      fontFamily: r.mono ? FONT_MONO : FONT_SANS,
                    }}
                  >
                    {r.val}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

const ExpenseScene03: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const line1 = interpolate(frame, [12, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const line2 = interpolate(frame, [28, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const reminderOp = interpolate(frame, [40, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const nodes = [
    { role: isId ? "Staf" : "Staff", name: "Raka P.", status: isId ? "Dikirim" : "Submitted", done: true },
    { role: isId ? "Kepala Divisi" : "Dept Head", name: "Ibu Ratna", status: isId ? "Disetujui · 10:04" : "Approved · 10:04", done: frame >= 26 },
    { role: isId ? "Manajer Finance" : "Finance Mgr", name: "Pak Budi", status: isId ? "Diingatkan otomatis" : "Auto-reminded", done: frame >= 44 },
  ];

  return (
    <SceneShell tone="warm" stepNum={3} lang={lang} copy={STORY_LABELS[lang].expenses[2]}>
      <CardSurface width={760}>
        <div style={{ padding: 26 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 17, fontWeight: 700 }}>
              {isId ? "Alur Persetujuan Berjenjang" : "Multi-Level Approval Routing"}
            </span>
            <Pill tone="neutral">MEMO-EXP-104</Pill>
          </div>

          <div style={{ marginTop: 22, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            {nodes.map((n, idx) => (
              <React.Fragment key={n.role}>
                <div
                  style={{
                    flex: 1,
                    padding: 16,
                    borderRadius: 14,
                    background: n.done ? "#F7FBF9" : "#FAF9F5",
                    border: n.done ? "1.5px solid #14745A" : "1px solid #E3E1D8",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#667085", textTransform: "uppercase" }}>
                      {n.role}
                    </span>
                    {n.done && <CheckIcon size={15} />}
                  </div>
                  <div style={{ marginTop: 7, fontSize: 16, fontWeight: 700 }}>{n.name}</div>
                  <div style={{ marginTop: 3, fontSize: 12.5, color: n.done ? "#0D5240" : "#667085", fontWeight: 600 }}>
                    {n.status}
                  </div>
                </div>
                {idx < 2 && (
                  <div style={{ width: 42, height: 4, borderRadius: 99, background: "#E5E3DA", overflow: "hidden", flexShrink: 0 }}>
                    <div
                      style={{
                        height: "100%",
                        width: "100%",
                        background: "#14745A",
                        transformOrigin: "left center",
                        scale: `${idx === 0 ? line1 : line2} 1`,
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div
            style={{
              marginTop: 18,
              opacity: reminderOp,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "11px 16px",
              borderRadius: 12,
              background: "#E9F3EC",
              border: "1px solid rgba(20, 116, 90, 0.2)",
              fontSize: 14,
              fontWeight: 600,
              color: "#0D5240",
            }}
          >
            <LarasDots size={17} tone="emerald" />
            <span>
              {isId
                ? "Laras mengirim pengingat sopan ke Pak Budi — tanpa kejar manual di WhatsApp."
                : "Laras sends a gentle reminder to Finance Mgr — no chasing on WhatsApp."}
            </span>
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

const ExpenseScene04: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const badgeScale = interpolate(frame, [22, 38], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const badgeOp = interpolate(frame, [22, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell tone="warm" stepNum={4} lang={lang} copy={STORY_LABELS[lang].expenses[3]}>
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 18, width: "100%" }}>
        <div style={{ display: "flex", gap: 22, justifyContent: "center", width: "100%" }}>
          {[
            { tag: isId ? "Nota Sebelumnya · 2 Des" : "Earlier Claim · Dec 2", id: "#RCP-881", muted: true },
            { tag: isId ? "Pengajuan Baru · Hari ini" : "New Claim · Today", id: "#RCP-881", muted: false },
          ].map((item) => (
            <CardSurface
              key={item.tag}
              width={340}
              gradientTop={!item.muted}
              style={{ border: !item.muted ? "1.5px solid #F59E0B" : "1px solid #E3E1D8" }}
            >
              <div style={{ padding: 20 }}>
                <Pill tone={item.muted ? "neutral" : "alert"}>{item.tag}</Pill>
                <div style={{ marginTop: 12, fontSize: 16, fontWeight: 700 }}>
                  {isId ? "GrabCar · Bandara CGK" : "Airport Taxi · CGK"}
                </div>
                <div style={{ marginTop: 5, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700 }}>
                  Rp 340.000
                </div>
                <div style={{ marginTop: 8, fontFamily: FONT_MONO, fontSize: 12, color: "#667085" }}>
                  Ref: {item.id} · Hash: 9f4c...a21
                </div>
              </div>
            </CardSurface>
          ))}
        </div>

        <div
          style={{
            opacity: badgeOp,
            scale: `${badgeScale}`,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "11px 22px",
            borderRadius: 999,
            background: "#0B1F33",
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: 600,
            boxShadow: "0 14px 32px -8px rgba(11, 31, 51, 0.3)",
          }}
        >
          <AlertIcon color="#F59E0B" size={17} />
          <span>
            {isId
              ? "Duplikat 100% terdeteksi — klaim ganda diblokir otomatis"
              : "100% duplicate detected — double claim blocked automatically"}
          </span>
        </div>
      </div>
    </SceneShell>
  );
};

const ExpenseScene05: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const barFill = interpolate(frame, [10, 36], [0, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const checks = [
    isId ? "Batas makan klien (maks Rp 500rb)" : "Client meal cap (max Rp 500k)",
    isId ? "Sisa budget Marketing Q4 cukup" : "Marketing Q4 budget available",
    isId ? "Dicek sebelum sampai ke approver" : "Verified before approver sees it",
  ];

  return (
    <SceneShell tone="warm" stepNum={5} lang={lang} copy={STORY_LABELS[lang].expenses[4]}>
      <CardSurface width={680}>
        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 17, fontWeight: 700 }}>
              {isId ? "Pemeriksaan Budget & Kebijakan" : "Budget & Policy Pre-Check"}
            </span>
            <Pill tone="trust">
              <CheckIcon size={13} />
              {isId ? "Lolos Aturan" : "Policy Passed"}
            </Pill>
          </div>

          <div style={{ marginTop: 15, padding: 15, borderRadius: 12, background: "#FAF9F5", border: "1px solid #ECEAE2" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 600 }}>
              <span>Marketing Q4 Budget</span>
              <span style={{ fontFamily: FONT_MONO, color: "#14745A" }}>Rp 39.0M / Rp 50.0M (78%)</span>
            </div>
            <div style={{ marginTop: 9, height: 9, borderRadius: 99, background: "#E5E3DA", overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: "100%",
                  borderRadius: 99,
                  background: "#14745A",
                  transformOrigin: "left center",
                  scale: `${barFill} 1`,
                }}
              />
            </div>
          </div>

          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            {checks.map((label, idx) => {
              const s = 16 + idx * 9;
              const op = interpolate(frame, [s, s + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div key={label} style={{ opacity: op, display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, fontWeight: 600 }}>
                  <CheckIcon size={16} />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

const ExpenseScene06: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const replyOp = interpolate(frame, [14, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const replyY = interpolate(frame, [14, 28], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });

  return (
    <SceneShell tone="warm" stepNum={6} lang={lang} copy={STORY_LABELS[lang].expenses[5]}>
      <div style={{ width: 680, display: "flex", flexDirection: "column", gap: 14 }}>
        <div
          style={{
            alignSelf: "flex-end",
            padding: "12px 18px",
            borderRadius: "16px 16px 4px 16px",
            background:
              "linear-gradient(225deg, rgba(193, 141, 63, 0.38) 0%, rgba(132, 212, 225, 0.38) 100%), #FFFFFF",
            border: "1px solid #DFDDD4",
            fontSize: 15.5,
            fontWeight: 600,
          }}
        >
          {isId ? "“Total pengeluaran bulan ini sudah berapa?”" : '“How much did we spend this month?”'}
        </div>

        <CardSurface style={{ opacity: replyOp, translate: `0px ${replyY}px` }}>
          <div style={{ padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <LarasDots size={20} />
                <span style={{ fontSize: 15, fontWeight: 700 }}>
                  {isId ? "Rekap Pengeluaran · Real-time" : "Live Spend Summary · December"}
                </span>
              </div>
              <Pill tone="trust">{isId ? "Tanpa rekap Excel" : "Zero Excel retyping"}</Pill>
            </div>
            <div style={{ marginTop: 12, fontFamily: FONT_MONO, fontSize: 30, fontWeight: 700 }}>
              Rp 42.850.000
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
              {[
                { name: isId ? "Operasional" : "Operations", val: "Rp 18.4M" },
                { name: isId ? "Perjalanan & Klien" : "Travel & Client", val: "Rp 15.2M" },
                { name: isId ? "Langganan" : "Software", val: "Rp 9.25M" },
              ].map((cat) => (
                <div
                  key={cat.name}
                  style={{
                    flex: 1,
                    padding: "9px 12px",
                    borderRadius: 10,
                    background: "#FAF9F5",
                    border: "1px solid #ECEAE2",
                  }}
                >
                  <div style={{ fontSize: 12, color: "#667085" }}>{cat.name}</div>
                  <div style={{ marginTop: 3, fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 700 }}>
                    {cat.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardSurface>
      </div>
    </SceneShell>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// ACT II — PAYABLES (SCENES 01–06)
// ══════════════════════════════════════════════════════════════════════════════

const PayableScene01: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const items = [
    { item: isId ? "Jasa Pengiriman Jakarta–Surabaya" : "Freight Jakarta–Surabaya (12x)", amt: "Rp 10.800.000" },
    { item: isId ? "Asuransi Kargo (USD 120)" : "Cargo Insurance (USD 120)", amt: "Rp 1.920.000" },
    { item: "PPN 11%", amt: "Rp 1.480.000" },
  ];

  return (
    <SceneShell tone="trust" stepNum={1} lang={lang} copy={STORY_LABELS[lang].payables[0]}>
      <CardSurface width={720}>
        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700 }}>PT Mitra Logistik</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#667085" }}>
                INV-2026-089 · {isId ? "Dibaca per baris (IDR & USD)" : "Extracted line-by-line (IDR & FX)"}
              </div>
            </div>
            <Pill tone="trust">
              <CheckIcon size={13} />
              {isId ? "3 Baris Terbaca" : "3 Lines Parsed"}
            </Pill>
          </div>

          <div style={{ marginTop: 15, display: "flex", flexDirection: "column", gap: 8 }}>
            {items.map((row, idx) => {
              const s = 10 + idx * 9;
              const op = interpolate(frame, [s, s + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div
                  key={row.item}
                  style={{
                    opacity: op,
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: 10,
                    background: "#FAF9F5",
                    border: "1px solid #ECEAE2",
                    fontSize: 14,
                  }}
                >
                  <span style={{ fontWeight: 500 }}>{row.item}</span>
                  <span style={{ fontFamily: FONT_MONO, fontWeight: 700 }}>{row.amt}</span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 12,
              padding: "11px 15px",
              borderRadius: 11,
              background: "#E9F3EC",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: 700,
              color: "#0D5240",
            }}
          >
            <span>{isId ? "Total Tagihan" : "Invoice Total"}</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 17 }}>Rp 14.200.000</span>
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

const PayableScene02: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const alertOp = interpolate(frame, [20, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell tone="trust" stepNum={2} lang={lang} copy={STORY_LABELS[lang].payables[1]}>
      <CardSurface width={720}>
        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 17, fontWeight: 700 }}>
              {isId ? "Perbandingan Harga Supplier" : "Supplier Price Comparison"}
            </span>
            <Pill tone="alert">
              <AlertIcon size={13} />
              {isId ? "Naik +12% vs bulan lalu" : "+12% vs last invoice"}
            </Pill>
          </div>

          <div style={{ marginTop: 18, display: "flex", gap: 16 }}>
            <div style={{ flex: 1, padding: 18, borderRadius: 14, background: "#FAF9F5", border: "1px solid #E5E3DA" }}>
              <div style={{ fontSize: 12.5, color: "#667085", fontWeight: 600 }}>
                {isId ? "Pembayaran Sebelumnya (Nov)" : "Previous Price (Nov)"}
              </div>
              <div style={{ marginTop: 6, fontFamily: FONT_MONO, fontSize: 23, fontWeight: 700, color: "#475467" }}>
                Rp 1.200.000
              </div>
              <div style={{ marginTop: 4, fontSize: 12, color: "#98A2B3" }}>
                {isId ? "per pengiriman · INV-2026-071" : "per shipment · INV-2026-071"}
              </div>
            </div>

            <div style={{ flex: 1, padding: 18, borderRadius: 14, background: "#FFF7ED", border: "1.5px solid #F59E0B" }}>
              <div style={{ fontSize: 12.5, color: "#9A4A17", fontWeight: 700 }}>
                {isId ? "Tagihan Sekarang (Des)" : "Current Invoice (Dec)"}
              </div>
              <div style={{ marginTop: 6, fontFamily: FONT_MONO, fontSize: 23, fontWeight: 700, color: "#9A4A17" }}>
                Rp 1.344.000
              </div>
              <div style={{ marginTop: 4, fontSize: 12, color: "#B45309", fontWeight: 600 }}>
                +Rp 144.000 (+12.0%)
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 15,
              opacity: alertOp,
              padding: "11px 15px",
              borderRadius: 11,
              background: "#0B1F33",
              color: "#FFFFFF",
              fontSize: 13.5,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <LarasDots size={17} />
            <span>
              {isId
                ? "Laras menandai selisih harga sebelum tagihan disetujui untuk dibayar."
                : "Laras highlights the exact variance before anyone approves payment."}
            </span>
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

const PayableScene03: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const stampScale = interpolate(frame, [18, 34], [1.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const stampOp = interpolate(frame, [18, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell tone="trust" stepNum={3} lang={lang} copy={STORY_LABELS[lang].payables[2]}>
      <CardSurface width={680} style={{ border: "1.5px solid #F59E0B" }}>
        <div style={{ padding: 26 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700 }}>PT Mitra Logistik · INV-2026-089</div>
              <div style={{ marginTop: 4, fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700 }}>
                Rp 14.200.000
              </div>
            </div>
            <div style={{ opacity: stampOp, scale: `${stampScale}` }}>
              <Pill tone="alert">
                <AlertIcon size={14} />
                {isId ? "Tagihan Ganda Dicegah" : "Duplicate Bill Blocked"}
              </Pill>
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: 16,
              borderRadius: 13,
              background: "#FFF7ED",
              border: "1px solid #F5D0A9",
              fontSize: 14,
              color: "#9A4A17",
              lineHeight: 1.5,
            }}
          >
            <strong>{isId ? "Sudah pernah diajukan 3 hari lalu" : "Already submitted 3 days ago"}</strong>
            <div style={{ marginTop: 4, fontSize: 13.5 }}>
              {isId
                ? "Cocok dengan nomor invoice INV-2026-089 (Status: Menunggu Pembayaran). Ditahan sebelum persetujuan."
                : "Matches invoice #INV-2026-089 (Status: Scheduled for payment). Held before approval."}
            </div>
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

const PayableScene04: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const items = [
    { tone: "trust" as const, text: isId ? "Vendor terverifikasi di daftar resmi" : "Vendor verified on approved list" },
    { tone: "alert" as const, text: isId ? "Harga naik +12% dari invoice November" : "Unit price +12% above November bill" },
    { tone: "trust" as const, text: isId ? "Bebas duplikat · Sesuai PO #442" : "No duplicate · Matches PO #442" },
  ];

  return (
    <SceneShell tone="trust" stepNum={4} lang={lang} copy={STORY_LABELS[lang].payables[3]}>
      <CardSurface width={700}>
        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <LarasDots size={21} />
              <span style={{ fontSize: 17, fontWeight: 700 }}>
                {isId ? "Ringkasan Risiko untuk Approver" : "Laras Risk Summary for Approver"}
              </span>
            </div>
            <Pill tone="dark">MEMO-AP-089</Pill>
          </div>

          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 9 }}>
            {items.map((it, i) => {
              const s = 10 + i * 10;
              const op = interpolate(frame, [s, s + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div
                  key={it.text}
                  style={{
                    opacity: op,
                    display: "flex",
                    alignItems: "center",
                    gap: 11,
                    padding: "12px 15px",
                    borderRadius: 11,
                    background: it.tone === "alert" ? "#FFF7ED" : "#F7FBF9",
                    border: it.tone === "alert" ? "1px solid #F5D0A9" : "1px solid rgba(20, 116, 90, 0.2)",
                    fontSize: 14,
                    fontWeight: 600,
                    color: it.tone === "alert" ? "#9A4A17" : "#0D5240",
                  }}
                >
                  {it.tone === "alert" ? <AlertIcon size={16} /> : <CheckIcon size={16} />}
                  <span>{it.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

const PayableScene05: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const matchOp = interpolate(frame, [18, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell tone="trust" stepNum={5} lang={lang} copy={STORY_LABELS[lang].payables[4]}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, width: "100%", justifyContent: "center" }}>
        <CardSurface width={335}>
          <div style={{ padding: 20 }}>
            <Pill tone="neutral">{isId ? "Tagihan Disetujui" : "Approved Bill"}</Pill>
            <div style={{ marginTop: 11, fontSize: 16.5, fontWeight: 700 }}>PT Mitra Logistik</div>
            <div style={{ marginTop: 4, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700 }}>
              Rp 14.200.000
            </div>
            <div style={{ marginTop: 7, fontFamily: FONT_MONO, fontSize: 12, color: "#667085" }}>
              INV-2026-089
            </div>
          </div>
        </CardSurface>

        <div style={{ opacity: matchOp, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <CheckIcon size={32} />
          <span style={{ fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, color: "#14745A" }}>
            {isId ? "COCOK" : "MATCHED"}
          </span>
        </div>

        <CardSurface width={335} style={{ border: "1.5px solid #14745A" }}>
          <div style={{ padding: 20 }}>
            <Pill tone="trust">
              <CheckIcon size={12} />
              {isId ? "Bukti Transfer Cocok" : "Payment Slip Matched"}
            </Pill>
            <div style={{ marginTop: 11, fontSize: 16.5, fontWeight: 700 }}>BCA Corporate Transfer</div>
            <div style={{ marginTop: 4, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: "#14745A" }}>
              Rp 14.200.000
            </div>
            <div style={{ marginTop: 7, fontFamily: FONT_MONO, fontSize: 12, color: "#667085" }}>
              Ref #88412 · {isId ? "Lunas" : "Paid in full"}
            </div>
          </div>
        </CardSurface>
      </div>
    </SceneShell>
  );
};

const PayableScene06: React.FC<{ lang: StoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const isId = lang === "id";
  const bills = [
    { vendor: "PT Mitra Logistik", due: isId ? "Jatuh tempo 3 hari lagi" : "Due in 3 days", amt: "Rp 14.200.000", urgent: true },
    { vendor: isId ? "Sewa Kantor · Menara" : "Office Rent · Tower", due: isId ? "Jatuh tempo 9 hari lagi" : "Due in 9 days", amt: "Rp 28.000.000", urgent: false },
    { vendor: "Cloud & SaaS Suite", due: isId ? "Jatuh tempo 14 hari lagi" : "Due in 14 days", amt: "Rp 4.650.000", urgent: false },
  ];

  return (
    <SceneShell tone="trust" stepNum={6} lang={lang} copy={STORY_LABELS[lang].payables[5]}>
      <CardSurface width={720}>
        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 17, fontWeight: 700 }}>
              {isId ? "Pemantauan Jatuh Tempo Otomatis" : "Proactive Due Date Radar"}
            </span>
            <Pill tone="trust">
              <CheckIcon size={13} />
              {isId ? "0 Tagihan Terlambat" : "0 Late Bills"}
            </Pill>
          </div>

          <div style={{ marginTop: 15, display: "flex", flexDirection: "column", gap: 9 }}>
            {bills.map((b, i) => {
              const s = 10 + i * 9;
              const op = interpolate(frame, [s, s + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div
                  key={b.vendor}
                  style={{
                    opacity: op,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 15px",
                    borderRadius: 11,
                    background: b.urgent ? "#FFF7ED" : "#FAF9F5",
                    border: b.urgent ? "1.5px solid #F59E0B" : "1px solid #ECEAE2",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14.5, fontWeight: 700 }}>{b.vendor}</div>
                    <div style={{ marginTop: 2, fontSize: 12, fontWeight: 600, color: b.urgent ? "#B45309" : "#667085" }}>
                      {b.due}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 700 }}>{b.amt}</span>
                    {b.urgent && <Pill tone="alert">{isId ? "Pengingat dikirim" : "Alert sent"}</Pill>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardSurface>
    </SceneShell>
  );
};

// ── Exported Compositions (Individual Expenses, Payables, and Combined) ─────

const EXPENSE_SCENES = [
  ExpenseScene01,
  ExpenseScene02,
  ExpenseScene03,
  ExpenseScene04,
  ExpenseScene05,
  ExpenseScene06,
] as const;

const PAYABLE_SCENES = [
  PayableScene01,
  PayableScene02,
  PayableScene03,
  PayableScene04,
  PayableScene05,
  PayableScene06,
] as const;

export const LarasExpensesStory: React.FC<LarasServicesStoryProps> = ({
  lang = "en",
}) => (
  <AbsoluteFill style={{ background: "#F4F3EC" }}>
    {EXPENSE_SCENES.map((SceneComponent, idx) => (
      <Sequence
        key={idx}
        from={idx * SCENE_DURATION_FRAMES}
        durationInFrames={SCENE_DURATION_FRAMES}
        name={`Expense-${String(idx + 1).padStart(2, "0")}`}
      >
        <SceneComponent lang={lang} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const LarasPayablesStory: React.FC<LarasServicesStoryProps> = ({
  lang = "en",
}) => (
  <AbsoluteFill style={{ background: "#F4F3EC" }}>
    {PAYABLE_SCENES.map((SceneComponent, idx) => (
      <Sequence
        key={idx}
        from={idx * SCENE_DURATION_FRAMES}
        durationInFrames={SCENE_DURATION_FRAMES}
        name={`Payable-${String(idx + 1).padStart(2, "0")}`}
      >
        <SceneComponent lang={lang} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
