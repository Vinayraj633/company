import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/** Words slide up out of a mask one after another. */
export default function SplitText({ text, className = '', delay = 0, stagger = 0.07, as = 'span' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.span;
  const words = text.split(' ');
  return (
    <Tag className={`split ${className}`} initial="hidden" animate="show" aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay } } }}>
      {words.map((w, i) => (
        <span className="split-mask" key={i} aria-hidden="true">
          <motion.span className="split-word"
            variants={{ hidden: { y: reduce ? 0 : '110%', rotate: reduce ? 0 : 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } } }}>
            {w}
          </motion.span>{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
