import React from 'react';
import CursorGlow from './components/CursorGlow';
import Preloader from './components/Preloader';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EarthBackground from './components/EarthBackground';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';

// Single-page site: Home · Services · Projects · Vision · About · Contact
export default function App() {
  return (
    <>
      <Preloader />
      <CursorGlow />
      <BackToTop />
      <ScrollProgress />
      <EarthBackground />   {/* fixed Earth + satellite: stays while the page scrolls */}
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Home />
      </main>
      <Footer />
    </>
  );
}
