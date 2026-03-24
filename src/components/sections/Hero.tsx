'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { AnimatedText } from '@/components/ui/AnimatedText';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center px-6 overflow-hidden bg-[#000000]">
      {/* Subtle futuristic grid */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,210,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,210,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      
      {/* Dynamic Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-brand-accent/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Vignette — grid fades to black at edges */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, #000000 100%)',
        }}
      />
      {/* Bottom fade */}
      <div aria-hidden className="absolute bottom-0 left-0 right-0 h-40 z-0 pointer-events-none bg-gradient-to-t from-black to-transparent" />

      <div className="max-w-6xl mx-auto w-full relative z-10 pt-20 pb-16 md:pt-24 md:pb-20">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-10 md:mb-14"
        >
          <span className="w-6 h-px bg-[#00D2FF]" />
          <span className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-[#00D2FF] uppercase drop-shadow-[0_0_8px_rgba(0,210,255,0.5)]">
            Day trading · Scalping · Psicotrading
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tight leading-[1.05] mb-8 md:mb-10">
          <AnimatedText 
            text="Trading con" 
            startDelay={0.05} 
            className="block text-white" 
          />
          <div className="flex flex-wrap gap-x-3 md:gap-x-4">
            <AnimatedText 
              text="técnica y" 
              startDelay={0.3} 
              className="text-white"
            />
            <AnimatedText 
              text="criterio." 
              startDelay={0.5} 
              className="text-brand-accent drop-shadow-[0_0_25px_rgba(0,229,255,0.35)]"
            />
          </div>
          <AnimatedText
            text="Control emocional."
            startDelay={0.8}
            className="block text-zinc-400 mt-2 md:mt-4 text-2xl sm:text-3xl md:text-6xl"
          />
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 1.15, duration: 0.6, ease: 'easeOut' }}
          className="max-w-lg text-base md:text-xl text-zinc-300 mb-10 md:mb-14 font-light leading-relaxed"
        >
          Bienvenido a la manera más difícil de hacer plata fácil. Profesionales para traders 
          discrecionales que buscan estructura, bitácora y consistencia real.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.55, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-start gap-4"
        >
          <Link
            href="#comunidad"
            className="px-8 py-4 bg-white text-black font-semibold rounded hover:bg-zinc-200 transition-colors"
          >
            Entrar a la comunidad
          </Link>
          <Link
            href="#contacto"
            className="px-8 py-4 border border-[#2a2a2a] text-[#a1a1aa] font-medium rounded hover:border-[#444] hover:text-white transition-colors"
          >
            Aplicar a mentoría
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
