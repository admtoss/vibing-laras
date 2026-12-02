"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import {
  AndroidLogo,
  AppleLogo,
  CaretDown,
  EnvelopeSimple,
  Globe,
  List,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  APP_LOGIN_URL,
  COPY_V3,
  DEMO_MAILTO,
  HERO_BG_V3,
  HERO_COLORS_V3,
  STORE_URL_APPLE,
  STORE_URL_PLAY,
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  type LangV3,
} from "@/components/v3/v3-copy";
import Velaris from "@/components/ui/velaris";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

const LANG_STORAGE_KEY = "laras-v3-lang";

export function EyebrowBadgeV3({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const toneClasses =
    tone === "dark"
      ? "border-white/15 bg-white/10 text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
      : "border-[#0B1F33]/10 bg-white/60 text-[#0B1F33]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]";

  return (
    <p
      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] backdrop-blur-md ${toneClasses} ${className}`.trim()}
    >
      {children}
    </p>
  );
}

export function useV3Lang() {
  const [lang, setLangState] = useState<LangV3>("en");

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "id") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: LangV3) => {
    setLangState(next);
    try {
      window.sessionStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors.
    }
  };

  return { lang, setLang };
}

export function RevealV3({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SmoothScrollV3({ lang }: { lang: LangV3 }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 0.75,
      smoothTouch: false,
      normalizeScroll: false,
      ignoreMobileResize: true,
    });
    const onHashClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      smoother.scrollTo(target, true, "top 88px");
      history.pushState(null, "", hash);
      window.dispatchEvent(new Event("hashchange"));
    };
    document.addEventListener("click", onHashClick);
    return () => {
      document.removeEventListener("click", onHashClick);
      smoother.kill();
    };
  }, [reduce]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [lang]);

  return null;
}

export function StoreBadgesV3() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a
        href={STORE_URL_APPLE}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
        className="flex items-center gap-2.5 rounded-full px-3.5 py-1.5 ring-1 ring-white/30 transition hover:ring-white active:translate-y-px active:scale-[0.98]"
      >
        <AppleLogo size={18} weight="fill" className="text-white" />
        <span className="text-left leading-tight">
          <span className="block text-[10px] text-white/60">Download on the</span>
          <span className="block text-sm font-semibold text-white">App Store</span>
        </span>
      </a>
      <a
        href={STORE_URL_PLAY}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className="flex items-center gap-2.5 rounded-full px-3.5 py-1.5 ring-1 ring-white/30 transition hover:ring-white active:translate-y-px active:scale-[0.98]"
      >
        <AndroidLogo size={16} weight="fill" className="text-white" />
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase text-white/60">Get it on</span>
          <span className="block text-sm font-semibold text-white">Google Play</span>
        </span>
      </a>
    </div>
  );
}

export function NavV3({
  lang,
  mode = "home",
}: {
  lang: LangV3;
  mode?: "home" | "subpage";
}) {
  const [overHero, setOverHero] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const lastScrollY = useRef(0);
  const mobileOpenRef = useRef(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const t = COPY_V3[lang].nav;

  const anchorPrefix = mode === "home" ? "" : "/";
  const isMeetActive = pathname === "/meet-laras";
  const isTechActive = pathname === "/technology";
  const isServicesActive =
    mode === "home" &&
    (activeHash === "#services" ||
      activeHash === "#expenses" ||
      activeHash === "#payables");
  const isSecurityActive = mode === "home" && activeHash === "#security";

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const hero = document.getElementById("top");
      const limit = hero ? hero.offsetHeight - 96 : 0;
      setOverHero(Boolean(hero) && y < limit);

      const delta = y - lastScrollY.current;
      if (y <= 80 || mobileOpenRef.current) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
        setServicesOpen(false);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const getNavItemClass = (isActive: boolean) =>
    `group relative inline-flex items-center py-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14745A] ${
      isActive
        ? overHero
          ? "font-semibold text-white"
          : "font-semibold text-[#0B1F33]"
        : overHero
          ? "font-medium text-white/78 hover:text-white"
          : "font-medium text-[#475467] hover:text-[#0B1F33]"
    }`;

  const getUnderlineClass = (isActive: boolean) =>
    `pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] origin-left rounded-full transition-transform duration-200 ease-out ${
      overHero ? "bg-white" : "bg-[#14745A]"
    } ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`;

  return (
    <header
      className={`fixed inset-x-0 z-40 transition-all duration-300 ${
        overHero ? "top-0 px-0" : "top-3 px-3 sm:top-4 sm:px-4"
      } ${hidden ? "pointer-events-none -translate-y-[140%] opacity-0" : "translate-y-0 opacity-100"}`}
    >
      <div
        className={`grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 transition-all duration-300 md:gap-3 ${
          overHero
            ? "mx-auto max-w-7xl bg-transparent px-3 sm:px-6"
            : "mx-auto max-w-5xl rounded-full bg-white/92 py-1 pr-1.5 pl-1.5 shadow-[0_8px_30px_rgba(11,31,51,0.12)] ring-1 ring-black/5 backdrop-blur-xl md:pl-4"
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center justify-self-start rounded-full transition md:hidden ${
            overHero ? "text-white hover:bg-white/10" : "text-[#0B1F33] hover:bg-[#F4F3EC]"
          }`}
        >
          {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>

        {mode === "home" ? (
          <a
            href="#top"
            className="flex shrink-0 items-center justify-self-center md:justify-self-start"
            aria-label="Laras home"
          >
            <Image
              src="/assets/Logo-laras.svg"
              alt="Laras"
              width={92}
              height={27}
              className="h-[19px] w-auto md:h-6"
              priority
            />
          </a>
        ) : (
          <Link
            href="/"
            className="flex shrink-0 items-center justify-self-center md:justify-self-start"
            aria-label="Laras home"
          >
            <Image
              src="/assets/Logo-laras.svg"
              alt="Laras"
              width={92}
              height={27}
              className="h-[19px] w-auto md:h-6"
              priority
            />
          </Link>
        )}

        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-self-center gap-5 text-sm whitespace-nowrap md:flex lg:gap-7"
        >
          <Link
            href="/meet-laras"
            aria-current={isMeetActive ? "page" : undefined}
            className={getNavItemClass(isMeetActive)}
          >
            <span>{t.meetLaras}</span>
            <span aria-hidden="true" className={getUnderlineClass(isMeetActive)} />
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((v) => !v)}
              className={`cursor-pointer gap-1 ${getNavItemClass(isServicesActive || servicesOpen)}`}
            >
              <span>{t.services}</span>
              <CaretDown
                size={13}
                weight="bold"
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
              <span
                aria-hidden="true"
                className={getUnderlineClass(isServicesActive || servicesOpen)}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-2"
              >
                <div className="rounded-2xl bg-white p-2 text-[#0B1F33] shadow-[0_18px_44px_rgba(11,31,51,0.16)] ring-1 ring-black/8">
                  {t.servicesItems.map((item) => {
                    const href = `${anchorPrefix}${item.anchor}`;
                    return (
                      <a
                        key={item.anchor}
                        role="menuitem"
                        href={href}
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-xl px-3.5 py-2.5 transition hover:bg-[#F4F3EC]"
                      >
                        <span className="block text-sm font-semibold text-[#0B1F33]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug whitespace-normal text-[#475467]">
                          {item.desc}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <a
            href={`${anchorPrefix}#security`}
            className={getNavItemClass(isSecurityActive)}
          >
            <span>{t.security}</span>
            <span aria-hidden="true" className={getUnderlineClass(isSecurityActive)} />
          </a>

          <Link
            href="/technology"
            aria-current={isTechActive ? "page" : undefined}
            className={getNavItemClass(isTechActive)}
          >
            <span>{t.technology}</span>
            <span aria-hidden="true" className={getUnderlineClass(isTechActive)} />
          </Link>
        </nav>

        <div className="flex items-center justify-self-end gap-1.5 sm:gap-2">
          <a
            href={APP_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors md:inline-flex ${
              overHero
                ? "text-white/85 hover:bg-white/10 hover:text-white"
                : "text-[#0B1F33] hover:bg-[#F4F3EC]"
            }`}
          >
            {t.login}
          </a>

          <a
            href={APP_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-300 active:translate-y-px active:scale-[0.98] sm:px-4 sm:py-2.5 sm:text-sm ${
              overHero
                ? "bg-white text-[#0B1F33] hover:bg-[#E9F3EC]"
                : "bg-[#0B1F33] text-white hover:bg-[#14745A]"
            }`}
          >
            {t.primary}
          </a>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-5xl px-4 md:hidden">
          <div className="rounded-2xl bg-white p-4 text-[#0B1F33] shadow-xl ring-1 ring-black/10">
            <nav className="grid gap-1" aria-label="Mobile navigation">
              <Link
                href="/meet-laras"
                aria-current={isMeetActive ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  isMeetActive
                    ? "bg-[#F4F3EC] font-semibold text-[#0B1F33]"
                    : "font-medium text-[#0B1F33] hover:bg-[#F4F3EC]"
                }`}
              >
                <span>{t.meetLaras}</span>
                {isMeetActive && (
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#14745A]" />
                )}
              </Link>

              <div className="rounded-xl bg-[#FAF9F5] px-3 py-2">
                <p className="text-[11px] font-semibold tracking-wider text-[#667085] uppercase">
                  {t.services}
                </p>
                <div className="mt-1 grid gap-0.5">
                  {t.servicesItems.map((item) => (
                    <a
                      key={item.anchor}
                      href={`${anchorPrefix}${item.anchor}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2 py-2 text-sm font-medium text-[#0B1F33] hover:bg-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={`${anchorPrefix}#security`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0B1F33] hover:bg-[#F4F3EC]"
              >
                {t.security}
              </a>
              <Link
                href="/technology"
                aria-current={isTechActive ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  isTechActive
                    ? "bg-[#F4F3EC] font-semibold text-[#0B1F33]"
                    : "font-medium text-[#0B1F33] hover:bg-[#F4F3EC]"
                }`}
              >
                <span>{t.technology}</span>
                {isTechActive && (
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#14745A]" />
                )}
              </Link>
              <a
                href={APP_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 border-t border-[#ECEEF2] px-3 pt-3 pb-1.5 text-sm font-medium text-[#475467] hover:text-[#0B1F33]"
              >
                {t.login}
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export function FooterColumnsV3({
  lang,
  setLang,
}: {
  lang: LangV3;
  setLang: (l: LangV3) => void;
}) {
  const f = COPY_V3[lang].footer;

  return (
    <>
      <footer
        id="about"
        className="relative z-10 mx-auto grid max-w-7xl scroll-mt-24 gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.45fr_1fr_1fr_1fr] lg:py-16"
      >
        <div>
          <div className="flex items-center">
            <Image
              src="/assets/Logo-laras.svg"
              alt="Laras.ai"
              width={102}
              height={30}
              className="h-7 w-auto"
            />
          </div>
          <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-white/75">
            {f.aboutBlurb}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-white/80">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <WhatsappLogo size={15} weight="duotone" className="text-[#8FD6B4]" />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <span aria-hidden className="text-white/30">
              |
            </span>
            <a
              href={SUPPORT_EMAIL_HREF}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <EnvelopeSimple size={15} weight="duotone" className="text-[#8FD6B4]" />
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>

        {f.cols.map((c) => (
          <nav key={c.h} aria-label={c.h}>
            <h3 className="text-sm font-semibold text-white">{c.h}</h3>
            <ul className="mt-3 grid gap-2 text-sm text-white/70">
              {c.items.map((it) => (
                <li key={it.label}>
                  {it.href.startsWith("/") && !it.href.includes("#") ? (
                    <Link href={it.href} className="transition hover:text-white">
                      {it.label}
                    </Link>
                  ) : (
                    <a href={it.href} className="transition hover:text-white">
                      {it.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </footer>

      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:px-6">
          <p>{f.copyright}</p>
          <div className="inline-flex items-center gap-2">
            <Globe size={14} />
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`cursor-pointer transition hover:text-white ${
                lang === "id"
                  ? "font-semibold text-white underline underline-offset-4"
                  : ""
              }`}
            >
              Bahasa Indonesia (ID)
            </button>
            <span aria-hidden>|</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer transition hover:text-white ${
                lang === "en"
                  ? "font-semibold text-white underline underline-offset-4"
                  : ""
              }`}
            >
              English (EN)
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function CtaFooterV3({
  lang,
  setLang,
}: {
  lang: LangV3;
  setLang: (l: LangV3) => void;
}) {
  const t = COPY_V3[lang].finalCta;

  return (
    <section id="talk" className="relative overflow-hidden bg-[#151e2c] text-white">
      <Velaris
        bg={HERO_BG_V3}
        colors={HERO_COLORS_V3}
        speed={1.0}
        grain={0.35}
        height="100%"
        className="absolute inset-0"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:pt-24">
        <RevealV3>
          <div className="mx-auto max-w-3xl text-center">
            <EyebrowBadgeV3 tone="dark">{t.eyebrow}</EyebrowBadgeV3>
            <h2 className="mx-auto mt-5 max-w-[20ch] text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[3rem]">
              {t.h2}
            </h2>
            <p className="mx-auto mt-4 max-w-[56ch] text-base leading-relaxed text-white/80">
              {t.sub}
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={APP_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold whitespace-nowrap text-[#0B1F33] shadow-[0_8px_30px_rgba(255,255,255,0.2)] transition hover:bg-[#E9F3EC] active:translate-y-px active:scale-[0.98]"
                >
                  {t.primary}
                </a>
                <a
                  href={DEMO_MAILTO}
                  className="rounded-full bg-white/5 px-7 py-3.5 text-sm font-semibold whitespace-nowrap text-white ring-1 ring-white/40 transition hover:bg-white/10 hover:ring-white active:translate-y-px active:scale-[0.98]"
                >
                  {t.secondary}
                </a>
              </div>

              <p className="text-xs font-medium tracking-wide text-white/65">
                {t.microCopy}
              </p>

              <div className="mt-2 flex items-center gap-3 text-xs text-white/55">
                <span aria-hidden className="h-px w-10 bg-white/20" />
                {t.orDownload}
                <span aria-hidden className="h-px w-10 bg-white/20" />
              </div>
              <StoreBadgesV3 />
            </div>
          </div>
        </RevealV3>
      </div>

      <FooterColumnsV3 lang={lang} setLang={setLang} />
    </section>
  );
}
