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

export type SecurityStoryLang = "en" | "id";

export type LarasSecurityStoryProps = {
  lang: SecurityStoryLang;
};

export const SECURITY_SCENE_FRAMES = 165; // 5.5s per scene at 30fps
export const SECURITY_SCENES_COUNT = 3;
export const SECURITY_TOTAL_FRAMES =
  SECURITY_SCENE_FRAMES * SECURITY_SCENES_COUNT; // 495 frames (16.5s)
export const SECURITY_STORY_WIDTH = 720;
export const SECURITY_STORY_HEIGHT = 540;

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

const FONT_SANS =
  '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO =
  '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, monospace';

const SECURITY_STAGE_COPY: Record<
  SecurityStoryLang,
  {
    s1: {
      title: string;
      ownedBadge: string;
      inputs: { label: string; meta: string }[];
      vaultTitle: string;
      vaultSub: string;
      outputs: { label: string; meta: string; icon: "download" | "trash" }[];
      footer: string;
    };
    s2: {
      title: string;
      badge: string;
      sourceTitle: string;
      sourceMeta: string;
      allowedTitle: string;
      allowedSub: string;
      allowedBadge: string;
      blockedTargets: string[];
      blockedBadge: string;
      footer: string;
    };
    s3: {
      title: string;
      badge: string;
      leftTitle: string;
      leftBadge: string;
      rightTitle: string;
      rightBadge: string;
      rows: {
        field: string;
        raw: string;
        token: string;
        sensitive: boolean;
      }[];
      footer: string;
    };
  }
> = {
  en: {
    s1: {
      title: "Full Data Ownership",
      ownedBadge: "100% Owned",
      inputs: [
        { label: "Receipts & Invoices", meta: "PDF · Photos" },
        { label: "Approval History", meta: "Audit trail" },
        { label: "Vendor Records", meta: "Bank & tax info" },
      ],
      vaultTitle: "Company Vault",
      vaultSub: "Only yours",
      outputs: [
        { label: "Export CSV / Excel", meta: "1-click download", icon: "download" },
        { label: "PDF Archive", meta: "All receipts", icon: "download" },
        { label: "Delete Anytime", meta: "Zero lock-in", icon: "trash" },
      ],
      footer: "Zero lock-in · Everything you bring stays 100% yours",
    },
    s2: {
      title: "Private by Design",
      badge: "0 Shared",
      sourceTitle: "Your Company Data",
      sourceMeta: "Receipts · Invoices · Approvals",
      allowedTitle: "Your Team Only",
      allowedSub: "Finance & Approvers",
      allowedBadge: "Allowed",
      blockedTargets: [
        "Data Brokers",
        "Ad & Marketing Partners",
        "External AI Training",
      ],
      blockedBadge: "Blocked",
      footer: "Never sold · Never shared outside your company",
    },
    s3: {
      title: "Pre-AI Privacy Filter",
      badge: "Protected",
      leftTitle: "Your Real Document",
      leftBadge: "Private",
      rightTitle: "What AI Model Sees",
      rightBadge: "Masked",
      rows: [
        {
          field: "Vendor",
          raw: "PT Mitra Logistik",
          token: "[VENDOR_01]",
          sensitive: true,
        },
        {
          field: "Account",
          raw: "BCA 8291-4402",
          token: "[ACCT_****]",
          sensitive: true,
        },
        {
          field: "Approver",
          raw: "Ibu Ratna",
          token: "[APPROVER_A]",
          sensitive: true,
        },
        {
          field: "Amount",
          raw: "Rp 18.500.000",
          token: "Rp 18.500.000",
          sensitive: false,
        },
      ],
      footer: "AI never sees your real vendor names, bank accounts, or team",
    },
  },
  id: {
    s1: {
      title: "Kepemilikan Penuh",
      ownedBadge: "100% Milik Anda",
      inputs: [
        { label: "Nota & Invoice", meta: "PDF · Foto" },
        { label: "Riwayat Persetujuan", meta: "Jejak audit" },
        { label: "Data Vendor", meta: "Rekening & pajak" },
      ],
      vaultTitle: "Vault Anda",
      vaultSub: "Milik perusahaan",
      outputs: [
        { label: "Ekspor CSV / Excel", meta: "Unduh 1-klik", icon: "download" },
        { label: "Unduh Arsip PDF", meta: "Semua nota", icon: "download" },
        { label: "Hapus Kapan Saja", meta: "Tanpa ikatan", icon: "trash" },
      ],
      footer: "Tanpa ikatan · Semua data yang Anda bawa tetap 100% milik Anda",
    },
    s2: {
      title: "Privat Sejak Awal",
      badge: "0 Dibagikan",
      sourceTitle: "Data Perusahaan",
      sourceMeta: "Nota · Invoice · Persetujuan",
      allowedTitle: "Hanya Tim Anda",
      allowedSub: "Finance & Approver",
      allowedBadge: "Diizinkan",
      blockedTargets: ["Broker Data", "Pihak Iklan", "Training AI Luar"],
      blockedBadge: "Diblokir",
      footer: "Tidak pernah dijual · Tidak pernah keluar dari perusahaan Anda",
    },
    s3: {
      title: "Filter Privasi Sebelum AI",
      badge: "Terlindungi",
      leftTitle: "Dokumen Asli Anda",
      leftBadge: "Privat",
      rightTitle: "Yang Dibaca Model AI",
      rightBadge: "Disamarkan",
      rows: [
        {
          field: "Vendor",
          raw: "PT Mitra Logistik",
          token: "[VENDOR_01]",
          sensitive: true,
        },
        {
          field: "Rekening",
          raw: "BCA 8291-4402",
          token: "[ACCT_****]",
          sensitive: true,
        },
        {
          field: "Approver",
          raw: "Ibu Ratna",
          token: "[APPROVER_A]",
          sensitive: true,
        },
        {
          field: "Nominal",
          raw: "Rp 18.500.000",
          token: "Rp 18.500.000",
          sensitive: false,
        },
      ],
      footer: "AI tidak pernah melihat nama vendor, rekening, atau nama tim Anda",
    },
  },
};

