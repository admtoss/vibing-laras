"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  COPY_V3,
  MEET_LARAS_HOMEPAGE_IDS,
  type LangV3,
} from "@/components/v3/v3-copy";
import {
  ChatStageFrame,
  EASE_UI,
  useChatSimulationTimeline,
} from "@/components/v3/v3-meet-chat-stage";
import { EyebrowBadgeV3 } from "@/components/v3/v3-chrome";

// ── Main Revamped Section: Meet Laras (#meet) ────────────────────────────────

export function MeetLarasShowcaseV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].meetLaras;
  const baseId = useId();

  const featuredCards = MEET_LARAS_HOMEPAGE_IDS.map(
    (id) => t.cards.find((c) => c.id === id)!
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeCard = featuredCards[activeIdx] ?? featuredCards[0];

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
      nextIdx = (idx + 1) % featuredCards.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      nextIdx = (idx - 1 + featuredCards.length) % featuredCards.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIdx = featuredCards.length - 1;
    } else {
      return;
    }
    setActiveIdx(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section id="meet" className="bg-[#F4F3EC] text-[#0B1F33]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        {/* Top-aligned editorial header on the left .wrap edge */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <EyebrowBadgeV3>{t.eyebrow}</EyebrowBadgeV3>
            <h2 className="mt-4 text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-[#0B1F33] sm:text-4xl lg:text-[2.65rem]">
              {t.h2}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-[1.6] text-[#0B1F33]/78 md:text-[17px]">
              {t.sub}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/meet-laras"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F33] border border-[#0B1F33]/15 transition-[transform,background-color,color,border-color] duration-150 hover:-translate-y-px hover:border-[#0B1F33] hover:bg-[#0B1F33] hover:text-white active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A]"
              style={{ transitionTimingFunction: EASE_UI }}
            >
              <span>{t.actionLink}</span>
              <ArrowRight
                size={15}
                weight="bold"
                className="transition-transform duration-150 group-hover:translate-x-[3px]"
                style={{ transitionTimingFunction: EASE_UI }}
              />
            </Link>
          </div>
        </div>

        {/* Main Master-Detail Split Stage (5 cols list / 7 cols chat simulation stage) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: 6 Capability Tabs */}
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="flex flex-col border-t border-[#0B1F33]/12 lg:col-span-5"
          >
            {featuredCards.map((card, idx) => {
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
                    className={`group relative flex w-full flex-col py-4 pr-3 pl-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14745A] ${
                      isActive ? "bg-white/70" : "hover:bg-white/35"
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
                      className={`text-[17px] leading-snug tracking-tight transition-colors duration-150 sm:text-[18px] ${
                        isActive
                          ? "font-semibold text-[#0B1F33]"
                          : "font-medium text-[#0B1F33]/72 group-hover:text-[#0B1F33]"
                      }`}
                    >
                      {card.title}
                    </span>
                    <span
                      className={`mt-1 text-[15px] leading-[1.5] transition-colors duration-150 ${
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
            />
          </div>
        </div>
      </div>
    </section>
  );
}
