"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle,
  Database,
  EyeSlash,
  FileText,
  LockKey,
  Prohibit,
  Receipt,
  ShieldCheck,
} from "@phosphor-icons/react";
import type { ChatLang } from "@/components/ui/chat-simulation";
import {
  EASE_OUT,
  FloatingTag,
  IllustrationStage,
  LARAS_DARK_SURFACE_BG,
  LarasAiDots,
  LarasGradientBar,
  StatusPill,
} from "@/components/ui/illustration-primitives";

const STAGE_W = 296;
const STAGE_H = 224;
const LOOP_DURATION_MS = 7600;

/**
 * Gently restarts the sequential motion beat every ~7.6s while the illustration
 * is visible in the viewport (holding ~2.5s+ on the final state for reading).
 * Disabled automatically when prefers-reduced-motion is enabled.
 */
function useMotionLoop(
  inView: boolean,
  reduce: boolean | null,
  intervalMs = LOOP_DURATION_MS
) {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => {
      setCycle((prev) => prev + 1);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [inView, reduce, intervalMs]);

  return cycle;
}

const V3_SECURITY_ILLUSTRATION_COPY = {
  en: {
    c1: {
      title: "Company Vault",
      ownedBadge: "100% Owned",
      rows: [
        { label: "Receipts & Invoices", badge: "Yours" },
        { label: "Approval History", badge: "Private" },
        { label: "Vendor Records", badge: "Encrypted" },
      ],
      footer: "Export or delete anytime",
    },
    c2: {
      blockedTop: "Third Parties · Blocked",
      vaultTitle: "Isolated Company Vault",
      vaultSub: "Strict single-tenant space",
      row1Label: "Zero Data Sharing",
      row1Val: "Blocked",
      row2Label: "External AI Training",
      row2Val: "Off",
      floatingTag: "Private by default",
    },
    c3: {
      title: "Pre-AI Masking",
      badge: "Masked",
      rows: [
        { raw: "PT Mitra Logistik", token: "[VENDOR_01]" },
        { raw: "BCA 8291-4402", token: "[ACCT_****]" },
        { raw: "Ibu Ratna", token: "[APPROVER_A]" },
      ],
      footer: "Safe payload sent to AI",
    },
  },
  id: {
    c1: {
      title: "Vault Perusahaan",
      ownedBadge: "Milik Anda",
      rows: [
        { label: "Nota & Invoice", badge: "Milik Anda" },
        { label: "Riwayat Persetujuan", badge: "Privat" },
        { label: "Data Vendor", badge: "Terenkripsi" },
      ],
      footer: "Ekspor atau hapus kapan saja",
    },
    c2: {
      blockedTop: "Pihak Ketiga · Diblokir",
      vaultTitle: "Vault Terisolasi",
      vaultSub: "Ruang khusus perusahaan Anda",
      row1Label: "Berbagi Data Keluar",
      row1Val: "Diblokir",
      row2Label: "Training AI Eksternal",
      row2Val: "Nonaktif",
      floatingTag: "Privat sejak awal",
    },
    c3: {
      title: "Masking Sebelum AI",
      badge: "Disamarkan",
      rows: [
        { raw: "PT Mitra Logistik", token: "[VENDOR_01]" },
        { raw: "BCA 8291-4402", token: "[ACCT_****]" },
        { raw: "Ibu Ratna", token: "[APPROVER_A]" },
      ],
      footer: "Payload aman ke model AI",
    },
  },
} as const;

// ── Card 1: It belongs to you (Archetype A — Focused Auto-Coded Card) ────────

const OWNERSHIP_ICONS = [Receipt, FileText, Database] as const;

