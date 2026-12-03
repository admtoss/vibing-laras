"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  EASE_OUT,
  LARAS_RAISED_BTN_PRIMARY_STYLE,
  LARAS_RAISED_BTN_SECONDARY_STYLE,
  LARAS_SIGNATURE_GRADIENT,
  LARAS_USER_BUBBLE_BG,
  LarasAiDots,
  LarasInitialAvatar,
} from "@/components/ui/illustration-primitives";

const A = "/assets"; // public/assets -> /assets

// ── Icons ────────────────────────────────────────────────────────────────────
const imgPlus = `${A}/182b8.svg`;
const imgXCircle = `${A}/6cfd6.svg`;
const imgThumbUp = `${A}/84027.svg`;
const imgThumbDown = `${A}/1ad2a.svg`;
const imgCopy = `${A}/5dec4.svg`;
const imgReply = `${A}/90ae5.svg`;
const imgPaperAirplane = `${A}/f12e4.svg`;
const imgStop = `${A}/3e6eb.svg`;
const imgFile = `${A}/d9bbd.svg`;
const imgPencil = `${A}/6ce22.svg`;
const imgReceiptRefund = `${A}/fb3e0.svg`;
const imgExternalLink = `${A}/9aa93.svg`;
const imgSubmitIcon = `${A}/47929.svg`;
const imgReceipt = `${A}/1563f.png`;

const HERO_STAGE_BG =
  "radial-gradient(ellipse 78% 70% at 14% 14%, rgba(177, 91, 16, 0.09) 0%, transparent 62%), radial-gradient(ellipse 76% 68% at 88% 86%, rgba(60, 159, 176, 0.10) 0%, transparent 64%), #F4F3EC";

export type ChatLang = "en" | "id";
export type ChatVariant = "default" | "v3";

type SummaryFieldRow = {
  label: string;
  value: string;
  bold?: boolean;
  suggested?: boolean;
  warnSuggestion?: boolean;
};

const CHAT_COPY: Record<
  ChatLang,
  {
    subtitle: string;
    placeholder: string;
    timestamp: string;
    greeting: string;
    userPrompt: string;
    typing: string;
    processingMemo: string;
    processingAnalysis: string;
    f3Reply: string;
    tableHeader: string;
    editable: string;
    suggestionLabel: string;
    summaryRows: SummaryFieldRow[];
    saveContinueBtn: string;
    f4ReadyTitle: string;
    badgeExpense: string;
    badgeDraft: string;
    memoTitle: string;
    itemsMeta: string;
    filesLink: string;
    memoNumberLabel: string;
    memoNumberValue: string;
    saveBtn: string;
    submitBtn: string;
    f5SubmittedIntro: string;
    requestedBy: string;
    expiresIn: string;
    summaryByLarasLabel: string;
    summaryByLarasBody: string;
    flagPill: string;
    approveMobileOnly: string;
    amount: string;
    tooltips: {
      f0: { label: string; body: string };
      f1: { label: string; body: string };
      f2: { label: string; body: string };
      f3: { label: string; body: string };
      f4: { label: string; body: string };
    };
  }
> = {
  en: {
    subtitle: "Your Secure Company AI",
    placeholder: "Drop receipts, invoices, or ask Laras...",
    timestamp: "Today, 09:12 · Company Workspace",
    greeting:
      "Hello! I’m Laras, your company AI assistant. Drop your receipts, invoices, or chats and I’ll handle the rest.",
    userPrompt: "Create an expense draft from today’s 3 ops proofs",
    typing: "Laras is reading 3 files",
    processingMemo: "Preparing expense memo draft...",
    processingAnalysis: "Comparing with October payment history...",
    f3Reply:
      "Done! Here is the extracted summary from your 3 proofs. Review or edit the suggested fields before saving:",
    tableHeader: "3 files · receipt, invoice, screenshot",
    editable: "editable",
    suggestionLabel: "suggestion by Laras",
    summaryRows: [
      { label: "Vendor", value: "PT Sumber Kertas" },
      {
        label: "Activity",
        value: "Office & Ops Supplies",
        suggested: true,
      },
      { label: "Date", value: "26 Nov 2026" },
      { label: "Total", value: "Rp 3,420,000", bold: true },
      {
        label: "Category",
        value: "Office Supplies",
        bold: true,
        suggested: true,
        warnSuggestion: true,
      },
    ],
    saveContinueBtn: "Save and continue",
    f4ReadyTitle: "Expense memo draft is ready. Submit when you’re ready:",
    badgeExpense: "EXPENSE",
    badgeDraft: "Draft",
    memoTitle: "Monthly Office & Ops Supplies",
    itemsMeta: "3 Items • 3 Receipts",
    filesLink: "3 Receipts",
    memoNumberLabel: "MEMO NUMBER",
    memoNumberValue: "EXP-2026-1042",
    saveBtn: "Save",
    submitBtn: "Submit Approval",
    f5SubmittedIntro:
      "Memo submitted! Laras analyzed the request and attached a review summary & flag for your approver:",
    requestedBy: "Requested by Dina · General Affairs",
    expiresIn: "Expires in 2 days",
    summaryByLarasLabel: "SUMMARY BY LARAS",
    summaryByLarasBody:
      "Office supplies request on 26 Nov 2026. New paper invoice from PT Sumber Kertas is 14% higher than October’s routine payment.",
    flagPill: "Routine Amount Change (+14%)",
    approveMobileOnly: "Approve only via Mobile App",
    amount: "Rp 3,420,000",
    tooltips: {
      f0: { label: "Drop Multiple Proofs", body: "Receipts, PDFs & chat screenshots" },
      f1: { label: "No Forms Needed", body: "Just send files in one chat" },
      f2: { label: "Smart Draft Fields", body: "Auto-filled with Laras suggestions" },
      f3: { label: "Confirm & Submit", body: "Review draft before sending" },
      f4: { label: "Post-Submit AI Analysis", body: "Flags anomalies for approvers" },
    },
  },
  id: {
    subtitle: "Asisten AI Aman Perusahaan",
    placeholder: "Kirim struk, invoice, atau tanya Laras...",
    timestamp: "Hari ini, 09.12 · Workspace Perusahaan",
    greeting:
      "Halo! Saya Laras, asisten AI perusahaan Anda. Kirim struk, invoice, atau chat Anda, biar saya yang membereskan sisanya.",
    userPrompt: "Tolong buatkan draf pengeluaran dari 3 bukti hari ini",
    typing: "Laras sedang membaca 3 bukti",
    processingMemo: "Menyiapkan draf memo pengeluaran...",
    processingAnalysis: "Membandingkan dengan riwayat Oktober...",
    f3Reply:
      "Selesai! Berikut ringkasan data dari ketiga bukti Anda. Silakan periksa atau sesuaikan isian sebelum disimpan:",
    tableHeader: "3 bukti · struk, invoice, screenshot",
    editable: "bisa diedit",
    suggestionLabel: "saran dari Laras",
    summaryRows: [
      { label: "Vendor", value: "PT Sumber Kertas" },
      {
        label: "Kegiatan",
        value: "Kebutuhan Operasional Kantor",
        suggested: true,
      },
      { label: "Tanggal", value: "26 Nov 2026" },
      { label: "Total", value: "Rp 3.420.000", bold: true },
      {
        label: "Kategori",
        value: "Perlengkapan Kantor",
        bold: true,
        suggested: true,
        warnSuggestion: true,
      },
    ],
    saveContinueBtn: "Simpan dan lanjut",
    f4ReadyTitle: "Draf memo pengeluaran sudah siap. Ajukan persetujuan kapan saja:",
    badgeExpense: "PENGELUARAN",
    badgeDraft: "Draf",
    memoTitle: "Kebutuhan Kantor & Operasional Bulanan",
    itemsMeta: "3 Item • 3 Bukti",
    filesLink: "3 Bukti",
    memoNumberLabel: "NOMOR MEMO",
    memoNumberValue: "EXP-2026-1042",
    saveBtn: "Simpan",
    submitBtn: "Ajukan Persetujuan",
    f5SubmittedIntro:
      "Memo berhasil diajukan! Laras telah menganalisis pengajuan dan menyematkan ringkasan & penanda untuk approver:",
    requestedBy: "Diajukan oleh Dina · General Affairs",
    expiresIn: "Berakhir dlm 2 hari",
    summaryByLarasLabel: "RINGKASAN LARAS",
    summaryByLarasBody:
      "Pembelian perlengkapan kantor 26 November 2026. Invoice baru PT Sumber Kertas lebih tinggi 14% dari pembayaran rutin Oktober.",
    flagPill: "Perubahan Nominal Rutin (+14%)",
    approveMobileOnly: "Setujui lewat Aplikasi HP",
    amount: "Rp 3.420.000",
    tooltips: {
      f0: { label: "Kirim Banyak Bukti", body: "Struk, PDF invoice & screenshot" },
      f1: { label: "Tanpa Isi Form", body: "Cukup kirim dalam satu chat" },
      f2: { label: "Saran Isian Otomatis", body: "Bisa diedit sebelum disimpan" },
      f3: { label: "Siap Diajukan", body: "Tinjau draf lalu ajukan approval" },
      f4: { label: "Analisa AI Setelah Diajukan", body: "Tandai anomali untuk approver" },
    },
  },
};

