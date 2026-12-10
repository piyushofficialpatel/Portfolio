"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  Cpu,
  Download,
  Mail,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  AWARDS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  type ProjectItem,
} from "@/data/portfolio";
import { sound } from "@/lib/sound";
import type { DsCartridgeEntry } from "./RevolvingDsCard";

type CrtTab =
  | "about"
  | "publications"
  | "projects"
  | "awards"
  | "experience"
  | "contact";

const TAB_CONFIG: {
  id: CrtTab;
  label: string;
  color: string;
  Icon: typeof User;
}[] = [
  { id: "about", label: "About", color: "#f1e9dc", Icon: User },
  { id: "publications", label: "Publications", color: "#79bff0", Icon: BookOpen },
  { id: "projects", label: "Projects", color: "#f2b544", Icon: Cpu },
  { id: "awards", label: "Awards", color: "#ec8fb2", Icon: Award },
  { id: "experience", label: "Experience", color: "#c3b1f0", Icon: Briefcase },
  { id: "contact", label: "Contact", color: "#f6a77a", Icon: Mail },
];

const SHORT_PUB_SUMMARIES: Record<string, string> = {
  "medaid-1":
    "Multilingual multi-turn medical dialogue benchmark and fine-tuned SLMs for preliminary healthcare triage.",
  indicmed:
    "Parallel clinical dialogue corpus across English and 9 Indic languages spanning 12 disease categories.",
  "medaid-2":
    "Expanded multilingual clinical dialogue benchmark with GRPO-aligned lightweight medical reasoning.",
};

const SHORT_PROJECT_BLURBS: Record<string, string> = {
  "qwen-jev":
    "477.89M-parameter calibrated decision model trained with SFT + RLCB.",
  kamal:
    "Multilingual symptom-assistance app selected Top 100 globally in Dubai.",
  medaidlm:
    "Quantized multilingual medical SLMs via LoRA SFT + GRPO for low-compute edge use.",
  indicmeddialog:
    "Parallel multi-turn clinical dialogue dataset across English + 9 Indic languages.",
};

function getTabForCard(card: DsCartridgeEntry | null): CrtTab {
  if (card?.kind === "PUBLICATION") return "publications";
  if (card?.kind === "PROJECT") return "projects";
  if (card?.kind === "AWARDS") return "awards";
  return "about";
}

