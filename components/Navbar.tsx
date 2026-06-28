"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Origen", href: "#origen" },
    { label: "Rituales", href: "#rituales" },
    { label: "Botánica", href: "#botanica" },
    { label: "Esencias", href: "#esencias" },
    { label: "Consulta", href: "#consulta" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(10, 9, 6, 0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-none">
            <span
              className="font-display text-2xl tracking-widest"
              style={{ color: "var(--gold)", letterSpacing: "0.3em" }}
            >
              OLOKUN
            </span>
            <span
              className="text-[9px] tracking-[0.4em] uppercase"
              style={{ color: "rgba(240,232,216,0.45)", letterSpacing: "0.45em" }}
            >
              Botánica Sagrada
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-5">
            <button
              className="hidden md:flex items-center gap-2 nav-link"
              aria-label="Carrito"
            >
              <ShoppingBag size={16} strokeWidth={1.5} style={{ color: "var(--gold)" }} />
              <span
                className="text-[10px] tracking-widest"
                style={{ color: "var(--gold)" }}
              >
                0
              </span>
            </button>
            <button
              className="hidden md:block btn-primary text-[10px]"
              style={{ padding: "0.6rem 1.5rem" }}
            >
              Iniciar Ritual
            </button>
            {/* Mobile menu btn */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
              style={{ color: "var(--gold)" }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8 transition-all duration-500 md:hidden"
        style={{
          background: "rgba(10,9,6,0.97)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "all" : "none",
          backdropFilter: "blur(20px)",
        }}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setMobileOpen(false)}
            className="font-display text-3xl tracking-widest"
            style={{ color: "var(--cowrie)" }}
          >
            {l.label}
          </a>
        ))}
        <button className="btn-primary mt-4">Iniciar Ritual</button>
      </div>
    </>
  );
}
