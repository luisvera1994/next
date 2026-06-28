"use client";

export default function Footer() {
  const links = {
    Botánica: ["Plantas Rituales", "Aceites Sagrados", "Inciensos", "Velas", "Kits Completos"],
    Rituales: ["Baños Rituales", "Limpiezas", "Ofrendas", "Consultas", "Cursos"],
    Tradición: ["Historia de Olokun", "Orishas", "Calendario Lunar", "Blog Sagrado"],
  };

  return (
    <footer className="relative pt-24 pb-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #0a0906 0%, #040302 100%)" }}
      />
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <div className="font-display text-3xl tracking-widest mb-1" style={{ color: "var(--gold)", letterSpacing: "0.35em" }}>
                OLOKUN
              </div>
              <div className="text-[9px] tracking-[0.5em] uppercase" style={{ color: "rgba(240,232,216,0.35)" }}>
                Botánica Sagrada
              </div>
            </div>
            <p className="mb-8 leading-loose text-sm" style={{ color: "rgba(240,232,216,0.4)", lineHeight: "2.2" }}>
              Donde las aguas del océano guardan los secretos de la vida.
              Botánica tradicional Yoruba con más de cuatro siglos de sabiduría ancestral.
            </p>

            {/* Cowrie pattern */}
            <div className="flex gap-3">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 20 30" width="16" height="24" opacity={0.3 + i * 0.1}>
                  <ellipse cx="10" cy="15" rx="8" ry="13" fill="none" stroke="#c9a84c" strokeWidth="0.8" />
                  <line x1="10" y1="3" x2="10" y2="27" stroke="#c9a84c" strokeWidth="0.4" opacity="0.6" />
                </svg>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-[9px] uppercase tracking-[0.5em] mb-6" style={{ color: "var(--gold)" }}>
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[12px] transition-colors duration-200"
                      style={{ color: "rgba(240,232,216,0.35)" }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--cowrie)")}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(240,232,216,0.35)")}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div
          className="py-10 px-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ border: "1px solid rgba(201,168,76,0.12)" }}
        >
          <div>
            <p className="font-display text-xl mb-1" style={{ color: "var(--cowrie)" }}>
              Recibe la Sabiduría del Océano
            </p>
            <p className="text-[11px]" style={{ color: "rgba(240,232,216,0.35)" }}>
              Rituales de luna nueva, nuevos productos y enseñanzas sagradas
            </p>
          </div>
          <div className="flex gap-0 w-full md:w-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="bg-transparent outline-none px-5 py-3 text-sm flex-1 md:w-64"
              style={{
                color: "var(--cowrie)",
                border: "1px solid rgba(201,168,76,0.25)",
                borderRight: "none",
              }}
            />
            <button
              className="btn-dark px-6 py-3 text-[10px] tracking-widest whitespace-nowrap"
              style={{ fontSize: "9px" }}
            >
              Suscribir
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(201,168,76,0.08)" }}
        >
          <p className="text-[10px]" style={{ color: "rgba(240,232,216,0.25)", letterSpacing: "0.05em" }}>
            © 2025 OLOKUN Botánica Sagrada. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Privacidad", "Términos", "Envíos", "Devoluciones"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-[10px] transition-colors"
                style={{ color: "rgba(240,232,216,0.25)", letterSpacing: "0.05em" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "rgba(201,168,76,0.6)")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(240,232,216,0.25)")}
              >
                {l}
              </a>
            ))}
          </div>
          <p className="text-[10px]" style={{ color: "rgba(240,232,216,0.2)" }}>
            Ashé · Que Olokun te bendiga
          </p>
        </div>
      </div>
    </footer>
  );
}
