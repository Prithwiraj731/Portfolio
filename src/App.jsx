import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import DigitalPresence from './components/DigitalPresence';
import Cta from './components/Cta';
import Footer from './components/Footer';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#privacy-policy') {
        setCurrentPage('privacy');
      } else if (hash === '#terms-of-service') {
        setCurrentPage('terms');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    const handleScroll = () => {
      const scrollProgress = document.getElementById('scroll-progress');
      if (scrollProgress) {
        const scrolled = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const fraction = max > 0 ? scrolled / max : 0;
        scrollProgress.style.transform = `scaleX(${fraction})`;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(document.querySelector('main'));
    if (currentPage === 'home') {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    return () => resize.disconnect();
  }, [currentPage]);

  return (
    <>
      <div id="scroll-progress" className="scroll-progress" style={{ transform: 'scaleX(0)' }}></div>
      <Header />
      <main>
        {currentPage === 'privacy' && <PrivacyPolicy />}
        {currentPage === 'terms' && <TermsOfService />}
        {currentPage === 'home' && (
          <>
            <Hero />
            <Projects />
            <About />
            <Skills />
            <Services />
            <DigitalPresence />
            <Cta />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
