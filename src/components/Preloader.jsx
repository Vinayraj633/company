import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { asset } from '../data/siteData';

/** Short branded splash shown once per visit. */
export default function Preloader() {
  const [show, setShow] = useState(() => { try { return !sessionStorage.getItem('surve-splash'); } catch { return true; } });
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => { setShow(false); try { sessionStorage.setItem('surve-splash', '1'); } catch {} }, 1700);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="preloader" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <motion.img src={asset('surve-logo-night.png')} alt="Surve Infotech" initial={{ opacity: 0, y: 14, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .8 }} />
          <div className="pre-bar"><i /></div>
          <small>LOADING EXPERIENCE</small>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
