"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BookMarked, BookOpen, FileText, X } from "lucide-react";
import { BLOG_POSTS, BOOKS_READ, type BlogPostItem } from "@/data/portfolio";
import { sound } from "@/lib/sound";

const BOOK_BADGE_COLORS = [
  "bg-[#fbecc7] text-[#6d450c]",
  "bg-[#dceefa] text-[#174a6b]",
  "bg-[#dfeee8] text-[#194c41]",
  "bg-[#f8dde7] text-[#722241]",
  "bg-[#ebe4fa] text-[#45277a]",
] as const;

const COVER_STYLES: Record<
  string,
  { bg: string; spine: string; tag: string; accent: string }
> = {
  "kite-runner": {
    bg: "from-[#285a84] via-[#3c7da8] to-[#d98a4e]",
    spine: "bg-[#1a3e5c]",
    tag: "KITE RUNNER",
    accent: "text-amber-100",
  },
  alchemist: {
    bg: "from-[#b8561e] via-[#d9822b] to-[#ecc66d]",
    spine: "bg-[#7c3510]",
    tag: "ALCHEMIST",
    accent: "text-amber-50",
  },
  "thousand-splendid-suns": {
    bg: "from-[#5e1d2e] via-[#9e3340] to-[#e08c45]",
    spine: "bg-[#3d111d]",
    tag: "SUNS",
    accent: "text-amber-100",
  },
  "annihilation-of-caste": {
    bg: "from-[#17284d] via-[#213a6e] to-[#2e5294]",
    spine: "bg-[#0e1a35]",
    tag: "EQUALITY",
    accent: "text-amber-200",
  },
  "crime-and-punishment": {
    bg: "from-[#1c1a22] via-[#3d2128] to-[#702932]",
    spine: "bg-[#100e14]",
    tag: "CLASSIC",
    accent: "text-rose-100",
  },
  "diary-of-a-young-girl": {
    bg: "from-[#8f2926] via-[#a93b32] to-[#75201d]",
    spine: "bg-[#5a1614]",
    tag: "DIARY",
    accent: "text-amber-50",
  },
  "and-the-mountains-echoed": {
    bg: "from-[#1f3b44] via-[#2f5d66] to-[#6e9896]",
    spine: "bg-[#12252b]",
    tag: "ECHOES",
    accent: "text-emerald-50",
  },
  "mans-search-for-meaning": {
    bg: "from-[#1f2937] via-[#3f4a5a] to-[#c7954a]",
    spine: "bg-[#111821]",
    tag: "MEANING",
    accent: "text-amber-100",
  },
  "the-blue-umbrella": {
    bg: "from-[#2d5347] via-[#457a67] to-[#7fb39c]",
    spine: "bg-[#1d3930]",
    tag: "UMBRELLA",
    accent: "text-sky-100",
  },
};