export function DataOwnershipIllustration({ lang }: { lang: ChatLang }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const cycle = useMotionLoop(inView, reduce);
  const c = V3_SECURITY_ILLUSTRATION_COPY[lang].c1;

  return (
    <div ref={ref}>
      <IllustrationStage width={STAGE_W} height={STAGE_H} tone="trust">
        <div className="relative flex h-full w-full items-center justify-center px-4 py-3.5">
          <motion.div
            key={`own-${cycle}`}
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.93 }}
            animate={
              reduce || inView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 10, scale: 0.93 }
            }
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="w-full overflow-hidden rounded-2xl bg-white shadow-[0_12px_28px_-8px_rgba(11,31,51,0.11),0_2px_6px_rgba(11,31,51,0.04)] ring-1 ring-[#E5E3DA] transition-transform duration-300 group-hover:scale-[1.015]"
          >
            <LarasGradientBar />

            <div className="p-3.5">
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E9F3EC] text-[#14745A] ring-1 ring-[#14745A]/15">
                    <LockKey size={13} weight="fill" />
                  </span>
                  <p className="truncate text-[10.5px] font-semibold tracking-tight text-[#0B1F33]">
                    {c.title}
                  </p>
                </div>
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                  animate={
                    reduce || inView
                      ? { opacity: 1, scale: [0.85, 1.05, 1] }
                      : { opacity: 0, scale: 0.85 }
                  }
                  transition={{ duration: 0.5, delay: 1.45, ease: EASE_OUT }}
                >
                  <StatusPill
                    tone="trust"
                    icon={<CheckCircle size={10} weight="fill" />}
                  >
                    {c.ownedBadge}
                  </StatusPill>
                </motion.div>
              </div>

              {/* 3 Staggered Asset Rows */}
              <div className="mt-2.5 space-y-1.5">
                {c.rows.map((row, idx) => {
                  const RowIcon = OWNERSHIP_ICONS[idx];
                  return (
                    <motion.div
                      key={row.label}
                      initial={
                        reduce ? false : { opacity: 0, y: 6, scale: 0.94 }
                      }
                      animate={
                        reduce || inView
                          ? { opacity: 1, y: 0, scale: [0.94, 1.02, 1] }
                          : { opacity: 0, y: 6, scale: 0.94 }
                      }
                      transition={{
                        duration: 0.48,
                        delay: 0.35 + idx * 0.32,
                        ease: EASE_OUT,
                      }}
                      className="flex items-center justify-between gap-2 rounded-lg bg-[#FAF9F5] px-2.5 py-1.5 ring-1 ring-[#ECEAE2]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <RowIcon
                          size={12}
                          weight="duotone"
                          className="shrink-0 text-[#14745A]"
                        />
                        <span className="truncate text-[9.5px] font-semibold text-[#0B1F33]">
                          {row.label}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-[#0D5240] ring-1 ring-[#14745A]/18">
                        {row.badge}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Ownership Footer */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 5, scale: 0.95 }}
                animate={
                  reduce || inView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 5, scale: 0.95 }
                }
                transition={{ duration: 0.45, delay: 1.65, ease: EASE_OUT }}
                className="mt-2.5 flex items-center justify-center gap-1.5 rounded-lg bg-[#E9F3EC]/70 px-2.5 py-1.5 text-[8.5px] font-semibold text-[#0D5240] ring-1 ring-[#14745A]/15"
              >
                <CheckCircle size={11} weight="fill" className="shrink-0" />
                <span>{c.footer}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </IllustrationStage>
    </div>
  );
}

// ── Card 2: Never sold, never shared (Archetype D — Dark Executive Vault) ────

export function NeverSharedIllustration({ lang }: { lang: ChatLang }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const cycle = useMotionLoop(inView, reduce);
  const c = V3_SECURITY_ILLUSTRATION_COPY[lang].c2;

  return (
    <div ref={ref}>
      <IllustrationStage width={STAGE_W} height={STAGE_H} tone="trust">
        <div
          key={`vault-${cycle}`}
          className="relative flex h-full w-full flex-col items-center justify-center px-4 py-3.5"
        >
          {/* Step 1: Top Blocked Third-Party Pill */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.9 }}
            animate={
              reduce || inView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -6, scale: 0.9 }
            }
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="mb-2.5"
          >
            <StatusPill
              tone="neutral"
              icon={<Prohibit size={10} weight="bold" className="text-[#9A4A17]" />}
            >
              {c.blockedTop}
            </StatusPill>
          </motion.div>

          {/* Step 2: Atmospheric Dark Executive Vault Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.92 }}
            animate={
              reduce || inView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 10, scale: 0.92 }
            }
            transition={{ duration: 0.55, delay: 0.4, ease: EASE_OUT }}
            className="relative w-full overflow-hidden rounded-2xl shadow-[0_14px_30px_-8px_rgba(11,31,51,0.28)] ring-1 ring-white/12 transition-transform duration-300 group-hover:scale-[1.015]"
            style={{ background: LARAS_DARK_SURFACE_BG }}
          >
            <LarasGradientBar />

            <div className="p-3.5 pb-5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#8FD6B4] ring-1 ring-white/15">
                  <ShieldCheck size={14} weight="fill" />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[10.5px] font-semibold text-white">
                    {c.vaultTitle}
                  </p>
                  <p className="truncate text-[8px] text-white/65">
                    {c.vaultSub}
                  </p>
                </div>
              </div>

              {/* Step 3: Two Staggered Isolation Rows */}
              <div className="mt-2.5 space-y-1.5">
                {[
                  { label: c.row1Label, val: c.row1Val },
                  { label: c.row2Label, val: c.row2Val },
                ].map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={reduce ? false : { opacity: 0, y: 6, scale: 0.95 }}
                    animate={
                      reduce || inView
                        ? { opacity: 1, y: 0, scale: [0.95, 1.02, 1] }
                        : { opacity: 0, y: 6, scale: 0.95 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: 0.85 + idx * 0.35,
                      ease: EASE_OUT,
                    }}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white/8 px-2.5 py-1.5 ring-1 ring-white/10"
                  >
                    <span className="truncate text-[9px] font-medium text-white/85">
                      {item.label}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#8FD6B4]/15 px-2 py-0.5 text-[8px] font-semibold text-[#8FD6B4] ring-1 ring-[#8FD6B4]/30">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8FD6B4]" />
                      {item.val}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Step 4: Overlapping Floating Tag with Zoom Pop */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8, scale: 0.86 }}
            animate={
              reduce || inView
                ? { opacity: 1, y: 0, scale: [0.86, 1.04, 1] }
                : { opacity: 0, y: 8, scale: 0.86 }
            }
            transition={{ duration: 0.5, delay: 1.65, ease: EASE_OUT }}
            className="absolute right-4 bottom-2.5"
          >
            <FloatingTag
              icon={<LarasAiDots size={12} tone="gradient" animate />}
              label={c.floatingTag}
            />
          </motion.div>
        </div>
      </IllustrationStage>
    </div>
  );
}

