import React from 'react';
import { MoveUpRight, MapPin } from 'lucide-react';
import { nav, services, company, asset } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div><div className="eyebrow">SURVE INFOTECH PVT. LTD.</div><h2>Let's build what's <span>next.</span></h2></div>
        <a href="#contact" className="round-link" aria-label="Contact us"><MoveUpRight /></a>
      </div>
      <div className="container footer-cols">
        <div>
          <img className="foot-logo logo-night" src={asset('surve-logo-night.png')} alt="Surve Infotech" />
          <img className="foot-logo logo-day" src={asset('surve-logo-day.png')} alt="Surve Infotech" />
          <p className="muted">Engineering precision and innovative IT-enabled solutions since {company.founded}.</p>
          <p className="muted foot-loc"><MapPin size={16} /> {company.location}</p>
        </div>
        <div><h4>Explore</h4>{nav.map((n) => <a key={n.href} href={n.href}>{n.name}</a>)}</div>
        <div><h4>Our Expertise</h4>{services.map((s) => <a key={s.slug} href="#services">{s.name}</a>)}</div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Surve Infotech Pvt. Ltd. All rights reserved.</span>
        <span>Engineering · GIS · Digital Innovation</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
      </div>
    </footer>
  );
}
