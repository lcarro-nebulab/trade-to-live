'use client';

import { AnimatedText } from '@/components/ui/AnimatedText';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export default function Problem() {
  return (
    <section id="problema" className="py-24 px-6 bg-[#000000] relative flex justify-center overflow-hidden border-b border-white/5">
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150%] bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.06)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-4xl w-full relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-12 md:mb-20 text-center">
          <AnimatedText text="El problema no siempre" className="block text-white" />
          <AnimatedText text="es la estrategia." startDelay={0.32} className="block bg-gradient-to-r from-brand-accent to-brand-accent/40 bg-clip-text text-transparent" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12 text-lg md:text-xl text-zinc-300 font-light">
            <ScrollReveal delay={0.05} direction="left">
              <div className="border-l-2 border-brand-accent/30 pl-8">
                <strong className="text-white font-medium block mb-3 text-2xl">
                  La mayoría no pierde por falta de información.
                </strong>
                <p className="leading-relaxed">
                  Pierde por procesos mentales manchados por la codicia. Si te enfocás solo en "querer comer" 
                  (el resultado) y no en cocinar bien el pollo (el proceso), el Trade ya nació mal.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} direction="left">
              <div className="border-l-2 border-brand-accent/30 pl-8">
                <p className="leading-relaxed">
                  Como traders discrecionales, nuestras acciones son impulsos de nuestras ideas. 
                  Si tu proceso mental está sucio, tu ejecución será errática. Operar sin bitácora 
                  es jugar a la timba.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.35} direction="right" className="relative group">
            <div className="absolute inset-0 bg-brand-accent/20 blur-[100px] rounded-full group-hover:bg-brand-accent/30 transition-all duration-700" />
            <div className="relative p-10 md:p-12 rounded-[2.5rem] glass border-brand-accent/20 glow-cyan">
              <p className="text-2xl md:text-4xl text-white font-medium leading-[1.15]">
                "En el trading, o tenés disciplina y un plan, o sos la <span className="text-brand-accent underline decoration-brand-accent/30 underline-offset-8">liquidez</span> del que sí los tiene."
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
