"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const IMAGE_ASPECT = 1672 / 941;
const LOGO_WIDTH_RATIO = 450 / 1672;
const TOTAL_DURATION = 3.0;

interface BambooLoadingScreenProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

interface LeafParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  vAngle: number;
  tilt: number;
  vTilt: number;
  swayPhase: number;
  swayFreq: number;
  alpha: number;
}

interface MoteParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  alpha: number;
}

function createLeafSprite(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 48;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.beginPath();
    ctx.moveTo(6, 26);
    ctx.bezierCurveTo(34, 7, 84, 6, 122, 22);
    ctx.bezierCurveTo(86, 40, 36, 41, 6, 26);
    ctx.closePath();

    const grad = ctx.createLinearGradient(6, 12, 122, 34);
    grad.addColorStop(0, "#4c881c");
    grad.addColorStop(0.45, "#78b829");
    grad.addColorStop(0.85, "#a7db44");
    grad.addColorStop(1, "#cbe970");
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(8, 26);
    ctx.quadraticCurveTo(64, 21, 120, 22);
    ctx.strokeStyle = "rgba(235, 248, 170, 0.65)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  return c;
}

function createMoteSprite(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 24;
  c.height = 24;
  const ctx = c.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(12, 12, 0, 12, 12, 12);
    grad.addColorStop(0, "rgba(255, 253, 220, 1)");
    grad.addColorStop(0.35, "rgba(246, 245, 175, 0.55)");
    grad.addColorStop(1, "rgba(210, 235, 120, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 24, 24);
  }
  return c;
}