// ── Shared Deterministic Primitives ──────────────────────────────────────────

const LarasDots: React.FC<{ size?: number; idSuffix: string }> = ({
  size = 20,
  idSuffix,
}) => {
  const frame = useCurrentFrame();
  const rot = (frame * 2.2) % 360;
  const gradId = `sec-stage-dots-${idSuffix}`;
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
      style={{ transform: `rotate(${rot}deg)`, flexShrink: 0 }}
    >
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
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={`url(#${gradId})`} />
      ))}
    </svg>
  );
};

const CheckCircleSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = "#8FD6B4",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <circle
      cx="10"
      cy="10"
      r="9"
      fill={color}
      fillOpacity="0.18"
      stroke={color}
      strokeWidth="1.4"
    />
    <path
      d="M6.4 10.3L8.8 12.7L13.8 7.5"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LockSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = "#8FD6B4",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <rect
      x="4"
      y="10.5"
      width="16"
      height="10"
      rx="3"
      stroke={color}
      strokeWidth="1.8"
    />
    <path
      d="M8 10.5V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V10.5"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="12" cy="15.5" r="1.4" fill={color} />
  </svg>
);

const ShieldSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = "#8FD6B4",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M12 3L4.5 6.2V11.8C4.5 16.5 7.7 20.4 12 21.6C16.3 20.4 19.5 16.5 19.5 11.8V6.2L12 3Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M8.8 12.1L11 14.3L15.4 9.8"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ProhibitSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 15,
  color = "#E5A978",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <circle cx="10" cy="10" r="7.5" stroke={color} strokeWidth="1.75" />
    <path
      d="M5 5L15 15"
      stroke={color}
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

const DownloadSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 15,
  color = "#8FD6B4",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M10 3.5V12.5M10 12.5L6.5 9M10 12.5L13.5 9"
      stroke={color}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4 15.5H16"
      stroke={color}
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

const TrashSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 15,
  color = "#8FD6B4",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M4.5 6H15.5M8 6V4.5C8 3.95 8.45 3.5 9 3.5H11C11.55 3.5 12 3.95 12 4.5V6M6 6L6.6 15.2C6.65 15.95 7.25 16.5 8 16.5H12C12.75 16.5 13.35 15.95 13.4 15.2L14 6"
      stroke={color}
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EyeSlashSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = "#8FD6B4",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M3 12C5.2 7.8 8.3 6 12 6C15.7 6 18.8 7.8 21 12C18.8 16.2 15.7 18 12 18C8.3 18 5.2 16.2 3 12Z"
      stroke={color}
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="2.6" stroke={color} strokeWidth="1.75" />
    <path
      d="M4.5 4.5L19.5 19.5"
      stroke={color}
      strokeWidth="1.85"
      strokeLinecap="round"
    />
  </svg>
);

const DarkPill: React.FC<{
  tone: "trust" | "blocked" | "neutral";
  children: React.ReactNode;
}> = ({ tone, children }) => {
  const palette: Record<string, React.CSSProperties> = {
    trust: {
      background: "rgba(20, 116, 90, 0.28)",
      color: "#8FD6B4",
      border: "1px solid rgba(143, 214, 180, 0.34)",
    },
    blocked: {
      background: "rgba(177, 91, 16, 0.22)",
      color: "#E5A978",
      border: "1px solid rgba(229, 169, 120, 0.35)",
    },
    neutral: {
      background: "rgba(255, 255, 255, 0.07)",
      color: "rgba(255, 255, 255, 0.82)",
      border: "1px solid rgba(255, 255, 255, 0.14)",
    },
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        borderRadius: 999,
        padding: "6px 13px",
        fontSize: 13,
        fontWeight: 600,
        whiteSpace: "nowrap",
        ...palette[tone],
      }}
    >
      {children}
    </span>
  );
};

// ── Expanded Visual Stage Shell (4:3, Product UI Focus) ──────────────────────

