"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PUBLICATIONS } from "@/data/portfolio";
import { sound } from "@/lib/sound";

export interface DsCartridgeEntry {
  id: string;
  kind: "PROFILE" | "PROJECT" | "PUBLICATION" | "AWARDS";
  headerLeft: string;
  headerRight: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  serial: string;
  accent: string;
}

export const DS_CARTRIDGES: DsCartridgeEntry[] = [
  {
    id: "piyush-about",
    kind: "PROFILE",
    headerLeft: "ABOUT ME",
    headerRight: "AI",
    title: "Piyush Patel",
    subtitle: "UG AI Researcher · DFF × UoB Dubai",
    summary:
      "Multilingual medical SLMs, calibrated decision models, and accessible AI systems.",
    tags: ["MMMUT", "UoB Dubai", "DFF"],
    serial: "SD-01 // ABOUT",
    accent: "#5eead4",
  },
  {
    id: "medaid-1",
    kind: "PUBLICATION",
    headerLeft: "PUBLICATION",
    headerRight: "ACL",
    title: "MedAidDialog1",
    subtitle: `${PUBLICATIONS[0].status} · ${PUBLICATIONS[0].venue}`,
    summary:
      "Multilingual multi-turn medical dialogue benchmark and fine-tuned SLMs.",
    tags: ["ACL 2026", "MeLLM", "SLMs"],
    serial: "SD-02 // MELLM",
    accent: "#5eead4",
  },
  {
    id: "indicmed",
    kind: "PUBLICATION",
    headerLeft: "PUBLICATION",
    headerRight: "ACL",
    title: "IndicMedDialog",
    subtitle: `${PUBLICATIONS[1].status} · ${PUBLICATIONS[1].venue}`,
    summary:
      "Parallel clinical dialogue corpus across English and 9 Indic languages.",
    tags: ["ACL 2026", "BioNLP", "9 Languages"],
    serial: "SD-03 // BIONLP",
    accent: "#5eead4",
  },
  {
    id: "medaid-2",
    kind: "PUBLICATION",
    headerLeft: "PUBLICATION",
    headerRight: "EACL",
    title: "MedAidDialog2",
    subtitle: `${PUBLICATIONS[2].status} · ${PUBLICATIONS[2].venue}`,
    summary:
      "Expanded multilingual clinical dialogue benchmark with GRPO alignment.",
    tags: ["EACL 2027", "Under Review", "GRPO"],
    serial: "SD-04 // EACL27",
    accent: "#38bdf8",
  },
  {
    id: "qwen-jev",
    kind: "PROJECT",
    headerLeft: "PROJECT",
    headerRight: "RLCB",
    title: "QWEN-JEV",
    subtitle: "477.89M Calibrated Decision Model",
    summary:
      "20-layer Qwen3-0.6B with 2D block-causal attention, trained via SFT + RLCB.",
    tags: ["PyTorch", "LoRA", "RLCB"],
    serial: "SD-05 // QWEN",
    accent: "#a78bfa",
  },
  {
    id: "kamal",
    kind: "PROJECT",
    headerLeft: "PROJECT",
    headerRight: "DXB",
    title: "KAMAL",
    subtitle: "Top 100 Global · Dubai Future Solutions",
    summary:
      "Multilingual symptom assistant built with Next.js, Groq API, and Whisper.",
    tags: ["Next.js", "Groq", "Whisper"],
    serial: "SD-06 // KAMAL",
    accent: "#34d399",
  },
];

