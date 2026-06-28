"use client";

import { useEffect, useRef, useState } from "react";

export default function Origen() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="origen" className="relative py-32 overflow-hidden ribbed-bg" ref={ref}>
      {/* Background dark gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0a0906 0%, #0d1a10 40%, #0a0906 100%)",
        }}
      />

      {/* Decorative vertical lines */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 w-px pointer-events-none"
          style={{
            left: `${20 * (i + 1)}%`,
            background:
              "linear-gradient(180deg, transparent, rgba(201,168,76,0.06) 30%, rgba(201,168,76,0.06) 70%, transparent)",
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Text side */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-40px)",
              transition: "all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          >
            <p
              className="text-[10px] uppercase tracking-[0.5em] mb-5"
              style={{ color: "var(--gold)" }}
            >
              Mito & Origen
            </p>
            <h2
              className="font-display mb-8 leading-[1.1]"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                color: "var(--cowrie)",
              }}
            >
              El Guardián de{" "}
              <span className="font-display italic" style={{ color: "var(--gold)" }}>
                las Aguas
              </span>{" "}
              Eternas
            </h2>

            <div
              className="w-16 h-px mb-8"
              style={{ background: "var(--gold)", opacity: 0.6 }}
            />

            <p
              className="mb-6 leading-loose"
              style={{
                color: "rgba(240,232,216,0.65)",
                fontSize: "0.9rem",
                lineHeight: "2.2",
              }}
            >
              Olokun es el Orisha que reina en las profundidades insondables del
              océano — un ser de misterio, riqueza y transformación. Más allá de
              lo que el ojo puede ver, en las aguas donde la luz no llega, habita
              el conocimiento ancestral de todas las plantas marinas y terrestres
              que conectan el mundo visible con el invisible.
            </p>
            <p
              className="mb-10 leading-loose"
              style={{
                color: "rgba(240,232,216,0.5)",
                fontSize: "0.9rem",
                lineHeight: "2.2",
              }}
            >
              Sus colores son el azul profundo y el negro, simbolizando la
              vastedad del océano y los misterios de la vida. Los caracoles
              (cauries) son su emblema sagrado, mensajeros entre el mundo
              material y el espiritual.
            </p>

            <div className="flex gap-8">
              {[
                { num: "400+", label: "Años de tradición" },
                { num: "120", label: "Plantas sagradas" },
                { num: "7", label: "Rituales principales" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="font-display text-3xl mb-1"
                    style={{ color: "var(--gold)" }}
                  >
                    {s.num}
                  </div>
                  <div
                    className="text-[10px] uppercase tracking-widest"
                    style={{ color: "rgba(240,232,216,0.4)" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual side */}
          <div
            className="relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s",
            }}
          >
            {/* Symbolic head illustration (SVG) */}
            <div className="relative flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(26,74,90,0.4) 0%, transparent 70%)",
                  filter: "blur(30px)",
                }}
              />

              <svg
                viewBox="0 0 320 420"
                className="w-full max-w-sm mx-auto wave-float"
                style={{ animationDuration: "8s", filter: "drop-shadow(0 0 30px rgba(201,168,76,0.2))" }}
              >
                {/* Head silhouette */}
                <ellipse cx="160" cy="160" rx="90" ry="110" fill="#1a1410" stroke="#c9a84c" strokeWidth="0.5" />

                {/* Ribbed texture lines */}
                {Array.from({ length: 22 }, (_, i) => (
                  <line
                    key={i}
                    x1={80 + i * 4.5}
                    y1="55"
                    x2={80 + i * 4.5}
                    y2="268"
                    stroke="rgba(201,168,76,0.15)"
                    strokeWidth="0.5"
                  />
                ))}

                {/* Eyes */}
                <ellipse cx="135" cy="150" rx="12" ry="5" fill="#0a0906" />
                <ellipse cx="185" cy="150" rx="12" ry="5" fill="#0a0906" />

                {/* Nose */}
                <path d="M152 175 Q160 185 168 175" fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.5" />

                {/* Lips */}
                <path d="M140 198 Q160 208 180 198" fill="none" stroke="#c9a84c" strokeWidth="1" opacity="0.6" />

                {/* Crown cowrie */}
                <ellipse cx="160" cy="58" rx="10" ry="16" fill="#f5ede0" stroke="#c9a84c" strokeWidth="0.5" />
                <line x1="160" y1="45" x2="160" y2="72" stroke="#c9a84c" strokeWidth="0.5" opacity="0.7" />
                {[50, 55, 60, 65].map((y, i) => (
                  <line key={i} x1="152" y1={y} x2="168" y2={y} stroke="#c9a84c" strokeWidth="0.3" opacity="0.5" />
                ))}

                {/* Neck rings */}
                {[285, 295, 305].map((y, i) => (
                  <ellipse key={i} cx="160" cy={y} rx={55 + i * 2} ry="7" fill="none" stroke="#c9a84c" strokeWidth="1" opacity="0.5" />
                ))}

                {/* Cowrie necklace */}
                {Array.from({ length: 9 }, (_, i) => {
                  const angle = (i / 9) * Math.PI + 0;
                  const cx = 160 + Math.cos(angle) * 65;
                  const cy = 285 + Math.sin(angle) * 8;
                  return (
                    <ellipse key={i} cx={cx} cy={cy} rx="5" ry="8" fill="#f5ede0" stroke="#c9a84c" strokeWidth="0.5" opacity="0.8" />
                  );
                })}

                {/* Water droplets / particles */}
                {[
                  [40, 100], [270, 80], [55, 220], [265, 200], [30, 320], [280, 300],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="2" fill="#c9a84c" opacity="0.3" />
                ))}

                {/* Decorative arch at top */}
                <path d="M70 160 Q160 20 250 160" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.2" />
              </svg>

              {/* Gold rings decoration */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{
                  width: "360px",
                  height: "360px",
                  border: "1px solid rgba(201,168,76,0.08)",
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{
                  width: "280px",
                  height: "280px",
                  border: "1px solid rgba(201,168,76,0.12)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
