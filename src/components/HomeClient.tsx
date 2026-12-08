"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { CASE_STUDIES, PORTFOLIO_PROFILE } from "@/data/portfolio";

const FRAME_W = 1200;
const FRAME_H = 720;
const GAP = 44;
const TOTAL_FRAMES = 7;
const MAX_OFFSET = (TOTAL_FRAMES - 1) * (FRAME_W + GAP);
const SCROLL_DISTANCE = 4800;

export function HomeClient() {
  const [progress, setProgress] = useState(0);
  const [scale, setScale] = useState(0.65);
  const [copied, setCopied] = useState(false);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nextScale = Math.min((vw * 0.84) / FRAME_W, (vh * 0.66) / FRAME_H, 0.92);
      setScale(Math.max(nextScale, 0.25));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetProgressRef.current = Math.min(
        Math.max(window.scrollY / maxScroll, 0),
        1
      );
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
        window.scrollBy({ top: e.deltaX, behavior: "instant" as ScrollBehavior });
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const step = SCROLL_DISTANCE / (TOTAL_FRAMES - 1);
      if (e.key === "ArrowRight") {
        e.preventDefault();
        window.scrollBy({ top: step, behavior: "smooth" });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        window.scrollBy({ top: -step, behavior: "smooth" });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    let rafId = 0;
    const tick = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0001) {
        currentProgressRef.current += diff * 0.14;
        setProgress(currentProgressRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToFrame = (frameIndex: number) => {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const targetScroll = (frameIndex / (TOTAL_FRAMES - 1)) * maxScroll;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_PROFILE.email}`;
    }
  };

  const translateX = -progress * MAX_OFFSET;
  const activeFloat = progress * (TOTAL_FRAMES - 1);
  const minimapWidth = 15 * 10;
  const trackerLeft = progress * (minimapWidth - 30);

  const frameMotion = (index: number) => {
    const dist = Math.abs(index - activeFloat);
    const frameScale = Math.max(0.91, 1 - dist * 0.08);
    const frameOpacity = Math.max(0.55, 1 - dist * 0.35);
    return {
      transform: `scale(${frameScale})`,
      opacity: frameOpacity,
    };
  };

  return (
    <main data-sheet="index" className="relative bg-[#f4f4f2] text-[#0a0a0a]">
      <div
        aria-hidden="true"
        style={{ height: `calc(${SCROLL_DISTANCE}px + 100vh)` }}
      />

      {/* Top-Center Minimap Ruler */}
      <div className="fixed top-9 left-1/2 z-40 -translate-x-1/2 sm:top-12">
        <div
          className="relative flex cursor-pointer items-center gap-[9px] py-1 select-none"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.min(
              Math.max((e.clientX - rect.left) / rect.width, 0),
              1
            );
            const maxScroll = Math.max(
              document.documentElement.scrollHeight - window.innerHeight,
              1
            );
            window.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
          }}
          title="Click or scroll to navigate"
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="h-[18px] w-px bg-[#8c8c8c]/70" />
          ))}
          <div
            className="pointer-events-none absolute top-1 h-[18px] w-[30px] border border-[#0a0a0a] bg-[#b6ff00]/65"
            style={{ left: `${trackerLeft}px` }}
          />
        </div>
      </div>

      {/* Bottom Quick-Jump Navigation */}
      <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-black/10 bg-white/85 px-2.5 py-1.5 text-[12px] text-[#666666] backdrop-blur-md shadow-sm">
        <button
          type="button"
          onClick={() => jumpToFrame(0)}
          className="cursor-pointer rounded-full px-2.5 py-1 transition-colors hover:bg-black/5 hover:text-[#0a0a0a]"
        >
          Intro
        </button>
        {CASE_STUDIES.map((cs, idx) => (
          <button
            key={cs.slug}
            type="button"
            onClick={() => jumpToFrame(idx + 1)}
            className="cursor-pointer rounded-full px-2 py-1 font-mono text-[11px] transition-colors hover:bg-[#b6ff00]/60 hover:text-[#0a0a0a]"
            title={cs.title}
          >
            {cs.index}
          </button>
        ))}
        <button
          type="button"
          onClick={() => jumpToFrame(6)}
          className="cursor-pointer rounded-full px-2.5 py-1 transition-colors hover:bg-black/5 hover:text-[#0a0a0a]"
        >
          Resume &amp; Connect
        </button>
      </div>

      {/* Center Crosshair (+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 mix-blend-difference select-none"
      >
        <div className="relative h-5 w-5">
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white" />
          <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-white" />
        </div>
      </div>

      {/* Horizontal Gallery Track */}
      <div className="pointer-events-none fixed top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div
          style={{
            width: `${FRAME_W}px`,
            height: `${FRAME_H}px`,
            transform: `scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <div
            className="relative h-full will-change-transform"
            style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
          >
            {/* FRAME 0: INTRODUCTION */}
            <section
              style={{
                left: 0,
                width: `${FRAME_W}px`,
                height: `${FRAME_H}px`,
                ...frameMotion(0),
              }}
              className="pointer-events-auto absolute top-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white p-[64px] transition-shadow"
            >
              {/* Crisp vibrant acid-lime + magenta organic accent without overpowering white */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-80 blur-[60px]"
                style={{
                  background:
                    "radial-gradient(circle at 40% 40%, #b6ff00 0%, #ff2a85 55%, transparent 75%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between font-mono text-[15px] uppercase tracking-widest text-[#666666]">
                <span className="inline-flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#b6ff00] ring-1 ring-black/20" />
                  {PORTFOLIO_PROFILE.role}
                </span>
                <span>{PORTFOLIO_PROFILE.location}</span>
              </div>

              <div className="relative z-10 max-w-[820px]">
                <h1 className="font-editorial text-[98px] leading-[0.96] tracking-[-0.02em] text-[#0a0a0a]">
                  {PORTFOLIO_PROFILE.name}
                </h1>
                <p className="mt-7 text-[28px] leading-[1.45] text-[#0a0a0a]/85">
                  {PORTFOLIO_PROFILE.summary}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-black/10 pt-6 font-mono text-[15px] text-[#666666]">
                <span>Scroll or use arrow keys →</span>
                <span className="rounded-full bg-[#0a0a0a] px-3.5 py-1 text-[13px] text-[#b6ff00]">
                  05 Selected Works
                </span>
              </div>
            </section>

            {/* FRAMES 1-5: PROJECTS */}
            {CASE_STUDIES.map((study, idx) => {
              const leftPos = (idx + 1) * (FRAME_W + GAP);
              const isExternal = Boolean(study.externalDirectUrl);
              const isDarkFrame = idx === 3; // GridSkip dark contrast frame like vypr slide 2

              const cardInner = (
                <div
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-[56px] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)] ${
                    isDarkFrame
                      ? "border-white/10 bg-[#0a0a0a] text-white"
                      : "border-black/10 bg-white text-[#0a0a0a]"
                  }`}
                >
                  <div
                    className={`flex items-center justify-between font-mono text-[15px] ${
                      isDarkFrame ? "text-white/60" : "text-[#666666]"
                    }`}
                  >
                    <span>
                      {study.index} / {study.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] ${
                        isDarkFrame
                          ? "bg-[#b6ff00] text-[#0a0a0a]"
                          : "bg-black/5 text-[#0a0a0a] group-hover:bg-[#b6ff00]"
                      } transition-colors`}
                    >
                      {isExternal ? "Live Website ↗" : "Read Case Study →"}
                    </span>
                  </div>

                  {idx === 0 && (
                    <div className="my-auto flex items-center justify-between gap-10">
                      <div className="max-w-[520px]">
                        <h2 className="font-editorial text-[76px] leading-[1.0] tracking-[-0.02em] text-[#0a0a0a]">
                          {study.title}
                        </h2>
                        <p className="mt-5 text-[23px] leading-[1.45] text-[#666666]">
                          {study.shortDescription}
                        </p>
                      </div>
                      <div className="w-[480px] shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[#f8f7f4] shadow-lg transition-transform duration-500 group-hover:scale-[1.02]">
                        <img
                          src="/images/curelink/final/Home page.png"
                          alt={study.title}
                          className="h-[340px] w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  )}

                  {idx === 1 && (
                    <div className="my-auto flex items-center justify-between gap-10">
                      <div className="max-w-[560px]">
                        <h2 className="font-editorial text-[76px] leading-[1.0] tracking-[-0.02em] text-[#0a0a0a]">
                          {study.title}
                        </h2>
                        <p className="mt-5 text-[23px] leading-[1.45] text-[#666666]">
                          {study.shortDescription}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center justify-center pr-8">
                        <div className="flex h-[460px] w-[240px] flex-col justify-between overflow-hidden rounded-[28px] border-[6px] border-[#0a0a0a] bg-white p-5 shadow-xl transition-transform duration-500 group-hover:scale-[1.03]">
                          <div>
                            <div className="flex gap-1">
                              <span className="h-1 flex-1 rounded-full bg-[#7c3aed]" />
                              <span className="h-1 flex-1 rounded-full bg-[#7c3aed]" />
                              <span className="h-1 flex-1 rounded-full bg-[#7c3aed]" />
                              <span className="h-1 flex-1 rounded-full bg-black/15" />
                            </div>
                            <p className="mt-5 text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                              Choose Time Slot
                            </p>
                            <p className="mt-1 text-[12px] text-[#666666]">
                              Pregnancy Careplan · EN / HI
                            </p>
                            <div className="mt-4 grid grid-cols-2 gap-2">
                              <span className="rounded-lg border border-[#7c3aed] bg-[#f3efff] py-2 text-center text-[11px] font-semibold text-[#7c3aed]">
                                11:30 AM
                              </span>
                              <span className="rounded-lg border border-black/10 py-2 text-center text-[11px] text-[#0a0a0a]">
                                4:15 PM
                              </span>
                            </div>
                          </div>
                          <div className="rounded-full bg-[#7c3aed] py-2.5 text-center text-[12px] font-semibold text-white">
                            Confirm Time Slot
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {idx === 2 && (
                    <div className="my-auto flex items-center justify-between gap-10">
                      <div className="max-w-[560px]">
                        <h2 className="font-editorial text-[76px] leading-[1.0] tracking-[-0.02em] text-[#0a0a0a]">
                          {study.title}
                        </h2>
                        <p className="mt-5 text-[23px] leading-[1.45] text-[#666666]">
                          {study.shortDescription}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center justify-center pr-8">
                        <div className="h-[460px] w-[224px] overflow-hidden rounded-[28px] border-[6px] border-[#0a0a0a] bg-white shadow-xl transition-transform duration-500 group-hover:scale-[1.03]">
                          <img
                            src="/images/disha/messaging/Home - question send.png"
                            alt={study.title}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {idx === 3 && (
                    <div className="relative my-auto flex flex-col justify-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full opacity-45 blur-[70px]"
                        style={{
                          background:
                            "radial-gradient(circle, #b6ff00 0%, #ff2a85 60%, transparent 80%)",
                        }}
                      />
                      <span className="mb-3 font-mono text-[18px] uppercase tracking-widest text-[#b6ff00]">
                        433 MHz LoRa · Open Hardware · Three.js Emulator
                      </span>
                      <h2 className="font-editorial text-[128px] leading-[0.95] tracking-[-0.03em] text-white transition-transform duration-300 group-hover:translate-x-2">
                        GridSkip ↗
                      </h2>
                      <p className="mt-6 max-w-[760px] text-[24px] leading-[1.45] text-white/75">
                        {study.shortDescription}
                      </p>
                    </div>
                  )}

                  {idx === 4 && (
                    <div className="my-auto flex flex-col justify-center">
                      <span className="mb-3 font-mono text-[18px] uppercase tracking-widest text-[#ff2a85]">
                        Team FishBowl · Qualitative Field Study · 58 Pages
                      </span>
                      <h2 className="font-editorial text-[78px] leading-[1.02] tracking-[-0.02em] text-[#0a0a0a]">
                        {study.title}
                      </h2>
                      <p className="mt-6 max-w-[820px] text-[24px] leading-[1.45] text-[#666666]">
                        {study.shortDescription}
                      </p>
                    </div>
                  )}

                  <div
                    className={`flex items-center justify-between border-t pt-5 font-mono text-[15px] ${
                      isDarkFrame
                        ? "border-white/15 text-white/60"
                        : "border-black/10 text-[#666666]"
                    }`}
                  >
                    <span>{study.role}</span>
                    <span>{study.year}</span>
                  </div>
                </div>
              );

              return (
                <div
                  key={study.slug}
                  style={{
                    left: `${leftPos}px`,
                    width: `${FRAME_W}px`,
                    height: `${FRAME_H}px`,
                    ...frameMotion(idx + 1),
                  }}
                  className="pointer-events-auto absolute top-0"
                >
                  {isExternal ? (
                    <a
                      href={study.externalDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full w-full"
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <Link href={`/work/${study.slug}`} className="block h-full w-full">
                      {cardInner}
                    </Link>
                  )}
                </div>
              );
            })}

            {/* FRAME 6: RESUME DOWNLOAD & SOCIAL CONNECTS */}
            <section
              style={{
                left: `${6 * (FRAME_W + GAP)}px`,
                width: `${FRAME_W}px`,
                height: `${FRAME_H}px`,
                ...frameMotion(6),
              }}
              className="pointer-events-auto absolute top-0 flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-[56px]"
            >
              <div className="flex items-center justify-between font-mono text-[15px] uppercase tracking-widest text-[#666666]">
                <span>Curriculum Vitae &amp; Links</span>
                <span className="inline-flex items-center gap-2 text-[#0a0a0a]">
                  <span className="h-2 w-2 rounded-full bg-[#b6ff00] ring-1 ring-black/20" />
                  {PORTFOLIO_PROFILE.availability}
                </span>
              </div>

              <div className="my-auto">
                <a
                  href={PORTFOLIO_PROFILE.resumeUrl}
                  download="Resume_Rajatkumar_Shahare_2026.pdf"
                  className="group flex flex-col justify-between rounded-2xl bg-[#0a0a0a] p-10 text-white transition-transform duration-300 hover:scale-[1.01]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[15px] text-[#b6ff00]">
                      RESUME / CV · PDF DOWNLOAD
                    </span>
                    <Download className="h-7 w-7 text-[#b6ff00] transition-transform group-hover:translate-y-0.5" />
                  </div>
                  <p className="mt-8 font-editorial text-[56px] leading-none">
                    Download Resume
                  </p>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-black/10 px-5 py-4 text-left transition-colors hover:bg-[#b6ff00]/30"
                >
                  <div>
                    <span className="block font-mono text-[13px] text-[#666666]">
                      EMAIL
                    </span>
                    <span className="text-[20px] font-medium text-[#0a0a0a]">
                      {copied ? "Copied!" : "Copy Email"}
                    </span>
                  </div>
                  {copied ? (
                    <Check className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <Copy className="h-5 w-5 text-[#666666]" />
                  )}
                </button>

                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-black/10 px-5 py-4 transition-colors hover:bg-[#b6ff00]/30"
                >
                  <div>
                    <span className="block font-mono text-[13px] text-[#666666]">
                      LINKEDIN
                    </span>
                    <span className="text-[20px] font-medium text-[#0a0a0a]">
                      /in/rajatshahare
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#666666]" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-black/10 px-5 py-4 transition-colors hover:bg-[#b6ff00]/30"
                >
                  <div>
                    <span className="block font-mono text-[13px] text-[#666666]">
                      BEHANCE
                    </span>
                    <span className="text-[20px] font-medium text-[#0a0a0a]">
                      /Rajatkumars
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#666666]" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
