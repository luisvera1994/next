"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* Animated ocean particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
    };

    const colors = [
      "rgba(201,168,76,",
      "rgba(26,74,90,",
      "rgba(10,42,58,",
      "rgba(245,237,224,",
    ];

    const particles: Particle[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.2 - 0.15,
      alpha: Math.random() * 0.5 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 120% 100% at 50% 100%, #051520 0%, #0a2a3a 30%, #0a0906 70%, #000 100%)",
      }}
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.7 }}
      />

      {/* Deep ocean glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(26,74,90,0.5) 0%, rgba(5,21,32,0.3) 50%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Gold top shimmer */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.6) 50%, transparent 100%)",
        }}
      />

      {/* Cowrie shell SVG decoration — left */}
      <div
        className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2 opacity-10 wave-float pointer-events-none"
        style={{ animationDelay: "1s" }}
      >
        <CowrieSymbol size={120} />
      </div>
      {/* Cowrie shell SVG decoration — right */}
      <div
        className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 opacity-10 wave-float pointer-events-none"
        style={{ animationDelay: "2.5s" }}
      >
        <CowrieSymbol size={120} />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-title */}
        <div className="cowrie-divider mb-8">
          <span
            className="text-[10px] uppercase tracking-[0.5em]"
            style={{ color: "var(--gold)", opacity: 0.8 }}
          >
            Tradición Yoruba · Profundidades del Océano
          </span>
        </div>

        {/* Main title */}
        <h1
          className="font-display shimmer-text mb-6 leading-none"
          style={{ fontSize: "clamp(4rem, 14vw, 11rem)", letterSpacing: "-0.02em" }}
        >
          OLOKUN
        </h1>

        {/* Subtitle */}
        <p
          className="font-display italic mb-4"
          style={{
            fontSize: "clamp(1.2rem, 3vw, 2rem)",
            color: "var(--cowrie)",
            opacity: 0.75,
            letterSpacing: "0.1em",
          }}
        >
          Señor de las Profundidades
        </p>

        <p
          className="mb-12 leading-relaxed max-w-xl mx-auto"
          style={{
            color: "rgba(240,232,216,0.55)",
            fontSize: "0.85rem",
            letterSpacing: "0.05em",
            lineHeight: "2",
          }}
        >
          Donde el océano guarda sus secretos más antiguos, nacen las plantas que
          sanan el alma. Botánica sagrada de la tradición Yoruba, seleccionada con
          la bendición de Olokun.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a href="#botanica" className="btn-primary">
            Explorar Botánica
          </a>
          <a href="#origen" className="nav-link text-sm" style={{ color: "var(--cowrie)", opacity: 0.7 }}>
            Conocer el Origen →
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ opacity: 0.4 }}
      >
        <span
          className="text-[9px] uppercase tracking-[0.4em]"
          style={{ color: "var(--gold)" }}
        >
          Descender
        </span>
        <div
          className="w-px h-16"
          style={{
            background:
              "linear-gradient(180deg, rgba(201,168,76,0.8) 0%, transparent 100%)",
          }}
        />
      </div>
    </section>
  );
}

function CowrieSymbol({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 60 84" fill="none">
      <ellipse cx="30" cy="42" rx="26" ry="38" stroke="#c9a84c" strokeWidth="1" opacity="0.8" />
      <ellipse cx="30" cy="42" rx="18" ry="28" stroke="#c9a84c" strokeWidth="0.5" opacity="0.5" />
      <line x1="30" y1="14" x2="30" y2="70" stroke="#c9a84c" strokeWidth="0.5" opacity="0.6" />
      {[18, 22, 26, 30, 34, 38, 42].map((y, i) => (
        <line key={i} x1="12" y1={y} x2="48" y2={y} stroke="#c9a84c" strokeWidth="0.3" opacity="0.4" />
      ))}
    </svg>
  );
}
