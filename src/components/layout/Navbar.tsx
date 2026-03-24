'use client';

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-semibold tracking-wider text-lg uppercase text-[#00D2FF]"
        >
          Trade To Live
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#94a3b8]">
          <Link href="#metodo" className="hover:text-[#00D2FF] transition-colors">Método</Link>
          <Link href="#comunidad" className="hover:text-[#00D2FF] transition-colors">Comunidad</Link>
          <Link href="#para-quien" className="hover:text-[#00D2FF] transition-colors">Para quién</Link>
          <Link href="#about" className="hover:text-[#00D2FF] transition-colors">Sobre mí</Link>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded border border-[#1a1a1a] hover:bg-[#0a0a0a] transition-colors"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menú</span>
          <div className="w-5 h-5 relative">
            <div
              className={`absolute left-0 top-1 h-[2px] w-5 bg-[#94a3b8] transition-transform ${
                open ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <div
              className={`absolute left-0 top-2.5 h-[2px] w-5 bg-[#94a3b8] transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <div
              className={`absolute left-0 top-4 h-[2px] w-5 bg-[#94a3b8] transition-transform ${
                open ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </div>
        </button>

        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <Link 
            href="#contacto" 
            className="px-5 py-2.5 rounded bg-[#00D2FF] text-black font-semibold hover:bg-[#33DDFF] transition-colors"
          >
            Sumarme
          </Link>
        </div>
      </div>

      {open ? (
        <div className="md:hidden border-t border-[#111] bg-[#000000]">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-4 text-sm">
            <Link
              href="#metodo"
              onClick={() => setOpen(false)}
              className="text-zinc-300 hover:text-[#00D2FF] transition-colors"
            >
              Método
            </Link>
            <Link
              href="#comunidad"
              onClick={() => setOpen(false)}
              className="text-zinc-300 hover:text-[#00D2FF] transition-colors"
            >
              Comunidad
            </Link>
            <Link
              href="#para-quien"
              onClick={() => setOpen(false)}
              className="text-zinc-300 hover:text-[#00D2FF] transition-colors"
            >
              Para quién
            </Link>
            <Link
              href="#about"
              onClick={() => setOpen(false)}
              className="text-zinc-300 hover:text-[#00D2FF] transition-colors"
            >
              Sobre mí
            </Link>
            <Link
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-1 px-5 py-3 bg-[#00D2FF] text-black font-semibold rounded text-center hover:bg-[#33DDFF] transition-colors"
            >
              Sumarme
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
