import React, { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
export default function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: .6 });
  useEffect(() => {
    if (!seen || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: v => { el.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [seen, to, suffix]);
  return <span ref={ref}>{to + suffix}</span>;
}
