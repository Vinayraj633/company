import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import SplitText from '../components/SplitText';
import Typewriter from '../components/Typewriter';
import Magnetic from '../components/Magnetic';
import Tilt from '../components/Tilt';
import ContactForm from '../components/ContactForm';
import JourneyTimeline from '../components/JourneyTimeline';
import StatCards from '../components/StatCards';
import ObjectiveCards from '../components/ObjectiveCards';
import ProcessSteps from '../components/ProcessSteps';
import { technology, asset } from '../data/siteData';
import { useContent } from '../data/ContentContext';

export default function Home() {
  const { company, services, milestones, projects, contact, vision } = useContent();
  // the loading splash only shows on the first visit, so start the hero sooner afterwards
  let seen = false; try { seen = !!sessionStorage.getItem('surve-splash'); } catch {}
  const b = seen ? 0.15 : 1.7;
  return (
    <div className="home" id="top">
      {/* ===== HOME ===== */}
      <section className="hero-v2" id="home" data-earth="left">
        <div className="hero-side">
          <motion.div className="eyebrow" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: b }}><span className="pulse-dot"></span>ENGINEERING · GIS · DIGITAL INNOVATION</motion.div>
          <h1 className="hero-name" aria-label="Surve Infotech Pvt. Ltd.">
            <SplitText text="Surve" delay={b + 0.1} /><br /><SplitText text="Infotech" delay={b + 0.25} /><br />
            <span className="hero-grad"><SplitText text="Pvt. Ltd." delay={b + 0.4} /></span>
          </h1>
          <motion.p className="hero-type" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: b + 0.7 }}>
            We deliver <Typewriter words={['GIS & Mapping', 'Drone Surveys', 'Software Development', 'CAD Engineering', 'Remote Sensing']} />
          </motion.p>
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: b + 0.8 }}>{company.description}</motion.p>
          <motion.div className="btn-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: b + 1 }}>
            <Magnetic><a href="#services" className="btn">Explore Our Services <ArrowRight size={17} /></a></Magnetic>
            <Magnetic><a href="#contact" className="btn ghost">Get in touch</a></Magnetic>
          </motion.div>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: b + 1.3 }}><span>MAHARASHTRA, INDIA</span><a href="#services" className="scroll-cue"><i className="mouse"><b /></i> SCROLL TO EXPLORE</a></motion.div>
        </div>
        <div className="hero-coordinate">18° 42' N 74° 14' E</div>
      </section>

      {/* CAPABILITY TICKERS */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">{[...services, ...services].map((sv, i) => <span key={i}>{sv.name}</span>)}</div>
      </div>
      <div className="marquee reverse" aria-hidden="true">
        <div className="marquee-track">{[...technology, ...technology].map((t, i) => <span key={i}>{t.name}</span>)}</div>
      </div>

      {/* ===== SERVICES (5 cards + how we work) ===== */}
      <section className="sx" id="services" data-earth="right">
        <div className="side-col">
          <Reveal className="sec-head">
            <div><h2 className="display">Our core <span>services</span></h2></div>
            <p className="sx-text">{company.servicesIntro}</p>
          </Reveal>
          <div className="svc-grid">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08} direction="zoom">
                <Tilt><article className="svc-tile">
                  <div className="svc-tile-img"><img src={s.image} alt={s.name} loading="lazy" /><span className="svc-no">{String(i + 1).padStart(2, '0')}</span></div>
                  <div className="svc-tile-body"><h3>{s.name}</h3><p>{s.short}</p></div>
                </article></Tilt>
              </Reveal>
            ))}
          </div>

          <Reveal className="how-head">
            <div className="eyebrow">HOW WE WORK</div>
            <h3 className="how-title">From requirement to <span>delivery</span></h3>
          </Reveal>
          <ProcessSteps />
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section className="sx sx-projects" id="projects" data-earth="left">
        <div className="side-col">
          <Reveal className="sec-head">
            <div><h2 className="display">Project <span>showcase</span></h2></div>
            <p className="note" style={{ margin: 0 }}>Illustrative capability showcases — replace with verified company case studies before launch.</p>
          </Reveal>
          <div className="proj-bento">
            {projects.map((p, i) => (
              <Reveal key={p.slug} direction={i % 2 ? 'right' : 'left'}>
                <Tilt><article className="proj-card">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <div><small>{p.category.toUpperCase()}</small><h3>{p.title}</h3></div>
                </article></Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VISION ===== */}
      <section className="sx" id="vision" data-earth="right">
        <div className="side-col">
          <Reveal className="sec-head">
            <div><h2 className="display">Driven by purpose. <span>Built on trust.</span></h2></div>
            <p className="sx-text">{vision}</p>
          </Reveal>
          <ObjectiveCards />
        </div>
      </section>

      {/* ===== ABOUT US (just before Contact) ===== */}
      <section className="sx" id="about" data-earth="left">
        <div className="side-col">
          <div className="about-split">
            <Reveal direction="left" className="about-copy">
              
              <h2 className="display">Three decades of <span>IT solutions excellence</span></h2>
              <p className="sx-text">{company.about}</p>
              <ul className="about-tags" aria-label="What we do">
                {['Software development', 'GIS & geospatial', 'Digitization', 'Drone & DGPS surveys'].map((t) => <li key={t}><CheckCircle2 size={16} />{t}</li>)}
              </ul>
            </Reveal>
            <Reveal direction="right" className="about-collage">
              <figure className="ac ac-main"><img src={asset('images/about-main.jpg')} alt="Drone survey over a river valley with a GIS overlay" /></figure>
              <figure className="ac ac-drone"><img src={asset('images/about-drone.jpg')} alt="Survey drone in flight" loading="lazy" /><figcaption>Drone surveys</figcaption></figure>
              <figure className="ac ac-gis"><img src={asset('images/about-gis.jpg')} alt="3D terrain mesh generated from survey data" loading="lazy" /><figcaption>Terrain &amp; GIS</figcaption></figure>
              <span className="float-badge"><b>Since</b>{company.founded}</span>
            </Reveal>
          </div>
          <StatCards />
          <Reveal className="how-head">
            <div className="eyebrow">OUR JOURNEY</div>
            <h3 className="how-title ms-title">Milestones that <span>define us</span></h3>
          </Reveal>
          <JourneyTimeline items={milestones} />
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="sx sx-last" id="contact" data-earth="right">
        <div className="side-col">
          <div className="contact-split">
            <Reveal direction="left">
              
              <h2 className="display">Let's build the <span>future together.</span></h2>
              <p className="sx-text">Connect with our team to discuss your engineering, GIS, drone survey or software requirements.</p>
              <div className="cinfo-list">
                <div className="cinfo-pill"><span><MapPin size={18} /></span><div><small>LOCATION</small><b>{contact.location}</b></div></div>
                <div className="cinfo-pill"><span><Mail size={18} /></span><div><small>EMAIL</small><b>{contact.email}</b></div></div>
                <div className="cinfo-pill"><span><MessageCircle size={18} /></span><div><small>PHONE</small><b>{contact.phone}</b></div></div>
              </div>
            </Reveal>
            <Reveal direction="right"><ContactForm /></Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
