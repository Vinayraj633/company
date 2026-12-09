import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flag, Code2, Pencil, Map, Crosshair, HeartPulse, Pickaxe, Plane, Building2, BadgeCheck } from 'lucide-react';

const icons = [Flag, Code2, Pencil, Map, Crosshair, HeartPulse, Pickaxe, Plane, Building2, BadgeCheck];

/**
 * Milestones that slide sideways while you scroll the page down.
 * The block "sticks" under the header, the cards travel left as you scroll, and when the last
 * card (2025) is reached the block lets go and the page carries on down.
 */
export default function JourneyTimeline({ items }) {
  const wrap = useRef(null);   // tall element that creates the scroll distance
  const inner = useRef(null);  // sticky element
  const box = useRef(null);    // horizontally moving viewport
  const bar = useRef(null);    // progress line
  const [p, setP] = useState(0);
  const state = useRef({ travel: 0, top: 90 });

  const apply = () => {
    const w = wrap.current, b = box.current, i = inner.current; if (!w || !b || !i) return;
    const { travel, top } = state.current;
    const r = w.getBoundingClientRect();
    const prog = travel > 0 ? Math.min(Math.max((top - r.top) / travel, 0), 1) : 0;
    b.scrollLeft = prog * travel;
    if (bar.current) bar.current.style.transform = `scaleX(${prog})`;
    setP((old) => (Math.abs(old - prog) > 0.004 ? prog : old));
  };

  const measure = () => {
    const w = wrap.current, b = box.current, i = inner.current; if (!w || !b || !i) return;
    const travel = Math.max(0, b.scrollWidth - b.clientWidth);
    state.current = { travel, top: parseFloat(getComputedStyle(i).top) || 90 };
    w.style.height = `${i.offsetHeight + travel}px`;
    apply();
  };

  useEffect(() => {
    measure();
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(apply); };
    const ro = new ResizeObserver(measure);
    ro.observe(box.current); ro.observe(inner.current);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 600); // after fonts / images settle
    return () => { cancelAnimationFrame(raf); clearTimeout(t); ro.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', measure); };
  }, [items.length]);

  // arrows move the page, which moves the cards
  const step = (dir) => {
    const card = box.current.querySelector('.ms-card');
    const dist = (card ? card.offsetWidth + 14 : 260) * dir;
    window.scrollBy({ top: dist, behavior: 'smooth' });
  };

  return (
    <div className="ms" ref={wrap}>
      <div className="ms-sticky" ref={inner}>
        <div className="ms-bar">
          <span className="ms-hint">Keep scrolling to explore ↓</span>
          <div className="ms-arrows">
            <button type="button" onClick={() => step(-1)} disabled={p <= 0.005} aria-label="Earlier milestones"><ChevronLeft size={18} /></button>
            <button type="button" onClick={() => step(1)} disabled={p >= 0.995} aria-label="Later milestones"><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="ms-scroll" ref={box} aria-label="Company milestones">
          <ol className="ms-track">
            <i className="ms-line" />
            {items.map((m, i) => {
              const Icon = icons[i % icons.length];
              const latest = i === items.length - 1;
              return (
                <motion.li key={m.year + m.title} className={`ms-card${latest ? ' latest' : ''}${m.description && m.description.length > 170 ? ' wide' : ''}`}
                  initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6, delay: Math.min(i, 4) * 0.07 }}>
                  <span className="ms-dot" />
                  <span className="ms-ico"><Icon size={20} /></span>
                  <strong>{m.year}</strong>
                  <h3>{m.title}</h3>
                  {m.description && <p>{m.description}</p>}
                  <span className="ms-ghost" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </motion.li>
              );
            })}
          </ol>
        </div>
        <div className="ms-progress" aria-hidden="true"><i ref={bar} /></div>
      </div>
    </div>
  );
}