export default function BambooLoadingScreen({
  onRevealStart,
  onComplete,
}: BambooLoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const portalGlowRef = useRef<HTMLDivElement>(null);
  const frondTLRef = useRef<HTMLDivElement>(null);
  const frondBLRef = useRef<HTMLDivElement>(null);
  const frondTRRef = useRef<HTMLDivElement>(null);
  const frondBRRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const [logoSizePx, setLogoSizePx] = useState<number | null>(null);

  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onComplete]);

  useEffect(() => {
    const updateLogoSize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const coverWidth = Math.max(vw, vh * IMAGE_ASPECT);
      setLogoSizePx(Math.min(coverWidth * LOGO_WIDTH_RATIO, vw * 0.72));
    };
    updateLogoSize();
    window.addEventListener("resize", updateLogoSize);
    return () => window.removeEventListener("resize", updateLogoSize);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const backdrop = backdropRef.current;
    const rays = raysRef.current;
    const portalGlow = portalGlowRef.current;
    const logoWrap = logoWrapRef.current;
    const canvas = canvasRef.current;
    const fronds = [
      frondTLRef.current,
      frondBLRef.current,
      frondTRRef.current,
      frondBRRef.current,
    ];

    if (!container || !backdrop || !rays || !portalGlow || !logoWrap || !canvas) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const tl = gsap.timeline();
      tl.fromTo(
        logoWrap,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
      )
        .call(() => onRevealStartRef.current?.(), [], 0.9)
        .to(container, {
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          onComplete: () => onCompleteRef.current?.(),
        });
      return () => {
        tl.kill();
      };
    }

    // --- Lightweight 2D Canvas (1x CSS pixel resolution for locked 60/120fps) ---
    const ctx = canvas.getContext("2d", { alpha: true });
    let cw = (canvas.width = window.innerWidth);
    let ch = (canvas.height = window.innerHeight);

    const leafSprite = createLeafSprite();
    const moteSprite = createMoteSprite();

    const leaves: LeafParticle[] = Array.from({ length: 24 }, () => ({
      x: Math.random() * cw,
      y: Math.random() * ch,
      vx: 38 + Math.random() * 62,
      vy: 68 + Math.random() * 88,
      size: 0.32 + Math.random() * 0.34,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 3.2,
      tilt: Math.random() * Math.PI * 2,
      vTilt: 2.2 + Math.random() * 2.6,
      swayPhase: Math.random() * Math.PI * 2,
      swayFreq: 2.0 + Math.random() * 2.2,
      alpha: 0.72 + Math.random() * 0.28,
    }));

    const motes: MoteParticle[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * cw,
      y: Math.random() * ch,
      vx: 10 + Math.random() * 18,
      vy: -(12 + Math.random() * 22),
      size: 10 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.45,
    }));

    const handleResize = () => {
      cw = canvas.width = window.innerWidth;
      ch = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let disposed = false;
    const startMs = performance.now();
    let prevMs = startMs;
    const zoomProxy = { progress: 0 };

    const tick = (nowMs: number) => {
      if (disposed || !ctx) return;
      const dt = Math.min((nowMs - prevMs) / 1000, 0.05);
      prevMs = nowMs;
      const t = (nowMs - startMs) / 1000;
      const z = zoomProxy.progress;

      ctx.clearRect(0, 0, cw, ch);

      // Draw sunlit dust motes
      for (const m of motes) {
        m.x += (m.vx + Math.sin(t * 1.4 + m.phase) * 14) * dt;
        m.y += m.vy * dt;
        if (m.y < -20) m.y = ch + 20;
        if (m.x > cw + 20) m.x = -20;

        ctx.globalAlpha = m.alpha * (0.7 + 0.3 * Math.sin(t * 2.5 + m.phase)) * (1 - z * 0.35);
        ctx.drawImage(moteSprite, m.x - m.size * 0.5, m.y - m.size * 0.5, m.size, m.size);
      }

      // Draw falling & wind-blown bamboo leaves
      const windGust = 0.8 + 0.45 * Math.sin(t * 1.8);
      for (const l of leaves) {
        l.x += (l.vx * windGust + Math.sin(t * l.swayFreq + l.swayPhase) * 28) * dt;
        l.y += l.vy * dt;
        l.angle += l.vAngle * dt;
        l.tilt += l.vTilt * dt;

        // Subtle outward push during camera move-in
        if (z > 0.01) {
          l.x += (l.x - cw * 0.5) * z * dt * 1.4;
          l.y += (l.y - ch * 0.48) * z * dt * 1.4;
        }

        if (l.y > ch + 40) {
          l.y = -36;
          l.x = Math.random() * cw * 0.9;
        }
        if (l.x > cw + 50) {
          l.x = -40;
        }

        const scaleY = Math.max(0.22, Math.abs(Math.cos(l.tilt)));
        const drawW = 128 * l.size * (1 + z * 0.45);
        const drawH = 48 * l.size * scaleY * (1 + z * 0.45);

        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.angle);
        ctx.globalAlpha = l.alpha * (1 - z * 0.3);
        ctx.drawImage(leafSprite, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // --- GSAP GPU-Composited 3.0s Timeline ---
    const tl = gsap.timeline();

    // Gentle wind sway on corner bamboo fronds (pure GPU transform)
    fronds.forEach((el, idx) => {
      if (!el) return;
      gsap.to(el, {
        rotation: idx % 2 === 0 ? 3.2 : -3.2,
        x: idx % 2 === 0 ? 10 : -10,
        duration: 0.9 + idx * 0.15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    // Subtle shining sunbeam shimmer & drift
    tl.to(
      rays,
      {
        opacity: 0.95,
        x: 18,
        duration: 1.4,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut",
      },
      0
    );

    // Phase 1 (0.06s -> 0.80s): Center logo pops in with energetic jiggle
    tl.set(logoWrap, {
      opacity: 0,
      scale: 0.22,
      scaleX: 0.22,
      scaleY: 0.22,
      rotation: -6,
      y: 8,
    })
      .to(
        logoWrap,
        {
          opacity: 1,
          duration: 0.12,
          ease: "power2.out",
        },
        0.06
      )
      .to(
        logoWrap,
        {
          scale: 1.15,
          scaleX: 1.19,
          scaleY: 0.92,
          rotation: 4.5,
          y: -4,
          duration: 0.18,
          ease: "power3.out",
        },
        0.06
      )
      .to(logoWrap, {
        scale: 0.92,
        scaleX: 0.9,
        scaleY: 1.09,
        rotation: -3.2,
        y: 2,
        duration: 0.12,
        ease: "sine.inOut",
      })
      .to(logoWrap, {
        scale: 1.07,
        scaleX: 1.09,
        scaleY: 0.95,
        rotation: 1.9,
        y: -2,
        duration: 0.12,
        ease: "sine.inOut",
      })
      .to(logoWrap, {
        scale: 0.97,
        scaleX: 0.97,
        scaleY: 1.03,
        rotation: -0.9,
        y: 1,
        duration: 0.1,
        ease: "sine.inOut",
      })
      .to(logoWrap, {
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        y: 0,
        duration: 0.14,
        ease: "power2.out",
      });

    // Subtle forest breathing before camera push-in
    tl.to(
      backdrop,
      {
        scale: 1.035,
        duration: 1.45,
        ease: "sine.inOut",
      },
      0
    );

    // Phase 2 (1.45s -> 3.00s): Camera moves in towards center & reveals homepage
    tl.to(
      zoomProxy,
      {
        progress: 1,
        duration: 1.55,
        ease: "power3.inOut",
      },
      1.45
    );

    tl.to(
      backdrop,
      {
        scale: 1.52,
        duration: 1.55,
        ease: "power3.inOut",
      },
      1.45
    );

    // Foreground corner fronds rush outward faster (2.5D parallax)
    const exitOffsets = [
      { x: -190, y: -120 },
      { x: -210, y: 120 },
      { x: 190, y: -120 },
      { x: 210, y: 120 },
    ];
    fronds.forEach((el, idx) => {
      if (!el) return;
      tl.to(
        el,
        {
          x: exitOffsets[idx].x,
          y: exitOffsets[idx].y,
          scale: 1.75,
          opacity: 0,
          duration: 1.35,
          ease: "power2.in",
        },
        1.48
      );
    });

    // Center logo moves forward & dissolves into the sunlit portal
    tl.to(
      logoWrap,
      {
        scale: 2.35,
        duration: 1.32,
        ease: "power2.in",
      },
      1.5
    );
    tl.to(
      logoWrap,
      {
        opacity: 0,
        duration: 0.52,
        ease: "power2.in",
      },
      2.18
    );

    // Center sunlit portal glow brightens smoothly right before homepage reveal
    tl.to(
      portalGlow,
      {
        opacity: 0.85,
        scale: 1.65,
        duration: 1.05,
        ease: "power2.inOut",
      },
      1.85
    );

    // Trigger homepage reveal slightly before overlay finishes fading
    tl.call(() => onRevealStartRef.current?.(), [], 2.42);

    // Fade out loading screen completely at 3.00s
    tl.to(
      container,
      {
        opacity: 0,
        duration: 0.56,
        ease: "power2.out",
        onComplete: () => onCompleteRef.current?.(),
      },
      TOTAL_DURATION - 0.56
    );

    return () => {
      disposed = true;
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafId);
      tl.kill();
      fronds.forEach((el) => {
        if (el) gsap.killTweensOf(el);
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Loading Bam"
      className="fixed inset-0 z-50 overflow-hidden bg-[#0c1907] select-none"
    >
      {/* Layer 1: GPU-composited Forest Backdrop */}
      <div
        ref={backdropRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: "url('/images/forest-backdrop.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transformOrigin: "50% 48.5%",
        }}
      />

      {/* Layer 2: Shining Volumetric Diagonal Sunbeams */}
      <div
        ref={raysRef}
        className="pointer-events-none absolute -inset-20 opacity-65 mix-blend-screen will-change-transform"
      >
        <div
          className="absolute left-[18%] top-[-15%] h-[140%] w-[26%] -rotate-[19deg]"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,250,200,0) 0%, rgba(255,252,212,0.34) 50%, rgba(255,250,200,0) 100%)",
          }}
        />
        <div
          className="absolute left-[34%] top-[-18%] h-[145%] w-[16%] -rotate-[18deg]"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,250,200,0) 0%, rgba(246,249,190,0.26) 50%, rgba(255,250,200,0) 100%)",
          }}
        />
      </div>

      {/* Layer 3: Foreground Swaying Bamboo Frond Silhouettes (Moving Air Parallax) */}
      <div
        ref={frondTLRef}
        className="pointer-events-none absolute -left-10 -top-10 h-44 w-64 opacity-55 will-change-transform sm:h-56 sm:w-80"
        style={{ transformOrigin: "0% 0%" }}
      >
        <svg viewBox="0 0 240 180" className="h-full w-full blur-[2px]">
          <path d="M-10,10 Q95,45 190,115" stroke="#1e4209" strokeWidth="3.5" fill="none" />
          <path d="M25,22 C75,8 135,12 175,38 C128,46 72,42 25,22 Z" fill="#3b6e12" />
          <path d="M68,42 C120,40 175,58 215,92 C164,86 112,70 68,42 Z" fill="#548f1c" />
          <path d="M18,28 C55,58 95,98 118,142 C72,115 38,76 18,28 Z" fill="#2c590c" />
        </svg>
      </div>

      <div
        ref={frondBLRef}
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-64 opacity-60 will-change-transform sm:h-56 sm:w-80"
        style={{ transformOrigin: "0% 100%" }}
      >
        <svg viewBox="0 0 240 180" className="h-full w-full blur-[2.5px]">
          <path d="M-10,170 Q85,120 185,55" stroke="#1a3b08" strokeWidth="3.5" fill="none" />
          <path d="M18,155 C65,112 122,82 175,68 C132,104 78,136 18,155 Z" fill="#3a6d12" />
          <path d="M58,132 C110,115 168,112 212,126 C162,140 108,144 58,132 Z" fill="#5a951e" />
        </svg>
      </div>

      <div
        ref={frondTRRef}
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-64 opacity-55 will-change-transform sm:h-56 sm:w-80"
        style={{ transformOrigin: "100% 0%" }}
      >
        <svg viewBox="0 0 240 180" className="h-full w-full -scale-x-100 blur-[2px]">
          <path d="M-10,10 Q95,45 190,115" stroke="#1e4209" strokeWidth="3.5" fill="none" />
          <path d="M25,22 C75,8 135,12 175,38 C128,46 72,42 25,22 Z" fill="#3b6e12" />
          <path d="M68,42 C120,40 175,58 215,92 C164,86 112,70 68,42 Z" fill="#548f1c" />
        </svg>
      </div>

      <div
        ref={frondBRRef}
        className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-64 opacity-60 will-change-transform sm:h-56 sm:w-80"
        style={{ transformOrigin: "100% 100%" }}
      >
        <svg viewBox="0 0 240 180" className="h-full w-full -scale-x-100 blur-[2.5px]">
          <path d="M-10,170 Q85,120 185,55" stroke="#1a3b08" strokeWidth="3.5" fill="none" />
          <path d="M18,155 C65,112 122,82 175,68 C132,104 78,136 18,155 Z" fill="#3a6d12" />
          <path d="M58,132 C110,115 168,112 212,126 C162,140 108,144 58,132 Z" fill="#5a951e" />
        </svg>
      </div>

      {/* Layer 4: Ultra-lightweight 2D Canvas (Falling Leaves + Sunlit Dust Motes) */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Layer 5: Center Sunlit Portal Glow for Smooth Homepage Reveal */}
      <div
        ref={portalGlowRef}
        className="pointer-events-none absolute inset-0 opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 48.5%, rgba(252,253,235,0.95) 0%, rgba(238,246,195,0.55) 28%, rgba(255,255,255,0) 65%)",
        }}
      />

      {/* Layer 6: Center Bam Logo (Pop-in + Jiggle, then Zoom Reveal) */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ transform: "translate(0%, -1.5%)" }}
      >
        <div
          ref={logoWrapRef}
          className="relative flex items-center justify-center will-change-transform"
          style={{
            opacity: 0,
            width: logoSizePx ? `${logoSizePx}px` : "min(27vw, 72vw)",
          }}
        >
          <Image
            src="/images/bam-logo.png"
            alt="Bam"
            width={417}
            height={197}
            priority
            draggable={false}
            className="h-auto w-full object-contain drop-shadow-[0_6px_24px_rgba(246,240,180,0.35)]"
          />
        </div>
      </div>
    </div>
  );
}