const CHAT_COPY_V3: typeof CHAT_COPY = {
  en: {
    subtitle: "",
    placeholder: "Drop a receipt, invoice, or ask Laras...",
    timestamp: "Today, 09:14 · Company Workspace",
    greeting:
      "Hi! I'm Laras. Send me a receipt or invoice whenever you're ready, and I'll handle the rest.",
    userPrompt: "Please record this transaction",
    typing: "Laras is reading Invoice-sewa-November.pdf",
    processingMemo: "Preparing expense memo draft...",
    processingAnalysis: "Comparing with October rent history...",
    f3Reply:
      "Got it. Here are the details from Invoice-sewa-November.pdf. Review or edit any field before confirming:",
    tableHeader: "1 file · Invoice-sewa-November.pdf",
    editable: "editable",
    suggestionLabel: "suggested by Laras",
    summaryRows: [
      { label: "Vendor", value: "Graha Mandiri Office" },
      {
        label: "Activity",
        value: "Office Rent · November",
        suggested: true,
      },
      { label: "Date", value: "26 Nov 2026" },
      { label: "Total", value: "Rp 18,500,000", bold: true },
    ],
    saveContinueBtn: "Confirm",
    f4ReadyTitle: "Shall I send the memo to Ibu Ratna?",
    badgeExpense: "EXPENSE",
    badgeDraft: "Draft",
    memoTitle: "Office Rent · November 2026",
    itemsMeta: "1 Item • 1 Invoice",
    filesLink: "Invoice-sewa-November.pdf",
    memoNumberLabel: "MEMO NUMBER",
    memoNumberValue: "EXP-2026-1108",
    saveBtn: "Save",
    submitBtn: "Yes, send it",
    f5SubmittedIntro:
      "Sent. The memo is with Ibu Ratna in Finance, then Pak Budi for the final approval.",
    requestedBy: "Routed to Ibu Ratna → Pak Budi",
    expiresIn: "Due in 3 days",
    summaryByLarasLabel: "NOTE FOR APPROVERS",
    summaryByLarasBody:
      "Office rent for November is Rp 18,500,000. October was Rp 17,000,000 and nothing on the invoice explains the increase.",
    flagPill: "Higher than last month",
    approveMobileOnly: "Approve via Mobile App",
    amount: "Rp 18,500,000",
    tooltips: {
      f0: { label: "Just Send the File", body: "Photo, PDF, or forwarded invoice" },
      f1: { label: "No Forms Needed", body: "Laras reads every detail for you" },
      f2: { label: "Smart Draft Fields", body: "Auto-filled and ready to review" },
      f3: { label: "Confirm in One Tap", body: "Review before sending to your manager" },
      f4: { label: "Routed with Context", body: "Sent to Finance, then final approver" },
    },
  },
  id: {
    subtitle: "",
    placeholder: "Kirim nota, invoice, atau tanya Laras...",
    timestamp: "Hari ini, 09.14 · Workspace Perusahaan",
    greeting:
      "Halo! Saya Laras. Kirim saja foto nota atau invoice kapan pun siap, biar saya yang bereskan sisanya.",
    userPrompt: "Tolong catat transaksi ini",
    typing: "Laras sedang membaca Invoice-sewa-November.pdf",
    processingMemo: "Menyiapkan draf memo pengeluaran...",
    processingAnalysis: "Membandingkan dengan riwayat sewa Oktober...",
    f3Reply:
      "Siap. Berikut rincian dari Invoice-sewa-November.pdf. Silakan periksa atau ubah isian sebelum konfirmasi:",
    tableHeader: "1 file · Invoice-sewa-November.pdf",
    editable: "bisa diedit",
    suggestionLabel: "saran dari Laras",
    summaryRows: [
      { label: "Vendor", value: "Graha Mandiri Office" },
      {
        label: "Kegiatan",
        value: "Sewa Kantor · November",
        suggested: true,
      },
      { label: "Tanggal", value: "26 Nov 2026" },
      { label: "Total", value: "Rp 18.500.000", bold: true },
    ],
    saveContinueBtn: "Konfirmasi",
    f4ReadyTitle: "Kirim memonya ke Ibu Ratna?",
    badgeExpense: "PENGELUARAN",
    badgeDraft: "Draf",
    memoTitle: "Sewa Kantor · November 2026",
    itemsMeta: "1 Item • 1 Invoice",
    filesLink: "Invoice-sewa-November.pdf",
    memoNumberLabel: "NOMOR MEMO",
    memoNumberValue: "EXP-2026-1108",
    saveBtn: "Simpan",
    submitBtn: "Ya, kirim",
    f5SubmittedIntro:
      "Terkirim. Memo sudah masuk ke Ibu Ratna di Finance, lalu ke Pak Budi untuk persetujuan akhir.",
    requestedBy: "Diteruskan ke Ibu Ratna → Pak Budi",
    expiresIn: "Jatuh tempo 3 hari lagi",
    summaryByLarasLabel: "CATATAN UNTUK APPROVER",
    summaryByLarasBody:
      "Tagihan sewa kantor November Rp 18.500.000. Bulan Oktober Rp 17.000.000 dan tidak ada keterangan kenaikan di invoice.",
    flagPill: "Lebih tinggi dari bulan lalu",
    approveMobileOnly: "Setujui lewat Aplikasi HP",
    amount: "Rp 18.500.000",
    tooltips: {
      f0: { label: "Cukup Kirim File", body: "Foto nota, PDF, atau invoice" },
      f1: { label: "Tanpa Isi Form", body: "Laras langsung membaca invoicenya" },
      f2: { label: "Isian Draf Otomatis", body: "Terisi otomatis dan bisa diedit" },
      f3: { label: "Konfirmasi Sekali Klik", body: "Tinjau sebelum dikirim ke atasan" },
      f4: { label: "Diteruskan Lengkap", body: "Masuk ke Finance, lalu approver akhir" },
    },
  },
};

