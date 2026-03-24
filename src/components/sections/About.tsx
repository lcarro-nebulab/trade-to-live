'use client';

import { AnimatedText } from '@/components/ui/AnimatedText';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#050508] border-y border-[#111] flex justify-center">
      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center gap-10 md:gap-16">
        <ScrollReveal className="w-full md:w-1/2" direction="left">
          <div className="relative aspect-square rounded-2xl overflow-hidden glass border-white/10 glow-cyan group">
            <img 
              src="/trading_mindset_abstract_dark_1774357088208.png" 
              alt="Mindset Visualization" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
          </div>
        </ScrollReveal>

        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            <AnimatedText text="Experiencia real." className="block text-white" />
          </h2>

          <div className="space-y-4 text-base md:text-lg text-zinc-300 font-light leading-relaxed">
            <ScrollReveal delay={0.1}>
              <p className="font-semibold text-brand-accent drop-shadow-[0_0_8px_rgba(0,229,255,0.3)]">Opera todos los días.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="border-l-2 border-brand-accent/30 pl-5 md:pl-6">
                Vive del trading tras años de aprendizaje a base de prueba, error y traumas de mercado.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="border-l-2 border-brand-accent/30 pl-5 md:pl-6">
                Enseña desde la práctica, no desde el personaje. Sin falsas promesas ni urgencias.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <p className="border-l-2 border-brand-accent/30 pl-5 md:pl-6">
                Un sistema diseñado para dominar lo técnico y fortalecer lo emocional.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
