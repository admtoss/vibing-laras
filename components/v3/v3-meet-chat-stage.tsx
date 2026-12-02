"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CheckCircle,
  Clock,
  ClockCounterClockwise,
  FilePdf,
  Fingerprint,
  Image as ImageIcon,
  Pause,
  Play,
  Scales,
  ShieldCheck,
  Sparkle,
  WarningCircle,
} from "@phosphor-icons/react";
import { useEffect, useId, useState, type ReactNode } from "react";
import type { LangV3 } from "@/components/v3/v3-copy";
import {
  EASE_OUT,
  LARAS_SIGNATURE_GRADIENT,
  LarasGradientBar,
} from "@/components/ui/illustration-primitives";

export const EASE_UI = "cubic-bezier(0.2, 0.8, 0.2, 1)";

// Warm Paper (#F4F3EC) + subtle Laras 4-stop signature ambient corner wash (8–12%)
const STAGE_WASH: Record<number, string> = {
  1: "radial-gradient(ellipse 78% 70% at 14% 14%, rgba(177, 91, 16, 0.10) 0%, transparent 62%), radial-gradient(ellipse 76% 68% at 88% 86%, rgba(60, 159, 176, 0.11) 0%, transparent 64%), #F4F3EC",
  2: "radial-gradient(ellipse 78% 70% at 86% 16%, rgba(60, 159, 176, 0.11) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 14% 86%, rgba(20, 116, 90, 0.09) 0%, transparent 64%), #F4F3EC",
  3: "radial-gradient(ellipse 78% 70% at 84% 16%, rgba(177, 91, 16, 0.12) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 16% 86%, rgba(181, 126, 87, 0.10) 0%, transparent 64%), #F4F3EC",
  4: "radial-gradient(ellipse 78% 70% at 16% 16%, rgba(97, 144, 142, 0.11) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 86% 86%, rgba(60, 159, 176, 0.10) 0%, transparent 64%), #F4F3EC",
  5: "radial-gradient(ellipse 78% 70% at 14% 16%, rgba(20, 116, 90, 0.10) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 86% 86%, rgba(60, 159, 176, 0.11) 0%, transparent 64%), #F4F3EC",
  6: "radial-gradient(ellipse 78% 70% at 84% 14%, rgba(181, 126, 87, 0.11) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 16% 86%, rgba(60, 159, 176, 0.10) 0%, transparent 64%), #F4F3EC",
  7: "radial-gradient(ellipse 78% 70% at 84% 18%, rgba(177, 91, 16, 0.11) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 14% 84%, rgba(60, 159, 176, 0.10) 0%, transparent 64%), #F4F3EC",
  8: "radial-gradient(ellipse 78% 70% at 14% 18%, rgba(60, 159, 176, 0.11) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 86% 84%, rgba(181, 126, 87, 0.10) 0%, transparent 64%), #F4F3EC",
  9: "radial-gradient(ellipse 78% 70% at 16% 16%, rgba(177, 91, 16, 0.10) 0%, transparent 62%), radial-gradient(ellipse 74% 66% at 86% 84%, rgba(20, 116, 90, 0.11) 0%, transparent 64%), #F4F3EC",
};

export type ChatPhase = 0 | 1 | 2;
// 0 = Beat 1 (User request / system trigger)
// 1 = Beat 2 (Laras processing bubble with focus zoom)
// 2 = Beat 3 + 4 (Laras response bubble zoom-reveal + staggered evidence + reading hold)

export function useChatSimulationTimeline(activeKey: number | string) {
  const reduce = Boolean(useReducedMotion());
  const [paused, setPaused] = useState(false);
  const [interactionLocked, setInteractionLocked] = useState(false);
  const [phase, setPhase] = useState<ChatPhase>(reduce ? 2 : 0);
  const [cycleKey, setCycleKey] = useState(0);

  // Reset timeline whenever the selected capability changes
  useEffect(() => {
    setInteractionLocked(false);
    if (reduce) {
      setPhase(2);
      return;
    }
    setPhase(0);
    setCycleKey((k) => k + 1);
  }, [activeKey, reduce]);

  // 4-Beat Sequential Chat Simulation (~8.0s full cycle):
  // Beat 1 (phase 0): 0.0s -> 1.25s
  // Beat 2 (phase 1): 1.25s -> 3.05s
  // Beat 3+4 (phase 2): 3.05s -> 8.0s (includes ~3.2s+ reading hold)
  useEffect(() => {
    if (reduce) {
      setPhase(2);
      return;
    }
    if (paused || interactionLocked) return;

    let timer: number;
    if (phase === 0) {
      timer = window.setTimeout(() => setPhase(1), 1250);
    } else if (phase === 1) {
      timer = window.setTimeout(() => setPhase(2), 1800);
    } else {
      timer = window.setTimeout(() => {
        setPhase(0);
        setCycleKey((k) => k + 1);
      }, 4950);
    }

    return () => window.clearTimeout(timer);
  }, [phase, paused, interactionLocked, reduce, activeKey]);

  return {
    reduce,
    paused,
    togglePause: () => setPaused((p) => !p),
    phase,
    cycleKey,
    setInteractionLocked,
  };
}

