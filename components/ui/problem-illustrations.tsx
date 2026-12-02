"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  ClockCountdown,
  FileText,
  HourglassMedium,
  LockOpen,
  Receipt,
  Sparkle,
  Warning,
  WarningCircle,
  WifiHigh,
} from "@phosphor-icons/react";
import type { ChatLang } from "@/components/ui/chat-simulation";
import {
  EASE_OUT,
  FloatingTag,
  IllustrationStage,
  StatusPill,
} from "@/components/ui/illustration-primitives";

const STAGE_W = 296;
const STAGE_H = 244;

const PROBLEM_ILLUSTRATION_COPY = {
  en: {
    c1: {
      rows: [
        {
          merchant: "Parking & Toll",
          status: "Missing receipt",
          amount: "Rp 85.000",
          tone: "alert" as const,
        },
        {
          merchant: "PT Sumber Kertas",
          status: "Needs manual entry",
          amount: "Rp 1.420.000",
          tone: "alert" as const,
        },
        {
          merchant: "Office Internet",
          status: "Pending in Excel",
          amount: "Rp 890.000",
          tone: "neutral" as const,
        },
      ],
      footer: "3 expenses waiting for manual input...",
    },
    c2: {
      invoice: "INV-2026-042",
      vendor: "PT Mitra Logistik",
      amount: "Rp 12.500.000",
      step1: "Submitted",
      step2: "Reviewed",
      step3: "Pending",
      date1: "Nov 12",
      date2: "Nov 12",
      date3: "4d late",
      flag: "Price +12% vs last month · Unchecked",
      waiting: "Waiting for approval",
    },
    c3: {
      chatLabel: "Public AI Chat",
      docLabel: "Pasted invoice",
      amount: "Rp 18.500.000",
      tagLeft: "No company rules",
      tagRight: "Unverified output",
      risk: "Sensitive data at risk",
    },
  },
  id: {
    c1: {
      rows: [
        {
          merchant: "Parkir & Tol",
          status: "Nota belum ada",
          amount: "Rp 85.000",
          tone: "alert" as const,
        },
        {
          merchant: "PT Sumber Kertas",
          status: "Perlu input manual",
          amount: "Rp 1.420.000",
          tone: "alert" as const,
        },
        {
          merchant: "Internet Kantor",
          status: "Menunggu di Excel",
          amount: "Rp 890.000",
          tone: "neutral" as const,
        },
      ],
      footer: "3 pengeluaran menunggu input manual...",
    },
    c2: {
      invoice: "INV-2026-042",
      vendor: "PT Mitra Logistik",
      amount: "Rp 12.500.000",
      step1: "Diajukan",
      step2: "Dicek",
      step3: "Tertahan",
      date1: "12 Nov",
      date2: "12 Nov",
      date3: "Telat 4h",
      flag: "Harga +12% dari bulan lalu · Lolos cek",
      waiting: "Menunggu persetujuan",
    },
    c3: {
      chatLabel: "Chat AI Publik",
      docLabel: "Invoice ditempel",
      amount: "Rp 18.500.000",
      tagLeft: "Tanpa aturan kantor",
      tagRight: "Jawaban menebak",
      risk: "Data sensitif berisiko",
    },
  },
} as const;

// ── Card 01: The Software Trap (Archetype B — Stacked Exception List) ────────

