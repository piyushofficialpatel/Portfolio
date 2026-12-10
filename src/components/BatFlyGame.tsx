"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Trophy, X } from "lucide-react";
import { sound } from "@/lib/sound";

interface Obstacle {
  x: number;
  width: number;
  gapY: number;
  gapH: number;
  passed: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
}

const CANVAS_W = 640;
const CANVAS_H = 380;
const BAT_X = 148;
const BAT_R = 13;
const GRAVITY = 1120;
const FLAP_VEL = -360;
const BASE_SPEED = 215;

const STARS: Star[] = Array.from({ length: 34 }, (_, i) => ({
  x: ((i * 97 + 23) % 620) + 10,
  y: ((i * 53 + 17) % 210) + 10,
  r: (i % 2) + 0.8,
  a: 0.25 + ((i * 19) % 55) / 100,
}));

export function BatFlyGame({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"ready" | "playing" | "gameover">("ready");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    if (typeof window === "undefined") return 0;
    return Number(window.localStorage.getItem("piyush_bat_best") || "0");
  });

  const stateRef = useRef({
    phase: "ready" as "ready" | "playing" | "gameover",
    batY: CANVAS_H * 0.48,
    batVy: 0,
    obstacles: [] as Obstacle[],
    distSinceSpawn: 0,
    score: 0,
    best: bestScore,
    elapsed: 0,
  });

  const resetGame = useCallback((startImmediately: boolean) => {
    const s = stateRef.current;
    s.batY = CANVAS_H * 0.48;
    s.batVy = startImmediately ? FLAP_VEL : 0;
    s.obstacles = [];
    s.distSinceSpawn = 220;
    s.score = 0;
    s.phase = startImmediately ? "playing" : "ready";
    setScore(0);
    setPhase(s.phase);
    if (startImmediately) {
      sound.playBatFlap();
    }
  }, []);

  const flap = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === "ready") {
      resetGame(true);
      return;
    }
    if (s.phase === "playing") {
      s.batVy = FLAP_VEL;
      sound.playBatFlap();
      return;
    }
    if (s.phase === "gameover") {
      resetGame(true);
    }
  }, [resetGame]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (
        e.key === " " ||
        e.key === "ArrowUp" ||
        e.key === "w" ||
        e.key === "W"
      ) {
        e.preventDefault();
        e.stopPropagation();
        flap();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
      } else if ((e.key === "r" || e.key === "R") && stateRef.current.phase === "gameover") {
        e.preventDefault();
        resetGame(true);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [flap, onClose, resetGame]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const drawBat = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      vy: number,
      t: number,
      crashed: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);
      const tilt = crashed
        ? 0.65
        : Math.max(-0.45, Math.min(0.55, vy / 520));
      ctx.rotate(tilt);

      const wingFlap = crashed ? 0 : Math.sin(t * 16) * 9;

      // Subtle amber aura
      ctx.shadowColor = "rgba(245, 196, 81, 0.35)";
      ctx.shadowBlur = 12;

      // Wings
      ctx.fillStyle = "#181d24";
      ctx.strokeStyle = "#f5c451";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.quadraticCurveTo(-14, -18 + wingFlap, -24, -4 + wingFlap * 1.1);
      ctx.quadraticCurveTo(-14, 4, -7, 6);
      ctx.lineTo(0, 8);
      ctx.lineTo(7, 6);
      ctx.quadraticCurveTo(14, 4, 24, -4 + wingFlap * 1.1);
      ctx.quadraticCurveTo(14, -18 + wingFlap, 0, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ears + Head
      ctx.fillStyle = "#0e1217";
      ctx.beginPath();
      ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.lineTo(-4, -12);
      ctx.lineTo(-1, -6);
      ctx.moveTo(6, -4);
      ctx.lineTo(4, -12);
      ctx.lineTo(1, -6);
      ctx.fill();

      // Glowing Eyes
      ctx.fillStyle = crashed ? "#f43f5e" : "#fbbf24";
      ctx.fillRect(-3.5, -2, 2.2, 2.2);
      ctx.fillRect(1.5, -2, 2.2, 2.2);

      ctx.restore();
    };

    const drawObstacle = (ctx: CanvasRenderingContext2D, obs: Obstacle) => {
      const topH = obs.gapY - obs.gapH / 2;
      const botY = obs.gapY + obs.gapH / 2;
      const botH = CANVAS_H - botY;

      const drawTower = (x: number, y: number, w: number, h: number, isTop: boolean) => {
        if (h <= 0) return;
        const grad = ctx.createLinearGradient(x, 0, x + w, 0);
        grad.addColorStop(0, "#151c24");
        grad.addColorStop(0.5, "#1f2935");
        grad.addColorStop(1, "#10161d");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, w, h);

        ctx.strokeStyle = "rgba(245, 196, 81, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y, w, h);

        // Lip at gap opening
        ctx.fillStyle = "#293545";
        const lipY = isTop ? y + h - 8 : y;
        ctx.fillRect(x - 3, lipY, w + 6, 8);
        ctx.strokeRect(x - 3, lipY, w + 6, 8);

        // Lit building windows
        ctx.fillStyle = "rgba(251, 191, 36, 0.35)";
        for (let wy = y + 14; wy < y + h - 14; wy += 18) {
          for (let wx = x + 9; wx < x + w - 12; wx += 14) {
            if (((wx + wy) % 3) !== 0) {
              ctx.fillRect(wx, wy, 6, 8);
            }
          }
        }
      };

      drawTower(obs.x, 0, obs.width, topH, true);
      drawTower(obs.x, botY, obs.width, botH, false);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      s.elapsed += dt;

      if (s.phase === "ready") {
        s.batY = CANVAS_H * 0.46 + Math.sin(s.elapsed * 3.4) * 8;
      } else if (s.phase === "playing") {
        const speed = Math.min(315, BASE_SPEED + s.score * 4);
        s.batVy += GRAVITY * dt;
        s.batY += s.batVy * dt;

        s.distSinceSpawn += speed * dt;
        if (s.distSinceSpawn >= 250) {
          s.distSinceSpawn = 0;
          const gapH = Math.max(108, 134 - s.score * 0.7);
          const margin = 56 + gapH / 2;
          const gapY = margin + Math.random() * (CANVAS_H - margin * 2);
          s.obstacles.push({
            x: CANVAS_W + 20,
            width: 52,
            gapY,
            gapH,
            passed: false,
          });
        }

        for (let i = s.obstacles.length - 1; i >= 0; i--) {
          const obs = s.obstacles[i];
          obs.x -= speed * dt;

          if (!obs.passed && obs.x + obs.width < BAT_X) {
            obs.passed = true;
            s.score += 1;
            setScore(s.score);
            sound.playBatScore();
            if (s.score > s.best) {
              s.best = s.score;
              setBestScore(s.best);
              if (typeof window !== "undefined") {
                window.localStorage.setItem("piyush_bat_best", String(s.best));
              }
            }
          }

          // Collision check
          const withinX =
            BAT_X + BAT_R > obs.x && BAT_X - BAT_R < obs.x + obs.width;
          const hitGap =
            s.batY - BAT_R < obs.gapY - obs.gapH / 2 ||
            s.batY + BAT_R > obs.gapY + obs.gapH / 2;

          if (withinX && hitGap) {
            s.phase = "gameover";
            setPhase("gameover");
            sound.playBatCrash();
          }

          if (obs.x + obs.width < -30) {
            s.obstacles.splice(i, 1);
          }
        }

        // Floor / Ceiling collision
        if (s.batY + BAT_R >= CANVAS_H - 12 || s.batY - BAT_R <= 6) {
          s.batY = Math.max(BAT_R + 6, Math.min(CANVAS_H - 12 - BAT_R, s.batY));
          s.phase = "gameover";
          setPhase("gameover");
          sound.playBatCrash();
        }
      }

      // Render frame
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        // Sky gradient
        const sky = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
        sky.addColorStop(0, "#05080d");
        sky.addColorStop(0.65, "#0d1622");
        sky.addColorStop(1, "#15212c");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Stars
        STARS.forEach((st) => {
          ctx.fillStyle = `rgba(255, 245, 210, ${st.a})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        });

        // Bat-Signal Moon in background
        ctx.save();
        ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
        ctx.beginPath();
        ctx.arc(520, 74, 46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(254, 243, 199, 0.9)";
        ctx.beginPath();
        ctx.arc(520, 74, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Distant Gotham Skyline Silhouette
        ctx.fillStyle = "#0a1017";
        const skylineHeights = [70, 105, 55, 130, 88, 115, 65, 98, 124, 80, 95];
        skylineHeights.forEach((h, idx) => {
          const sx = ((idx * 68 - (s.elapsed * 22) % 68) + CANVAS_W) % (CANVAS_W + 68) - 68;
          ctx.fillRect(sx, CANVAS_H - h, 58, h);
        });

        // Obstacles
        s.obstacles.forEach((obs) => drawObstacle(ctx, obs));

        // Ground strip
        ctx.fillStyle = "#090d12";
        ctx.fillRect(0, CANVAS_H - 12, CANVAS_W, 12);
        ctx.fillStyle = "rgba(245, 196, 81, 0.35)";
        ctx.fillRect(0, CANVAS_H - 12, CANVAS_W, 1.5);

        // Bat
        drawBat(
          ctx,
          BAT_X,
          s.batY,
          s.batVy,
          s.elapsed,
          s.phase === "gameover"
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onWheel={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        initial={{ scale: 0.92, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-[700px] flex-col overflow-hidden rounded-2xl border-2 border-amber-400/50 bg-[#0b1016] text-[#f4ead8] shadow-[0_28px_80px_rgba(0,0,0,0.92),0_0_40px_rgba(245,196,81,0.16)]"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-amber-400/20 bg-[#070a0f] px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <span className="font-mono-code text-xs font-extrabold tracking-wider text-amber-300">
              GOTHAM NIGHT FLIGHT
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono-code text-xs">
            <span className="text-[#f4ead8]">
              SCORE: <strong className="text-amber-300">{score}</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Trophy className="h-3.5 w-3.5 text-amber-400" />
              BEST: <strong>{bestScore}</strong>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-white/15 bg-white/5 p-1 text-slate-300 transition hover:bg-amber-400 hover:text-black"
              title="Close game (Esc)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Game Canvas */}
        <div className="relative flex items-center justify-center bg-[#05080d]">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            onPointerDown={(e) => {
              e.stopPropagation();
              flap();
            }}
            className="block aspect-[640/380] w-full cursor-pointer select-none touch-none"
          />

          {phase === "ready" && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-8 text-center">
              <div className="rounded-full border border-amber-400/40 bg-black/75 px-4 py-1.5 font-mono-code text-xs font-bold tracking-wider text-amber-200 backdrop-blur-sm">
                CLICK OR PRESS SPACE / ↑ TO FLY
              </div>
            </div>
          )}

          {phase === "gameover" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 p-4 text-center backdrop-blur-[2px]">
              <div className="rounded-xl border border-amber-400/45 bg-[#0c121a] px-6 py-5 shadow-2xl">
                <div className="font-mono-code text-xs font-bold uppercase tracking-widest text-rose-400">
                  Crashed Into Skyline
                </div>
                <div className="mt-1 text-2xl font-extrabold text-white">
                  Score: {score}
                </div>
                <div className="mt-0.5 font-mono-code text-xs text-amber-300">
                  Best: {bestScore}
                </div>
                <button
                  type="button"
                  onClick={() => resetGame(true)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 font-mono-code text-xs font-extrabold text-[#0b1016] transition hover:bg-amber-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Fly Again (Space)
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls Hint */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#070a0f] px-4 py-2 font-mono-code text-[10px] text-slate-400 sm:px-5">
          <span>SPACE / ↑ / CLICK TO FLAP</span>
          <span>ESC TO RETURN TO DESK</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