// ── Shared Styleguide-Compliant Chat Primitives ──────────────────────────────

function LarasInitialAvatar({
  size = "md",
  showOnline = false,
  processing = false,
  reduce = false,
}: {
  size?: "sm" | "md";
  showOnline?: boolean;
  processing?: boolean;
  reduce?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `laras-initial-l-${uid}`;
  const isSm = size === "sm";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center bg-[#FAF9F5] ring-1 ring-[#E0DED6] shadow-[0_4px_12px_-4px_rgba(11,31,51,0.1)] ${
        isSm ? "h-8 w-8 rounded-[10px]" : "h-9 w-9 rounded-[11px]"
      }`}
    >
      <motion.svg
        width={isSm ? 14 : 16}
        height={isSm ? 16 : 18}
        viewBox="0 0 16 18"
        fill="none"
        aria-hidden
        animate={
          processing && !reduce
            ? { opacity: [1, 0.55, 1], scale: [1, 1.06, 1] }
            : undefined
        }
        transition={
          processing && !reduce
            ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="3"
            y1="1"
            x2="13"
            y2="17"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#B15B10" />
            <stop offset="40%" stopColor="#B57E57" />
            <stop offset="75%" stopColor="#3C9FB0" />
            <stop offset="100%" stopColor="#61908E" />
          </linearGradient>
        </defs>
        <path
          d="M3.2 2.2H6.1V13.3H13.2V15.8H3.2V2.2Z"
          fill={`url(#${gradId})`}
        />
      </motion.svg>

      {showOnline && (
        <span
          aria-hidden
          className="absolute -right-[3px] -bottom-[3px] h-2.5 w-2.5 rounded-full bg-[#0D6E52] ring-2 ring-[#F4F3EC]"
        />
      )}
    </span>
  );
}

function ChatPill({
  tone,
  icon,
  children,
}: {
  tone: "trust" | "alert" | "teal" | "neutral" | "dark";
  icon?: ReactNode;
  children: ReactNode;
}) {
  const styles = {
    trust: "bg-[#E9F3EC] text-[#0D5240] ring-1 ring-[#14745A]/18",
    alert: "bg-[#FFF7ED] text-[#9A4A17] ring-1 ring-[#F5D0A9]",
    teal: "bg-[#EDF6F7] text-[#285E6B] ring-1 ring-[#3C9FB0]/25",
    neutral: "bg-[#F4F3EC] text-[#475467] ring-1 ring-[#E5E3DA]",
    dark: "bg-[#0B1F33] text-white ring-1 ring-white/10",
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold whitespace-nowrap ${styles}`}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}

function UserRequestBubble({
  fileName,
  fileType = "pdf",
  amount,
  note,
  reduce,
}: {
  fileName: string;
  fileType?: "pdf" | "image" | "audit";
  amount?: string;
  note?: string;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="ml-auto flex max-w-[88%] flex-col items-end"
    >
      <div className="rounded-[16px_16px_4px_16px] bg-[#0B1F33] px-3.5 py-2.5 text-white shadow-[0_10px_24px_-8px_rgba(11,31,51,0.22)]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/12 text-white">
            {fileType === "pdf" ? (
              <FilePdf size={15} weight="duotone" />
            ) : fileType === "audit" ? (
              <ClockCounterClockwise size={15} weight="duotone" />
            ) : (
              <ImageIcon size={15} weight="duotone" />
            )}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold tracking-tight text-white">
              {fileName}
            </p>
            {amount && (
              <p className="font-mono text-[11px] text-white/70 tabular-nums">
                {amount}
              </p>
            )}
          </div>
        </div>
        {note && (
          <p className="mt-2 border-t border-white/12 pt-1.5 text-[12.5px] leading-snug text-white/90">
            {note}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function ProactiveTriggerDivider({
  label,
  reduce,
}: {
  label: string;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="flex justify-center"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-medium text-[#475467] ring-1 ring-[#E5E3DA] shadow-[0_4px_12px_-4px_rgba(11,31,51,0.06)]">
        <Clock size={12} weight="duotone" className="text-[#B15B10]" />
        {label}
      </span>
    </motion.div>
  );
}

function LarasProcessingBubble({
  statusText,
  reduce,
}: {
  statusText: string;
  reduce: boolean;
}) {
  return (
    <motion.div
      key="laras-processing"
      initial={reduce ? false : { opacity: 0, y: 10, scale: 0.94 }}
      animate={
        reduce
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 1, y: 0, scale: [0.96, 1.025, 1.01] }
      }
      exit={reduce ? undefined : { opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.55, ease: EASE_OUT }}
      className="flex items-start gap-2.5"
    >
      <div className="mt-0.5">
        <LarasInitialAvatar size="sm" processing reduce={reduce} />
      </div>

      <div className="relative overflow-hidden rounded-[4px_16px_16px_16px] bg-[#EDF6F7] px-4 py-3 ring-1 ring-[#3C9FB0]/28 shadow-[0_12px_28px_-10px_rgba(11,31,51,0.12)]">
        {!reduce && (
          <motion.div
            aria-hidden
            className="absolute top-0 left-0 h-[2.5px] w-full origin-left"
            style={{ background: LARAS_SIGNATURE_GRADIENT }}
            initial={{ scaleX: 0.15 }}
            animate={{ scaleX: [0.15, 0.85, 1] }}
            transition={{ duration: 1.65, ease: EASE_OUT }}
          />
        )}
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-semibold tracking-tight text-[#0B1F33]">
            Laras
          </span>
          <span className="h-1 w-1 rounded-full bg-[#3C9FB0]" />
          <span className="text-[12.5px] font-medium text-[#285E6B]">
            {statusText}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function LarasResponseBubble({
  text,
  children,
  reduce,
}: {
  text: string;
  children?: ReactNode;
  reduce: boolean;
}) {
  return (
    <motion.div
      key="laras-response"
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.95 }}
      animate={
        reduce
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 1, y: 0, scale: [0.95, 1.015, 1] }
      }
      transition={{ duration: 0.52, ease: EASE_OUT }}
      className="flex items-start gap-2.5"
    >
      <div className="mt-0.5">
        <LarasInitialAvatar size="sm" reduce={reduce} />
      </div>

      <div className="min-w-0 flex-1 overflow-hidden rounded-[4px_16px_16px_16px] bg-white ring-1 ring-[#E5E3DA] shadow-[0_14px_34px_-10px_rgba(11,31,51,0.12),0_2px_6px_rgba(11,31,51,0.04)]">
        <LarasGradientBar />
        <div className="p-4 sm:p-5">
          <span className="text-[12.5px] font-semibold tracking-tight text-[#0B1F33]">
            Laras
          </span>
          <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#344054] sm:text-[14px]">
            {text}
          </p>
          {children && <div className="mt-3.5">{children}</div>}
        </div>
      </div>
    </motion.div>
  );
}

function StaggerItem({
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
        duration: 0.36,
        delay: reduce ? 0 : 0.1 + index * 0.09,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── All 9 Context-Specific Chat Simulations ──────────────────────────────────

function ChatScenarioContent({
  cardId,
  lang,
  phase,
  reduce,
  onInteract,
}: {
  cardId: number;
  lang: LangV3;
  phase: ChatPhase;
  reduce: boolean;
  onInteract: (locked: boolean) => void;
}) {
  const isId = lang === "id";
  const [dateChoice, setDateChoice] = useState<"idle" | "24" | "26">("idle");
  const [ruleChoice, setRuleChoice] = useState<"idle" | "auto" | "ask">("idle");

  useEffect(() => {
    setDateChoice("idle");
    setRuleChoice("idle");
  }, [cardId]);

  const handleDateSelect = (choice: "24" | "26") => {
    setDateChoice(choice);
    onInteract(true);
  };

  const handleDateReset = () => {
    setDateChoice("idle");
    onInteract(false);
  };

  const handleRuleSelect = (choice: "auto" | "ask") => {
    setRuleChoice(choice);
    onInteract(true);
  };

  const handleRuleReset = () => {
    setRuleChoice("idle");
    onInteract(false);
  };

  switch (cardId) {
    // 1. She remembers everything
    case 1:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="INV-SumberKertas-Nov.pdf"
            fileType="pdf"
            amount="Rp 18.200.000"
            note={
              isId
                ? "Tolong proses tagihan bulanan ini."
                : "Please process this monthly bill."
            }
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Mencocokkan riwayat rutin PT Sumber Kertas..."
                    : "Matching recurring PT Sumber Kertas history..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Saya ingat tagihan ini — transaksi rutin PT Sumber Kertas selama 6 bulan terakhir. Drafnya sudah saya lengkapi otomatis, tinggal dicek sebelum diajukan ya:"
                    : "I remember this one — it matches your recurring PT Sumber Kertas bill from the past 6 months. I’ve pre-filled the draft for a quick check before submitting:"
                }
                reduce={reduce}
              >
                <StaggerItem index={0} reduce={reduce}>
                  <div className="overflow-hidden rounded-xl bg-[#FAF9F5] ring-1 ring-[#ECEEF2]">
                    <div className="flex items-center justify-between gap-2 border-b border-[#ECEEF2] px-3.5 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[11.5px] font-semibold text-[#0B1F33]">
                          {isId ? "Draf Pengeluaran" : "Expense Draft"}
                        </span>
                        <span className="rounded-full bg-[#E9F3EC] px-2 py-0.5 text-[10.5px] font-semibold text-[#0D5240]">
                          {isId ? "Rutin · 6 bln" : "Recurring · 6 mo"}
                        </span>
                      </div>
                      <span className="font-mono text-[12.5px] font-semibold text-[#0B1F33] tabular-nums">
                        Rp 18.200.000
                      </span>
                    </div>

                    <div className="divide-y divide-[#ECEEF2] px-3.5 text-[12px]">
                      <div className="flex items-center justify-between py-2">
                        <span className="text-[#667085]">Vendor</span>
                        <span className="font-medium text-[#0B1F33]">
                          PT Sumber Kertas
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <span className="text-[#667085]">
                          {isId ? "Kategori" : "Category"}
                        </span>
                        <span className="font-medium text-[#0B1F33]">
                          {isId ? "Perlengkapan Kantor" : "Office Supplies"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <span className="text-[#667085]">
                          {isId ? "Alur Approval" : "Approval Flow"}
                        </span>
                        <span className="font-medium text-[#0B1F33]">
                          {isId ? "Finance → Direktur" : "Finance → Director"}
                        </span>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 2. She checks her own work twice
    case 2:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="4-item-ATK-Nov.pdf"
            fileType="pdf"
            amount="Rp 18.500.000"
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Menghitung ulang 4 item, PPN 11%, & cek duplikat..."
                    : "Rechecking 4 items, 11% VAT & duplicate claims..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Semua 4 item dan PPN 11% sudah saya hitung ulang. Total sesuai Rp 18.500.000 dan tidak ada klaim ganda."
                    : "Rechecked all 4 line items and 11% VAT. Totals match Rp 18.500.000 with zero duplicate claims."
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    <div className="divide-y divide-[#ECEEF2] rounded-xl bg-[#FAF9F5] px-3.5 py-1 ring-1 ring-[#ECEEF2]">
                      <div className="flex items-center justify-between py-2 text-[12px]">
                        <span className="text-[#475467]">
                          {isId ? "Subtotal (4 item)" : "Subtotal (4 items)"}
                        </span>
                        <span className="font-mono font-medium text-[#0B1F33] tabular-nums">
                          Rp 16.666.667
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2 text-[12px]">
                        <span className="text-[#475467]">PPN 11%</span>
                        <span className="font-mono font-medium text-[#0B1F33] tabular-nums">
                          Rp 1.833.333
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2 text-[12.5px] font-semibold">
                        <span className="text-[#0B1F33]">
                          {isId ? "Total terverifikasi" : "Verified total"}
                        </span>
                        <span className="font-mono text-[#0B1F33] tabular-nums">
                          Rp 18.500.000
                        </span>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem
                    index={1}
                    reduce={reduce}
                    className="flex flex-wrap gap-1.5"
                  >
                    <ChatPill
                      tone="trust"
                      icon={<CheckCircle size={12} weight="fill" />}
                    >
                      {isId ? "Total cocok" : "Totals verified"}
                    </ChatPill>
                    <ChatPill
                      tone="trust"
                      icon={<CheckCircle size={12} weight="fill" />}
                    >
                      {isId ? "0 duplikat" : "0 duplicates"}
                    </ChatPill>
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 3. She gives analysis, not just data
    case 3:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="Invoice-sewa-November.pdf"
            fileType="pdf"
            amount="Rp 18.500.000"
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Membandingkan dengan riwayat sewa Oktober..."
                    : "Comparing against October rent history..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Sewa November naik Rp 1.500.000 dibanding Oktober dan tidak ada keterangan kenaikan di invoice."
                    : "November rent is Rp 1.500.000 higher than October, with no explanation noted on the invoice."
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    <div className="divide-y divide-[#ECEEF2] rounded-xl bg-[#FAF9F5] px-3.5 py-1 ring-1 ring-[#ECEEF2]">
                      <div className="flex items-center justify-between py-2 text-[12px]">
                        <span className="text-[#667085]">
                          {isId ? "Sewa Oktober" : "October rent"}
                        </span>
                        <span className="font-mono font-medium text-[#475467] tabular-nums">
                          Rp 17.000.000
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2 text-[12.5px] font-semibold">
                        <span className="text-[#0B1F33]">
                          {isId ? "Sewa November" : "November rent"}
                        </span>
                        <span className="font-mono text-[#0B1F33] tabular-nums">
                          Rp 18.500.000
                        </span>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem
                    index={1}
                    reduce={reduce}
                    className="flex flex-wrap gap-1.5"
                  >
                    <ChatPill
                      tone="alert"
                      icon={<WarningCircle size={12} weight="fill" />}
                    >
                      {isId ? "+Rp 1.500.000 vs Okt" : "+Rp 1.500.000 vs Oct"}
                    </ChatPill>
                    <ChatPill tone="neutral">
                      {isId ? "Perlu konfirmasi" : "Needs review"}
                    </ChatPill>
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 4. She reconciles afterwards
    case 4:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="Bukti-Transfer-BCA-8821.jpg"
            fileType="image"
            amount="Rp 18.500.000"
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Mencocokkan transfer dengan memo EXP-2026-1108..."
                    : "Matching transfer slip to memo EXP-2026-1108..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Bukti transfer sudah masuk dan nominalnya cocok persis dengan memo yang disetujui. Transaksi langsung saya arsipkan."
                    : "Transfer slip received and matches the approved memo exactly. Transaction is now closed and archived."
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    <div className="grid grid-cols-2 divide-x divide-[#ECEEF2] rounded-xl bg-[#FAF9F5] ring-1 ring-[#ECEEF2]">
                      <div className="p-3">
                        <p className="text-[10.5px] font-semibold tracking-[0.06em] text-[#667085] uppercase">
                          {isId ? "Disetujui" : "Approved"}
                        </p>
                        <p className="mt-1 font-mono text-[13px] font-semibold text-[#0B1F33] tabular-nums">
                          Rp 18.500.000
                        </p>
                        <p className="mt-0.5 font-mono text-[10.5px] text-[#667085]">
                          EXP-2026-1108
                        </p>
                      </div>
                      <div className="p-3">
                        <p className="text-[10.5px] font-semibold tracking-[0.06em] text-[#667085] uppercase">
                          {isId ? "Dibayar" : "Paid"}
                        </p>
                        <p className="mt-1 font-mono text-[13px] font-semibold text-[#0B1F33] tabular-nums">
                          Rp 18.500.000
                        </p>
                        <p className="mt-0.5 font-mono text-[10.5px] text-[#667085]">
                          BCA · #8821
                        </p>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem
                    index={1}
                    reduce={reduce}
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    <ChatPill
                      tone="trust"
                      icon={<Scales size={12} weight="duotone" />}
                    >
                      {isId ? "Selisih Rp 0" : "Variance Rp 0"}
                    </ChatPill>
                    <ChatPill
                      tone="trust"
                      icon={<CheckCircle size={12} weight="fill" />}
                    >
                      {isId ? "Tercatat" : "Reconciled"}
                    </ChatPill>
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 5. She keeps a log of everything
    case 5:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="EXP-2026-1108"
            fileType="audit"
            note={
              isId
                ? "Tampilkan riwayat lengkap memo ini untuk audit."
                : "Show the full audit trail for this memo."
            }
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Mengumpulkan catatan pengajuan, cek, & persetujuan..."
                    : "Compiling submission, checks & approval logs..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Seluruh riwayat memo EXP-2026-1108 tercatat otomatis, berurutan, dan tidak bisa diubah."
                    : "Full history for memo EXP-2026-1108 is logged automatically, in sequence, and immutable."
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    <div className="divide-y divide-[#ECEEF2] rounded-xl bg-[#FAF9F5] px-3.5 py-1 ring-1 ring-[#ECEEF2]">
                      {[
                        {
                          action: isId ? "Diajukan" : "Submitted",
                          actor: "Dina · Ops",
                          badge: isId ? "3 bukti" : "3 proofs",
                        },
                        {
                          action: isId ? "Diverifikasi" : "Checked",
                          actor: "Raka · Finance",
                          badge: isId ? "PPN cocok" : "VAT matched",
                        },
                        {
                          action: isId ? "Disetujui (2FA)" : "Approved (2FA)",
                          actor: "Hendra · CFO",
                          badge: isId ? "Tanda tangan" : "Signed",
                        },
                      ].map((row) => (
                        <div
                          key={row.action}
                          className="flex items-center justify-between gap-2 py-2 text-[12px]"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle
                              size={13}
                              weight="fill"
                              className="shrink-0 text-[#14745A]"
                            />
                            <span className="font-semibold text-[#0B1F33]">
                              {row.action}
                            </span>
                            <span className="text-[#667085]">· {row.actor}</span>
                          </div>
                          <span className="font-mono text-[11px] text-[#667085]">
                            {row.badge}
                          </span>
                        </div>
                      ))}
                    </div>
                  </StaggerItem>

                  <StaggerItem
                    index={1}
                    reduce={reduce}
                    className="flex flex-wrap gap-1.5"
                  >
                    <ChatPill
                      tone="trust"
                      icon={<ShieldCheck size={12} weight="fill" />}
                    >
                      {isId ? "Siap audit" : "Audit-ready"}
                    </ChatPill>
                    <ChatPill tone="neutral">
                      {isId ? "Catatan permanen" : "Immutable log"}
                    </ChatPill>
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 6. She asks. You never fill in a form (Interactive!)
    case 6:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="Nota-Makan-Siang.jpg"
            fileType="image"
            amount="Rp 485.000"
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Membaca detail nota & memeriksa tanggal transaksi..."
                    : "Reading receipt details & verifying transaction date..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Tanggal di foto struk ini agak buram. Apakah transaksi ini dibayar tanggal 24 atau 26 Nov?"
                    : "The date on this receipt photo is slightly blurred. Was this paid on 24 or 26 Nov?"
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    {dateChoice === "idle" ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleDateSelect("24")}
                          className="inline-flex h-9 items-center rounded-full bg-[#0B1F33] px-4 text-[12px] font-semibold text-white transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-[#163452] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A]"
                          style={{ transitionTimingFunction: EASE_UI }}
                        >
                          24 Nov
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDateSelect("26")}
                          className="inline-flex h-9 items-center rounded-full bg-[#F4F3EC] px-4 text-[12px] font-semibold text-[#0B1F33] ring-1 ring-[#E5E3DA] transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-[#ECEAE1] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A]"
                          style={{ transitionTimingFunction: EASE_UI }}
                        >
                          26 Nov
                        </button>
                      </div>
                    ) : (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#E9F3EC] px-3.5 py-2.5 ring-1 ring-[#14745A]/20"
                      >
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0D5240]">
                          <CheckCircle size={14} weight="fill" />
                          {isId
                            ? `Tercatat ${dateChoice} Nov. Draf memo siap diajukan.`
                            : `Recorded ${dateChoice} Nov. Draft memo is ready.`}
                        </span>
                        <button
                          type="button"
                          onClick={handleDateReset}
                          className="text-[11.5px] font-semibold text-[#0D5240]/80 underline underline-offset-4 hover:text-[#0B1F33]"
                        >
                          {isId ? "Ulangi" : "Replay"}
                        </button>
                      </motion.div>
                    )}
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 7. She does not wait to be asked
    case 7:
      return (
        <div className="flex flex-col gap-3.5">
          <ProactiveTriggerDivider
            label={isId ? "Pemantauan Otomatis" : "Proactive Watch"}
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Memeriksa approval yang mendekati jatuh tempo..."
                    : "Checking pending approvals nearing due date..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Halo Pak Hendra, izin mengingatkan dengan ramah ya — ada satu pengajuan yang menunggu persetujuan Bapak sebelum jatuh tempo besok. Detail dan angkanya sudah saya cek semua:"
                    : "Hi Pak Hendra, quick gentle reminder — there’s one request waiting for your sign-off before tomorrow’s due date. I’ve checked all the numbers so you can review it right away:"
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    <div className="divide-y divide-[#ECEEF2] rounded-xl bg-[#FAF9F5] px-3.5 py-1 ring-1 ring-[#ECEEF2]">
                      <div className="flex items-start justify-between gap-3 py-2.5">
                        <div className="min-w-0">
                          <p className="font-mono text-[10.5px] font-medium text-[#667085]">
                            EXP-2026-1124 ·{" "}
                            {isId ? "Ringkasan Approval" : "Approval Summary"}
                          </p>
                          <p className="mt-0.5 truncate text-[12.5px] font-semibold text-[#0B1F33]">
                            {isId
                              ? "PT Mitra Logistik · Pengiriman Nov"
                              : "PT Mitra Logistik · Nov Freight"}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[13px] font-semibold text-[#0B1F33] tabular-nums">
                          Rp 12.400.000
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 py-2 text-[11.5px]">
                        <span className="text-[#475467]">
                          {isId
                            ? "Diajukan oleh Dina · Ops"
                            : "Requested by Dina · Ops"}
                        </span>
                        <span className="font-medium text-[#9A4A17]">
                          {isId
                            ? "Jatuh tempo besok, 28 Nov"
                            : "Due tomorrow, 28 Nov"}
                        </span>
                      </div>
                    </div>
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 8. She learns how you like things done (Interactive!)
    case 8:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="Struk-Bluebird-24Nov.jpg"
            fileType="image"
            amount="Rp 145.000"
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Mendeteksi pola dari 3 nota transportasi terakhir..."
                    : "Detecting pattern from your last 3 transport receipts..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Nota transportasi ini biasanya masuk pos Client Meetings. Mau saya jadikan standar otomatis untuk berikutnya?"
                    : "You usually tag transport receipts under Client Meetings. Should I apply that automatically next time?"
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    {ruleChoice === "idle" ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleRuleSelect("auto")}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0B1F33] px-4 text-[12px] font-semibold text-white transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-[#163452] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A]"
                          style={{ transitionTimingFunction: EASE_UI }}
                        >
                          <Sparkle size={12} weight="fill" />
                          {isId ? "Ya, terapkan otomatis" : "Yes, apply automatically"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRuleSelect("ask")}
                          className="inline-flex h-9 items-center rounded-full bg-[#F4F3EC] px-4 text-[12px] font-medium text-[#0B1F33] ring-1 ring-[#E5E3DA] transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-[#ECEAE1] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A]"
                          style={{ transitionTimingFunction: EASE_UI }}
                        >
                          {isId ? "Tanya setiap kali" : "Ask each time"}
                        </button>
                      </div>
                    ) : (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#E9F3EC] px-3.5 py-2.5 ring-1 ring-[#14745A]/20"
                      >
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0D5240]">
                          <CheckCircle size={14} weight="fill" />
                          {ruleChoice === "auto"
                            ? isId
                              ? "Aturan disimpan: otomatis ke Client Meetings."
                              : "Rule saved: auto-tagging Client Meetings."
                            : isId
                              ? "Siap: Laras akan selalu bertanya dulu."
                              : "Got it: Laras will ask before tagging."}
                        </span>
                        <button
                          type="button"
                          onClick={handleRuleReset}
                          className="text-[11.5px] font-semibold text-[#0D5240]/80 underline underline-offset-4 hover:text-[#0B1F33]"
                        >
                          {isId ? "Ulangi" : "Replay"}
                        </button>
                      </motion.div>
                    )}
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );

    // 9. She knows where her job ends
    case 9:
    default:
      return (
        <div className="flex flex-col gap-3.5">
          <UserRequestBubble
            fileName="INV-Vendor-Q4.pdf"
            fileType="pdf"
            amount="Rp 42.000.000"
            reduce={reduce}
          />

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <LarasProcessingBubble
                statusText={
                  isId
                    ? "Menyusun draf, cek pajak, & menyiapkan persetujuan..."
                    : "Preparing draft, checking tax & routing for sign-off..."
                }
                reduce={reduce}
              />
            )}

            {phase === 2 && (
              <LarasResponseBubble
                text={
                  isId
                    ? "Semua detail sudah saya cek dan draf siap. Persetujuan dan pembayaran tetap sepenuhnya di tangan tim Anda."
                    : "Every detail is checked and the draft is ready. Final sign-off and bank payment stay strictly with your team."
                }
                reduce={reduce}
              >
                <div className="space-y-3">
                  <StaggerItem index={0} reduce={reduce}>
                    <div className="divide-y divide-[#ECEEF2] rounded-xl bg-[#FAF9F5] px-3.5 py-1 ring-1 ring-[#ECEEF2]">
                      <div className="flex items-center justify-between py-2 text-[12px]">
                        <span className="text-[#475467]">
                          <strong className="font-semibold text-[#0B1F33]">
                            Laras
                          </strong>{" "}
                          · {isId ? "Cek & siapkan draf" : "Check & prepare draft"}
                        </span>
                        <span className="font-semibold text-[#14745A]">
                          {isId ? "Selesai" : "Done"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2 text-[12px]">
                        <span className="text-[#475467]">
                          <strong className="font-semibold text-[#0B1F33]">
                            {isId ? "Tim Anda" : "Your team"}
                          </strong>{" "}
                          · {isId ? "Setujui & bayar" : "Approve & pay"}
                        </span>
                        <span className="font-semibold text-[#9A4A17]">
                          {isId ? "Menunggu 2FA" : "Awaiting 2FA"}
                        </span>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem
                    index={1}
                    reduce={reduce}
                    className="flex flex-wrap gap-1.5"
                  >
                    <ChatPill
                      tone="dark"
                      icon={<Fingerprint size={12} weight="duotone" />}
                    >
                      {isId ? "Keputusan tetap di tim Anda" : "Human sign-off only"}
                    </ChatPill>
                  </StaggerItem>
                </div>
              </LarasResponseBubble>
            )}
          </AnimatePresence>
        </div>
      );
  }
}

export function ChatStageFrame({
  cardId,
  lang,
  phase,
  cycleKey,
  reduce,
  paused,
  onTogglePause,
  onInteract,
  compact = false,
  heightClass,
}: {
  cardId: number;
  lang: LangV3;
  phase: ChatPhase;
  cycleKey: number;
  reduce: boolean;
  paused: boolean;
  onTogglePause: () => void;
  onInteract: (locked: boolean) => void;
  compact?: boolean;
  heightClass?: string;
}) {
  const stageBg = STAGE_WASH[cardId] ?? STAGE_WASH[1];

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden rounded-[20px] ring-1 ring-inset ring-[#E5E3DA] transition-[background] duration-300 ${
        compact
          ? "h-[490px] p-4 sm:h-[480px] sm:p-6"
          : `${heightClass ?? "h-[560px]"} p-6 xl:p-8`
      }`}
      style={{ background: stageBg }}
    >
      {/* Minimal top header: Laras initial L + green online dot + Laras wordmark */}
      <div
        className={`flex shrink-0 items-center border-b border-[#0B1F33]/8 ${
          compact ? "mb-4 pb-3" : "mb-5 pb-3.5"
        }`}
      >
        <div className="flex items-center gap-3">
          <LarasInitialAvatar size="md" showOnline />
          <span className="text-[16px] font-medium tracking-tight text-[#0B1F33]">
            Laras
          </span>
        </div>
      </div>

      {/* Chat Thread Area — top-anchored so Beat 1 bubble stays stationary as Beat 2 & 3 appear */}
      <div
        key={`${cardId}-${cycleKey}`}
        className="flex flex-1 flex-col justify-start overflow-hidden pt-1"
      >
        <ChatScenarioContent
          cardId={cardId}
          lang={lang}
          phase={phase}
          reduce={reduce}
          onInteract={onInteract}
        />
      </div>

      {/* Tasteskill 32px Pause/Play disc */}
      {!reduce && (
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={
            paused
              ? lang === "id"
                ? "Putar simulasi"
                : "Play simulation"
              : lang === "id"
                ? "Jeda simulasi"
                : "Pause simulation"
          }
          aria-pressed={paused}
          className="absolute right-3.5 bottom-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1F33] text-white shadow-sm transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-[#163452] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A]"
          style={{ transitionTimingFunction: EASE_UI }}
        >
          {paused ? (
            <Play size={13} weight="fill" />
          ) : (
            <Pause size={13} weight="fill" />
          )}
        </button>
      )}
    </div>
  );
}
