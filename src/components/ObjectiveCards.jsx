import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Rocket, ShieldCheck } from 'lucide-react';
import { useContent } from '../data/ContentContext';

const EASE = [0.22, 1, 0.36, 1];
const icons = [Target, Lightbulb, Rocket, ShieldCheck];

/** Numbered 2x2 cards, each flies in from alternating sides. */
export default function ObjectiveCards() {
  const { objectives } = useContent();
  return (
    <div className="obj-grid">
      {objectives.map((o, i) => { const Icon = icons[i % icons.length]; return (
        <motion.div key={i} className="obj-card" initial={{ opacity: 0, x: i % 2 ? 40 : -40, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: .3 }} transition={{ duration: .8, delay: i * 0.1, ease: EASE }} whileHover={{ y: -6 }}>
          <span className="obj-num">{String(i + 1).padStart(2, '0')}</span>
          <span className="obj-ico"><Icon size={22} /></span>
          <p>{o}</p>
        </motion.div>
      ); })}
    </div>
  );
}
