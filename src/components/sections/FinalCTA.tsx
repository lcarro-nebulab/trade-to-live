'use client';

import { useMemo, useState } from 'react';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export default function FinalCTA() {
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');
  const [email, setEmail] = useState('');

  const buttonLabel = useMemo(() => {
    if (status === 'submitted') return 'Listo';
    return 'Sumarme';
  }, [status]);

  return (
    <section
      id="contacto"
      className="py-24 px-6 bg-[#000000] flex justify-center text-center relative overflow-hidden border-t border-white/5"
    >
      {/* Subtle grid — same as hero for consistency */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,229,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      
      <div className="max-w-3xl w-full relative z-10 px-2 md:px-0">
        <h2 className="text-3xl md:text-6xl font-bold tracking-tight mb-6 md:mb-8">
          <AnimatedText text="Elevá tu criterio" className="block text-white" />
          <AnimatedText text="institucional." startDelay={0.3} className="block text-brand-accent" />
        </h2>

        <ScrollReveal delay={0.2}>
          <p className="text-base md:text-xl text-zinc-400 font-light mb-10 md:mb-12 max-w-xl mx-auto">
            Empezar a operar con más claridad. Entrar a la comunidad.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.35}>
          <form
            className="max-w-md mx-auto flex flex-col gap-4 relative"
            onSubmit={(e) => {
              e.preventDefault();
              setStatus('submitted');
            }}
          >
            <div className="absolute inset-x-0 -top-20 -bottom-20 bg-brand-accent/5 blur-[60px] rounded-full pointer-events-none" />
            <input
              type="email"
              placeholder="Tu correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Tu correo electrónico"
              className="w-full px-5 py-4 glass border-white/10 rounded-xl text-white outline-none focus:border-brand-accent transition-all font-light placeholder:text-zinc-600 relative z-10"
              required
            />
            <button
              type="submit"
              className="w-full px-8 py-5 bg-white text-black font-bold rounded-xl hover:bg-brand-accent transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl relative z-10"
            >
              {buttonLabel}
            </button>

            {status === 'submitted' ? (
              <p className="text-sm text-brand-accent mt-4">Correo recibido. Te contactaremos pronto.</p>
            ) : null}
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
