import { useRef } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { useGSAPAnimations } from './hooks/useGSAPAnimations';

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAPAnimations(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen bg-canvas px-2.5 pb-8 pt-2 sm:px-6 lg:px-10">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-ink focus:bg-lime focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
