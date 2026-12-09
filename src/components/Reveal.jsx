import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];
const from = {
  up: { y: 40 }, down: { y: -40 }, left: { x: -50 }, right: { x: 50 }, zoom: { scale: 0.92 }, none: {}
};

/** Scroll reveal. direction: up | down | left | right | zoom */
export default function Reveal({ children, className = '', delay = 0, direction = 'up' }) {
  const reduce = useReducedMotion();
  const start = reduce ? {} : from[direction] || from.up;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...start }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