export function ManualWorkIllustration({ lang = "id" }: { lang?: ChatLang }) {
  const reduce = useReducedMotion();
  const c = PROBLEM_ILLUSTRATION_COPY[lang].c1;
  const rowIcons = [Receipt, FileText, WifiHigh] as const;

  return (
    <IllustrationStage width={STAGE_W} height={STAGE_H} tone="alert">
      <div className="flex h-full w-full flex-col justify-center gap-2 px-4 py-3.5">
        {c.rows.map((r, idx) => {
          const RowIcon = rowIcons[idx];
          const isAlert = r.tone === "alert";
          return (
            <motion.div
              key={r.merchant}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: 0.05 + idx * 0.08, ease: EASE_OUT }}
              className="flex items-center justify-between gap-2.5 rounded-xl bg-white px-3 py-2.5 shadow-[0_6px_18px_-6px_rgba(11,31,51,0.08),0_1px_2px_rgba(11,31,51,0.04)] ring-1 ring-[#E5E3DA] transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    isAlert
                      ? "bg-[#FFF7ED] text-[#B45309] ring-1 ring-[#F5D0A9]/70"
                      : "bg-[#F4F3EC] text-[#475467] ring-1 ring-[#E5E3DA]"
                  }`}
                >
                  <RowIcon size={14} weight="duotone" />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[10.5px] font-semibold tracking-tight text-[#0B1F33]">
                    {r.merchant}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-[9px] font-medium ${
                      isAlert ? "text-[#B45309]" : "text-[#667085]"
                    }`}
                  >
                    {r.status}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="text-[10.5px] font-semibold tracking-tight text-[#0B1F33] tabular-nums">
                  {r.amount}
                </span>
                {isAlert ? (
                  <WarningCircle
                    size={13}
                    weight="fill"
                    className="shrink-0 text-[#C2631A]"
                  />
                ) : (
                  <ClockCountdown
                    size={13}
                    weight="duotone"
                    className="shrink-0 text-[#98A2B3]"
                  />
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Bottom Status Bar (Archetype B signature) */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
          className="mt-0.5 flex items-center justify-center gap-1.5 rounded-xl bg-[#EFECE4]/90 px-3 py-2 text-[9.5px] font-semibold text-[#78350F] ring-1 ring-[#E5E3DA]"
        >
          <motion.span
            animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={
              reduce ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            }
            className="inline-flex text-[#B45309]"
          >
            <HourglassMedium size={12} weight="duotone" />
          </motion.span>
          <span className="truncate">{c.footer}</span>
        </motion.div>
      </div>
    </IllustrationStage>
  );
}

// ── Card 02: Manual Checks Fail (Archetype A — Focused Card + Alert Flag) ────

export function ApprovalWorkflowIllustration({ lang = "id" }: { lang?: ChatLang }) {
  const reduce = useReducedMotion();
  const c = PROBLEM_ILLUSTRATION_COPY[lang].c2;

  return (
    <IllustrationStage width={STAGE_W} height={STAGE_H} tone="alert">
      <div className="relative flex h-full w-full items-center justify-center px-4 py-4">
        {/* Main Focused Invoice & Approval Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT }}
          className="w-full -translate-y-2.5 overflow-hidden rounded-2xl bg-white p-3.5 shadow-[0_12px_28px_-8px_rgba(11,31,51,0.10),0_2px_6px_rgba(11,31,51,0.04)] ring-1 ring-[#E5E3DA] transition-transform duration-300 group-hover:-translate-y-3"
        >
          {/* Card Top Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF9F5] text-[#0B1F33] ring-1 ring-[#E5E3DA]">
                <FileText size={15} weight="duotone" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[10.5px] font-semibold tracking-tight text-[#0B1F33]">
                  {c.vendor}
                </p>
                <p className="mt-0.5 truncate font-mono text-[8.5px] text-[#667085]">
                  {c.invoice}
                </p>
              </div>
            </div>
            <p className="shrink-0 text-[11px] font-bold tracking-tight text-[#0B1F33] tabular-nums">
              {c.amount}
            </p>
          </div>

          {/* 3-Step Approval Progress (Emerald completed -> Amber stalled) */}
          <div className="relative mt-4 px-1">
            <div className="absolute top-2.5 right-7 left-7 h-[2px] rounded-full bg-[#ECEEF2]" />
            <motion.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT }}
              style={{ transformOrigin: "left center" }}
              className="absolute top-2.5 left-7 h-[2px] w-[calc(50%-28px)] rounded-full bg-[#14745A]"
            />

            <div className="relative grid grid-cols-3 text-center">
              <div className="flex flex-col items-center">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#14745A] text-white ring-4 ring-white">
                  <Check size={10} weight="bold" />
                </span>
                <span className="mt-1.5 text-[9px] font-semibold text-[#0B1F33]">
                  {c.step1}
                </span>
                <span className="text-[8px] text-[#667085]">{c.date1}</span>
              </div>

              <div className="flex flex-col items-center">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#14745A] text-white ring-4 ring-white">
                  <Check size={10} weight="bold" />
                </span>
                <span className="mt-1.5 text-[9px] font-semibold text-[#0B1F33]">
                  {c.step2}
                </span>
                <span className="text-[8px] text-[#667085]">{c.date2}</span>
              </div>

              <div className="flex flex-col items-center">
                <motion.span
                  animate={reduce ? undefined : { scale: [1, 1.1, 1] }}
                  transition={
                    reduce
                      ? undefined
                      : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFF7ED] ring-4 ring-white"
                >
                  <span className="h-2 w-2 rounded-full bg-[#C2631A]" />
                </motion.span>
                <span className="mt-1.5 text-[9px] font-semibold text-[#B45309]">
                  {c.step3}
                </span>
                <span className="font-mono text-[8px] font-semibold text-[#C2631A]">
                  {c.date3}
                </span>
              </div>
            </div>
          </div>

          {/* Unchecked Price Creep Strip */}
          <div className="mt-3.5 flex items-center gap-1.5 rounded-lg bg-[#FFF7ED] px-2.5 py-1.5 text-[8.5px] font-medium text-[#9A4A17] ring-1 ring-[#F5D0A9]/70">
            <WarningCircle size={12} weight="fill" className="shrink-0 text-[#C2631A]" />
            <span className="truncate">{c.flag}</span>
          </div>
        </motion.div>

        {/* Bottom-Right Floating Status Pill */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT }}
          className="absolute right-4 bottom-3.5 z-20 transition-transform duration-300 group-hover:-translate-y-1"
        >
          <StatusPill
            tone="alert"
            icon={<HourglassMedium size={12} weight="duotone" className="text-[#B45309]" />}
            className="px-3 py-1.5 text-[9.5px] shadow-[0_10px_22px_-6px_rgba(180,83,9,0.2)]"
          >
            {c.waiting}
          </StatusPill>
        </motion.div>
      </div>
    </IllustrationStage>
  );
}

