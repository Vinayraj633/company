import React, { useRef } from 'react';

/** Wrapper that gently pulls its child toward the cursor. */
export default function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ''; };
  return <span className="magnetic" ref={ref} onPointerMove={move} onPointerLeave={leave}>{children}</span>;
}
