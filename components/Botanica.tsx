"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingBag, Eye } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Esencia de Olokun",
    category: "Aceite Sagrado",
    price: "$48",
    desc: "Aceite ritual con algas, índigo y caracol. Para conexión con el océano primordial.",
    badge: "Más Vendido",
    gradient: "linear-gradient(135deg, #051520, #0a2a3a)",
  },
  {
    id: 2,
    name: "Incienso de las Profundidades",
    category: "Incienso Ritual",
    price: "$32",
    desc: "Mezcla de resinas marinas, ámbar gris y sándalo negro. Purifica y protege.",
    badge: "Nuevo",
    gradient: "linear-gradient(135deg, #1a1410, #2a1a0a)",
  },
  {
    id: 3,
    name: "Polvo de Caracol Sagrado",
    category: "Polvos Rituales",
    price: "$65",
    desc: "Caracoles del Caribe triturados con oro. Atrae riqueza y protección espiritual.",
    badge: null,
    gradient: "linear-gradient(135deg, #0a1a10, #0d2210)",
  },
  {
    id: 4,
    name: "Hierba de Mar",
    category: "Plantas Secas",
    price: "$28",
    desc: "Algas y plantas acuáticas secas para baños rituales de prosperidad.",
    badge: null,
    gradient: "linear-gradient(135deg, #051520, #081a28)",
  },
  {
    id: 5,
    name: "Vela de Olokun",
    category: "Velas Rituales",
    price: "$45",
    desc: "Vela azul marino con caracol incrustado y aceite sagrado. 72 horas de duración.",
    badge: "Premium",
    gradient: "linear-gradient(135deg, #0a0a20, #151525)",
  },
  {
    id: 6,
    name: "Kit Ritual Completo",
    category: "Colección",
    price: "$185",
    desc: "Todo lo necesario: aceite, incienso, vela, hierbas y caracoles para el ritual completo.",
    badge: "Colección",
    gradient: "linear-gradient(135deg, #1a100a, #2a1810)",
  },
];

