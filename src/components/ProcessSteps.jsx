import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Crosshair, Cpu, PackageCheck } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];
const steps = [
  { icon: Search, title: 'Understand', text: 'We study your requirement, site and data needs.' },
  { icon: Crosshair, title: 'Capture', text: 'Field survey, drone, DGPS or scanning gathers precise data.' },
  { icon: Cpu, title: 'Process', text: 'GIS, CAD and image processing turn raw data into insight.' },
  { icon: PackageCheck, title: 'Deliver', text: 'Maps, drawings and applications ready to use.' }
];

/** Four-step "how we work" strip. The connector draws across, then each step pops in. */
export default function ProcessSteps() {
  const reduce = useReducedMotion();
  return (
    <motion.ol className="process" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.28, delayChildren: 0.1 } } }}>
      <motion.i className="process-line" variants={{ hidden: { scaleX: reduce ? 1 : 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease: EASE } } }} />
      {steps.map((s, i) => (
        <motion.li key={s.title} className="process-step"
          variants={{ hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 30, scale: reduce ? 1 : 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } } }}>
          <span className="process-ico"><s.icon size={24} /><b>{String(i + 1).padStart(2, '0')}</b></span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </motion.li>
      ))}
    </motion.ol>
  );
}
