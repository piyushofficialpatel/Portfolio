"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { sound } from "@/lib/sound";
import { CrtComputerView } from "./CrtComputerView";
import type { DsCartridgeEntry } from "./RevolvingDsCard";
import { TopDownDeskView } from "./TopDownDeskView";

const DUST_MOTES = [
  { left: "46%", top: "24%", delay: "0s" },
  { left: "53%", top: "30%", delay: "1.4s" },
  { left: "49%", top: "38%", delay: "2.8s" },
  { left: "55%", top: "44%", delay: "0.7s" },
  { left: "44%", top: "48%", delay: "3.5s" },
];

export function OfficeCrtScene({
  initialMode = "home",
}: {
  initialMode?: "home" | "404";
}) {
  const is404 = initialMode === "404";

  const [lightLevel, setLightLevel] = useState(0.92);
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const [inTopView, setInTopView] = useState(false);
  const [insertingCard, setInsertingCard] = useState<DsCartridgeEntry | null>(
    null
  );
  const [insertedCard, setInsertedCard] = useState<DsCartridgeEntry | null>(
    null
  );
  const [deskOverlayOpen, setDeskOverlayOpen] = useState(false);

  // Clamped 0..1 camera rig progress (no vertical page scrolling!)
  const cameraTarget = useMotionValue(0);
  const cameraProgress = useSpring(cameraTarget, {
    stiffness: 90,
    damping: 22,
    mass: 0.9,
  });
  const touchStartYRef = useRef<number | null>(null);
  const insertTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearInsertTimers = useCallback(() => {
    insertTimersRef.current.forEach((t) => clearTimeout(t));
    insertTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearInsertTimers();
  }, [clearInsertTimers]);

  const handleInsertDsCard = useCallback(
    (card: DsCartridgeEntry) => {
      if (insertingCard || insertedCard) return;
      clearInsertTimers();
      sound.playCardInsert();
      setInsertingCard(card);

      // 1. After card finishes flying into the computer's SD slot, swing camera to computer
      const tCamera = setTimeout(() => {
        cameraTarget.set(0);
      }, 820);

      // 2. As camera reaches front computer, open CRT workstation view
      const tOpen = setTimeout(() => {
        setInsertingCard(null);
        setInsertedCard(card);
      }, 1240);

      insertTimersRef.current = [tCamera, tOpen];
    },
    [insertingCard, insertedCard, clearInsertTimers, cameraTarget]
  );

  const handleEjectCard = useCallback(() => {
    clearInsertTimers();
    setInsertingCard(null);
    setInsertedCard(null);
    cameraTarget.set(1);
  }, [clearInsertTimers, cameraTarget]);

  useMotionValueEvent(cameraProgress, "change", (latest) => {
    setInTopView(latest > 0.56);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (insertedCard) {
          sound.playCardEject();
          handleEjectCard();
        }
      } else if (!is404 && !insertingCard && !insertedCard && !deskOverlayOpen) {
        if (e.key === "ArrowDown") {
          cameraTarget.set(Math.min(1, cameraTarget.get() + 0.34));
        } else if (e.key === "ArrowUp") {
          cameraTarget.set(Math.max(0, cameraTarget.get() - 0.34));
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    is404,
    insertingCard,
    insertedCard,
    deskOverlayOpen,
    cameraTarget,
    handleEjectCard,
  ]);

  // Camera Rig Transforms:
  // 0 -> 0.48: Move camera forward towards desk & computer
  // 0.48 -> 0.85: Arc overhead into ceiling top-down view (no computer screen)
  const frontScale = useTransform(cameraProgress, [0, 0.5, 0.82], [1, 1.85, 2.25]);
  const frontRotateX = useTransform(cameraProgress, [0, 0.5, 0.82], [0, 14, 58]);
  const frontY = useTransform(cameraProgress, [0, 0.5, 0.82], [0, -14, -70]);
  const frontOpacity = useTransform(cameraProgress, [0.44, 0.72], [1, 0]);

  const ceilingOpacity = useTransform(cameraProgress, [0, 0.42], [1, 0]);
  const promptOpacity = useTransform(cameraProgress, [0, 0.16], [1, 0]);

  const topDeskOpacity = useTransform(cameraProgress, [0.48, 0.82], [0, 1]);
  const topDeskScale = useTransform(cameraProgress, [0.48, 0.95], [0.9, 1]);
  const topDeskRotateX = useTransform(cameraProgress, [0.48, 0.95], [-28, 0]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (is404 || insertingCard || insertedCard || deskOverlayOpen) return;
    // Drive camera strictly in [0, 1] without scrolling the page down
    const next = Math.min(1, Math.max(0, cameraTarget.get() + e.deltaY * 0.0014));
    cameraTarget.set(next);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (is404 || insertingCard || insertedCard || deskOverlayOpen) return;
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (
      is404 ||
      insertingCard ||
      insertedCard ||
      deskOverlayOpen ||
      touchStartYRef.current === null
    )
      return;
    const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
    const delta = touchStartYRef.current - currentY;
    touchStartYRef.current = currentY;
    const next = Math.min(1, Math.max(0, cameraTarget.get() + delta * 0.0032));
    cameraTarget.set(next);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setCursorOffset({ x: nx, y: ny });

    if (e.clientY / window.innerHeight < 0.34) {
      const wave = Math.sin(e.clientX * 0.14 + e.clientY * 0.08);
      setLightLevel(wave > 0.52 ? 0.34 : 0.96);
    } else {
      setLightLevel(0.88 + Math.sin(e.clientX * 0.03) * 0.06);
    }
  };

  return (
    <>
      <div
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onPointerMove={handlePointerMove}
        className="relative h-screen w-screen overflow-hidden bg-[#060B0A] select-none [perspective:1200px]"
      >
        {/* PHASE 1 & 2: FRONT OFFICE ROOM -> CAMERA MOVES TOWARDS DESK & ARCS UP */}
        <motion.div
          style={{
            opacity: is404 ? 1 : frontOpacity,
          }}
          className={`absolute inset-0 flex flex-col items-center justify-between ${
            inTopView && !is404 ? "pointer-events-none" : ""
          }`}
        >
          {/* Dark Emerald-Black Room Atmosphere */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-100"
            style={{
              background: `radial-gradient(62% 58% at ${
                50 + cursorOffset.x * 6
              }% 18%, rgba(239, 240, 228, ${
                0.1 * lightLevel
              }), rgba(24, 39, 32, ${
                0.42 * lightLevel
              }) 38%, rgba(11, 20, 17, 0.85) 68%, #060B0A 100%)`,
            }}
          />

          {/* Acoustic Ceiling Tile Grid */}
          <motion.div
            style={{ opacity: is404 ? 0.55 : ceilingOpacity }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[28vh]"
          >
            <div
              className="h-full w-full opacity-55"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(167,173,154,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,173,154,0.08) 1px, transparent 1px)",
                backgroundSize: "136px 46px",
                maskImage:
                  "radial-gradient(ellipse 68% 95% at 50% 0%, black 35%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 95% at 50% 0%, black 35%, transparent 100%)",
              }}
            />
          </motion.div>

          {/* Overhead Fluorescent Light Fixture + Volumetric Cone */}
          <motion.div
            style={{ opacity: is404 ? 1 : ceilingOpacity }}
            className="relative z-20 flex flex-col items-center pt-5 sm:pt-7"
          >
            <button
              type="button"
              onClick={() => {
                sound.playFluorescentBuzz();
                setLightLevel((v) => (v > 0.55 ? 0.28 : 0.96));
              }}
              title="Overhead fluorescent light — move cursor or click to flicker"
              className="relative flex h-6 w-52 items-center justify-center rounded-[2px] border border-[#293A31] bg-[#141f1a] shadow-[0_0_40px_rgba(239,240,228,0.18)] sm:h-7 sm:w-64"
            >
              <div
                className="h-3.5 w-[92%] rounded-[1px] transition-opacity duration-75"
                style={{
                  background:
                    "linear-gradient(to bottom, #d4d8ca, #EFF0E4 55%, #b9c0b1)",
                  opacity: lightLevel,
                  boxShadow: `0 0 ${38 * lightLevel}px rgba(239, 240, 228, ${
                    0.55 * lightLevel
                  })`,
                }}
              />
            </button>

            <div
              className="pointer-events-none -mt-1 h-[36vh] w-[520px] transition-opacity duration-75"
              style={{
                opacity: 0.45 * lightLevel,
                clipPath: "polygon(28% 0%, 72% 0%, 100% 100%, 0% 100%)",
                background:
                  "linear-gradient(to bottom, rgba(239,240,228,0.22) 0%, rgba(167,173,154,0.06) 55%, transparent 100%)",
              }}
            />
          </motion.div>

          {/* Floating Dust Motes */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {DUST_MOTES.map((m, i) => (
              <span
                key={i}
                className="dust-mote absolute h-[2px] w-[2px] rounded-full bg-[#EFF0E4]/55"
                style={{ left: m.left, top: m.top, animationDelay: m.delay }}
              />
            ))}
          </div>

          {/* Faint Left & Right Office Cubicles */}
          <div className="pointer-events-none absolute bottom-[13vh] left-0 z-10 hidden h-56 w-36 border-r border-t border-[#182720]/80 bg-gradient-to-tr from-[#050908] via-[#0c1411] to-[#131f1a]/60 opacity-85 lg:block">
            <div className="ml-2 mt-12 h-36 w-24 border border-[#182720]/70 bg-[#080f0c]">
              <div className="h-1/2 border-b border-[#182720]/60" />
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-[13vh] right-0 z-10 hidden h-56 w-36 border-l border-t border-[#182720]/80 bg-gradient-to-tl from-[#050908] via-[#0c1411] to-[#131f1a]/60 opacity-85 lg:block">
            <div className="ml-auto mr-2 mt-12 h-36 w-24 border border-[#182720]/70 bg-[#080f0c]">
              <div className="h-1/2 border-b border-[#182720]/60" />
            </div>
          </div>

          {/* Centered Desk + CRT Monitor + Chair */}
          <motion.div
            style={{
              scale: is404 ? 1 : frontScale,
              rotateX: is404 ? 0 : frontRotateX,
              y: is404 ? 0 : frontY,
              transformStyle: "preserve-3d",
            }}
            className="relative z-30 -mt-32 flex w-full max-w-[540px] flex-col items-center px-4 pb-[9vh] sm:pb-[11vh]"
          >
            <div
              className="pointer-events-none absolute -bottom-2 h-24 w-[460px] rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 55%, transparent 100%)",
              }}
            />

            {/* Retro Beige CRT Monitor */}
            <div className="relative z-20 flex flex-col items-center">
              <div
                onClick={() => {
                  if (!is404 && !insertingCard && !insertedCard) {
                    sound.playClick(580);
                    cameraTarget.set(1);
                  }
                }}
                className={`relative w-[224px] rounded-[18px] border border-[#6e7063]/60 bg-gradient-to-b from-[#9c9d8f] via-[#7f8075] to-[#5d5f56] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.85),inset_0_2px_1px_rgba(239,240,228,0.35)] sm:w-[258px] ${
                  !is404 && !insertingCard && !insertedCard ? "cursor-pointer" : ""
                }`}
                title={!is404 ? "Scroll or click to inspect SD card on desk" : undefined}
              >
                <div
                  className="crt-scanlines relative flex h-[146px] flex-col items-center justify-center overflow-hidden rounded-[12px] border-[4px] border-[#1f2320] p-3 text-center sm:h-[164px]"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 48%, #215165 0%, #102a36 62%, #071319 100%)",
                    boxShadow:
                      "inset 0 0 28px rgba(0,0,0,0.75), 0 0 34px rgba(104, 181, 216, 0.16)",
                  }}
                >
                  {is404 ? (
                    <>
                      <div
                        className="font-crt-serif italic font-semibold tracking-tight text-[#8ad3f0] text-5xl sm:text-6xl"
                        style={{
                          textShadow:
                            "0 0 18px rgba(135, 212, 242, 0.65), 0 0 40px rgba(94, 234, 212, 0.22)",
                        }}
                      >
                        404
                      </div>
                      <div className="mt-1.5 font-mono-code text-[8.5px] tracking-[0.22em] text-[#8ad3f0]/75">
                        NOT FOUND
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <div
                        className="font-crt-serif italic font-semibold tracking-tight text-[#8ad3f0] text-2xl sm:text-3xl"
                        style={{
                          textShadow:
                            "0 0 16px rgba(135, 212, 242, 0.6), 0 0 34px rgba(94, 234, 212, 0.2)",
                        }}
                      >
                        Scroll up
                      </div>
                      <div className="font-mono-code text-[10px] tracking-[0.22em] text-[#8ad3f0]/75">
                        ↑
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-1.5 flex items-center justify-between px-1">
                  <div
                    className={`h-1.5 w-6 rounded-[1px] border bg-[#1c201d] transition-colors ${
                      insertingCard || insertedCard
                        ? "border-teal-400/70 shadow-[0_0_8px_rgba(45,212,191,0.55)]"
                        : "border-black/40"
                    }`}
                  />
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 shadow-[0_0_6px_#34d399]" />
                </div>
              </div>
              {/* CRT Swivel Neck & Desk Stand */}
              <div className="flex flex-col items-center">
                <div className="h-3.5 w-16 bg-gradient-to-b from-[#3d3f38] via-[#4f5249] to-[#41443c] shadow-inner sm:h-4 sm:w-20" />
                <div
                  className="h-2.5 w-28 rounded-t-[4px] border-t border-[#848678]/45 bg-gradient-to-b from-[#7a7c70] to-[#4e5048] shadow-[0_3px_8px_rgba(0,0,0,0.65)] sm:w-32"
                  style={{
                    clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)",
                  }}
                />
              </div>
            </div>

            {/* Desk + Keyboard + 2-Drawer Pedestal + Chair */}
            <div className="relative flex w-full max-w-[430px] flex-col items-center">
              <svg
                width="64"
                height="24"
                viewBox="0 0 64 24"
                fill="none"
                className="pointer-events-none absolute -top-2 right-14 z-10"
              >
                <path
                  d="M2 2 C22 18, 44 4, 60 14"
                  stroke="#2a312d"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative z-10 flex w-full flex-col items-center rounded-t-[4px] border-t border-[#848a7e]/60 bg-gradient-to-b from-[#5d6359] via-[#40463f] to-[#262b26] px-6 pb-2 pt-2 shadow-[0_14px_30px_rgba(0,0,0,0.8)]">
                <div className="flex w-44 flex-col gap-[2.5px] rounded-[4px] border border-[#232724] bg-[#2a2f2b] p-1.5 shadow-[0_4px_8px_rgba(0,0,0,0.75)] sm:w-52">
                  {[13, 12, 9].map((count, row) => (
                    <div key={row} className="flex justify-center gap-[2.5px]">
                      {Array.from({ length: count }).map((_, k) => (
                        <div
                          key={k}
                          className={`h-[4px] rounded-[1px] bg-[#696f66] ${
                            row === 2 && k === 4 ? "w-9" : "w-2.5"
                          }`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative flex w-[94%] justify-between">
                <div className="h-32 w-2.5 bg-gradient-to-b from-[#252a26] to-[#0c100e]" />
                <div className="h-16 flex-1 bg-gradient-to-b from-[#0b100e] to-transparent" />
                <div className="flex h-32 w-28 flex-col justify-between border-l border-t border-[#323833] bg-gradient-to-b from-[#272d29] to-[#151a17] p-1.5 shadow-xl">
                  <div className="flex h-[46%] items-start justify-center border border-black/40 bg-[#222723] pt-2">
                    <div className="h-1 w-8 rounded-full bg-[#101412]" />
                  </div>
                  <div className="flex h-[46%] items-start justify-center border border-black/40 bg-[#1c211e] pt-2">
                    <div className="h-1 w-8 rounded-full bg-[#0d100e]" />
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -bottom-2 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center">
                <div className="h-24 w-36 rounded-t-[18px] rounded-b-[10px] border border-[#293A31]/70 bg-gradient-to-b from-[#1e2a24] via-[#121916] to-[#0a0f0d] shadow-[0_18px_36px_rgba(0,0,0,0.95)] sm:h-28 sm:w-40" />
                <div className="flex w-32 justify-between px-3">
                  <div className="h-14 w-1.5 bg-gradient-to-b from-[#4c544e] to-[#111714]" />
                  <div className="h-14 w-1.5 bg-gradient-to-b from-[#4c544e] to-[#111714]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Camera Transition Hint */}
          {!is404 && (
            <motion.button
              type="button"
              onClick={() => {
                sound.playClick(580);
                cameraTarget.set(1);
              }}
              style={{ opacity: promptOpacity }}
              className="relative z-40 mb-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#3D5248] bg-[#0b1411]/85 px-4 py-1.5 font-mono-code text-[10px] text-[#EFF0E4] backdrop-blur-md transition hover:border-teal-300/50"
            >
              <span>Scroll to move camera over desk</span>
              <ArrowDown className="h-3 w-3 animate-bounce text-teal-300" />
            </motion.button>
          )}
        </motion.div>

        {/* PHASE 3: CEILING TOP-DOWN DESK VIEW (Strictly locked at top view, revolving SD Dark card in center) */}
        {!is404 && (
          <motion.div
            style={{
              opacity: topDeskOpacity,
              scale: topDeskScale,
              rotateX: topDeskRotateX,
              transformStyle: "preserve-3d",
            }}
            className={`absolute inset-0 z-30 ${
              inTopView ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <TopDownDeskView
              onInsertDsCard={handleInsertDsCard}
              insertingCard={insertingCard}
              insertedCard={insertedCard}
              onOverlayChange={setDeskOverlayOpen}
              onReturnToRoom={() => {
                sound.playClick(460);
                cameraTarget.set(0);
              }}
            />
          </motion.div>
        )}
      </div>

      {/* Discrete corner link */}
      <div className="fixed bottom-4 right-5 z-40 flex items-center gap-3 font-mono-code text-[10px] text-[#768171]">
        {is404 ? (
          <Link href="/" className="hover:text-[#EFF0E4]">
            ← HOME
          </Link>
        ) : (
          <Link href="/404-void" className="hover:text-[#EFF0E4]">
            404 →
          </Link>
        )}
      </div>

      {/* CRT Computer Monitor View (after SD card inserts into PC) */}
      <AnimatePresence>
        {insertedCard && (
          <CrtComputerView card={insertedCard} onEject={handleEjectCard} />
        )}
      </AnimatePresence>
    </>
  );
}
