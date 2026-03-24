'use client';

import { AnimatedText } from '@/components/ui/AnimatedText';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export default function Method() {
  return (
    <section id="metodo" className="relative py-24 px-6 bg-[#050508] border-y border-[#111] flex justify-center">
      <div className="max-w-6xl w-full">
        <div className="mb-12 md:mb-16 max-w-2xl text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 md:mb-6 leading-tight">
            <AnimatedText text="Trading con técnica y cabeza." className="block text-white" />
          </h2>
          <ScrollReveal delay={0.3}>
            <p className="text-base md:text-lg text-zinc-400 font-light">
              Enseñanza desde la práctica, no desde el personaje.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Main Card */}
          <ScrollReveal delay={0.1} className="md:col-span-2">
            <div className="p-6 md:p-10 rounded-2xl glass border-white/10 hover:border-brand-accent/40 transition-all duration-500 h-full relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-6 md:mb-8 relative z-10">Mapa de procesos</h3>
              <ul className="space-y-4 md:space-y-6 text-zinc-300 font-light relative z-10">
                <li className="flex items-start gap-4">
                  <span className="text-brand-accent text-lg md:text-xl shrink-0">✦</span>
                  <span className="text-base md:text-lg leading-relaxed">Estructura de mercado y liquidez real: Entender dónde están las órdenes antes de apretar el gatillo.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-brand-accent text-lg md:text-xl shrink-0">✦</span>
                  <span className="text-base md:text-lg leading-relaxed">Identificación de pensamientos puros vs impostores: Filtrar el ruido emocional.</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>

          {/* Secondary Card */}
          <ScrollReveal delay={0.2} className="md:col-span-1">
            <div className="p-6 md:p-10 rounded-2xl glass border-white/10 hover:border-brand-accent/40 transition-all duration-500 h-full flex flex-col justify-center text-center group">
              <div className="text-4xl md:text-5xl mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500">📓</div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 md:mb-3">Bitácora Obligatoria</h3>
              <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">Bajar el Trade a la realidad. Si no está anotado, no existió.</p>
            </div>
          </ScrollReveal>

          {/* Bottom Card */}
          <ScrollReveal delay={0.3} className="md:col-span-3">
            <div className="p-6 md:p-10 rounded-2xl glass border-white/10 hover:border-brand-accent/20 transition-all duration-500 flex flex-col md:flex-row items-center gap-8 md:gap-10 group">
              <div className="md:w-1/2">
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 md:mb-4">Psicotrading real</h3>
                <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed">
                  Gestión de traumas y bloqueos operativos. Humildad ante el mercado: operar sin ego y 
                  con disciplina absoluta (el único escudo contra el miedo).
                </p>
              </div>
              <div className="md:w-1/2 grid grid-cols-2 gap-3 md:gap-4 w-full">
                <div className="p-4 md:p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center hover:border-brand-accent/30 transition-colors">
                  <div className="text-brand-accent font-bold text-xl md:text-2xl mb-1">Sin Ego</div>
                  <div className="text-[10px] md:text-xs uppercase tracking-widest text-zinc-500">Mentalidad</div>
                </div>
                <ScrollReveal delay={0.1}>
                  <div className="p-4 md:p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center hover:border-gold/30 transition-colors">
                    <div className="text-[#FFD700] font-bold text-xl md:text-2xl mb-1">Disciplina</div>
                    <div className="text-[10px] md:text-xs uppercase tracking-widest text-zinc-500">Escudo</div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
