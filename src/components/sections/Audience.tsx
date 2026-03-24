'use client';

import { AnimatedText } from '@/components/ui/AnimatedText';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const items = [
  { num: '01', text: 'sos un trader discrecional cansado de la improvisación' },
  { num: '02', text: 'sabés que el problema no es la estrategia, sino tu proceso mental' },
  { num: '03', text: 'querés dejar de ser la "liquidez" del mercado por falta de disciplina' },
  { num: '04', text: 'buscás una bitácora real y una metodología que se pueda repetir' },
];

export default function Audience() {
  return (
    <section id="para-quien" className="py-24 px-6 bg-[#000000] flex justify-center">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-14">
          <AnimatedText text="Esto es para vos si..." className="block text-white" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base md:text-lg text-zinc-400 font-light">
          {items.map((item, i) => (
            <ScrollReveal key={item.num} delay={i * 0.1}>
              <div className="flex items-center gap-4 md:gap-6 p-6 md:p-8 rounded-2xl glass border-white/10 hover:border-brand-accent/30 transition-all duration-500 group">
                <span className="text-2xl md:text-3xl font-mono text-brand-accent/20 group-hover:text-brand-accent/50 transition-colors shrink-0">{item.num}</span>
                <p className="group-hover:text-white transition-colors">{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