function BookCoverArtwork({ id }: { id: string }) {
  switch (id) {
    case "kite-runner":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <polygon points="27,10 36,18 27,29 18,18" fill="#f5c451" stroke="#fff7d6" strokeWidth="1" />
          <path d="M27 29 C23 36, 31 41, 24 49" fill="none" stroke="#fff7d6" strokeWidth="1.2" strokeDasharray="2 2" />
          <path d="M0 54 H48 V64 H0 Z" fill="#182734" opacity="0.85" />
          <rect x="6" y="47" width="11" height="7" fill="#182734" opacity="0.85" />
          <rect x="30" y="49" width="13" height="5" fill="#182734" opacity="0.85" />
        </svg>
      );
    case "alchemist":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="24" cy="21" r="9" fill="#fff1b8" opacity="0.92" />
          <path d="M24 8 V11 M24 31 V34 M11 21 H14 M34 21 H37" stroke="#fff1b8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M0 48 Q16 39 30 47 T48 45 V64 H0 Z" fill="#6b2e10" opacity="0.8" />
          <path d="M0 54 Q22 47 48 55 V64 H0 Z" fill="#461d09" opacity="0.9" />
        </svg>
      );
    case "thousand-splendid-suns":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="24" cy="27" r="10" fill="#ffd479" opacity="0.9" />
          <circle cx="24" cy="27" r="14" fill="none" stroke="#ffd479" strokeWidth="0.9" strokeDasharray="2 2" />
          <path d="M0 51 H12 L16 42 Q24 34 32 42 L36 51 H48 V64 H0 Z" fill="#2c0d16" opacity="0.9" />
        </svg>
      );
    case "annihilation-of-caste":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <line x1="24" y1="14" x2="24" y2="44" stroke="#f5c451" strokeWidth="2" strokeLinecap="round" />
          <line x1="12" y1="20" x2="36" y2="20" stroke="#f5c451" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10 28 Q14 34 18 28 Z M30 28 Q34 34 38 28 Z" fill="#f5c451" />
          <line x1="17" y1="45" x2="31" y2="45" stroke="#f5c451" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "crime-and-punishment":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="33" cy="17" r="5" fill="#f5d0a9" opacity="0.85" />
          <path d="M0 47 Q24 35 48 47" fill="none" stroke="#d9a074" strokeWidth="1.6" />
          <rect x="9" y="34" width="11" height="22" fill="#110e14" />
          <rect x="13" y="40" width="3" height="4" fill="#f4b959" />
        </svg>
      );
    case "diary-of-a-young-girl":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <line x1="14" y1="0" x2="14" y2="64" stroke="#2f5233" strokeWidth="2.5" opacity="0.45" />
          <line x1="32" y1="0" x2="32" y2="64" stroke="#f4e6c8" strokeWidth="1.5" opacity="0.45" />
          <line x1="0" y1="20" x2="48" y2="20" stroke="#f4e6c8" strokeWidth="1.5" opacity="0.45" />
          <line x1="0" y1="44" x2="48" y2="44" stroke="#2f5233" strokeWidth="2.5" opacity="0.45" />
          <rect x="11" y="15" width="26" height="16" rx="2" fill="#fbf3df" stroke="#5a1614" strokeWidth="1" />
          <line x1="16" y1="21" x2="32" y2="21" stroke="#5a1614" strokeWidth="1.4" />
          <line x1="18" y1="25" x2="30" y2="25" stroke="#8f2926" strokeWidth="1.1" />
        </svg>
      );
    case "and-the-mountains-echoed":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="34" cy="17" r="4.5" fill="#fef3c7" opacity="0.9" />
          <polygon points="0,52 16,28 31,52" fill="#183238" opacity="0.85" />
          <polygon points="15,54 32,24 48,54" fill="#0f2126" opacity="0.95" />
          <path d="M8 22 Q24 14 40 22" fill="none" stroke="#d1fae5" strokeWidth="1" opacity="0.45" />
        </svg>
      );
    case "mans-search-for-meaning":
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M12 40 A12 12 0 0 1 36 40 Z" fill="#fde68a" opacity="0.9" />
          <line x1="24" y1="12" x2="24" y2="24" stroke="#fde68a" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="13" y1="18" x2="18" y2="25" stroke="#fde68a" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="35" y1="18" x2="30" y2="25" stroke="#fde68a" strokeWidth="1.2" strokeLinecap="round" />
          <rect x="0" y="40" width="48" height="24" fill="#131922" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M10 31 A14 14 0 0 1 38 31 Q31 28 24 31 Q17 28 10 31 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
          <path d="M24 31 V44 Q24 47 21 47" fill="none" stroke="#fef3c7" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="13" y1="12" x2="12" y2="16" stroke="#e0f2fe" strokeWidth="1.1" strokeLinecap="round" />
          <line x1="34" y1="11" x2="33" y2="15" stroke="#e0f2fe" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M0 51 Q20 44 48 52 V64 H0 Z" fill="#1b352c" />
        </svg>
      );
  }
}