function ProductCard({ p, i, visible }: { p: typeof products[0]; i: number; visible: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="product-card relative overflow-hidden cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.08}s`,
      }}
    >
      {/* Card image area */}
      <div
        className="relative overflow-hidden"
        style={{ height: "280px", background: p.gradient }}
      >
        {/* Ribbed texture overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.015) 10px, rgba(255,255,255,0.015) 11px)",
          }}
        />

        {/* Product SVG illustration */}
        <div className="absolute inset-0 flex items-center justify-center">
          <ProductIllustration id={p.id} hovered={hovered} />
        </div>

        {/* Badge */}
        {p.badge && (
          <div
            className="absolute top-5 left-5 text-[9px] uppercase tracking-[0.3em] py-1 px-3"
            style={{
              background: "rgba(201,168,76,0.9)",
              color: "#0a0906",
              fontWeight: 500,
            }}
          >
            {p.badge}
          </div>
        )}

        {/* Hover overlay */}
        <div
          className="product-overlay absolute inset-0 flex items-center justify-center gap-4"
          style={{
            background: "rgba(10,9,6,0.7)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        >
          <button
            className="w-11 h-11 flex items-center justify-center gold-border transition-all hover:bg-yellow-400"
            style={{ color: "var(--gold)" }}
          >
            <Eye size={16} strokeWidth={1.5} />
          </button>
          <button
            className="w-11 h-11 flex items-center justify-center transition-all"
            style={{
              background: "var(--gold)",
              color: "var(--ebony)",
            }}
          >
            <ShoppingBag size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Card info */}
      <div
        className="p-6"
        style={{
          background: "#0f0e0b",
          borderBottom: hovered ? "1px solid rgba(201,168,76,0.4)" : "1px solid rgba(201,168,76,0.1)",
          transition: "border-color 0.3s",
        }}
      >
        <p
          className="text-[9px] uppercase tracking-[0.4em] mb-2"
          style={{ color: "rgba(201,168,76,0.6)" }}
        >
          {p.category}
        </p>
        <h3
          className="font-display text-lg mb-2 leading-tight"
          style={{ color: "var(--cowrie)" }}
        >
          {p.name}
        </h3>
        <p
          className="text-[11px] mb-4 leading-relaxed"
          style={{ color: "rgba(240,232,216,0.4)" }}
        >
          {p.desc}
        </p>
        <div className="flex items-center justify-between">
          <span
            className="font-display text-xl"
            style={{ color: "var(--gold)" }}
          >
            {p.price}
          </span>
          <button
            className="text-[10px] uppercase tracking-widest nav-link"
            style={{ color: "rgba(201,168,76,0.6)" }}
          >
            Agregar →
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductIllustration({ id, hovered }: { id: number; hovered: boolean }) {
  const illustrations: Record<number, React.ReactNode> = {
    1: (
      <svg viewBox="0 0 120 160" width="90" height="120">
        <ellipse cx="60" cy="80" rx="28" ry="55" fill="#0a2a3a" stroke="#c9a84c" strokeWidth="0.8" />
        {[55,65,75,85,95,105].map((y, i) => (
          <line key={i} x1="32" y1={y} x2="88" y2={y} stroke="rgba(201,168,76,0.2)" strokeWidth="0.5" />
        ))}
        <ellipse cx="60" cy="30" rx="20" ry="8" fill="#1a4a5a" stroke="#c9a84c" strokeWidth="0.8" />
        <ellipse cx="60" cy="32" rx="10" ry="14" fill="#f5ede0" stroke="#c9a84c" strokeWidth="0.5" />
        <line x1="60" y1="20" x2="60" y2="44" stroke="#c9a84c" strokeWidth="0.5" opacity="0.7" />
        <circle cx="60" cy="80" r="3" fill="#c9a84c" opacity={hovered ? 0.8 : 0.3} style={{ transition: "opacity 0.3s" }} />
      </svg>
    ),
    2: (
      <svg viewBox="0 0 120 160" width="90" height="120">
        <rect x="35" y="50" width="50" height="80" rx="2" fill="#1a1410" stroke="#c9a84c" strokeWidth="0.8" />
        {[60,70,80,90,100,110].map((y, i) => (
          <line key={i} x1="35" y1={y} x2="85" y2={y} stroke="rgba(201,168,76,0.12)" strokeWidth="0.5" />
        ))}
        <rect x="42" y="38" width="36" height="16" rx="2" fill="#2a1a0a" stroke="#c9a84c" strokeWidth="0.5" />
        {hovered && (
          <>
            <circle cx="60" cy="35" r="8" fill="rgba(201,168,76,0.1)" className="animate-ping" />
            <circle cx="60" cy="35" r="4" fill="rgba(201,168,76,0.3)" />
          </>
        )}
        <text x="60" y="95" textAnchor="middle" fill="rgba(201,168,76,0.4)" fontSize="8" fontFamily="serif">OLOKUN</text>
      </svg>
    ),
    3: (
      <svg viewBox="0 0 120 120" width="100" height="100">
        {[0,1,2,3,4,5,6,7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <ellipse
              key={i}
              cx={60 + Math.cos(a) * 35}
              cy={60 + Math.sin(a) * 35}
              rx="8"
              ry="13"
              transform={`rotate(${(a * 180) / Math.PI + 90}, ${60 + Math.cos(a) * 35}, ${60 + Math.sin(a) * 35})`}
              fill="#f5ede0"
              stroke="#c9a84c"
              strokeWidth="0.5"
              opacity="0.9"
            />
          );
        })}
        <circle cx="60" cy="60" r="15" fill="#c9a84c" opacity="0.2" />
        <circle cx="60" cy="60" r="5" fill="#c9a84c" opacity="0.6" />
      </svg>
    ),
    4: (
      <svg viewBox="0 0 120 140" width="90" height="110">
        {[0,1,2,3].map((i) => (
          <g key={i}>
            <path
              d={`M ${45 + i * 8} 110 Q ${42 + i * 8} 60 ${48 + i * 8} 30`}
              fill="none"
              stroke={i % 2 === 0 ? "#1a4a5a" : "#0a2a1a"}
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.8"
            />
            <ellipse cx={48 + i * 8} cy="28" rx="5" ry="8" fill={i % 2 === 0 ? "#1a4a5a" : "#0a3a1a"} stroke="#c9a84c" strokeWidth="0.5" />
          </g>
        ))}
        <ellipse cx="60" cy="115" rx="28" ry="6" fill="rgba(201,168,76,0.1)" />
      </svg>
    ),
    5: (
      <svg viewBox="0 0 120 160" width="80" height="130">
        <rect x="45" y="60" width="30" height="80" rx="2" fill="#0a0a20" stroke="#c9a84c" strokeWidth="0.5" />
        <rect x="48" y="57" width="24" height="10" rx="1" fill="#151525" stroke="#c9a84c" strokeWidth="0.5" />
        <line x1="60" y1="20" x2="60" y2="57" stroke="#c9a84c" strokeWidth="1.5" />
        <circle cx="60" cy="18" r="4" fill="#c9a84c" opacity={hovered ? 0.9 : 0.4} style={{ transition: "opacity 0.3s" }} />
        {hovered && (
          <>
            <ellipse cx="60" cy="18" rx="12" ry="20" fill="none" stroke="rgba(201,168,76,0.2)" strokeWidth="0.5" />
            <ellipse cx="60" cy="18" rx="20" ry="30" fill="none" stroke="rgba(201,168,76,0.1)" strokeWidth="0.5" />
          </>
        )}
        <ellipse cx="60" cy="130" rx="16" ry="8" fill="rgba(201,168,76,0.15)" stroke="#c9a84c" strokeWidth="0.5" />
      </svg>
    ),
    6: (
      <svg viewBox="0 0 160 140" width="130" height="110">
        {/* Small vial */}
        <ellipse cx="30" cy="70" rx="12" ry="35" fill="#051520" stroke="#c9a84c" strokeWidth="0.8" opacity="0.9" />
        {/* Incense box */}
        <rect x="55" y="50" width="50" height="70" rx="1" fill="#1a1410" stroke="#c9a84c" strokeWidth="0.8" />
        {[60,70,80,90,100,110].map((y, i) => (
          <line key={i} x1="55" y1={y} x2="105" y2={y} stroke="rgba(201,168,76,0.1)" strokeWidth="0.5" />
        ))}
        {/* Cowrie */}
        <ellipse cx="130" cy="80" rx="14" ry="22" fill="#f5ede0" stroke="#c9a84c" strokeWidth="0.8" opacity="0.9" />
        <line x1="130" y1="60" x2="130" y2="100" stroke="#c9a84c" strokeWidth="0.5" opacity="0.6" />
        {[65,72,79,86,93].map((y, i) => (
          <line key={i} x1="118" y1={y} x2="142" y2={y} stroke="#c9a84c" strokeWidth="0.3" opacity="0.4" />
        ))}
      </svg>
    ),
  };
  return <>{illustrations[id] || null}</>;
}

export default function Botanica() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="botanica" className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #0a0906 0%, #080806 100%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          style={{
            opacity: visible ? 1 : 0,
            transition: "all 0.8s ease",
          }}
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] mb-4" style={{ color: "var(--gold)" }}>
              Colección Sagrada
            </p>
            <h2
              className="font-display leading-none"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--cowrie)" }}
            >
              Nuestra{" "}
              <span className="font-display italic" style={{ color: "var(--gold)" }}>Botánica</span>
            </h2>
          </div>
          <a
            href="#"
            className="nav-link text-sm self-end"
            style={{ color: "rgba(240,232,216,0.5)" }}
          >
            Ver Colección Completa →
          </a>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
