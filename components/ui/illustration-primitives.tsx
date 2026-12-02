"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Official Laras 4-stop brand gradient extracted from public/assets/Logo-laras.svg
 * Bronze (#B15B10) -> Warm Sand (#B57E57) -> Sage Teal (#61908E) -> Cerulean Teal (#3C9FB0)
 */
export const LARAS_SIGNATURE_GRADIENT =
  "linear-gradient(135deg, #B15B10 0%, #B57E57 37.5%, #61908E 75%, #3C9FB0 100%)";

/**
 * Atmospheric dark executive surface derived from HERO_BG_V3 (#151e2c) & HERO_COLORS_V3
 */
export const LARAS_DARK_SURFACE_BG =
  "radial-gradient(ellipse 85% 95% at 90% 10%, rgba(63, 95, 104, 0.52) 0%, transparent 58%), radial-gradient(ellipse 75% 90% at 10% 90%, rgba(156, 124, 80, 0.34) 0%, transparent 62%), #151E2C";

const STAGE_BACKDROPS = {
  warm: "radial-gradient(ellipse 78% 70% at 15% 15%, rgba(177, 91, 16, 0.08) 0%, transparent 62%), radial-gradient(ellipse 74% 68% at 88% 85%, rgba(60, 159, 176, 0.09) 0%, transparent 64%), #F4F3EC",
  alert:
    "radial-gradient(ellipse 78% 70% at 82% 18%, rgba(177, 91, 16, 0.11) 0%, transparent 62%), radial-gradient(ellipse 70% 65% at 16% 86%, rgba(181, 126, 87, 0.09) 0%, transparent 64%), #F4F3EC",
  trust:
    "radial-gradient(ellipse 78% 70% at 86% 18%, rgba(60, 159, 176, 0.11) 0%, transparent 62%), radial-gradient(ellipse 72% 66% at 14% 86%, rgba(20, 116, 90, 0.09) 0%, transparent 64%), #F4F3EC",
  transparent: "transparent",
} as const;

/**
 * Responsive 1:1 HTML/CSS illustration stage on Laras Warm Paper (#F4F3EC)
 * with subtle brand gradient ambient wash. Scales cleanly on narrow viewports.
 */
export function IllustrationStage({
  width,
  height,
  tone = "warm",
  bordered = true,
  children,
}: {
  width: number;
  height: number;
  tone?: keyof typeof STAGE_BACKDROPS;
  bordered?: boolean;
  children: ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(Math.min(1, w / width));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={outerRef}
      aria-hidden
      className={`relative mx-auto w-full select-none overflow-hidden rounded-2xl ${
        bordered && tone !== "transparent" ? "ring-1 ring-[#E5E3DA]" : ""
      }`}
      style={{
        height: Math.round(height * scale),
        background: STAGE_BACKDROPS[tone],
      }}
    >
      <div
        className="absolute top-0 left-1/2 origin-top"
        style={{
          width,
          height,
          transform: `translateX(-50%) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Laras AI Dot-Matrix motif (inspired by Interactive reference) rendered with
 * Laras's 4-stop signature gradient (#B15B10 -> #B57E57 -> #61908E -> #3C9FB0).
 */
export function LarasAiDots({
  size = 16,
  animate = false,
  tone = "gradient",
  className = "",
}: {
  size?: number;
  animate?: boolean;
  tone?: "gradient" | "ink" | "emerald" | "amber";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const gradId = `laras-ai-dots-${uid}`;

  const fill =
    tone === "gradient"
      ? `url(#${gradId})`
      : tone === "emerald"
        ? "#14745A"
        : tone === "amber"
          ? "#B45309"
          : "#0B1F33";

  const dots = [
    { cx: 12, cy: 4.5, r: 1.7 },
    { cx: 18.2, cy: 8.2, r: 1.7 },
    { cx: 18.2, cy: 15.8, r: 1.7 },
    { cx: 12, cy: 19.5, r: 1.7 },
    { cx: 5.8, cy: 15.8, r: 1.7 },
    { cx: 5.8, cy: 8.2, r: 1.7 },
    { cx: 12, cy: 12, r: 1.85 },
  ];

  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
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

  if (!animate || reduce) return svg;

  return (
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="inline-flex shrink-0 items-center justify-center"
    >
      {svg}
    </motion.span>
  );
}

/**
 * Semantic status pill with strict Laras color tokens.
 * Always pairs an icon with text (never color alone).
 */
export function StatusPill({
  tone = "neutral",
  icon,
  children,
  className = "",
}: {
  tone?: "trust" | "alert" | "neutral" | "dark";
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const toneClasses = {
    trust: "bg-[#E9F3EC] text-[#0D5240] ring-1 ring-[#14745A]/18",
    alert: "bg-[#FFF7ED] text-[#9A4A17] ring-1 ring-[#F5D0A9]",
    neutral: "bg-[#F4F3EC] text-[#475467] ring-1 ring-[#E5E3DA]",
    dark: "bg-[#0B1F33] text-white ring-1 ring-white/10",
  }[tone];

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[8.5px] font-semibold whitespace-nowrap ${toneClasses} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}

/**
 * Crisp floating extraction tag (Archetype D — inspired by Interactive reference).
 */
export function FloatingTag({
  icon,
  label,
  className = "",
}: {
  icon?: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-[10px] bg-white px-2.5 py-1.5 text-[9.5px] font-semibold tracking-tight text-[#0B1F33] shadow-[0_12px_24px_-6px_rgba(11,31,51,0.13),0_2px_6px_rgba(11,31,51,0.05)] ring-1 ring-[#E5E3DA] ${className}`}
    >
      {icon ?? <LarasAiDots size={13} tone="gradient" />}
      <span className="whitespace-nowrap">{label}</span>
    </div>
  );
}

/**
 * Thin 2px Laras Signature Gradient accent bar for top/bottom of AI cards.
 */
export function LarasGradientBar({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`h-[2.5px] w-full ${className}`}
      style={{ background: LARAS_SIGNATURE_GRADIENT }}
    />
  );
}
