"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AndroidLogo,
  AppleLogo,
  CheckCircle,
  Info,
  Minus,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import Velaris from "@/components/ui/velaris";
import {
  ManualWorkIllustration,
  ApprovalWorkflowIllustration,
  ToolDilemmaIllustration,
} from "@/components/ui/problem-illustrations";
import {
  APP_LOGIN_URL,
  COPY_V3,
  DEMO_MAILTO,
  HERO_BG_V3,
  HERO_COLORS_V3,
  STORE_URL_APPLE,
  STORE_URL_PLAY,
  type LangV3,
} from "@/components/v3/v3-copy";
import {
  CtaFooterV3,
  EyebrowBadgeV3,
  NavV3,
  RevealV3,
  SmoothScrollV3,
  useV3Lang,
} from "@/components/v3/v3-chrome";
import { ChatSimulation } from "@/components/ui/chat-simulation";
import { MeetLarasShowcaseV3 } from "@/components/v3/v3-meet-showcase";
import {
  DataOwnershipIllustration,
  NeverSharedIllustration,
  AiMaskingIllustration,
} from "@/components/v3/v3-security-illustrations";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ── Section 1: Hero (#top) ───────────────────────────────────────────────────

function HeroV3({ lang }: { lang: LangV3 }) {
  const reduce = useReducedMotion();
  const t = COPY_V3[lang].hero;

  return (
    <section id="top" className="relative overflow-hidden bg-[#151e2c]">
      <Velaris
        bg={HERO_BG_V3}
        colors={HERO_COLORS_V3}
        speed={1.0}
        grain={0.35}
        height="100%"
        className="absolute inset-0"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-28 pb-14 text-center sm:px-6 sm:pt-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <EyebrowBadgeV3 tone="dark">{t.eyebrow}</EyebrowBadgeV3>
        </motion.div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.14] font-semibold tracking-tight text-balance text-white sm:text-5xl sm:leading-[1.1] lg:text-[3.9rem]"
        >
          <span className="block">{t.h1Prefix}</span>
          <span className="mt-1 block">{t.h1Accent}</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-[66ch] text-base leading-relaxed text-white/80 md:text-lg"
        >
          {t.sub}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={APP_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold whitespace-nowrap text-[#0B1F33] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition hover:bg-[#E9F3EC] active:translate-y-px active:scale-[0.98]"
          >
            {t.primary}
          </a>
          <a
            href={DEMO_MAILTO}
            className="rounded-full bg-white/5 px-7 py-3.5 text-sm font-semibold whitespace-nowrap text-white ring-1 ring-white/40 backdrop-blur-xs transition hover:bg-white/10 hover:ring-white active:translate-y-px active:scale-[0.98]"
          >
            {t.secondary}
          </a>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-white/70"
        >
          <a
            href={STORE_URL_APPLE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white"
          >
            <AppleLogo size={14} weight="fill" />
            App Store
          </a>
          <span aria-hidden className="text-white/30">
            ·
          </span>
          <a
            href={STORE_URL_PLAY}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white"
          >
            <AndroidLogo size={14} weight="fill" />
            Google Play
          </a>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-9 max-w-[646px]"
        >
          <ChatSimulation
            lang={lang}
            variant="v3"
            showSubtitle={false}
            delayMultiplier={1}
            heroSectionId="top"
          />
        </motion.div>

        {/* Single-line Capability Strip below interactive mockup */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.46 }}
          className="mt-6 flex justify-center"
        >
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full bg-white/6 px-4 py-1.5 text-xs text-white/75 ring-1 ring-white/12">
            <span>
              <strong className="font-semibold text-[#8FD6B4]">
                {t.capabilityStrip.availableLabel}
              </strong>{" "}
              {t.capabilityStrip.availableValue}
            </span>
            <span aria-hidden className="text-white/30">
              ·
            </span>
            <span className="text-white/60">
              {t.capabilityStrip.soonLabel} {t.capabilityStrip.soonValue}
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Section 2: The Problem (#problem) ────────────────────────────────────────

const PROBLEM_ILLUSTRATIONS = [
  ManualWorkIllustration,
  ApprovalWorkflowIllustration,
  ToolDilemmaIllustration,
] as const;

function ProblemSectionV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].problem;

  return (
    <section id="problem" className="flex min-h-[90svh] items-center bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <RevealV3>
          <div className="mx-auto max-w-[720px] text-center">
            <EyebrowBadgeV3>{t.eyebrow}</EyebrowBadgeV3>
            <h2 className="mt-4 text-3xl leading-[1.15] font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-4xl lg:text-[2.6rem]">
              {t.h2}
            </h2>
            <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed text-[#475467] md:text-lg">
              {t.sub}
            </p>
          </div>
        </RevealV3>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.cards.map((card, i) => {
            const Illustration = PROBLEM_ILLUSTRATIONS[i];
            return (
              <RevealV3 key={card.tag} delay={i * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-[#ECEAE2] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(11,31,51,0.07)] lg:p-7">
                  <div>
                    <Illustration lang={lang} />
                  </div>
                  <h3 className="mt-5 text-lg leading-snug font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-[1.15rem]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                    {card.desc}
                  </p>
                </article>
              </RevealV3>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Section 3: Bridge Statement (#bridge) ────────────────────────────────────

function BridgeSectionV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].bridge;
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement | null>(null);

  const words = t.segments.flatMap((seg) =>
    seg.text
      .trim()
      .split(/\s+/)
      .map((word) => ({ word, bold: seg.bold }))
  );

  useEffect(() => {
    const el = frameRef.current;
    if (!el || reduce) return;

    const ctx = gsap.context(() => {
      const wordNodes = el.querySelectorAll<HTMLElement>("[data-magic-word]");
      if (!wordNodes.length) return;

      gsap.set(wordNodes, { opacity: 0.16 });
      gsap.to(wordNodes, {
        opacity: 1,
        duration: 0.35,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          end: "bottom 65%",
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [lang, reduce]);

  return (
    <section id="bridge" className="flex min-h-[82svh] items-center bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div
          ref={frameRef}
          className="relative border border-transparent bg-white px-7 py-12 text-left sm:px-14 sm:py-16 lg:px-20 lg:py-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(11, 31, 51, 0.16) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
            borderImage:
              "linear-gradient(135deg, #B15B10 0%, #B57E57 37.5%, #61908E 75%, #3C9FB0 100%) 1",
          }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[6px] -left-[6px] h-3 w-3"
            style={{ background: "linear-gradient(135deg, #B15B10, #B57E57)" }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[6px] -right-[6px] h-3 w-3"
            style={{ background: "linear-gradient(135deg, #B57E57, #61908E)" }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-[6px] -left-[6px] h-3 w-3"
            style={{ background: "linear-gradient(135deg, #B57E57, #61908E)" }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -right-[6px] -bottom-[6px] h-3 w-3"
            style={{ background: "linear-gradient(135deg, #61908E, #3C9FB0)" }}
          />

          <h2 className="text-3xl leading-[1.18] tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-[3.5rem]">
            {words.map((item, idx) => (
              <span
                key={`${lang}-${idx}-${item.word}`}
                data-magic-word
                className={`mr-[0.24em] inline-block transition-colors ${
                  item.bold
                    ? "font-semibold text-[#0B1F33]"
                    : "font-light text-[#667085]"
                }`}
                style={reduce ? undefined : { opacity: 0.16 }}
              >
                {item.word}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}

// ── Section 4: Meet Laras — Interactive Showcase (#meet) ─────────────────────
// Implemented in @/components/v3/v3-meet-showcase.tsx

// ── Section 5: A Chatbot vs Laras (#comparison) ──────────────────────────────

function ChatbotComparisonV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].comparison;

  return (
    <section id="comparison" className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:py-24">
        <RevealV3>
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className="text-[1.75rem] leading-[1.15] font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-4xl lg:text-[2.6rem]">
              {t.h2}
            </h2>
            <p className="mx-auto mt-3 max-w-[56ch] text-[15px] leading-relaxed text-[#475467] sm:mt-3.5 sm:text-base md:text-lg">
              {t.sub}
            </p>
          </div>
        </RevealV3>

        <RevealV3 delay={0.08}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E3E6DF] bg-white sm:mt-11">
            {/* Always-visible 2-Column Header */}
            <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] border-b border-[#E3E6DF] sm:grid-cols-2">
              <div className="flex items-center border-r border-[#E3E6DF] bg-[#FAF9F5] px-3.5 py-3.5 text-[13px] font-medium text-[#667085] sm:px-8 sm:py-4 sm:text-sm">
                {t.leftHeader}
              </div>
              <div className="relative flex items-center gap-2 bg-[#EFF7F2] px-3.5 py-3.5 text-[13px] font-semibold text-[#0D5240] sm:px-8 sm:py-4 sm:text-sm">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#14745A]"
                />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#14745A]"
                />
                <span>{t.rightHeader}</span>
              </div>
            </div>

            {/* Paired Side-by-Side Rows */}
            <div className="divide-y divide-[#ECEEF2]">
              {t.rows.map((row) => (
                <div
                  key={row.chatbot}
                  className="group grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:grid-cols-2"
                >
                  <div className="flex items-start gap-3 border-r border-[#ECEEF2] bg-[#FCFBF8] px-3.5 py-3.5 text-[13.5px] leading-snug text-[#667085] transition-colors duration-150 group-hover:bg-[#F7F5EE] sm:px-8 sm:py-5 sm:text-[15px] sm:leading-relaxed">
                    <Minus
                      size={16}
                      weight="bold"
                      className="mt-1 hidden shrink-0 text-[#98A2B3] sm:block"
                    />
                    <span className="break-words">{row.chatbot}</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#F7FBF9] px-3.5 py-3.5 text-[13.5px] leading-snug font-semibold text-[#0B1F33] transition-colors duration-150 group-hover:bg-[#EEF7F2] sm:gap-3 sm:px-8 sm:py-5 sm:text-[15px] sm:leading-relaxed">
                    <CheckCircle
                      size={16}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[#14745A] sm:mt-0.5 sm:h-[18px] sm:w-[18px]"
                    />
                    <span className="break-words">{row.laras}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealV3>
      </div>
    </section>
  );
}

// ── Section 6: Services — Expenses & Payables Handled (#services) ────────────

function ServicesSectionV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].services;
  const [activeId, setActiveId] = useState<string>(t.cards[0].id);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "expenses" || hash === "payables") {
        setActiveId(hash);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const activeCard =
    t.cards.find((card) => card.id === activeId) ?? t.cards[0];

  return (
    <section id="services" className="relative bg-[#F4F3EC]">
      {/* Invisible anchor targets so #expenses & #payables links scroll cleanly */}
      <span
        id="expenses"
        className="pointer-events-none absolute top-0 scroll-mt-24"
        aria-hidden="true"
      />
      <span
        id="payables"
        className="pointer-events-none absolute top-0 scroll-mt-24"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:py-24">
        <RevealV3>
          <div className="mx-auto max-w-[720px] text-center">
            <EyebrowBadgeV3>{t.eyebrow}</EyebrowBadgeV3>
            <h2 className="mt-4 text-[1.75rem] leading-[1.15] font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-4xl lg:text-[2.6rem]">
              {t.h2}
            </h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#475467] sm:mt-3.5 sm:text-base md:text-lg">
              {t.sub}
            </p>
          </div>
        </RevealV3>

        {/* Service Switcher (Expenses | Payables) */}
        <RevealV3 delay={0.05}>
          <div className="mt-8 flex justify-center sm:mt-10">
            <div
              role="tablist"
              aria-label={
                lang === "id"
                  ? "Layanan Finance Laras"
                  : "Laras Finance services"
              }
              className="grid w-full max-w-md grid-cols-2 rounded-xl border border-[#DFDDD4] bg-[#ECEAE1] p-1"
            >
              {t.cards.map((card) => {
                const isSelected = card.id === activeCard.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    id={`tab-${card.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${card.id}`}
                    onClick={() => setActiveId(card.id)}
                    className={`min-h-[44px] rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A] sm:px-5 sm:text-sm ${
                      isSelected
                        ? "bg-white text-[#0B1F33] shadow-[0_1px_2px_rgba(11,31,51,0.08)]"
                        : "text-[#57606F] hover:text-[#0B1F33]"
                    }`}
                  >
                    {card.title}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealV3>

        {/* Active Service Card + Side-by-Side Table */}
        <RevealV3 delay={0.08}>
          <article
            role="tabpanel"
            id={`panel-${activeCard.id}`}
            aria-labelledby={`tab-${activeCard.id}`}
            className="mt-5 overflow-hidden rounded-2xl border border-[#E3E6DF] bg-white sm:mt-6"
          >
            {/* Card Header */}
            <div className="border-b border-[#E3E6DF] px-4 py-5 sm:px-8 sm:py-7">
              <h3 className="text-xl font-semibold tracking-tight text-[#0B1F33] sm:text-2xl">
                {activeCard.title}
              </h3>
              <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-[#475467] sm:text-[15px]">
                {activeCard.desc}
              </p>
            </div>

            {/* Always-visible 2-Column Header (matches #comparison) */}
            <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] border-b border-[#E3E6DF] sm:grid-cols-2">
              <div className="flex items-center border-r border-[#E3E6DF] bg-[#FAF9F5] px-3.5 py-3 text-[13px] font-medium text-[#667085] sm:px-8 sm:py-3.5 sm:text-sm">
                {activeCard.leftHeader}
              </div>
              <div className="relative flex items-center gap-2 bg-[#EFF7F2] px-3.5 py-3 text-[13px] font-semibold text-[#0D5240] sm:px-8 sm:py-3.5 sm:text-sm">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#14745A]"
                />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#14745A]"
                />
                <span>{activeCard.rightHeader}</span>
              </div>
            </div>

            {/* 6 Side-by-Side Comparison Rows */}
            <div className="divide-y divide-[#ECEEF2]">
              {activeCard.rows.map((row) => (
                <div
                  key={row.problem}
                  className="group grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:grid-cols-2"
                >
                  <div className="flex items-start gap-3 border-r border-[#ECEEF2] bg-[#FCFBF8] px-3.5 py-3.5 text-[13px] leading-snug text-[#667085] transition-colors duration-150 group-hover:bg-[#F7F5EE] sm:px-8 sm:py-4.5 sm:text-[15px] sm:leading-relaxed">
                    <Minus
                      size={16}
                      weight="bold"
                      className="mt-1 hidden shrink-0 text-[#98A2B3] sm:block"
                    />
                    <span className="break-words">{row.problem}</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#F7FBF9] px-3.5 py-3.5 text-[13px] leading-snug font-medium text-[#0B1F33] transition-colors duration-150 group-hover:bg-[#EEF7F2] sm:gap-3 sm:px-8 sm:py-4.5 sm:text-[15px] sm:leading-relaxed">
                    <CheckCircle
                      size={16}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[#14745A] sm:h-[18px] sm:w-[18px]"
                    />
                    <span className="break-words">{row.laras}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </RevealV3>

        {/* Trust Callout Strip */}
        <RevealV3 delay={0.1}>
          <div className="mt-5 flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E0D7] bg-[#FAF9F5] px-5 py-4 text-center sm:mt-6 sm:flex-row sm:gap-2.5 sm:px-7 sm:py-4 sm:text-left">
            <Info
              size={20}
              weight="duotone"
              className="shrink-0 text-[#14745A]"
            />
            <p className="text-sm leading-relaxed font-medium text-[#344054] sm:text-[14.5px]">
              {t.trustCallout}
            </p>
          </div>
        </RevealV3>

        {/* Coming Soon Roadmap Strip */}
        <RevealV3 delay={0.12}>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[13px] text-[#57606F]">
            <span className="font-medium">
              {lang === "id" ? "Segera hadir:" : "Coming soon:"}
            </span>
            {["HR", "Legal", "IT"].map((dept) => (
              <span
                key={dept}
                className="rounded-full border border-[#DFDDD4] bg-white/70 px-3 py-0.5 text-[13px] font-medium text-[#475467]"
              >
                {dept}
              </span>
            ))}
          </div>
        </RevealV3>
      </div>
    </section>
  );
}

// ── Section 7: Security & Trust (#security) ──────────────────────────────────

const SECURITY_ILLUSTRATIONS_V3 = [
  DataOwnershipIllustration,
  NeverSharedIllustration,
  AiMaskingIllustration,
] as const;

function SecurityTrustV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].security;

  return (
    <section id="security" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <RevealV3>
          <div className="mx-auto max-w-[720px] text-center">
            <EyebrowBadgeV3>{t.eyebrow}</EyebrowBadgeV3>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-[#0B1F33] md:text-4xl">
              {t.h2}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475467] md:text-lg">
              {t.sub}
            </p>
          </div>
        </RevealV3>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.cards.map((card, i) => {
            const Illustration = SECURITY_ILLUSTRATIONS_V3[i];
            return (
              <RevealV3 key={card.title} delay={i * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-[#ECEAE2] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(11,31,51,0.07)] lg:p-7">
                  <div>
                    <Illustration lang={lang} />
                  </div>
                  <h3 className="mt-5 text-lg leading-snug font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-[1.2rem]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467] sm:text-[15px]">
                    {card.body}
                  </p>
                </article>
              </RevealV3>
            );
          })}
        </div>

        <RevealV3 delay={0.14}>
          <div className="mt-8 text-center">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center text-sm font-semibold text-[#0B1F33] underline decoration-[#0B1F33]/50 underline-offset-4 transition hover:text-[#14745A] hover:decoration-[#14745A] sm:text-[15px]"
            >
              {t.commitmentLink}
            </Link>
          </div>
        </RevealV3>
      </div>
    </section>
  );
}

// ── Section 8: How It Works (#how-it-works) ──────────────────────────────────

function HowItWorksV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].howItWorks;

  return (
    <section id="how-it-works" className="bg-[#F4F3EC]">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-16">
          {/* Left: Editorial Header */}
          <RevealV3>
            <div className="max-w-[540px] text-left">
              <EyebrowBadgeV3>{t.eyebrow}</EyebrowBadgeV3>
              <h2 className="mt-4 text-[1.75rem] leading-[1.15] font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-4xl lg:text-[2.45rem]">
                {t.h2}
              </h2>
              <p className="mt-3.5 max-w-[44ch] text-[15px] leading-relaxed text-[#475467] sm:text-base md:text-lg">
                {t.sub}
              </p>
            </div>
          </RevealV3>

          {/* Right: 4-Step Vertical Timeline */}
          <RevealV3 delay={0.08}>
            <ol className="relative" aria-label={t.eyebrow}>
              {t.steps.map((s, idx) => {
                const isLast = idx === t.steps.length - 1;
                return (
                  <li
                    key={s.num}
                    className={`group relative flex gap-4 sm:gap-6 ${
                      isLast ? "pb-0" : "pb-7 sm:pb-8"
                    }`}
                  >
                    {/* Vertical Connector Line (stops cleanly at the last node) */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute top-9 bottom-0 left-[17px] w-px bg-[#D8D7CE] transition-colors duration-200 group-hover:bg-[#14745A]/45"
                      />
                    )}

                    {/* Step Node */}
                    <span className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8D7CE] bg-white font-mono text-xs font-semibold text-[#0D5240] transition-colors duration-200 group-hover:border-[#14745A] group-hover:bg-[#14745A] group-hover:text-white">
                      {s.num}
                    </span>

                    {/* Step Content */}
                    <div
                      className={`min-w-0 flex-1 pt-1 ${
                        isLast ? "" : "border-b border-[#E3E1D8] pb-7 sm:pb-8"
                      }`}
                    >
                      <h3 className="text-base leading-snug font-semibold tracking-tight text-[#0B1F33] sm:text-lg">
                        {s.title}
                      </h3>
                      <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#475467] sm:text-[15px]">
                        {s.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </RevealV3>
        </div>
      </div>
    </section>
  );
}

// ── Page Entry ───────────────────────────────────────────────────────────────

export default function PageV3() {
  const { lang, setLang } = useV3Lang();

  return (
    <>
      <NavV3 lang={lang} mode="home" />
      <div id="smooth-wrapper">
        <main
          id="smooth-content"
          className="min-h-[100dvh] bg-white text-[#0B1F33]"
        >
          <HeroV3 lang={lang} />
          <ProblemSectionV3 lang={lang} />
          <BridgeSectionV3 lang={lang} />
          <MeetLarasShowcaseV3 lang={lang} />
          <ChatbotComparisonV3 lang={lang} />
          <ServicesSectionV3 lang={lang} />
          <SecurityTrustV3 lang={lang} />
          <HowItWorksV3 lang={lang} />
          <CtaFooterV3 lang={lang} setLang={setLang} />
        </main>
      </div>
      <SmoothScrollV3 lang={lang} />
    </>
  );
}