export function RevolvingDsCard({
  onInsertCard,
  isInserting = false,
  isInserted = false,
  insertVector = { x: 0, y: -260 },
}: {
  onInsertCard: (card: DsCartridgeEntry) => void;
  isInserting?: boolean;
  isInserted?: boolean;
  insertVector?: { x: number; y: number };
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const busy = isInserting || isInserted;

  useEffect(() => {
    if (paused || busy) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % DS_CARTRIDGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, busy]);

  const current = DS_CARTRIDGES[index];

  return (
    <div
      className="flex flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* 3D Revolving SD Dark Cartridge + Flight-into-PC Wrapper */}
      <div className="[perspective:1100px]">
        <motion.div
          animate={
            isInserting
              ? {
                  x: [0, insertVector.x * 0.08, insertVector.x, insertVector.x],
                  y: [0, -18, insertVector.y + 10, insertVector.y - 6],
                  scale: [1, 1.07, 0.26, 0.16],
                  rotateX: [0, -8, 42, 58],
                  opacity: [1, 1, 1, 0],
                }
              : isInserted
              ? {
                  x: insertVector.x,
                  y: insertVector.y - 6,
                  scale: 0.16,
                  rotateX: 58,
                  opacity: 0,
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotateX: 0,
                  opacity: 1,
                }
          }
          transition={
            isInserting
              ? {
                  duration: 0.78,
                  times: [0, 0.22, 0.78, 1],
                  ease: [0.22, 1, 0.36, 1],
                }
              : {
                  type: "spring",
                  stiffness: 200,
                  damping: 22,
                }
          }
          style={{ transformStyle: "preserve-3d" }}
          className={busy ? "pointer-events-none" : ""}
        >
          <motion.button
            type="button"
            disabled={busy}
            onClick={() => {
              if (busy) return;
              onInsertCard(current);
            }}
            animate={
              busy
                ? { rotateY: 0, rotateX: 0, scale: 1 }
                : paused
                ? { rotateY: 0, rotateX: 0, scale: 1.04 }
                : { rotateY: [0, 32, 180, 328, 360], rotateX: [5, 9, 5] }
            }
            transition={
              busy
                ? { duration: 0.2 }
                : paused
                ? { type: "spring", stiffness: 260, damping: 22 }
                : {
                    rotateY: {
                      duration: 10,
                      times: [0, 0.35, 0.5, 0.65, 1],
                      repeat: Infinity,
                      ease: "linear",
                    },
                    rotateX: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            style={{ transformStyle: "preserve-3d" }}
            className="relative h-[340px] w-[308px] cursor-pointer text-left sm:h-[378px] sm:w-[344px] lg:h-[396px] lg:w-[360px]"
            title="Click SD Dark cartridge to insert into the computer"
          >
            {/* EXTRUDED 3D SIDE WALLS & INNER CORE (16px Cartridge Thickness) */}
            <div
              style={{ transform: "translateZ(-4px)" }}
              className="pointer-events-none absolute inset-0 rounded-t-xl rounded-bl-xl rounded-br-[24px] bg-[#141a17]"
            />
            <div
              style={{ transform: "translateZ(0px)" }}
              className="pointer-events-none absolute inset-0 rounded-t-xl rounded-bl-xl rounded-br-[24px] bg-[#1a221e]"
            />
            <div
              style={{ transform: "translateZ(4px)" }}
              className="pointer-events-none absolute inset-0 rounded-t-xl rounded-bl-xl rounded-br-[24px] bg-[#141a17]"
            />
            {/* Left 3D Edge */}
            <div
              style={{
                width: "16px",
                transform: "translateX(-8px) rotateY(-90deg)",
              }}
              className="pointer-events-none absolute inset-y-2 left-0 bg-gradient-to-r from-[#0e1310] via-[#2b3630] to-[#0e1310]"
            />
            {/* Right 3D Edge */}
            <div
              style={{
                width: "16px",
                transform: "translateX(8px) rotateY(90deg)",
              }}
              className="pointer-events-none absolute inset-y-2 right-0 bg-gradient-to-r from-[#0e1310] via-[#344039] to-[#0e1310]"
            />
            {/* Top 3D Edge */}
            <div
              style={{
                height: "16px",
                transform: "translateY(-8px) rotateX(90deg)",
              }}
              className="pointer-events-none absolute inset-x-2 top-0 bg-gradient-to-b from-[#0e1310] via-[#344039] to-[#0e1310]"
            />
            {/* Bottom 3D Edge */}
            <div
              style={{
                height: "16px",
                transform: "translateY(8px) rotateX(-90deg)",
              }}
              className="pointer-events-none absolute inset-x-2 bottom-0 bg-gradient-to-b from-[#0e1310] via-[#242c27] to-[#0e1310]"
            />

            {/* FRONT FACE — Old Black SD Dark Cartridge */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "translateZ(8px)",
              }}
              className="absolute inset-0 flex flex-col justify-between rounded-t-xl rounded-bl-xl rounded-br-[24px] border border-[#3d4a43] bg-gradient-to-b from-[#232b27] via-[#181f1c] to-[#111614] p-3 pb-2 shadow-[0_28px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(239,240,228,0.12)]"
            >
              {/* Top Grip Ridge */}
              <div className="mx-auto mb-2 h-1.5 w-20 rounded-full bg-black/55 shadow-inner" />

              {/* Dark Matte Sticker Body */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0d1411] text-[#EFF0E4] shadow-inner">
                {/* Top Obsidian Header */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#070b09] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <div className="font-mono-code text-[8.5px] uppercase tracking-widest text-[#768171]">
                      {current.kind} · SD DARK
                    </div>
                    <div className="truncate text-[11px] font-bold tracking-wide text-[#EFF0E4]">
                      {current.headerLeft}
                    </div>
                  </div>
                  <span
                    className="text-lg font-black tracking-tight"
                    style={{ color: current.accent }}
                  >
                    {current.headerRight}
                  </span>
                </div>

                {/* Center Dark Label Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-1 flex-col justify-between p-4 sm:p-5"
                  >
                    <div>
                      <h3 className="line-clamp-2 text-[17px] font-extrabold leading-snug text-white sm:text-[19px]">
                        {current.title}
                      </h3>
                      <p
                        className="mt-1.5 text-xs font-semibold"
                        style={{ color: current.accent }}
                      >
                        {current.subtitle}
                      </p>
                      <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-[#a7ad9a]">
                        {current.summary}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {current.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono-code text-[10px] text-[#d6dcd0]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Dark Serial Strip */}
                <div className="flex items-center justify-between border-t border-white/10 bg-[#070b09] px-3.5 py-1.5 font-mono-code text-[10px] tracking-[0.14em] text-[#a7ad9a]">
                  <span>{current.serial}</span>
                  <span className="text-[9px] font-bold text-teal-300">
                    INSERT INTO PC ↑
                  </span>
                </div>
              </div>

              {/* Bottom Embossed Triangle */}
              <div className="mt-1.5 flex justify-center">
                <div className="h-0 w-0 border-x-[6px] border-t-[7px] border-x-transparent border-t-black/60" />
              </div>
            </div>

            {/* BACK FACE — Authentic DS Cartridge Gold Contacts */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "translateZ(-8px) rotateY(180deg)",
              }}
              className="absolute inset-0 flex flex-col justify-between rounded-t-xl rounded-bl-[24px] rounded-br-xl border border-[#3d4a43] bg-gradient-to-b from-[#202723] via-[#151b18] to-[#0e1310] p-4 shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
            >
              <div className="mx-auto h-2 w-24 rounded-full bg-black/50" />
              <div className="my-auto flex flex-col items-center gap-2 text-center">
                <div className="rounded border border-white/10 px-3 py-1 font-mono-code text-[10px] tracking-widest text-[#768171]">
                  PIYUSH PATEL // AI_LAB
                </div>
                <div className="font-mono-code text-[9px] text-[#576A5B]">
                  HOVER TO PAUSE · CLICK TO INSERT
                </div>
              </div>
              {/* Gold Contact Pins */}
              <div className="mx-auto grid w-44 grid-cols-10 gap-1 rounded-t-md bg-black/50 p-1.5">
                {Array.from({ length: 10 }).map((_, p) => (
                  <div
                    key={p}
                    className="h-7 rounded-[1px] bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 opacity-85"
                  />
                ))}
              </div>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Realistic Dual-Layer Contact Shadow on Desk */}
      <motion.div
        animate={{ opacity: busy ? 0 : 1, scale: busy ? 0.75 : 1 }}
        transition={{ duration: 0.25 }}
        className="mt-4 flex flex-col items-center"
      >
        <div className="h-4 w-56 rounded-full bg-black/45 blur-md" />
        <div className="-mt-3 h-2.5 w-36 rounded-full bg-black/35 blur-sm" />
      </motion.div>

      {/* Cartridge Selector Controls */}
      <motion.div
        animate={{ opacity: busy ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className={`mt-2 flex items-center gap-2 ${busy ? "pointer-events-none" : ""}`}
      >
        <button
          type="button"
          onClick={() => {
            sound.playClick(560);
            setIndex(
              (prev) => (prev - 1 + DS_CARTRIDGES.length) % DS_CARTRIDGES.length
            );
          }}
          title="Previous cartridge"
          className="cursor-pointer rounded-full border border-[#3d4a43]/50 bg-[#1a221e]/75 p-1 text-[#a7ad9a] transition hover:border-teal-300/50 hover:text-white"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        {DS_CARTRIDGES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              sound.playClick(620);
              setIndex(idx);
            }}
            title={`${c.kind}: ${c.title}`}
            className={`h-2 cursor-pointer rounded-full transition-all ${
              index === idx
                ? "w-6 bg-teal-300"
                : "w-2 bg-[#3d4a43] hover:bg-[#768171]"
            }`}
          />
        ))}

        <button
          type="button"
          onClick={() => {
            sound.playClick(640);
            setIndex((prev) => (prev + 1) % DS_CARTRIDGES.length);
          }}
          title="Next cartridge"
          className="cursor-pointer rounded-full border border-[#3d4a43]/50 bg-[#1a221e]/75 p-1 text-[#a7ad9a] transition hover:border-teal-300/50 hover:text-white"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </motion.div>
    </div>
  );
}
