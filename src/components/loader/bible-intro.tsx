"use client";

import { AnimatePresence, m } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { brand } from "@/content/site";

/**
 * Signature intro: a closed Bible opens, its leaves turn, and gold light
 * blooms from the spine before the site is revealed.
 *
 * When it plays
 *   • Only on a visitor's first landing on the homepage (remembered in
 *     localStorage), never on client-side navigation.
 *   • Never for prefers-reduced-motion.
 * Why it never blocks
 *   • A pre-hydration script (INTRO_BOOT_SCRIPT) hides it before first paint
 *     for returning visitors, so there is no flash.
 *   • A CSS failsafe removes it after 4.5s even if JavaScript fails.
 *   • It is skippable (button, Escape, click) and only ~3s long. The page
 *     underneath renders and loads normally while it plays.
 */

const STORAGE_KEY = "homi:intro-seen";
/** Must match the `intro-failsafe` animation delay in globals.css. */
const FAILSAFE_MS = 4500;

export const INTRO_BOOT_SCRIPT = `(function(){try{var d=document.documentElement;var skip=location.pathname!=="/"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||localStorage.getItem("${STORAGE_KEY}");if(skip){d.setAttribute("data-intro","skip")}else{d.setAttribute("data-intro","play");window.__homiIntroStart=performance.now()}}catch(e){document.documentElement.setAttribute("data-intro","skip")}})();`;

const EASE_PAGE = [0.45, 0, 0.2, 1] as const;
const EASE_SOFT = [0.22, 1, 0.36, 1] as const;

// Timeline (seconds)
const T = {
  appear: 0.1,
  open: 0.75,
  leaves: [1.25, 1.45, 1.65],
  bloom: 1.75,
  caption: 1.9,
  exit: 2.75,
};

const PAGE_TEXT: React.CSSProperties = {
  backgroundColor: "#fbf5e9",
  backgroundImage: [
    // two columns of "text"
    "repeating-linear-gradient(180deg, transparent 0 5px, rgba(37,33,43,.16) 5px 6px)",
  ].join(","),
  backgroundSize: "calc(50% - 10px) calc(100% - 34px), calc(50% - 10px) calc(100% - 34px)",
  backgroundPosition: "8px 22px",
  backgroundRepeat: "no-repeat",
};

function PageFace({ side = "front", gutter = "left" }: { side?: "front" | "back"; gutter?: "left" | "right" }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        backfaceVisibility: "hidden",
        transform: side === "back" ? "rotateY(180deg)" : undefined,
        borderRadius: gutter === "left" ? "0 3px 3px 0" : "3px 0 0 3px",
      }}
    >
      <div className="absolute inset-0" style={PAGE_TEXT} />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, transparent 0 5px, rgba(37,33,43,.16) 5px 6px)",
          backgroundSize: "calc(50% - 14px) calc(100% - 34px)",
          backgroundPosition: "calc(100% - 8px) 22px",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* running head */}
      <div className="absolute top-[9px] left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-[#b8962a]/70" />
      {/* gutter shading */}
      <div
        className="absolute inset-y-0 w-5"
        style={{
          [gutter]: 0,
          background: `linear-gradient(${gutter === "left" ? "90deg" : "270deg"}, rgba(34,16,58,.22), transparent)`,
        }}
      />
    </div>
  );
}

