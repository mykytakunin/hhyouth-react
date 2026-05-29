export const ease = [0.16, 1, 0.3, 1] as const;
export const reveal = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.85, ease } }
};
export const stagger = { visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } };
