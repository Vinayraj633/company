import React, { useEffect, useState } from 'react';

/** Rotating typed phrases. */
export default function Typewriter({ words, speed = 70, pause = 1600 }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState('');
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTxt(words[0]); return; }
    const full = words[i % words.length];
    let t;
    if (!del && txt === full) t = setTimeout(() => setDel(true), pause);
    else if (del && txt === '') { setDel(false); setI(i + 1); }
    else t = setTimeout(() => setTxt(del ? full.slice(0, txt.length - 1) : full.slice(0, txt.length + 1)), del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [txt, del, i, words, speed, pause]);
  return <span className="typer">{txt}<i className="caret" /></span>;
}