function getChatCopy(lang: ChatLang, variant: ChatVariant) {
  return variant === "v3" ? CHAT_COPY_V3[lang] : CHAT_COPY[lang];
}

// ── Smooth Eased Scroll Helper ───────────────────────────────────────────────

function animateScrollTo(
  el: HTMLElement,
  targetTop: number,
  durationMs: number,
  rafRef: { current: number | null },
) {
  if (rafRef.current !== null) {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  }

  const startTop = el.scrollTop;
  const delta = targetTop - startTop;
  if (Math.abs(delta) < 1 || durationMs <= 0) {
    el.scrollTop = targetTop;
    return;
  }

  const startTime = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - startTime) / durationMs);
    // Smooth quintic ease-out matching EASE_OUT feel
    const eased = 1 - Math.pow(1 - t, 4);
    el.scrollTop = startTop + delta * eased;
    if (t < 1) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
    }
  };
  rafRef.current = requestAnimationFrame(tick);
}

// ── Inline Micro-Icons Matching Laras Styleguide ─────────────────────────────

function AmberWarnIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="shrink-0"
    >
      <path
        d="M7.134 2.5C7.519 1.833 8.481 1.833 8.866 2.5L14.062 11.5C14.447 12.167 13.966 13 13.196 13H2.804C2.034 13 1.553 12.167 1.938 11.5L7.134 2.5Z"
        fill="#B45309"
      />
      <path d="M8 6V8.8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="10.8" r="0.8" fill="white" />
    </svg>
  );
}

