"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { Player, type PlayerRef } from "@remotion/player";
import { Info, Pause, Play } from "@phosphor-icons/react";
import {
  COPY_V3,
  type LangV3,
  type ServiceCardV3,
} from "@/components/v3/v3-copy";
import { EyebrowBadgeV3, RevealV3 } from "@/components/v3/v3-chrome";
import {
  LarasExpensesStory,
  LarasPayablesStory,
  SCENE_DURATION_FRAMES,
  SCENES_PER_TRACK,
  STORY_HEIGHT,
  STORY_WIDTH,
  TRACK_DURATION_FRAMES,
} from "@/components/v3/v3-services-illustrations";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

function ServiceMotionCard({
  card,
  lang,
  isPayables,
  isDeckActive,
  idAttr,
}: {
  card: ServiceCardV3;
  lang: LangV3;
  isPayables: boolean;
  isDeckActive: boolean;
  idAttr?: string;
}) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const playerRef = useRef<PlayerRef | null>(null);

  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(!reduce && isDeckActive);
  const [activeScene, setActiveScene] = useState(0);

  const inputProps = useMemo(() => ({ lang }), [lang]);
  const StoryComponent = isPayables ? LarasPayablesStory : LarasExpensesStory;

  // Sync activeScene and playing state with Remotion Player events
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      const nextScene = Math.min(
        SCENES_PER_TRACK - 1,
        Math.max(0, Math.floor(e.detail.frame / SCENE_DURATION_FRAMES))
      );
      setActiveScene((prev) => (prev === nextScene ? prev : nextScene));
    };

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    player.addEventListener("frameupdate", onFrameUpdate);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);

    return () => {
      player.removeEventListener("frameupdate", onFrameUpdate);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
    };
  }, []);

  // Track whether this card is visible in viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Coordinate autoplay with viewport visibility, active stacked card, and user pause
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    if (inView && isDeckActive && !reduce && !userPaused) {
      player.play();
    } else {
      player.pause();
    }
  }, [inView, isDeckActive, reduce, userPaused]);

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      setUserPaused(true);
      player.pause();
    } else {
      setUserPaused(false);
      player.play();
    }
  };

  const handleJumpScene = (sceneIdx: number) => {
    const player = playerRef.current;
    if (!player) return;
    const targetFrame = sceneIdx * SCENE_DURATION_FRAMES;
    player.seekTo(targetFrame);
    setActiveScene(sceneIdx);
  };

  const pauseLabel = lang === "id" ? "Jeda" : "Pause";
  const resumeLabel = lang === "id" ? "Lanjutkan" : "Resume";

  return (
    <article
      ref={cardRef}
      id={idAttr}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border border-[#DFDDD4] bg-white ${
        isPayables
          ? "shadow-[0_-8px_24px_-12px_rgba(11,31,51,0.06),0_10px_28px_-14px_rgba(11,31,51,0.06)]"
          : "shadow-[0_6px_22px_-12px_rgba(11,31,51,0.05)]"
      }`}
    >
      {/* Clean Card Header (no badge, no green top accent line) + Playback Controls */}
      <div className="flex flex-col gap-4 border-b border-[#EAE8E0] bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6 lg:px-8">
        <div className="max-w-[58ch]">
          <h3 className="text-xl font-semibold tracking-tight text-[#0B1F33] sm:text-2xl">
            {card.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#475467] sm:text-[15px]">
            {card.desc}
          </p>
        </div>

        {/* 6 Scene Dots + Pause/Resume Action */}
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`${card.stepLabel} scenes`}
          >
            {Array.from({ length: SCENES_PER_TRACK }).map((_, idx) => {
              const isActive = idx === activeScene;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleJumpScene(idx)}
                  aria-label={`${card.stepLabel} ${idx + 1}`}
                  aria-current={isActive ? "step" : undefined}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A] ${
                    isActive
                      ? "w-6 bg-[#14745A]"
                      : "w-2 bg-[#D6D4CA] hover:bg-[#98A2B3]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={!isPlaying}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#D8D6CD] bg-white px-4 py-2 text-xs font-semibold text-[#0B1F33] shadow-[0_1px_2px_rgba(11,31,51,0.05)] transition-all duration-150 hover:-translate-y-px hover:border-[#0B1F33]/35 hover:bg-[#FAF9F5] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14745A]"
          >
            {isPlaying ? (
              <>
                <Pause size={14} weight="fill" className="text-[#14745A]" />
                <span>{pauseLabel}</span>
              </>
            ) : (
              <>
                <Play size={14} weight="fill" className="text-[#14745A]" />
                <span>{resumeLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Autoplay Remotion Story Canvas */}
      <div className="relative w-full overflow-hidden bg-[#F4F3EC]">
        <Player
          ref={playerRef}
          component={StoryComponent}
          inputProps={inputProps}
          durationInFrames={TRACK_DURATION_FRAMES}
          compositionWidth={STORY_WIDTH}
          compositionHeight={STORY_HEIGHT}
          fps={30}
          initialFrame={reduce ? 72 : 0}
          autoPlay={!reduce && isDeckActive}
          loop
          controls={false}
          clickToPlay={false}
          acknowledgeRemotionLicense
          style={{
            width: "100%",
            height: "auto",
            aspectRatio: `${STORY_WIDTH} / ${STORY_HEIGHT}`,
            display: "block",
          }}
        />
      </div>

      {/* Screen-reader & SEO accessible summary */}
      <ul className="sr-only">
        {card.rows.map((row) => (
          <li key={row.problem}>
            {row.laras} ({card.leftHeader}: {row.problem})
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ServicesSectionV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].services;
  const reduce = useReducedMotion();

  const pinWrapRef = useRef<HTMLDivElement | null>(null);
  const card0Ref = useRef<HTMLDivElement | null>(null);
  const card0ScrimRef = useRef<HTMLDivElement | null>(null);
  const card1Ref = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [activeCardIdx, setActiveCardIdx] = useState<0 | 1>(0);

  const expensesCard = t.cards[0];
  const payablesCard = t.cards[1];

  // Tight scroll-stacking animation ("stacking berhimpit") on desktop lg+
  useEffect(() => {
    const pinEl = pinWrapRef.current;
    const c0 = card0Ref.current;
    const c0Scrim = card0ScrimRef.current;
    const c1 = card1Ref.current;

    if (!pinEl || !c0 || !c1) return;

    if (reduce) {
      setIsDesktopPinned(false);
      triggerRef.current = null;
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      setIsDesktopPinned(true);

      gsap.set(c0, { scale: 1, y: 0, transformOrigin: "top center" });
      if (c0Scrim) gsap.set(c0Scrim, { opacity: 0 });
      gsap.set(c1, { yPercent: 105, force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top 80px",
          end: "+=115%",
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveCardIdx(self.progress >= 0.5 ? 1 : 0);
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      tl.to({}, { duration: 0.14 })
        .to(
          c1,
          {
            yPercent: 0,
            duration: 0.72,
            ease: "power2.inOut",
          },
          0.14
        )
        .to(
          c0,
          {
            scale: 0.965,
            y: -10,
            duration: 0.72,
            ease: "power2.inOut",
          },
          0.14
        );

      if (c0Scrim) {
        tl.to(
          c0Scrim,
          {
            opacity: 0.14,
            duration: 0.72,
            ease: "power2.inOut",
          },
          0.14
        );
      }

      tl.to({}, { duration: 0.14 });

      return () => {
        triggerRef.current = null;
        setIsDesktopPinned(false);
      };
    });

    return () => {
      mm.revert();
      triggerRef.current = null;
    };
  }, [reduce]);

  // Preserve navbar & footer #expenses / #payables anchor jumps
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash !== "expenses" && hash !== "payables") return;
      const targetIdx: 0 | 1 = hash === "payables" ? 1 : 0;

      requestAnimationFrame(() => {
        const st = triggerRef.current;
        const smoother = ScrollSmoother.get();
        if (st && isDesktopPinned) {
          const targetY =
            targetIdx === 0 ? st.start : Math.max(st.start, st.end - 4);
          if (smoother) {
            smoother.scrollTo(targetY, true);
          } else {
            window.scrollTo({ top: targetY, behavior: "smooth" });
          }
        }
      });
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [isDesktopPinned]);

  return (
    <section id="services" className="relative bg-[#F4F3EC]">
      <span
        id="expenses"
        className="pointer-events-none absolute top-0 scroll-mt-24"
        aria-hidden="true"
      />
      {isDesktopPinned && (
        <span
          id="payables"
          className="pointer-events-none absolute top-0 scroll-mt-24"
          aria-hidden="true"
        />
      )}

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:py-24">
        {/* Section Intro */}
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

        {/* Scroll Stacking Card Deck (Desktop lg+: Payables stacks tightly over Expenses) */}
        <div ref={pinWrapRef} className="mt-8 sm:mt-10 lg:mt-10">
          <div className="relative flex flex-col gap-8 lg:-mx-8 lg:grid lg:grid-cols-1 lg:gap-0 lg:overflow-hidden lg:px-8 lg:pt-6 lg:pb-10">
            {/* Card 01: Expenses */}
            <div
              ref={card0Ref}
              className="relative will-change-transform lg:z-10 lg:col-start-1 lg:row-start-1"
            >
              <ServiceMotionCard
                card={expensesCard}
                lang={lang}
                isPayables={false}
                isDeckActive={!isDesktopPinned || activeCardIdx === 0}
              />
              <div
                ref={card0ScrimRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden rounded-2xl bg-[#0B1F33] opacity-0 lg:block"
              />
            </div>

            {/* Card 02: Payables (stacks tightly over Card 01 on scroll) */}
            <div
              ref={card1Ref}
              className="relative will-change-transform lg:z-20 lg:col-start-1 lg:row-start-1 lg:mt-[18px]"
            >
              <ServiceMotionCard
                card={payablesCard}
                lang={lang}
                isPayables={true}
                isDeckActive={!isDesktopPinned || activeCardIdx === 1}
                idAttr={!isDesktopPinned ? "payables" : undefined}
              />
            </div>
          </div>
        </div>

        {/* Trust Callout Strip */}
        <RevealV3 delay={0.08}>
          <div className="mt-8 flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E2E0D7] bg-[#FAF9F5] px-5 py-4 text-center sm:flex-row sm:gap-2.5 sm:px-7 sm:py-4 sm:text-left">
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
        <RevealV3 delay={0.1}>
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
