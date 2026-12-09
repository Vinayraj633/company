import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: .3 });
  return <div className="progress" aria-hidden="true"><motion.i style={{ scaleX }} /></div>;
}
