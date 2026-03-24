'use client';

import { AnimatedText } from '@/components/ui/AnimatedText';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export default function Offer() {
  return (
    <section id="comunidad" className="py-24 px-6 bg-[#000000] flex justify-center text-center">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          <AnimatedText text="Menos ruido. Más claridad." className="block text-white" />
        </h2>

        <ScrollReveal delay={0.2}>
          <p className="text-base md:text-xl text-zinc-400 font-light mb-2 md:mb-3 max-w-2xl mx-auto">
            Un espacio para trabajar operativa, criterio y control emocional.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-sm md:text-lg text-zinc-500 font-light mb-10 md:mb-16 max-w-2xl mx-auto">
            Comunidad para traders que quieren tomarse esto en serio.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <ScrollReveal delay={0.1} direction="left">
            <div className="group p-6 md:p-10 rounded-2xl glass border-white/10 hover:border-brand-accent/40 hover:-translate-y-2 glow-cyan transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 md:p-8 text-brand-accent/10 font-mono text-lg md:text-xl group-hover:text-brand-accent/20 transition-colors">01</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6">Comunidad</h3>
              <p className="text-zinc-400 mb-8 md:mb-12 font-light text-base md:text-lg leading-relaxed">
                El respaldo de una comunidad que entiende que el trading es un camino solitario pero 
                profesional. Análisis diario, bitácora compartida y enfoque en procesos.
              </p>
              <a
                href="#contacto"
                className="inline-block w-full text-center px-8 py-4 md:py-5 bg-brand-accent text-black font-bold rounded-xl hover:bg-cyan-300 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-brand-accent/20"
              >
                Entrar a la comunidad
              </a>
            </div>
          </ScrollReveal>
 
          <ScrollReveal delay={0.25} direction="right">
            <div className="group p-6 md:p-10 rounded-2xl glass border-white/10 hover:border-white/30 hover:-translate-y-2 glow-gold transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 md:p-8 text-white/5 font-mono text-lg md:text-xl group-hover:text-white/10 transition-colors">02</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6">Mentoría</h3>
              <p className="text-zinc-400 mb-8 md:mb-12 font-light text-base md:text-lg leading-relaxed">
                Un acompañamiento personalizado para romper el cascarón. Identificamos tus bloqueos 
                y pulimos tu sistema discrecional hasta que sea una máquina de ejecución.
              </p>
              <a
                href="#contacto"
                className="inline-block w-full text-center px-8 py-4 md:py-5 bg-transparent border-2 border-white/10 text-white font-bold rounded-xl hover:border-white/40 hover:bg-white/5 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Aplicar a mentoría
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