function ExpenseBanknoteIcon() {
  return (
    <svg
      aria-hidden
      width="13"
      height="13"
      viewBox="0 0 20 20"
      fill="none"
      className="shrink-0"
    >
      <rect
        x="2"
        y="4.5"
        width="11.5"
        height="8"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="5.5"
        y="7.5"
        width="12.5"
        height="8.5"
        rx="2"
        fill="#0B1F33"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="11.75" cy="11.75" r="1.9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

// ── Shared Styleguide-Compliant Motion Primitives ────────────────────────────

/**
 * Exact Meet Laras header: Laras initial L + green online dot + Laras wordmark
 */
function ChatHeader({
  subtitle,
  showSubtitle = true,
}: {
  subtitle: string;
  showSubtitle?: boolean;
}) {
  return (
    <div className="flex w-full shrink-0 items-center border-b border-[#0B1F33]/8 px-6 py-4">
      <div className="flex items-center gap-3">
        <LarasInitialAvatar size="md" showOnline onlineRingClass="ring-[#F4F3EC]" />
        <div className="flex flex-col items-start text-left">
          <span className="text-[16px] leading-[22px] font-medium tracking-tight text-[#0B1F33]">
            Laras
          </span>
          {showSubtitle && subtitle && (
            <span className="text-[11px] leading-[15px] font-semibold text-[#14745A]">
              {subtitle}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function UserBubbleReveal({
  reduce,
  children,
}: {
  reduce: boolean;
  children: ReactNode;
}) {
  return (
    <motion.div
      layout="position"
      className="ml-auto flex max-w-[88%] origin-bottom-right flex-col items-end"
      initial={reduce ? false : { opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

function LarasBubbleReveal({
  reduce,
  delay = 0,
  children,
  showActions = false,
}: {
  reduce: boolean;
  delay?: number;
  children: ReactNode;
  showActions?: boolean;
}) {
  return (
    <motion.div
      layout="position"
      className="flex origin-bottom-left items-start gap-2.5 pr-3"
      initial={reduce ? false : { opacity: 0, y: 16, scale: 0.95 }}
      animate={
        reduce
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 1, y: 0, scale: [0.95, 1.012, 1] }
      }
      transition={{ duration: 0.56, delay: reduce ? 0 : delay, ease: EASE_OUT }}
    >
      <div className="mt-0.5 shrink-0">
        <LarasInitialAvatar size="sm" reduce={reduce} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="overflow-hidden rounded-[4px_16px_16px_16px] bg-white ring-1 ring-[#E5E3DA] shadow-[0_14px_34px_-10px_rgba(11,31,51,0.12),0_2px_6px_rgba(11,31,51,0.04)]">
          <div className="p-4">{children}</div>
        </div>
        {showActions && <ActionButtons />}
      </div>
    </motion.div>
  );
}

function LarasProcessingBubble({
  statusText,
  duration = 2.0,
  reduce,
}: {
  statusText: string;
  duration?: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      layout="position"
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.94 }}
      animate={
        reduce
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 1, y: 0, scale: [0.95, 1.018, 1.004] }
      }
      exit={reduce ? undefined : { opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.48, ease: EASE_OUT }}
      className="flex origin-bottom-left items-start gap-2.5"
    >
      <div className="mt-0.5 shrink-0">
        <LarasInitialAvatar size="sm" processing reduce={reduce} />
      </div>

      <div className="relative overflow-hidden rounded-[4px_16px_16px_16px] bg-[#EDF6F7] px-4 py-3 ring-1 ring-[#3C9FB0]/28 shadow-[0_12px_28px_-10px_rgba(11,31,51,0.12)]">
        {!reduce && (
          <motion.div
            aria-hidden
            className="absolute top-0 left-0 h-[2.5px] w-full origin-left"
            style={{ background: LARAS_SIGNATURE_GRADIENT }}
            initial={{ scaleX: 0.12 }}
            animate={{ scaleX: [0.12, 0.86, 1] }}
            transition={{ duration, ease: EASE_OUT }}
          />
        )}
        <div className="flex items-center gap-2">
          <LarasAiDots size={15} animate={!reduce} tone="gradient" />
          <span className="text-[12px] font-semibold tracking-tight text-[#0B1F33]">
            Laras
          </span>
          <span className="h-1 w-1 rounded-full bg-[#3C9FB0]" />
          <span className="text-[12.5px] font-medium text-[#285E6B]">
            {statusText}
          </span>
          {!reduce && (
            <span className="ml-0.5 inline-flex items-center gap-0.5" aria-hidden>
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  className="h-1 w-1 rounded-full bg-[#3C9FB0]"
                  animate={{ opacity: [0.25, 1, 0.25], y: [0, -1.5, 0] }}
                  transition={{
                    duration: 1.0,
                    repeat: Infinity,
                    delay: dot * 0.18,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function StaggerReveal({
  index,
  reduce,
  children,
  className = "",
}: {
  index: number;
  reduce: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: reduce ? 0 : 0.1 + index * 0.085,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Satisfying tactile click-trigger button (replaces floating SVG pointers).
 * Plays a spring press-release, expanding teal ripple ring, and sheen sweep.
 */
function ClickTriggerButton({
  triggered,
  completed = false,
  reduce,
  className = "",
  style,
  ringRadius = "14px",
  children,
}: {
  triggered: boolean;
  completed?: boolean;
  reduce: boolean;
  className?: string;
  style?: CSSProperties;
  ringRadius?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      className={`relative select-none transition-opacity duration-300 ${
        completed ? "opacity-70" : "opacity-100"
      } ${className}`}
      style={style}
      animate={
        triggered && !reduce
          ? { scale: [1, 0.93, 1.02, 1] }
          : { scale: 1 }
      }
      transition={{
        duration: 0.46,
        times: [0, 0.3, 0.68, 1],
        ease: EASE_OUT,
      }}
    >
      {/* Expanding outer ripple ring */}
      <AnimatePresence>
        {triggered && !reduce && (
          <motion.span
            key="click-ring"
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              borderRadius: ringRadius,
              border: "2px solid rgba(60, 159, 176, 0.75)",
            }}
            initial={{ opacity: 0.9, scale: 0.96 }}
            animate={{ opacity: 0, scale: 1.18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.56, ease: EASE_OUT }}
          />
        )}
      </AnimatePresence>

      {/* Subtle inner press burst + highlight sheen */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ borderRadius: ringRadius }}
      >
        <AnimatePresence>
          {triggered && !reduce && (
            <>
              <motion.span
                key="click-burst"
                aria-hidden
                className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/35"
                initial={{ opacity: 0.72, scale: 0.25 }}
                animate={{ opacity: 0, scale: 4.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.52, ease: EASE_OUT }}
              />
              <motion.span
                key="click-sheen"
                aria-hidden
                className="absolute inset-y-0 -left-1/3 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/32 to-transparent"
                initial={{ x: "-40%", opacity: 0 }}
                animate={{ x: "320%", opacity: [0, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.52, ease: EASE_OUT }}
              />
            </>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex w-full items-center justify-center gap-2">
        {children}
      </div>
    </motion.div>
  );
}

function ActionButtons() {
  return (
    <div className="mt-0.5 flex items-center gap-1.5 pl-1 opacity-75">
      {[imgThumbUp, imgThumbDown, imgCopy, imgReply].map((src, i) => (
        <div key={i} className="p-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="h-4 w-4" src={src} />
        </div>
      ))}
    </div>
  );
}

function ProofAttachments({
  compact = false,
  lang = "id",
  singleCard = false,
}: {
  compact?: boolean;
  lang?: ChatLang;
  singleCard?: boolean;
}) {
  const h = compact ? 58 : 68;
  return (
    <div className="flex items-center gap-2">
      {/* 1. Physical receipt photo */}
      <div
        className="relative shrink-0 overflow-hidden"
        style={{
          width: h,
          height: h,
          border: "1px solid #E5E3DA",
          borderRadius: 10,
          background: "#fff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Printed receipt"
          className="absolute inset-0 h-full w-full object-cover"
          src={imgReceipt}
        />
        {!compact && (
          <div className="absolute top-1 right-1 h-4 w-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="h-full w-full" src={imgXCircle} />
          </div>
        )}
      </div>

      {!singleCard && (
        <>
          {/* 2. Vendor PDF invoice */}
          <div
            className="flex shrink-0 flex-col justify-between p-2 text-left"
            style={{
              width: compact ? 128 : 142,
              height: h,
              border: "1px solid #E5E3DA",
              borderRadius: 10,
              background: "#FAF9F5",
            }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wide uppercase"
                style={{ background: "#FFF7ED", color: "#9A4A17" }}
              >
                PDF
              </span>
              <span className="truncate text-[11px] font-semibold text-[#0B1F33]">
                INV-042.pdf
              </span>
            </div>
            <span className="truncate text-[10px] text-[#667085]">
              PT Sumber Kertas
            </span>
          </div>

          {/* 3. Marketplace screenshot */}
          <div
            className="flex shrink-0 flex-col justify-between p-2 text-left"
            style={{
              width: compact ? 128 : 142,
              height: h,
              border: "1px solid #E5E3DA",
              borderRadius: 10,
              background: "#E9F3EC",
            }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wide uppercase"
                style={{ background: "#E9F3EC", color: "#0D5240" }}
              >
                IMG
              </span>
              <span className="truncate text-[11px] font-semibold text-[#0B1F33]">
                order-chat.png
              </span>
            </div>
            <span className="truncate text-[10px] text-[#475467]">
              {lang === "id" ? "Screenshot Belanja" : "Marketplace Screenshot"}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Clean minimal Floating Tooltip Card:
 * Pure white surface, 1px warm border (#E5E3DA), soft deep-navy shadow,
 * no top gradient line and no dot-matrix icon.
 * Reveal animation + subtle continuous floating motion.
 */
function FloatingTooltip({
  label,
  body,
  style,
  reduce,
}: {
  label: string;
  body: string;
  style?: CSSProperties;
  reduce: boolean;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute z-30 text-left"
      style={style}
      initial={reduce ? false : { opacity: 0, scale: 0.93, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.95, y: 6 }}
      transition={{ duration: 0.46, ease: EASE_OUT }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -4.5, 0] }}
        transition={
          reduce
            ? undefined
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="rounded-[14px] bg-white px-3.5 py-2.5 ring-1 ring-[#E5E3DA] shadow-[0_16px_32px_-8px_rgba(11,31,51,0.16),0_2px_6px_rgba(11,31,51,0.06)]"
      >
        <p className="text-[10.5px] leading-[15px] font-semibold tracking-tight whitespace-nowrap text-[#667085]">
          {label}
        </p>
        <p className="mt-0.5 text-[12.5px] leading-[17px] font-semibold tracking-tight whitespace-nowrap text-[#0B1F33]">
          {body}
        </p>
      </motion.div>
    </motion.div>
  );
}

// ── Continuous Conversation Timeline (19 sequential steps, ~36.5s cycle) ─────
//
// Stage 0 (Dot 0): Greeting + Compose & Send
//   0: Greeting bubble reveals
//   1: Attachment + prompt appear in input bar
//   2: Tooltip 0 reveals
//   3: Send button click-trigger fires
//
// Stage 1 (Dot 1): User Sends File + Laras Processing
//   4: User message bubble (attachment + prompt) appends & scrolls up
//   5: Laras Processing #1 (reading file) appends & scrolls up
//   6: Tooltip 1 reveals
//
// Stage 2 (Dot 2): Extracted Draft Fields + Click Confirm
//   7: Laras Draft Summary bubble replaces Processing #1 & scrolls up
//   8: Tooltip 2 reveals
//   9: Confirm button click-trigger fires
//
// Stage 3 (Dot 3): User Confirms + Processing + Draft Memo + Click Submit
//  10: User Confirm bubble appends & scrolls up
//  11: Laras Processing #2 (preparing memo) appends & scrolls up
//  12: Laras Draft Memo bubble replaces Processing #2 & scrolls up
//  13: Tooltip 3 reveals
//  14: Submit button click-trigger fires
//
// Stage 4 (Dot 4): User Submits + Processing + Submitted Memo & Flag + Hold
//  15: User Submit bubble appends & scrolls up
//  16: Laras Processing #3 (comparing October rent) appends & scrolls up
//  17: Laras Submitted Memo + Anomaly Flag replaces Processing #3 & scrolls up
//  18: Tooltip 4 reveals & holds for comfortable reading before loop

const TOTAL_STAGES = 5;
const STAGE_START_STEPS = [0, 4, 7, 10, 15] as const;

// Duration (ms) spent in each step before advancing to the next step
const STEP_DURATIONS: number[] = [
  1650, // 0: Greeting reveal
  850,  // 1: Attachment + prompt in input bar
  3000, // 2: Tooltip 0 + reading hold
  800,  // 3: Send button click trigger
  900,  // 4: User bubble sent
  700,  // 5: Processing #1 starts
  3000, // 6: Processing #1 + Tooltip 1
  1000, // 7: Extracted Draft Summary reveals
  4800, // 8: Tooltip 2 + reading draft fields
  800,  // 9: Confirm button click trigger
  750,  // 10: User Confirm bubble
  1750, // 11: Processing #2 (preparing draft memo)
  1000, // 12: Draft Memo Card reveals
  5000, // 13: Tooltip 3 + reading draft memo
  800,  // 14: Submit button click trigger
  750,  // 15: User Submit bubble
  1950, // 16: Processing #3 (comparing October rent)
  1000, // 17: Submitted Memo + Flag reveals
  6500, // 18: Tooltip 4 + final reading hold before looping
];

function getStageForStep(step: number): number {
  if (step < 4) return 0;
  if (step < 7) return 1;
  if (step < 10) return 2;
  if (step < 15) return 3;
  return 4;
}

// ── Tooltip per stage ────────────────────────────────────────────────────────

type TooltipDef = { key: string; label: string; body: string; style: CSSProperties };

function getTooltipForStep(
  step: number,
  lang: ChatLang,
  variant: ChatVariant,
  scale: number,
): TooltipDef | null {
  const t = getChatCopy(lang, variant).tooltips;
  const inset = scale < 0.9;
  const isV3 = variant === "v3";

  if (step >= 2 && step <= 3) {
    return {
      key: `t0-${lang}`,
      label: t.f0.label,
      body: t.f0.body,
      style: isV3
        ? { right: inset ? 16 : -18, top: 224, width: "max-content", maxWidth: 290 }
        : { left: 374, top: 272, width: "max-content", maxWidth: 260 },
    };
  }
  if (step === 6) {
    return {
      key: `t1-${lang}`,
      label: t.f1.label,
      body: t.f1.body,
      style: isV3
        ? { left: inset ? 16 : -22, top: 112, width: "max-content", maxWidth: 290 }
        : { left: inset ? 16 : -22, top: 380, width: "max-content", maxWidth: 260 },
    };
  }
  if (step >= 8 && step <= 9) {
    return {
      key: `t2-${lang}`,
      label: t.f2.label,
      body: t.f2.body,
      style: isV3
        ? { right: inset ? 16 : -18, top: 74, width: "max-content", maxWidth: 290 }
        : { right: inset ? 16 : -18, top: 364, width: "max-content", maxWidth: 260 },
    };
  }
  if (step >= 13 && step <= 14) {
    return {
      key: `t3-${lang}`,
      label: t.f3.label,
      body: t.f3.body,
      style: isV3
        ? { left: inset ? 16 : -22, top: 76, width: "max-content", maxWidth: 290 }
        : { left: inset ? 16 : -22, top: 146, width: "max-content", maxWidth: 260 },
    };
  }
  if (step >= 18) {
    return {
      key: `t4-${lang}`,
      label: t.f4.label,
      body: t.f4.body,
      style: isV3
        ? { right: inset ? 16 : -18, top: 78, width: "max-content", maxWidth: 290 }
        : { right: inset ? 16 : -18, top: 388, width: "max-content", maxWidth: 260 },
    };
  }
  return null;
}

// ── Main Component (646 x 710 base, responsive scale) ───────────────────────

const BASE_W = 646;
const BASE_H = 710;

export function ChatSimulation({
  lang = "en",
  variant = "default",
  showSubtitle = true,
  delayMultiplier = 1,
  heroSectionId,
}: {
  lang?: ChatLang;
  variant?: ChatVariant;
  showSubtitle?: boolean;
  delayMultiplier?: number;
  heroSectionId?: string;
}) {
  const reduce = Boolean(useReducedMotion());
  const [step, setStep] = useState(reduce ? 18 : 0);
  const [cycleKey, setCycleKey] = useState(0);
  const [scale, setScale] = useState(1);
  const [isVisible, setIsVisible] = useState(!heroSectionId);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const threadContentRef = useRef<HTMLDivElement>(null);
  const scrollRaf = useRef<number | null>(null);
  const stepRef = useRef(step);
  stepRef.current = step;

  const isPaused = !isVisible || isTabHidden;
  const c = getChatCopy(lang, variant);
  const activeStage = getStageForStep(step);

  // Initialize to completed view once if reduced motion is enabled (without blocking manual dot clicks)
  useEffect(() => {
    if (reduce) {
      setStep(18);
    }
  }, [reduce]);

  // Step-by-step continuous timeline progression
  useEffect(() => {
    if (reduce || isPaused) return;

    const duration = Math.round(STEP_DURATIONS[step] * delayMultiplier);
    const timer = window.setTimeout(() => {
      if (step >= STEP_DURATIONS.length - 1) {
        setStep(0);
        setCycleKey((k) => k + 1);
      } else {
        setStep((s) => s + 1);
      }
    }, duration);

    return () => window.clearTimeout(timer);
  }, [step, lang, cycleKey, reduce, isPaused, delayMultiplier]);

  // Smoothly glide the chat thread upward whenever step changes or inner content grows
  // (handles AnimatePresence mode="wait" swaps where tall cards mount after ~480ms exit)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (step === 0) {
      if (scrollRaf.current !== null) {
        cancelAnimationFrame(scrollRaf.current);
        scrollRaf.current = null;
      }
      el.scrollTop = 0;
      return;
    }

    const scrollToLatest = () => {
      const target = Math.max(0, el.scrollHeight - el.clientHeight);
      if (reduce) {
        el.scrollTop = target;
      } else {
        animateScrollTo(el, target, 620, scrollRaf);
      }
    };

    const t1 = window.setTimeout(scrollToLatest, 40);
    const t2 = window.setTimeout(scrollToLatest, 540);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [step, cycleKey, lang, variant, reduce]);

  // Observe thread content height so any newly mounted tall card always scrolls cleanly into view
  useEffect(() => {
    const scrollEl = scrollRef.current;
    const contentEl = threadContentRef.current;
    if (!scrollEl || !contentEl || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(() => {
      if (stepRef.current === 0) return;
      const target = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
      if (target <= scrollEl.scrollTop + 2) return;
      if (reduce) {
        scrollEl.scrollTop = target;
      } else {
        animateScrollTo(scrollEl, target, 580, scrollRaf);
      }
    });
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, [cycleKey, lang, variant, reduce]);

  // Cancel any in-flight scroll animation on unmount
  useEffect(() => {
    return () => {
      if (scrollRaf.current !== null) {
        cancelAnimationFrame(scrollRaf.current);
      }
    };
  }, []);

  // Responsive scaling + viewport/tab visibility pause
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      setScale(Math.min(1, w / BASE_W));
    });
    ro.observe(el);

    const observeTarget = heroSectionId
      ? document.getElementById(heroSectionId) ?? el
      : el;

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              const inView = entry.isIntersecting;
              setIsVisible(inView);
              if (heroSectionId && inView && !reduce) {
                setStep(0);
                setCycleKey((k) => k + 1);
              }
            },
            {
              threshold: heroSectionId ? 0.15 : 0,
            },
          )
        : null;
    io?.observe(observeTarget);

    const onVis = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [heroSectionId, reduce]);

  const tooltipDef = getTooltipForStep(step, lang, variant, scale);

  // Derived UI states for the continuous thread
  const showComposingInInput = step >= 1 && step <= 3;
  const sendTriggered = !reduce && step === 3;
  const isLarasProcessing = step === 5 || step === 6 || step === 11 || step === 16;

  const showUserSent = step >= 4;
  const showProcessing1 = step === 5 || step === 6;
  const showDraftSummary = step >= 7;
  const confirmTriggered = !reduce && step === 9;
  const confirmCompleted = step >= 10;

  const showUserConfirm = step >= 10;
  const showProcessing2 = step === 11;
  const showDraftMemo = step >= 12;
  const submitTriggered = !reduce && step === 14;
  const submitCompleted = step >= 15;

  const showUserSubmit = step >= 15;
  const showProcessing3 = step === 16;
  const showSubmittedMemo = step >= 17;

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-[646px]">
      <div className="relative" style={{ height: BASE_H * scale, marginBottom: 8 }}>
        <div
          className="absolute top-0 left-1/2 origin-top"
          style={{
            width: BASE_W,
            transform: `translateX(-50%) scale(${scale})`,
          }}
        >
          {/* Outer frosted ring: relative + overflow visible so floating tooltips can overhang */}
          <div
            className="relative rounded-[42px] p-3 text-left"
            style={{ background: "rgba(255,255,255,0.42)", textAlign: "left" }}
          >
            <AnimatePresence>
              {tooltipDef && (
                <FloatingTooltip
                  key={tooltipDef.key}
                  label={tooltipDef.label}
                  body={tooltipDef.body}
                  style={tooltipDef.style}
                  reduce={reduce}
                />
              )}
            </AnimatePresence>

            {/* Warm Paper Chat Stage Card */}
            <div
              className="relative flex flex-col overflow-hidden text-left ring-1 ring-inset ring-[#E5E3DA]"
              style={{
                width: 622,
                height: 670,
                borderRadius: 34,
                background: HERO_STAGE_BG,
                textAlign: "left",
                boxShadow:
                  "0px 24px 80px -12px rgba(11, 31, 51, 0.24), 0px 4px 16px rgba(11, 31, 51, 0.08)",
              }}
            >
              <ChatHeader
                subtitle={c.subtitle}
                showSubtitle={showSubtitle}
              />

              {/* Continuous Accumulating Chat Thread (glides upward smoothly) */}
              <div className="relative min-h-0 flex-1 overflow-hidden">
                {/* Soft top fade so older messages glide smoothly into header */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(244, 243, 236, 0.92) 0%, rgba(244, 243, 236, 0) 100%)",
                  }}
                />

                <div
                  ref={scrollRef}
                  className="h-full overflow-y-auto px-5 pt-4 pb-5"
                  style={{ scrollbarWidth: "none" }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`thread-${cycleKey}-${lang}-${variant}`}
                      ref={threadContentRef}
                      initial={reduce ? false : { opacity: 0, y: 10, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="flex flex-col gap-4"
                    >
                    {/* 1. Laras Greeting Bubble */}
                    <LarasBubbleReveal reduce={reduce} delay={0.08} showActions={step >= 1 || reduce}>
                      <p className="text-left text-[13.5px] leading-[22px] text-[#344054]">
                        {c.greeting}
                      </p>
                    </LarasBubbleReveal>

                    {/* 2. User Sends File + Prompt */}
                    {showUserSent && (
                      <UserBubbleReveal reduce={reduce}>
                        <div
                          className="flex flex-col items-end gap-2.5 rounded-[18px_4px_18px_18px] px-4 py-3 text-[#0B1F33] ring-1 ring-[#0B1F33]/6 shadow-[0_8px_22px_-8px_rgba(11,31,51,0.12)]"
                          style={{ background: LARAS_USER_BUBBLE_BG }}
                        >
                          <ProofAttachments
                            compact
                            lang={lang}
                            singleCard={variant === "v3"}
                          />
                          <p className="text-left text-[13.5px] leading-[20px] font-medium text-[#0B1F33]">
                            {c.userPrompt}
                          </p>
                        </div>
                      </UserBubbleReveal>
                    )}

                    {/* 3. Laras Processing #1 -> Extracted Draft Summary */}
                    <AnimatePresence mode="wait">
                      {showProcessing1 && (
                        <LarasProcessingBubble
                          key="proc-1"
                          statusText={c.typing}
                          duration={3.3}
                          reduce={reduce}
                        />
                      )}

                      {showDraftSummary && (
                        <LarasBubbleReveal key="draft-summary" reduce={reduce} showActions>
                          <div className="flex flex-col gap-3">
                            <p className="text-left text-[13.5px] leading-[20px] text-[#344054]">
                              {c.f3Reply}
                            </p>

                            {/* Draft Fields Table */}
                            <StaggerReveal index={0} reduce={reduce}>
                              <div className="flex flex-col overflow-hidden rounded-[12px] border border-[#E5E3DA] bg-white">
                                <div className="flex items-center justify-between border-b border-[#ECEEF2] bg-[#FAF9F5] px-3.5 py-2">
                                  <div className="flex items-center gap-1.5">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      alt=""
                                      className="h-[14px] w-[14px] opacity-75"
                                      src={imgFile}
                                    />
                                    <span className="text-[11.5px] leading-[18px] font-medium whitespace-nowrap text-[#475467]">
                                      {c.tableHeader}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      alt=""
                                      className="h-[12px] w-[12px] opacity-70"
                                      src={imgPencil}
                                    />
                                    <span className="text-[11px] leading-[18px] font-semibold text-[#667085]">
                                      {c.editable}
                                    </span>
                                  </div>
                                </div>

                                {c.summaryRows.map((row, i, arr) => (
                                  <StaggerReveal
                                    key={row.label}
                                    index={i + 1}
                                    reduce={reduce}
                                    className={`flex items-center justify-between gap-3 px-3.5 py-2 ${
                                      i < arr.length - 1 ? "border-b border-[#ECEEF2]" : ""
                                    }`}
                                  >
                                    <span className="text-[12.5px] leading-[19px] whitespace-nowrap text-[#667085]">
                                      {row.label}
                                    </span>

                                    <div className="flex flex-col items-end">
                                      <div className="flex items-center gap-1.5">
                                        <span
                                          className={`text-[12.5px] leading-[19px] whitespace-nowrap text-[#0B1F33] ${
                                            row.bold
                                              ? "font-mono font-bold tabular-nums"
                                              : "font-medium"
                                          }`}
                                        >
                                          {row.value}
                                        </span>
                                        {row.warnSuggestion && <AmberWarnIcon size={13} />}
                                      </div>
                                      {row.suggested && (
                                        <span className="inline-flex items-center gap-1 text-[10.5px] leading-[14px] font-medium whitespace-nowrap text-[#285E6B]">
                                          <span className="h-1.5 w-1.5 rounded-full bg-[#3C9FB0]" />
                                          {c.suggestionLabel}
                                        </span>
                                      )}
                                    </div>
                                  </StaggerReveal>
                                ))}
                              </div>
                            </StaggerReveal>

                            {/* Confirm CTA with ClickTriggerEffect */}
                            <StaggerReveal index={c.summaryRows.length + 1} reduce={reduce}>
                              <ClickTriggerButton
                                triggered={confirmTriggered}
                                completed={confirmCompleted}
                                reduce={reduce}
                                ringRadius="14px"
                                className="flex w-full items-center justify-center rounded-[14px] px-4 py-2.5 text-white"
                                style={LARAS_RAISED_BTN_PRIMARY_STYLE}
                              >
                                <span className="text-[13px] leading-[20px] font-semibold whitespace-nowrap text-white">
                                  {c.saveContinueBtn}
                                </span>
                              </ClickTriggerButton>
                            </StaggerReveal>
                          </div>
                        </LarasBubbleReveal>
                      )}
                    </AnimatePresence>

                    {/* 4. User Confirms */}
                    {showUserConfirm && (
                      <UserBubbleReveal reduce={reduce}>
                        <div
                          className="rounded-[16px_4px_16px_16px] px-4 py-2 text-[#0B1F33] ring-1 ring-[#0B1F33]/6 shadow-[0_8px_20px_-8px_rgba(11,31,51,0.12)]"
                          style={{ background: LARAS_USER_BUBBLE_BG }}
                        >
                          <p className="text-left text-[13px] leading-[20px] font-medium whitespace-nowrap text-[#0B1F33]">
                            {c.saveContinueBtn}
                          </p>
                        </div>
                      </UserBubbleReveal>
                    )}

                    {/* 5. Laras Processing #2 -> Draft Memo Card */}
                    <AnimatePresence mode="wait">
                      {showProcessing2 && (
                        <LarasProcessingBubble
                          key="proc-2"
                          statusText={c.processingMemo}
                          duration={1.65}
                          reduce={reduce}
                        />
                      )}

                      {showDraftMemo && (
                        <LarasBubbleReveal key="draft-memo" reduce={reduce} showActions>
                          <div className="flex flex-col gap-2.5">
                            <p className="text-left text-[13.5px] leading-[20px] font-medium text-[#0B1F33]">
                              {c.f4ReadyTitle}
                            </p>

                            <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#E5E3DA] bg-[#FAF9F5] p-3.5">
                              <StaggerReveal
                                index={0}
                                reduce={reduce}
                                className="flex items-center justify-between gap-2"
                              >
                                <div className="flex items-center gap-1.5">
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F33] px-2.5 py-0.5 text-[10px] leading-[16px] font-bold tracking-[0.03em] text-white">
                                    {variant === "v3" ? (
                                      <ExpenseBanknoteIcon />
                                    ) : (
                                      /* eslint-disable-next-line @next/next/no-img-element */
                                      <img alt="" className="h-3 w-3" src={imgReceiptRefund} />
                                    )}
                                    {c.badgeExpense}
                                  </span>
                                  <span className="rounded-full bg-[#F4F3EC] px-2.5 py-0.5 text-[11px] leading-[16px] font-semibold text-[#475467] ring-1 ring-[#E5E3DA]">
                                    {c.badgeDraft}
                                  </span>
                                </div>
                                <span className="font-mono text-[15px] leading-[22px] font-bold whitespace-nowrap text-[#0B1F33] tabular-nums">
                                  {c.amount}
                                </span>
                              </StaggerReveal>

                              <StaggerReveal index={1} reduce={reduce} className="mt-2">
                                <div className="flex items-center gap-1.5">
                                  <p className="text-[14.5px] leading-[21px] font-semibold text-[#0B1F33]">
                                    {c.memoTitle}
                                  </p>
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    alt=""
                                    className="h-3.5 w-3.5 opacity-55"
                                    src={imgExternalLink}
                                  />
                                </div>
                                <div className="mt-1 flex items-center justify-between">
                                  <span className="text-[11.5px] leading-[17px] font-medium text-[#667085]">
                                    {c.itemsMeta}
                                  </span>
                                  <div className="flex items-center gap-1">
                                    <span className="text-[11.5px] leading-[17px] font-medium text-[#0B1F33]">
                                      {c.filesLink}
                                    </span>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      alt=""
                                      className="h-3 w-3 opacity-65"
                                      src={imgExternalLink}
                                    />
                                  </div>
                                </div>
                              </StaggerReveal>

                              <StaggerReveal
                                index={2}
                                reduce={reduce}
                                className="mt-2.5 flex items-center justify-between border-y border-dashed border-[#E5E3DA] py-2"
                              >
                                <span className="text-[10px] font-semibold tracking-[0.05em] text-[#667085]">
                                  {c.memoNumberLabel}
                                </span>
                                <span className="font-mono text-[12px] font-semibold text-[#0B1F33] tabular-nums">
                                  {c.memoNumberValue}
                                </span>
                              </StaggerReveal>

                              <StaggerReveal
                                index={3}
                                reduce={reduce}
                                className="mt-3 flex items-center gap-2.5"
                              >
                                <div
                                  className="flex min-w-[84px] items-center justify-center rounded-[14px] px-4 py-2"
                                  style={LARAS_RAISED_BTN_SECONDARY_STYLE}
                                >
                                  <span className="text-[13px] leading-[20px] font-medium text-[#1E3854]">
                                    {c.saveBtn}
                                  </span>
                                </div>

                                <ClickTriggerButton
                                  triggered={submitTriggered}
                                  completed={submitCompleted}
                                  reduce={reduce}
                                  ringRadius="14px"
                                  className="flex flex-1 items-center justify-center rounded-[14px] px-4 py-2 text-white"
                                  style={LARAS_RAISED_BTN_PRIMARY_STYLE}
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img alt="" className="h-3.5 w-3.5" src={imgSubmitIcon} />
                                  <span className="text-[13px] leading-[20px] font-semibold whitespace-nowrap text-white">
                                    {c.submitBtn}
                                  </span>
                                </ClickTriggerButton>
                              </StaggerReveal>
                            </div>
                          </div>
                        </LarasBubbleReveal>
                      )}
                    </AnimatePresence>

                    {/* 6. User Submits */}
                    {showUserSubmit && (
                      <UserBubbleReveal reduce={reduce}>
                        <div
                          className="rounded-[16px_4px_16px_16px] px-4 py-2 text-[#0B1F33] ring-1 ring-[#0B1F33]/6 shadow-[0_8px_20px_-8px_rgba(11,31,51,0.12)]"
                          style={{ background: LARAS_USER_BUBBLE_BG }}
                        >
                          <p className="text-left text-[13px] leading-[20px] font-medium whitespace-nowrap text-[#0B1F33]">
                            {c.submitBtn}
                          </p>
                        </div>
                      </UserBubbleReveal>
                    )}

                    {/* 7. Laras Processing #3 -> Submitted Memo + Anomaly Flag */}
                    <AnimatePresence mode="wait">
                      {showProcessing3 && (
                        <LarasProcessingBubble
                          key="proc-3"
                          statusText={c.processingAnalysis}
                          duration={1.85}
                          reduce={reduce}
                        />
                      )}

                      {showSubmittedMemo && (
                        <LarasBubbleReveal key="submitted-memo" reduce={reduce} showActions>
                          <div className="flex flex-col gap-2.5">
                            <p className="text-left text-[13px] leading-[19px] font-medium text-[#0B1F33]">
                              {c.f5SubmittedIntro}
                            </p>

                            <div
                              className="flex flex-col overflow-hidden rounded-[14px] border border-[#E5E3DA] bg-[#FAF9F5] p-3.5"
                              style={{ borderLeft: "3.5px solid #B45309" }}
                            >
                              <StaggerReveal
                                index={0}
                                reduce={reduce}
                                className="flex items-center justify-between gap-2"
                              >
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D5240] px-2.5 py-0.5 text-[10px] leading-[16px] font-bold tracking-[0.03em] text-white">
                                  {variant === "v3" ? (
                                    <ExpenseBanknoteIcon />
                                  ) : (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img alt="" className="h-3 w-3" src={imgReceiptRefund} />
                                  )}
                                  {c.badgeExpense}
                                </span>
                                <span className="font-mono text-[15px] leading-[22px] font-bold whitespace-nowrap text-[#0B1F33] tabular-nums">
                                  {c.amount}
                                </span>
                              </StaggerReveal>

                              <StaggerReveal index={1} reduce={reduce} className="mt-2">
                                <p className="text-left text-[14px] leading-[20px] font-bold text-[#0B1F33]">
                                  {c.memoTitle}
                                </p>
                                <p className="mt-0.5 text-left text-[11.5px] leading-[17px] font-medium text-[#667085]">
                                  {c.requestedBy}
                                  <span className="mx-1.5 text-[#E5E3DA]">•</span>
                                  <span className="font-semibold text-[#9A4A17]">
                                    {c.expiresIn}
                                  </span>
                                </p>
                              </StaggerReveal>

                              <StaggerReveal
                                index={2}
                                reduce={reduce}
                                className="mt-2.5 border-t border-dashed border-[#E5E3DA] pt-2"
                              >
                                <div className="flex items-center gap-1.5">
                                  <LarasAiDots size={12} tone="gradient" />
                                  <span className="text-[10px] font-bold tracking-[0.05em] text-[#475467]">
                                    {c.summaryByLarasLabel}
                                  </span>
                                </div>
                                <p className="mt-1 text-left text-[12px] leading-[18px] text-[#344054]">
                                  {c.summaryByLarasBody}
                                </p>
                              </StaggerReveal>

                              <StaggerReveal
                                index={3}
                                reduce={reduce}
                                className="mt-2.5 flex items-center"
                              >
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-2.5 py-1 ring-1 ring-[#F5D0A9]">
                                  <AmberWarnIcon size={12} />
                                  <span className="text-[11px] leading-[15px] font-semibold text-[#9A4A17]">
                                    {c.flagPill}
                                  </span>
                                </span>
                              </StaggerReveal>

                              <StaggerReveal
                                index={4}
                                reduce={reduce}
                                className="mt-2.5 flex items-center justify-between"
                              >
                                <span className="font-mono text-[11px] font-medium text-[#667085] tabular-nums">
                                  {c.memoNumberValue}
                                </span>
                                <span className="text-[11.5px] font-semibold text-[#0D5240]">
                                  {c.approveMobileOnly}
                                </span>
                              </StaggerReveal>
                            </div>
                          </div>
                        </LarasBubbleReveal>
                      )}
                    </AnimatePresence>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Persistent Bottom Input Bar (smoothly expands for Stage 0 compose) */}
              <div className="w-full shrink-0 px-5 pt-1.5 pb-6">
                <motion.div
                  layout
                  animate={
                    showComposingInInput && !reduce
                      ? { borderColor: "rgba(177, 91, 16, 0.55)" }
                      : { borderColor: "#E5E3DA" }
                  }
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="flex flex-col gap-2 rounded-[22px] border bg-white px-3.5 py-2.5 shadow-[0_8px_22px_-10px_rgba(11,31,51,0.09)]"
                >
                  <AnimatePresence initial={false}>
                    {showComposingInInput && (
                      <motion.div
                        key="compose-attachments"
                        initial={reduce ? false : { opacity: 0, height: 0, y: 6 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, height: 0, y: -4 }}
                        transition={{ duration: 0.38, ease: EASE_OUT }}
                        className="overflow-hidden pt-0.5"
                      >
                        <ProofAttachments lang={lang} singleCard={variant === "v3"} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center gap-2.5">
                    <div className="shrink-0 p-1.5 opacity-75">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img alt="" className="h-5 w-5" src={imgPlus} />
                    </div>

                    <div className="min-w-0 flex-1 text-left">
                      {showComposingInInput ? (
                        <motion.p
                          key="compose-prompt"
                          initial={reduce ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.32, ease: EASE_OUT }}
                          className="truncate text-[14px] leading-[22px] font-medium text-[#0B1F33]"
                        >
                          {c.userPrompt}
                        </motion.p>
                      ) : (
                        <p className="truncate text-[14px] leading-[22px] font-medium text-[#667085]">
                          {c.placeholder}
                        </p>
                      )}
                    </div>

                    <ClickTriggerButton
                      triggered={sendTriggered}
                      reduce={reduce}
                      ringRadius="13px"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[13px]"
                      style={{ backgroundImage: LARAS_SIGNATURE_GRADIENT }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt=""
                        className={isLarasProcessing ? "h-5 w-5" : "h-4 w-4"}
                        src={isLarasProcessing ? imgStop : imgPaperAirplane}
                      />
                    </ClickTriggerButton>
                  </div>
                </motion.div>
              </div>

              {/* Clickable Progress dots (mapped to the 5 stages) */}
              <div
                className="absolute flex items-center gap-1.5"
                style={{ bottom: 10, left: "50%", transform: "translateX(-50%)" }}
              >
                {Array.from({ length: TOTAL_STAGES }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Preview step ${i + 1}`}
                    onClick={() => {
                      const targetStep = STAGE_START_STEPS[i];
                      setStep(targetStep);
                      if (i === 0) {
                        setCycleKey((k) => k + 1);
                      }
                    }}
                    className="cursor-pointer p-0.5"
                  >
                    <span
                      className="block"
                      style={{
                        width: activeStage === i ? 16 : 6,
                        height: 6,
                        borderRadius: 9999,
                        background: activeStage === i ? "#0B1F33" : "#CFCBC0",
                        transition: "all 0.3s ease",
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatSimulation;
