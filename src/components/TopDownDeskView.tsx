"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookMarked,
  BookOpen,
  Download,
  ExternalLink,
  Music,
  Pause,
  X,
} from "lucide-react";
import {
  AWARDS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
} from "@/data/portfolio";
import { sound } from "@/lib/sound";
import { BatFlyGame } from "./BatFlyGame";
import { BooksBlogModal } from "./BooksBlogModal";
import { RevolvingDsCard, type DsCartridgeEntry } from "./RevolvingDsCard";

function TopDownWatch({
  digital,
  onToggle,
}: {
  digital: boolean;
  onToggle: () => void;
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setNow(new Date()));
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => {
      cancelAnimationFrame(id);
      clearInterval(timer);
    };
  }, []);

  const seconds = now ? now.getSeconds() : 0;
  const minutes = now ? now.getMinutes() : 0;
  const hours24 = now ? now.getHours() : 10;
  const hours = hours24 % 12;
  const pad = (n: number) => String(n).padStart(2, "0");
  const ampm = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours === 0 ? 12 : hours;
  const dateLabel = now
    ? now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    : "Thu, Dec 10";

  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        onClick={onToggle}
        className="pointer-events-auto flex cursor-pointer flex-col items-center select-none drop-shadow-[6px_14px_16px_rgba(24,18,10,0.42)] transition hover:scale-105"
        style={{ transform: "rotate(-14deg)" }}
        title={digital ? "Hide Digital Time" : "Click to show Digital Time"}
      >
        <div className="h-8 w-7 rounded-t-sm border border-amber-950/50 bg-gradient-to-b from-[#7a5438] to-[#543723]" />
        <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border-[3px] border-zinc-500/80 bg-gradient-to-br from-zinc-800 via-zinc-950 to-black shadow-inner">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{ transform: `rotate(${i * 30}deg)` }}
              className="absolute inset-1 flex justify-center"
            >
              <div
                className={`w-[1.5px] rounded-full ${
                  i % 3 === 0 ? "h-1.5 bg-teal-300/85" : "h-1 bg-zinc-600"
                }`}
              />
            </div>
          ))}
          <div
            style={{ transform: `rotate(${hours * 30 + minutes * 0.5}deg)` }}
            className="absolute bottom-1/2 left-1/2 h-4 w-[2px] -translate-x-1/2 origin-bottom rounded-full bg-zinc-100"
          />
          <div
            style={{ transform: `rotate(${minutes * 6 + seconds * 0.1}deg)` }}
            className="absolute bottom-1/2 left-1/2 h-5 w-[1.5px] -translate-x-1/2 origin-bottom rounded-full bg-zinc-300"
          />
          <div
            style={{ transform: `rotate(${seconds * 6}deg)` }}
            className="absolute bottom-1/2 left-1/2 h-6 w-[1px] -translate-x-1/2 origin-bottom bg-teal-300"
          />
          <div className="absolute h-1.5 w-1.5 rounded-full bg-teal-300" />
        </div>
        <div className="h-8 w-7 rounded-b-sm border border-amber-950/50 bg-gradient-to-t from-[#7a5438] to-[#543723]" />
      </button>

      {digital && (
        <div className="pointer-events-auto absolute top-[78%] z-30 w-44 rounded-lg border-2 border-[#1d1a24] bg-[#fbf8f1] p-2.5 text-left text-[#1d1a24] shadow-[3px_3px_0_#1d1a24]">
          <div className="flex items-center justify-between gap-2">
            <span className="bg-[#1d1a24] px-1.5 py-0.5 font-mono-code text-[8.5px] font-bold text-teal-300">
              DIGITAL TIME
            </span>
            <button
              type="button"
              onClick={onToggle}
              className="cursor-pointer rounded border border-[#1d1a24]/30 p-0.5 hover:bg-[#1d1a24] hover:text-white"
              title="Close digital time"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          </div>
          <div className="mt-1.5 font-mono-code text-sm font-extrabold tracking-tight text-[#1d1a24]">
            {pad(hours12)}:{pad(minutes)}:{pad(seconds)} {ampm}
          </div>
          <div className="text-[10.5px] font-medium text-[#1d1a24]/70">
            {dateLabel} · Local
          </div>
        </div>
      )}
    </div>
  );
}

