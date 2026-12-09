import React, { useEffect, useRef } from 'react';

/** Soft light that follows the mouse (desktop only). */
export default function CursorGlow() {
  const el = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf;
    const mv = (e) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      if (el.current) el.current.style.transform = `translate(${cx - 250}px, ${cy - 250}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', mv, { passive: true }); loop();
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(raf); };
  }, []);
  return <div className="cursor-glow" ref={el} aria-hidden="true" />;
}
