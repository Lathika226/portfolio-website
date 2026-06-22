import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

export default function App() {
  // Read theme from localStorage or fallback to preferred dark mode
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const stored = localStorage.getItem('portfolio_dark_mode');
      if (stored !== null) return JSON.parse(stored);
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  // Sync theme with document element and localStorage
  useEffect(() => {
    try {
      localStorage.setItem('portfolio_dark_mode', JSON.stringify(darkMode));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }

    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <OpenSource />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}