function SocialBrandLogo({ id }: { id: string }) {
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#0A66C2" />
          <path
            fill="#fff"
            d="M7.5 9.5H5v9h2.5v-9ZM6.25 5.4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM19 13.1c0-2.65-1.42-3.9-3.32-3.9-1.53 0-2.21.84-2.6 1.43V9.5h-2.48c.03.7 0 9 0 9h2.48v-5.02c0-.27.02-.54.1-.73.22-.54.71-1.1 1.54-1.1 1.09 0 1.52.83 1.52 2.04v4.81H19v-5.4Z"
          />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="#181717"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.475 2 2 6.475 2 12a10.002 10.002 0 0 0 6.838 9.488c.5.087.687-.213.687-.475 0-.238-.012-1.025-.012-1.863-2.513.463-3.163-.612-3.363-1.175-.112-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.012-.663.787-.012 1.35.725 1.537 1.025.9 1.513 2.338 1.088 2.913.825.087-.65.35-1.087.637-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.087.388-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .838-.263 2.75 1.025A9.6 9.6 0 0 1 12 6.838c.85 0 1.712.112 2.512.337 1.913-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.638.7 1.025 1.588 1.025 2.688 0 3.837-2.337 4.687-4.562 4.937.362.313.675.913.675 1.85 0 1.338-.013 2.413-.013 2.75 0 .263.188.575.688.475A10.003 10.003 0 0 0 22 12c0-5.525-4.475-10-10-10Z"
          />
        </svg>
      );
    case "scholar":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="#4285F4" d="M12 3 2 9l10 6 8.2-4.92V16h1.8V9L12 3Z" />
          <path
            fill="#3367D6"
            d="M6 12.6V17c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.4l-6 3.6-6-3.6Z"
          />
        </svg>
      );
    case "alphaxiv":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#8B1E24" />
          <path
            fill="#fff"
            d="M15.65 8.1h1.95l-1.95 4.25c.18 1.38.62 2.15 1.33 2.15.32 0 .6-.12.82-.3l.52 1.24c-.4.38-.95.6-1.57.6-1.17 0-1.96-.76-2.33-2.06-.75 1.27-1.94 2.06-3.52 2.06-2.16 0-3.65-1.6-3.65-4.04 0-2.55 1.62-4.24 3.87-4.24 1.62 0 2.79.8 3.43 2.17l1.1-1.83Zm-4.3 6.32c1.27 0 2.16-1 2.16-2.46 0-1.44-.87-2.42-2.13-2.42-1.29 0-2.15.98-2.15 2.42 0 1.48.85 2.46 2.12 2.46Z"
          />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#14171A" />
          <path
            fill="#fff"
            d="M17.3 5.5h2.2l-4.8 5.49 5.65 7.51h-4.42l-3.46-4.53-3.96 4.53H6.3l5.13-5.87L6.01 5.5h4.53l3.13 4.14 3.63-4.14Zm-.77 11.68h1.22L9.86 6.75H8.55l7.98 10.43Z"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#8C1B13" />
          <circle
            cx="8.6"
            cy="12"
            r="3.2"
            fill="none"
            stroke="#fff"
            strokeWidth="1.9"
          />
          <path
            fill="#fff"
            d="M13.6 8.3h2.9c1.55 0 2.6.9 2.6 2.25 0 1.03-.62 1.79-1.57 2.08l1.82 3.07h-2.06l-1.56-2.82h-.43v2.82h-1.7V8.3Zm1.7 1.42v1.83h1.07c.64 0 1.04-.35 1.04-.92 0-.56-.4-.91-1.04-.91H15.3Z"
          />
        </svg>
      );
  }
}

const COFFEE_SOCIALS = [
  { id: "linkedin", label: "LinkedIn", url: PROFILE.links.linkedin },
  { id: "github", label: "GitHub", url: PROFILE.links.github },
  { id: "scholar", label: "Scholar", url: PROFILE.links.scholar },
  { id: "alphaxiv", label: "alphaXiv", url: PROFILE.links.alphaxiv },
  { id: "twitter", label: "Twitter", url: PROFILE.links.twitter },
  { id: "openreview", label: "OpenReview", url: PROFILE.links.openreview },
] as const;

