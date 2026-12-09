import React from 'react';
import { motion } from 'framer-motion';
import { Award, CalendarDays, Layers } from 'lucide-react';
import Counter from './Counter';

const EASE = [0.22, 1, 0.36, 1];
const items = [
  { to: 30, suffix: '+', label: 'Years of excellence', Icon: Award },
  { to: 1995, suffix: '', label: 'Established', Icon: CalendarDays },
  { to: 5, suffix: '', label: 'Core service categories', Icon: Layers }
];

export default function StatCards() {
  return (
    <motion.div className="stat-cards" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}>
      {items.map(({ Icon, ...s }) => (
        <motion.div key={s.label} className="stat-card" whileHover={{ y: -6 }}
          variants={{ hidden: { opacity: 0, y: 30, scale: .92 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: .7, ease: EASE } } }}>
          <span className="stat-ico"><Icon size={22} /></span>
          <div className="stat-body">
            <strong><Counter to={s.to} suffix={s.suffix} /></strong>
            <small>{s.label}</small>
          </div>
          <span className="stat-bar"><i /></span>
        </motion.div>
      ))}
    </motion.div>
  );
}
