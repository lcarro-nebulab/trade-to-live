'use client';

import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  startDelay?: number;
  charDelay?: number;
}

export function AnimatedText({
  text,
  className,
  startDelay = 0,
  charDelay = 0.018,
}: AnimatedTextProps) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : undefined }}
          initial={{ opacity: 0, y: 8, filter: 'blur(10px)', scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
          viewport={{ once: true, amount: 0 }}
          transition={{
            delay: startDelay + i * charDelay,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}