function BookCoverThumb({ id, title }: { id: string; title: string }) {
  const style = COVER_STYLES[id] ?? COVER_STYLES["kite-runner"];
  return (
    <div
      title={title}
      className={`relative h-[68px] w-[50px] shrink-0 overflow-hidden rounded-r-[5px] rounded-l-[2px] border border-[#1d1a24]/35 bg-gradient-to-b ${style.bg} shadow-[3px_4px_10px_rgba(24,18,10,0.28)]`}
    >
      <BookCoverArtwork id={id} />
      {/* Left spine groove */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-[6px] border-r border-white/15 ${style.spine}`}
      />
      {/* Right cream page-edge */}
      <div className="pointer-events-none absolute inset-y-[2px] right-0 w-[2px] bg-[#f4ebd8]/90" />
      {/* Tiny spine-adjacent cover title tag */}
      <div
        className={`pointer-events-none relative z-10 flex h-full flex-col justify-end pb-1.5 pl-2 pr-1 font-mono-code text-[6px] font-extrabold tracking-wider drop-shadow ${style.accent}`}
      >
        <span className="truncate">{style.tag}</span>
      </div>
    </div>
  );
}

export function BooksBlogModal({ onClose }: { onClose: () => void }) {
  const [selectedPost, setSelectedPost] = useState<BlogPostItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (selectedPost) {
          setSelectedPost(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, selectedPost]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onWheel={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2.5 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ type: "spring", stiffness: 230, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[84vh] max-h-[660px] w-[95vw] max-w-5xl flex-col overflow-hidden rounded-xl border-2 border-[#1d1a24] bg-[#faf4e8] text-[#1d1a24] shadow-[0_30px_80px_rgba(0,0,0,0.88)]"
      >
        {/* Top Bar (Navy Hardcover Spine Inspired) */}
        <div className="flex items-center justify-between border-b-2 border-[#1d1a24] bg-[#202d3d] px-5 py-3 text-[#fbf8f1]">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-amber-300" />
            <span className="font-mono-code text-xs font-extrabold uppercase tracking-wider">
              Reading Shelf &amp; Blog
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playCardFlip();
              onClose();
            }}
            className="cursor-pointer rounded-md border border-white/20 bg-white/10 p-1 text-[#fbf8f1] transition hover:bg-amber-300 hover:text-[#1d1a24]"
            title="Close (Esc)"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Two-Column Body: Left = Books Read, Right = Blog */}
        <div className="grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-2">
          {/* LEFT: BOOKS I HAVE READ */}
          <div className="screen-scroll overflow-y-auto border-b border-[#1d1a24]/15 bg-[#faf4e8] p-5 sm:p-7 md:border-b-0 md:border-r">
            <div className="flex items-center justify-between border-b border-[#8a5b14]/20 pb-2.5">
              <h2 className="inline-flex items-center gap-1.5 rounded bg-[#fbecc7] px-2 py-0.5 font-mono-code text-xs font-extrabold uppercase tracking-wider text-[#6e460c]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Books I Have Read ({BOOKS_READ.length})</span>
              </h2>
            </div>

            <div className="mt-3 divide-y divide-[#1d1a24]/12">
              {BOOKS_READ.map((book, idx) => (
                <article
                  key={book.id}
                  className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-1"
                >
                  <BookCoverThumb id={book.id} title={book.title} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-[#1d1a24]">
                        {idx + 1}. {book.title}
                      </h3>
                      <span
                        className={`rounded px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                          BOOK_BADGE_COLORS[idx % BOOK_BADGE_COLORS.length]
                        }`}
                      >
                        {book.category}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[#1d1a24]/65">
                      {book.author}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#1d1a24]/85">
                      {book.note}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT: BLOG SECTION */}
          <div className="screen-scroll overflow-y-auto bg-[#f3f5f1] p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#256d5e]/20 pb-2.5">
              <h2 className="inline-flex items-center gap-1.5 rounded bg-[#dfeee8] px-2 py-0.5 font-mono-code text-xs font-extrabold uppercase tracking-wider text-[#194c41]">
                <FileText className="h-3.5 w-3.5" />
                <span>Blog ({BLOG_POSTS.length})</span>
              </h2>
              {selectedPost && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick(540);
                    setSelectedPost(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#194c41] underline underline-offset-2"
                >
                  <ArrowLeft className="h-3 w-3" />
                  All posts
                </button>
              )}
            </div>

            {selectedPost ? (
              <article className="mt-4 space-y-3 rounded-lg border border-[#1d1a24]/15 bg-[#fbf9f4] p-4 shadow-[2px_2px_0_rgba(29,26,36,0.08)]">
                <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] font-semibold text-[#194c41]">
                  <span>{selectedPost.date}</span>
                  <span>·</span>
                  <span>{selectedPost.readTime}</span>
                </div>
                <h3 className="text-lg font-extrabold leading-snug text-[#1d1a24]">
                  {selectedPost.title}
                </h3>
                <div className="space-y-3 pt-1 text-[13.5px] leading-relaxed text-[#1d1a24]/85">
                  {selectedPost.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedPost.tags.map((tag, i) => (
                    <span
                      key={tag}
                      className={`rounded px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                        BOOK_BADGE_COLORS[i % BOOK_BADGE_COLORS.length]
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ) : (
              <div className="mt-3 space-y-3">
                {BLOG_POSTS.map((post, idx) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => {
                      sound.playClick(640);
                      setSelectedPost(post);
                    }}
                    className="block w-full cursor-pointer rounded-lg border border-[#1d1a24]/15 bg-[#fbf9f4] p-4 text-left shadow-[2px_2px_0_rgba(29,26,36,0.1)] transition hover:-translate-y-0.5 hover:border-[#194c41]/50 hover:bg-[#fcfaf5]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[10.5px] font-bold text-[#194c41]">
                      <span>
                        {idx + 1}. {post.date}
                      </span>
                      <span className="rounded bg-[#dfeee8] px-1.5 py-0.5 text-[10px]">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold leading-snug text-[#1d1a24]">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#1d1a24]/80">
                      {post.summary}
                    </p>
                    <span className="mt-2 inline-block text-[11px] font-bold text-[#194c41] underline underline-offset-2">
                      Read note →
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
