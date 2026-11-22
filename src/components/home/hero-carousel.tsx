"use client";

import Link from "next/link";
import { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { HeroSlide } from "@/server/queries/slides";
import { Button } from "@/components/ui/button";
import { PlaceholderTag, isPlaceholderImage } from "@/components/shared/media-image";
import { cn } from "@/lib/utils";

/**
 * Homepage hero carousel — SRS FR-44 – FR-54, NFR-33 – NFR-35.
 *
 *  • Server HTML shows slide 1 fully (static fallback when JS fails, FR-53).
 *  • Only slide 1's image is fetched eagerly; the next slide is pre-warmed and
 *    all others load on demand (NFR-34).
 *  • Auto-advance is driven by the progress bar's CSS animation, so pausing
 *    (hover, focus, touch, button, hidden tab) freezes timer and bar together.
 *  • Reduced motion: starts paused (FR-54); visitors may still press play.
 */

const INTERVAL_MS = 7000;

function pictureSources(slide: HeroSlide, eager: boolean) {
  const common = { alt: slide.imageAlt, sizes: "100vw" } as const;
  const desktop = getImageProps({
    ...common,
    src: slide.imageDesktopUrl,
    width: 2400,
    height: 1260,
    quality: 75,
    unoptimized: slide.imageDesktopUrl.endsWith(".svg"),
  }).props;
  const mobile = getImageProps({
    ...common,
    src: slide.imageMobileUrl,
    width: 1080,
    height: 1440,
    quality: 70,
    unoptimized: slide.imageMobileUrl.endsWith(".svg"),
    fetchPriority: eager ? "high" : "auto",
    loading: eager ? "eager" : "lazy",
  }).props;
  return {
    desktopSrcSet: desktop.srcSet ?? desktop.src,
    mobileSrcSet: mobile.srcSet ?? mobile.src,
    img: mobile,
  };
}

export function HeroCarousel({ slides, title }: { slides: HeroSlide[]; title: string }) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const interactive = hydrated && count > 1;
  const paused = userPaused || hovered || focused || touching || hidden;

  const go = useCallback(
    (next: number) => {
      const i = (next + count) % count;
      setIndex(i);
      setLoaded((prev) => {
        if (prev.has(i) && prev.has((i + 1) % count)) return prev;
        const s = new Set(prev);
        s.add(i);
        s.add((i + 1) % count);
        return s;
      });
    },
    [count],
  );

  // Hydration + reduced-motion + pre-warm slide 2 after the page has settled.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time client capability detection */
    setHydrated(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setUserPaused(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    const warm = window.setTimeout(() => setLoaded((p) => new Set(p).add(1 % Math.max(count, 1))), 2500);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearTimeout(warm);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [count]);

  // Arrow keys change slides while the hero is on screen (FR-49).
  useEffect(() => {
    if (!interactive) return;
    const el = sectionRef.current;
    let inView = true;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.35 });
    if (el) io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inView || e.altKey || e.metaKey || e.ctrlKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "ArrowRight") go(index + 1);
      else if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [interactive, index, go]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    touchStartX.current = e.clientX;
    setTouching(true);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    const start = touchStartX.current;
    touchStartX.current = null;
    setTouching(false);
    if (start === null) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) > 48) go(dx < 0 ? index + 1 : index - 1);
  };

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Featured at Harvest Outreach Ministries"
      className="on-dark relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-kingdom text-white md:min-h-[680px] lg:max-h-[1040px]"
      style={{ touchAction: "pan-y" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        touchStartX.current = null;
        setTouching(false);
      }}
    >
      {/* Slides */}
      <div aria-live={interactive && !paused ? "off" : "polite"}>
        {slides.map((slide, i) => {
          const active = i === index;
          const showImage = loaded.has(i);
          const src = showImage ? pictureSources(slide, i === 0) : null;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              inert={!active}
              data-active={active}
              className={cn(
                "group/slide absolute inset-0 transition-opacity duration-[1200ms] ease-(--ease-gentle)",
                active ? "z-10 opacity-100" : "z-0 opacity-0",
              )}
            >
              {/* Image with slow push-in while active */}
              <div className="absolute inset-0 overflow-hidden">
                {src ? (
                  <picture>
                    <source media="(min-width: 768px)" srcSet={src.desktopSrcSet} />
                    {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in src.img */}
                    <img
                      {...src.img}
                      className="hero-kenburns h-full w-full object-cover object-center"
                      style={{
                        ...src.img.style,
                        // Focal point keeps the subject in frame on portrait phones,
                        // and the slow push-in zooms towards it.
                        objectPosition: slide.imagePosition ?? undefined,
                        transformOrigin: slide.imagePosition ?? undefined,
                      }}
                    />
                  </picture>
                ) : null}
              </div>
              {/* Legibility overlays: strong on the text side, clear on the image side */}
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,12,45,.55)_0%,rgba(26,12,45,0)_30%,rgba(26,12,45,.35)_55%,rgba(26,12,45,.92)_100%)] md:bg-[linear-gradient(90deg,rgba(26,12,45,.92)_0%,rgba(26,12,45,.72)_38%,rgba(26,12,45,.1)_70%),linear-gradient(0deg,rgba(26,12,45,.75)_0%,rgba(26,12,45,0)_40%)]"
              />
              {isPlaceholderImage(slide.imageDesktopUrl) ? (
                <PlaceholderTag className="top-32 right-8 bottom-auto left-auto hidden md:inline-block" />
              ) : null}

              {/* Copy */}
              <div className="relative z-10 flex h-full items-end">
                <div className="container-site pt-44 pb-32 md:pb-36 lg:pb-40">
                  <div className="max-w-[54rem]">
                    {slide.eyebrow ? (
                      <p className="hero-rise label-gold text-[0.9375rem]" style={{ animationDelay: "150ms" }}>
                        {slide.eyebrow}
                      </p>
                    ) : null}
                    <h2
                      className="hero-rise mt-4 font-display text-display-lg font-semibold text-white"
                      style={{ animationDelay: "250ms" }}
                    >
                      {slide.headline}
                    </h2>
                    <p
                      className="hero-rise mt-5 max-w-[34rem] text-lg leading-relaxed text-white/85 md:text-xl"
                      style={{ animationDelay: "400ms" }}
                    >
                      {slide.subtext}
                    </p>
                    <div className="hero-rise mt-9" style={{ animationDelay: "550ms" }}>
                      <Button asChild variant="gold" size="lg">
                        <Link href={slide.ctaLink}>
                          {slide.ctaLabel}
                          <ChevronRight data-icon="trail" aria-hidden />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Official name (FR-01) on phones — sits in the open space above the copy */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-20 md:hidden">
        <div className="container-site">
          <h1 className="flex items-center gap-3 font-display text-lg font-medium text-champagne/90 italic">
            <span className="gilt-edge h-px w-8" aria-hidden />
            {title}
          </h1>
        </div>
      </div>

      {/* Footer bar: official name (tablet up) + slide controls (FR-48).
          Controls render only once interactive, so there are no dead buttons without JS. */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="container-site">
          <div className="flex items-center justify-between gap-6 border-t border-white/15 pt-5 pb-7 md:pb-9">
            <h1 className="hidden items-center gap-3 font-display text-xl font-medium text-champagne/90 italic md:flex">
              <span className="gilt-edge h-px w-10" aria-hidden />
              {title}
            </h1>
            {interactive ? (
            <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end md:gap-8">
            <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show slide ${i + 1}: ${s.headline}`}
                  aria-current={i === index ? "true" : undefined}
                  className="group/dot flex h-11 items-center"
                >
                  <span
                    className={cn(
                      "relative block h-[3px] overflow-hidden rounded-full bg-white/25 transition-[width] duration-500 ease-(--ease-gentle)",
                      i === index ? "w-14 md:w-20" : "w-5 group-hover/dot:bg-white/50 md:w-8",
                    )}
                  >
                    {i === index ? (
                      <span
                        key={`${index}`}
                        className="hero-progress absolute inset-y-0 left-0 w-full origin-left bg-gold"
                        style={{
                          animationDuration: `${INTERVAL_MS}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        onAnimationEnd={() => go(index + 1)}
                      />
                    ) : null}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 md:gap-2">
              <span className="mr-2 hidden font-display text-lg text-white/70 lining-nums tabular-nums sm:inline" aria-hidden>
                {String(index + 1).padStart(2, "0")}
                <span className="mx-1.5 text-white/35">/</span>
                {String(count).padStart(2, "0")}
              </span>
              <ControlButton label="Previous slide" onClick={() => go(index - 1)}>
                <ChevronLeft className="size-5" />
              </ControlButton>
              <ControlButton
                label={userPaused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setUserPaused((p) => !p)}
              >
                {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </ControlButton>
              <ControlButton label="Next slide" onClick={() => go(index + 1)}>
                <ChevronRight className="size-5" />
              </ControlButton>
            </div>
            </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Gilt fore-edge: the site's signature detail */}
      <div className="gilt-edge absolute inset-y-0 right-0 z-20 hidden w-[5px] opacity-80 md:block" aria-hidden />
    </section>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:border-gold hover:bg-white/5 hover:text-white"
    >
      {children}
    </button>
  );
}