// ── Card 3: Masked before any AI model reads it (Archetype A — Pre-AI Mask) ──

export function AiMaskingIllustration({ lang }: { lang: ChatLang }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const cycle = useMotionLoop(inView, reduce);
  const c = V3_SECURITY_ILLUSTRATION_COPY[lang].c3;

  return (
    <div ref={ref}>
      <IllustrationStage width={STAGE_W} height={STAGE_H} tone="warm">
        <div className="relative flex h-full w-full items-center justify-center px-4 py-3.5">
          <motion.div
            key={`mask-${cycle}`}
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.93 }}
            animate={
              reduce || inView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 10, scale: 0.93 }
            }
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="w-full overflow-hidden rounded-2xl bg-white shadow-[0_12px_28px_-8px_rgba(11,31,51,0.11),0_2px_6px_rgba(11,31,51,0.04)] ring-1 ring-[#E5E3DA] transition-transform duration-300 group-hover:scale-[1.015]"
          >
            <LarasGradientBar />

            <div className="p-3.5">
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FAF9F5] ring-1 ring-[#E5E3DA]">
                    <LarasAiDots size={14} animate />
                  </span>
                  <p className="truncate text-[10.5px] font-semibold tracking-tight text-[#0B1F33]">
                    {c.title}
                  </p>
                </div>
                <StatusPill
                  tone="trust"
                  icon={<EyeSlash size={10} weight="fill" />}
                >
                  {c.badge}
                </StatusPill>
              </div>

              {/* 3 Staggered Masking Rows */}
              <div className="mt-2.5 space-y-1.5">
                {c.rows.map((row, idx) => (
                  <motion.div
                    key={row.token}
                    initial={reduce ? false : { opacity: 0, y: 6, scale: 0.94 }}
                    animate={
                      reduce || inView
                        ? { opacity: 1, y: 0, scale: [0.94, 1.025, 1] }
                        : { opacity: 0, y: 6, scale: 0.94 }
                    }
                    transition={{
                      duration: 0.48,
                      delay: 0.38 + idx * 0.36,
                      ease: EASE_OUT,
                    }}
                    className="flex items-center justify-between gap-1.5 rounded-lg bg-[#FAF9F5] px-2.5 py-1.5 ring-1 ring-[#ECEAE2]"
                  >
                    <span className="truncate text-[8.5px] text-[#98A2B3] line-through decoration-[#98A2B3]/70">
                      {row.raw}
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <ArrowRight
                        size={9}
                        weight="bold"
                        className="text-[#61908E]"
                      />
                      <span className="rounded bg-[#E9F3EC] px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-tight text-[#0D5240] ring-1 ring-[#14745A]/18">
                        {row.token}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Safe Payload Footer */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 5, scale: 0.93 }}
                animate={
                  reduce || inView
                    ? { opacity: 1, y: 0, scale: [0.93, 1.02, 1] }
                    : { opacity: 0, y: 5, scale: 0.93 }
                }
                transition={{ duration: 0.48, delay: 1.7, ease: EASE_OUT }}
                className="mt-2.5 flex items-center justify-center gap-1.5 rounded-lg bg-[#E9F3EC]/70 px-2.5 py-1.5 text-[8.5px] font-semibold text-[#0D5240] ring-1 ring-[#14745A]/15"
              >
                <ShieldCheck size={11} weight="fill" className="shrink-0" />
                <span>{c.footer}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </IllustrationStage>
    </div>
  );
}
