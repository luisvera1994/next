"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Consulta() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    tipo: "",
    mensaje: "",
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const info = [
    { icon: MapPin, label: "Ubicación", value: "Miami, Florida · Nueva York" },
    { icon: Phone, label: "Teléfono", value: "+1 (305) 555-0174" },
    { icon: Mail, label: "Email", value: "ritual@olokun.com" },
    { icon: Clock, label: "Horarios", value: "Lun–Sáb  10am–8pm" },
  ];

  return (
    <section id="consulta" className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0a0906 0%, #051015 50%, #0a0906 100%)",
        }}
      />

      {/* Ocean floor glow */}
      <div
        className="absolute bottom-0 inset-x-0 h-80 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(5,21,32,0.6))",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          className="text-center mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease",
          }}
        >
          <p className="text-[10px] uppercase tracking-[0.5em] mb-5" style={{ color: "var(--gold)" }}>
            Consulta Espiritual
          </p>
          <h2 className="font-display mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--cowrie)" }}>
            Inicia tu{" "}
            <span className="font-display italic" style={{ color: "var(--gold)" }}>Camino</span>
          </h2>
          <p style={{ color: "rgba(240,232,216,0.45)", fontSize: "0.85rem", letterSpacing: "0.05em" }}>
            Nuestros sacerdotes y curanderos te guiarán en el camino de Olokun
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Info panel */}
          <div
            className="md:col-span-2"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.9s ease 0.2s",
            }}
          >
            <div className="space-y-8 mb-12">
              {info.map((item, i) => (
                <div key={i} className="flex gap-5">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ border: "1px solid rgba(201,168,76,0.25)" }}
                  >
                    <item.icon size={16} strokeWidth={1.2} style={{ color: "var(--gold)" }} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.4em] mb-1" style={{ color: "rgba(201,168,76,0.6)" }}>
                      {item.label}
                    </p>
                    <p className="text-sm" style={{ color: "rgba(240,232,216,0.7)" }}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative cowrie pattern */}
            <div
              className="py-10 px-8"
              style={{ background: "rgba(5,21,32,0.5)", border: "1px solid rgba(201,168,76,0.1)" }}
            >
              <div className="flex justify-center mb-6">
                <svg viewBox="0 0 80 80" width="60" height="60" opacity="0.6">
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const a = (i / 6) * Math.PI * 2;
                    return (
                      <ellipse
                        key={i}
                        cx={40 + Math.cos(a) * 28}
                        cy={40 + Math.sin(a) * 28}
                        rx="5"
                        ry="9"
                        transform={`rotate(${(a * 180) / Math.PI + 90}, ${40 + Math.cos(a) * 28}, ${40 + Math.sin(a) * 28})`}
                        fill="#f5ede0"
                        stroke="#c9a84c"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  <circle cx="40" cy="40" r="8" fill="none" stroke="#c9a84c" strokeWidth="0.8" />
                </svg>
              </div>
              <p
                className="text-center font-display italic"
                style={{ color: "rgba(240,232,216,0.5)", fontSize: "0.95rem", lineHeight: "1.8" }}
              >
                "Que las aguas profundas de Olokun guíen tu consulta hacia la verdad"
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div
            className="md:col-span-3"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: "all 0.9s ease 0.3s",
            }}
          >
            {sent ? (
              <div
                className="h-full flex flex-col items-center justify-center py-20 text-center glass-card p-12"
              >
                <svg viewBox="0 0 60 60" width="60" height="60" className="mb-6 wave-float">
                  <ellipse cx="30" cy="30" rx="20" ry="28" fill="none" stroke="#c9a84c" strokeWidth="1" />
                  <line x1="30" y1="12" x2="30" y2="48" stroke="#c9a84c" strokeWidth="0.5" opacity="0.6" />
                  {[18, 24, 30, 36, 42].map((y, i) => (
                    <line key={i} x1="12" y1={y} x2="48" y2={y} stroke="#c9a84c" strokeWidth="0.3" opacity="0.4" />
                  ))}
                </svg>
                <h3 className="font-display text-2xl mb-4" style={{ color: "var(--gold)" }}>
                  Tu mensaje ha llegado a las profundidades
                </h3>
                <p style={{ color: "rgba(240,232,216,0.5)", fontSize: "0.875rem", lineHeight: "2" }}>
                  Uno de nuestros sacerdotes se pondrá en contacto contigo en las próximas 24 horas.
                  Que Olokun guíe tu camino.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-10 space-y-7">
                <div className="grid sm:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-[9px] uppercase tracking-[0.4em] mb-3" style={{ color: "var(--gold)", opacity: 0.7 }}>
                      Nombre
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full bg-transparent outline-none py-3 px-0 text-sm border-b transition-all"
                      style={{
                        color: "var(--cowrie)",
                        borderColor: "rgba(201,168,76,0.2)",
                        caretColor: "var(--gold)",
                      }}
                      placeholder="Tu nombre sagrado"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-[0.4em] mb-3" style={{ color: "var(--gold)", opacity: 0.7 }}>
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent outline-none py-3 px-0 text-sm border-b transition-all"
                      style={{
                        color: "var(--cowrie)",
                        borderColor: "rgba(201,168,76,0.2)",
                        caretColor: "var(--gold)",
                      }}
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-[0.4em] mb-3" style={{ color: "var(--gold)", opacity: 0.7 }}>
                    Tipo de Consulta
                  </label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                    className="w-full bg-transparent outline-none py-3 px-0 text-sm border-b"
                    style={{
                      color: formData.tipo ? "var(--cowrie)" : "rgba(240,232,216,0.3)",
                      borderColor: "rgba(201,168,76,0.2)",
                      background: "transparent",
                    }}
                  >
                    <option value="" disabled style={{ background: "#0f0e0b" }}>Selecciona tu consulta</option>
                    <option value="ritual" style={{ background: "#0f0e0b" }}>Ritual Personalizado</option>
                    <option value="lectura" style={{ background: "#0f0e0b" }}>Lectura de Caracoles</option>
                    <option value="limpieza" style={{ background: "#0f0e0b" }}>Limpieza Espiritual</option>
                    <option value="botanica" style={{ background: "#0f0e0b" }}>Botánica y Plantas</option>
                    <option value="otro" style={{ background: "#0f0e0b" }}>Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-[0.4em] mb-3" style={{ color: "var(--gold)", opacity: 0.7 }}>
                    Mensaje
                  </label>
                  <textarea
                    rows={5}
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    className="w-full bg-transparent outline-none py-3 px-0 text-sm border-b resize-none"
                    style={{
                      color: "var(--cowrie)",
                      borderColor: "rgba(201,168,76,0.2)",
                      caretColor: "var(--gold)",
                    }}
                    placeholder="Cuéntanos tu necesidad espiritual..."
                  />
                </div>

                <div className="pt-2">
                  <button type="submit" className="btn-dark w-full">
                    Enviar al Océano
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
