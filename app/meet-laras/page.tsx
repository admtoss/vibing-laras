"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft } from "@phosphor-icons/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import Velaris from "@/components/ui/velaris";
import {
  APP_LOGIN_URL,
  COPY_V3,
  HERO_BG_V3,
  HERO_COLORS_V3,
  type LangV3,
  type MeetLarasCardV3,
} from "@/components/v3/v3-copy";
import {
  FooterColumnsV3,
  NavV3,
  SmoothScrollV3,
  useV3Lang,
} from "@/components/v3/v3-chrome";
import {
  ChatStageFrame,
  EASE_UI,
  useChatSimulationTimeline,
} from "@/components/v3/v3-meet-chat-stage";

type ChapterConfig = {
  id: string;
  num: string;
  cardIds: readonly [number, number, number];
  surface: "warm" | "white";
  copy: Record<
    LangV3,
    {
      jumpLabel: string;
      eyebrow: string;
      heading: string;
      lead: string;
    }
  >;
};

const CHAPTERS: readonly ChapterConfig[] = [
  {
    id: "chapter-1",
    num: "01",
    cardIds: [1, 2, 3],
    surface: "warm",
    copy: {
      en: {
        jumpLabel: "01 · Execution",
        eyebrow: "01 · EXECUTION",
        heading: "She does the heavy lifting.",
        lead: "Remembers your company context, rechecks every number, and points out what changed before a draft reaches your desk.",
      },
      id: {
        jumpLabel: "01 · Eksekusi",
        eyebrow: "01 · EKSEKUSI",
        heading: "Ia membereskan pekerjaan beratnya.",
        lead: "Mengingat konteks perusahaan, menghitung ulang setiap angka, dan menyoroti perubahan sebelum draf sampai ke meja Anda.",
      },
    },
  },
  {
    id: "chapter-2",
    num: "02",
    cardIds: [4, 5, 6],
    surface: "white",
    copy: {
      en: {
        jumpLabel: "02 · Accountability",
        eyebrow: "02 · ACCOUNTABILITY",
        heading: "She closes the loop.",
        lead: "Matches every payment slip to what was approved, keeps an immutable audit trail, and asks one plain question when details are unclear.",
      },
      id: {
        jumpLabel: "02 · Akuntabilitas",
        eyebrow: "02 · AKUNTABILITAS",
        heading: "Ia menuntaskan sampai arsip.",
        lead: "Mencocokkan setiap bukti bayar dengan memo yang disetujui, mencatat seluruh riwayat, dan bertanya singkat tanpa menyuruh Anda mengisi form.",
      },
    },
  },
  {
    id: "chapter-3",
    num: "03",
    cardIds: [7, 8, 9],
    surface: "warm",
    copy: {
      en: {
        jumpLabel: "03 · Boundaries",
        eyebrow: "03 · BOUNDARIES",
        heading: "She watches and respects your authority.",
        lead: "Alerts approvers before bills go overdue, adapts to your team’s habits, and leaves every final sign-off strictly in human hands.",
      },
      id: {
        jumpLabel: "03 · Kendali",
        eyebrow: "03 · KENDALI",
        heading: "Ia berjaga dan tahu batas tugasnya.",
        lead: "Mengingatkan sebelum tagihan jatuh tempo, menyesuaikan cara kerja tim Anda, dan menjaga agar setiap keputusan tetap di tangan tim Anda.",
      },
    },
  },
];

