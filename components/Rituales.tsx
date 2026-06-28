"use client";

import { useEffect, useRef, useState } from "react";

const rituales = [
  {
    num: "01",
    nombre: "Baño de Prosperidad",
    orisha: "Olokun · Oshún",
    desc: "Ceremonia de purificación con algas marinas, albahaca dorada y esencias de ámbar. Atrae abundancia desde las profundidades.",
    plantas: ["Alga marina", "Albahaca", "Ámbar gris", "Canela"],
    luna: "Luna llena",
    color: "#1a4a5a",
  },
  {
    num: "02",
    nombre: "Ritual de las Profundidades",
    orisha: "Olokun",
    desc: "Conexión con el océano primordial. Hierba de agua, raíz de vetiver y polvo de caracol para abrir caminos espirituales.",
    plantas: ["Vetiver", "Hierba de agua", "Caracol", "Índigo"],
    luna: "Luna nueva",
    color: "#051520",
  },
  {
    num: "03",
    nombre: "Purificación del Alma",
    orisha: "Yemayá · Olokun",
    desc: "Limpieza profunda con plantas del mar y la tierra. Salvia, ruda marina y flores de coco para remover lo que oprime.",
    plantas: ["Salvia", "Ruda", "Coco", "Sal marina"],
    luna: "Cuarto menguante",
    color: "#0a2a3a",
  },
  {
    num: "04",
    nombre: "Apertura de Caminos",
    orisha: "Elegba · Olokun",
    desc: "Preparación ritual para nuevos comienzos. Abre puertas que el mar cerró y disuelve obstáculos espirituales.",
    plantas: ["Abre camino", "Rompezaragüey", "Palo monte", "Aguardiente"],
    luna: "Luna creciente",
    color: "#1a1410",
  },
];

export default function Rituales() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="rituales" className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0a0906 0%, #0d0d0a 50%, #0a0906 100%)",
        }}
      />

      {/* Gold accent top */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div
          className="text-center mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease",
          }}
        >
          <p className="text-[10px] uppercase tracking-[0.5em] mb-4" style={{ color: "var(--gold)" }}>
            Ceremonias Sagradas
          </p>
          <h2 className="font-display mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--cowrie)" }}>
            Rituales de{" "}
            <span className="font-display italic" style={{ color: "var(--gold)" }}>Transformación</span>
          </h2>
          <p style={{ color: "rgba(240,232,216,0.45)", fontSize: "0.85rem", letterSpacing: "0.05em" }}>
            Cada ceremonia honra a los Orishas con las plantas que ellos mismos bendicen
          </p>
        </div>

        {/* Ritual selector */}
        <div className="grid md:grid-cols-3 gap-0">
          {/* Ritual list */}
          <div className="md:col-span-1 flex flex-col">
            {rituales.map((r, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="text-left py-6 px-6 border-b transition-all duration-300 group"
                style={{
                  borderColor: "rgba(201,168,76,0.1)",
                  background:
                    active === i
                      ? "rgba(201,168,76,0.06)"
                      : "transparent",
                  borderLeft: active === i
                    ? "2px solid var(--gold)"
                    : "2px solid transparent",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-20px)",
                  transition: `all 0.6s ease ${i * 0.1}s`,
                }}
              >
                <span
                  className="text-[10px] tracking-widest block mb-1"
                  style={{ color: "var(--gold)", opacity: active === i ? 1 : 0.5 }}
                >
                  {r.num}
                </span>
                <span
                  className="font-display text-lg block"
                  style={{ color: active === i ? "var(--cowrie)" : "rgba(240,232,216,0.5)" }}
                >
                  {r.nombre}
                </span>
                <span
                  className="text-[10px] uppercase tracking-widest"
                  style={{ color: "rgba(240,232,216,0.3)" }}
                >
                  {r.orisha}
                </span>
              </button>
            ))}
          </div>

          {/* Ritual detail */}
          <div
            className="md:col-span-2 glass-card p-10 ml-0 md:ml-8 mt-8 md:mt-0"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(20px)",
              transition: "all 0.8s ease 0.3s",
            }}
          >
            <div key={active} style={{ animation: "fade-up 0.4s ease forwards" }}>
              <p
                className="text-[10px] uppercase tracking-[0.4em] mb-4"
                style={{ color: "var(--gold)" }}
              >
                {rituales[active].luna}
              </p>
              <h3
                className="font-display mb-6 leading-tight"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.8rem)", color: "var(--cowrie)" }}
              >
                {rituales[active].nombre}
              </h3>
              <p
                className="mb-10 leading-loose"
                style={{ color: "rgba(240,232,216,0.6)", fontSize: "0.9rem", lineHeight: "2.2" }}
              >
                {rituales[active].desc}
              </p>

              {/* Plants */}
              <div className="mb-10">
                <p
                  className="text-[10px] uppercase tracking-[0.4em] mb-5"
                  style={{ color: "rgba(201,168,76,0.7)" }}
                >
                  Plantas del Ritual
                </p>
                <div className="flex flex-wrap gap-3">
                  {rituales[active].plantas.map((p) => (
                    <span
                      key={p}
                      className="text-[11px] uppercase tracking-widest py-2 px-4"
                      style={{
                        border: "1px solid rgba(201,168,76,0.25)",
                        color: "var(--cowrie)",
                        opacity: 0.8,
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative ocean wave */}
              <svg viewBox="0 0 400 60" className="w-full mb-8 opacity-20">
                <path
                  d="M0 30 Q50 10 100 30 Q150 50 200 30 Q250 10 300 30 Q350 50 400 30"
                  fill="none"
                  stroke="#c9a84c"
                  strokeWidth="1"
                />
                <path
                  d="M0 40 Q50 20 100 40 Q150 60 200 40 Q250 20 300 40 Q350 60 400 40"
                  fill="none"
                  stroke="#1a4a5a"
                  strokeWidth="1"
                />
              </svg>

              <button className="btn-primary">Solicitar Ritual</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
