/**
 * App.jsx - Main Application Component
 * Assembles all portfolio sections with smooth scrolling
 * and loading animation support.
 */
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Layout Components
//import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';

// Section Components
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Achievements from './components/sections/Achievements';
import Timeline from './components/sections/Timeline';
import Education from './components/sections/Education';
import Certificates from './components/sections/Certificates';
import GitHubStats from './components/sections/GitHubStats';
import Contact from './components/sections/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for premium feel
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <Loader />}
      </AnimatePresence>

      {/* Main Application */}
      {!isLoading && (
        <div className="relative min-h-screen bg-dark-400 bg-mesh">
          {/* Navigation */}
        

          {/* Main Content */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Timeline />
            <Education />
            <Certificates />
            <GitHubStats />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