export function BibleIntro() {
  const [phase, setPhase] = useState<"pending" | "play" | "done">("pending");

  const finish = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable — the intro simply may play again next visit */
    }
    setPhase("done");
  }, []);

  useEffect(() => {
    const mode = document.documentElement.getAttribute("data-intro");
    // On a slow connection the CSS failsafe may already have hidden the
    // overlay by the time JavaScript runs. Playing then would only lock
    // scrolling behind an invisible layer, so skip straight to the site.
    // The failsafe's clock starts when the overlay is parsed (recorded by the
    // boot script just before it), not at navigation start.
    const start = (window as Window & { __homiIntroStart?: number }).__homiIntroStart ?? 0;
    const tooLate = performance.now() - start > FAILSAFE_MS - 600;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with pre-hydration decision
    setPhase(mode === "play" && !tooLate ? "play" : "done");
  }, []);

  useEffect(() => {
    if (phase !== "play") return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const timer = window.setTimeout(finish, T.exit * 1000);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, finish]);

  useEffect(() => {
    if (phase === "done") document.documentElement.setAttribute("data-intro", "done");
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <m.div
          key="bible-intro"
          id="bible-intro"
          className="on-dark fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-kingdom"
          exit={{ opacity: 0, transition: { duration: 0.7, ease: EASE_SOFT } }}
          onClick={finish}
        >
          {/* Ambient light */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 45%, rgba(75,29,114,.9), rgba(34,16,58,0) 70%)",
            }}
          />

          <m.div
            aria-hidden
            className="relative flex flex-col items-center"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={phase === "play" ? { opacity: 1, y: 0, scale: 1 } : undefined}
            exit={{ scale: 1.08, opacity: 0, transition: { duration: 0.7, ease: EASE_SOFT } }}
            transition={{ duration: 0.7, ease: EASE_SOFT, delay: T.appear }}
            style={{ ["--w" as string]: "clamp(112px, 30vw, 156px)" }}
          >
            {/* Bloom of light from the spine */}
            <m.div
              className="pointer-events-none absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-[58%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(247,231,206,.55) 0%, rgba(212,175,55,.28) 25%, rgba(212,175,55,0) 62%)",
              }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={phase === "play" ? { opacity: 1, scale: 1.25 } : undefined}
              transition={{ duration: 1.2, ease: EASE_SOFT, delay: T.bloom }}
            />

            <div style={{ perspective: "1800px" }}>
              <m.div
                className="relative"
                style={{
                  width: "calc(var(--w) * 2)",
                  height: "calc(var(--w) * 1.4)",
                  transformStyle: "preserve-3d",
                  rotateX: 14,
                }}
                initial={{ x: "-25%" }}
                animate={phase === "play" ? { x: "0%" } : undefined}
                transition={{ duration: 0.9, ease: EASE_PAGE, delay: T.open }}
              >
                {/* Back cover + page block (right half) */}
                <div
                  className="absolute top-[-4px] right-[-6px] bottom-[-6px] left-1/2 rounded-r-[6px]"
                  style={{
                    background: "linear-gradient(135deg,#3a1660,#22103a)",
                    boxShadow: "0 30px 60px -20px rgba(0,0,0,.65)",
                  }}
                />
                <m.div
                  className="absolute top-[-4px] right-[calc(50%-6px)] bottom-[-6px] left-[-6px] rounded-l-[6px]"
                  style={{ background: "linear-gradient(225deg,#3a1660,#22103a)" }}
                  initial={{ opacity: 0 }}
                  animate={phase === "play" ? { opacity: 1 } : undefined}
                  transition={{ duration: 0.3, delay: T.open + 0.35 }}
                />
                {/* Gilt fore-edge of the page block */}
                <div className="gilt-edge absolute top-[2px] right-[-3px] bottom-[2px] w-[4px] rounded-r-sm" />
                <div className="absolute inset-y-0 right-0 left-1/2">
                  <PageFace gutter="left" />
                </div>
                <m.div
                  className="absolute inset-y-0 right-1/2 left-0"
                  style={{ z: 0.5 }}
                  initial={{ opacity: 0 }}
                  animate={phase === "play" ? { opacity: 1 } : undefined}
                  transition={{ duration: 0.2, delay: T.open + 0.4 }}
                >
                  <PageFace gutter="right" />
                </m.div>

                {/* Turning leaves */}
                {T.leaves.map((delay, i) => (
                  <m.div
                    key={i}
                    className="absolute inset-y-0 right-0 left-1/2"
                    style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                    initial={{ rotateY: 0, z: 1 + i }}
                    animate={phase === "play" ? { rotateY: -180, z: 1 + i } : undefined}
                    transition={{ duration: 0.7, ease: EASE_PAGE, delay }}
                  >
                    <PageFace side="front" gutter="left" />
                    <PageFace side="back" gutter="right" />
                  </m.div>
                ))}

                {/* Front cover */}
                <m.div
                  className="absolute top-[-4px] right-[-6px] bottom-[-6px] left-1/2"
                  style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                  initial={{ rotateY: 0, z: 6 }}
                  animate={phase === "play" ? { rotateY: -180, z: 0 } : undefined}
                  transition={{ duration: 1.0, ease: EASE_PAGE, delay: T.open }}
                >
                  {/* outside: leather with gold tooling */}
                  <div
                    className="absolute inset-0 grid place-items-center rounded-r-[6px]"
                    style={{
                      backfaceVisibility: "hidden",
                      background:
                        "radial-gradient(120% 80% at 30% 20%, #5d2a8a 0%, #3a1660 45%, #22103a 100%)",
                      boxShadow: "inset 6px 0 10px -4px rgba(0,0,0,.5), inset 0 0 0 1px rgba(212,175,55,.25)",
                    }}
                  >
                    <div className="absolute inset-[9px] rounded-[3px] border border-gold/70" />
                    <div className="absolute inset-[13px] rounded-[2px] border border-gold/30" />
                    <svg viewBox="0 0 40 60" className="w-[28%] text-gold" aria-hidden>
                      <path d="M17 4h6v14h13v6H23v32h-6V24H4v-6h13z" fill="currentColor" />
                    </svg>
                    <span className="absolute bottom-[16%] font-display text-[clamp(8px,2.2vw,11px)] font-semibold tracking-[0.3em] text-gold/90">
                      HOLY BIBLE
                    </span>
                  </div>
                  {/* inside: endpaper */}
                  <div
                    className="absolute inset-0 rounded-l-[6px]"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      background:
                        "repeating-linear-gradient(45deg, #4b1d72 0 6px, #43196a 6px 12px)",
                      boxShadow: "inset 0 0 0 6px #3a1660",
                    }}
                  />
                </m.div>
              </m.div>
            </div>

            <m.div
              className="mt-9 flex flex-col items-center"
              initial={{ opacity: 0, y: 8 }}
              animate={phase === "play" ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, ease: EASE_SOFT, delay: T.caption }}
            >
              {/* Plain <img>: tiny, already sized, and must not wait on the image optimizer. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.emblemSmall} alt="" width={56} height={56} className="size-14" />
              <p className="mt-4 max-w-[18rem] text-center font-display text-xl leading-tight font-medium text-champagne sm:text-2xl">
                Harvest Outreach Ministries International
              </p>
            </m.div>
          </m.div>

          <button
            type="button"
            onClick={finish}
            className="absolute right-4 bottom-6 rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white sm:right-8 sm:bottom-8"
          >
            Skip intro
          </button>
        </m.div>
      )}
    </AnimatePresence>
  );
}
