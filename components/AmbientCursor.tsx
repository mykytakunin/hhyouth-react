'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect } from 'react';

export function AmbientCursor(){
  const x = useMotionValue(-240);
  const y = useMotionValue(-240);
  const smoothX = useSpring(x, { stiffness: 70, damping: 24, mass: 0.8 });
  const smoothY = useSpring(y, { stiffness: 70, damping: 24, mass: 0.8 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!finePointer || reduced) return;

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return <motion.div className="cursor-aura" style={{ left: smoothX, top: smoothY }} aria-hidden="true" />;
}