function CoffeeSocialCard({ onClose }: { onClose: () => void }) {
  return (
    <div className="pointer-events-auto w-56 rounded-lg border-2 border-[#1d1a24] bg-[#fbf8f1] p-2.5 text-left text-[#1d1a24] shadow-[3px_3px_0_#1d1a24]">
      <div className="flex items-center justify-between gap-2">
        <span className="bg-[#1d1a24] px-1.5 py-0.5 font-mono-code text-[8.5px] font-bold text-amber-300">
          PROFILES
        </span>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded border border-[#1d1a24]/30 p-0.5 hover:bg-[#1d1a24] hover:text-white"
          title="Close profiles"
        >
          <X className="h-2.5 w-2.5" />
        </button>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {COFFEE_SOCIALS.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick(760)}
            title={social.label}
            className="flex flex-col items-center justify-center gap-1 rounded-md border border-[#1d1a24]/20 bg-white px-1 py-1.5 text-center shadow-[1.5px_1.5px_0_#1d1a24] transition hover:-translate-y-0.5 hover:border-[#1d1a24] hover:bg-[#f1e9dc]"
          >
            <SocialBrandLogo id={social.id} />
            <span className="text-[9px] font-extrabold leading-none tracking-tight text-[#1d1a24]">
              {social.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

function TopDownCoffee({ steamBoost }: { steamBoost: number }) {
  return (
    <div
      className="relative flex items-center justify-center select-none"
      title="Coffee Cup — click to warm"
    >
      {/* Warm Cork Coaster with rich cast shadow */}
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#6e523d]/70 bg-gradient-to-br from-[#75543c] via-[#5c402c] to-[#362418] shadow-[10px_18px_28px_rgba(24,18,10,0.45),0_3px_6px_rgba(24,18,10,0.28)]">
        {/* Handle angled bottom-left */}
        <div
          style={{ transform: "rotate(210deg)" }}
          className="absolute -left-2 bottom-5 h-6 w-5 rounded-r-full border-[4px] border-l-0 border-zinc-700 shadow-md"
        />
        <div className="relative flex h-[88px] w-[88px] items-center justify-center rounded-full border-[4px] border-zinc-200 bg-gradient-to-br from-zinc-700 to-zinc-950 shadow-[4px_8px_14px_rgba(0,0,0,0.5)]">
          <div className="relative h-[68px] w-[68px] overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_35%,#54321c,#1c0e06_72%,#080402)]">
            <div className="absolute left-3 top-3 h-3.5 w-6 rotate-[-25deg] rounded-full bg-amber-100/20 blur-[1px]" />
          </div>
        </div>
        {[0, 1, 2].map((w) => (
          <motion.div
            key={`${w}-${steamBoost}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: [0, 0.4, 0], y: [-2, -22 - w * 4] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: w * 0.8,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -top-2 h-5 w-2 rounded-full bg-white/55 blur-[2px]"
            style={{ left: `${42 + w * 9}px` }}
          />
        ))}
      </div>
    </div>
  );
}

function PaperclipProp({ rotate }: { rotate: number }) {
  return (
    <svg
      width="38"
      height="16"
      viewBox="0 0 44 18"
      fill="none"
      style={{ transform: `rotate(${rotate}deg)` }}
      className="pointer-events-none opacity-90 drop-shadow-[2px_4px_4px_rgba(24,18,10,0.35)]"
    >
      <path
        d="M34 9 H11 C7 9 5 6 8 4 C10 2 14 2 18 2 H34 C39 2 42 5 42 9 C42 13 39 16 34 16 H14"
        stroke="#4f5661"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TopDownDeskView({
  onInsertDsCard,
  insertingCard = null,
  insertedCard = null,
  onOverlayChange,
  onReturnToRoom,
}: {
  onInsertDsCard: (card: DsCartridgeEntry) => void;
  insertingCard?: DsCartridgeEntry | null;
  insertedCard?: DsCartridgeEntry | null;
  onOverlayChange?: (open: boolean) => void;
  onReturnToRoom?: () => void;
}) {
  const [bookOpen, setBookOpen] = useState(false);
  const [steamBoost, setSteamBoost] = useState(0);
  const [coffeeProfiles, setCoffeeProfiles] = useState(false);
  const [watchDigital, setWatchDigital] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [batGameOpen, setBatGameOpen] = useState(false);
  const [booksOpen, setBooksOpen] = useState(false);
  const [insertVector, setInsertVector] = useState({ x: 0, y: -260 });

  const cardAnchorRef = useRef<HTMLDivElement>(null);
  const sdSlotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onOverlayChange?.(bookOpen || batGameOpen || booksOpen);
  }, [bookOpen, batGameOpen, booksOpen, onOverlayChange]);

  useEffect(() => {
    return () => {
      sound.stopMusicLoop();
    };
  }, []);

  useEffect(() => {
    if (!bookOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBookOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bookOpen]);

  const toggleMusic = () => {
    if (musicPlaying) {
      sound.stopMusicLoop();
      setMusicPlaying(false);
    } else {
      if (sound.isMuted()) {
        sound.toggleMute();
      }
      sound.startMusicLoop();
      setMusicPlaying(true);
    }
  };

  const handleInsertCard = (card: DsCartridgeEntry) => {
    if (insertingCard || insertedCard) return;
    if (cardAnchorRef.current && sdSlotRef.current) {
      const cardRect = cardAnchorRef.current.getBoundingClientRect();
      const slotRect = sdSlotRef.current.getBoundingClientRect();
      const scaleX =
        cardAnchorRef.current.offsetWidth > 0
          ? cardRect.width / cardAnchorRef.current.offsetWidth
          : 1;
      const scaleY =
        cardAnchorRef.current.offsetHeight > 0
          ? cardRect.height / cardAnchorRef.current.offsetHeight
          : 1;
      const dx =
        (slotRect.left + slotRect.width / 2 - (cardRect.left + cardRect.width / 2)) /
        scaleX;
      const dy =
        (slotRect.top + slotRect.height / 2 - (cardRect.top + cardRect.height * 0.44)) /
        scaleY;
      setInsertVector({ x: dx, y: dy });
    }
    onInsertDsCard(card);
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-[#0c1612] px-4 py-4 sm:px-10 sm:py-5">
      {/* Moody Emerald-Green Office Floor & Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(95% 88% at 50% 46%, #293A31 0%, #182720 46%, #0c1713 78%, #060b0a 100%)",
        }}
      />
      {/* Faint Office Floor Tile Grid & Ambient Side Glows */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(118,129,113,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(118,129,113,0.12) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1/4"
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(41, 58, 49, 0.55), transparent 75%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/4"
        style={{
          background:
            "radial-gradient(circle at 70% 50%, rgba(41, 58, 49, 0.55), transparent 75%)",
        }}
      />

      {/* AESTHETIC TEXTURED CREAM / LINEN-BIRCH DESK SURFACE */}
      <div
        className="relative z-20 mx-auto my-auto flex w-full max-w-[1040px] flex-1 flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#c7bea6] px-5 py-4 shadow-[0_38px_90px_rgba(0,0,0,0.94),0_12px_28px_rgba(0,0,0,0.7),inset_0_2px_0_rgba(255,253,248,0.9),inset_0_-10px_28px_rgba(92,78,52,0.18)]"
        style={{
          background:
            "radial-gradient(64% 62% at 48% 42%, #f8f5ec 0%, #ede6d6 50%, #ded5c0 82%, #cfc4aa 100%)",
        }}
      >
        {/* Tactile SVG Paper/Stone Noise Grain Texture */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] mix-blend-multiply"
          aria-hidden="true"
        >
          <filter id="desk-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#desk-grain)" />
        </svg>

        {/* Subtle Light-Wood / Matte Birch Grain Lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(120,104,76,0.045) 0px, rgba(120,104,76,0.045) 1px, transparent 1px, transparent 54px), repeating-linear-gradient(180deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 2px, transparent 2px, transparent 96px)",
          }}
        />

        {/* Soft Directional Overhead Window Shadow / Lighting Falloff */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,254,248,0.34) 0%, transparent 45%, rgba(46,38,24,0.18) 100%)",
          }}
        />

        {/* TOP EDGE OF DESK: Dark Felt Desk Pad + Monitor Roof + SD Card Slot + Keyboard */}
        <div className="relative z-10 flex w-full flex-col items-center">
          <div className="relative flex flex-col items-center rounded-2xl border border-[#2a312d]/35 bg-[#1b221e] px-8 pb-3 pt-2 shadow-[0_12px_24px_rgba(24,18,10,0.32),inset_0_1px_0_rgba(255,255,255,0.08)]">
            {/* Monitor Top Housing + Integrated SD Card Reader Slot */}
            <div className="relative flex items-end gap-2.5">
              <div className="flex flex-col items-center">
                <div className="h-2 w-1.5 bg-[#3e423d]" />
                <div className="relative flex h-10 w-44 flex-col items-center justify-center rounded-t-xl rounded-b-md border border-[#8e8c7e] bg-gradient-to-b from-[#9c9a8c] via-[#b7b5a6] to-[#cfcdbe] shadow-[0_8px_16px_rgba(0,0,0,0.45)] sm:w-52">
                  <div className="flex gap-1.5">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="h-2.5 w-1 rounded-full bg-black/30" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Physical SD_DARK Slot attached to Computer Housing */}
              <div
                ref={sdSlotRef}
                className={`relative flex flex-col items-center gap-1 rounded-md border px-2 py-1.5 shadow-inner transition-colors ${
                  insertingCard || insertedCard
                    ? "border-teal-400/70 bg-[#101c19] shadow-[0_0_18px_rgba(45,212,191,0.35)]"
                    : "border-[#5a5d54] bg-[#2a2e29]"
                }`}
                title="Computer SD Card Reader Slot"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-code text-[7.5px] tracking-wider text-[#cfd4c8]">
                    SD SLOT
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      insertingCard
                        ? "animate-ping bg-teal-300 shadow-[0_0_10px_#5eead4]"
                        : insertedCard
                        ? "bg-teal-400 shadow-[0_0_8px_#2dd4bf]"
                        : "bg-emerald-500/50"
                    }`}
                  />
                </div>
                {/* Recessed Slot Opening */}
                <div className="relative flex h-2 w-12 items-center justify-center overflow-hidden rounded-[2px] border border-white/15 bg-[#050807] shadow-inner">
                  {(insertingCard || insertedCard) && (
                    <motion.div
                      initial={{ y: 6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.25, delay: insertingCard ? 0.55 : 0 }}
                      className="h-1.5 w-10 rounded-[1px] border-t border-teal-300/60 bg-[#1f2924]"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Mechanical Keyboard */}
            <div className="mt-2 flex w-56 flex-col gap-1 rounded-md border border-[#3a3d39] bg-[#2a2e2b] p-1.5 shadow-[0_6px_12px_rgba(0,0,0,0.55)] sm:w-64">
              {[14, 13, 10].map((keys, r) => (
                <div key={r} className="flex justify-center gap-1">
                  {Array.from({ length: keys }).map((_, k) => (
                    <div
                      key={k}
                      className={`h-1.5 rounded-[1px] bg-[#8f948a] ${
                        r === 2 && k === 4 ? "w-10" : "w-2.5"
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right of Computer, Above Watch & Coffee: Hardcover Books Stack (Books Read & Blog) */}
          <button
            type="button"
            onClick={() => {
              sound.playCardFlip();
              setBooksOpen(true);
            }}
            className="pointer-events-auto absolute right-[12%] top-1 hidden h-[102px] w-[92px] cursor-pointer text-left transition hover:scale-105 lg:block"
            title="Books & Blog — click to view Books I Have Read & Blog"
          >
            {/* Bottom Book (Burgundy Hardcover) */}
            <div
              style={{ transform: "rotate(7deg)" }}
              className="absolute inset-0 rounded-r-md rounded-l-[2px] border border-[#2c1218] bg-gradient-to-br from-[#5a2831] to-[#36151b] shadow-[3px_6px_10px_rgba(24,18,10,0.42),10px_18px_26px_rgba(24,18,10,0.44)]"
            >
              <div className="absolute inset-y-[3px] right-[1px] w-[3px] rounded-r-[2px] bg-[#ebe3d0]" />
              <div className="absolute bottom-[1px] left-2 right-[3px] h-[3px] rounded-b-[2px] bg-[#dfd6be]" />
            </div>

            {/* Top Book (Slate Navy Hardcover) */}
            <div
              style={{ transform: "rotate(-4deg)" }}
              className="relative flex h-full w-full flex-col justify-between rounded-r-md rounded-l-[2px] border border-[#2c3b4d] bg-gradient-to-br from-[#233245] via-[#182331] to-[#0f1722] p-2.5 pl-3.5 shadow-[2px_4px_8px_rgba(12,8,4,0.5),inset_0_1px_0_rgba(255,255,255,0.16)]"
            >
              <div className="pointer-events-none absolute inset-y-0 left-0 w-2 border-r border-white/10 bg-[#0d141d]" />
              <div className="pointer-events-none absolute inset-y-[2px] right-[1px] w-[2px] bg-[#ece4d2]" />
              <BookMarked className="h-3.5 w-3.5 text-amber-300" />
              <div>
                <div className="text-[11px] font-extrabold leading-tight text-slate-100">
                  Books &amp; Blog
                </div>
                <div className="mt-0.5 font-mono-code text-[8px] text-amber-200/85">
                  READ ↗
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* MAIN CREAM DESK WORKSPACE */}
        <div className="relative z-20 mx-auto my-auto flex w-full flex-1 items-center justify-center">
          {/* === SPREAD PROPS WITH LAYERED CAST SHADOWS === */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {/* 1. Top-Left: Realistic Hardbound Notebook ("Field Notes") */}
            <button
              type="button"
              onClick={() => {
                sound.playCardFlip();
                setBookOpen((o) => !o);
              }}
              style={{ transform: "rotate(-6deg)" }}
              className="pointer-events-auto absolute left-[3%] top-[2%] flex h-44 w-36 cursor-pointer flex-col justify-between rounded-r-md rounded-l-[3px] border border-[#2b3730] bg-gradient-to-br from-[#232f28] via-[#17201b] to-[#0d1410] p-4 pl-5 text-left shadow-[2px_4px_6px_rgba(24,18,10,0.45),12px_20px_30px_rgba(24,18,10,0.48),inset_0_1px_0_rgba(255,255,255,0.14)] transition hover:scale-105"
              title="Field Notes — click to open notebook"
            >
              {/* Stitched Left Binding Spine */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-3 rounded-l-[3px] border-r border-white/10 bg-gradient-to-r from-[#090e0c] via-[#27332c] to-transparent" />
              {/* Cream Paper Edge Block (Right & Bottom overhang) */}
              <div className="pointer-events-none absolute inset-y-[3px] right-[1px] w-[3px] rounded-r-[2px] bg-[#e5ddc8] opacity-85" />
              <div className="pointer-events-none absolute bottom-[1px] left-3 right-[3px] h-[3px] rounded-b-[2px] bg-[#d8cfb7] opacity-85" />
              {/* Vertical Elastic Closure Band */}
              <div className="pointer-events-none absolute inset-y-0 right-3 w-1.5 bg-[#0b100d] shadow-[1px_0_2px_rgba(0,0,0,0.65)]" />
              {/* Notched Bookmark Ribbon */}
              <div
                className="pointer-events-none absolute -bottom-3.5 right-6 h-5 w-2.5 bg-amber-300 shadow-[1px_3px_4px_rgba(0,0,0,0.4)]"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)" }}
              />

              <BookOpen className="relative z-10 h-4 w-4 text-teal-300/90" />
              <div className="relative z-10 pr-2">
                <div className="text-sm font-bold leading-snug text-zinc-100">
                  Field Notes
                </div>
                <p className="mt-1 text-[11px] font-medium leading-tight text-amber-200/85">
                  Research, papers &amp; milestones.
                </p>
                <div className="mt-2 font-mono-code text-[9px] font-semibold text-teal-300/90">
                  OPEN ↗
                </div>
              </div>
            </button>

            {/* 2. Mid-Left: Eyeglasses */}
            <div
              style={{ transform: "rotate(-12deg)" }}
              className="absolute left-[2%] top-[47%] drop-shadow-[6px_12px_14px_rgba(24,18,10,0.38)]"
            >
              <svg width="112" height="46" viewBox="0 0 140 56" fill="none">
                <path
                  d="M14 22 L32 10 M126 22 L108 10"
                  stroke="#4a3323"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <rect
                  x="12"
                  y="16"
                  width="48"
                  height="32"
                  rx="12"
                  fill="rgba(20, 40, 45, 0.08)"
                  stroke="#5e412c"
                  strokeWidth="4"
                />
                <rect
                  x="80"
                  y="16"
                  width="48"
                  height="32"
                  rx="12"
                  fill="rgba(20, 40, 45, 0.08)"
                  stroke="#5e412c"
                  strokeWidth="4"
                />
                <path
                  d="M60 26 Q70 20 80 26"
                  stroke="#5e412c"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* 3. Bottom-Left: Minimal Business Card */}
            <div
              style={{ transform: "rotate(4deg)" }}
              className="pointer-events-auto absolute bottom-[3%] left-[3%] w-52 rounded-xl border border-black/12 bg-[#fcfbf7] p-3.5 text-slate-900 shadow-[8px_16px_26px_rgba(24,18,10,0.3),0_2px_6px_rgba(24,18,10,0.18)]"
            >
              <div className="text-sm font-bold text-slate-950">
                {PROFILE.name}
              </div>
              <div className="text-[10.5px] text-slate-600">{PROFILE.role}</div>
              <div className="mt-2.5 flex flex-wrap gap-2.5 text-[10.5px] font-medium text-teal-800 underline decoration-teal-700/35 underline-offset-2">
                <a href={PROFILE.links.email}>Email</a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>

            {/* 4. Upper-Left-of-Center: Triquetra Polaroid */}
            <div
              style={{ transform: "rotate(-7deg)" }}
              className="absolute left-[20%] top-[6%] rounded-md border border-black/10 bg-white p-1.5 pb-4 text-slate-900 shadow-[10px_18px_28px_rgba(24,18,10,0.34),0_2px_6px_rgba(24,18,10,0.2)]"
            >
              <Image
                src="/images/triquetra.jpg"
                alt="Dark Triquetra"
                width={76}
                height={76}
                className="h-[76px] w-[76px] rounded-[2px] object-cover"
              />
              <div className="mt-1 text-center font-crt-serif italic text-xs leading-none">
                karma
              </div>
            </div>

            {/* 5. Lower-Left-of-Center: Yellow Sticky Note */}
            <div
              style={{ transform: "rotate(5deg)" }}
              className="absolute bottom-[25%] left-[17%] flex w-36 flex-col gap-1.5 rounded border-2 border-[#1d1a24] bg-[#f3df75] p-3 text-[#1d1a24] shadow-[4px_4px_0_#1d1a24]"
            >
              <span className="inline-block self-start bg-[#1d1a24] px-1.5 py-0.5 font-mono-code text-[9px] font-bold uppercase tracking-wider text-[#f3df75]">
                CURRENTLY
              </span>
              <p className="text-[11.5px] font-extrabold leading-snug text-[#1d1a24]">
                Learning inference &amp; working on a new research paper.
              </p>
            </div>

            {/* Left Paperclip */}
            <div className="absolute left-[16%] top-[41%]">
              <PaperclipProp rotate={-18} />
            </div>

            {/* 6. Upper-Right-of-Center: Interactive Analog Watch -> White Digital Card */}
            <div className="absolute right-[20%] top-[3%]">
              <TopDownWatch
                digital={watchDigital}
                onToggle={() => {
                  sound.playClick(860);
                  setWatchDigital((d) => !d);
                }}
              />
            </div>

            {/* 7. Top-Right: Coffee Cup on Coaster -> Social Profiles Card */}
            <div className="pointer-events-auto absolute right-[3%] top-[4%] flex flex-col items-end">
              <button
                type="button"
                onClick={() => {
                  sound.playCoffeeClink();
                  setSteamBoost((b) => b + 1);
                  setCoffeeProfiles((p) => !p);
                }}
                className="cursor-pointer transition hover:scale-105"
                title={
                  coffeeProfiles
                    ? "Hide social profiles"
                    : "Click to view social profiles"
                }
              >
                <TopDownCoffee steamBoost={steamBoost} />
              </button>

              {coffeeProfiles && (
                <div className="absolute right-0 top-[88%] z-30">
                  <CoffeeSocialCard
                    onClose={() => {
                      sound.playClick(620);
                      setCoffeeProfiles(false);
                    }}
                  />
                </div>
              )}
            </div>

            {/* 8. Mid-Right: Wireless Earbuds Case / Music Player */}
            <div className="pointer-events-auto absolute right-[4%] top-[43%] flex flex-col items-end gap-2">
              <button
                type="button"
                onClick={toggleMusic}
                style={{ transform: "rotate(12deg)" }}
                className={`flex h-12 w-16 cursor-pointer flex-col items-center justify-center rounded-2xl border bg-gradient-to-b from-white to-zinc-200 shadow-[8px_14px_22px_rgba(24,18,10,0.32),0_2px_5px_rgba(24,18,10,0.18)] transition hover:scale-105 ${
                  musicPlaying
                    ? "border-teal-500 ring-2 ring-teal-400/50"
                    : "border-black/15"
                }`}
                title="Music — Click to play Devil Doesn't Bargain"
              >
                <div className="h-px w-full bg-zinc-400/50" />
                <div className="mt-1 flex items-center gap-1">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      musicPlaying
                        ? "animate-ping bg-teal-500"
                        : "bg-emerald-500"
                    }`}
                  />
                  <Music className="h-3 w-3 text-slate-700" />
                </div>
              </button>

              {musicPlaying && (
                <div className="w-48 rounded-lg border-2 border-[#1d1a24] bg-[#fbf8f1] p-2.5 text-left text-[#1d1a24] shadow-[3px_3px_0_#1d1a24]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-[#1d1a24] px-1.5 py-0.5 font-mono-code text-[8.5px] font-bold text-teal-300">
                      NOW PLAYING
                    </span>
                    <button
                      type="button"
                      onClick={toggleMusic}
                      className="cursor-pointer rounded border border-[#1d1a24]/30 p-0.5 hover:bg-[#1d1a24] hover:text-white"
                      title="Pause music"
                    >
                      <Pause className="h-2.5 w-2.5" />
                    </button>
                  </div>
                  <div className="mt-1.5 text-xs font-extrabold leading-tight">
                    Devil Doesn&apos;t Bargain
                  </div>
                  <div className="text-[10.5px] font-medium text-[#1d1a24]/70">
                    Alec Benjamin
                  </div>
                  <a
                    href="https://www.youtube.com/results?search_query=Alec+Benjamin+Devil+Doesn%27t+Bargain"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold underline"
                  >
                    Full track
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              )}
            </div>

            {/* 9. Lower-Right-of-Center: Batman Emblem -> Bat Fly Game */}
            <button
              type="button"
              onClick={() => {
                sound.playBatSignalHum();
                setBatGameOpen(true);
              }}
              style={{ transform: "rotate(-8deg)" }}
              className="pointer-events-auto absolute bottom-[12%] right-[20%] flex h-16 w-24 cursor-pointer items-center justify-center rounded-xl border border-amber-400/35 bg-[#141816] shadow-[8px_16px_26px_rgba(24,18,10,0.42)] transition hover:scale-105 hover:border-amber-400/80 hover:shadow-[0_0_26px_rgba(245,196,81,0.45)]"
              title="Batman — click to play Gotham Night Flight"
            >
              <svg
                width="66"
                height="36"
                viewBox="0 0 200 110"
                fill="currentColor"
                className="text-zinc-100 transition hover:text-amber-300"
              >
                <path d="M100 22 C96 22 93 15 90 12 C88 20 84 26 76 28 C61 32 45 22 30 10 C34 26 24 41 6 46 C26 52 38 66 36 86 C52 72 72 70 86 80 C93 85 97 92 100 100 C103 92 107 85 114 80 C128 70 148 72 164 86 C162 66 174 52 194 46 C176 41 166 26 170 10 C155 22 139 32 124 28 C116 26 112 20 110 12 C107 15 104 22 100 22 Z" />
              </svg>
            </button>

            {/* 10. Bottom-Right Corner: Black Pen + Yellow Pencil + Paperclip */}
            <div
              style={{ transform: "rotate(26deg)" }}
              className="absolute bottom-[7%] right-[11%] h-36 w-2 rounded-full bg-gradient-to-b from-zinc-500 via-zinc-800 to-zinc-950 shadow-[6px_12px_16px_rgba(24,18,10,0.4)]"
            />
            <div
              style={{ transform: "rotate(-78deg)" }}
              className="absolute bottom-[3%] right-[4%] flex h-32 w-2 flex-col overflow-hidden rounded-full shadow-[6px_12px_16px_rgba(24,18,10,0.36)]"
            >
              <div className="h-3 bg-rose-400" />
              <div className="h-1.5 bg-zinc-400" />
              <div className="flex-1 bg-amber-400" />
              <div className="h-3 bg-[#e6c79c]" />
            </div>
            <div className="absolute right-[16%] top-[39%]">
              <PaperclipProp rotate={34} />
            </div>
          </div>

          {/* CENTER OF CREAM DESK: Larger Revolving & Cycling SD Dark Cartridge */}
          <div ref={cardAnchorRef} className="relative z-30">
            <RevolvingDsCard
              onInsertCard={handleInsertCard}
              isInserting={Boolean(insertingCard)}
              isInserted={Boolean(insertedCard)}
              insertVector={insertVector}
            />
          </div>
        </div>

        {/* Mobile Compact Props Strip (visible < lg) */}
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-2 pb-1 lg:hidden">
          <button
            type="button"
            onClick={() => {
              sound.playCardFlip();
              setBookOpen((o) => !o);
            }}
            className="rounded-lg border border-black/15 bg-white/85 px-2.5 py-1.5 text-xs font-medium text-slate-900 shadow"
          >
            📖 Field Notes
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playCardFlip();
              setBooksOpen(true);
            }}
            className="rounded-lg border border-black/15 bg-white/85 px-2.5 py-1.5 text-xs font-medium text-slate-900 shadow"
          >
            📚 Books &amp; Blog
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick(860);
              setWatchDigital((d) => !d);
            }}
            className="rounded-lg border border-black/15 bg-white/85 px-2.5 py-1.5 text-xs font-medium text-slate-900 shadow"
          >
            {watchDigital ? "⌚ Digital On" : "⌚ Watch"}
          </button>
          <button
            type="button"
            onClick={toggleMusic}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium shadow ${
              musicPlaying
                ? "border-teal-600 bg-teal-950 text-teal-200"
                : "border-black/15 bg-white/85 text-slate-900"
            }`}
          >
            {musicPlaying ? "♪ Devil Doesn't Bargain" : "🎧 Music"}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playCoffeeClink();
              setSteamBoost((b) => b + 1);
              setCoffeeProfiles((p) => !p);
            }}
            className="rounded-lg border border-black/15 bg-white/85 px-2.5 py-1.5 text-xs font-medium text-slate-900 shadow"
          >
            {coffeeProfiles ? "☕ Hide Socials" : "☕ Socials"}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playBatSignalHum();
              setBatGameOpen(true);
            }}
            className="rounded-lg border border-black/15 bg-[#141816] px-2.5 py-1.5 text-xs font-medium text-amber-200 shadow"
          >
            🦇 Bat Game
          </button>
        </div>

        {coffeeProfiles && (
          <div className="mt-3 flex justify-center lg:hidden">
            <CoffeeSocialCard
              onClose={() => {
                sound.playClick(620);
                setCoffeeProfiles(false);
              }}
            />
          </div>
        )}
      </div>

      {/* Bottom Floor Bar: Notebook Prompt + Music Pill + Room Return */}
      <div className="relative z-20 mt-3 flex flex-wrap items-center justify-center gap-3">
        {insertingCard ? (
          <div className="rounded-full border border-teal-400/40 bg-black/80 px-4 py-1 text-center font-mono-code text-[11px] text-teal-300">
            INSERTING {insertingCard.title.toUpperCase()} INTO COMPUTER...
          </div>
        ) : musicPlaying ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-black/80 px-4 py-1 font-mono-code text-[11px] text-teal-200">
            <span>♪ Devil Doesn&apos;t Bargain — Alec Benjamin</span>
          </div>
        ) : (
          <div className="font-mono-code text-[10px] tracking-widest text-[#768171]">
            DESK VIEW · CLICK SD CARD FOR COMPUTER OR NOTEBOOK TO READ
          </div>
        )}
        {onReturnToRoom && (
          <button
            type="button"
            onClick={onReturnToRoom}
            className="cursor-pointer rounded-full border border-[#3D5248] bg-black/60 px-3 py-1 font-mono-code text-[10px] text-[#a7ad9a] transition hover:border-teal-300/45 hover:text-white"
          >
            ↑ Room View
          </button>
        )}
      </div>

      {/* OPEN NOTEBOOK OVERLAY: 3D Book Cover Opens -> Wide Two-Page Spread */}
      <AnimatePresence>
        {bookOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            onClick={() => setBookOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2.5 backdrop-blur-sm [perspective:1800px] sm:p-6"
          >
            {/* Hardbound Open Book Container (Wide 2-Page Spread) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 34 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.82, y: 24 }}
              transition={{ type: "spring", stiffness: 210, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              style={{ transformStyle: "preserve-3d" }}
              className="relative flex h-[86vh] max-h-[680px] w-[95vw] max-w-5xl flex-col rounded-xl border-[5px] border-[#19221d] bg-[#19221d] shadow-[0_34px_90px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.08)]"
            >
              {/* Bookmark Ribbon sticking out bottom right */}
              <div className="pointer-events-none absolute -bottom-5 right-12 z-0 h-7 w-4 rounded-b-sm bg-amber-300 shadow-lg" />

              {/* Top Book Binding Header */}
              <div className="relative z-20 flex items-center justify-between border-b border-white/10 bg-[#131b17] px-4 py-2.5 text-[#EFF0E4] sm:px-6">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-teal-300" />
                  <span className="font-mono-code text-xs font-bold tracking-wider">
                    FIELD NOTES · {PROFILE.name.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden font-mono-code text-[10px] text-[#a7ad9a] sm:inline">
                    ABOUT · PUBLICATIONS · PROJECTS · AWARDS
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playCardFlip();
                      setBookOpen(false);
                    }}
                    className="cursor-pointer rounded-md border border-white/15 bg-white/10 p-1 text-[#EFF0E4] transition hover:bg-teal-300 hover:text-[#0b1411]"
                    title="Close notebook (Esc)"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Open Two-Page Spread */}
              <div className="relative flex flex-1 flex-col overflow-hidden rounded-b-lg bg-[#fbf8f1] text-[#1d1a24] shadow-[inset_0_2px_10px_rgba(24,18,10,0.12)] md:grid md:grid-cols-2">
                {/* 3D Animated Front Cover Flap that swings open from center spine (desktop) */}
                <motion.div
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{ rotateY: -178, opacity: 0 }}
                  transition={{
                    rotateY: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.18, delay: 0.48 },
                  }}
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-1/2 flex-col justify-between rounded-r-lg border-l-2 border-black/40 bg-gradient-to-br from-[#232f28] via-[#17201b] to-[#0d1410] p-8 text-left shadow-2xl md:flex"
                >
                  <BookOpen className="h-7 w-7 text-teal-300" />
                  <div>
                    <div className="text-3xl font-extrabold tracking-tight text-zinc-100">
                      Field Notes
                    </div>
                    <p className="mt-2 text-base text-amber-200/85">
                      Research, papers &amp; milestones.
                    </p>
                    <div className="mt-4 font-mono-code text-xs text-teal-300/85">
                      {PROFILE.name}
                    </div>
                  </div>
                </motion.div>

                {/* Mobile Cover Flip Banner */}
                <motion.div
                  initial={{ rotateX: 0, opacity: 1 }}
                  animate={{ rotateX: -90, opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  style={{ transformOrigin: "top center" }}
                  className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between bg-gradient-to-br from-[#232f28] to-[#0d1410] p-6 text-zinc-100 md:hidden"
                >
                  <BookOpen className="h-6 w-6 text-teal-300" />
                  <div>
                    <div className="text-2xl font-extrabold">Field Notes</div>
                    <p className="mt-1 text-sm text-amber-200/85">
                      Opening notebook...
                    </p>
                  </div>
                </motion.div>

                {/* Center Spine Shadow Gutter (Desktop 2-page crease) */}
                <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-8 -translate-x-1/2 md:flex">
                  <div className="h-full w-1/2 bg-gradient-to-r from-transparent to-black/15" />
                  <div className="h-full w-px bg-[#1d1a24]/25" />
                  <div className="h-full w-1/2 bg-gradient-to-l from-transparent to-black/12" />
                </div>

                {/* LEFT PAGE: 01 · About Me -> 02 · Publications */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.28 }}
                  className="screen-scroll flex-1 space-y-6 overflow-y-auto border-b border-[#1d1a24]/15 bg-[#faf4e8] p-6 sm:p-8 md:border-b-0 md:pr-10"
                >
                  <div className="flex items-center justify-between border-b border-[#256d5e]/20 pb-2 font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#256d5e]">
                    <span>Page 01</span>
                    <span>Profile &amp; Publications</span>
                  </div>

                  {/* 1. ABOUT ME */}
                  <section className="space-y-2.5 border-b border-[#1d1a24]/15 pb-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="inline-block rounded bg-[#dfeee8] px-2 py-0.5 font-mono-code text-xs font-extrabold uppercase tracking-wider text-[#194c41]">
                        1. About Me
                      </h2>
                      <a
                        href={PROFILE.links.resumePdf}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-[#194c41]/35 bg-[#eef7f4] px-2.5 py-0.5 text-[11px] font-bold text-[#194c41] transition hover:border-[#194c41] hover:bg-[#194c41] hover:text-[#fbf8f1]"
                      >
                        <Download className="h-3 w-3" />
                        Portfolio CV ↗
                      </a>
                    </div>
                    <div className="border-l-[3px] border-[#256d5e]/55 pl-3">
                      <div className="text-xl font-extrabold tracking-tight text-[#1d1a24]">
                        {PROFILE.name}
                      </div>
                      <div className="text-xs font-semibold text-[#1d1a24]/70">
                        {PROFILE.role} · {PROFILE.university} · CGPA{" "}
                        {PROFILE.cgpa}
                      </div>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[#1d1a24]/85">
                      Undergraduate AI researcher collaborating with Dubai Future
                      Foundation and the University of Birmingham Dubai on
                      multilingual medical SLMs and calibrated decision models.
                    </p>
                    <p className="inline-block rounded-md border border-[#e2c675] bg-[#fdf2cc] px-2.5 py-1 text-xs font-semibold text-[#5a4208]">
                      Currently: Learning inference &amp; working on a new
                      research paper.
                    </p>
                  </section>

                  {/* 2. PUBLICATIONS */}
                  <section className="space-y-3">
                    <h2 className="inline-block rounded bg-[#dceefa] px-2 py-0.5 font-mono-code text-xs font-extrabold uppercase tracking-wider text-[#174a6b]">
                      2. Publications ({PUBLICATIONS.length})
                    </h2>
                    <div className="divide-y divide-[#1d1a24]/12">
                      {PUBLICATIONS.map((pub, idx) => (
                        <div key={pub.id} className="py-3 first:pt-0 last:pb-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded bg-[#e6f3fb] px-1.5 py-0.5 font-mono-code text-[10.5px] font-bold text-[#1a5276]">
                              {idx + 1}. {pub.venue} · {pub.year}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                                pub.status === "Accepted"
                                  ? "bg-[#e3f3ea] text-[#1b5e3b]"
                                  : "bg-[#fbedcf] text-[#7a500d]"
                              }`}
                            >
                              {pub.status}
                            </span>
                          </div>
                          <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#1d1a24]">
                            {pub.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#1d1a24]/70">
                            {pub.authors}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </motion.div>

                {/* RIGHT PAGE: 03 · Projects -> 04 · Awards */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.36 }}
                  className="screen-scroll flex-1 space-y-6 overflow-y-auto bg-[#faf4e8] p-6 sm:p-8 md:pl-10"
                >
                  <div className="flex items-center justify-between border-b border-[#8a5b14]/20 pb-2 font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#8a5b14]">
                    <span>Page 02</span>
                    <span>Projects &amp; Awards</span>
                  </div>

                  {/* 3. PROJECTS */}
                  <section className="space-y-3 border-b border-[#1d1a24]/15 pb-5">
                    <h2 className="inline-block rounded bg-[#fbecc7] px-2 py-0.5 font-mono-code text-xs font-extrabold uppercase tracking-wider text-[#6e460c]">
                      3. Projects ({PROJECTS.length})
                    </h2>
                    <div className="divide-y divide-[#1d1a24]/12">
                      {PROJECTS.map((proj, idx) => (
                        <div
                          key={proj.id}
                          className="py-3 first:pt-0 last:pb-0"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="text-sm font-extrabold text-[#1d1a24]">
                                {idx + 1}. {proj.title}
                              </span>
                              <span className="rounded bg-[#fdf3d7] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-[#70490f]">
                                {proj.badge}
                              </span>
                            </div>
                            <a
                              href={proj.links[0].url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold text-[#1f5c52] underline underline-offset-2 hover:text-[#143d36]"
                            >
                              GitHub
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </div>
                          <p className="mt-1 text-xs leading-snug text-[#1d1a24]/75">
                            {proj.subtitle}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 4. AWARDS */}
                  <section className="space-y-3">
                    <h2 className="inline-flex items-center gap-1.5 rounded bg-[#f8dde7] px-2 py-0.5 font-mono-code text-xs font-extrabold uppercase tracking-wider text-[#722241]">
                      <Award className="h-3.5 w-3.5" />
                      <span>4. Awards ({AWARDS.length})</span>
                    </h2>
                    <div className="divide-y divide-[#1d1a24]/12">
                      {AWARDS.map((a, idx) => (
                        <div
                          key={a.title}
                          className="py-3 first:pt-0 last:pb-0"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-bold text-[#1d1a24]">
                              {idx + 1}. {a.title}
                            </h3>
                            <span className="rounded bg-[#fae7ee] px-1.5 py-0.5 font-mono-code text-[10.5px] font-bold text-[#722241]">
                              {a.year}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-snug text-[#1d1a24]/75">
                            {a.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BATMAN FLYING GAME OVERLAY */}
      <AnimatePresence>
        {batGameOpen && (
          <BatFlyGame onClose={() => setBatGameOpen(false)} />
        )}
      </AnimatePresence>

      {/* BOOKS READ & BLOG OVERLAY */}
      <AnimatePresence>
        {booksOpen && (
          <BooksBlogModal onClose={() => setBooksOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
