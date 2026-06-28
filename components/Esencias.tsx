"use client";

import { useEffect, useRef, useState } from "react";

const esencias = [
  {
    name: "Profundidad",
    notes: ["Alga Marina", "Ámbar Gris", "Sal del Atlántico"],
    element: "Agua",
    color: "#051a28",
    accent: "#1a4a6a",
  },
  {
    name: "Ebano Sagrado",
    notes: ["Madera de Ébano", "Incienso", "Vetiver Negro"],
    element: "Tierra",
    color: "#100a06",
    accent: "#2a1a10",
  },
  {
    name: "Oro de Oshún",
    notes: ["Canela Dorada", "Jazmín", "Vainilla Ritual"],
    element: "Fuego",
    color: "#1a1005",
    accent: "#3a2010",
  },
];

export default function Esencias() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="esencias" className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, #0d1520 0%, #0a0906 70%)",
        }}
      />

      {/* Decorative rings */}
      {[400, 600, 800].map((size, i) => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            border: "1px solid rgba(201,168,76,0.04)",
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          className="text-center mb-24"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease",
          }}
        >
          <p className="text-[10px] uppercase tracking-[0.5em] mb-5" style={{ color: "var(--gold)" }}>
            Perfumería Ritual
          </p>
          <h2 className="font-display mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--cowrie)" }}>
            Esencias de los{" "}
            <span className="font-display italic" style={{ color: "var(--gold)" }}>Orishas</span>
          </h2>
          <p style={{ color: "rgba(240,232,216,0.4)", fontSize: "0.85rem", letterSpacing: "0.08em" }}>
            Fragancias sagradas destiladas bajo ceremonias lunares
          </p>
        </div>

        {/* Esencias cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {esencias.map((e, i) => (
            <div
              key={i}
              className="relative overflow-hidden"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.8s ease ${i * 0.15}s`,
              }}
            >
              {/* Bottle */}
              <div
                className="relative flex items-center justify-center py-16 mb-0"
                style={{ background: e.color, border: "1px solid rgba(201,168,76,0.1)" }}
              >
                <svg viewBox="0 0 100 200" width="80" height="160" className="wave-float" style={{ animationDelay: `${i * 1.2}s` }}>
                  {/* Bottle neck */}
                  <rect x="38" y="20" width="24" height="30" rx="4" fill={e.accent} stroke="#c9a84c" strokeWidth="0.5" />
                  {/* Bottle body */}
                  <path d="M20 55 Q15 70 18 120 Q20 170 50 175 Q80 170 82 120 Q85 70 80 55 Z" fill={e.accent} stroke="#c9a84c" strokeWidth="0.8" />
                  {/* Ribbed lines */}
                  {[80, 95, 110, 125, 140, 155].map((y, j) => (
                    <line key={j} x1="22" y1={y} x2="78" y2={y} stroke="rgba(201,168,76,0.12)" strokeWidth="0.5" />
                  ))}
                  {/* Liquid fill */}
                  <path d="M22 100 Q15 100 18 120 Q20 170 50 175 Q80 170 82 120 Q85 100 78 100 Q60 110 40 100 Z" fill="rgba(201,168,76,0.12)" />
                  {/* Cap */}
                  <rect x="32" y="10" width="36" height="14" rx="3" fill="#c9a84c" opacity="0.8" />
                  {/* Cowrie emblem on bottle */}
                  <ellipse cx="50" cy="130" rx="10" ry="15" fill="rgba(245,237,224,0.15)" stroke="#c9a84c" strokeWidth="0.5" />
                  <line x1="50" y1="117" x2="50" y2="143" stroke="#c9a84c" strokeWidth="0.3" opacity="0.6" />
                </svg>
                {/* Glow */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-20 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse, ${e.accent}80 0%, transparent 70%)`,
                    filter: "blur(15px)",
                  }}
                />
              </div>

              {/* Info */}
              <div
                className="p-6"
                style={{ background: "rgba(15,14,11,0.9)", border: "1px solid rgba(201,168,76,0.1)", borderTop: "none" }}
              >
                <p className="text-[9px] uppercase tracking-[0.4em] mb-2" style={{ color: "var(--gold)", opacity: 0.7 }}>
                  {e.element}
                </p>
                <h3 className="font-display text-2xl mb-4" style={{ color: "var(--cowrie)" }}>
                  {e.name}
                </h3>
                <div className="space-y-1 mb-5">
                  {e.notes.map((n, j) => (
                    <div
                      key={j}
                      className="flex items-center gap-3 text-[11px]"
                      style={{ color: "rgba(240,232,216,0.5)" }}
                    >
                      <span style={{ color: "var(--gold)", opacity: 0.5 }}>◆</span>
                      {n}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <button className="btn-primary" style={{ padding: "0.6rem 1.5rem", fontSize: "9px" }}>
                    Descubrir
                  </button>
                  <span className="font-display text-lg" style={{ color: "var(--gold)" }}>
                    $95
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature quote */}
        <div
          className="text-center max-w-3xl mx-auto py-16"
          style={{
            borderTop: "1px solid rgba(201,168,76,0.1)",
            borderBottom: "1px solid rgba(201,168,76,0.1)",
            opacity: visible ? 1 : 0,
            transition: "all 0.8s ease 0.5s",
          }}
        >
          <div className="mb-6 flex justify-center">
            <svg viewBox="0 0 60 30" width="60" height="30" opacity="0.4">
              <text x="0" y="24" fill="#c9a84c" fontSize="36" fontFamily="Georgia, serif">"</text>
            </svg>
          </div>
          <p
            className="font-display italic leading-relaxed mb-6"
            style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", color: "rgba(240,232,216,0.7)" }}
          >
            El océano no revela sus secretos fácilmente. Cada esencia es una puerta
            a sus profundidades eternas.
          </p>
          <p className="text-[10px] uppercase tracking-[0.4em]" style={{ color: "var(--gold)", opacity: 0.6 }}>
            — Sabiduría Yoruba
          </p>
        </div>
      </div>
    </section>
  );
}