const ExpandedStageShell: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cardOpacity = interpolate(frame, [6, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const cardY = interpolate(frame, [6, 30], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill
      style={{
        background: "transparent",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        opacity: exitOpacity,
      }}
    >
      {/* Subtle technical dot matrix */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.28,
          backgroundImage:
            "radial-gradient(circle, rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Centered Expanded Product UI Card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "44px 40px",
          boxSizing: "border-box",
          opacity: cardOpacity,
          transform: `translateY(${cardY}px)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 01: Portability Flow — In & Out Freely (Option 1B) ─────────────────

const OwnershipScene: React.FC<{ lang: SecurityStoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const s = SECURITY_STAGE_COPY[lang].s1;

  const badgeScale = interpolate(frame, [24, 44], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const badgeOpacity = interpolate(frame, [24, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inLineProg = interpolate(frame, [26, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const vaultOpacity = interpolate(frame, [34, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const vaultScale = interpolate(frame, [34, 54], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const outLineProg = interpolate(frame, [54, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const footerOpacity = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const footerY = interpolate(frame, [100, 120], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Row center Ys for 3 stacked 68px cards with 12px gaps (total height 228px)
  const rowYs = [34, 114, 194];
  const pulseT = ((frame - 64) % 48) / 48;
  const showOutPulse = frame >= 70 && pulseT >= 0 && pulseT <= 1;

  return (
    <ExpandedStageShell>
      <div
        style={{
          width: "100%",
          maxWidth: 620,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "rgba(20, 116, 90, 0.25)",
                border: "1px solid rgba(143, 214, 180, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LockSvg size={20} />
            </div>
            <div style={{ fontSize: 19, fontWeight: 600, color: "#FFFFFF" }}>
              {s.title}
            </div>
          </div>

          <div
            style={{
              opacity: badgeOpacity,
              transform: `scale(${badgeScale})`,
            }}
          >
            <DarkPill tone="trust">
              <CheckCircleSvg size={14} />
              {s.ownedBadge}
            </DarkPill>
          </div>
        </div>

        {/* 3-Column Symmetric Portability Flow: Your Files -> Company Vault -> Export/Delete Anytime */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            height: 228,
          }}
        >
          {/* Left Column: Your Company Files (In) */}
          <div
            style={{
              width: 174,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {s.inputs.map((item, idx) => {
              const start = 14 + idx * 10;
              const rOp = interpolate(frame, [start, start + 16], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              });
              const rX = interpolate(frame, [start, start + 16], [-8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              });

              return (
                <div
                  key={item.label}
                  style={{
                    height: 68,
                    boxSizing: "border-box",
                    opacity: rOp,
                    transform: `translateX(${rX}px)`,
                    padding: "0 13px",
                    borderRadius: 10,
                    background: "rgba(13, 21, 34, 0.68)",
                    border: "1px solid rgba(255, 255, 255, 0.11)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: "#FFFFFF",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: "rgba(255, 255, 255, 0.54)",
                      marginTop: 2,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.meta}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Left SVG Connector: Converging Into Company Vault */}
          <svg
            width={44}
            height={228}
            viewBox="0 0 44 228"
            fill="none"
            style={{ flexShrink: 0, overflow: "visible" }}
          >
            {rowYs.map((y) => (
              <g key={`in-${y}`}>
                <path
                  d={`M 0 ${y} C 22 ${y}, 22 114, 44 114`}
                  stroke="rgba(143, 214, 180, 0.2)"
                  strokeWidth={1.6}
                />
                <path
                  d={`M 0 ${y} C 22 ${y}, 22 114, 44 114`}
                  stroke="#8FD6B4"
                  strokeWidth={1.8}
                  strokeDasharray={110}
                  strokeDashoffset={110 * (1 - inLineProg)}
                  strokeLinecap="round"
                />
                <circle cx={0} cy={y} r={3} fill="#8FD6B4" opacity={inLineProg} />
              </g>
            ))}
            <circle cx={44} cy={114} r={3.5} fill="#8FD6B4" opacity={inLineProg} />
          </svg>

          {/* Center Column: Your Company Vault Hub */}
          <div
            style={{
              width: 164,
              height: 158,
              flexShrink: 0,
              boxSizing: "border-box",
              opacity: vaultOpacity,
              transform: `scale(${vaultScale})`,
              borderRadius: 14,
              background: "rgba(13, 21, 34, 0.8)",
              border: "1px solid rgba(143, 214, 180, 0.44)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px 12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 11,
                background: "rgba(20, 116, 90, 0.28)",
                border: "1px solid rgba(143, 214, 180, 0.36)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
              <LockSvg size={20} />
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#FFFFFF",
                lineHeight: 1.25,
              }}
            >
              {s.vaultTitle}
            </div>
            <div
              style={{
                marginTop: 6,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                borderRadius: 999,
                padding: "3px 9px",
                fontSize: 11.5,
                fontWeight: 600,
                background: "rgba(20, 116, 90, 0.28)",
                color: "#8FD6B4",
                border: "1px solid rgba(143, 214, 180, 0.32)",
              }}
            >
              <CheckCircleSvg size={11} />
              {s.vaultSub}
            </div>
          </div>

          {/* Right SVG Connector: Diverging Out to Export / Download / Delete */}
          <svg
            width={44}
            height={228}
            viewBox="0 0 44 228"
            fill="none"
            style={{ flexShrink: 0, overflow: "visible" }}
          >
            <circle cx={0} cy={114} r={3.5} fill="#8FD6B4" opacity={outLineProg} />
            {rowYs.map((y) => {
              const invT = 1 - pulseT;
              const px =
                3 * invT * invT * pulseT * 22 +
                3 * invT * pulseT * pulseT * 22 +
                pulseT * pulseT * pulseT * 44;
              const py =
                invT * invT * invT * 114 +
                3 * invT * invT * pulseT * 114 +
                3 * invT * pulseT * pulseT * y +
                pulseT * pulseT * pulseT * y;

              return (
                <g key={`out-${y}`}>
                  <path
                    d={`M 0 114 C 22 114, 22 ${y}, 44 ${y}`}
                    stroke="rgba(143, 214, 180, 0.2)"
                    strokeWidth={1.6}
                  />
                  <path
                    d={`M 0 114 C 22 114, 22 ${y}, 44 ${y}`}
                    stroke="#8FD6B4"
                    strokeWidth={1.8}
                    strokeDasharray={110}
                    strokeDashoffset={110 * (1 - outLineProg)}
                    strokeLinecap="round"
                  />
                  <circle cx={44} cy={y} r={3} fill="#8FD6B4" opacity={outLineProg} />
                  {showOutPulse && (
                    <circle
                      cx={px}
                      cy={py}
                      r={2.8}
                      fill="#FFFFFF"
                      stroke="#8FD6B4"
                      strokeWidth={1.5}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Right Column: Freedom Out (Export / PDF / Delete Anytime) */}
          <div
            style={{
              width: 194,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {s.outputs.map((item, idx) => {
              const start = 58 + idx * 12;
              const rOp = interpolate(frame, [start, start + 16], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              });
              const rX = interpolate(frame, [start, start + 16], [8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              });

              return (
                <div
                  key={item.label}
                  style={{
                    height: 68,
                    boxSizing: "border-box",
                    opacity: rOp,
                    transform: `translateX(${rX}px)`,
                    padding: "0 13px",
                    borderRadius: 10,
                    background: "rgba(13, 21, 34, 0.72)",
                    border: "1px solid rgba(143, 214, 180, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      background: "rgba(20, 116, 90, 0.24)",
                      border: "1px solid rgba(143, 214, 180, 0.28)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon === "trash" ? (
                      <TrashSvg size={14} />
                    ) : (
                      <DownloadSvg size={14} />
                    )}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13.5,
                        fontWeight: 600,
                        color: "#FFFFFF",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: 11.5,
                        color: "#8FD6B4",
                        marginTop: 2,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.meta}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            opacity: footerOpacity,
            transform: `translateY(${footerY}px)`,
            marginTop: 20,
            padding: "12px 16px",
            borderRadius: 10,
            background: "rgba(20, 116, 90, 0.18)",
            border: "1px solid rgba(143, 214, 180, 0.26)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            fontSize: 13.5,
            fontWeight: 600,
            color: "#8FD6B4",
          }}
        >
          <CheckCircleSvg size={15} />
          <span>{s.footer}</span>
        </div>
      </div>
    </ExpandedStageShell>
  );
};

// ── Scene 02: Data Access Flow — Never Sold, Never Shared ────────────────────

const IsolationScene: React.FC<{ lang: SecurityStoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const s = SECURITY_STAGE_COPY[lang].s2;

  const allowedProgress = interpolate(frame, [24, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const allowedCardOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const allowedCardX = interpolate(frame, [30, 50], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const footerOpacity = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const footerY = interpolate(frame, [100, 120], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Travelling emerald pulse along allowed bezier (0,128) -> (112,32)
  const pulseT = ((frame - 40) % 52) / 52;
  const showPulse = frame >= 44 && pulseT >= 0 && pulseT <= 1;
  const invT = 1 - pulseT;
  const pulseX =
    3 * invT * invT * pulseT * 56 +
    3 * invT * pulseT * pulseT * 56 +
    pulseT * pulseT * pulseT * 112;
  const pulseY =
    invT * invT * invT * 128 +
    3 * invT * invT * pulseT * 128 +
    3 * invT * pulseT * pulseT * 32 +
    pulseT * pulseT * pulseT * 32;

  const blockedYs = [106, 168, 230];

  return (
    <ExpandedStageShell>
      <div
        style={{
          width: "100%",
          maxWidth: 620,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "rgba(20, 116, 90, 0.25)",
                border: "1px solid rgba(143, 214, 180, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShieldSvg size={20} />
            </div>
            <div style={{ fontSize: 19, fontWeight: 600, color: "#FFFFFF" }}>
              {s.title}
            </div>
          </div>

          <DarkPill tone="trust">
            <CheckCircleSvg size={14} />
            {s.badge}
          </DarkPill>
        </div>

        {/* Main 2-Side Flow Diagram: Company Data -> Allowed (Team) vs Blocked (External) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            height: 256,
          }}
        >
          {/* Left Source Node: Your Company Data */}
          <div
            style={{
              width: 196,
              flexShrink: 0,
              padding: "18px 16px",
              borderRadius: 12,
              background: "rgba(13, 21, 34, 0.74)",
              border: "1px solid rgba(143, 214, 180, 0.34)",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: "rgba(20, 116, 90, 0.26)",
                border: "1px solid rgba(143, 214, 180, 0.32)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
              }}
            >
              <LockSvg size={17} />
            </div>
            <div
              style={{
                fontSize: 14.5,
                fontWeight: 600,
                color: "#FFFFFF",
                lineHeight: 1.25,
              }}
            >
              {s.sourceTitle}
            </div>
            <div
              style={{
                fontSize: 11.5,
                color: "rgba(255, 255, 255, 0.56)",
                marginTop: 5,
                lineHeight: 1.4,
              }}
            >
              {s.sourceMeta}
            </div>
          </div>

          {/* Center SVG Flow Connectors & Block Barrier */}
          <svg
            width={112}
            height={256}
            viewBox="0 0 112 256"
            fill="none"
            style={{ flexShrink: 0, overflow: "visible" }}
          >
            {/* Source anchor dot */}
            <circle cx={0} cy={128} r={4} fill="#8FD6B4" />

            {/* Allowed Path (Emerald, goes all the way through to Your Team Only) */}
            <path
              d="M 0 128 C 56 128, 56 32, 112 32"
              stroke="rgba(143, 214, 180, 0.22)"
              strokeWidth={2}
            />
            <path
              d="M 0 128 C 56 128, 56 32, 112 32"
              stroke="#8FD6B4"
              strokeWidth={2.2}
              strokeDasharray={180}
              strokeDashoffset={180 * (1 - allowedProgress)}
              strokeLinecap="round"
            />
            {allowedProgress > 0.85 && (
              <circle cx={112} cy={32} r={4} fill="#8FD6B4" />
            )}
            {showPulse && (
              <circle
                cx={pulseX}
                cy={pulseY}
                r={3.5}
                fill="#FFFFFF"
                stroke="#8FD6B4"
                strokeWidth={2}
              />
            )}

            {/* Vertical Dashed Barrier in front of External Parties */}
            <line
              x1={84}
              y1={86}
              x2={84}
              y2={250}
              stroke="rgba(229, 169, 120, 0.35)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              opacity={interpolate(frame, [46, 64], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />

            {/* Blocked Paths (Warm Amber, stopped at x=84 by ⊘ barrier) */}
            {blockedYs.map((targetY, idx) => {
              const bStart = 48 + idx * 14;
              const bProg = interpolate(frame, [bStart, bStart + 16], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              });
              const badgeScale = interpolate(
                frame,
                [bStart + 8, bStart + 20],
                [0.6, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                }
              );

              return (
                <g key={targetY} opacity={bProg}>
                  <path
                    d={`M 0 128 C 44 128, 44 ${targetY}, 74 ${targetY}`}
                    stroke="rgba(229, 169, 120, 0.52)"
                    strokeWidth={1.6}
                    strokeDasharray="4 4"
                  />
                  {/* Blocked ⊘ Node on barrier */}
                  <g
                    transform={`translate(84, ${targetY}) scale(${badgeScale})`}
                  >
                    <circle
                      cx={0}
                      cy={0}
                      r={10}
                      fill="#151E2C"
                      stroke="#E5A978"
                      strokeWidth={1.6}
                    />
                    <line
                      x1={-5.5}
                      y1={-5.5}
                      x2={5.5}
                      y2={5.5}
                      stroke="#E5A978"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Right Destination Column: 1 Allowed + 3 Blocked */}
          <div
            style={{
              width: 312,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Allowed Destination: Your Team Only */}
            <div
              style={{
                height: 64,
                boxSizing: "border-box",
                opacity: allowedCardOpacity,
                transform: `translateX(${allowedCardX}px)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                padding: "0 14px",
                borderRadius: 10,
                background: "rgba(13, 21, 34, 0.74)",
                border: "1px solid rgba(143, 214, 180, 0.44)",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 14.5,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  {s.allowedTitle}
                </div>
                <div
                  style={{
                    fontSize: 11.5,
                    color: "rgba(255, 255, 255, 0.56)",
                    marginTop: 2,
                    whiteSpace: "nowrap",
                  }}
                >
                  {s.allowedSub}
                </div>
              </div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  borderRadius: 999,
                  padding: "5px 10px",
                  fontSize: 12,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  background: "rgba(20, 116, 90, 0.3)",
                  color: "#8FD6B4",
                  border: "1px solid rgba(143, 214, 180, 0.36)",
                  flexShrink: 0,
                }}
              >
                <CheckCircleSvg size={13} />
                {s.allowedBadge}
              </span>
            </div>

            {/* 3 Blocked External Destinations */}
            <div
              style={{
                marginTop: 16,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {s.blockedTargets.map((target, idx) => {
                const start = 50 + idx * 14;
                const rOpacity = interpolate(frame, [start, start + 16], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                });
                const rX = interpolate(frame, [start, start + 16], [8, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                });

                return (
                  <div
                    key={target}
                    style={{
                      height: 52,
                      boxSizing: "border-box",
                      opacity: rOpacity,
                      transform: `translateX(${rX}px)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      padding: "0 14px",
                      borderRadius: 10,
                      background: "rgba(13, 21, 34, 0.48)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13.5,
                        fontWeight: 500,
                        color: "rgba(255, 255, 255, 0.56)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {target}
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        borderRadius: 999,
                        padding: "4px 10px",
                        fontSize: 12,
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        background: "rgba(177, 91, 16, 0.22)",
                        color: "#E5A978",
                        border: "1px solid rgba(229, 169, 120, 0.34)",
                        flexShrink: 0,
                      }}
                    >
                      <ProhibitSvg size={13} />
                      {s.blockedBadge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            opacity: footerOpacity,
            transform: `translateY(${footerY}px)`,
            marginTop: 20,
            padding: "12px 16px",
            borderRadius: 10,
            background: "rgba(20, 116, 90, 0.18)",
            border: "1px solid rgba(143, 214, 180, 0.26)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            fontSize: 13.5,
            fontWeight: 600,
            color: "#8FD6B4",
          }}
        >
          <CheckCircleSvg size={15} />
          <span>{s.footer}</span>
        </div>
      </div>
    </ExpandedStageShell>
  );
};

// ── Scene 03: Before / After Document Split (Option 3A) ──────────────────────

const MaskingScene: React.FC<{ lang: SecurityStoryLang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const s = SECURITY_STAGE_COPY[lang].s3;

  const filterProg = interpolate(frame, [26, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const rightPanelOpacity = interpolate(frame, [34, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const rightPanelX = interpolate(frame, [34, 52], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const footerOpacity = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const footerY = interpolate(frame, [100, 120], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <ExpandedStageShell>
      <div
        style={{
          width: "100%",
          maxWidth: 620,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LarasDots size={21} idSuffix="s3" />
            </div>
            <div style={{ fontSize: 19, fontWeight: 600, color: "#FFFFFF" }}>
              {s.title}
            </div>
          </div>

          <DarkPill tone="trust">
            <ShieldSvg size={14} />
            {s.badge}
          </DarkPill>
        </div>

        {/* Before / After Side-by-Side Document Split */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Left Panel: Your Real Document */}
          <div
            style={{
              width: 268,
              flexShrink: 0,
              boxSizing: "border-box",
              borderRadius: 12,
              background: "rgba(13, 21, 34, 0.72)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              padding: "14px 15px 15px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
                paddingBottom: 10,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#FFFFFF",
                }}
              >
                {s.leftTitle}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "3px 8px",
                  borderRadius: 999,
                  background: "rgba(255, 255, 255, 0.08)",
                  color: "rgba(255, 255, 255, 0.75)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                {s.leftBadge}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {s.rows.map((row, idx) => {
                const maskStart = 42 + idx * 16;
                const progress = interpolate(
                  frame,
                  [maskStart, maskStart + 16],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE_OUT,
                  }
                );
                const isMasked = row.sensitive && progress > 0.35;

                return (
                  <div
                    key={`left-${row.field}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      height: 32,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11.5,
                        color: "rgba(255, 255, 255, 0.48)",
                        flexShrink: 0,
                      }}
                    >
                      {row.field}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: isMasked ? 400 : 600,
                        fontFamily: row.sensitive ? FONT_SANS : FONT_MONO,
                        color: isMasked
                          ? "rgba(229, 169, 120, 0.65)"
                          : "#FFFFFF",
                        textDecoration: isMasked ? "line-through" : "none",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.raw}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Masking Filter Bridge */}
          <div
            style={{
              width: 84,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              opacity: filterProg,
            }}
          >
            <svg
              width={84}
              height={48}
              viewBox="0 0 84 48"
              fill="none"
              style={{ overflow: "visible" }}
            >
              <line
                x1={0}
                y1={24}
                x2={80}
                y2={24}
                stroke="#8FD6B4"
                strokeWidth={2}
                strokeDasharray="4 3"
              />
              <path
                d="M75 19L81 24L75 29"
                stroke="#8FD6B4"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                width: 40,
                height: 40,
                borderRadius: 999,
                background: "#151E2C",
                border: "1.5px solid rgba(143, 214, 180, 0.6)",
                boxShadow: "0 8px 20px rgba(4, 9, 18, 0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <EyeSlashSvg size={18} />
            </div>
          </div>

          {/* Right Panel: What AI Model Sees */}
          <div
            style={{
              width: 268,
              flexShrink: 0,
              boxSizing: "border-box",
              opacity: rightPanelOpacity,
              transform: `translateX(${rightPanelX}px)`,
              borderRadius: 12,
              background: "rgba(13, 21, 34, 0.74)",
              border: "1px solid rgba(143, 214, 180, 0.38)",
              padding: "14px 15px 15px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
                paddingBottom: 10,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#FFFFFF",
                }}
              >
                {s.rightTitle}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "3px 8px",
                  borderRadius: 999,
                  background: "rgba(20, 116, 90, 0.28)",
                  color: "#8FD6B4",
                  border: "1px solid rgba(143, 214, 180, 0.34)",
                }}
              >
                {s.rightBadge}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {s.rows.map((row, idx) => {
                const maskStart = 42 + idx * 16;
                const progress = interpolate(
                  frame,
                  [maskStart, maskStart + 16],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE_OUT,
                  }
                );

                return (
                  <div
                    key={`right-${row.field}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      height: 32,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11.5,
                        color: "rgba(255, 255, 255, 0.48)",
                        flexShrink: 0,
                      }}
                    >
                      {row.field}
                    </span>
                    {row.sensitive ? (
                      <span
                        style={{
                          opacity: progress,
                          transform: `scale(${interpolate(progress, [0, 1], [0.9, 1])})`,
                          fontFamily: FONT_MONO,
                          fontSize: 12,
                          fontWeight: 700,
                          letterSpacing: "-0.01em",
                          color: "#8FD6B4",
                          background: "rgba(20, 116, 90, 0.3)",
                          border: "1px solid rgba(143, 214, 180, 0.38)",
                          borderRadius: 6,
                          padding: "4px 8px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.token}
                      </span>
                    ) : (
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 13,
                          fontWeight: 600,
                          color: "#FFFFFF",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.token}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            opacity: footerOpacity,
            transform: `translateY(${footerY}px)`,
            marginTop: 20,
            padding: "12px 16px",
            borderRadius: 10,
            background: "rgba(20, 116, 90, 0.18)",
            border: "1px solid rgba(143, 214, 180, 0.26)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            fontSize: 13.5,
            fontWeight: 600,
            color: "#8FD6B4",
          }}
        >
          <ShieldSvg size={16} />
          <span>{s.footer}</span>
        </div>
      </div>
    </ExpandedStageShell>
  );
};

// ── Main 3-Scene Security Storytelling Composition ───────────────────────────

export const LarasSecurityStory: React.FC<LarasSecurityStoryProps> = ({
  lang,
}) => {
  return (
    <AbsoluteFill style={{ background: "transparent" }}>
      <Sequence from={0} durationInFrames={SECURITY_SCENE_FRAMES}>
        <OwnershipScene lang={lang} />
      </Sequence>
      <Sequence
        from={SECURITY_SCENE_FRAMES}
        durationInFrames={SECURITY_SCENE_FRAMES}
      >
        <IsolationScene lang={lang} />
      </Sequence>
      <Sequence
        from={SECURITY_SCENE_FRAMES * 2}
        durationInFrames={SECURITY_SCENE_FRAMES}
      >
        <MaskingScene lang={lang} />
      </Sequence>
    </AbsoluteFill>
  );
};