// ── Card 03: Chatbots Fall Short (Archetype D — Document + Floating Pills) ───

export function ToolDilemmaIllustration({ lang = "id" }: { lang?: ChatLang }) {
  const reduce = useReducedMotion();
  const c = PROBLEM_ILLUSTRATION_COPY[lang].c3;

  return (
    <IllustrationStage width={STAGE_W} height={STAGE_H} tone="alert">
      <div className="relative flex h-full w-full items-center justify-center px-6 py-4">
        {/* Centered Muted Public AI Document Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT }}
          className="w-[196px] overflow-hidden rounded-2xl bg-white/95 p-3.5 shadow-[0_10px_26px_-8px_rgba(11,31,51,0.09)] ring-1 ring-[#E5E3DA]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#ECEEF2] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F4F3EC] text-[#667085]">
                <Sparkle size={11} weight="duotone" />
              </span>
              <span className="text-[10px] font-semibold text-[#475467]">
                {c.chatLabel}
              </span>
            </div>
            <LockOpen size={12} weight="duotone" className="text-[#C2631A]" />
          </div>

          <div className="mt-2.5 rounded-xl bg-[#FAF9F5] p-2.5 ring-1 ring-[#ECEAE2]">
            <p className="text-[8.5px] font-medium text-[#667085]">{c.docLabel}</p>
            <p className="mt-0.5 text-[15px] font-bold tracking-tight text-[#0B1F33] tabular-nums">
              {c.amount}
            </p>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#E5E3DA]" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#ECEAE2]" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#F5D0A9]" />
            </div>
          </div>
        </motion.div>

        {/* Top-Left Floating Tag */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -10, y: 4 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
          className="absolute top-3.5 left-3 z-20 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <FloatingTag
            icon={<span className="h-1.5 w-1.5 rounded-full bg-[#98A2B3]" />}
            label={c.tagLeft}
          />
        </motion.div>

        {/* Middle-Right Floating Tag */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 10, y: 4 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.26, ease: EASE_OUT }}
          className="absolute top-[98px] right-2.5 z-20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <FloatingTag
            icon={<WarningCircle size={12} weight="fill" className="text-[#C2631A]" />}
            label={c.tagRight}
          />
        </motion.div>

        {/* Bottom-Center Prominent Risk Anchor Pill (Archetype D signature) */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT }}
          className="absolute bottom-3.5 left-1/2 z-30 -translate-x-1/2 transition-transform duration-300 group-hover:-translate-y-1"
        >
          <div className="inline-flex items-center gap-2 rounded-xl bg-[#FFF7ED] px-3.5 py-2 text-[10px] font-semibold whitespace-nowrap text-[#9A4A17] shadow-[0_12px_24px_-6px_rgba(180,83,9,0.22)] ring-1 ring-[#F5D0A9]">
            <Warning size={14} weight="fill" className="shrink-0 text-[#C2631A]" />
            <span>{c.risk}</span>
          </div>
        </motion.div>
      </div>
    </IllustrationStage>
  );
}