function highlightSelf(authors: string) {
  const parts = authors.split(/(Piyush Patel)/g);
  return parts.map((part, idx) =>
    part === "Piyush Patel" ? (
      <strong
        key={idx}
        className="font-extrabold underline decoration-[#1d1a24]/35 underline-offset-2"
      >
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export function CrtComputerView({
  card,
  onEject,
}: {
  card: DsCartridgeEntry | null;
  onEject: () => void;
}) {
  const [tab, setTab] = useState<CrtTab>(() => getTabForCard(card));
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    () =>
      card?.kind === "PROJECT"
        ? PROJECTS.find((p) => p.id === card.id) ?? null
        : null
  );
  const [booting, setBooting] = useState(true);
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(() => sound.isMuted());

  useEffect(() => {
    if (!card) return;
    const frameId = requestAnimationFrame(() => {
      setTab(getTabForCard(card));
      setSelectedProject(
        card.kind === "PROJECT"
          ? PROJECTS.find((p) => p.id === card.id) ?? null
          : null
      );
      setBooting(true);
    });
    sound.playBootChime();
    const timer = setTimeout(() => {
      setBooting(false);
    }, 420);
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer);
    };
  }, [card]);

  if (!card) return null;

  const activeTabMeta =
    TAB_CONFIG.find((t) => t.id === tab) ?? TAB_CONFIG[0];
  const screenBg = activeTabMeta.color;

  const handleCopyEmail = () => {
    sound.playClick(660);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060B0A]/90 p-2.5 backdrop-blur-md sm:p-5"
    >
      {/* Dark Emerald Room Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 56% at 50% 44%, rgba(45, 212, 191, 0.1) 0%, rgba(24, 39, 32, 0.42) 45%, rgba(6, 11, 10, 0.96) 100%)",
        }}
      />

      {/* RETRO BEIGE WORKSTATION CRT MONITOR + STAND */}
      <motion.div
        initial={{ scale: 0.44, y: 38, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.48, y: 28, opacity: 0 }}
        transition={{ type: "spring", stiffness: 185, damping: 22, mass: 0.9 }}
        className="relative z-10 flex h-[92vh] max-h-[760px] w-full max-w-5xl flex-col items-center"
      >
        {/* MONITOR CHASSIS */}
        <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col rounded-[22px] border border-[#6e7063]/65 bg-gradient-to-b from-[#9c9d8f] via-[#7f8075] to-[#5d5f56] p-2.5 shadow-[0_26px_70px_rgba(0,0,0,0.88),inset_0_2px_1px_rgba(239,240,228,0.35)] sm:rounded-[28px] sm:p-4">
        {/* Top Monitor Chassis Detail */}
        <div className="mb-1.5 flex items-center justify-between px-2 sm:mb-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="text-xs font-extrabold tracking-tight text-[#1f2320] sm:text-sm">
              {PROFILE.name}
            </span>
          </div>
          <span className="font-mono-code text-[9.5px] font-semibold tracking-[0.16em] text-[#2a2f2b]">
            {card.serial}
          </span>
        </div>

        {/* INNER DARK BEZEL + CRISP WARM PAPER/PASTEL SCREEN */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-[14px] bg-[#232028] p-2 shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] sm:rounded-[16px] sm:p-3">
          <div
            className="relative flex flex-1 flex-col overflow-hidden rounded-[8px] border-2 border-[#1d1a24] text-[#1d1a24] transition-colors duration-200"
            style={{
              backgroundColor: screenBg,
              boxShadow: "inset 0 2px 12px rgba(29,26,36,0.12)",
            }}
          >
            <AnimatePresence mode="wait">
              {booting ? (
                <motion.div
                  key="crt-boot"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  onClick={() => setBooting(false)}
                  className="flex flex-1 cursor-pointer flex-col items-center justify-center p-6 text-center text-[#1d1a24]"
                >
                  <div className="font-mono-code text-[11px] font-bold uppercase tracking-widest opacity-70">
                    LOADING {card.serial}
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {card.title}
                  </div>
                  <div className="mt-4 h-1.5 w-36 overflow-hidden rounded-full bg-[#1d1a24]/20">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.38, ease: "easeOut" }}
                      className="h-full bg-[#1d1a24]"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="crt-os"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-1 flex-col overflow-hidden"
                >
                  {/* Clean Single-Row Tab Bar */}
                  <div className="flex flex-wrap items-center gap-1.5 border-b-2 border-[#1d1a24]/15 bg-[#fbf8f1]/55 px-3.5 py-2.5 sm:px-5">
                    {TAB_CONFIG.map(({ id, label, Icon }) => {
                      const active = tab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            sound.playClick(640);
                            setTab(id);
                            if (id !== "projects") {
                              setSelectedProject(null);
                            }
                          }}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 text-xs font-bold transition ${
                            active
                              ? "bg-[#1d1a24] text-[#fbf8f1] shadow-[2px_2px_0_rgba(29,26,36,0.3)]"
                              : "border border-[#1d1a24]/20 bg-[#fbf8f1]/70 text-[#1d1a24] hover:bg-[#fbf8f1]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Scrollable Editorial Screen Body */}
                  <div className="screen-scroll flex-1 overflow-y-auto p-5 sm:p-7">
                    {tab === "about" && (
                      <div className="mx-auto max-w-2xl space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1d1a24]/15 pb-4">
                          <div>
                            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                              {PROFILE.name}
                            </h2>
                            <p className="mt-0.5 text-sm font-semibold text-[#1d1a24]/75">
                              {PROFILE.role} · MMMUT (CGPA {PROFILE.cgpa})
                            </p>
                          </div>
                          <a
                            href={PROFILE.links.resumePdf}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded border-2 border-[#1d1a24] bg-[#fbf8f1] px-3 py-1.5 text-xs font-extrabold shadow-[3px_3px_0_#1d1a24] transition hover:-translate-y-0.5"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Portfolio CV ↗
                          </a>
                        </div>

                        <div className="space-y-3 text-[15px] leading-relaxed text-[#1d1a24]/90">
                          <p>
                            Undergraduate AI researcher collaborating with{" "}
                            <span className="font-bold">
                              Dubai Future Foundation
                            </span>{" "}
                            and{" "}
                            <span className="font-bold">
                              University of Birmingham Dubai
                            </span>{" "}
                            on multilingual medical SLMs and calibrated decision
                            models.
                          </p>
                          <p>
                            Selected{" "}
                            <span className="font-bold">
                              Top 100 globally
                            </span>{" "}
                            in Prototypes for Humanity, with two papers accepted
                            at <span className="font-bold">ACL 2026</span>.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
                          <button
                            type="button"
                            onClick={() => {
                              sound.playClick(640);
                              setTab("publications");
                            }}
                            className="flex cursor-pointer items-center justify-between rounded border-2 border-[#1d1a24] bg-[#79bff0] px-3.5 py-2.5 text-left text-xs font-extrabold shadow-[3px_3px_0_#1d1a24] transition hover:-translate-y-0.5"
                          >
                            <span>Publications ({PUBLICATIONS.length})</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              sound.playClick(640);
                              setTab("projects");
                            }}
                            className="flex cursor-pointer items-center justify-between rounded border-2 border-[#1d1a24] bg-[#f2b544] px-3.5 py-2.5 text-left text-xs font-extrabold shadow-[3px_3px_0_#1d1a24] transition hover:-translate-y-0.5"
                          >
                            <span>Projects ({PROJECTS.length})</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              sound.playClick(640);
                              setTab("awards");
                            }}
                            className="flex cursor-pointer items-center justify-between rounded border-2 border-[#1d1a24] bg-[#ec8fb2] px-3.5 py-2.5 text-left text-xs font-extrabold shadow-[3px_3px_0_#1d1a24] transition hover:-translate-y-0.5"
                          >
                            <span>Awards ({AWARDS.length})</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {tab === "publications" && (
                      <div className="mx-auto max-w-2xl space-y-3.5">
                        <div className="flex items-baseline justify-between border-b-2 border-[#1d1a24]/15 pb-2.5">
                          <h2 className="text-2xl font-extrabold tracking-tight">
                            Publications
                          </h2>
                          <span className="bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#79bff0]">
                            {PUBLICATIONS.length} PAPERS
                          </span>
                        </div>

                        {PUBLICATIONS.map((pub) => {
                          const isMounted =
                            card.kind === "PUBLICATION" && card.id === pub.id;
                          return (
                            <article
                              key={pub.id}
                              className="rounded-md border-2 border-[#1d1a24] bg-[#fbf8f1]/90 p-4 shadow-[3px_3px_0_#1d1a24]"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#79bff0]">
                                  {pub.venue}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {isMounted && (
                                    <span className="rounded border border-[#1d1a24] bg-[#ffb454] px-1.5 py-0.5 font-mono-code text-[10px] font-extrabold">
                                      LOADED
                                    </span>
                                  )}
                                  <span className="rounded border border-[#1d1a24]/30 px-2 py-0.5 text-[11px] font-bold">
                                    {pub.status}
                                  </span>
                                </div>
                              </div>

                              <h3 className="mt-2 text-[15px] font-extrabold leading-snug">
                                {pub.title}
                              </h3>
                              <p className="mt-1 text-xs text-[#1d1a24]/75">
                                {highlightSelf(pub.authors)}
                              </p>
                              <p className="mt-1.5 text-[13px] leading-snug text-[#1d1a24]/90">
                                {SHORT_PUB_SUMMARIES[pub.id] ?? pub.summary}
                              </p>
                            </article>
                          );
                        })}
                      </div>
                    )}

                    {tab === "projects" && (
                      <div className="mx-auto max-w-2xl space-y-3.5">
                        {selectedProject ? (
                          <div className="space-y-3.5">
                            <button
                              type="button"
                              onClick={() => {
                                sound.playClick(540);
                                setSelectedProject(null);
                              }}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#1d1a24]/25 bg-[#fbf8f1]/80 px-2.5 py-1 text-xs font-bold transition hover:bg-[#fbf8f1]"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" />
                              All projects
                            </button>

                            <div className="rounded-md border-2 border-[#1d1a24] bg-[#fbf8f1]/90 p-5 shadow-[3px_3px_0_#1d1a24]">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#f2b544]">
                                  {selectedProject.badge}
                                </span>
                                <span className="text-xs font-bold text-[#1d1a24]/70">
                                  {selectedProject.category}
                                </span>
                              </div>

                              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight">
                                {selectedProject.title}
                              </h2>
                              <p className="mt-0.5 text-sm font-semibold text-[#1d1a24]/80">
                                {selectedProject.subtitle}
                              </p>

                              <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {selectedProject.metrics.map((m) => (
                                  <div
                                    key={m.label}
                                    className="rounded border-2 border-[#1d1a24] bg-[#f2b544]/25 px-3 py-1.5"
                                  >
                                    <div className="font-mono-code text-[10px] font-bold uppercase text-[#1d1a24]/70">
                                      {m.label}
                                    </div>
                                    <div className="text-sm font-extrabold">
                                      {m.value}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <ul className="mt-3.5 space-y-1.5 text-[13px] leading-snug text-[#1d1a24]/90">
                                {selectedProject.highlights
                                  .slice(0, 3)
                                  .map((h) => (
                                    <li
                                      key={h}
                                      className="flex items-start gap-2"
                                    >
                                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#1d1a24]" />
                                      <span>{h}</span>
                                    </li>
                                  ))}
                              </ul>

                              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#1d1a24]/15 pt-3">
                                <span className="font-mono-code text-xs font-semibold text-[#1d1a24]/75">
                                  {selectedProject.tech.slice(0, 4).join(" · ")}
                                </span>
                                {selectedProject.links.map((link) => (
                                  <a
                                    key={link.label}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded border-2 border-[#1d1a24] bg-[#1d1a24] px-3 py-1 text-xs font-bold text-[#f2b544] transition hover:opacity-90"
                                  >
                                    {link.label}
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-baseline justify-between border-b-2 border-[#1d1a24]/15 pb-2.5">
                              <h2 className="text-2xl font-extrabold tracking-tight">
                                Projects
                              </h2>
                              <span className="bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#f2b544]">
                                {PROJECTS.length} BUILT
                              </span>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {PROJECTS.map((proj) => (
                                <button
                                  key={proj.id}
                                  type="button"
                                  onClick={() => {
                                    sound.playClick(620);
                                    setSelectedProject(proj);
                                  }}
                                  className="flex cursor-pointer flex-col justify-between rounded-md border-2 border-[#1d1a24] bg-[#fbf8f1]/90 p-4 text-left shadow-[3px_3px_0_#1d1a24] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fbf8f1]"
                                >
                                  <div>
                                    <span className="inline-block bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#f2b544]">
                                      {proj.badge}
                                    </span>
                                    <h3 className="mt-2 text-base font-extrabold">
                                      {proj.title}
                                    </h3>
                                    <p className="mt-1 text-xs leading-snug text-[#1d1a24]/85">
                                      {SHORT_PROJECT_BLURBS[proj.id] ??
                                        proj.subtitle}
                                    </p>
                                  </div>
                                  <div className="mt-3 flex items-center justify-between border-t border-[#1d1a24]/15 pt-2 text-[11px] font-extrabold">
                                    <span>View details</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </div>
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    {tab === "awards" && (
                      <div className="mx-auto max-w-2xl space-y-3.5">
                        <div className="flex items-baseline justify-between border-b-2 border-[#1d1a24]/15 pb-2.5">
                          <h2 className="text-2xl font-extrabold tracking-tight">
                            Awards
                          </h2>
                          <span className="bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#ec8fb2]">
                            {AWARDS.length} HONORS
                          </span>
                        </div>

                        <div className="space-y-3">
                          {AWARDS.map((a) => (
                            <article
                              key={a.title}
                              className="rounded-md border-2 border-[#1d1a24] bg-[#fbf8f1]/90 p-4 shadow-[3px_3px_0_#1d1a24]"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#ec8fb2]">
                                  <Award className="h-3 w-3" />
                                  {a.year}
                                </span>
                              </div>
                              <h3 className="mt-2 text-base font-extrabold">
                                {a.title}
                              </h3>
                              <p className="mt-1 text-[13px] leading-snug text-[#1d1a24]/85">
                                {a.detail}
                              </p>
                            </article>
                          ))}
                        </div>
                      </div>
                    )}

                    {tab === "experience" && (
                      <div className="mx-auto max-w-2xl space-y-3.5">
                        <div className="flex items-baseline justify-between border-b-2 border-[#1d1a24]/15 pb-2.5">
                          <h2 className="text-2xl font-extrabold tracking-tight">
                            Experience
                          </h2>
                          <span className="bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#c3b1f0]">
                            TIMELINE
                          </span>
                        </div>

                        {EXPERIENCE.map((exp) => (
                          <article
                            key={exp.id}
                            className="rounded-md border-2 border-[#1d1a24] bg-[#fbf8f1]/90 p-4 shadow-[3px_3px_0_#1d1a24]"
                          >
                            <span className="inline-block bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[10.5px] font-bold text-[#c3b1f0]">
                              {exp.period}
                            </span>
                            <h3 className="mt-2 text-[15px] font-extrabold">
                              {exp.role} · {exp.org}
                            </h3>
                            <p className="mt-1 text-[13px] leading-snug text-[#1d1a24]/85">
                              {exp.impact}
                            </p>
                          </article>
                        ))}

                        <article className="rounded-md border-2 border-[#1d1a24] bg-[#fbf8f1]/90 p-4 shadow-[3px_3px_0_#1d1a24]">
                          <span className="inline-block bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[10.5px] font-bold text-[#c3b1f0]">
                            Aug 2025 – Aug 2029
                          </span>
                          <h3 className="mt-2 text-[15px] font-extrabold">
                            {PROFILE.degree}
                          </h3>
                          <p className="mt-1 text-[13px] text-[#1d1a24]/85">
                            {PROFILE.university} · CGPA {PROFILE.cgpa}
                          </p>
                        </article>
                      </div>
                    )}

                    {tab === "contact" && (
                      <div className="mx-auto flex max-w-xl flex-col gap-4">
                        <div className="flex items-baseline justify-between border-b-2 border-[#1d1a24]/15 pb-2.5">
                          <h2 className="text-3xl font-extrabold tracking-tight">
                            Say hello
                          </h2>
                          <span className="bg-[#1d1a24] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#f6a77a]">
                            CONTACT
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3 border-[3px] border-[#1d1a24] bg-[#fbf8f1] p-4 shadow-[4px_4px_0_#1d1a24]">
                          <a
                            href={PROFILE.links.email}
                            className="min-w-0 flex-1 no-underline"
                          >
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#1d1a24]/70">
                              Email
                            </div>
                            <div className="mt-0.5 truncate text-base font-extrabold text-[#1d1a24]">
                              {PROFILE.email}
                            </div>
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded border-2 border-[#1d1a24] px-3 py-1.5 text-xs font-bold transition hover:bg-[#1d1a24] hover:text-[#fbf8f1]"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <a
                            href={PROFILE.links.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between rounded border-2 border-[#1d1a24] bg-[#fbf8f1]/85 px-3.5 py-2.5 text-sm font-bold shadow-[2px_2px_0_#1d1a24] transition hover:-translate-y-0.5"
                          >
                            <span>LinkedIn</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                          <a
                            href={PROFILE.links.github}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between rounded border-2 border-[#1d1a24] bg-[#fbf8f1]/85 px-3.5 py-2.5 text-sm font-bold shadow-[2px_2px_0_#1d1a24] transition hover:-translate-y-0.5"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>

                        <div className="pt-1">
                          <a
                            href={PROFILE.links.resumePdf}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded border-2 border-[#1d1a24] bg-[#1d1a24] px-4 py-2 text-xs font-extrabold text-[#f6a77a] shadow-[3px_3px_0_rgba(29,26,36,0.35)] transition hover:opacity-90"
                          >
                            <Download className="h-4 w-4" />
                            View Portfolio CV ↗
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM MONITOR HARDWARE BEZEL: SD Card Slot + Eject + Power LED */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1.5 sm:mt-2.5 sm:px-3">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-md border border-[#2a312d] bg-[#141f1a] px-2.5 py-1 shadow-inner">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf]" />
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-6 rounded-[2px] border border-[#1d1a24]"
                  style={{ backgroundColor: screenBg }}
                />
                <span className="font-mono-code text-[9.5px] font-semibold tracking-wider text-[#EFF0E4]">
                  {card.headerLeft}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.playCardEject();
                onEject();
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-[#3d4a43] bg-[#1b221e] px-4 py-1.5 font-mono-code text-xs font-extrabold tracking-wider text-[#EFF0E4] shadow-[0_3px_6px_rgba(0,0,0,0.4)] transition hover:border-teal-300/80 hover:bg-[#232d28] active:translate-y-px sm:px-5 sm:py-2 sm:text-[13px]"
              title="Eject SD Card and return to desk (Esc)"
            >
              <span>⏏</span>
              <span>EJECT SD</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMuted(sound.toggleMute())}
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#3d4a43] bg-[#1b221e]/90 px-2 py-1 font-mono-code text-[9.5px] font-semibold text-[#EFF0E4] transition hover:border-teal-300/60"
              title={muted ? "Unmute sound" : "Mute sound"}
            >
              {muted ? (
                <VolumeX className="h-3 w-3 text-rose-300" />
              ) : (
                <Volume2 className="h-3 w-3 text-teal-300" />
              )}
              <span className="hidden sm:inline">{muted ? "MUTED" : "SFX"}</span>
            </button>

            <div className="flex items-center gap-1.5 font-mono-code text-[9px] font-bold text-[#1f2320]">
              <span>PWR</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </div>
          </div>
        </div>
        </div>

        {/* MONITOR SWIVEL NECK & DESK STAND */}
        <div className="relative z-0 flex shrink-0 flex-col items-center">
          {/* Recessed underside collar */}
          <div className="h-2 w-44 rounded-b-lg border-x border-b border-[#3a3d36] bg-gradient-to-b from-[#3f423b] to-[#2e312b] shadow-inner sm:w-56" />
          {/* Tilt/swivel pedestal neck */}
          <div
            className="relative h-5 w-36 border-x border-[#4c4f47] bg-gradient-to-b from-[#51544b] via-[#6e7064] to-[#5a5c52] shadow-[inset_0_3px_6px_rgba(0,0,0,0.45)] sm:h-7 sm:w-44"
            style={{
              clipPath: "polygon(6% 0%, 94% 0%, 100% 100%, 0% 100%)",
            }}
          >
            <div className="mx-auto mt-2 h-[2px] w-20 rounded-full bg-[#2b2e28]/55 sm:mt-2.5 sm:w-24" />
          </div>
          {/* Wide weighted CRT stand base */}
          <div className="relative flex flex-col items-center">
            <div
              className="h-4 w-72 rounded-t-[10px] border-x border-t border-[#8b8d80]/55 bg-gradient-to-b from-[#8b8c7f] via-[#707166] to-[#595b52] shadow-[0_6px_14px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(239,240,228,0.35)] sm:h-5 sm:w-96"
              style={{
                clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)",
              }}
            />
            <div className="h-2 w-72 rounded-b-[6px] border-x border-b border-[#2c2f2a] bg-gradient-to-b from-[#494b43] to-[#343630] shadow-[0_14px_26px_rgba(0,0,0,0.9)] sm:h-2.5 sm:w-96" />
            {/* Desk contact shadow */}
            <div
              className="pointer-events-none -mt-1 h-3 w-[340px] rounded-full blur-md sm:w-[460px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, transparent 75%)",
              }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
