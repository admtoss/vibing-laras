"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Player, type PlayerRef } from "@remotion/player";
import {
  ArrowRight,
  EyeSlash,
  LockKey,
  Pause,
  Play,
  ShieldCheck,
} from "@phosphor-icons/react";
import { COPY_V3, HERO_BG_V3, HERO_COLORS_V3, type LangV3 } from "@/components/v3/v3-copy";
import { EyebrowBadgeV3, RevealV3 } from "@/components/v3/v3-chrome";
import Velaris from "@/components/ui/velaris";
import {
  LarasSecurityStory,
  SECURITY_SCENE_FRAMES,
  SECURITY_SCENES_COUNT,
  SECURITY_STORY_HEIGHT,
  SECURITY_STORY_WIDTH,
  SECURITY_TOTAL_FRAMES,
} from "@/components/v3/v3-security-story";

const PILLAR_ICONS = [LockKey, ShieldCheck, EyeSlash] as const;

export function SecurityTrustV3({ lang }: { lang: LangV3 }) {
  const t = COPY_V3[lang].security;
  const reduce = useReducedMotion();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<PlayerRef | null>(null);
  const progressBarRef = useRef<HTMLSpanElement | null>(null);

  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(!reduce);
  const [activeScene, setActiveScene] = useState(0);

  const inputProps = useMemo(() => ({ lang }), [lang]);

  // Sync activeScene, per-scene progress bar, and playing state with Remotion Player
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      const f = e.detail.frame;
      const nextScene = Math.min(
        SECURITY_SCENES_COUNT - 1,
        Math.max(0, Math.floor(f / SECURITY_SCENE_FRAMES))
      );
      const localFrame = f - nextScene * SECURITY_SCENE_FRAMES;
      const pct = Math.min(1, Math.max(0, localFrame / SECURITY_SCENE_FRAMES));

      setActiveScene((prev) => (prev === nextScene ? prev : nextScene));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${reduce ? 1 : Math.max(0.06, pct)})`;
      }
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
  }, [reduce]);

  // Track viewport visibility for autoplay
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Coordinate autoplay with viewport visibility, reduced motion, and user pause
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    if (inView && !reduce && !userPaused) {
      player.play();
    } else {
      player.pause();
    }
  }, [inView, reduce, userPaused]);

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
    player.seekTo(sceneIdx * SECURITY_SCENE_FRAMES);
    setActiveScene(sceneIdx);
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleY(${reduce ? 1 : 0.06})`;
    }
  };

  const pauseLabel = lang === "id" ? "Jeda" : "Pause";
  const resumeLabel = lang === "id" ? "Lanjutkan" : "Resume";
  const railLabel =
    lang === "id" ? "Pilar keamanan Laras" : "Laras security pillars";

  return (
    <section
      id="security"
      className="relative overflow-hidden bg-[#151e2c] text-white"
    >
      {/* Shared Hero & Footer Velaris atmospheric surface */}
      <Velaris
        bg={HERO_BG_V3}
        colors={HERO_COLORS_V3}
        speed={0.8}
        grain={0.35}
        height="100%"
        className="absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        {/* Top Row: Asymmetric Editorial Split Header */}
        <RevealV3>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <EyebrowBadgeV3 tone="dark">{t.eyebrow}</EyebrowBadgeV3>
              <h2 className="mt-4 text-3xl leading-[1.14] font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.6rem]">
                {t.h2}
              </h2>
              <p className="mt-3.5 max-w-[58ch] text-base leading-relaxed text-white/75 md:text-lg">
                {t.sub}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/privacy-policy"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/6 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8FD6B4]/60 hover:bg-white/10 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD6B4]"
              >
                <span>{t.commitmentLink}</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  className="text-[#8FD6B4] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </RevealV3>

        {/* Main 2-Column Interactive Layout: Expanded Visual Stage (Left) + Pillar Rail (Right) */}
        <RevealV3 delay={0.08}>
          <div
            ref={stageRef}
            className="mt-10 grid grid-cols-1 items-center gap-8 sm:mt-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12"
          >
            {/* Left: Expanded Remotion Visual Stage (4:3) */}
            <div className="relative overflow-hidden rounded-2xl border border-white/16 bg-white/[0.04] backdrop-blur-xl shadow-[0_24px_60px_-20px_rgba(4,9,18,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
              {/* Subtle Top-Right Pause / Resume Pill */}
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-pressed={!isPlaying}
                className="absolute top-4 right-4 z-10 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md transition-all duration-150 hover:border-[#8FD6B4]/50 hover:bg-white/[0.14] hover:text-white active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD6B4]"
              >
                {isPlaying ? (
                  <>
                    <Pause size={13} weight="fill" className="text-[#8FD6B4]" />
                    <span>{pauseLabel}</span>
                  </>
                ) : (
                  <>
                    <Play size={13} weight="fill" className="text-[#8FD6B4]" />
                    <span>{resumeLabel}</span>
                  </>
                )}
              </button>

              <Player
                ref={playerRef}
                component={LarasSecurityStory}
                inputProps={inputProps}
                durationInFrames={SECURITY_TOTAL_FRAMES}
                compositionWidth={SECURITY_STORY_WIDTH}
                compositionHeight={SECURITY_STORY_HEIGHT}
                fps={30}
                initialFrame={reduce ? 72 : 0}
                autoPlay={!reduce}
                loop
                controls={false}
                clickToPlay={false}
                acknowledgeRemotionLicense
                style={{
                  width: "100%",
                  height: "auto",
                  aspectRatio: `${SECURITY_STORY_WIDTH} / ${SECURITY_STORY_HEIGHT}`,
                  display: "block",
                }}
              />
            </div>

            {/* Right: Interactive Pillar Rail (01, 02, 03) */}
            <div
              role="group"
              aria-label={railLabel}
              className="divide-y divide-white/12 border-y border-white/12"
            >
              {t.cards.map((card, idx) => {
                const isActive = idx === activeScene;
                const Icon = PILLAR_ICONS[idx];

                return (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => handleJumpScene(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group relative block w-full cursor-pointer py-6 pr-4 pl-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8FD6B4] sm:py-7 ${
                      isActive
                        ? "bg-white/[0.04]"
                        : "bg-transparent hover:bg-white/[0.025]"
                    }`}
                  >
                    {/* Left Vertical Rail Track + Live Progress Fill */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-0 w-[2.5px] bg-white/10"
                    />
                    {isActive && (
                      <span
                        ref={progressBarRef}
                        aria-hidden="true"
                        className="absolute top-0 bottom-0 left-0 w-[2.5px] origin-top bg-[#8FD6B4]"
                        style={{
                          transform: `scaleY(${reduce ? 1 : 0.06})`,
                        }}
                      />
                    )}

                    <Icon
                      size={20}
                      weight="duotone"
                      className={
                        isActive
                          ? "text-[#8FD6B4]"
                          : "text-white/45 transition-colors group-hover:text-white/75"
                      }
                    />

                    <h3
                      className={`mt-3 text-lg leading-snug font-semibold tracking-tight text-balance transition-colors sm:text-[1.2rem] ${
                        isActive
                          ? "text-white"
                          : "text-white/65 group-hover:text-white/90"
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-2 text-sm leading-relaxed transition-colors sm:text-[15px] ${
                        isActive
                          ? "text-white/80"
                          : "text-white/45 group-hover:text-white/65"
                      }`}
                    >
                      {card.body}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealV3>
      </div>
    </section>
  );
}
