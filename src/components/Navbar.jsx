import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { nav, asset } from '../data/siteData';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('top');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    fn(); window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // highlight the link of the section currently under the header
  useEffect(() => {
    const ids = nav.map((n) => (n.id === 'top' ? 'home' : n.id));
    const onScroll = () => {
      const line = window.scrollY + 140;
      let cur = 'top';
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.offsetTop <= line) cur = id === 'home' ? 'top' : id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
      setActive(cur);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // lock page scroll while the mobile menu is open
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);

  const go = (e, href) => {
    e.preventDefault(); setOpen(false);
    const id = href.slice(1);
    const el = id === 'top' ? null : document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); else window.scrollTo({ top: 0, behavior: 'smooth' });
    try { history.replaceState(null, '', href); } catch {}
  };

  return (
    <motion.header className={`nav-wrap ${scrolled || open ? 'solid' : ''}`} initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, delay: .2, ease: [.22, 1, .36, 1] }}>
      <nav className="nav container">
        <a href="#top" onClick={(e) => go(e, '#top')} className="brand" aria-label="Surve Infotech home">
          <img className="logo-night" src={asset('surve-logo-night.png')} alt="Surve Infotech" />
          <img className="logo-day" src={asset('surve-logo-day.png')} alt="Surve Infotech" />
        </a>
        <div className={`nav-links ${open ? 'show' : ''}`}>
          {nav.map((l, i) => (
            <motion.span key={l.href} className="nav-item" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45 + i * .06 }}>
              <a href={l.href} className={active === l.id ? 'active' : ''} onClick={(e) => go(e, l.href)}>{l.name}</a>
            </motion.span>
          ))}
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
    </motion.header>
  );
}