function MeetLarasChapterSection({
  chapter,
  cards,
  lang,
}: {
  chapter: ChapterConfig;
  cards: MeetLarasCardV3[];
  lang: LangV3;
}) {
  const baseId = useId();
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeCard = cards[activeIdx] ?? cards[0];
  const copy = chapter.copy[lang];
  const isWarm = chapter.surface === "warm";

  const {
    reduce,
    paused,
    togglePause,
    phase,
    cycleKey,
    setInteractionLocked,
  } = useChatSimulationTimeline(activeCard.id);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      nextIdx = (idx + 1) % cards.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      nextIdx = (idx - 1 + cards.length) % cards.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIdx = cards.length - 1;
    } else {
      return;
    }
    setActiveIdx(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id={chapter.id}
      className={isWarm ? "bg-[#F4F3EC] text-[#0B1F33]" : "bg-white text-[#0B1F33]"}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        {/* Top-aligned chapter header on the left .wrap edge */}
        <div className="max-w-[660px]">
          <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#0D5240] uppercase">
            {copy.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-4xl lg:text-[2.45rem]">
            {copy.heading}
          </h2>
          <p className="mt-3.5 max-w-[56ch] text-base leading-[1.6] text-[#0B1F33]/78 md:text-[17px]">
            {copy.lead}
          </p>
        </div>

        {/* Consistent Split: Text Left (5 cols) / Live Chat Stage Right (7 cols) */}
        <div className="mt-11 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: 3 Capability Tabs */}
          <div
            role="tablist"
            aria-label={copy.heading}
            className="flex flex-col justify-center border-t border-[#0B1F33]/12 lg:col-span-5"
          >
            {cards.map((card, idx) => {
              const isActive = idx === activeIdx;
              const tabId = `${baseId}-tab-${card.id}`;
              const panelId = `${baseId}-panel`;

              return (
                <div key={card.id} className="border-b border-[#0B1F33]/12">
                  <button
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`group relative flex w-full flex-col py-5 pr-4 pl-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14745A] ${
                      isActive
                        ? isWarm
                          ? "bg-white/75"
                          : "bg-[#F4F3EC]/80"
                        : isWarm
                          ? "hover:bg-white/40"
                          : "hover:bg-[#F4F3EC]/45"
                    }`}
                  >
                    {/* Active 2.5px ink edge indicator */}
                    <span
                      aria-hidden
                      className="absolute top-0 bottom-0 left-0 w-[2.5px] origin-top bg-[#0B1F33] transition-transform duration-200"
                      style={{
                        transform: isActive ? "scaleY(1)" : "scaleY(0)",
                        transitionTimingFunction: EASE_UI,
                      }}
                    />

                    <span
                      className={`text-[18px] leading-snug tracking-tight transition-colors duration-150 sm:text-[19px] ${
                        isActive
                          ? "font-semibold text-[#0B1F33]"
                          : "font-medium text-[#0B1F33]/72 group-hover:text-[#0B1F33]"
                      }`}
                    >
                      {card.title}
                    </span>
                    <span
                      className={`mt-1.5 text-[15.5px] leading-[1.55] transition-colors duration-150 ${
                        isActive ? "text-[#0B1F33]/84" : "text-[#0B1F33]/64"
                      }`}
                    >
                      {card.desc}
                    </span>
                  </button>

                  {/* Mobile / Tablet (< lg) inline animated chat stage */}
                  {isActive && (
                    <div className="pt-2 pb-5 lg:hidden">
                      <ChatStageFrame
                        cardId={card.id}
                        lang={lang}
                        phase={phase}
                        cycleKey={cycleKey}
                        reduce={reduce}
                        paused={paused}
                        onTogglePause={togglePause}
                        onInteract={setInteractionLocked}
                        compact
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column (Desktop lg+): Fixed-height Chat Simulation Stage */}
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeCard.id}`}
            className="hidden lg:col-span-7 lg:block"
          >
            <ChatStageFrame
              cardId={activeCard.id}
              lang={lang}
              phase={phase}
              cycleKey={cycleKey}
              reduce={reduce}
              paused={paused}
              onTogglePause={togglePause}
              onInteract={setInteractionLocked}
              heightClass="h-[540px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MeetLarasV3Page() {
  const { lang, setLang } = useV3Lang();
  const reduce = useReducedMotion();
  const t = COPY_V3[lang].meetLaras;

  return (
    <>
      <NavV3 lang={lang} mode="subpage" />
      <div id="smooth-wrapper">
        <main
          id="smooth-content"
          className="min-h-[100dvh] bg-white text-[#0B1F33]"
        >
          {/* A. Dark Atmospheric Hero */}
          <section id="top" className="relative overflow-hidden bg-[#151e2c]">
            <Velaris
              bg={HERO_BG_V3}
              colors={HERO_COLORS_V3}
              speed={1.0}
              grain={0.35}
              height="100%"
              className="absolute inset-0"
            />
            <div className="relative z-10 mx-auto max-w-6xl px-4 pt-32 pb-20 sm:px-6 sm:pt-36 sm:pb-24">
              <div className="max-w-3xl">
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[12px] font-semibold tracking-[0.14em] text-white/75 uppercase"
                >
                  {t.eyebrow}
                </motion.p>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-4 text-3xl leading-[1.1] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.5rem]"
                >
                  {t.h2}
                </motion.h1>

                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-5 max-w-[62ch] text-base leading-relaxed text-white/80 md:text-lg"
                >
                  {t.pageSub}
                </motion.p>

                {/* Quick Jump Links to the 3 Chapters */}
                <motion.nav
                  aria-label="Chapters"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-9 flex flex-wrap items-center gap-2.5"
                >
                  {CHAPTERS.map((ch) => (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      className="inline-flex min-h-[40px] items-center rounded-full bg-white/8 px-4 py-2 font-mono text-[12px] font-medium text-white/90 ring-1 ring-white/20 transition-[transform,background-color,border-color] duration-150 hover:-translate-y-px hover:bg-white/15 hover:ring-white/40 active:translate-y-px active:scale-[0.985]"
                      style={{ transitionTimingFunction: EASE_UI }}
                    >
                      {ch.copy[lang].jumpLabel}
                    </a>
                  ))}
                </motion.nav>
              </div>
            </div>
          </section>

          {/* B. 3 Editorial Chapters (3 + 3 + 3) */}
          {CHAPTERS.map((chapter) => {
            const chapterCards = chapter.cardIds.map(
              (id) => t.cards.find((c) => c.id === id)!
            );
            return (
              <MeetLarasChapterSection
                key={chapter.id}
                chapter={chapter}
                cards={chapterCards}
                lang={lang}
              />
            );
          })}

          {/* C. Bottom CTA + Shared Footer */}
          <section className="relative overflow-hidden bg-[#151e2c] text-white">
            <Velaris
              bg={HERO_BG_V3}
              colors={HERO_COLORS_V3}
              speed={1.0}
              grain={0.35}
              height="100%"
              className="absolute inset-0"
            />
            <div className="relative z-10 mx-auto max-w-4xl px-4 pt-16 pb-6 text-center sm:px-6 lg:pt-24">
              <h2 className="mx-auto max-w-[24ch] text-3xl leading-[1.14] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
                {t.pageBottomCta.h2}
              </h2>
              <p className="mt-4 text-sm font-medium tracking-wide text-white/70">
                {t.pageBottomCta.sub}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={APP_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold whitespace-nowrap text-[#0B1F33] shadow-[0_8px_30px_rgba(255,255,255,0.2)] transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-[#E9F3EC] active:translate-y-px active:scale-[0.985]"
                  style={{ transitionTimingFunction: EASE_UI }}
                >
                  {t.pageBottomCta.primary}
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-white/5 px-7 py-3.5 text-sm font-semibold whitespace-nowrap text-white ring-1 ring-white/40 transition-[transform,background-color,border-color] duration-150 hover:-translate-y-px hover:bg-white/10 hover:ring-white active:translate-y-px active:scale-[0.985]"
                  style={{ transitionTimingFunction: EASE_UI }}
                >
                  <ArrowLeft size={15} weight="bold" />
                  {t.pageBottomCta.secondary}
                </Link>
              </div>
            </div>

            <FooterColumnsV3 lang={lang} setLang={setLang} />
          </section>
        </main>
      </div>
      <SmoothScrollV3 lang={lang} />
    </>
  );
}
